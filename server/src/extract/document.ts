import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { analyzePdf, type PdfAnalysis } from './pdf.ts';
import { detectTools, run, type ToolStatus } from './tools.ts';
import { cleanText, completenessIssues, countFormulaLines, isBlankText, pageLegibility, readability, type CompletenessIssue } from './textQuality.ts';

/**
 * Analyse documentaire complète d'un PDF, page par page :
 *  1. lecteur intégré (structure, métadonnées, chiffrement, fichier tronqué) ;
 *  2. Poppler (pdftotext -layout) : texte fiable, mise en page conservée, polices à encodage complexe ;
 *  3. OCR Tesseract pour chaque page sans texte ou illisible (scans, polices non décodables).
 * La meilleure lecture de chaque page est retenue ; la méthode et la confiance sont conservées.
 */
export type PageMethod = 'native' | 'poppler' | 'ocr' | 'none';

export interface PageAnalysis {
  page: number;
  method: PageMethod;
  /** Texte avec mise en page (colonnes, alignements, formules sur leur ligne). */
  layout: string;
  chars: number;
  readability: number;
  /** Confiance moyenne de l'OCR (0-100), si la page a été reconnue par OCR. */
  ocrConfidence: number | null;
  formulaLines: number;
  blank: boolean;
  /** Page sans texte exploitable après toutes les méthodes. */
  illegible: boolean;
}

export interface DocumentAnalysis {
  structure: PdfAnalysis;
  pages: PageAnalysis[];
  /** Texte complet (pages séparées par un saut de page \f), mise en page conservée. */
  text: string;
  readability: number;
  methods: Record<PageMethod, number>;
  ocrPages: number;
  ocrSkipped: number;
  completeness: CompletenessIssue[];
  tools: ToolStatus;
  durationMs: number;
  warnings: string[];
}

export interface AnalyzeOptions {
  /** OCR activé si Tesseract est présent (par défaut). */
  ocr?: boolean;
  /** Nombre maximal de pages passées à l'OCR par document (protection pour les gros scans). */
  maxOcrPages?: number;
  ocrDpi?: number;
  ocrLangs?: string;
  timeoutMs?: number;
}

const OCR_MIN_CONFIDENCE = 55;
/** Délai maximal d'OCR d'une page (une page normale prend 2 à 10 s). */
const OCR_PAGE_TIMEOUT_MS = 60_000;
const LEGIBLE = 0.4;
const THIN_PAGE_CHARS = 80;
/** Au-delà de 1 % de pixels sombres, une page sans texte reconnu n'est pas considérée comme blanche. */
const INK_CONTENT = 0.01;

export async function analyzeDocument(buf: Buffer, opts: AnalyzeOptions = {}): Promise<DocumentAnalysis> {
  const t0 = Date.now();
  const structure = analyzePdf(buf);
  const tools = await detectTools();
  const warnings: string[] = [];
  const result: DocumentAnalysis = { structure, pages: [], text: '', readability: 0, methods: { native: 0, poppler: 0, ocr: 0, none: 0 }, ocrPages: 0, ocrSkipped: 0, completeness: [], tools, durationMs: 0, warnings };
  if (!structure.valid) return finish(result, t0);

  const dir = mkdtempSync(join(tmpdir(), 'mhevora-pdf-'));
  try {
    const file = join(dir, 'doc.pdf');
    writeFileSync(file, buf);
    const timeoutMs = opts.timeoutMs ?? 120_000;

    // Nombre de pages : Poppler est plus fiable que le comptage brut des objets.
    let pageCount = structure.pages;
    if (tools.pdfinfo) {
      try {
        const info = (await run('pdfinfo', [file], { timeoutMs: 30_000 })).stdout.toString('utf8');
        const m = /^Pages:\s+(\d+)/m.exec(info);
        if (m) pageCount = Number(m[1]);
      } catch (e) {
        warnings.push(`pdfinfo : ${(e as Error).message.split('\n')[0]}`);
      }
    }

    // 1. Texte avec mise en page (Poppler), découpé par page.
    let popplerPages: string[] = [];
    if (tools.pdftotext) {
      try {
        const out = (await run('pdftotext', ['-layout', '-enc', 'UTF-8', '-eol', 'unix', file, '-'], { timeoutMs })).stdout.toString('utf8');
        popplerPages = out.split('\f');
        if (popplerPages.length > pageCount && !popplerPages[popplerPages.length - 1].trim()) popplerPages.pop();
        pageCount = Math.max(pageCount, popplerPages.length);
      } catch (e) {
        warnings.push(`pdftotext : ${(e as Error).message.split('\n')[0]}`);
      }
    }

    // Lecteur intégré : flux de contenu ≈ pages ; utilisé si Poppler est absent ou moins bon.
    const nativeReadable = readability(structure.text);
    const useNativeOnly = !popplerPages.length;
    pageCount = Math.max(pageCount, useNativeOnly ? structure.pageTexts.length : 0, 1);

    for (let p = 0; p < pageCount; p++) {
      let text = useNativeOnly ? (structure.pageTexts[p] ?? '') : (popplerPages[p] ?? '');
      let method: PageMethod = useNativeOnly ? 'native' : 'poppler';
      text = cleanText(text);
      let r = pageLegibility(text);
      // Cas rare : Poppler échoue sur une page que le lecteur intégré lit mieux (même index de flux).
      if (!useNativeOnly && structure.pageTexts[p] && nativeReadable > r + 0.2) {
        const alt = cleanText(structure.pageTexts[p]);
        if (pageLegibility(alt) > r + 0.2) [text, method, r] = [alt, 'native', pageLegibility(alt)];
      }
      result.pages.push({ page: p + 1, method: isBlankText(text) ? 'none' : method, layout: text, chars: text.replace(/\s/g, '').length, readability: r, ocrConfidence: null, formulaLines: countFormulaLines(text), blank: isBlankText(text), illegible: false });
    }

    // 2. OCR des pages vides ou illisibles.
    // Un PDF « chiffré » n'interdit souvent que la modification : Poppler sait quand même rendre ses pages.
    const wantOcr = (opts.ocr ?? true) && tools.tesseract && tools.pdftoppm;
    // Pages candidates : vides, illisibles, ou presque sans texte (scan portant seulement un filigrane, un en-tête…).
    const candidates = result.pages.filter((pg) => pg.blank || pg.readability < LEGIBLE || pg.chars < THIN_PAGE_CHARS);
    if (candidates.length && !wantOcr) {
      if (!tools.tesseract) warnings.push('OCR indisponible (Tesseract non installé) : pages scannées non lues.');
    }
    if (wantOcr) {
      const langs = opts.ocrLangs ?? pickLangs(tools.tesseractLangs);
      const max = opts.maxOcrPages ?? 30;
      for (const pg of candidates) {
        if (result.ocrPages >= max) {
          result.ocrSkipped++;
          continue;
        }
        try {
          const dpi = opts.ocrDpi ?? 300;
          const pageTimeout = Math.min(timeoutMs, OCR_PAGE_TIMEOUT_MS);
          let ocr: Awaited<ReturnType<typeof ocrPage>>;
          try {
            ocr = await ocrPage(file, dir, pg.page, { dpi, langs, timeoutMs: pageTimeout });
          } catch (first) {
            // Page très lourde (photo, grand format) : deuxième essai à résolution réduite.
            warnings.push(`OCR page ${pg.page} à ${dpi} dpi : ${(first as Error).message.split('\n')[0].slice(0, 120)} ; nouvel essai à 150 dpi.`);
            ocr = await ocrPage(file, dir, pg.page, { dpi: 150, langs, timeoutMs: pageTimeout });
          }
          result.ocrPages++;
          const text = cleanText(ocr.text);
          const r = pageLegibility(text);
          // On garde l'OCR s'il apporte un texte lisible meilleur que l'extraction.
          const chars = text.replace(/\s/g, '').length;
          const better = pg.blank || r > pg.readability + 0.05 || (chars > Math.max(2 * pg.chars, THIN_PAGE_CHARS) && r >= LEGIBLE);
          if (!isBlankText(text) && better) {
            Object.assign(pg, { method: 'ocr', layout: text, chars, readability: r, ocrConfidence: ocr.confidence, formulaLines: countFormulaLines(text), blank: false });
          } else if (pg.blank && ocr.ink >= INK_CONTENT) {
            // Page imprimée (encre présente) dont aucun texte n'a pu être lu : illisible, pas blanche.
            Object.assign(pg, { method: 'ocr', blank: false, ocrConfidence: ocr.confidence, readability: 0 });
          } else if (pg.blank) pg.ocrConfidence = ocr.confidence;
        } catch (e) {
          warnings.push(`OCR page ${pg.page} : ${(e as Error).message.split('\n')[0].slice(0, 160)}`);
          // Page sans texte que l'OCR n'a pas pu lire : contenu inconnu, donc signalée comme non lue (pas « blanche »).
          if (pg.blank) Object.assign(pg, { blank: false, readability: 0 });
        }
      }
      if (result.ocrSkipped) warnings.push(`${result.ocrSkipped} page(s) non passée(s) à l’OCR (limite de ${max} pages par document).`);
    }

    for (const pg of result.pages) {
      pg.illegible = pg.blank ? false : pg.readability < LEGIBLE || (pg.method === 'ocr' && (pg.ocrConfidence ?? 0) < OCR_MIN_CONFIDENCE);
      result.methods[pg.method]++;
    }
    result.text = result.pages.map((pg) => pg.layout).join('\f');
    result.readability = readability(result.pages.filter((pg) => !pg.blank).map((pg) => pg.layout).join('\n'));
    result.completeness = completenessIssues(result.pages.map((pg) => pg.layout));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return finish(result, t0);
}

function finish(r: DocumentAnalysis, t0: number) {
  r.durationMs = Date.now() - t0;
  return r;
}

function pickLangs(available: string[]): string {
  const want = ['fra', 'eng'].filter((l) => available.includes(l));
  return want.length ? want.join('+') : (available.find((l) => l !== 'osd') ?? 'eng');
}

/** Rendu d'une page en image (Poppler) puis reconnaissance (Tesseract) : texte en lignes + confiance moyenne. */
async function ocrPage(file: string, dir: string, page: number, o: { dpi: number; langs: string; timeoutMs: number }): Promise<{ text: string; confidence: number; ink: number }> {
  const prefix = join(dir, `p${page}`);
  for (const f of readdirSync(dir)) if (f.startsWith(`p${page}-`)) rmSync(join(dir, f), { force: true });
  // PGM (niveaux de gris bruts) : lu directement par Tesseract et facile à mesurer (taux d'encre).
  await run('pdftoppm', ['-r', String(o.dpi), '-gray', '-f', String(page), '-l', String(page), file, prefix], { timeoutMs: o.timeoutMs });
  const img = readdirSync(dir).find((f) => f.startsWith(`p${page}-`) && f.endsWith('.pgm'));
  if (!img) throw new Error('rendu de page impossible');
  const ink = inkRatio(readFileSync(join(dir, img)));
  const base = join(dir, `ocr${page}`);
  // psm 1 : segmentation automatique avec orientation (pages entières, colonnes, tableaux).
  await run('tesseract', [join(dir, img), base, '-l', o.langs, '--psm', '1', '-c', 'preserve_interword_spaces=1', 'txt', 'tsv'], { timeoutMs: o.timeoutMs });
  const text = readFileSync(`${base}.txt`, 'utf8');
  const confidence = meanConfidence(readFileSync(`${base}.tsv`, 'utf8'));
  rmSync(join(dir, img), { force: true });
  return { text, confidence, ink };
}

/**
 * Part de pixels sombres d'une image PGM (P5, 8 bits), marges exclues.
 * Distingue une page réellement blanche d'une page imprimée mais illisible (scan flou, photo sombre).
 */
export function inkRatio(pgm: Buffer): number {
  const head = pgm.subarray(0, 200).toString('latin1');
  const m = /^P5\s+(?:#[^\n]*\n\s*)*(\d+)\s+(\d+)\s+(\d+)\s/.exec(head);
  if (!m) return 0;
  const [w, h, max] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (max > 255) return 0;
  const off = m[0].length;
  const mx = Math.floor(w * 0.05);
  const my = Math.floor(h * 0.05);
  // Fond = niveau de gris le plus fréquent (papier blanc, gris ou jauni) ; encre = nettement plus sombre que le fond.
  const hist = new Array<number>(max + 1).fill(0);
  let total = 0;
  for (let y = my; y < h - my; y += 2) {
    const row = off + y * w;
    for (let x = mx; x < w - mx; x += 2) {
      const v = pgm[row + x];
      if (v === undefined) break;
      hist[v]++;
      total++;
    }
  }
  if (!total) return 0;
  const background = hist.indexOf(Math.max(...hist));
  const limit = background - Math.max(25, max * 0.12);
  let dark = 0;
  for (let v = 0; v < limit; v++) dark += hist[v];
  return dark / total;
}

/** Confiance moyenne des mots reconnus (sortie TSV de Tesseract), pondérée par leur longueur. */
export function meanConfidence(tsv: string): number {
  let sum = 0;
  let weight = 0;
  for (const line of tsv.split('\n').slice(1)) {
    const cols = line.split('\t');
    if (cols.length < 12) continue;
    const conf = Number(cols[10]);
    const word = cols[11]?.trim() ?? '';
    if (conf < 0 || !word) continue;
    sum += conf * word.length;
    weight += word.length;
  }
  return weight ? Math.round(sum / weight) : 0;
}

/**
 * OCR d'une photographie (exercice, brouillon) : Tesseract lit directement JPEG et PNG.
 * Renvoie le texte nettoyé, la confiance moyenne et une indication de lisibilité.
 */
export async function ocrImage(buf: Buffer, mime: string, opts: { langs?: string; timeoutMs?: number } = {}): Promise<{ text: string; confidence: number; readable: boolean; warnings: string[] }> {
  const tools = await detectTools();
  if (!tools.tesseract) return { text: '', confidence: 0, readable: false, warnings: ['OCR indisponible (Tesseract non installé) : la photo est enregistrée mais pas lue.'] };
  const ext = mime === 'image/png' ? 'png' : mime === 'image/jpeg' ? 'jpg' : null;
  if (!ext) return { text: '', confidence: 0, readable: false, warnings: [`Format d’image non pris en charge (${mime}) : envoyer une photo JPEG ou PNG.`] };
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-img-'));
  try {
    const file = join(dir, `photo.${ext}`);
    writeFileSync(file, buf);
    const base = join(dir, 'ocr');
    // psm 3 : page automatique (photo d'un exercice ou d'un brouillon, mise en page libre).
    await run('tesseract', [file, base, '-l', opts.langs ?? pickLangs(tools.tesseractLangs), '--psm', '3', 'txt', 'tsv'], { timeoutMs: opts.timeoutMs ?? OCR_PAGE_TIMEOUT_MS });
    const text = cleanText(readFileSync(`${base}.txt`, 'utf8'));
    const confidence = meanConfidence(readFileSync(`${base}.tsv`, 'utf8'));
    const readable = !isBlankText(text) && pageLegibility(text) >= LEGIBLE && confidence >= OCR_MIN_CONFIDENCE;
    return { text, confidence, readable, warnings: readable ? [] : ['Photo peu lisible : reprends-la bien éclairée, nette et de face.'] };
  } catch (e) {
    return { text: '', confidence: 0, readable: false, warnings: [`OCR : ${(e as Error).message.split('\n')[0].slice(0, 120)}`] };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

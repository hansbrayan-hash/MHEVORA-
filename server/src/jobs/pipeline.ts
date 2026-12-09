import { readFileSync } from 'node:fs';
import type { DB } from '../db.ts';
import { log, now } from '../db.ts';
import { analyzeDocument, type AnalyzeOptions, type DocumentAnalysis } from '../extract/document.ts';
import { extractProgramme } from '../extract/programme.ts';
import { classify, toMetadata } from '../classify/classifier.ts';
import { analysisFlags, confidenceFlags, conflictFlags, fingerprint, NEAR_DUPLICATE_THRESHOLD, provenanceFlags, sha256, similarity, type Flag } from '../classify/quality.ts';
import { authorityForHost, listSources } from '../sources.ts';
import type { FileStore } from '../storage/files.ts';
import type { FetchResult } from '../collect/fetcher.ts';
import type { JobCriteria } from '../search/queries.ts';

/** Version du moteur de lecture, enregistrée avec chaque analyse. */
export const ENGINE = 'mhevora-lecture-2 (poppler + tesseract)';

export interface IngestContext {
  db: DB;
  store: FileStore;
  jobId: number;
  criteria: JobCriteria;
  analyze?: AnalyzeOptions;
}

export type IngestOutcome = { kind: 'new'; documentId: number; flags: Flag[] } | { kind: 'duplicate'; documentId: number };

/**
 * Traitement d'un fichier réellement téléchargé : empreinte, lecture (texte, mise en page, OCR), classement, contrôles, enregistrement.
 * Statut initial : toujours « en attente de validation ». Rien n'est publié automatiquement.
 */
export async function ingestPdf(ctx: IngestContext, res: FetchResult, meta: { referrer: string | null; linkText: string | null }): Promise<IngestOutcome> {
  const { db } = ctx;
  const hash = sha256(res.body);
  const known = () => db.prepare('SELECT id FROM documents WHERE sha256 = ?').get(hash) as { id: number } | undefined;
  const existing = known();
  if (existing) return duplicate(db, existing.id, res.finalUrl, ctx.jobId);

  const analysis = await analyzeDocument(res.body, ctx.analyze);
  // L'analyse est asynchrone : un import parallèle a pu enregistrer le même fichier entre-temps.
  const raced = known();
  if (raced) return duplicate(db, raced.id, res.finalUrl, ctx.jobId);

  const e = evaluate(db, ctx.criteria, analysis, res.finalUrl, meta, null);
  const { pdf } = e;
  const storagePath = ctx.store.save(hash, res.body);
  const pdfInfo = {
    ...pdf.info,
    version: pdf.version,
    readability: analysis.readability,
    encrypted: pdf.encrypted,
    truncated: pdf.truncated,
    extraction: { engine: ENGINE, methods: analysis.methods, ocrPages: analysis.ocrPages, formulaLines: e.formulaLines },
  };
  db.exec('BEGIN');
  try {
    const r = db
      .prepare(
        `INSERT INTO documents (sha256, url, final_url, source_domain, authority, referrer, link_text, title, mime, size_bytes, storage_path, pages, text_chars, text_excerpt,
          pdf_info, fingerprint, http_last_modified, collected_at, job_id, detected, metadata, flags, duplicate_of, status, rights_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'application/pdf', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review', ?)`,
      )
      .run(
        hash, res.url, res.finalUrl, e.host, e.authority, meta.referrer, meta.linkText, e.title, res.body.length, storagePath, analysis.pages.length || pdf.pages, e.plain.length, e.plain.slice(0, 1500),
        JSON.stringify(pdfInfo), e.fp ? JSON.stringify(e.fp) : null, res.lastModified, now(), ctx.jobId, JSON.stringify(e.detected), JSON.stringify(e.metadata), JSON.stringify(e.flags), e.duplicateOf,
        e.verifiedOfficial ? 'public_official' : 'unknown',
      );
    const documentId = Number(r.lastInsertRowid);
    db.prepare('INSERT INTO document_text (document_id, text) VALUES (?, ?)').run(documentId, e.plain);
    db.prepare('INSERT OR IGNORE INTO document_urls (document_id, url, job_id, found_at) VALUES (?, ?, ?, ?)').run(documentId, res.finalUrl, ctx.jobId, now());
    saveAnalysis(db, documentId, analysis, e);

    if (e.metadata.docType === 'programme_officiel' || e.metadata.docType === 'progression' || ctx.criteria.kind === 'programme') {
      const units = extractProgramme(analysis.pages.length ? analysis.pages.map((p) => p.layout) : pdf.pageTexts.length ? pdf.pageTexts : [pdf.text]);
      const ids: number[] = [];
      const ins = db.prepare('INSERT INTO programme_units (document_id, kind, ordinal, label, parent_id, page, excerpt) VALUES (?, ?, ?, ?, ?, ?, ?)');
      for (const u of units) ids.push(Number(ins.run(documentId, u.kind, u.ordinal, u.label, u.parentIndex === null ? null : ids[u.parentIndex], u.page, u.excerpt).lastInsertRowid));
      if (units.length) log(db, ctx.jobId, 'info', `Structure de programme extraite : ${units.length} éléments`, { documentId });
    }
    db.exec('COMMIT');
    return { kind: 'new', documentId, flags: e.flags };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function duplicate(db: DB, id: number, url: string, jobId: number): IngestOutcome {
  db.prepare('INSERT OR IGNORE INTO document_urls (document_id, url, job_id, found_at) VALUES (?, ?, ?, ?)').run(id, url, jobId, now());
  return { kind: 'duplicate', documentId: id };
}

/** Texte pour la recherche et le classement : pages séparées, espaces de mise en page réduits. */
export function plainText(a: DocumentAnalysis): string {
  return a.pages.map((p) => p.layout.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim()).join('\n\f\n');
}

/** Classement et contrôles d'un fichier analysé (collecte, import, réanalyse). */
export function evaluate(db: DB, criteria: JobCriteria, analysis: DocumentAnalysis, finalUrl: string, meta: { linkText: string | null }, selfId: number | null) {
  const pdf = analysis.structure;
  const plain = analysis.pages.length ? plainText(analysis) : pdf.text;
  const host = new URL(finalUrl).hostname;
  const { authority, verifiedOfficial } = authorityForHost(listSources(db), host);
  const fileName = decodeURIComponent(new URL(finalUrl).pathname.split('/').pop() ?? '');
  const title = (meta.linkText && meta.linkText.length > 6 ? meta.linkText : null) ?? pdf.info.title ?? fileName.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ');
  const detected = classify({ url: finalUrl, title: pdf.info.title, linkText: meta.linkText ?? undefined, text: plain, pdfCreationDate: pdf.info.creationDate });
  const metadata = toMetadata(detected, title);

  const flags: Flag[] = [...analysisFlags(analysis), ...conflictFlags(metadata, criteria), ...confidenceFlags(detected), ...provenanceFlags(authority, verifiedOfficial, detected)];

  // Quasi-doublon : même texte dans un autre fichier (réenregistré, recompressé, filigrane…)
  const fp = fingerprint(plain);
  let duplicateOf: number | null = null;
  if (fp) {
    const rows = db.prepare('SELECT id, fingerprint FROM documents WHERE fingerprint IS NOT NULL AND (? IS NULL OR id < ?)').all(selfId, selfId) as { id: number; fingerprint: string }[];
    let best = 0;
    for (const r of rows) {
      const s = similarity(fp, JSON.parse(r.fingerprint));
      if (s >= NEAR_DUPLICATE_THRESHOLD && s > best) {
        best = s;
        duplicateOf = r.id;
      }
    }
    if (duplicateOf) flags.push({ code: 'duplicate_near', severity: 'warning', message: `Contenu quasi identique au document #${duplicateOf} (similarité ${Math.round(best * 100)} %).` });
  }
  const formulaLines = analysis.pages.reduce((s, p) => s + p.formulaLines, 0);
  return { pdf, plain, host, authority, verifiedOfficial, title, detected, metadata, flags, fp, duplicateOf, formulaLines };
}

/** Enregistre l'analyse détaillée (par page) dans les tables dédiées. Ne modifie jamais la fiche du document. */
export function saveAnalysis(db: DB, documentId: number, a: DocumentAnalysis, e: ReturnType<typeof evaluate>) {
  const ocr = a.pages.filter((p) => p.method === 'ocr');
  db.prepare(
    `INSERT INTO document_analyses (document_id, engine, analyzed_at, pages, methods, readability, ocr_pages, ocr_confidence, formula_lines, illegible_pages, completeness, flags, detected, metadata, text, duration_ms, warnings)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(document_id) DO UPDATE SET engine=excluded.engine, analyzed_at=excluded.analyzed_at, pages=excluded.pages, methods=excluded.methods, readability=excluded.readability,
       ocr_pages=excluded.ocr_pages, ocr_confidence=excluded.ocr_confidence, formula_lines=excluded.formula_lines, illegible_pages=excluded.illegible_pages, completeness=excluded.completeness,
       flags=excluded.flags, detected=excluded.detected, metadata=excluded.metadata, text=excluded.text, duration_ms=excluded.duration_ms, warnings=excluded.warnings`,
  ).run(
    documentId, ENGINE, now(), a.pages.length, JSON.stringify(a.methods), a.readability, ocr.length, ocr.length ? Math.round(ocr.reduce((s, p) => s + (p.ocrConfidence ?? 0), 0) / ocr.length) : null,
    e.formulaLines, JSON.stringify(a.pages.filter((p) => p.illegible).map((p) => p.page)), JSON.stringify(a.completeness), JSON.stringify(e.flags), JSON.stringify(e.detected), JSON.stringify(e.metadata),
    a.text, a.durationMs, JSON.stringify(a.warnings),
  );
  db.prepare('DELETE FROM document_pages WHERE document_id = ?').run(documentId);
  const ins = db.prepare('INSERT INTO document_pages (document_id, page, method, layout, chars, readability, ocr_confidence, formula_lines, blank, illegible) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
  for (const p of a.pages) ins.run(documentId, p.page, p.method, p.layout, p.chars, p.readability, p.ocrConfidence, p.formulaLines, p.blank ? 1 : 0, p.illegible ? 1 : 0);
}

/**
 * Réanalyse de documents déjà enregistrés avec le moteur renforcé.
 * Écrit UNIQUEMENT dans document_analyses / document_pages : la fiche, le classement validé et les fichiers restent intacts.
 */
export async function analyzeStored(db: DB, store: FileStore, ids: number[], opts: AnalyzeOptions & { onProgress?: (id: number, a: DocumentAnalysis) => void } = {}) {
  let done = 0;
  for (const id of ids) {
    const r = db.prepare('SELECT d.id, d.storage_path, d.final_url, d.link_text, j.criteria FROM documents d LEFT JOIN jobs j ON j.id = d.job_id WHERE d.id = ?').get(id) as
      | { id: number; storage_path: string; final_url: string; link_text: string | null; criteria: string | null }
      | undefined;
    if (!r) continue;
    const body = readFileSync(store.absolute(r.storage_path));
    const a = await analyzeDocument(body, opts);
    const criteria = r.criteria ? (JSON.parse(r.criteria) as JobCriteria) : ({ kind: 'documents' } as JobCriteria);
    const e = evaluate(db, criteria, a, r.final_url, { linkText: r.link_text }, r.id);
    db.exec('BEGIN');
    try {
      saveAnalysis(db, r.id, a, e);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
    done++;
    opts.onProgress?.(r.id, a);
  }
  return done;
}

/**
 * Reclasse un document encore en attente de validation (après amélioration du classifieur).
 * Les documents déjà examinés par un administrateur ne sont jamais modifiés.
 */
export async function reclassifyPending(db: DB, store: FileStore): Promise<number> {
  const rows = db.prepare("SELECT d.id, d.storage_path, d.final_url, d.link_text, j.criteria FROM documents d LEFT JOIN jobs j ON j.id = d.job_id WHERE d.status = 'pending_review' AND d.reviewed_at IS NULL").all() as { id: number; storage_path: string; final_url: string; link_text: string | null; criteria: string | null }[];
  const upd = db.prepare('UPDATE documents SET title = ?, detected = ?, metadata = ?, flags = ?, fingerprint = ?, duplicate_of = ? WHERE id = ?');
  for (const r of rows) {
    const body = readFileSync(store.absolute(r.storage_path));
    const criteria = r.criteria ? (JSON.parse(r.criteria) as JobCriteria) : ({ kind: 'documents' } as JobCriteria);
    const a = await analyzeDocument(body);
    const e = evaluate(db, criteria, a, r.final_url, { linkText: r.link_text }, r.id);
    upd.run(e.title, JSON.stringify(e.detected), JSON.stringify(e.metadata), JSON.stringify(e.flags), e.fp ? JSON.stringify(e.fp) : null, e.duplicateOf, r.id);
    saveAnalysis(db, r.id, a, e);
  }
  return rows.length;
}

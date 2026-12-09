import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { analyzeDocument, inkRatio } from '../src/extract/document.ts';
import { detectTools } from '../src/extract/tools.ts';
import { cleanText, completenessIssues, countFormulaLines, isFormulaLine, pageLegibility, plainMathAlphanumerics, readability } from '../src/extract/textQuality.ts';
import { analysisFlags } from '../src/classify/quality.ts';
import { classify } from '../src/classify/classifier.ts';
import { openDatabase } from '../src/db.ts';
import { FileStore } from '../src/storage/files.ts';
import { bulkImport, loadEntries } from '../src/library/bulkImport.ts';

const FX = new URL('./fixtures/analysis/', import.meta.url).pathname;
const pdf = (name: string) => readFileSync(join(FX, name));
const tools = await detectTools();
const poppler = tools.pdftotext && tools.pdfinfo;
const ocr = poppler && tools.pdftoppm && tools.tesseract;

/* ---------- Qualité du texte ---------- */

test('lisibilité : français correct élevé, charabia d’encodage faible', () => {
  const fr = 'On considère la fonction f définie sur l’intervalle et on étudie ses variations. Calculer la limite de f en plus l’infini puis dresser le tableau de variations. '.repeat(4);
  assert.ok(readability(fr) > 0.6);
  assert.ok(readability('ÿþ#$%&ÔÕ×ØÙ ¤¥¦§¨©ª «¬®¯°±²³ ´µ¶·¸¹º» ¼½¾¿ÀÁÂÃ '.repeat(10)) < 0.2);
  assert.ok(readability('qxzv bnmtr plkjh wrtzp ' .repeat(20)) < readability(fr), 'lettres aléatoires sans vrais mots');
  const toc = 'Sommaire ........................................ 3\nChapitre 1 : les suites numériques ............... 5\n';
  assert.ok(pageLegibility(toc) > 0.5, 'les points de conduite d’une table des matières ne pénalisent pas');
});

test('page de formules : lisible et formules comptées', () => {
  const page = 'Exercice 1\nf(x) = x² − 3x + 2\nΔ = b² − 4ac\n∫₀¹ f(x) dx\nuₙ₊₁ = √(2 + uₙ)';
  assert.ok(pageLegibility(page) >= 0.4);
  assert.equal(isFormulaLine('f(x) = x² − 3x + 2'), true);
  assert.equal(isFormulaLine('Exercice 1 : nombres complexes'), false);
  assert.ok(countFormulaLines(page) >= 3);
});

test('nettoyage : lettres mathématiques, ligatures, filigranes de scanner', () => {
  assert.equal(plainMathAlphanumerics('𝑓(𝑥) = 𝐱'), 'f(x) = x');
  const t = cleanText('Le ﬁchier est ﬂou\nScanned with CamScanner\nExercice 2');
  assert.match(t, /fichier est flou/);
  assert.doesNotMatch(t, /CamScanner/i);
  assert.match(t, /Exercice 2/);
});

test('document incomplet : pages, exercices, suite et barème manquants', () => {
  const codes = completenessIssues(['Note sur 20\nExercice 1 (4 pts)\nPage 1 sur 3', 'Exercice 3 (5 pts)\nPage 2 sur 3\nTournez la page']).map((i) => i.code).sort();
  assert.deepEqual(codes, ['continuation_missing', 'exercise_gap', 'missing_pages', 'points_incomplete']);
  assert.deepEqual(completenessIssues(['Exercice 1 (10 pts)\nPage 1/2', 'Exercice 2 (10 pts)\nPage 2/2']), []);
});

test('taux d’encre d’une image PGM : blanc, gris pâle, texte', () => {
  const pgm = (w: number, h: number, fill: (x: number, y: number) => number) => {
    const head = Buffer.from(`P5\n${w} ${h}\n255\n`, 'latin1');
    const px = Buffer.alloc(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px[y * w + x] = fill(x, y);
    return Buffer.concat([head, px]);
  };
  assert.equal(inkRatio(pgm(100, 100, () => 255)), 0);
  assert.equal(inkRatio(pgm(100, 100, () => 200)), 0, 'papier gris uniforme = fond, pas encre');
  assert.ok(inkRatio(pgm(100, 100, (x) => (x % 10 < 2 ? 30 : 250))) > 0.1);
});

/* ---------- Classement : séquences et types d'évaluation ---------- */

const seqOf = (text: string, title = '') => classify({ url: 'https://ex.test/doc.pdf', title, text }).sequence.value;

test('séquence reconnue sous ses différentes écritures', () => {
  assert.equal(seqOf('Lycée X\nÉvaluation N°3 de mathématiques'), 3);
  assert.equal(seqOf('Évaluation n°1 du 2e trimestre'), 3);
  assert.equal(seqOf('Evaluation N° 2 du troisième trimestre'), 6);
  assert.equal(seqOf('', 'SEQ4 Maths Tle C'), 4);
  assert.equal(seqOf('Deuxième séquence — Physique'), 2);
  assert.equal(seqOf('Évaluation séquentielle N°5'), 5);
  assert.equal(seqOf('Quatrième évaluation'), 4);
  assert.equal(seqOf('Durée de l’évaluation : 2 heures'), null, 'pas de numéro inventé');
});

test('type d’évaluation : séquence, composition, examen blanc', () => {
  const type = (text: string) => classify({ url: 'https://ex.test/doc.pdf', text }).docType.value;
  assert.equal(type('Évaluation N°3 — Mathématiques'), 'epreuve_sequence');
  assert.equal(type('Composition du premier trimestre'), 'composition_trimestrielle');
  assert.equal(type('Baccalauréat blanc 2025 série C'), 'examen_blanc');
});

/* ---------- Analyse complète sur des PDF de types différents ---------- */

test('PDF natif avec formules : Poppler, mise en page et formules conservées', { skip: !poppler && 'Poppler absent' }, async () => {
  const a = await analyzeDocument(pdf('natif-formules.pdf'));
  assert.equal(a.pages.length, 2);
  assert.equal(a.methods.poppler, 2);
  assert.equal(a.ocrPages, 0);
  assert.match(a.text, /f\(x\) = x² − 3x \+ 2/);
  assert.match(a.text, /x₁ = \(−b − √Δ\)\/2a/);
  assert.ok(a.pages.reduce((s, p) => s + p.formulaLines, 0) >= 5);
  assert.deepEqual(a.completeness, []);
  assert.ok(!a.pages.some((p) => p.illegible));
  const d = classify({ url: 'https://ex.test/x.pdf', text: a.text });
  assert.equal(d.subject.value, 'mathematiques');
  assert.equal(d.sequence.value, 3);
  assert.equal(d.classLevel.value, 'Tle');
});

test('PDF scanné (image seule) : texte reconnu par OCR', { skip: !ocr && 'OCR absent' }, async () => {
  const a = await analyzeDocument(pdf('scan.pdf'));
  assert.equal(a.methods.ocr, 1);
  assert.ok((a.pages[0].ocrConfidence ?? 0) >= 70);
  assert.match(a.text, /Terminale C/);
  assert.match(a.text, /Exercice 1/);
  const d = classify({ url: 'https://ex.test/x.pdf', text: a.text });
  assert.equal(d.subject.value, 'physique');
  assert.equal(d.sequence.value, 2);
  const codes = analysisFlags(a).map((f) => f.code);
  assert.ok(codes.includes('ocr_used'));
  assert.ok(!codes.includes('no_text_layer'));
});

test('PDF scanné sans OCR disponible : avertissement, rien d’inventé', { skip: !poppler && 'Poppler absent' }, async () => {
  const a = await analyzeDocument(pdf('scan.pdf'), { ocr: false });
  assert.equal(a.ocrPages, 0);
  assert.equal(a.pages[0].blank, true);
  assert.equal(a.text.trim(), '');
});

test('document incomplet signalé', { skip: !poppler && 'Poppler absent' }, async () => {
  const a = await analyzeDocument(pdf('incomplet.pdf'));
  const codes = a.completeness.map((c) => c.code);
  assert.ok(codes.includes('missing_pages'));
  assert.ok(codes.includes('exercise_gap'));
  assert.ok(codes.includes('continuation_missing'));
  assert.ok(analysisFlags(a).some((f) => f.code === 'missing_pages'));
});

test('PDF chiffré (copie interdite) quand même lu', { skip: !poppler && 'Poppler absent' }, async () => {
  const a = await analyzeDocument(pdf('chiffre.pdf'));
  assert.match(a.text, /ln\(x² \+ 1\)/);
  assert.ok(a.readability > 0.5);
});

test('page scannée floue : illisible (pas blanche) ; page réellement vide : blanche', { skip: !ocr && 'OCR absent' }, async () => {
  const a = await analyzeDocument(pdf('illisible.pdf'));
  assert.equal(a.pages[0].blank, false);
  assert.equal(a.pages[0].illegible, true);
  assert.ok(analysisFlags(a).some((f) => f.code === 'illegible_pages'));
  const b = await analyzeDocument(pdf('blanche.pdf'));
  assert.equal(b.pages.length, 2);
  assert.equal(b.pages[1].blank, true);
  assert.equal(b.pages[1].illegible, false);
});

test('fichier qui n’est pas un PDF : rejeté sans erreur', async () => {
  const a = await analyzeDocument(Buffer.from('<html>404</html>'));
  assert.equal(a.structure.valid, false);
  assert.equal(a.pages.length, 0);
});

/* ---------- Import massif ---------- */

test('import massif : provenance gardée, doublons écartés, reprise sans réimport', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-import-'));
  try {
    const src = join(dir, 'lot');
    const data = join(dir, 'data');
    mkdirSync(src, { recursive: true });
    copyFileSync(join(FX, 'natif-formules.pdf'), join(src, 'a.pdf'));
    copyFileSync(join(FX, 'natif-formules.pdf'), join(src, 'a-copie.pdf'));
    copyFileSync(join(FX, 'incomplet.pdf'), join(src, 'b.pdf'));
    writeFileSync(join(src, 'faux.pdf'), '<html>pas un pdf</html>');
    writeFileSync(join(dir, 'manifest.jsonl'), [
      JSON.stringify({ path: 'lot/a.pdf', url: 'https://lycee-test.cm/epreuves/a.pdf', referrer: 'https://lycee-test.cm/epreuves/' }),
      JSON.stringify({ path: 'lot/a-copie.pdf' }),
      JSON.stringify({ path: 'lot/b.pdf' }),
      JSON.stringify({ path: 'lot/faux.pdf' }),
    ].join('\n'));

    const db = openDatabase(':memory:');
    const store = new FileStore(data);
    const entries = loadEntries(join(dir, 'manifest.jsonl'));
    const criteria = { kind: 'documents', system: 'cameroun_francophone', classLevel: 'Tle', series: 'C', subject: 'mathematiques', scope: 'school_year' } as never;
    const s1 = await bulkImport(db, store, entries, { dataDir: data, criteria, concurrency: 3, actor: 'test', analyze: { ocr: false } });
    assert.equal(s1.imported, 2);
    assert.equal(s1.duplicates, 1);
    assert.equal(s1.skipped, 1);
    assert.equal(s1.errors, 0);

    const docs = db.prepare('SELECT id, url, final_url, status, flags FROM documents ORDER BY id').all() as { url: string; status: string; flags: string }[];
    assert.equal(docs.length, 2);
    assert.ok(docs.every((d) => d.status === 'pending_review'), 'jamais validé automatiquement');
    assert.ok(docs.some((d) => d.url === 'https://lycee-test.cm/epreuves/a.pdf'), 'URL d’origine conservée');
    assert.ok(docs.some((d) => d.url.startsWith('local:')), 'fichier sans URL : provenance locale, pas inventée');
    const local = docs.find((d) => d.url.startsWith('local:'))!;
    assert.ok((JSON.parse(local.flags) as { code: string }[]).some((f) => f.code === 'unknown_source'), 'source inconnue signalée');
    const analyses = db.prepare('SELECT COUNT(*) AS n FROM document_analyses').get() as { n: number };
    assert.equal(analyses.n, 2);

    const journal = readFileSync(s1.journal, 'utf8').trim().split('\n');
    assert.equal(journal.length, 4);

    // Reprise : relancer le même lot ne réimporte rien.
    const s2 = await bulkImport(db, store, loadEntries(src), { dataDir: data, criteria, concurrency: 2, actor: 'test', analyze: { ocr: false } });
    assert.equal(s2.imported, 0);
    assert.equal(s2.duplicates, 3);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('classes collées au nom de série : TLeC, TLeA4, TLeF3, TLeCG', () => {
  const c = (title: string) => classify({ url: 'https://ex.test/doc.pdf', title, text: '' });
  assert.deepEqual(c('MATHEMATIQUES-SEQUENCE 1-CLASSE DE TLeA4').series.value, ['A']);
  assert.equal(c('MATHEMATIQUES-SEQUENCE 2-TLeF3/MVT').classLevel.value, 'Tle');
  assert.equal(c('MATHEMATIQUES-SEQUENCE 2-TLeC').classLevel.value, 'Tle');
  assert.deepEqual(c('MATHEMATIQUES-SEQUENCE 2-TLeC').series.value, ['C']);
});

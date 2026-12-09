import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDatabase, now } from '../src/db.ts';
import { collectionReport, evaluationCategory, seedCollectionTargets, subjectGroupOf } from '../src/library/structure.ts';
import { PHASE1_REFERENCES, seedPhase1References } from '../src/library/references.ts';

let n = 0;
function addDoc(db: ReturnType<typeof openDatabase>, meta: Record<string, unknown>, status = 'pending_review', duplicateOf: number | null = null) {
  n++;
  const metadata = { title: 't', classLevel: 'Tle', series: ['C'], subject: 'mathematiques', schoolYear: null, sequence: 1, trimester: 1, docType: 'epreuve_sequence', exam: null, hasCorrection: false, chapters: [], issuer: null, publishedYear: null, ...meta };
  return Number(
    db
      .prepare(`INSERT INTO documents (sha256, url, final_url, source_domain, authority, mime, size_bytes, storage_path, collected_at, detected, metadata, status, duplicate_of) VALUES (?, 'u', 'u', 'x', 'third_party', 'application/pdf', 1, 'p', ?, '{}', ?, ?, ?)`)
      .run(`h${n}`, now(), JSON.stringify(metadata), status, duplicateOf).lastInsertRowid,
  );
}

test('objectif initial : 8 matières × 6 séquences × 10 = 480, sans écraser un objectif modifié', () => {
  const db = openDatabase(':memory:');
  seedCollectionTargets(db);
  db.prepare("UPDATE collection_targets SET target = 4 WHERE subject_group = 'ecm' AND sequence = 6").run();
  seedCollectionTargets(db);
  const r = collectionReport(db);
  assert.equal(r.cells.length, 48);
  assert.equal(r.totals.target, 474);
});

test('le bilan compte validés, en attente et manquants sans remplir les quotas', () => {
  const db = openDatabase(':memory:');
  seedCollectionTargets(db);
  const a = addDoc(db, {}, 'accepted');
  addDoc(db, {}, 'pending_review');
  addDoc(db, {}, 'pending_review', a); // doublon : ignoré
  addDoc(db, {}, 'rejected'); // rejeté : ignoré
  addDoc(db, { subject: 'geographie', sequence: 3, hasCorrection: true }, 'published');
  addDoc(db, { series: ['D'] }); // autre série : à classer
  addDoc(db, { sequence: null }); // séquence inconnue : à classer
  addDoc(db, { docType: 'examen_blanc', sequence: null });
  const r = collectionReport(db);
  const m1 = r.cells.find((c) => c.subjectGroup === 'mathematiques' && c.sequence === 1)!;
  assert.deepEqual([m1.registered, m1.validated, m1.pending, m1.missing], [2, 1, 1, 9]);
  const hg3 = r.cells.find((c) => c.subjectGroup === 'histoire_geographie' && c.sequence === 3)!;
  assert.deepEqual([hg3.validated, hg3.withCorrection], [1, 1]);
  assert.equal(r.unclassified, 2);
  assert.equal(r.otherCategories.examen_blanc, 1);
  assert.equal(r.totals.missing, 480 - 2);
});

test('catégories et regroupements de matières', () => {
  assert.equal(evaluationCategory({ docType: 'epreuve_officielle' }), 'examen_officiel');
  assert.equal(evaluationCategory({ docType: 'composition_trimestrielle' }), 'composition');
  assert.equal(evaluationCategory({ docType: null }), 'autre');
  assert.equal(subjectGroupOf('histoire'), 'histoire_geographie');
  assert.equal(subjectGroupOf('svt'), null);
});

test('références : aucune n’est officielle sans source gouvernementale, les introuvables n’ont pas de lien', () => {
  for (const r of PHASE1_REFERENCES) {
    if (r.reliability === 'officiel_verifie') assert.match(new URL(r.sourceUrl!).hostname, /(^|\.)minesec\.gov\.cm$/);
    if (r.reliability === 'introuvable') assert.equal(r.sourceUrl, null);
  }
  const db = openDatabase(':memory:');
  seedPhase1References(db);
  seedPhase1References(db);
  assert.equal((db.prepare('SELECT COUNT(*) AS n FROM curriculum_references').get() as { n: number }).n, PHASE1_REFERENCES.length);
});

test('bilan de lot : séquences, hors cible, à classer, fichiers vérifiés', async () => {
  const { lotReport } = await import('../src/library/lotReport.ts');
  const db = openDatabase(':memory:');
  const job = Number(db.prepare("INSERT INTO jobs (kind, criteria, status, created_by, created_at) VALUES ('documents', '{}', 'done', 't', ?)").run(now()).lastInsertRowid);
  let last = 0;
  const add = (meta: Record<string, unknown>) => {
    last = addDoc(db, meta);
    db.prepare('UPDATE documents SET job_id = ?, storage_path = ? WHERE id = ?').run(job, `f${last}`, last);
  };
  add({ sequence: 2, schoolYear: '2026-2027' });
  add({ series: ['D'] });
  add({ sequence: null });
  add({ docType: 'examen_blanc', sequence: null });
  const r = lotReport(db, job, { classLevel: 'Tle', series: 'C', subjectGroup: 'mathematiques' }, (p) => p !== `f${last}`);
  assert.equal(r.bySequence[2].length, 1);
  assert.equal(r.offTarget, 1);
  assert.equal(r.toClassify.length, 1);
  assert.equal(r.byCategory['Examen blanc'], 1);
  assert.equal(r.filesMissing, 1);
});

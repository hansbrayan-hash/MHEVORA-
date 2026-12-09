import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import { openDatabase } from '../src/db.ts';
import { loadConfig } from '../src/config.ts';
import { createApi } from '../src/api/server.ts';
import { FileStore } from '../src/storage/files.ts';
import { JobRunner } from '../src/jobs/runner.ts';
import { detectTools } from '../src/extract/tools.ts';
import { listActivities, upsertActivities, registerStudent, validateActivity } from '../src/student/store.ts';

const tools = await detectTools();

function activity(id: string, extra: Record<string, unknown> = {}) {
  return {
    id, studentId: 'nimporte', kind: 'question', subjectId: 'maths', chapterId: 'suites', notions: ['recurrence'], title: 'Q', startedAt: 1, endedAt: 2, activeMs: 60_000,
    status: 'completed', classification: { source: 'auto', confidence: 0.8, status: 'confirmed' }, errors: [], evidence: [], updatedAt: 100, ...extra,
  };
}

test('validation : formes invalides refusées', () => {
  assert.equal(validateActivity(activity('act_ok_1')), null);
  assert.match(validateActivity(activity('x'))!, /identifiant/);
  assert.match(validateActivity(activity('act_bad_kind', { kind: 'pirate' }))!, /type/);
  assert.match(validateActivity(activity('act_no_subject', { subjectId: null }))!, /matière manquante/);
  assert.equal(validateActivity(activity('act_pending', { subjectId: null, classification: { source: 'auto', confidence: 0.2, status: 'pending' } })), null, 'activité à confirmer acceptée sans matière');
  assert.match(validateActivity(activity('act_long', { activeMs: 1e12 }))!, /invraisemblable/);
});

test('synchronisation : sans doublon, version récente, temps conservé, élève du jeton imposé', () => {
  const db = openDatabase(':memory:');
  const s1 = registerStudent(db, null).studentId;
  const s2 = registerStudent(db, null).studentId;
  upsertActivities(db, s1, [activity('act_a_0001'), activity('act_a_0001'), activity('act_b_0001')]);
  assert.equal(listActivities(db, s1).activities.length, 2);
  assert.equal(listActivities(db, s1).activities[0].studentId, s1, 'identifiant fourni ignoré');
  // Version plus ancienne : ignorée ; version récente avec moins de temps : temps conservé.
  upsertActivities(db, s1, [activity('act_a_0001', { title: 'ancien', updatedAt: 50 })]);
  upsertActivities(db, s1, [activity('act_a_0001', { title: 'nouveau', updatedAt: 200, activeMs: 10_000 })]);
  const a = listActivities(db, s1).activities.find((x) => x.id === 'act_a_0001')!;
  assert.equal(a.title, 'nouveau');
  assert.equal(a.activeMs, 60_000);
  // Isolation : le même identifiant chez un autre élève est une autre activité.
  upsertActivities(db, s2, [activity('act_a_0001', { title: 'autre élève' })]);
  assert.equal(listActivities(db, s2).activities.length, 1);
  assert.equal(listActivities(db, s1).activities.find((x) => x.id === 'act_a_0001')!.title, 'nouveau');
  // Synchronisation incrémentale.
  const { serverTime } = listActivities(db, s1);
  assert.equal(listActivities(db, s1, Number(serverTime)).activities.length, 0);
  upsertActivities(db, s1, [activity('act_c_0001')]);
  assert.deepEqual(listActivities(db, s1, Number(serverTime)).activities.map((x) => x.id), ['act_c_0001']);
});

test('API élève : inscription, jeton obligatoire, cloisonnement des comptes, analyse de pièces', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-student-'));
  const db = openDatabase(':memory:');
  const cfg = loadConfig({ dataDir: dir, adminToken: 'x'.repeat(20) });
  const server = createApi({ db, cfg, runner: new JobRunner(db, cfg), store: new FileStore(dir) });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const post = (path: string, body: unknown, token?: string) =>
    fetch(`${base}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });
  try {
    const r1 = await (await post('/api/student/register', { localId: 'local-1' })).json() as { studentId: string; token: string };
    const r2 = await (await post('/api/student/register', {})).json() as { studentId: string; token: string };
    assert.match(r1.studentId, /^stu_/);
    assert.ok(r1.token.length >= 40);
    // Le jeton n'est pas stocké en clair.
    assert.equal((db.prepare('SELECT COUNT(*) AS n FROM students WHERE token_hash = ?').get(r1.token) as { n: number }).n, 0);

    assert.equal((await fetch(`${base}/api/student/activities`)).status, 401);
    assert.equal((await fetch(`${base}/api/student/activities`, { headers: { Authorization: 'Bearer faux-jeton-de-plus-de-vingt-caracteres' } })).status, 401);

    const push = await (await post('/api/student/activities', { activities: [activity('act_api_001'), { id: 'bad' }] }, r1.token)).json() as { accepted: string[]; rejected: unknown[] };
    assert.deepEqual(push.accepted, ['act_api_001']);
    assert.equal(push.rejected.length, 1);
    const mine = await (await fetch(`${base}/api/student/activities`, { headers: { Authorization: `Bearer ${r1.token}` } })).json() as { activities: { id: string }[] };
    assert.equal(mine.activities.length, 1);
    const theirs = await (await fetch(`${base}/api/student/activities`, { headers: { Authorization: `Bearer ${r2.token}` } })).json() as { activities: unknown[] };
    assert.equal(theirs.activities.length, 0, 'un élève ne voit jamais les activités d’un autre');

    const summary = await (await fetch(`${base}/api/student/summary`, { headers: { Authorization: `Bearer ${r1.token}` } })).json() as { subject: string; activities: number }[];
    assert.equal(summary[0].subject, 'maths');

    // Épreuve PDF importée : lue, classée (séquence), dédoublonnée ; invisible pour un autre élève.
    const pdf = readFileSync(new URL('./fixtures/analysis/natif-formules.pdf', import.meta.url));
    const up = (token: string, body: Buffer, type: string, kind = 'exam') =>
      fetch(`${base}/api/student/submissions`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': type, 'X-Kind': kind, 'X-Activity-Id': 'act_api_001', 'X-Filename': 'epreuve.pdf' }, body: new Blob([new Uint8Array(body)]) });
    const s1 = await up(r1.token, pdf, 'application/pdf');
    assert.equal(s1.status, 201);
    const a1 = await s1.json() as { id: string; duplicate: boolean; readable: boolean; text: string; exam: { sequence: number; subject: string; docType: string } };
    assert.equal(a1.duplicate, false);
    if (tools.pdftotext) {
      assert.equal(a1.readable, true);
      assert.match(a1.text, /f\(x\) = x² − 3x \+ 2/);
      assert.equal(a1.exam.sequence, 3);
      assert.equal(a1.exam.subject, 'mathematiques');
      assert.equal(a1.exam.docType, 'epreuve_sequence');
    }
    const again = await (await up(r1.token, pdf, 'application/pdf')).json() as { id: string; duplicate: boolean };
    assert.equal(again.duplicate, true);
    assert.equal(again.id, a1.id);
    assert.equal((await fetch(`${base}/api/student/submissions/${a1.id}`, { headers: { Authorization: `Bearer ${r2.token}` } })).status, 404, 'pièce d’un autre élève inaccessible');
    assert.equal((await fetch(`${base}/api/student/submissions/${a1.id}/file`, { headers: { Authorization: `Bearer ${r1.token}` } })).status, 200);

    assert.equal((await up(r1.token, Buffer.from('<html>'), 'text/html')).status, 415);
    assert.equal((await up(r1.token, Buffer.from('pas un pdf'), 'application/pdf')).status, 415);
  } finally {
    server.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('photo d’exercice : texte lu par OCR', { skip: !tools.tesseract && 'OCR absent' }, async () => {
  const { analyzeSubmission } = await import('../src/student/api.ts');
  const { execFileSync } = await import('node:child_process');
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-photo-'));
  try {
    // Rendu de la page scannée de test en image PNG (comme une photo d'exercice).
    execFileSync('pdftoppm', ['-r', '150', '-png', '-singlefile', new URL('./fixtures/analysis/scan.pdf', import.meta.url).pathname, join(dir, 'photo')]);
    const r = await analyzeSubmission(readFileSync(join(dir, 'photo.png')), 'image/png', 'png', 'photo.png', { analyze: { ocr: true, maxOcrPages: 5, ocrDpi: 300 } });
    assert.equal(r.readable, true);
    assert.equal(r.ocr, true);
    assert.match(r.text, /projectile/);
    assert.equal(r.exam.subject, 'physique');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

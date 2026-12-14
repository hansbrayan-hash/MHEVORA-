/**
 * AUDIT DE SÉCURITÉ — tests d'attaque concrets contre l'API réelle (serveur HTTP lancé sur une base temporaire).
 * Chaque test reproduit une tentative d'un attaquant (élève curieux, robot, inconnu) et vérifie qu'elle échoue.
 * Résultats documentés dans docs/SECURITE.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, statSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import type { AddressInfo } from 'node:net';
import { openDatabase } from '../src/db.ts';
import { loadConfig } from '../src/config.ts';
import { createApi } from '../src/api/server.ts';
import { FileStore } from '../src/storage/files.ts';
import { JobRunner } from '../src/jobs/runner.ts';

const ADMIN = 'jeton-admin-de-test-tres-long-0123456789';

function activity(id: string, extra: Record<string, unknown> = {}) {
  return {
    id, studentId: 'nimporte', kind: 'question', subjectId: 'maths', chapterId: 'suites', notions: [], title: 'Q', startedAt: 1, endedAt: 2, activeMs: 60_000,
    status: 'completed', classification: { source: 'auto', confidence: 0.8, status: 'confirmed' }, errors: [], evidence: [], updatedAt: 100, ...extra,
  };
}

async function withServer(fn: (ctx: { base: string; dir: string; db: ReturnType<typeof openDatabase> }) => Promise<void>) {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-secu-'));
  const db = openDatabase(join(dir, 'mhevora.db'));
  const cfg = loadConfig({ dataDir: dir, adminToken: ADMIN });
  const server = createApi({ db, cfg, runner: new JobRunner(db, cfg), store: new FileStore(dir) });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  try {
    await fn({ base: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, dir, db });
  } finally {
    server.close();
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

const bearer = (t: string) => ({ Authorization: `Bearer ${t}` });

async function register(base: string) {
  const r = await fetch(`${base}/api/student/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  assert.equal(r.status, 201);
  return (await r.json()) as { studentId: string; token: string };
}

test('A1 — un élève ne peut ni lire ni modifier les données d’un autre élève', async () => {
  await withServer(async ({ base }) => {
    const alice = await register(base);
    const bob = await register(base);
    const push = (t: string, list: unknown[]) => fetch(`${base}/api/student/activities`, { method: 'POST', headers: { ...bearer(t), 'Content-Type': 'application/json' }, body: JSON.stringify({ activities: list }) });
    await push(alice.token, [activity('act_alice_1', { title: 'secret d’Alice' })]);

    // Bob envoie une activité en se faisant passer pour Alice (studentId falsifié) et avec le même identifiant.
    await push(bob.token, [activity('act_alice_1', { studentId: alice.studentId, title: 'écrasé par Bob', updatedAt: 999 })]);
    const a = (await (await fetch(`${base}/api/student/activities`, { headers: bearer(alice.token) })).json()) as { activities: { id: string; title: string; studentId: string }[] };
    assert.equal(a.activities.length, 1);
    assert.equal(a.activities[0].title, 'secret d’Alice', 'l’activité d’Alice n’a pas été modifiée');
    const b = (await (await fetch(`${base}/api/student/activities`, { headers: bearer(bob.token) })).json()) as { activities: { title: string; studentId: string }[] };
    assert.ok(b.activities.every((x) => x.studentId === bob.studentId && x.title !== 'secret d’Alice'), 'Bob ne voit que ses propres données');

    // Lecture « depuis le début » et synthèse : toujours limitées à l’élève du jeton.
    const all = (await (await fetch(`${base}/api/student/activities?since=-1`, { headers: bearer(bob.token) })).json()) as { activities: unknown[] };
    assert.equal(all.activities.length, 1);
    const sum = (await (await fetch(`${base}/api/student/summary`, { headers: bearer(bob.token) })).json()) as { activities: number }[];
    assert.equal(sum.reduce((s, x) => s + x.activities, 0), 1);
  });
});

test('A2 — documents personnels : jamais accessibles à un autre élève ni sans jeton', async () => {
  await withServer(async ({ base, dir }) => {
    const alice = await register(base);
    const bob = await register(base);
    const pdf = readFileSync(new URL('./fixtures/analysis/natif-formules.pdf', import.meta.url));
    const up = await fetch(`${base}/api/student/submissions`, { method: 'POST', headers: { ...bearer(alice.token), 'Content-Type': 'application/pdf' }, body: new Blob([new Uint8Array(pdf)]) });
    assert.equal(up.status, 201);
    const { id } = (await up.json()) as { id: string };
    for (const path of [`/api/student/submissions/${id}`, `/api/student/submissions/${id}/file`]) {
      assert.equal((await fetch(`${base}${path}`, { headers: bearer(bob.token) })).status, 404, `${path} refusé à un autre élève`);
      assert.equal((await fetch(`${base}${path}`)).status, 401, `${path} refusé sans jeton`);
    }
    // Les fichiers personnels ne sont pas servis par la bibliothèque publique ni par l'interface d'administration statique.
    const sha = readdirSync(join(dir, 'student-files', alice.studentId))[0];
    for (const path of [`/admin/../data/student-files/${alice.studentId}/${sha}`, `/api/library/${id}/file`, `/student-files/${alice.studentId}/${sha}`]) {
      assert.notEqual((await fetch(`${base}${path}`)).status, 200, `${path} non exposé`);
    }
  });
});

test('A3 — administration : refusée sans jeton, avec un faux jeton, avec un jeton élève, et via l’URL', async () => {
  await withServer(async ({ base }) => {
    const eleve = await register(base);
    assert.equal((await fetch(`${base}/api/admin/stats`, { headers: bearer(ADMIN) })).status, 200, 'le bon jeton fonctionne');
    const refused = async (r: Promise<Response>, label: string) => assert.ok([401, 429].includes((await r).status), label);
    const routes = ['/api/admin/documents', '/api/admin/jobs', '/api/admin/stats', '/api/admin/sources'];
    for (const r of routes) {
      await refused(fetch(`${base}${r}`), `${r} sans jeton`);
      await refused(fetch(`${base}${r}`, { headers: bearer('mauvais-jeton-de-quarante-caracteres-xx') }), `${r} faux jeton`);
      await refused(fetch(`${base}${r}`, { headers: bearer(eleve.token) }), `${r} jeton élève`);
      await refused(fetch(`${base}${r}?token=${ADMIN}`), `${r} jeton dans l’URL ignoré`);
      await refused(fetch(`${base}${r}`, { headers: { Authorization: ADMIN } }), `${r} sans « Bearer »`);
    }
    // Opérations d'écriture également protégées.
    await refused(fetch(`${base}/api/admin/documents/1/publish`, { method: 'POST' }), 'publication');
    await refused(fetch(`${base}/api/admin/jobs`, { method: 'POST', body: '{}' }), 'lancement de recherche');

  });
});

test('A4 — administration : tentatives répétées de jeton bloquées (anti force brute)', async () => {
  await withServer(async ({ base }) => {
    let last = 0;
    for (let i = 0; i < 12; i++) last = (await fetch(`${base}/api/admin/stats`, { headers: bearer(`essai-${i}-xxxxxxxxxxxxxxxxxxxxxxxx`) })).status;
    assert.equal(last, 429, 'après 10 échecs, l’adresse est temporairement bloquée');
    assert.equal((await fetch(`${base}/api/admin/stats`, { headers: bearer(ADMIN) })).status, 429, 'même le bon jeton attend la fin du blocage');
  });
});

test('A5 — jeton administrateur trop court : administration désactivée', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-secu-'));
  const db = openDatabase(':memory:');
  const cfg = loadConfig({ dataDir: dir, adminToken: 'court' });
  const server = createApi({ db, cfg, runner: new JobRunner(db, cfg), store: new FileStore(dir) });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  try {
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    assert.equal((await fetch(`${base}/api/admin/stats`, { headers: bearer('court') })).status, 401);
  } finally {
    server.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('A6 — traversée de répertoires : aucun fichier hors de l’interface servi', async () => {
  await withServer(async ({ base }) => {
    for (const p of ['/admin/../src/config.ts', '/admin/%2e%2e/src/config.ts', '/admin/..%2f..%2fpackage.json', '/admin/%2e%2e%2f%2e%2e%2f.env', '/admin/....//src/db.ts']) {
      const r = await fetch(`${base}${p}`);
      const body = await r.text();
      assert.ok(r.status === 404 || !/adminToken|ADMIN_TOKEN|CREATE TABLE/.test(body), `${p} → ${r.status}`);
    }
  });
});

test('A7 — injections SQL : paramètres hostiles sans effet', async () => {
  await withServer(async ({ base, db }) => {
    const eleve = await register(base);
    const hostile = ["' OR '1'='1", '1; DROP TABLE students; --', "1 UNION SELECT token_hash FROM students"];
    for (const h of hostile) {
      assert.equal((await fetch(`${base}/api/student/submissions/${encodeURIComponent(h)}`, { headers: bearer(eleve.token) })).status, 404);
      const r = await fetch(`${base}/api/student/activities?since=${encodeURIComponent(h)}`, { headers: bearer(eleve.token) });
      assert.equal(r.status, 200);
      assert.equal(((await r.json()) as { activities: unknown[] }).activities.length, 0);
      assert.equal((await fetch(`${base}/api/library?subject=${encodeURIComponent(h)}`)).status, 200);
      assert.equal((await fetch(`${base}/api/library/${encodeURIComponent(h)}`)).status, 404);
      assert.equal((await fetch(`${base}/api/student/activities`, { headers: bearer(h + 'xxxxxxxxxxxxxxxxxxxx') })).status, 401);
    }
    // Activité contenant du SQL : stockée comme texte, rien d'exécuté.
    const r = await fetch(`${base}/api/student/activities`, { method: 'POST', headers: { ...bearer(eleve.token), 'Content-Type': 'application/json' }, body: JSON.stringify({ activities: [activity('act_sql_0001', { title: "'); DROP TABLE students; --" })] }) });
    assert.equal(r.status, 200);
    assert.ok((db.prepare('SELECT COUNT(*) AS n FROM students').get() as { n: number }).n >= 1, 'table students intacte');
  });
});

test('A8 — importations : types, tailles et contenus déguisés refusés', async () => {
  await withServer(async ({ base }) => {
    const eleve = await register(base);
    const up = (body: Buffer, type: string, headers: Record<string, string> = {}) =>
      fetch(`${base}/api/student/submissions`, { method: 'POST', headers: { ...bearer(eleve.token), 'Content-Type': type, ...headers }, body: new Blob([new Uint8Array(body)]) });
    assert.equal((await up(Buffer.from('<script>alert(1)</script>'), 'text/html')).status, 415, 'HTML refusé');
    assert.equal((await up(Buffer.from('MZ\x90\x00 exécutable'), 'application/octet-stream')).status, 415, 'exécutable refusé');
    assert.equal((await up(Buffer.from('<html><script>alert(1)</script></html>'), 'image/png')).status, 415, 'HTML déguisé en PNG refusé');
    assert.equal((await up(Buffer.from('<svg onload=alert(1)>'), 'image/jpeg')).status, 415, 'SVG déguisé en JPEG refusé');
    assert.equal((await up(Buffer.from('pas un pdf'), 'application/pdf')).status, 415, 'faux PDF refusé');
    assert.equal((await up(Buffer.alloc(0), 'application/pdf')).status, 400, 'fichier vide refusé');
    const big = Buffer.alloc(16 * 1024 * 1024, 0x20);
    big.write('%PDF-');
    assert.equal((await up(big, 'application/pdf')).status, 413, 'fichier trop volumineux refusé');
    // Nom de fichier hostile : nettoyé, jamais utilisé comme chemin.
    const pdf = readFileSync(new URL('./fixtures/analysis/natif-formules.pdf', import.meta.url));
    const ok = await up(pdf, 'application/pdf', { 'X-Filename': encodeURIComponent('../../../etc/passwd<script>.pdf') });
    assert.equal(ok.status, 201);
    const { id } = (await ok.json()) as { id: string };
    const meta = (await (await fetch(`${base}/api/student/submissions/${id}`, { headers: bearer(eleve.token) })).json()) as { filename: string };
    assert.ok(!/[/<>]/.test(meta.filename), `nom nettoyé : ${meta.filename}`);
    // Fichier rendu avec des en-têtes qui empêchent toute exécution dans un navigateur.
    const f = await fetch(`${base}/api/student/submissions/${id}/file`, { headers: bearer(eleve.token) });
    assert.match(f.headers.get('content-security-policy') ?? '', /sandbox/);
    assert.equal(f.headers.get('x-content-type-options'), 'nosniff');
  });
});

test('A9 — sessions : jetons malformés, trop longs ou absents refusés ; jeton jamais stocké en clair', async () => {
  await withServer(async ({ base, db }) => {
    const eleve = await register(base);
    for (const h of ['', 'Bearer ', 'Bearer court', `Basic ${eleve.token}`, `Bearer ${'a'.repeat(5000)}`, `Bearer ${eleve.token}x`]) {
      assert.equal((await fetch(`${base}/api/student/activities`, { headers: h ? { Authorization: h } : {} })).status, 401, `« ${h.slice(0, 20)}… » refusé`);
    }
    const row = db.prepare('SELECT token_hash FROM students WHERE id = ?').get(eleve.studentId) as { token_hash: string };
    assert.notEqual(row.token_hash, eleve.token);
    assert.ok(!JSON.stringify(db.prepare('SELECT * FROM students').all()).includes(eleve.token), 'jeton absent de la base');
  });
});

test('A10 — données reçues validées ; volumes abusifs limités', async () => {
  await withServer(async ({ base }) => {
    const eleve = await register(base);
    const post = (body: string) => fetch(`${base}/api/student/activities`, { method: 'POST', headers: { ...bearer(eleve.token), 'Content-Type': 'application/json' }, body });
    assert.equal((await post('{pas du json')).status, 400);
    assert.equal((await post(JSON.stringify({ activities: Array.from({ length: 201 }, (_, i) => activity(`act_many_${i}`)) }))).status, 400, 'lot trop grand');
    const r = (await (await post(JSON.stringify({ activities: [activity('x'), activity('act_okkk_1', { kind: 'pirate' }), activity('act_okkk_2', { activeMs: -5 }), activity('act_okkk_3', { title: 'x'.repeat(70_000) })] }))).json()) as { rejected: unknown[]; accepted: unknown[] };
    assert.equal(r.accepted.length, 0);
    assert.equal(r.rejected.length, 4);
    assert.equal((await post('x'.repeat(5 * 1024 * 1024))).status, 413, 'corps trop volumineux');
    // Erreur : message court, jamais de trace technique.
    const e = await (await post('{pas du json')).text();
    assert.ok(!/at |\.ts:|stack/i.test(e), e);
  });
});

test('A11 — création massive de comptes limitée', async () => {
  await withServer(async ({ base }) => {
    let last = 0;
    for (let i = 0; i < 21; i++) last = (await fetch(`${base}/api/student/register`, { method: 'POST', body: '{}' })).status;
    assert.equal(last, 429);
  });
});

test('A12 — bibliothèque publique : seuls les documents publiés sont visibles', async () => {
  await withServer(async ({ base, db }) => {
    db.prepare(
      `INSERT INTO documents (sha256, url, final_url, source_domain, authority, title, mime, size_bytes, storage_path, pages, text_chars, detected, metadata, flags, status, rights_status, collected_at)
       VALUES ('${'a'.repeat(64)}', 'https://x.test/a.pdf', 'https://x.test/a.pdf', 'x.test', 'third_party', 'Brouillon', 'application/pdf', 10, 'aa/x.pdf', 1, 10, '{}', '{"title":"Brouillon","series":[],"chapters":[]}', '[]', 'pending_review', 'unknown', '2026-01-01')`,
    ).run();
    const list = (await (await fetch(`${base}/api/library`)).json()) as unknown[];
    assert.equal(list.length, 0);
    assert.equal((await fetch(`${base}/api/library/1`)).status, 404);
    assert.equal((await fetch(`${base}/api/library/1/file`)).status, 404);
  });
});

test('A13 — fichiers de données : base et pièces des élèves illisibles par les autres utilisateurs du serveur', async () => {
  await withServer(async ({ base, dir }) => {
    const eleve = await register(base);
    const pdf = readFileSync(new URL('./fixtures/analysis/natif-formules.pdf', import.meta.url));
    await fetch(`${base}/api/student/submissions`, { method: 'POST', headers: { ...bearer(eleve.token), 'Content-Type': 'application/pdf' }, body: new Blob([new Uint8Array(pdf)]) });
    const mode = (p: string) => statSync(p).mode & 0o777;
    assert.equal(mode(join(dir, 'mhevora.db')) & 0o077, 0, `base : ${mode(join(dir, 'mhevora.db')).toString(8)}`);
    const sdir = join(dir, 'student-files', eleve.studentId);
    assert.equal(mode(sdir) & 0o077, 0, `dossier élève : ${mode(sdir).toString(8)}`);
    for (const f of readdirSync(sdir)) assert.equal(mode(join(sdir, f)) & 0o077, 0, `pièce : ${mode(join(sdir, f)).toString(8)}`);
  });
});

test('A14 — aucun secret dans le code publié ni dans l’application mobile', () => {
  const root = resolve(import.meta.dirname, '..', '..');
  const files = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter((f) => f && !/\.(png|jpe?g|pdf|mp4|ttf|otf|ico|gif|webp|lock)$/i.test(f) && !f.startsWith('server/test/fixtures/'));
  const patterns: [string, RegExp][] = [
    ['clé Google', /AIza[0-9A-Za-z_-]{35}/],
    ['clé OpenAI / Anthropic', /\bsk-(?:ant-)?[A-Za-z0-9_-]{20,}/],
    ['clé privée', /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/],
    ['jeton GitHub', /\bgh[pousr]_[A-Za-z0-9]{30,}/],
    ['secret renseigné', /^(?:ADMIN_TOKEN|BRAVE_API_KEY|GOOGLE_CSE_KEY)[ \t]*=[ \t]*\S{8,}/m],
  ];
  const hits: string[] = [];
  for (const f of files) {
    let txt: string;
    try {
      txt = readFileSync(join(root, f), 'utf8');
    } catch {
      continue;
    }
    for (const [label, re] of patterns) if (re.test(txt)) hits.push(`${f} : ${label}`);
  }
  assert.deepEqual(hits, []);
  // L'application ne lit que deux variables publiques, non secrètes : l'adresse du serveur
  // et l'environnement (développement ou démonstration).
  const appEnv = execFileSync('git', ['grep', '-ho', 'EXPO_PUBLIC_[A-Z_]*', '--', 'src', 'app.json'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
  assert.deepEqual([...new Set(appEnv)].sort(), ['EXPO_PUBLIC_API_URL', 'EXPO_PUBLIC_APP_ENV']);
  const ignored = readFileSync(join(root, '.gitignore'), 'utf8');
  assert.match(ignored, /^server\/\.env$/m);
  assert.match(ignored, /^server\/data\/$/m);
});

test('A15 — sauvegarde puis restauration vérifiée (intégrité et contenu)', async () => {
  const { backup, verifyBackup } = await import('../src/ops/backup.ts');
  await withServer(async ({ base, dir, db }) => {
    const eleve = await register(base);
    await fetch(`${base}/api/student/activities`, { method: 'POST', headers: { ...bearer(eleve.token), 'Content-Type': 'application/json' }, body: JSON.stringify({ activities: [activity('act_bkp_0001')] }) });
    const r = backup(db, dir, { keep: 2 });
    assert.equal(r.counts.students, 1);
    assert.equal(r.counts.student_activities, 1);
    assert.deepEqual(verifyBackup(r.dir, r.counts), { ok: true, problems: [] });
    assert.equal(statSync(join(r.dir, 'mhevora.db')).mode & 0o077, 0, 'sauvegarde privée');
    // Restauration réelle : la copie s'ouvre comme base de l'application et contient les données de l'élève.
    const restored = openDatabase(join(r.dir, 'mhevora.db'));
    assert.equal((restored.prepare('SELECT COUNT(*) AS n FROM student_activities WHERE student_id = ?').get(eleve.studentId) as { n: number }).n, 1);
    restored.close();
    // Une sauvegarde altérée est détectée.
    assert.equal(verifyBackup(r.dir, { ...r.counts, students: 2 }).ok, false);
    // Rotation : seules les 2 plus récentes sont gardées.
    backup(db, dir, { keep: 2, withFiles: false, now: new Date(Date.now() + 1000) });
    backup(db, dir, { keep: 2, withFiles: false, now: new Date(Date.now() + 2000) });
    assert.equal(readdirSync(join(dir, 'backups')).length, 2);
  });
});

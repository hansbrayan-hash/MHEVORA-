import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadConfig } from '../src/config.ts';
import { openDatabase } from '../src/db.ts';
import { seedSources, upsertSource } from '../src/sources.ts';
import { JobRunner, createJob } from '../src/jobs/runner.ts';
import { FetchRefused, type Fetcher, type FetchResult } from '../src/collect/fetcher.ts';
import { FileStore } from '../src/storage/files.ts';
import { createApi } from '../src/api/server.ts';
import { assertSafeUrlSyntax } from '../src/security/urlGuard.ts';
import { isAllowed, parseRobots } from '../src/collect/robots.ts';
import { detectAnomalies, extractLinks } from '../src/collect/html.ts';
import { buildPdf } from './fixtures/pdf.ts';

/**
 * Simulation d'un mini-web LOCAL pour tester la chaîne complète.
 * Ces tests ne constituent pas une collecte réelle : les domaines ci-dessous sont fictifs (.test).
 */
const EPREUVE = buildPdf(['REPUBLIQUE DU CAMEROUN', 'Lycee de test - Annee scolaire 2023-2024', 'Epreuve de mathematiques - Classe de Terminale C', 'Deuxieme sequence', 'Exercice 1 : nombres complexes. Exercice 2 : suites numeriques. Calculer la limite de la suite.', 'Probleme : etude de fonction, derivee, logarithme, integrale et primitive.'], { compress: true });
const SITE: Record<string, { type: string; body: Buffer | string }> = {
  'https://officiel.test/': { type: 'text/html', body: '<?php if (strpos($_SERVER["HTTP_USER_AGENT"], "googlebot")) { include "x"; } ?>' },
  'https://ecole.test/wp-json/wp/v2/search?search=maths+terminale+C&per_page=100': { type: 'application/json', body: JSON.stringify([{ url: 'https://ecole.test/epreuve-maths-tle-c/', title: 'Épreuve de maths Terminale C 2023-2024', type: 'post' }, { url: 'https://ecole.test/philo-tle-a/', title: 'Philosophie Terminale A', type: 'post' }]) },
  'https://ecole.test/epreuve-maths-tle-c/': { type: 'text/html', body: `<html><title>Épreuve</title><a href="/files/seq2-maths-tle-c.pdf">Télécharger</a> <a href="/files/copie.pdf">Maths Tle C (copie)</a> <a href="https://drive.google.com/file/d/abc/view">Maths Terminale C corrigé</a> <a href="https://www.scribd.com/document/1/Maths-Terminale-C">Maths Terminale C</a> <a href="/files/bepc-francais.pdf">BEPC français</a></html>` },
  'https://ecole.test/files/seq2-maths-tle-c.pdf': { type: 'application/pdf', body: EPREUVE },
  'https://ecole.test/files/copie.pdf': { type: 'application/pdf', body: EPREUVE },
};

class FakeFetcher {
  requested: string[] = [];
  async get(url: string): Promise<FetchResult> {
    this.requested.push(url);
    const page = SITE[url];
    if (!page) throw new FetchRefused('HTTP 404', 'http');
    return { url, finalUrl: url, status: 200, contentType: page.type, lastModified: null, body: Buffer.from(page.body) };
  }
}

function setup() {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-'));
  const cfg = loadConfig({ dataDir: dir, searchProvider: 'none', adminToken: 'jeton-de-test-suffisamment-long', perHostDelayMs: 0 });
  const db = openDatabase(':memory:');
  seedSources(db);
  db.prepare("UPDATE sources SET access = 'disabled'").run(); // aucune source réelle dans les tests
  upsertSource(db, { domain: 'officiel.test', label: 'Officiel (test)', authority: 'official', verified: true, access: 'crawl', seed_urls: ['https://officiel.test/'], notes: null });
  upsertSource(db, { domain: 'ecole.test', label: 'École (test)', authority: 'third_party', verified: true, access: 'wordpress', seed_urls: [], notes: null });
  upsertSource(db, { domain: 'scribd.com', label: 'Scribd', authority: 'reference_only', verified: true, access: 'reference_only', seed_urls: [], notes: null });
  const fake = new FakeFetcher();
  const runner = new JobRunner(db, cfg, () => fake as unknown as Fetcher);
  return { dir, cfg, db, runner, fake, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

test('chaîne complète : anomalie officielle, recherche sur site, filtrage, téléchargement, doublon, références', async () => {
  const { db, cfg, runner, fake, cleanup } = setup();
  const id = createJob(db, cfg, { kind: 'documents', classLevel: 'Tle', series: 'C', subject: 'mathematiques' }, 'test');
  await runner.runJob(id, { kind: 'documents', classLevel: 'Tle', series: 'C', subject: 'mathematiques' });

  const health = (db.prepare("SELECT health FROM sources WHERE domain = 'officiel.test'").get() as { health: string }).health;
  assert.match(health, /PHP/);
  assert.ok(!fake.requested.includes('https://ecole.test/philo-tle-a/'), 'article hors sujet non exploré');
  assert.ok(!fake.requested.includes('https://ecole.test/files/bepc-francais.pdf'), 'PDF hors sujet non téléchargé');

  const docs = db.prepare('SELECT * FROM documents').all() as Record<string, string>[];
  assert.equal(docs.length, 1, 'un seul document : la copie identique est un doublon');
  const meta = JSON.parse(docs[0].metadata);
  assert.equal(meta.classLevel, 'Tle');
  assert.equal(meta.subject, 'mathematiques');
  assert.equal(meta.sequence, 2);
  assert.equal(docs[0].status, 'pending_review');
  assert.equal(docs[0].referrer, 'https://ecole.test/epreuve-maths-tle-c/');
  const codes = JSON.parse(docs[0].flags).map((f: { code: string }) => f.code);
  assert.ok(codes.includes('third_party_source'));
  assert.ok(codes.includes('unverified_official_claim'), 'en-tête « République du Cameroun » sur un site tiers');
  const urls = db.prepare('SELECT url FROM document_urls').all();
  assert.equal(urls.length, 2);

  const links = db.prepare('SELECT url, reason FROM discovered_links').all() as { url: string; reason: string }[];
  assert.ok(links.some((l) => l.url.includes('drive.google.com')));
  assert.ok(links.some((l) => l.url.includes('scribd.com') && /référencé/.test(l.reason)));
  assert.ok(!fake.requested.some((u) => u.includes('scribd') || u.includes('drive.google')), 'aucun téléchargement Scribd / Drive');
  cleanup();
});

test('reprise : une tâche « en cours » lors d’un arrêt est rejouée', async () => {
  const { db, cfg, runner, cleanup } = setup();
  const id = createJob(db, cfg, { kind: 'documents', classLevel: 'Tle', series: 'C', subject: 'mathematiques' }, 'test');
  db.prepare("UPDATE jobs SET status = 'running' WHERE id = ?").run(id);
  db.prepare("UPDATE tasks SET status = 'running' WHERE job_id = ?").run(id);
  runner.recover();
  assert.equal((db.prepare('SELECT status FROM jobs WHERE id = ?').get(id) as { status: string }).status, 'queued');
  await runner.runJob(id, { kind: 'documents', classLevel: 'Tle', series: 'C', subject: 'mathematiques' });
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM tasks WHERE job_id = ? AND status IN ('pending','running')").get(id) as { n: number }).n, 0);
  assert.equal((db.prepare('SELECT COUNT(*) AS n FROM documents').get() as { n: number }).n, 1);
  cleanup();
});

test('API : accès admin protégé, publication soumise aux droits, bibliothèque publique limitée', async () => {
  const { db, cfg, runner, dir, cleanup } = setup();
  const id = createJob(db, cfg, { kind: 'documents', classLevel: 'Tle', series: 'C', subject: 'mathematiques' }, 'test');
  await runner.runJob(id, { kind: 'documents', classLevel: 'Tle', series: 'C', subject: 'mathematiques' });
  const server = createApi({ db, cfg, runner, store: new FileStore(dir) }).listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  const auth = { Authorization: `Bearer ${cfg.adminToken}`, 'Content-Type': 'application/json' };
  try {
    assert.equal((await fetch(`${base}/api/admin/documents`)).status, 401);
    assert.equal((await fetch(`${base}/api/admin/documents`, { headers: { Authorization: 'Bearer mauvais' } })).status, 401);
    const docs = await (await fetch(`${base}/api/admin/documents?status=pending_review`, { headers: auth })).json();
    const docId = docs[0].id;
    const file = await fetch(`${base}/api/admin/documents/${docId}/file`, { headers: auth });
    assert.equal(file.headers.get('content-type'), 'application/pdf');
    assert.equal(file.headers.get('x-content-type-options'), 'nosniff');
    assert.ok((await file.arrayBuffer()).byteLength > 100);

    assert.equal((await fetch(`${base}/api/admin/documents/${docId}/publish`, { method: 'POST', headers: auth })).status, 409, 'non accepté');
    await fetch(`${base}/api/admin/documents/${docId}/accept`, { method: 'POST', headers: auth });
    const noRights = await fetch(`${base}/api/admin/documents/${docId}/publish`, { method: 'POST', headers: auth });
    assert.equal(noRights.status, 409, 'droits inconnus');
    const official = await fetch(`${base}/api/admin/documents/${docId}`, { method: 'PATCH', headers: auth, body: JSON.stringify({ rights_status: 'public_official' }) });
    assert.equal(official.status, 400, 'un site tiers ne peut pas être marqué officiel');
    assert.equal((await (await fetch(`${base}/api/library`)).json()).length, 0);

    await fetch(`${base}/api/admin/documents/${docId}`, { method: 'PATCH', headers: auth, body: JSON.stringify({ rights_status: 'authorized', metadata: { chapters: ['complexes', 'suites'] } }) });
    assert.equal((await fetch(`${base}/api/admin/documents/${docId}/publish`, { method: 'POST', headers: auth })).status, 200);
    const lib = await (await fetch(`${base}/api/library?subject=mathematiques&chapter=suites`)).json();
    assert.equal(lib.length, 1);
    assert.equal(lib[0].official, false);
    assert.equal(lib[0].storage_path, undefined);
    assert.equal((await fetch(`${base}/api/library/${docId}/file`)).status, 200);
    const job = await (await fetch(`${base}/api/admin/jobs/${id}`, { headers: auth })).json();
    assert.equal(job.summary.newDocuments, 1);
    assert.equal((await fetch(`${base}/admin/../src/config.ts`)).status, 404);
  } finally {
    server.close();
    cleanup();
  }
});

test('sécurité des URL, robots.txt, liens, anomalies', () => {
  for (const bad of ['http://127.0.0.1/', 'http://localhost/x', 'https://10.0.0.1/', 'file:///etc/passwd', 'https://user:pw@x.com/', 'https://x.com:8080/', 'http://metadata.google.internal/']) assert.throws(() => assertSafeUrlSyntax(bad));
  assert.equal(assertSafeUrlSyntax('https://sujetexa.com/a.pdf').hostname, 'sujetexa.com');
  const rules = parseRobots('User-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php', 'MHEVORA-Collector/0.1');
  assert.equal(isAllowed(rules, '/wp-admin/x'), false);
  assert.equal(isAllowed(rules, '/wp-admin/admin-ajax.php'), true);
  assert.equal(isAllowed(rules, '/wp-content/uploads/a.pdf'), true);
  const links = extractLinks('<a href="/a.pdf#p=2">A &amp; B</a><a href="javascript:alert(1)">x</a>', 'https://s.cm/page/');
  assert.deepEqual(links, [{ url: 'https://s.cm/a.pdf', text: 'A & B' }]);
  assert.equal(detectAnomalies('<html>ok</html>').length, 0);
  assert.equal(detectAnomalies('<b>Parse error</b>: syntax error in /web/index.php on line 4537').length, 1);
});

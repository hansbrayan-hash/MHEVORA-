/**
 * ATTAQUES SIMULTANÉES (audit de sécurité H1, 19 décembre 2026) — chaque test rejoue une attaque trouvée pendant l'audit :
 * B1 limites contournées par des requêtes simultanées et calculs scrypt non plafonnés ; B2 session obtenue avec l'ancien
 * mot de passe pendant un changement ou une récupération ; B3 code de récupération consommé deux fois ; N1 corps JSON null.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import { openDatabase, type DB } from '../src/db.ts';
import { loadConfig } from '../src/config.ts';
import { createApi } from '../src/api/server.ts';
import { FileStore } from '../src/storage/files.ts';
import { JobRunner } from '../src/jobs/runner.ts';
import {
  accountLimiters, authenticateSession, changePassword, hashSecret, login, recover, register, resetScryptPeak, scryptStats,
  SCRYPT_MAX_ACTIVE, SCRYPT_MAX_QUEUE, LOCK_EVERY,
} from '../src/student/accounts.ts';

const PW = 'une phrase de passe sûre';
const PROFILE = { displayName: 'Élève test', classLevel: 'Terminale', series: 'C' };
type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const status = async (p: Promise<unknown>) => {
  try {
    await p;
    return 200;
  } catch (e) {
    return (e as { status?: number }).status ?? 500;
  }
};
const tally = (xs: number[]) => xs.reduce<Record<number, number>>((m, s) => ((m[s] = (m[s] ?? 0) + 1), m), {});
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function withServer(fn: (ctx: { db: DB; post: (p: string, body: string | unknown, token?: string) => Promise<Response> }) => Promise<void>) {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-concurrency-'));
  const db = openDatabase(join(dir, 'mhevora.db'));
  const cfg = loadConfig({ dataDir: dir, adminToken: 'jeton-admin-de-test-tres-long-0123456789', trustedProxies: [] });
  const server = createApi({ db, cfg, runner: new JobRunner(db, cfg), store: new FileStore(dir) });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const post = (p: string, body: string | unknown, token?: string) =>
    fetch(`${base}${p}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: typeof body === 'string' ? body : JSON.stringify(body) });
  try {
    await fn({ db, post });
  } finally {
    server.close();
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

// ─── B1 : limites atomiques ──────────────────────────────────────────────────

test('B1 — 50 essais simultanés sur un compte : un seul examiné à la fois, au plus 5 au total, puis blocage', async () => {
  const db = openDatabase(':memory:');
  await register(db, { pseudo: 'victime', password: PW, ...PROFILE });
  const limiters = accountLimiters();
  const t = 5_000_000;
  // Audit : les 50 étaient tous examinés et le compteur restait à 1.
  const wave1 = await Promise.all(Array.from({ length: 50 }, (_, i) => status(login(db, { pseudo: 'victime', password: `essai numero ${i} xx` }, limiters, '6.6.6.6', t))));
  assert.equal(tally(wave1)[401], 1, `une seule vérification à la fois (${JSON.stringify(tally(wave1))})`);
  assert.equal((db.prepare('SELECT failed_login_count FROM accounts').get() as Json).failed_login_count, 1);
  // Vagues suivantes : jamais plus de 5 essais réellement examinés.
  let examined = 1;
  for (let w = 0; w < 10; w++) {
    const wave = await Promise.all(Array.from({ length: 50 }, (_, i) => status(login(db, { pseudo: 'victime', password: `vague ${w} essai ${i}` }, limiters, `7.7.${w}.${i}`, t))));
    examined += tally(wave)[401] ?? 0;
  }
  assert.equal(examined, LOCK_EVERY, 'exactement 5 essais examinés, quelle que soit la cadence');
  const row = db.prepare('SELECT failed_login_count, locked_until FROM accounts').get() as Json;
  assert.equal(row.failed_login_count, LOCK_EVERY);
  assert.ok(row.locked_until > t, 'compte bloqué');
  assert.equal(await status(login(db, { pseudo: 'victime', password: PW }, accountLimiters(), '1.1.1.1', t)), 429, 'même le bon mot de passe attend la fin du blocage');
  assert.equal(await status(login(db, { pseudo: 'victime', password: PW }, accountLimiters(), '1.1.1.1', t + 15 * 60_000 + 1)), 200);
  db.close();
});

test('B1 — 60 pseudonymes différents en même temps depuis une adresse : au plus 30 essais examinés', async () => {
  const db = openDatabase(':memory:');
  const limiters = accountLimiters();
  const res = await Promise.all(Array.from({ length: 60 }, (_, i) => status(login(db, { pseudo: `inconnu${i}`, password: 'mot de passe faux 1' }, limiters, '6.6.6.6'))));
  const t = tally(res);
  assert.equal(t[401], 30, JSON.stringify(t));
  assert.equal((t[429] ?? 0) + (t[503] ?? 0), 30);
  db.close();
});

test('B1 — 30 inscriptions simultanées depuis une adresse : exactement 10 comptes créés', async () => {
  await withServer(async ({ db, post }) => {
    // Audit : les 30 étaient créés malgré la limite de 10 par heure.
    const res = await Promise.all(Array.from({ length: 30 }, (_, i) => post('/api/account/register', { pseudo: `masse${i}`, password: PW, ...PROFILE }).then((r) => r.status)));
    assert.equal(tally(res)[201], 10, JSON.stringify(tally(res)));
    assert.equal((db.prepare('SELECT COUNT(*) AS n FROM accounts').get() as Json).n, 10);
  });
});

test('B1 — vérification du mot de passe d’un compte connecté : une seule à la fois, compteur atomique', async () => {
  await withServer(async ({ db, post }) => {
    const reg = (await (await post('/api/account/register', { pseudo: 'connecte', password: PW, ...PROFILE })).json()) as Json;
    const res = await Promise.all(Array.from({ length: 20 }, (_, i) =>
      post('/api/account/password', { currentPassword: `faux mot de passe ${i}`, newPassword: 'nouvelle phrase longue' }, reg.session.token).then((r) => r.status)));
    assert.equal(tally(res)[401], 1, JSON.stringify(tally(res)));
    assert.equal(tally(res)[429], 19);
    assert.equal((db.prepare('SELECT failed_login_count FROM accounts').get() as Json).failed_login_count, 1);
  });
});

test('B1 — calculs scrypt plafonnés : jamais plus de 4 en même temps, file bornée, refus 503 sans compter de tentative', async () => {
  resetScryptPeak();
  const n = SCRYPT_MAX_ACTIVE + SCRYPT_MAX_QUEUE + 20;
  const results = await Promise.all(Array.from({ length: n }, (_, i) => hashSecret(`secret ${i}`).then(() => 200, (e) => (e as Json).status)));
  assert.ok(scryptStats().peak <= SCRYPT_MAX_ACTIVE, `pic ${scryptStats().peak}`);
  assert.equal(tally(results)[200], SCRYPT_MAX_ACTIVE + SCRYPT_MAX_QUEUE);
  assert.equal(tally(results)[503], 20);
  assert.deepEqual({ active: scryptStats().active, queued: scryptStats().queued }, { active: 0, queued: 0 }, 'tous les créneaux rendus');
  // Serveur saturé : la connexion est refusée (503) AVANT de compter une tentative sur le compte.
  const db = openDatabase(':memory:');
  await register(db, { pseudo: 'sature', password: PW, ...PROFILE });
  const load = Array.from({ length: SCRYPT_MAX_ACTIVE + SCRYPT_MAX_QUEUE }, (_, i) => hashSecret(`charge ${i}`));
  assert.equal(await status(login(db, { pseudo: 'sature', password: 'mauvais mot de passe' }, accountLimiters(), '1.1.1.1')), 503);
  await Promise.all(load);
  assert.equal((db.prepare('SELECT failed_login_count FROM accounts').get() as Json).failed_login_count, 0);
  db.close();
});

// ─── B2 : aucune session avec l'ancien mot de passe ─────────────────────────

test('B2 — connexion avec l’ancien mot de passe pendant un changement : jamais de session valide après le changement', async () => {
  for (let delay = 0; delay <= 300; delay += 25) {
    const db = openDatabase(':memory:');
    const r = await register(db, { pseudo: 'chgt', password: PW, ...PROFILE });
    const ctx = authenticateSession(db, `Bearer ${r.session.token}`)!;
    const change = changePassword(db, ctx, { currentPassword: PW, newPassword: 'nouveau mot de passe long' }, accountLimiters());
    await wait(delay);
    const attacker = await login(db, { pseudo: 'chgt', password: PW }, accountLimiters(), '6.6.6.6').catch(() => null);
    await change;
    // Audit : à 100 et 150 ms, la session de l'attaquant restait valide.
    assert.ok(!attacker || !authenticateSession(db, `Bearer ${attacker.session.token}`), `délai ${delay} ms`);
    db.close();
  }
});

test('B2 — connexion avec l’ancien mot de passe pendant une récupération : jamais de session valide après la récupération', async () => {
  for (let delay = 0; delay <= 300; delay += 25) {
    const db = openDatabase(':memory:');
    const r = await register(db, { pseudo: 'recupb2', password: PW, ...PROFILE });
    const rec = recover(db, { pseudo: 'recupb2', recoveryCode: r.recoveryCode, newPassword: 'mot de passe récupéré' }, accountLimiters(), '1.1.1.1');
    await wait(delay);
    const attacker = await login(db, { pseudo: 'recupb2', password: PW }, accountLimiters(), '6.6.6.6').catch(() => null);
    await rec;
    assert.ok(!attacker || !authenticateSession(db, `Bearer ${attacker.session.token}`), `délai ${delay} ms`);
    db.close();
  }
});

test('B2 — un changement de mot de passe vérifié avant une récupération ne l’écrase jamais', async () => {
  for (let delay = 0; delay <= 300; delay += 25) {
    const db = openDatabase(':memory:');
    const r = await register(db, { pseudo: 'ecrase', password: PW, ...PROFILE });
    const ctx = authenticateSession(db, `Bearer ${r.session.token}`)!;
    const rec = status(recover(db, { pseudo: 'ecrase', recoveryCode: r.recoveryCode, newPassword: 'mot de passe de l’élève' }, accountLimiters(), '1.1.1.1'));
    await wait(delay);
    const chg = status(changePassword(db, ctx, { currentPassword: PW, newPassword: 'mot de passe de l’intrus' }, accountLimiters()));
    const [recS, chgS] = await Promise.all([rec, chg]);
    const order = (db.prepare("SELECT action FROM audit WHERE action IN ('account.recovered', 'account.password_changed') ORDER BY id").all() as Json[]).map((x) => x.action);
    // Interdit : récupération réussie PUIS changement réussi (l'intrus, avec l'ancien mot de passe, écraserait la récupération).
    assert.ok(!(recS === 200 && chgS === 200 && order[0] === 'account.recovered'), `délai ${delay} ms : ${recS}/${chgS} ${order.join(' → ')}`);
    if (recS === 200 && chgS !== 200) assert.equal(await status(login(db, { pseudo: 'ecrase', password: 'mot de passe de l’élève' }, accountLimiters(), '2.2.2.2')), 200);
    db.close();
  }
});

// ─── B3 : code de récupération consommé une seule fois ──────────────────────

test('B3 — deux récupérations simultanées avec le même code : une seule réussit', async () => {
  for (const delay of [0, 25, 50, 100, 150, 200]) {
    const db = openDatabase(':memory:');
    const r = await register(db, { pseudo: 'course', password: PW, ...PROFILE });
    const first = status(recover(db, { pseudo: 'course', recoveryCode: r.recoveryCode, newPassword: 'mot de passe de A, long' }, accountLimiters(), '1.1.1.1'));
    await wait(delay);
    const second = status(recover(db, { pseudo: 'course', recoveryCode: r.recoveryCode, newPassword: 'mot de passe de B, long' }, accountLimiters(), '2.2.2.2'));
    const res = await Promise.all([first, second]);
    // Audit : [200, 200].
    assert.equal(res.filter((s) => s === 200).length, 1, `délai ${delay} ms : ${res}`);
    assert.equal((db.prepare("SELECT COUNT(*) AS n FROM audit WHERE action = 'account.recovered'").get() as Json).n, 1);
    db.close();
  }
});

// ─── N1 : corps JSON invalides ───────────────────────────────────────────────

test('N1 — corps null, tableau, texte ou nombre : 400, jamais d’erreur interne', async () => {
  const printed: string[] = [];
  const orig = console.error;
  console.error = (...a: unknown[]) => void printed.push(a.map(String).join(' '));
  try {
    await withServer(async ({ post }) => {
      const reg = (await (await post('/api/account/register', { pseudo: 'corps1', password: PW, ...PROFILE })).json()) as Json;
      const routes: [string, string | undefined][] = [
        ['/api/account/register', undefined], ['/api/account/login', undefined], ['/api/account/recover', undefined],
        ['/api/account/password', reg.session.token], ['/api/account/attach-anonymous', reg.session.token],
        ['/api/student/register', undefined], ['/api/student/activities', reg.session.token],
      ];
      for (const [path, token] of routes) {
        for (const body of ['null', '[]', '"texte"', '42', 'true', '{invalide']) {
          const r = await post(path, body, token);
          assert.equal(r.status, 400, `${path} ${body}`);
          assert.doesNotMatch(await r.text(), /interne|TypeError|at /);
        }
      }
    });
  } finally {
    console.error = orig;
  }
  assert.deepEqual(printed, [], 'aucune trace d’erreur dans la console');
});

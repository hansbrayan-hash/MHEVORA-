/**
 * COMPTES ÉLÈVES (H1) — inscription, connexion, sessions, récupération, rattachement et fusion des historiques anonymes,
 * isolation, adresse réelle derrière un proxy, absence de secrets dans les journaux, migration sans perte.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import type { IncomingMessage } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { MIGRATIONS, openDatabase, type DB } from '../src/db.ts';
import { loadConfig } from '../src/config.ts';
import { createApi } from '../src/api/server.ts';
import { FileStore } from '../src/storage/files.ts';
import { JobRunner } from '../src/jobs/runner.ts';
import { listActivities, registerStudent, upsertActivities, authenticate } from '../src/student/store.ts';
import {
  accountLimiters, authenticateSession, generateRecoveryCode, login, mergeStudents, normalizeRecoveryCode, register, undoMerge,
  validatePassword, SESSION_IDLE_MS, SESSION_MAX_MS, PASSWORD_MAX, RECOVERY_LENGTH,
} from '../src/student/accounts.ts';
import { clientIp, parseTrustedProxies } from '../src/security/clientIp.ts';

const PASSWORD = 'une phrase de passe sûre';
const PROFILE = { displayName: 'Nkolo B.', classLevel: 'Terminale', series: 'C' };

function activity(id: string, extra: Record<string, unknown> = {}) {
  return {
    id, studentId: 'nimporte', kind: 'question', subjectId: 'maths', chapterId: 'suites', notions: [], title: 'Q', startedAt: 1, endedAt: 2, activeMs: 60_000,
    status: 'completed', classification: { source: 'auto', confidence: 0.8, status: 'confirmed' }, errors: [], evidence: [], updatedAt: 100, ...extra,
  };
}

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

async function withServer(fn: (ctx: { base: string; dir: string; db: DB; post: (p: string, b: unknown, token?: string) => Promise<Response>; get: (p: string, token?: string) => Promise<Response> }) => Promise<void>) {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-accounts-'));
  const db = openDatabase(join(dir, 'mhevora.db'));
  const cfg = loadConfig({ dataDir: dir, adminToken: 'jeton-admin-de-test-tres-long-0123456789', trustedProxies: [] });
  const server = createApi({ db, cfg, runner: new JobRunner(db, cfg), store: new FileStore(dir) });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const auth = (token?: string): Record<string, string> => (token ? { Authorization: `Bearer ${token}` } : {});
  const post = (p: string, b: unknown, token?: string) => fetch(`${base}${p}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth(token) }, body: JSON.stringify(b) });
  const get = (p: string, token?: string) => fetch(`${base}${p}`, { headers: auth(token) });
  try {
    await fn({ base, dir, db, post, get });
  } finally {
    server.close();
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

const signup = async (post: (p: string, b: unknown) => Promise<Response>, pseudo: string, extra: Json = {}) => {
  const r = await post('/api/account/register', { pseudo, password: PASSWORD, ...PROFILE, ...extra });
  return { status: r.status, body: (await r.json()) as Json };
};

// ─── Inscription ─────────────────────────────────────────────────────────────

test('inscription : compte créé, profil exactement saisi, aucun secret en clair', async () => {
  await withServer(async ({ db, post, get }) => {
    const { status, body } = await signup(post, 'Nkolo.B');
    assert.equal(status, 201);
    assert.match(body.session.token, /^mhs_[A-Za-z0-9_-]{43}$/);
    assert.match(body.recoveryCode, /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){3}$/);
    assert.match(body.studentId, /^stu_/);
    assert.equal(body.linkedAnonymous, false);
    assert.deepEqual({ ...body.profile, createdAt: undefined }, { pseudo: 'Nkolo.B', displayName: 'Nkolo B.', classLevel: 'Terminale', series: 'C', school: null, createdAt: undefined });
    const row = db.prepare('SELECT * FROM accounts').get() as Json;
    assert.match(row.password_hash, /^scrypt\$15\$8\$1\$/);
    assert.ok(!row.password_hash.includes(PASSWORD) && !row.recovery_hash.includes(body.recoveryCode.replace(/-/g, '')));
    assert.equal((db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE token_hash = ?').get(body.session.token) as Json).n, 0, 'jeton jamais stocké en clair');
    // Établissement donné : conservé tel quel (espaces de bord retirés) ; jamais inventé.
    const withSchool = await signup(post, 'eleve2', { school: '  Lycée de test  ' });
    assert.equal(withSchool.body.profile.school, 'Lycée de test');
    const meRes = (await (await get('/api/account/me', body.session.token)).json()) as Json;
    assert.equal(meRes.profile.pseudo, 'Nkolo.B');
    assert.equal(meRes.studentId, body.studentId);
  });
});

test('inscription : saisies invalides refusées', async () => {
  await withServer(async ({ post }) => {
    const cases: [Json, RegExp][] = [
      [{ pseudo: 'ab' }, /Pseudonyme invalide/],
      [{ pseudo: '1abc' }, /Pseudonyme invalide/],
      [{ pseudo: 'élève' }, /Pseudonyme invalide/],
      [{ pseudo: 'Admin' }, /réservé/],
      [{ pseudo: 'valide1', password: 'onze-caract' }, /trop court/],
      [{ pseudo: 'valide1', password: 'x'.repeat(PASSWORD_MAX) + 'y' }, /trop long/],
      [{ pseudo: 'valide1', password: 'mon valide1 secret' }, /pseudonyme/],
      [{ pseudo: 'valide1', password: 'motdepasse123' }, /trop courant/],
      [{ pseudo: 'valide1', password: 'aaaaaaaaaaaaaa' }, /trop courant/],
      [{ pseudo: 'valide1', displayName: '' }, /Nom d’affichage/],
      [{ pseudo: 'valide1', classLevel: 'Licence' }, /Classe invalide/],
      [{ pseudo: 'valide1', series: 'Z' }, /Série invalide/],
      [{ pseudo: 'valide1', anonymousToken: 'x'.repeat(40) }, /rattaché/],
    ];
    for (const [extra, re] of cases) {
      const { status, body } = await signup(post, extra.pseudo, extra);
      assert.equal(status, 400, JSON.stringify(extra));
      assert.match(body.error, re);
    }
  });
});

test('mot de passe : 12 caractères minimum, 128 maximum, utilisé exactement comme saisi', async () => {
  assert.throws(() => validatePassword('a'.repeat(5) + 'bcdefg', 'zz'), /trop court/); // 11
  assert.equal(validatePassword('abcdefghijk1', 'zz'), 'abcdefghijk1'); // 12
  assert.equal(validatePassword('é'.repeat(64) + 'ü'.repeat(64), 'zz').length, 128); // 128 caractères accentués
  assert.throws(() => validatePassword('b'.repeat(64) + 'c'.repeat(65), 'zz'), /trop long/); // 129
  await withServer(async ({ post }) => {
    const pw = '  Espaces Et MAJUSCULES  ';
    await signup(post, 'exact1', { password: pw });
    const ok = async (password: string) => (await post('/api/account/login', { pseudo: 'exact1', password })).status;
    assert.equal(await ok(pw), 200);
    assert.equal(await ok(pw.trim()), 401, 'espaces non retirés');
    assert.equal(await ok(pw.toLowerCase()), 401, 'casse respectée');
    // Normalisation Unicode non appliquée : « é » composé ≠ « e » + accent combinant.
    await signup(post, 'exact2', { password: 'café crème du matin' });
    assert.equal(await (await post('/api/account/login', { pseudo: 'exact2', password: 'cafe\u0301 cre\u0300me du matin' })).status, 401);
    assert.equal(await (await post('/api/account/login', { pseudo: 'exact2', password: 'café crème du matin' })).status, 200);
  });
});

test('inscriptions : 10 comptes créés par heure et par adresse au plus (les saisies refusées ne comptent pas)', async () => {
  await withServer(async ({ post }) => {
    for (let i = 0; i < 3; i++) assert.equal((await signup(post, 'ab')).status, 400);
    for (let i = 0; i < 10; i++) assert.equal((await signup(post, `masse${i}`)).status, 201);
    assert.equal((await signup(post, 'masse10')).status, 429);
  });
});

test('doublons : pseudonyme déjà pris, même avec une autre casse', async () => {
  await withServer(async ({ post, db }) => {
    assert.equal((await signup(post, 'Fotso')).status, 201);
    const again = await signup(post, 'fOTSO');
    assert.equal(again.status, 409);
    assert.match(again.body.error, /déjà pris/);
    assert.equal((db.prepare('SELECT COUNT(*) AS n FROM accounts').get() as Json).n, 1);
  });
});

// ─── Connexion ───────────────────────────────────────────────────────────────

test('connexion : réussie ; mauvais mot de passe et pseudonyme inconnu donnent le même message', async () => {
  await withServer(async ({ post, get }) => {
    const { body: reg } = await signup(post, 'mballa');
    const ok = await post('/api/account/login', { pseudo: 'MBALLA', password: PASSWORD, deviceLabel: 'Téléphone de test' });
    assert.equal(ok.status, 200);
    const b = (await ok.json()) as Json;
    assert.equal(b.studentId, reg.studentId);
    assert.notEqual(b.session.token, reg.session.token);
    const wrong = await post('/api/account/login', { pseudo: 'mballa', password: 'mauvais mot de passe' });
    const unknown = await post('/api/account/login', { pseudo: 'inconnu', password: PASSWORD });
    assert.equal(wrong.status, 401);
    assert.equal(unknown.status, 401);
    assert.deepEqual(await wrong.json(), await unknown.json());
    const sessions = (await (await get('/api/account/sessions', b.session.token)).json()) as Json[];
    assert.equal(sessions.length, 2);
    assert.equal(sessions.find((s) => s.current)!.deviceLabel, 'Téléphone de test');
  });
});

test('blocage : 5 échecs bloquent le compte (persistant, résiste à un redémarrage), durée croissante, jamais définitif', async () => {
  const db = openDatabase(':memory:');
  await register(db, { pseudo: 'bloque', password: PASSWORD, ...PROFILE });
  let t = 1_000_000;
  const tryLogin = async (password: string, limiters = accountLimiters()) => {
    try {
      await login(db, { pseudo: 'bloque', password }, limiters, '1.2.3.4', t);
      return 200;
    } catch (e) {
      return (e as { status: number }).status;
    }
  };
  for (let i = 0; i < 5; i++) assert.equal(await tryLogin('mauvais mot de passe'), 401);
  // Nouveaux limiteurs en mémoire = serveur redémarré : le blocage tient (il est en base).
  assert.equal(await tryLogin(PASSWORD), 429, 'bon mot de passe refusé pendant le blocage');
  t += 15 * 60_000 + 1;
  for (let i = 0; i < 5; i++) assert.equal(await tryLogin('mauvais mot de passe'), 401);
  const row = db.prepare('SELECT failed_login_count, locked_until FROM accounts').get() as Json;
  assert.equal(row.failed_login_count, 10);
  assert.equal(row.locked_until - t, 30 * 60_000, 'deuxième série : 30 min');
  t += 30 * 60_000 + 1;
  assert.equal(await tryLogin(PASSWORD), 200);
  assert.equal((db.prepare('SELECT failed_login_count FROM accounts').get() as Json).failed_login_count, 0);
  // Limite par adresse : 30 essais / 15 min, quel que soit le pseudonyme.
  const limiters = accountLimiters();
  for (let i = 0; i < 30; i++) {
    try {
      await login(db, { pseudo: `x${i}abc`, password: 'mauvais mot de passe' }, limiters, '9.9.9.9', t);
    } catch {
      /* attendu */
    }
  }
  await assert.rejects(login(db, { pseudo: 'bloque', password: PASSWORD }, limiters, '9.9.9.9', t), (e: Json) => e.status === 429);
  db.close();
});

// ─── Sessions ────────────────────────────────────────────────────────────────

test('sessions : expiration après 60 jours sans usage, prolongation à l’usage, limite absolue de 180 jours, révocation', async () => {
  const db = openDatabase(':memory:');
  const t0 = 10_000_000;
  const { session } = await register(db, { pseudo: 'session1', password: PASSWORD, ...PROFILE }, t0);
  const h = `Bearer ${session.token}`;
  assert.equal(session.expiresAt, t0 + SESSION_IDLE_MS);
  assert.ok(authenticateSession(db, h, t0 + SESSION_IDLE_MS - 1), 'encore valable juste avant 60 jours');
  // L'usage ci-dessus a prolongé la session : on peut l'utiliser tous les 59 jours… jusqu'à 180 jours.
  let t = t0 + SESSION_IDLE_MS - 1;
  while (t + SESSION_IDLE_MS - 1 < t0 + SESSION_MAX_MS) {
    t += SESSION_IDLE_MS - 1;
    assert.ok(authenticateSession(db, h, t), `prolongée à ${(t - t0) / 86_400_000} j`);
  }
  assert.equal(authenticateSession(db, h, t0 + SESSION_MAX_MS), null, 'limite absolue de 180 jours');
  // Expiration par inactivité.
  const s2 = await login(db, { pseudo: 'session1', password: PASSWORD }, accountLimiters(), 'ip', t0);
  assert.equal(authenticateSession(db, `Bearer ${s2.session.token}`, t0 + SESSION_IDLE_MS), null, '60 jours sans usage');
  assert.equal(authenticate(db, `Bearer ${s2.session.token}`, t0 + SESSION_IDLE_MS), null, 'refusée aussi par l’API élève');
  db.close();
});

test('déconnexion : session en cours, tous les appareils, un appareil précis ; jamais la session d’un autre compte', async () => {
  await withServer(async ({ post, get }) => {
    const { body: a } = await signup(post, 'deco1');
    const a2 = ((await (await post('/api/account/login', { pseudo: 'deco1', password: PASSWORD })).json()) as Json).session.token as string;
    const a3 = ((await (await post('/api/account/login', { pseudo: 'deco1', password: PASSWORD })).json()) as Json).session.token as string;
    const { body: b } = await signup(post, 'deco2');
    // Déconnexion simple.
    assert.equal((await post('/api/account/logout', {}, a.session.token)).status, 200);
    assert.equal((await get('/api/account/me', a.session.token)).status, 401);
    assert.equal((await get('/api/student/activities', a.session.token)).status, 401, 'API élève refusée aussi');
    assert.equal((await get('/api/account/me', a2)).status, 200, 'les autres appareils restent connectés');
    // Révoquer un appareil précis ; impossible pour un autre compte.
    const list = (await (await get('/api/account/sessions', a2)).json()) as Json[];
    const other = list.find((s) => !s.current)!;
    assert.equal((await post(`/api/account/sessions/${other.id}/revoke`, {}, b.session.token)).status, 404, 'session d’un autre compte : introuvable');
    assert.equal((await get('/api/account/me', a3)).status, 200);
    assert.equal((await post(`/api/account/sessions/${other.id}/revoke`, {}, a2)).status, 200);
    assert.equal((await get('/api/account/me', a3)).status, 401);
    // Tous les appareils.
    const a4 = ((await (await post('/api/account/login', { pseudo: 'deco1', password: PASSWORD })).json()) as Json).session.token as string;
    assert.equal((await post('/api/account/logout-all', {}, a2)).status, 200);
    assert.equal((await get('/api/account/me', a2)).status, 401);
    assert.equal((await get('/api/account/me', a4)).status, 401);
    assert.equal((await get('/api/account/me', b.session.token)).status, 200, 'les autres comptes ne sont pas touchés');
  });
});

test('changement de mot de passe : ancien refusé, toutes les sessions révoquées, nouvelle session donnée', async () => {
  await withServer(async ({ post, get }) => {
    const { body: a } = await signup(post, 'chpass');
    assert.equal((await post('/api/account/password', { currentPassword: 'faux mot de passe x', newPassword: 'nouvelle phrase longue' }, a.session.token)).status, 401);
    const r = await post('/api/account/password', { currentPassword: PASSWORD, newPassword: 'nouvelle phrase longue' }, a.session.token);
    assert.equal(r.status, 200);
    const { session } = (await r.json()) as Json;
    assert.equal((await get('/api/account/me', a.session.token)).status, 401);
    assert.equal((await get('/api/account/me', session.token)).status, 200);
    assert.equal((await post('/api/account/login', { pseudo: 'chpass', password: PASSWORD })).status, 401);
    assert.equal((await post('/api/account/login', { pseudo: 'chpass', password: 'nouvelle phrase longue' })).status, 200);
  });
});

// ─── Récupération ────────────────────────────────────────────────────────────

test('code de récupération : 16 symboles parmi 32 (80 bits), saisie tolérante, tirage aléatoire', () => {
  const codes = new Set(Array.from({ length: 200 }, generateRecoveryCode));
  assert.equal(codes.size, 200);
  assert.equal(RECOVERY_LENGTH * Math.log2(32), 80);
  const c = [...codes][0];
  assert.equal(normalizeRecoveryCode(c.toLowerCase().replace(/-/g, ' ')), c.replace(/-/g, ''));
  assert.equal(normalizeRecoveryCode('ABCD-EFGH-JKMN-PQRO'), 'ABCDEFGHJKMNPQR0', 'O lu comme 0');
  assert.equal(normalizeRecoveryCode('trop-court'), null);
  assert.equal(normalizeRecoveryCode('ABCD-EFGH-JKMN-PQRU'), null, 'U hors alphabet');
});

test('récupération : nouveau mot de passe, ancien refusé, sessions révoquées, code à usage unique, mauvais code refusé', async () => {
  await withServer(async ({ post, get }) => {
    const { body: a } = await signup(post, 'recup1');
    const bad = await post('/api/account/recover', { pseudo: 'recup1', recoveryCode: 'AAAA-AAAA-AAAA-AAAA', newPassword: 'phrase toute neuve' });
    const unknown = await post('/api/account/recover', { pseudo: 'personne', recoveryCode: a.recoveryCode, newPassword: 'phrase toute neuve' });
    assert.equal(bad.status, 401);
    assert.deepEqual(await bad.json(), await unknown.json(), 'même message que le pseudonyme existe ou non');
    const ok = await post('/api/account/recover', { pseudo: 'recup1', recoveryCode: a.recoveryCode.toLowerCase(), newPassword: 'phrase toute neuve' });
    assert.equal(ok.status, 200);
    const r = (await ok.json()) as Json;
    assert.notEqual(r.recoveryCode, a.recoveryCode);
    assert.equal(r.studentId, a.studentId, 'même historique');
    assert.equal((await get('/api/account/me', a.session.token)).status, 401, 'anciennes sessions révoquées');
    assert.equal((await get('/api/account/me', r.session.token)).status, 200);
    assert.equal((await post('/api/account/login', { pseudo: 'recup1', password: PASSWORD })).status, 401);
    assert.equal((await post('/api/account/login', { pseudo: 'recup1', password: 'phrase toute neuve' })).status, 200);
    const reuse = await post('/api/account/recover', { pseudo: 'recup1', recoveryCode: a.recoveryCode, newPassword: 'encore une autre phrase' });
    assert.equal(reuse.status, 401, 'ancien code inutilisable');
    // 5 récupérations ratées par heure et par pseudonyme : blocage (1 échec ci-dessus depuis la réussite, + 4).
    for (let i = 0; i < 4; i++) await post('/api/account/recover', { pseudo: 'recup1', recoveryCode: 'AAAA-AAAA-AAAA-AAAA', newPassword: 'phrase toute neuve' });
    assert.equal((await post('/api/account/recover', { pseudo: 'recup1', recoveryCode: r.recoveryCode, newPassword: 'phrase toute neuve 2' })).status, 429);
  });
});

// ─── Isolation ───────────────────────────────────────────────────────────────

test('isolation : un compte ne voit jamais les activités ni les pièces d’un autre', async () => {
  await withServer(async ({ post, get, base }) => {
    const { body: a } = await signup(post, 'isoa');
    const { body: b } = await signup(post, 'isob');
    await post('/api/student/activities', { activities: [activity('act_iso_0001', { title: 'de A' })] }, a.session.token);
    const theirs = (await (await get('/api/student/activities', b.session.token)).json()) as Json;
    assert.equal(theirs.activities.length, 0);
    const pdf = readFileSync(new URL('./fixtures/analysis/natif-formules.pdf', import.meta.url));
    const up = await fetch(`${base}/api/student/submissions`, { method: 'POST', headers: { Authorization: `Bearer ${a.session.token}`, 'Content-Type': 'application/pdf' }, body: new Uint8Array(pdf) });
    const sub = (await up.json()) as Json;
    assert.equal((await get(`/api/student/submissions/${sub.id}`, b.session.token)).status, 404);
    assert.equal((await get(`/api/student/submissions/${sub.id}/file`, b.session.token)).status, 404);
    assert.equal((await get(`/api/student/submissions/${sub.id}/file`, a.session.token)).status, 200);
  });
});

// ─── Rattachement à l'inscription ────────────────────────────────────────────

test('inscription avec rattachement : même élève, historique intact, jeton anonyme révoqué, une seule fois', async () => {
  await withServer(async ({ post, get, db }) => {
    const anon = (await (await post('/api/student/register', {})).json()) as Json;
    await post('/api/student/activities', { activities: [activity('act_anon_0001'), activity('act_anon_0002')] }, anon.token);
    const { status, body } = await signup(post, 'lie1', { anonymousToken: anon.token, linkAnonymous: true });
    assert.equal(status, 201);
    assert.equal(body.linkedAnonymous, true);
    assert.equal(body.studentId, anon.studentId, 'aucune donnée copiée : même identifiant d’élève');
    const mine = (await (await get('/api/student/activities', body.session.token)).json()) as Json;
    assert.deepEqual(mine.activities.map((x: Json) => x.id).sort(), ['act_anon_0001', 'act_anon_0002']);
    assert.equal((await get('/api/student/activities', anon.token)).status, 401, 'jeton anonyme révoqué');
    const second = await signup(post, 'lie2', { anonymousToken: anon.token, linkAnonymous: true });
    assert.equal(second.status, 400, 'un historique ne se rattache qu’une fois');
    assert.equal((db.prepare('SELECT COUNT(*) AS n FROM accounts').get() as Json).n, 1);
  });
});

test('inscription sans rattachement : compte vide, historique anonyme intact et toujours accessible, refus daté', async () => {
  await withServer(async ({ post, get, db }) => {
    const anon = (await (await post('/api/student/register', {})).json()) as Json;
    await post('/api/student/activities', { activities: [activity('act_keep_0001')] }, anon.token);
    const { status, body } = await signup(post, 'vide1', { anonymousToken: anon.token, linkAnonymous: false });
    assert.equal(status, 201);
    assert.notEqual(body.studentId, anon.studentId);
    assert.equal(((await (await get('/api/student/activities', body.session.token)).json()) as Json).activities.length, 0, 'compte vide');
    const still = (await (await get('/api/student/activities', anon.token)).json()) as Json;
    assert.deepEqual(still.activities.map((x: Json) => x.id), ['act_keep_0001'], 'historique anonyme intact');
    const s = db.prepare('SELECT link_declined_at, anonymous_revoked_at, merged_into FROM students WHERE id = ?').get(anon.studentId) as Json;
    assert.ok(s.link_declined_at);
    assert.equal(s.anonymous_revoked_at, null);
    assert.equal(s.merged_into, null);
    // Le jeton de l'élève créé pour le compte n'existe pas : aucun accès anonyme possible à ce compte.
    const acc = db.prepare('SELECT token_hash, anonymous_revoked_at FROM students WHERE id = ?').get(body.studentId) as Json;
    assert.match(acc.token_hash, /^none:/);
    assert.ok(acc.anonymous_revoked_at);
  });
});

// ─── Fusion vers un compte existant ──────────────────────────────────────────

test('rattachement ultérieur : exige session + jeton anonyme + mot de passe + confirmation ; une seule fois', async () => {
  await withServer(async ({ post, get }) => {
    const anon = (await (await post('/api/student/register', {})).json()) as Json;
    await post('/api/student/activities', { activities: [activity('act_late_0001')] }, anon.token);
    const { body: a } = await signup(post, 'tard1', { anonymousToken: anon.token, linkAnonymous: false });
    const attach = (b: Json, token = a.session.token) => post('/api/account/attach-anonymous', b, token);
    assert.equal((await attach({ anonymousToken: anon.token, password: PASSWORD })).status, 400, 'sans confirmation');
    assert.equal((await attach({ anonymousToken: anon.token, password: 'mauvais mot de passe', confirm: true })).status, 401, 'mauvais mot de passe');
    assert.equal((await attach({ anonymousToken: 'y'.repeat(43), password: PASSWORD, confirm: true })).status, 400, 'jeton inconnu');
    assert.equal((await post('/api/account/attach-anonymous', { anonymousToken: anon.token, password: PASSWORD, confirm: true })).status, 401, 'sans session');
    const ok = await attach({ anonymousToken: anon.token, password: PASSWORD, confirm: true });
    assert.equal(ok.status, 200);
    const summary = (await ok.json()) as Json;
    assert.equal(summary.activitiesMoved, 1);
    const mine = (await (await get('/api/student/activities', a.session.token)).json()) as Json;
    assert.deepEqual(mine.activities.map((x: Json) => x.id), ['act_late_0001']);
    assert.equal(mine.activities[0].studentId, a.studentId);
    assert.equal((await get('/api/student/activities', anon.token)).status, 401, 'jeton anonyme révoqué');
    assert.equal((await attach({ anonymousToken: anon.token, password: PASSWORD, confirm: true })).status, 400, 'pas deux fois');
    const { body: b } = await signup(post, 'tard2');
    assert.equal((await attach({ anonymousToken: anon.token, password: PASSWORD, confirm: true }, b.session.token)).status, 400, 'ni vers un autre compte');
  });
});

test('fusion : activités déplacées sans doublon, conflits (plus récente gagne), pièces déplacées ou en alias, fichiers intacts, synchronisation', async () => {
  await withServer(async ({ post, get, db, dir, base }) => {
    const anon = (await (await post('/api/student/register', {})).json()) as Json;
    const { body: a } = await signup(post, 'fusion1');
    // Source : 1 activité propre, 1 conflit où la source est plus récente, 1 conflit où la cible est plus récente.
    await post('/api/student/activities', { activities: [
      activity('act_src_only1'),
      activity('act_conflict1', { title: 'source récente', updatedAt: 500, activeMs: 10_000 }),
      activity('act_conflict2', { title: 'source ancienne', updatedAt: 50, activeMs: 900_000 }),
    ] }, anon.token);
    await post('/api/student/activities', { activities: [
      activity('act_tgt_only1'),
      activity('act_conflict1', { title: 'cible ancienne', updatedAt: 200, activeMs: 70_000 }),
      activity('act_conflict2', { title: 'cible récente', updatedAt: 300, activeMs: 20_000 }),
    ] }, a.session.token);
    const before = listActivities(db, a.studentId).serverTime;
    // Pièces : une propre à la source, une identique des deux côtés.
    const pdf = readFileSync(new URL('./fixtures/analysis/natif-formules.pdf', import.meta.url));
    const png = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49444154789c6300010000050001' + '0d0a2db40000000049454e44ae426082', 'hex');
    const up = async (token: string, body: Buffer, type: string) =>
      (await (await fetch(`${base}/api/student/submissions`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': type }, body: new Uint8Array(body) })).json()) as Json;
    const srcPdf = await up(anon.token, pdf, 'application/pdf');
    const srcPng = await up(anon.token, png, 'image/png');
    const tgtPdf = await up(a.session.token, pdf, 'application/pdf');
    const filesBefore = readdirSync(join(dir, 'student-files'), { recursive: true }).sort();

    const r = await post('/api/account/attach-anonymous', { anonymousToken: anon.token, password: PASSWORD, confirm: true }, a.session.token);
    const s = (await r.json()) as Json;
    assert.deepEqual({ ...s, mergeId: undefined }, { mergeId: undefined, activitiesMoved: 1, activityConflicts: 2, submissionsMoved: 1, submissionsAliased: 1 });

    // Activités : 4 dans le compte, aucune en double ; conflits résolus comme la synchronisation.
    const acts = listActivities(db, a.studentId).activities;
    assert.deepEqual(acts.map((x) => x.id).sort(), ['act_conflict1', 'act_conflict2', 'act_src_only1', 'act_tgt_only1']);
    const c1 = acts.find((x) => x.id === 'act_conflict1')!;
    assert.equal(c1.title, 'source récente');
    assert.equal(c1.activeMs, 70_000, 'temps actif le plus long conservé');
    const c2 = acts.find((x) => x.id === 'act_conflict2')!;
    assert.equal(c2.title, 'cible récente');
    assert.equal(c2.activeMs, 900_000);
    assert.ok(acts.every((x) => x.studentId === a.studentId));
    // Lignes source en conflit : intactes sous l'élève gelé (rien supprimé).
    const frozen = listActivities(db, anon.studentId).activities;
    assert.deepEqual(frozen.map((x) => x.id).sort(), ['act_conflict1', 'act_conflict2']);
    // Un autre téléphone du compte récupère les changements (nouveaux numéros de synchronisation).
    assert.deepEqual(listActivities(db, a.studentId, Number(before)).activities.map((x) => x.id).sort(), ['act_conflict1', 'act_conflict2', 'act_src_only1']);

    // Pièces : même identifiant, fichier téléchargeable ; alias vers la pièce identique ; aucun fichier déplacé.
    assert.equal((await get(`/api/student/submissions/${srcPng.id}/file`, a.session.token)).status, 200);
    const viaAlias = (await (await get(`/api/student/submissions/${srcPdf.id}`, a.session.token)).json()) as Json;
    assert.equal(viaAlias.id, tgtPdf.id, 'l’ancien identifiant mène à la pièce identique du compte');
    assert.equal((await get(`/api/student/submissions/${srcPdf.id}/file`, a.session.token)).status, 200);
    assert.deepEqual(readdirSync(join(dir, 'student-files'), { recursive: true }).sort(), filesBefore, 'fichiers physiques inchangés');
    assert.equal((db.prepare('SELECT COUNT(*) AS n FROM student_submissions').get() as Json).n, 3, 'aucune ligne supprimée ni dupliquée');
    // Isolation après fusion : un autre compte ne voit rien.
    const { body: b } = await signup(post, 'fusion2');
    assert.equal((await get(`/api/student/submissions/${srcPdf.id}`, b.session.token)).status, 404);
    assert.equal((await get(`/api/student/submissions/${srcPng.id}`, b.session.token)).status, 404);
    assert.equal(((await (await get('/api/student/activities', b.session.token)).json()) as Json).activities.length, 0);
  });
});

test('fusion : une erreur au milieu annule tout (transaction)', async () => {
  const db = openDatabase(':memory:');
  const source = registerStudent(db, null).studentId;
  const { studentId: target } = await register(db, { pseudo: 'panne1', password: PASSWORD, ...PROFILE });
  const accountId = (db.prepare('SELECT id FROM accounts').get() as Json).id;
  upsertActivities(db, source, [activity('act_rb_00001'), activity('act_rb_00002')]);
  db.prepare("INSERT INTO student_submissions (id, student_id, kind, mime, sha256, size_bytes, storage_path, analysis, created_at) VALUES ('sub_rb', ?, 'pdf', 'application/pdf', ?, 1, 'x', '{}', 'now')").run(source, 'a'.repeat(64));
  db.exec("CREATE TEMP TRIGGER panne BEFORE UPDATE ON student_submissions BEGIN SELECT RAISE(ABORT, 'panne simulée'); END;");
  assert.throws(() => mergeStudents(db, accountId, source, target), /panne simulée/);
  assert.equal(listActivities(db, source).activities.length, 2, 'activités restées chez la source');
  assert.equal(listActivities(db, target).activities.length, 0);
  assert.equal((db.prepare('SELECT COUNT(*) AS n FROM student_merges').get() as Json).n, 0);
  assert.equal((db.prepare('SELECT merged_into FROM students WHERE id = ?').get(source) as Json).merged_into, null);
  db.close();
});

// ─── Annulation d'une fusion ─────────────────────────────────────────────────

const snapshot = (db: DB) => ({
  activities: db.prepare('SELECT student_id, id, active_ms, updated_at, data FROM student_activities ORDER BY student_id, id').all(),
  submissions: db.prepare('SELECT id, student_id, storage_path FROM student_submissions ORDER BY id').all(),
  students: db.prepare('SELECT id, anonymous_revoked_at, merged_into FROM students ORDER BY id').all(),
});

test('annulation de fusion : retour exact à l’état d’avant ; le jeton anonyme refonctionne', async () => {
  const db = openDatabase(':memory:');
  const anon = registerStudent(db, null);
  const { studentId: target } = await register(db, { pseudo: 'annul1', password: PASSWORD, ...PROFILE });
  const accountId = (db.prepare('SELECT id FROM accounts').get() as Json).id;
  upsertActivities(db, anon.studentId, [activity('act_u_moved1'), activity('act_u_confl1', { updatedAt: 900, title: 'src' }), activity('act_u_confl2', { updatedAt: 10, activeMs: 999_000 })]);
  upsertActivities(db, target, [activity('act_u_confl1', { updatedAt: 100, title: 'tgt' }), activity('act_u_confl2', { updatedAt: 500 })]);
  db.prepare("INSERT INTO student_submissions (id, student_id, kind, mime, sha256, size_bytes, storage_path, analysis, created_at) VALUES ('sub_u1', ?, 'pdf', 'application/pdf', ?, 1, 'p1', '{}', 'now')").run(anon.studentId, 'b'.repeat(64));
  const before = snapshot(db);
  const m = mergeStudents(db, accountId, anon.studentId, target);
  assert.equal(authenticate(db, `Bearer ${anon.token}`), null);
  assert.deepEqual(undoMerge(db, m.mergeId), { ok: true });
  assert.deepEqual(snapshot(db), before, 'données, propriétaires et chemins exactement restaurés');
  assert.equal(authenticate(db, `Bearer ${anon.token}`), anon.studentId, 'jeton anonyme rétabli');
  assert.deepEqual(undoMerge(db, m.mergeId), { ok: false, conflicts: [{ kind: 'merge', rowId: m.mergeId, reason: 'fusion déjà annulée' }] });
  db.close();
});

test('annulation de fusion : s’arrête sans rien écrire si une donnée a changé depuis la fusion', async () => {
  const db = openDatabase(':memory:');
  const anon = registerStudent(db, null);
  const { studentId: target } = await register(db, { pseudo: 'annul2', password: PASSWORD, ...PROFILE });
  const accountId = (db.prepare('SELECT id FROM accounts').get() as Json).id;
  upsertActivities(db, anon.studentId, [activity('act_v_moved1'), activity('act_v_moved2')]);
  const m = mergeStudents(db, accountId, anon.studentId, target);
  // L'élève continue de travailler : une activité déplacée est modifiée depuis un autre téléphone.
  upsertActivities(db, target, [activity('act_v_moved2', { title: 'modifiée après la fusion', updatedAt: 999 })]);
  const before = snapshot(db);
  const r = undoMerge(db, m.mergeId);
  assert.equal(r.ok, false);
  assert.deepEqual((r as Json).conflicts, [{ kind: 'activity_moved', rowId: 'act_v_moved2', reason: 'activité modifiée depuis la fusion' }]);
  assert.deepEqual(snapshot(db), before, 'aucune écriture : la donnée récente n’est pas écrasée');
  assert.equal((db.prepare('SELECT undone_at FROM student_merges').get() as Json).undone_at, null);
  db.close();
});

// ─── Adresse réelle derrière un proxy ────────────────────────────────────────

const fakeReq = (remote: string, xff?: string) => ({ socket: { remoteAddress: remote }, headers: xff === undefined ? {} : { 'x-forwarded-for': xff } }) as unknown as IncomingMessage;

test('proxy : en-tête ignoré par défaut et pour un pair non listé ; lu de droite à gauche pour un proxy de confiance', () => {
  assert.equal(clientIp(fakeReq('203.0.113.7', '1.1.1.1'), null), '203.0.113.7', 'liste vide : en-tête ignoré');
  const trusted = parseTrustedProxies(['10.0.0.0/8', 'fd00::/8']);
  assert.equal(clientIp(fakeReq('203.0.113.7', '1.1.1.1'), trusted), '203.0.113.7', 'pair hors liste : en-tête ignoré');
  assert.equal(clientIp(fakeReq('10.1.2.3', '198.51.100.9'), trusted), '198.51.100.9', 'proxy de confiance');
  assert.equal(clientIp(fakeReq('10.1.2.3', '6.6.6.6, 198.51.100.9'), trusted), '198.51.100.9', 'fausse adresse ajoutée par le client ignorée');
  assert.equal(clientIp(fakeReq('10.1.2.3', '6.6.6.6, 198.51.100.9, 10.9.9.9'), trusted), '198.51.100.9', 'proxys internes sautés');
  assert.equal(clientIp(fakeReq('10.1.2.3', 'pas-une-ip'), trusted), '10.1.2.3', 'mal formé : adresse du proxy');
  assert.equal(clientIp(fakeReq('10.1.2.3', '6.6.6.6, n/importe'), trusted), '10.1.2.3');
  assert.equal(clientIp(fakeReq('::ffff:10.1.2.3', '198.51.100.9'), trusted), '198.51.100.9', 'IPv4 écrite en IPv6');
  assert.equal(clientIp(fakeReq('fd12::1', '2001:db8::5'), trusted), '2001:db8::5', 'IPv6');
  assert.equal(clientIp(fakeReq('10.1.2.3'), trusted), '10.1.2.3', 'sans en-tête');
  assert.throws(() => parseTrustedProxies(['10.0.0.0/33']), /invalide/);
  assert.throws(() => parseTrustedProxies(['*']), /invalide/);
  assert.equal(parseTrustedProxies([' ', '']), null);
});

// ─── Aucun secret dans les journaux ──────────────────────────────────────────

test('aucun secret (mot de passe, code, jeton) dans les journaux, la console, la base ou les erreurs', async () => {
  const printed: string[] = [];
  const orig = { log: console.log, error: console.error, warn: console.warn };
  for (const k of ['log', 'error', 'warn'] as const) console[k] = (...a: unknown[]) => void printed.push(a.map(String).join(' '));
  const secrets: string[] = [];
  try {
    await withServer(async ({ post, get, db, dir }) => {
      const anon = (await (await post('/api/student/register', {})).json()) as Json;
      secrets.push(anon.token, PASSWORD);
      const { body: a } = await signup(post, 'secret1', { anonymousToken: anon.token, linkAnonymous: false });
      secrets.push(a.session.token, a.recoveryCode, a.recoveryCode.replace(/-/g, ''));
      const errors: string[] = [];
      for (const r of [
        await post('/api/account/login', { pseudo: 'secret1', password: 'mot de passe erroné 1' }),
        await post('/api/account/recover', { pseudo: 'secret1', recoveryCode: 'ZZZZ-ZZZZ-ZZZZ-ZZZZ', newPassword: 'nouvelle phrase secrète' }),
        await post('/api/account/password', { currentPassword: 'mot de passe erroné 2', newPassword: 'autre phrase secrète' }, a.session.token),
      ]) errors.push(await r.text());
      secrets.push('mot de passe erroné 1', 'mot de passe erroné 2', 'nouvelle phrase secrète', 'autre phrase secrète');
      const rec = (await (await post('/api/account/recover', { pseudo: 'secret1', recoveryCode: a.recoveryCode, newPassword: 'phrase finale secrète' })).json()) as Json;
      secrets.push('phrase finale secrète', rec.session.token, rec.recoveryCode, rec.recoveryCode.replace(/-/g, ''));
      await post('/api/account/attach-anonymous', { anonymousToken: anon.token, password: 'phrase finale secrète', confirm: true }, rec.session.token);
      await get('/api/account/me', rec.session.token);
      const journals = JSON.stringify([db.prepare('SELECT * FROM audit').all(), db.prepare('SELECT * FROM logs').all()]);
      db.exec('PRAGMA wal_checkpoint(FULL)');
      const files = ['mhevora.db', 'mhevora.db-wal'].filter((f) => existsSync(join(dir, f))).map((f) => readFileSync(join(dir, f)).toString('latin1'));
      const utf8Files = ['mhevora.db', 'mhevora.db-wal'].filter((f) => existsSync(join(dir, f))).map((f) => readFileSync(join(dir, f)).toString('utf8'));
      for (const s of secrets) {
        assert.ok(!journals.includes(s), `journal : ${s.slice(0, 6)}…`);
        assert.ok(!errors.some((e) => e.includes(s)), `erreur : ${s.slice(0, 6)}…`);
        assert.ok(!files.some((f) => f.includes(s)) && !utf8Files.some((f) => f.includes(s)), `base : ${s.slice(0, 6)}…`);
      }
      assert.ok(journals.includes('account.register') && journals.includes('account.recovered'), 'les actions sont bien journalisées');
    });
  } finally {
    Object.assign(console, orig);
  }
  for (const s of secrets) assert.ok(!printed.some((p) => p.includes(s)), `console : ${s.slice(0, 6)}…`);
});

// ─── Migration sans perte ────────────────────────────────────────────────────

test('migration 7 : une base à l’ancienne version garde exactement ses élèves, activités et pièces', () => {
  const dir = mkdtempSync(join(tmpdir(), 'mhevora-migration-'));
  const file = join(dir, 'mhevora.db');
  try {
    const old = new DatabaseSync(file);
    old.exec('PRAGMA foreign_keys = ON; CREATE TABLE schema_version (version INTEGER NOT NULL); INSERT INTO schema_version VALUES (0);');
    for (let v = 0; v < MIGRATIONS.length - 1; v++) {
      old.exec(MIGRATIONS[v]);
      old.prepare('UPDATE schema_version SET version = ?').run(v + 1);
    }
    const legacy = registerStudent(old as unknown as DB, 'local-ancien');
    upsertActivities(old as unknown as DB, legacy.studentId, [activity('act_old_0001'), activity('act_old_0002', { subjectId: 'physique' })]);
    old.prepare("INSERT INTO student_submissions (id, student_id, kind, mime, sha256, size_bytes, storage_path, analysis, created_at) VALUES ('sub_old', ?, 'pdf', 'application/pdf', ?, 1, 'chemin/ancien', '{}', 'avant')").run(legacy.studentId, 'c'.repeat(64));
    const dump = (d: DatabaseSync) => ({
      students: d.prepare('SELECT id, token_hash, local_id, created_at, last_seen_at FROM students ORDER BY id').all(),
      activities: d.prepare('SELECT * FROM student_activities ORDER BY id').all(),
      submissions: d.prepare('SELECT * FROM student_submissions ORDER BY id').all(),
    });
    const before = dump(old);
    old.close();

    const db = openDatabase(file);
    assert.equal((db.prepare('SELECT version FROM schema_version').get() as Json).version, MIGRATIONS.length);
    assert.deepEqual(dump(db), before, 'aucune ligne existante modifiée');
    for (const t of ['accounts', 'sessions', 'student_merges', 'student_merge_items', 'student_submission_aliases']) {
      assert.ok(db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(t), t);
    }
    // L'ancien jeton anonyme fonctionne toujours après la migration.
    assert.equal(authenticate(db, `Bearer ${legacy.token}`), legacy.studentId);
    db.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

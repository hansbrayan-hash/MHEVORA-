import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAccountApi, DEFAULT_MESSAGES, isSessionRejected, isTransient, kindForStatus, type AccountErrorKind } from './accountApi';

const TOKEN = `mhs_${'A'.repeat(43)}`;
const PROFILE = { pseudo: 'nkolo.b', displayName: 'Nkolo B.', classLevel: 'Terminale', series: 'C', school: null, createdAt: '2026-12-19T10:00:00.000Z' };
const LOGIN = { profile: PROFILE, studentId: 'stu_1', session: { token: TOKEN, expiresAt: 2_000 } };

type Call = { url: string; method: string; headers: Record<string, string>; body?: string };

/** Faux serveur : renvoie la réponse demandée et garde la trace des requêtes. */
function fake(respond: (c: Call) => { status: number; body?: unknown; raw?: string } | Promise<never>) {
  const calls: Call[] = [];
  const fetch = async (url: string, init: { method: string; headers: Record<string, string>; body?: string }) => {
    const c = { url, method: init.method, headers: init.headers, body: init.body };
    calls.push(c);
    const r = await respond(c);
    const text = r.raw ?? (r.body === undefined ? '' : JSON.stringify(r.body));
    return { ok: r.status >= 200 && r.status < 300, status: r.status, text: async () => text };
  };
  return { calls, api: createAccountApi({ baseUrl: 'http://serveur.test:8787/', fetch }) };
}

test('H2.0 client : adresses, méthodes et en-têtes des routes H1', async () => {
  const { calls, api } = fake((c) => {
    if (c.url.endsWith('/sessions') && c.method === 'GET') return { status: 200, body: [] };
    if (c.url.endsWith('/me')) return { status: 200, body: { profile: PROFILE, studentId: 'stu_1', sessionExpiresAt: 5 } };
    if (c.url.endsWith('/password')) return { status: 200, body: { session: { token: TOKEN, expiresAt: 9 } } };
    if (c.url.endsWith('/attach-anonymous')) return { status: 200, body: { mergeId: 'mrg_1', activitiesMoved: 2, activityConflicts: 0, submissionsMoved: 1, submissionsAliased: 0 } };
    if (c.url.endsWith('/login')) return { status: 200, body: LOGIN };
    return { status: 200, body: { ok: true } };
  });
  await api.login({ pseudo: 'nkolo.b', password: 'une phrase de passe sûre' });
  await api.me(TOKEN);
  await api.logout(TOKEN);
  await api.logoutAll(TOKEN);
  await api.sessions(TOKEN);
  await api.revokeSession(TOKEN, 'ses/../x');
  await api.changePassword(TOKEN, { currentPassword: 'a', newPassword: 'b' });
  await api.attachAnonymous(TOKEN, { anonymousToken: 'anon', password: 'p', confirm: true });
  assert.deepEqual(
    calls.map((c) => `${c.method} ${c.url}`),
    [
      'POST http://serveur.test:8787/api/account/login',
      'GET http://serveur.test:8787/api/account/me',
      'POST http://serveur.test:8787/api/account/logout',
      'POST http://serveur.test:8787/api/account/logout-all',
      'GET http://serveur.test:8787/api/account/sessions',
      'POST http://serveur.test:8787/api/account/sessions/ses%2F..%2Fx/revoke',
      'POST http://serveur.test:8787/api/account/password',
      'POST http://serveur.test:8787/api/account/attach-anonymous',
    ],
  );
  assert.equal(calls[0].headers.Authorization, undefined, 'pas de jeton pour la connexion');
  for (const c of calls.slice(1)) assert.equal(c.headers.Authorization, `Bearer ${TOKEN}`);
  assert.equal(calls[0].headers['Content-Type'], 'application/json');
});

test('H2.0 client : les secrets ne voyagent que dans le corps, jamais dans l’adresse', async () => {
  const { calls, api } = fake(() => ({ status: 401, body: { error: 'Pseudonyme ou mot de passe incorrect.' } }));
  const secret = 'Mon Mot  De Passe é';
  await api.login({ pseudo: 'nkolo.b', password: secret });
  await api.recover({ pseudo: 'nkolo.b', recoveryCode: 'ABCD-EFGH-JKMN-PQRS', newPassword: secret });
  for (const c of calls) {
    assert.ok(!c.url.includes('Passe') && !c.url.includes('ABCD'));
  }
  // Le mot de passe est transmis exactement tel que saisi (espaces, accents, majuscules).
  assert.equal(JSON.parse(calls[0].body!).password, secret);
  assert.equal(JSON.parse(calls[1].body!).newPassword, secret);
});

test('H2.0 client : chaque code HTTP donne une nature d’erreur distincte, avec le message du serveur', async () => {
  const cases: [number, AccountErrorKind][] = [
    [400, 'invalid_input'],
    [401, 'unauthorized'],
    [404, 'not_found'],
    [409, 'conflict'],
    [429, 'rate_limited'],
    [503, 'busy'],
    [500, 'server'],
    [502, 'server'],
  ];
  for (const [status, kind] of cases) {
    assert.equal(kindForStatus(status), kind);
    const { api } = fake(() => ({ status, body: { error: `Message ${status}` } }));
    const r = await api.login({ pseudo: 'a', password: 'b' });
    assert.equal(r.ok, false);
    if (!r.ok) {
      assert.equal(r.error.kind, kind);
      assert.equal(r.error.status, status);
      // Le texte d'une erreur 500 n'est pas repris (il ne doit rien révéler) : message par défaut.
      assert.equal(r.error.message, kind === 'server' ? DEFAULT_MESSAGES.server : `Message ${status}`);
    }
  }
});

test('H2.0 client : réponse d’erreur sans message lisible → message par défaut', async () => {
  for (const r of [{ status: 429, raw: '<html>trop</html>' }, { status: 409, raw: '' }, { status: 400, body: { error: 'x'.repeat(301) } }, { status: 401, body: { error: 42 } }]) {
    const { api } = fake(() => r);
    const out = await api.me(TOKEN);
    assert.equal(out.ok, false);
    if (!out.ok) assert.equal(out.error.message, DEFAULT_MESSAGES[kindForStatus(r.status)]);
  }
});

test('H2.0 client : panne de réseau, délai dépassé et serveur non configuré sont distingués', async () => {
  const net = fake(() => Promise.reject(new TypeError('Network request failed http://192.168.1.20:8787 secret')));
  const r1 = await net.api.login({ pseudo: 'a', password: 'b' });
  assert.deepEqual(r1, { ok: false, error: { kind: 'network', message: DEFAULT_MESSAGES.network } });

  // Délai dépassé : le faux serveur ne répond que lorsque la requête est annulée.
  const slow = createAccountApi({
    baseUrl: 'http://serveur.test',
    timeoutMs: 20,
    fetch: (_u, init) => new Promise((_, reject) => init.signal?.addEventListener('abort', () => reject(new Error('aborted')))),
  });
  const r2 = await slow.me(TOKEN);
  assert.deepEqual(r2, { ok: false, error: { kind: 'timeout', message: DEFAULT_MESSAGES.timeout } });

  let called = false;
  const none = createAccountApi({ baseUrl: '', fetch: async () => ((called = true), { ok: true, status: 200, text: async () => '' }) });
  const r3 = await none.login({ pseudo: 'a', password: 'b' });
  assert.equal(r3.ok, false);
  if (!r3.ok) assert.equal(r3.error.kind, 'not_configured');
  assert.equal(called, false, 'aucune requête sans adresse de serveur (version de démonstration)');
});

test('H2.0 client : une réponse 200 incomplète ou non JSON devient invalid_response', async () => {
  for (const r of [{ status: 200, raw: 'ok' }, { status: 200, body: { profile: PROFILE } }, { status: 200, body: { ...LOGIN, session: { token: 'pas-un-jeton', expiresAt: 1 } } }]) {
    const { api } = fake(() => r);
    const out = await api.login({ pseudo: 'a', password: 'b' });
    assert.equal(out.ok, false);
    if (!out.ok) assert.equal(out.error.kind, 'invalid_response');
  }
  const { api } = fake(() => ({ status: 200, body: LOGIN }));
  assert.deepEqual(await api.login({ pseudo: 'a', password: 'b' }), { ok: true, data: LOGIN });
});

test('H2.0 client : aucun appel ne lève d’exception ni n’écrit dans la console', async () => {
  const logs: unknown[] = [];
  const orig = { log: console.log, error: console.error, warn: console.warn };
  console.log = console.error = console.warn = (...a: unknown[]) => void logs.push(a);
  try {
    const { api } = fake(() => Promise.reject(new Error('boom')));
    await api.register({ pseudo: 'a', password: 'b', displayName: 'c', classLevel: 'Terminale', series: 'C' });
    await api.changePassword(TOKEN, { currentPassword: 'x', newPassword: 'y' });
  } finally {
    Object.assign(console, orig);
  }
  assert.deepEqual(logs, []);
});

test('H2.0 client : aides de décision (session refusée, erreur passagère)', () => {
  assert.equal(isSessionRejected({ kind: 'unauthorized', message: '' }), true);
  assert.equal(isSessionRejected({ kind: 'network', message: '' }), false);
  for (const k of ['network', 'timeout', 'busy', 'server'] as const) assert.equal(isTransient({ kind: k, message: '' }), true);
  for (const k of ['unauthorized', 'conflict', 'invalid_input', 'rate_limited'] as const) assert.equal(isTransient({ kind: k, message: '' }), false);
});

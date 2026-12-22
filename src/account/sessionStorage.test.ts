import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMemorySecretStore, createSessionStorage, isSessionToken, SESSION_KEY, type SecretStore } from './sessionStorage';

const TOKEN = `mhs_${'A'.repeat(40)}x-_`;
const SESSION = { token: TOKEN, pseudo: 'nkolo.b', studentId: 'stu_1', expiresAt: 1_900_000_000_000 };

test('H2.0 coffre : enregistrer puis relire la session (relecture au lancement)', async () => {
  const store = createMemorySecretStore();
  const s = createSessionStorage(store);
  assert.deepEqual(await s.load(), { status: 'none' });
  await s.save(SESSION, 123);
  assert.deepEqual(await s.load(), { status: 'ok', session: { ...SESSION, savedAt: 123 } });
  // Un autre objet lisant le même coffre (redémarrage de l'application) retrouve la session.
  assert.deepEqual(await createSessionStorage(store).load(), { status: 'ok', session: { ...SESSION, savedAt: 123 } });
});

test('H2.0 coffre : une seule session à la fois, la nouvelle remplace l’ancienne', async () => {
  const s = createSessionStorage(createMemorySecretStore());
  await s.save(SESSION, 1);
  await s.save({ ...SESSION, token: `mhs_${'B'.repeat(43)}`, pseudo: 'autre', studentId: 'stu_2' }, 2);
  const r = await s.load();
  assert.equal(r.status, 'ok');
  if (r.status === 'ok') assert.equal(r.session.pseudo, 'autre');
});

test('H2.0 coffre : la déconnexion retire seulement le jeton', async () => {
  const store = createMemorySecretStore();
  await store.set('autre.cle', 'garde');
  const s = createSessionStorage(store);
  await s.save(SESSION);
  await s.clear();
  assert.deepEqual(await s.load(), { status: 'none' });
  assert.equal(await store.get('autre.cle'), 'garde');
});

test('H2.0 coffre : un jeton mal formé ou une session incomplète ne sont jamais enregistrés', async () => {
  const store = createMemorySecretStore();
  const s = createSessionStorage(store);
  for (const token of ['', 'abc', 'mhs_court', `dev_${'A'.repeat(43)}`, `mhs_${'A'.repeat(43)} `, `mhs_${'A'.repeat(42)}=`]) {
    await assert.rejects(s.save({ ...SESSION, token }));
  }
  await assert.rejects(s.save({ ...SESSION, pseudo: '' }));
  await assert.rejects(s.save({ ...SESSION, studentId: '' }));
  assert.equal(await store.get(SESSION_KEY), null);
});

test('H2.0 coffre : valeur abîmée ou coffre illisible → « illisible », rien n’est effacé', async () => {
  const store = createMemorySecretStore();
  const s = createSessionStorage(store);
  for (const raw of ['pas du json', 'null', '[]', '{}', JSON.stringify({ ...SESSION, token: 'mhs_x', savedAt: 1 }), JSON.stringify({ ...SESSION, savedAt: 'hier' })]) {
    await store.set(SESSION_KEY, raw);
    assert.deepEqual(await s.load(), { status: 'unreadable' });
    assert.equal(await store.get(SESSION_KEY), raw, 'la valeur est laissée telle quelle');
  }
  // Coffre qui échoue (ex. clé du Keystore perdue après restauration d'une sauvegarde Android).
  const broken: SecretStore = { get: async () => Promise.reject(new Error('keystore')), set: async () => {}, delete: async () => {} };
  assert.deepEqual(await createSessionStorage(broken).load(), { status: 'unreadable' });
});

test('H2.0 coffre : la clé respecte le format exigé par expo-secure-store', () => {
  assert.match(SESSION_KEY, /^[\w.-]+$/);
  assert.equal(isSessionToken(TOKEN), true);
  assert.equal(isSessionToken(`mhs_${'A'.repeat(44)}`), false);
});

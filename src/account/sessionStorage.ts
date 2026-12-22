/**
 * Conservation du jeton de session d'un compte élève sur le téléphone (phase H2.0).
 *
 * - Le jeton est un secret : il est rangé UNIQUEMENT dans le coffre sécurisé du système
 *   (Android : Keystore, via expo-secure-store ; voir secretStore.ts), jamais dans AsyncStorage ni dans les journaux.
 * - Une seule session est gardée à la fois sur le téléphone (pas de passage silencieux d'un compte à un autre).
 * - Ce module ne dépend d'aucune bibliothèque native : le coffre lui est fourni, ce qui permet de le tester.
 * - Rien n'est effacé automatiquement : une valeur illisible est signalée, c'est l'appelant qui décide.
 */

/** Coffre de secrets clé → valeur (expo-secure-store sur téléphone, mémoire sur le web, faux coffre dans les tests). */
export interface SecretStore {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
}

/** Session conservée sur le téléphone. Aucune donnée personnelle : seulement les identifiants techniques du compte. */
export interface StoredSession {
  token: string;
  /** Pseudonyme du compte, pour savoir quel espace ouvrir au lancement (pas un secret). */
  pseudo: string;
  studentId: string;
  /** Fin de validité annoncée par le serveur (ms). Le serveur reste seul juge : une session peut être révoquée avant. */
  expiresAt: number;
  savedAt: number;
}

export type LoadResult =
  | { status: 'none' }
  | { status: 'ok'; session: StoredSession }
  /** Le coffre n'a pas pu être lu (ex. restauration d'une sauvegarde Android) ou la valeur est abîmée. Rien n'est effacé. */
  | { status: 'unreadable' };

/** Clé du coffre : lettres, chiffres, « . », « - » et « _ » seulement (exigence d'expo-secure-store). */
export const SESSION_KEY = 'mhevora.session.v1';

/** Format des jetons de session H1 : « mhs_ » + 32 octets en base64url (43 caractères). */
export const SESSION_TOKEN_RE = /^mhs_[A-Za-z0-9_-]{43}$/;

export const isSessionToken = (t: unknown): t is string => typeof t === 'string' && SESSION_TOKEN_RE.test(t);

function parseSession(raw: string): StoredSession | null {
  let v: unknown;
  try {
    v = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!v || typeof v !== 'object') return null;
  const s = v as Record<string, unknown>;
  if (!isSessionToken(s.token)) return null;
  if (typeof s.pseudo !== 'string' || !s.pseudo) return null;
  if (typeof s.studentId !== 'string' || !s.studentId) return null;
  if (typeof s.expiresAt !== 'number' || !Number.isFinite(s.expiresAt)) return null;
  if (typeof s.savedAt !== 'number' || !Number.isFinite(s.savedAt)) return null;
  return { token: s.token, pseudo: s.pseudo, studentId: s.studentId, expiresAt: s.expiresAt, savedAt: s.savedAt };
}

export interface SessionStorage {
  load(): Promise<LoadResult>;
  /** Enregistre la session (remplace la précédente). Refuse un jeton mal formé. */
  save(session: Omit<StoredSession, 'savedAt'>, now?: number): Promise<void>;
  /** Retire le jeton du coffre (déconnexion). Ne touche à aucune autre donnée du téléphone. */
  clear(): Promise<void>;
}

export function createSessionStorage(store: SecretStore, key: string = SESSION_KEY): SessionStorage {
  return {
    async load() {
      let raw: string | null;
      try {
        raw = await store.get(key);
      } catch {
        return { status: 'unreadable' };
      }
      if (raw == null) return { status: 'none' };
      const session = parseSession(raw);
      return session ? { status: 'ok', session } : { status: 'unreadable' };
    },
    async save(session, now = Date.now()) {
      if (!isSessionToken(session.token)) throw new Error('Jeton de session mal formé : il n’est pas enregistré.');
      if (!session.pseudo || !session.studentId) throw new Error('Session incomplète : elle n’est pas enregistrée.');
      const value: StoredSession = { token: session.token, pseudo: session.pseudo, studentId: session.studentId, expiresAt: session.expiresAt, savedAt: now };
      await store.set(key, JSON.stringify(value));
    },
    async clear() {
      await store.delete(key);
    },
  };
}

/** Coffre en mémoire : version web (pas de coffre sécurisé dans un navigateur) et tests. Perdu à la fermeture. */
export function createMemorySecretStore(): SecretStore {
  const m = new Map<string, string>();
  return {
    get: async (k) => m.get(k) ?? null,
    set: async (k, v) => {
      m.set(k, v);
    },
    delete: async (k) => {
      m.delete(k);
    },
  };
}

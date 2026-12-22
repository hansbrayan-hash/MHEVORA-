/**
 * Client des routes de comptes élèves du serveur MHÉVORA (/api/account/*, réalisées en H1). Phase H2.0 : aucun écran ne l'utilise encore.
 *
 * Principes :
 * - Les routes H1 sont appelées telles quelles : aucune logique de sécurité n'est refaite ni contournée ici.
 * - Aucune fonction ne lève d'exception : chaque appel renvoie { ok: true, data } ou { ok: false, error }.
 * - Les erreurs sont classées (réseau, délai dépassé, 400, 401, 404, 409, 429, 503…) pour que les écrans
 *   puissent réagir correctement : par exemple, une session révoquée (401) n'est pas une simple panne de réseau.
 * - Les secrets (mot de passe, code de récupération, jeton) ne voyagent que dans le corps JSON ou l'en-tête
 *   Authorization, jamais dans l'adresse, et ne sont jamais écrits dans un message d'erreur ni dans la console.
 * - Le jeton est passé à chaque appel par l'appelant : le client ne garde aucun état (pas de jeton « courant » partagé).
 */

export type ClassLevel = 'Seconde' | 'Première' | 'Terminale';
export type Series = 'C' | 'D' | 'TI';

export interface AccountProfile {
  pseudo: string;
  displayName: string;
  classLevel: string;
  series: string;
  school: string | null;
  createdAt: string;
}

export interface SessionGrant {
  token: string;
  expiresAt: number;
}

export interface RegisterInput {
  pseudo: string;
  password: string;
  displayName: string;
  classLevel: ClassLevel;
  series: Series;
  school?: string | null;
  deviceLabel?: string;
  /** Jeton anonyme du téléphone : s'il est fourni, linkAnonymous (true ou false) est obligatoire (règle H1). */
  anonymousToken?: string;
  linkAnonymous?: boolean;
}

export interface RegisterResult {
  profile: AccountProfile;
  studentId: string;
  session: SessionGrant;
  /** Affiché une seule fois à l'élève ; ne doit jamais être enregistré sur le téléphone. */
  recoveryCode: string;
  linkedAnonymous: boolean;
}

export interface LoginResult {
  profile: AccountProfile;
  studentId: string;
  session: SessionGrant;
}

export interface MeResult {
  profile: AccountProfile;
  studentId: string;
  sessionExpiresAt: number;
}

export interface DeviceSession {
  id: string;
  deviceLabel: string | null;
  createdAt: number;
  lastSeenAt: number;
  expiresAt: number;
  current: boolean;
}

export interface RecoverResult {
  profile: AccountProfile;
  studentId: string;
  session: SessionGrant;
  /** Nouveau code de récupération (l'ancien ne fonctionne plus) : affiché une seule fois. */
  recoveryCode: string;
}

export interface MergeSummary {
  mergeId: string;
  activitiesMoved: number;
  activityConflicts: number;
  submissionsMoved: number;
  submissionsAliased: number;
}

/** Nature d'un échec, indépendante du texte affiché. */
export type AccountErrorKind =
  /** Adresse du serveur absente (version de démonstration ou EXPO_PUBLIC_API_URL non définie). */
  | 'not_configured'
  /** Serveur injoignable (pas de connexion, adresse fausse, serveur arrêté). */
  | 'network'
  /** Pas de réponse dans le délai. La demande a pu arriver au serveur. */
  | 'timeout'
  /** 400 : saisie refusée (le message du serveur explique quoi corriger). */
  | 'invalid_input'
  /** 401 : identifiants incorrects, ou session absente, expirée ou révoquée. */
  | 'unauthorized'
  /** 404 : élément introuvable (ex. appareil déjà déconnecté). */
  | 'not_found'
  /** 409 : conflit (pseudonyme déjà pris, mot de passe changé entre-temps…). */
  | 'conflict'
  /** 429 : trop de tentatives ou tentative déjà en cours. */
  | 'rate_limited'
  /** 503 : serveur occupé, réessayer un peu plus tard. */
  | 'busy'
  /** Autre erreur du serveur (500…). */
  | 'server'
  /** Réponse inattendue (pas du JSON, champs manquants). */
  | 'invalid_response';

export interface AccountError {
  kind: AccountErrorKind;
  /** Code HTTP quand le serveur a répondu. */
  status?: number;
  /** Message en français, prêt à être montré à l'élève. Ne contient jamais de secret. */
  message: string;
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: AccountError };

/** Messages par défaut, utilisés quand le serveur ne fournit pas d'explication. */
export const DEFAULT_MESSAGES: Record<AccountErrorKind, string> = {
  not_configured: 'Serveur MHÉVORA non configuré : les comptes ne sont pas disponibles.',
  network: 'Serveur MHÉVORA injoignable. Vérifie ta connexion puis réessaie.',
  timeout: 'Le serveur met trop de temps à répondre. Réessaie dans un instant.',
  invalid_input: 'Certaines informations sont incorrectes.',
  unauthorized: 'Session expirée ou identifiants incorrects : reconnecte-toi.',
  not_found: 'Élément introuvable.',
  conflict: 'Cette opération est en conflit avec un changement récent.',
  rate_limited: 'Trop de tentatives. Patiente un peu avant de réessayer.',
  busy: 'Le serveur est très occupé. Réessaie dans quelques instants.',
  server: 'Erreur du serveur MHÉVORA. Réessaie plus tard.',
  invalid_response: 'Réponse inattendue du serveur MHÉVORA.',
};

export function kindForStatus(status: number): AccountErrorKind {
  if (status === 400) return 'invalid_input';
  if (status === 401) return 'unauthorized';
  if (status === 404) return 'not_found';
  if (status === 409) return 'conflict';
  if (status === 429) return 'rate_limited';
  if (status === 503) return 'busy';
  return 'server';
}

/** Une erreur de session (401 sur une route protégée) : l'élève doit se reconnecter, ses données locales restent. */
export const isSessionRejected = (e: AccountError) => e.kind === 'unauthorized';

/** Erreur passagère : l'opération pourra être retentée plus tard sans rien changer. */
export const isTransient = (e: AccountError) => e.kind === 'network' || e.kind === 'timeout' || e.kind === 'busy' || e.kind === 'server';

type FetchLike = (url: string, init: { method: string; headers: Record<string, string>; body?: string; signal?: AbortSignal }) => Promise<{
  ok: boolean;
  status: number;
  text(): Promise<string>;
}>;

export interface AccountApiOptions {
  /** Adresse du serveur, sans « / » final. Vide : aucun appel n'est fait (not_configured). */
  baseUrl: string;
  fetch?: FetchLike;
  /** Délai maximal d'une requête (ms). Le calcul du mot de passe prend du temps sur le serveur : 20 s par défaut. */
  timeoutMs?: number;
}

const MAX_SERVER_MESSAGE = 300;

/** Garde le message du serveur s'il est un texte court et lisible ; sinon le message par défaut. */
function serverMessage(body: unknown, kind: AccountErrorKind): string {
  const m = body && typeof body === 'object' ? (body as { error?: unknown }).error : undefined;
  if (typeof m === 'string' && m.trim() && m.length <= MAX_SERVER_MESSAGE && kind !== 'server') return m.trim();
  return DEFAULT_MESSAGES[kind];
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

function isProfile(v: unknown): v is AccountProfile {
  return isObj(v) && isStr(v.pseudo) && isStr(v.displayName) && isStr(v.classLevel) && isStr(v.series) && (v.school === null || isStr(v.school)) && isStr(v.createdAt);
}
const isGrant = (v: unknown): v is SessionGrant => isObj(v) && isStr(v.token) && v.token.startsWith('mhs_') && isNum(v.expiresAt);

/** Vérifications de forme des réponses : une réponse incomplète devient invalid_response plutôt qu'une erreur plus loin. */
export const validators = {
  register: (v: unknown): v is RegisterResult => isObj(v) && isProfile(v.profile) && isStr(v.studentId) && isGrant(v.session) && isStr(v.recoveryCode) && typeof v.linkedAnonymous === 'boolean',
  login: (v: unknown): v is LoginResult => isObj(v) && isProfile(v.profile) && isStr(v.studentId) && isGrant(v.session),
  recover: (v: unknown): v is RecoverResult => isObj(v) && isProfile(v.profile) && isStr(v.studentId) && isGrant(v.session) && isStr(v.recoveryCode),
  me: (v: unknown): v is MeResult => isObj(v) && isProfile(v.profile) && isStr(v.studentId) && isNum(v.sessionExpiresAt),
  ok: (v: unknown): v is { ok: true } => isObj(v) && v.ok === true,
  sessions: (v: unknown): v is DeviceSession[] =>
    Array.isArray(v) && v.every((s) => isObj(s) && isStr(s.id) && (s.deviceLabel === null || isStr(s.deviceLabel)) && isNum(s.createdAt) && isNum(s.lastSeenAt) && isNum(s.expiresAt) && typeof s.current === 'boolean'),
  password: (v: unknown): v is { session: SessionGrant } => isObj(v) && isGrant(v.session),
  merge: (v: unknown): v is MergeSummary =>
    isObj(v) && isStr(v.mergeId) && isNum(v.activitiesMoved) && isNum(v.activityConflicts) && isNum(v.submissionsMoved) && isNum(v.submissionsAliased),
};

export function createAccountApi(opts: AccountApiOptions) {
  const baseUrl = opts.baseUrl.replace(/\/+$/, '');
  const doFetch: FetchLike | undefined = opts.fetch ?? (typeof fetch === 'function' ? (fetch as unknown as FetchLike) : undefined);
  const timeoutMs = opts.timeoutMs ?? 20_000;

  async function call<T>(method: 'GET' | 'POST', path: string, check: (v: unknown) => v is T, init: { token?: string; body?: unknown } = {}): Promise<ApiResult<T>> {
    if (!baseUrl || !doFetch) return { ok: false, error: { kind: 'not_configured', message: DEFAULT_MESSAGES.not_configured } };
    const headers: Record<string, string> = {};
    if (init.body !== undefined) headers['Content-Type'] = 'application/json';
    if (init.token) headers.Authorization = `Bearer ${init.token}`;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller?.abort();
    }, timeoutMs);
    let res: Awaited<ReturnType<FetchLike>>;
    let text: string;
    try {
      res = await doFetch(`${baseUrl}/api/account/${path}`, { method, headers, body: init.body === undefined ? undefined : JSON.stringify(init.body), signal: controller?.signal });
      text = await res.text();
    } catch {
      // Le détail de l'exception n'est pas repris : il pourrait contenir l'adresse ou d'autres informations techniques.
      const kind = timedOut ? 'timeout' : 'network';
      return { ok: false, error: { kind, message: DEFAULT_MESSAGES[kind] } };
    } finally {
      clearTimeout(timer);
    }
    if (timedOut) return { ok: false, error: { kind: 'timeout', message: DEFAULT_MESSAGES.timeout } };
    let body: unknown = undefined;
    try {
      body = text ? JSON.parse(text) : undefined;
    } catch {
      body = undefined;
    }
    if (!res.ok) {
      const kind = kindForStatus(res.status);
      return { ok: false, error: { kind, status: res.status, message: serverMessage(body, kind) } };
    }
    if (!check(body)) return { ok: false, error: { kind: 'invalid_response', status: res.status, message: DEFAULT_MESSAGES.invalid_response } };
    return { ok: true, data: body };
  }

  return {
    register: (input: RegisterInput) => call('POST', 'register', validators.register, { body: input }),
    login: (input: { pseudo: string; password: string; deviceLabel?: string }) => call('POST', 'login', validators.login, { body: input }),
    recover: (input: { pseudo: string; recoveryCode: string; newPassword: string; deviceLabel?: string }) => call('POST', 'recover', validators.recover, { body: input }),
    me: (token: string) => call('GET', 'me', validators.me, { token }),
    logout: (token: string) => call('POST', 'logout', validators.ok, { token, body: {} }),
    logoutAll: (token: string) => call('POST', 'logout-all', validators.ok, { token, body: {} }),
    sessions: (token: string) => call('GET', 'sessions', validators.sessions, { token }),
    revokeSession: (token: string, sessionId: string) => call('POST', `sessions/${encodeURIComponent(sessionId)}/revoke`, validators.ok, { token, body: {} }),
    changePassword: (token: string, input: { currentPassword: string; newPassword: string; deviceLabel?: string }) => call('POST', 'password', validators.password, { token, body: input }),
    attachAnonymous: (token: string, input: { anonymousToken: string; password: string; confirm: true }) => call('POST', 'attach-anonymous', validators.merge, { token, body: input }),
  };
}

export type AccountApi = ReturnType<typeof createAccountApi>;

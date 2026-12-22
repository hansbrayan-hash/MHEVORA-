import { createHash, randomBytes, randomInt, randomUUID, scrypt, timingSafeEqual } from 'node:crypto';
import { audit, now as isoNow, type DB } from '../db.ts';
import { HttpError } from '../api/http.ts';
import { RateLimiter } from '../security/rateLimit.ts';

/**
 * COMPTES ÉLÈVES — pseudonyme + mot de passe, sessions, récupération, rattachement des historiques anonymes.
 *
 * Règles de sécurité (docs/SECURITE.md) :
 * - Mot de passe et code de récupération : jamais stockés en clair (scrypt, sel aléatoire propre à chaque secret).
 * - Le mot de passe est utilisé EXACTEMENT comme saisi (aucun espace retiré, aucune casse ni normalisation Unicode).
 * - Jetons de session : 32 octets aléatoires, préfixe « mhs_ », stockés en empreinte SHA-256, avec expiration et révocation.
 * - Aucun secret n'est écrit dans les journaux (audit) ni renvoyé dans un message d'erreur.
 * - Même message et même coût de calcul que le pseudonyme existe ou non.
 * - Un historique anonyme n'est JAMAIS rattaché sans demande explicite ; la fusion est transactionnelle,
 *   tracée ligne par ligne et annulable tant que les données n'ont pas été modifiées depuis.
 */

// ─── Constantes ──────────────────────────────────────────────────────────────

export const CLASS_LEVELS = ['Seconde', 'Première', 'Terminale'] as const;
export const SERIES = ['C', 'D', 'TI'] as const;

export const PASSWORD_MIN = 12;
export const PASSWORD_MAX = 128;

const DAY = 86_400_000;
/** Session expirée après 60 jours sans utilisation, et au plus tard 180 jours après la connexion. */
export const SESSION_IDLE_MS = 60 * DAY;
export const SESSION_MAX_MS = 180 * DAY;

/** Blocage persistant d'un compte : par série de 5 échecs, 15 min, puis 30 min, puis 60 min au plus. */
export const LOCK_EVERY = 5;
const LOCK_BASE_MS = 15 * 60_000;
const LOCK_MAX_MS = 60 * 60_000;

const PSEUDO_RE = /^[a-z][a-z0-9._-]{2,23}$/i;
const RESERVED = new Set(['admin', 'administrateur', 'administrator', 'mhevora', 'support', 'root', 'system', 'systeme', 'moderateur', 'moderator', 'officiel', 'staff']);
/** Mots de passe trop courants (comparaison sans tenir compte de la casse : c'est un contrôle, rien n'est modifié). */
const COMMON = new Set([
  '123456789012', '1234567890123', '12345678901234', '123412341234', '000000000000', '111111111111', 'password1234', 'password12345',
  'motdepasse12', 'motdepasse123', 'motdepasse1234', 'azertyuiop12', 'azertyuiop123', 'qwertyuiop12', 'qwertyuiop123', 'iloveyou1234',
  'jetaime123456', 'cameroun2026', 'cameroun2027', 'mhevora12345', 'mhevora123456', 'bonjour12345', 'soleil123456', 'abcdefghijkl',
]);

/** Alphabet du code de récupération : 32 symboles sans 0/O ni 1/I/L ambigus (Crockford) → 5 bits par caractère. */
const RECOVERY_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export const RECOVERY_LENGTH = 16; // 16 × 5 = 80 bits d'entropie

// ─── Secrets (scrypt) ────────────────────────────────────────────────────────

const SCRYPT = { N: 1 << 15, r: 8, p: 1, keylen: 32 };
const SCRYPT_MAXMEM = 64 * 1024 * 1024;

function scryptAsync(secret: Buffer, salt: Buffer, keylen: number, N: number, r: number, p: number) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(secret, salt, keylen, { N, r, p, maxmem: SCRYPT_MAXMEM }, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

/**
 * PLAFOND DES CALCULS SCRYPT SIMULTANÉS (chacun ≈ 32 Mo et 100 ms de calcul).
 * Au plus SCRYPT_MAX_ACTIVE calculs en cours et SCRYPT_MAX_QUEUE en attente ; au-delà : 503 « serveur occupé ».
 * Le créneau libéré est transmis directement au suivant : le plafond ne peut jamais être dépassé.
 */
export const SCRYPT_MAX_ACTIVE = 4;
export const SCRYPT_MAX_QUEUE = 32;
const BUSY = 'Serveur occupé : réessaie dans un instant.';
let scryptActive = 0;
let scryptPeak = 0;
const scryptQueue: (() => void)[] = [];

/** Vrai si un nouveau calcul serait refusé : à vérifier AVANT de compter une tentative. */
export const scryptSaturated = () => scryptActive >= SCRYPT_MAX_ACTIVE && scryptQueue.length >= SCRYPT_MAX_QUEUE;
export const scryptStats = () => ({ active: scryptActive, queued: scryptQueue.length, peak: scryptPeak });
export const resetScryptPeak = () => {
  scryptPeak = scryptActive;
};

async function withScryptSlot<T>(fn: () => Promise<T>): Promise<T> {
  if (scryptActive < SCRYPT_MAX_ACTIVE) scryptActive += 1;
  else {
    if (scryptQueue.length >= SCRYPT_MAX_QUEUE) throw new HttpError(503, BUSY);
    await new Promise<void>((resolve) => scryptQueue.push(resolve)); // créneau transmis par celui qui termine
  }
  scryptPeak = Math.max(scryptPeak, scryptActive);
  try {
    return await fn();
  } finally {
    const next = scryptQueue.shift();
    if (next) next();
    else scryptActive -= 1;
  }
}

/** Empreinte au format « scrypt$log2N$r$p$sel$empreinte » : les réglages sont conservés pour pouvoir les renforcer. */
export async function hashSecret(secret: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await withScryptSlot(() => scryptAsync(Buffer.from(secret, 'utf8'), salt, SCRYPT.keylen, SCRYPT.N, SCRYPT.r, SCRYPT.p));
  return `scrypt$${Math.log2(SCRYPT.N)}$${SCRYPT.r}$${SCRYPT.p}$${salt.toString('base64url')}$${key.toString('base64url')}`;
}

export async function verifySecret(secret: string, stored: string): Promise<boolean> {
  const parts = stored.split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const [, logN, r, p, saltB64, keyB64] = parts;
  const expected = Buffer.from(keyB64, 'base64url');
  const key = await withScryptSlot(() =>
    scryptAsync(Buffer.from(secret, 'utf8'), Buffer.from(saltB64, 'base64url'), expected.length, 2 ** Number(logN), Number(r), Number(p)),
  );
  return key.length === expected.length && timingSafeEqual(key, expected);
}

/** Empreinte fictive : calcul identique quand le pseudonyme n'existe pas (le temps de réponse ne révèle rien). */
let dummyHash: Promise<string> | null = null;
const getDummyHash = () => (dummyHash ??= hashSecret(randomBytes(24).toString('base64url')));

const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');

// ─── Validation des saisies ──────────────────────────────────────────────────

const CONTROL = /[\u0000-\u001f\u007f]/;
const bad = (message: string): never => {
  throw new HttpError(400, message);
};

export const pseudoKey = (pseudo: string) => pseudo.toLowerCase();

export function validatePseudo(v: unknown): string {
  if (typeof v !== 'string' || !PSEUDO_RE.test(v)) bad('Pseudonyme invalide : 3 à 24 caractères (lettres sans accent, chiffres, point, tiret, tiret bas), en commençant par une lettre.');
  const pseudo = v as string;
  if (RESERVED.has(pseudoKey(pseudo))) bad('Ce pseudonyme est réservé. Choisis-en un autre.');
  return pseudo;
}

/** Le mot de passe est contrôlé mais JAMAIS modifié : il sera haché exactement tel que saisi. */
export function validatePassword(v: unknown, pseudo: string): string {
  if (typeof v !== 'string') return bad('Mot de passe manquant.');
  const length = [...v].length;
  if (length < PASSWORD_MIN) bad(`Mot de passe trop court : ${PASSWORD_MIN} caractères au moins.`);
  if (length > PASSWORD_MAX || Buffer.byteLength(v, 'utf8') > PASSWORD_MAX * 4) bad(`Mot de passe trop long : ${PASSWORD_MAX} caractères au plus.`);
  const lower = v.toLowerCase();
  if (pseudo && lower.includes(pseudoKey(pseudo))) bad('Le mot de passe ne doit pas contenir ton pseudonyme.');
  if (COMMON.has(lower) || /^(.)\1+$/u.test(v)) bad('Ce mot de passe est trop courant. Choisis une phrase de passe plus personnelle.');
  return v;
}

function cleanText(v: unknown, label: string, max: number, optional: boolean): string | null {
  if (v === undefined || v === null || (optional && typeof v === 'string' && v.trim() === '')) {
    if (optional) return null;
    bad(`${label} manquant.`);
  }
  if (typeof v !== 'string') return bad(`${label} invalide.`);
  const t = v.trim();
  if (!t) bad(`${label} manquant.`);
  if ([...t].length > max) bad(`${label} trop long (${max} caractères au plus).`);
  if (CONTROL.test(t)) bad(`${label} invalide.`);
  return t;
}

export interface ProfileInput {
  displayName: string;
  classLevel: (typeof CLASS_LEVELS)[number];
  series: (typeof SERIES)[number];
  school: string | null;
}

/** Profil : uniquement ce que l'élève a saisi. L'établissement est facultatif et reste vide s'il n'est pas donné. */
export function validateProfile(b: Record<string, unknown>): ProfileInput {
  const displayName = cleanText(b.displayName, 'Nom d’affichage', 60, false) as string;
  if (!CLASS_LEVELS.includes(b.classLevel as never)) bad(`Classe invalide (${CLASS_LEVELS.join(', ')}).`);
  if (!SERIES.includes(b.series as never)) bad(`Série invalide (${SERIES.join(', ')}).`);
  const school = cleanText(b.school, 'Établissement', 120, true);
  return { displayName, classLevel: b.classLevel as ProfileInput['classLevel'], series: b.series as ProfileInput['series'], school };
}

function cleanDeviceLabel(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const t = v.trim().slice(0, 60);
  return t && !CONTROL.test(t) ? t : null;
}

// ─── Code de récupération ────────────────────────────────────────────────────

export function generateRecoveryCode(): string {
  let s = '';
  for (let i = 0; i < RECOVERY_LENGTH; i++) s += RECOVERY_ALPHABET[randomInt(RECOVERY_ALPHABET.length)];
  return s.match(/.{4}/g)!.join('-');
}

/** Saisie du code : tirets et espaces ignorés, majuscules, confusions courantes corrigées (O→0, I/L→1). */
export function normalizeRecoveryCode(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  if (s.length !== RECOVERY_LENGTH || [...s].some((c) => !RECOVERY_ALPHABET.includes(c))) return null;
  return s;
}

// ─── Limites en mémoire (par adresse et par pseudonyme) ──────────────────────

/**
 * Limites des tentatives. Règle anti-course : une tentative est COMPTÉE AVANT le calcul scrypt (hit), jamais après ;
 * une vérification au plus à la fois par pseudonyme ou par compte (inFlight). Des requêtes simultanées ne peuvent
 * donc pas passer toutes le même contrôle.
 */
export interface AccountLimiters {
  registerByIp: RateLimiter;
  loginByIp: RateLimiter;
  loginByPseudo: RateLimiter;
  recoverByIp: RateLimiter;
  recoverByPseudo: RateLimiter;
  /** Vérifications en cours (« login:pseudo », « recover:pseudo », « account:id ») : une seule à la fois. */
  inFlight: Set<string>;
}

export const accountLimiters = (): AccountLimiters => ({
  registerByIp: new RateLimiter(10, 3600_000),
  loginByIp: new RateLimiter(30, 15 * 60_000),
  loginByPseudo: new RateLimiter(LOCK_EVERY, 15 * 60_000),
  recoverByIp: new RateLimiter(10, 3600_000),
  recoverByPseudo: new RateLimiter(5, 3600_000),
  inFlight: new Set(),
});

/** Réserve la place « une vérification à la fois » ; à libérer dans un finally. */
function enterOnce(limiters: AccountLimiters, key: string) {
  if (limiters.inFlight.has(key)) throw new HttpError(429, TOO_MANY_NOW);
  limiters.inFlight.add(key);
  return () => limiters.inFlight.delete(key);
}

const TOO_MANY = 'Trop de tentatives. Réessaie plus tard.';
const TOO_MANY_NOW = 'Une tentative est déjà en cours. Attends sa réponse.';
const BAD_LOGIN = 'Pseudonyme ou mot de passe incorrect.';
const BAD_RECOVERY = 'Pseudonyme ou code de récupération incorrect.';

// ─── Lignes de la base ───────────────────────────────────────────────────────

interface AccountRow {
  id: string;
  pseudo: string;
  pseudo_key: string;
  password_hash: string;
  recovery_hash: string;
  display_name: string;
  class_level: string;
  series: string;
  school: string | null;
  student_id: string;
  failed_login_count: number;
  locked_until: number | null;
  created_at: string;
  updated_at: string;
  password_changed_at: string;
}

export interface PublicProfile {
  pseudo: string;
  displayName: string;
  classLevel: string;
  series: string;
  school: string | null;
  createdAt: string;
}

const profileOf = (a: AccountRow): PublicProfile => ({
  pseudo: a.pseudo, displayName: a.display_name, classLevel: a.class_level, series: a.series, school: a.school, createdAt: a.created_at,
});

const accountById = (db: DB, id: string) => db.prepare('SELECT * FROM accounts WHERE id = ?').get(id) as AccountRow | undefined;
const accountByPseudo = (db: DB, pseudo: string) => db.prepare('SELECT * FROM accounts WHERE pseudo_key = ?').get(pseudoKey(pseudo)) as AccountRow | undefined;

function transaction<T>(db: DB, fn: () => T): T {
  db.exec('BEGIN');
  try {
    const out = fn();
    db.exec('COMMIT');
    return out;
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

// ─── Sessions ────────────────────────────────────────────────────────────────

export interface SessionGrant {
  token: string;
  expiresAt: number;
}

export interface SessionContext {
  sessionId: string;
  accountId: string;
  studentId: string;
  expiresAt: number;
}

export const isSessionToken = (t: string) => t.startsWith('mhs_');

function createSession(db: DB, accountId: string, deviceLabel: string | null, t: number): SessionGrant & { id: string } {
  const token = `mhs_${randomBytes(32).toString('base64url')}`;
  const id = `ses_${randomUUID()}`;
  const expiresAt = Math.min(t + SESSION_MAX_MS, t + SESSION_IDLE_MS);
  db.prepare('INSERT INTO sessions (id, account_id, token_hash, device_label, created_at, last_seen_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    id, accountId, sha256(token), deviceLabel, t, t, expiresAt,
  );
  return { id, token, expiresAt };
}

/** Session valide (non révoquée, non expirée) → prolonge sa durée d'inactivité, dans la limite absolue. */
export function authenticateSession(db: DB, authorization: string | undefined, t = Date.now()): SessionContext | null {
  const token = authorization?.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
  if (!isSessionToken(token) || token.length > 200) return null;
  const row = db
    .prepare('SELECT s.id, s.account_id, s.created_at, s.expires_at, a.student_id FROM sessions s JOIN accounts a ON a.id = s.account_id WHERE s.token_hash = ? AND s.revoked_at IS NULL')
    .get(sha256(token)) as { id: string; account_id: string; created_at: number; expires_at: number; student_id: string } | undefined;
  if (!row || row.expires_at <= t) return null;
  const expiresAt = Math.min(row.created_at + SESSION_MAX_MS, t + SESSION_IDLE_MS);
  db.prepare('UPDATE sessions SET last_seen_at = ?, expires_at = ? WHERE id = ?').run(t, expiresAt, row.id);
  return { sessionId: row.id, accountId: row.account_id, studentId: row.student_id, expiresAt };
}

function revokeSessions(db: DB, accountId: string, reason: string, t: number) {
  db.prepare('UPDATE sessions SET revoked_at = ?, revoke_reason = ? WHERE account_id = ? AND revoked_at IS NULL').run(t, reason, accountId);
}

export function logout(db: DB, ctx: SessionContext, t = Date.now()) {
  db.prepare("UPDATE sessions SET revoked_at = ?, revoke_reason = 'logout' WHERE id = ? AND revoked_at IS NULL").run(t, ctx.sessionId);
  audit(db, `account:${ctx.accountId}`, 'account.logout', ctx.accountId);
}

export function logoutAll(db: DB, ctx: SessionContext, t = Date.now()) {
  revokeSessions(db, ctx.accountId, 'logout_all', t);
  audit(db, `account:${ctx.accountId}`, 'account.logout_all', ctx.accountId);
}

export function listSessions(db: DB, ctx: SessionContext, t = Date.now()) {
  const rows = db
    .prepare('SELECT id, device_label, created_at, last_seen_at, expires_at FROM sessions WHERE account_id = ? AND revoked_at IS NULL AND expires_at > ? ORDER BY last_seen_at DESC')
    .all(ctx.accountId, t) as { id: string; device_label: string | null; created_at: number; last_seen_at: number; expires_at: number }[];
  return rows.map((r) => ({ id: r.id, deviceLabel: r.device_label, createdAt: r.created_at, lastSeenAt: r.last_seen_at, expiresAt: r.expires_at, current: r.id === ctx.sessionId }));
}

/** Révoque une session du compte. La session d'un autre compte est « introuvable » (rien n'est révélé). */
export function revokeSession(db: DB, ctx: SessionContext, sessionId: string, t = Date.now()) {
  const r = db.prepare("UPDATE sessions SET revoked_at = ?, revoke_reason = 'revoked' WHERE id = ? AND account_id = ? AND revoked_at IS NULL").run(t, sessionId, ctx.accountId);
  if (!Number(r.changes)) throw new HttpError(404, 'Session introuvable');
  audit(db, `account:${ctx.accountId}`, 'account.session_revoked', sessionId);
}

// ─── Élèves anonymes ─────────────────────────────────────────────────────────

interface AnonymousRow {
  id: string;
  anonymous_revoked_at: string | null;
  merged_into: string | null;
  link_declined_at: string | null;
}

/** Élève anonyme utilisable : jeton valide, non révoqué, non fusionné, rattaché à aucun compte. */
function findAnonymous(db: DB, token: unknown): AnonymousRow | null {
  if (typeof token !== 'string' || token.length < 20 || token.length > 200 || isSessionToken(token)) return null;
  const row = db.prepare('SELECT id, anonymous_revoked_at, merged_into, link_declined_at FROM students WHERE token_hash = ?').get(sha256(token)) as AnonymousRow | undefined;
  if (!row || row.anonymous_revoked_at || row.merged_into) return null;
  if (db.prepare('SELECT 1 FROM accounts WHERE student_id = ?').get(row.id)) return null;
  return row;
}

/** Élève sans jeton anonyme utilisable (créé pour un compte neuf). */
function createAccountStudent(db: DB): string {
  const id = `stu_${randomUUID()}`;
  const ts = isoNow();
  db.prepare('INSERT INTO students (id, token_hash, local_id, created_at, anonymous_revoked_at) VALUES (?, ?, NULL, ?, ?)').run(id, `none:${sha256(randomBytes(32).toString('hex'))}`, ts, ts);
  return id;
}

// ─── Inscription ─────────────────────────────────────────────────────────────

export interface RegisterResult {
  profile: PublicProfile;
  studentId: string;
  session: SessionGrant;
  /** Affiché une seule fois : seule son empreinte est conservée. */
  recoveryCode: string;
  linkedAnonymous: boolean;
}

/**
 * Inscription. Si le téléphone envoie un jeton anonyme, l'élève doit dire explicitement s'il rattache cet historique :
 * - linkAnonymous: true  → le compte reprend le même identifiant d'élève (aucune donnée copiée) ; le jeton anonyme est révoqué ;
 * - linkAnonymous: false → compte vide ; l'élève anonyme reste intact et son jeton valable ; le refus est daté ;
 * - absent               → refusé (aucun rattachement implicite, dans un sens comme dans l'autre).
 */
export async function register(db: DB, body: Record<string, unknown>, t = Date.now(), reserve?: () => void): Promise<RegisterResult> {
  const pseudo = validatePseudo(body.pseudo);
  const password = validatePassword(body.password, pseudo);
  const profile = validateProfile(body);
  const deviceLabel = cleanDeviceLabel(body.deviceLabel);
  const hasAnon = body.anonymousToken !== undefined && body.anonymousToken !== null && body.anonymousToken !== '';
  if (hasAnon && typeof body.linkAnonymous !== 'boolean') bad('Indique si l’historique de ce téléphone doit être rattaché à ton compte (oui ou non).');
  if (accountByPseudo(db, pseudo)) throw new HttpError(409, 'Ce pseudonyme est déjà pris.');
  // Avant le travail coûteux : refus immédiat si le serveur est saturé, puis comptage de l'inscription (limite par adresse).
  if (scryptSaturated()) throw new HttpError(503, BUSY);
  reserve?.();

  const recoveryCode = generateRecoveryCode();
  const [passwordHash, recoveryHash] = await Promise.all([hashSecret(password), hashSecret(normalizeRecoveryCode(recoveryCode)!)]);

  const ts = isoNow();
  try {
    return transaction(db, () => {
      let studentId: string;
      let linked = false;
      const anon = hasAnon ? findAnonymous(db, body.anonymousToken) : null;
      if (hasAnon && body.linkAnonymous === true) {
        if (!anon) throw new HttpError(400, 'Historique anonyme introuvable ou déjà rattaché.');
        studentId = anon.id;
        linked = true;
        db.prepare('UPDATE students SET anonymous_revoked_at = ? WHERE id = ?').run(ts, anon.id);
      } else {
        if (anon && !anon.link_declined_at) db.prepare('UPDATE students SET link_declined_at = ? WHERE id = ?').run(ts, anon.id);
        studentId = createAccountStudent(db);
      }
      const accountId = `acc_${randomUUID()}`;
      db.prepare(
        `INSERT INTO accounts (id, pseudo, pseudo_key, password_hash, recovery_hash, display_name, class_level, series, school, student_id, created_at, updated_at, password_changed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).run(accountId, pseudo, pseudoKey(pseudo), passwordHash, recoveryHash, profile.displayName, profile.classLevel, profile.series, profile.school, studentId, ts, ts, ts);
      const session = createSession(db, accountId, deviceLabel, t);
      audit(db, `account:${accountId}`, 'account.register', accountId, { linkedAnonymous: linked, anonymousDeclined: hasAnon && !linked });
      return { profile: profileOf(accountById(db, accountId)!), studentId, session: { token: session.token, expiresAt: session.expiresAt }, recoveryCode, linkedAnonymous: linked };
    });
  } catch (e) {
    if (e instanceof Error && /UNIQUE constraint failed: accounts\.pseudo_key/.test(e.message)) throw new HttpError(409, 'Ce pseudonyme est déjà pris.');
    throw e;
  }
}

// ─── Connexion et blocage ────────────────────────────────────────────────────

function lockDuration(failures: number) {
  const series = Math.floor(failures / LOCK_EVERY);
  return Math.min(LOCK_BASE_MS * 2 ** (series - 1), LOCK_MAX_MS);
}

/**
 * Réserve une tentative sur le compte, de façon ATOMIQUE et AVANT la vérification du mot de passe :
 * le compteur est augmenté en une seule instruction SQL, sauf si le compte est bloqué (→ null).
 * La 5ᵉ, 10ᵉ… tentative pose le blocage immédiatement. Une réussite remet tout à zéro (resetAttempts).
 */
function reserveAttempt(db: DB, accountId: string, t: number): number | null {
  const row = db
    .prepare('UPDATE accounts SET failed_login_count = failed_login_count + 1 WHERE id = ? AND (locked_until IS NULL OR locked_until <= ?) RETURNING failed_login_count AS n')
    .get(accountId, t) as { n: number } | undefined;
  if (!row) return null;
  if (row.n % LOCK_EVERY === 0) db.prepare('UPDATE accounts SET locked_until = ? WHERE id = ?').run(t + lockDuration(row.n), accountId);
  return row.n;
}

const resetAttempts = (db: DB, accountId: string) => db.prepare('UPDATE accounts SET failed_login_count = 0, locked_until = NULL WHERE id = ?').run(accountId);
const currentPasswordHash = (db: DB, accountId: string) => (db.prepare('SELECT password_hash FROM accounts WHERE id = ?').get(accountId) as { password_hash: string } | undefined)?.password_hash;

export interface LoginResult {
  profile: PublicProfile;
  studentId: string;
  session: SessionGrant;
}

export async function login(db: DB, body: Record<string, unknown>, limiters: AccountLimiters, ip: string, t = Date.now()): Promise<LoginResult> {
  const pseudo = typeof body.pseudo === 'string' ? body.pseudo.slice(0, 64) : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const key = pseudoKey(pseudo);
  // Tout ce qui suit jusqu'au calcul scrypt est synchrone : aucune autre requête ne peut s'intercaler.
  if (scryptSaturated()) throw new HttpError(503, BUSY);
  if (limiters.inFlight.has(`login:${key}`)) throw new HttpError(429, TOO_MANY_NOW);
  if (limiters.loginByIp.blocked(ip, t) || limiters.loginByPseudo.blocked(key, t)) throw new HttpError(429, TOO_MANY);
  const a = pseudo ? accountByPseudo(db, pseudo) : undefined;
  const failures = a ? reserveAttempt(db, a.id, t) : 0;
  if (failures === null) throw new HttpError(429, TOO_MANY); // compte bloqué
  limiters.loginByIp.hit(ip, t);
  limiters.loginByPseudo.hit(key, t);
  const leave = enterOnce(limiters, `login:${key}`);
  let ok = false;
  try {
    const tooLong = [...password].length > PASSWORD_MAX;
    ok = a && !tooLong ? await verifySecret(password, a.password_hash) : (await verifySecret(password.slice(0, PASSWORD_MAX), await getDummyHash()), false);
  } finally {
    leave();
  }
  if (!ok || !a) {
    if (a) audit(db, `account:${a.id}`, 'account.login_failed', a.id, { failures });
    throw new HttpError(401, BAD_LOGIN);
  }
  // Anti-course (B2) : le mot de passe vérifié doit être ENCORE celui du compte au moment de créer la session.
  // Un changement ou une récupération survenu pendant la vérification rend la tentative caduque.
  if (currentPasswordHash(db, a.id) !== a.password_hash) throw new HttpError(401, BAD_LOGIN);
  resetAttempts(db, a.id);
  limiters.loginByPseudo.reset(key);
  limiters.loginByIp.release(ip);
  const session = createSession(db, a.id, cleanDeviceLabel(body.deviceLabel), t);
  audit(db, `account:${a.id}`, 'account.login', a.id);
  return { profile: profileOf(a), studentId: a.student_id, session: { token: session.token, expiresAt: session.expiresAt } };
}

export function me(db: DB, ctx: SessionContext) {
  const a = accountById(db, ctx.accountId)!;
  return { profile: profileOf(a), studentId: a.student_id, sessionExpiresAt: ctx.expiresAt };
}

/**
 * Vérifie le mot de passe d'un élève déjà connecté (opérations sensibles). Même règle que la connexion :
 * tentative réservée atomiquement avant le calcul, une seule vérification à la fois par compte.
 * Renvoie le compte tel qu'il était au moment de la vérification (pour l'écriture conditionnelle qui suit).
 */
async function confirmPassword(db: DB, ctx: SessionContext, password: unknown, limiters: AccountLimiters, t: number) {
  if (scryptSaturated()) throw new HttpError(503, BUSY);
  const a = accountById(db, ctx.accountId)!;
  if (limiters.inFlight.has(`account:${a.id}`)) throw new HttpError(429, TOO_MANY_NOW);
  const failures = reserveAttempt(db, a.id, t);
  if (failures === null) throw new HttpError(429, TOO_MANY);
  const leave = enterOnce(limiters, `account:${a.id}`);
  let ok = false;
  try {
    ok = typeof password === 'string' && [...password].length <= PASSWORD_MAX && (await verifySecret(password, a.password_hash));
  } finally {
    leave();
  }
  if (!ok) {
    audit(db, `account:${a.id}`, 'account.password_check_failed', a.id, { failures });
    throw new HttpError(401, 'Mot de passe incorrect.');
  }
  resetAttempts(db, a.id);
  return a;
}

/**
 * Changement de mot de passe : toutes les sessions sont révoquées, une nouvelle est donnée à cet appareil.
 * Écriture conditionnelle : refusée si le mot de passe a changé entre la vérification et l'écriture
 * (par exemple une récupération simultanée), pour ne jamais écraser un changement plus récent.
 */
export async function changePassword(db: DB, ctx: SessionContext, body: Record<string, unknown>, limiters: AccountLimiters, t = Date.now()): Promise<{ session: SessionGrant }> {
  const a = await confirmPassword(db, ctx, body.currentPassword, limiters, t);
  const password = validatePassword(body.newPassword, a.pseudo);
  const hash = await hashSecret(password);
  return transaction(db, () => {
    const ts = isoNow();
    const r = db.prepare('UPDATE accounts SET password_hash = ?, password_changed_at = ?, updated_at = ?, failed_login_count = 0, locked_until = NULL WHERE id = ? AND password_hash = ?').run(hash, ts, ts, a.id, a.password_hash);
    if (!Number(r.changes)) throw new HttpError(409, 'Ton mot de passe a changé entre-temps. Reconnecte-toi puis recommence.');
    revokeSessions(db, a.id, 'password_change', t);
    const s = createSession(db, a.id, cleanDeviceLabel(body.deviceLabel), t);
    audit(db, `account:${a.id}`, 'account.password_changed', a.id);
    return { session: { token: s.token, expiresAt: s.expiresAt } };
  });
}

// ─── Récupération ────────────────────────────────────────────────────────────

/**
 * Récupération avec le code personnel : nouveau mot de passe, toutes les sessions révoquées, NOUVEAU code
 * (l'ancien ne sert plus), compteur d'échecs remis à zéro.
 */
export async function recover(
  db: DB, body: Record<string, unknown>, limiters: AccountLimiters, ip: string, t = Date.now(),
): Promise<{ profile: PublicProfile; studentId: string; session: SessionGrant; recoveryCode: string }> {
  const pseudo = typeof body.pseudo === 'string' ? body.pseudo.slice(0, 64) : '';
  const key = pseudoKey(pseudo);
  const newPassword = validatePassword(body.newPassword, pseudo); // saisie refusée : rien n'est compté ni calculé
  if (scryptSaturated()) throw new HttpError(503, BUSY);
  if (limiters.inFlight.has(`recover:${key}`)) throw new HttpError(429, TOO_MANY_NOW);
  if (limiters.recoverByIp.blocked(ip, t) || limiters.recoverByPseudo.blocked(key, t)) throw new HttpError(429, TOO_MANY);
  limiters.recoverByIp.hit(ip, t);
  limiters.recoverByPseudo.hit(key, t);
  const code = normalizeRecoveryCode(body.recoveryCode);
  const a = pseudo ? accountByPseudo(db, pseudo) : undefined;
  const leave = enterOnce(limiters, `recover:${key}`);
  let ok = false;
  try {
    ok = a && code ? await verifySecret(code, a.recovery_hash) : (await verifySecret(code ?? 'x', await getDummyHash()), false);
  } finally {
    leave();
  }
  if (!ok || !a) {
    if (a) audit(db, `account:${a.id}`, 'account.recover_failed', a.id);
    throw new HttpError(401, BAD_RECOVERY);
  }
  const recoveryCode = generateRecoveryCode();
  const [passwordHash, recoveryHash] = await Promise.all([hashSecret(newPassword), hashSecret(normalizeRecoveryCode(recoveryCode)!)]);
  return transaction(db, () => {
    const ts = isoNow();
    // Consommation UNIQUE du code (B3) : l'écriture n'a lieu que si le code vérifié est encore le code en vigueur.
    const r = db.prepare(
      'UPDATE accounts SET password_hash = ?, recovery_hash = ?, password_changed_at = ?, updated_at = ?, failed_login_count = 0, locked_until = NULL WHERE id = ? AND recovery_hash = ?',
    ).run(passwordHash, recoveryHash, ts, ts, a.id, a.recovery_hash);
    if (!Number(r.changes)) throw new HttpError(401, BAD_RECOVERY);
    revokeSessions(db, a.id, 'recovery', t);
    const s = createSession(db, a.id, cleanDeviceLabel(body.deviceLabel), t);
    limiters.recoverByPseudo.reset(key);
    audit(db, `account:${a.id}`, 'account.recovered', a.id);
    return { profile: profileOf(accountById(db, a.id)!), studentId: a.student_id, session: { token: s.token, expiresAt: s.expiresAt }, recoveryCode };
  });
}

// ─── Fusion d'un historique anonyme dans un compte existant ─────────────────

interface ActivityRow {
  student_id: string;
  id: string;
  kind: string;
  subject: string | null;
  chapter: string | null;
  status: string;
  classification_status: string;
  started_at: number;
  ended_at: number | null;
  active_ms: number;
  updated_at: number;
  rev: number;
  deleted: number;
  data: string;
}

const withStudent = (data: string, studentId: string, patch: Record<string, unknown> = {}) => JSON.stringify({ ...JSON.parse(data), ...patch, studentId });

export interface MergeSummary {
  mergeId: string;
  activitiesMoved: number;
  activityConflicts: number;
  submissionsMoved: number;
  submissionsAliased: number;
}

/**
 * Fusion transactionnelle de l'élève anonyme `source` dans l'élève du compte `target`.
 * - Activités : déplacées (changement de propriétaire, nouveau numéro de synchronisation). En cas de même identifiant
 *   des deux côtés, la cible garde la version la plus récente et le temps actif le plus long ; la ligne source reste intacte.
 * - Pièces : déplacées avec le MÊME identifiant et le MÊME chemin de fichier (le fichier physique ne bouge jamais).
 *   Si la cible possède déjà le même fichier, la ligne source reste intacte et un alias relie son identifiant à la pièce
 *   de la cible.
 * - Chaque opération est inscrite dans student_merge_items (état avant, numéro de synchronisation après) pour l'annulation.
 */
export function mergeStudents(db: DB, accountId: string, source: string, target: string): MergeSummary {
  return transaction(db, () => {
    const ts = isoNow();
    const mergeId = `mrg_${randomUUID()}`;
    db.prepare('INSERT INTO student_merges (id, account_id, source_student_id, target_student_id, created_at) VALUES (?, ?, ?, ?, ?)').run(mergeId, accountId, source, target, ts);
    let seq = 0;
    const item = db.prepare('INSERT INTO student_merge_items (merge_id, seq, kind, row_id, before, after_rev) VALUES (?, ?, ?, ?, ?, ?)');
    let rev = (db.prepare('SELECT COALESCE(MAX(rev), 0) AS r FROM student_activities').get() as { r: number }).r;
    const summary: MergeSummary = { mergeId, activitiesMoved: 0, activityConflicts: 0, submissionsMoved: 0, submissionsAliased: 0 };

    const getTarget = db.prepare('SELECT * FROM student_activities WHERE student_id = ? AND id = ?');
    for (const a of db.prepare('SELECT * FROM student_activities WHERE student_id = ? ORDER BY rev').all(source) as unknown as ActivityRow[]) {
      const cur = getTarget.get(target, a.id) as unknown as ActivityRow | undefined;
      if (!cur) {
        rev += 1;
        db.prepare('UPDATE student_activities SET student_id = ?, rev = ?, data = ? WHERE student_id = ? AND id = ?').run(target, rev, withStudent(a.data, target), source, a.id);
        item.run(mergeId, ++seq, 'activity_moved', a.id, JSON.stringify({ rev: a.rev, data: a.data }), rev);
        summary.activitiesMoved += 1;
        continue;
      }
      summary.activityConflicts += 1;
      const activeMs = Math.max(cur.active_ms, a.active_ms);
      if (a.updated_at > cur.updated_at) {
        rev += 1;
        db.prepare(
          `UPDATE student_activities SET kind = ?, subject = ?, chapter = ?, status = ?, classification_status = ?, started_at = ?, ended_at = ?, active_ms = ?,
             updated_at = ?, rev = ?, deleted = ?, data = ? WHERE student_id = ? AND id = ?`,
        ).run(a.kind, a.subject, a.chapter, a.status, a.classification_status, a.started_at, a.ended_at, activeMs, a.updated_at, rev, a.deleted,
          withStudent(a.data, target, { activeMs }), target, a.id);
        item.run(mergeId, ++seq, 'activity_conflict_replaced', a.id, JSON.stringify(cur), rev);
      } else if (a.active_ms > cur.active_ms) {
        rev += 1;
        db.prepare('UPDATE student_activities SET active_ms = ?, rev = ?, data = ? WHERE student_id = ? AND id = ?').run(activeMs, rev, withStudent(cur.data, target, { activeMs }), target, a.id);
        item.run(mergeId, ++seq, 'activity_conflict_time', a.id, JSON.stringify(cur), rev);
      } else {
        item.run(mergeId, ++seq, 'activity_conflict_kept', a.id, null, cur.rev);
      }
    }

    const dupe = db.prepare('SELECT id FROM student_submissions WHERE student_id = ? AND sha256 = ?');
    for (const s of db.prepare('SELECT id, sha256 FROM student_submissions WHERE student_id = ? ORDER BY created_at').all(source) as { id: string; sha256: string }[]) {
      const kept = dupe.get(target, s.sha256) as { id: string } | undefined;
      if (!kept) {
        db.prepare('UPDATE student_submissions SET student_id = ? WHERE id = ?').run(target, s.id);
        item.run(mergeId, ++seq, 'submission_moved', s.id, null, null);
        summary.submissionsMoved += 1;
      } else {
        db.prepare('INSERT INTO student_submission_aliases (id, submission_id, student_id, merge_id, created_at) VALUES (?, ?, ?, ?, ?)').run(s.id, kept.id, target, mergeId, ts);
        item.run(mergeId, ++seq, 'submission_aliased', s.id, JSON.stringify({ submissionId: kept.id }), null);
        summary.submissionsAliased += 1;
      }
    }

    const src = db.prepare('SELECT anonymous_revoked_at FROM students WHERE id = ?').get(source) as { anonymous_revoked_at: string | null };
    db.prepare('UPDATE students SET merged_into = ?, merged_at = ?, anonymous_revoked_at = COALESCE(anonymous_revoked_at, ?) WHERE id = ?').run(target, ts, ts, source);
    item.run(mergeId, ++seq, 'source_frozen', source, JSON.stringify({ anonymous_revoked_at: src.anonymous_revoked_at }), null);
    db.prepare('UPDATE student_merges SET activities_moved = ?, activity_conflicts = ?, submissions_moved = ?, submissions_aliased = ? WHERE id = ?').run(
      summary.activitiesMoved, summary.activityConflicts, summary.submissionsMoved, summary.submissionsAliased, mergeId,
    );
    return summary;
  });
}

/**
 * Rattachement explicite de l'historique anonyme de ce téléphone au compte connecté.
 * Exige : session du compte, jeton anonyme, mot de passe saisi de nouveau, confirmation explicite.
 */
export async function attachAnonymous(db: DB, ctx: SessionContext, body: Record<string, unknown>, limiters: AccountLimiters, t = Date.now()): Promise<MergeSummary> {
  if (body.confirm !== true) bad('Confirme le rattachement de l’historique de ce téléphone à ton compte.');
  await confirmPassword(db, ctx, body.password, limiters, t);
  const anon = findAnonymous(db, body.anonymousToken);
  if (!anon) throw new HttpError(400, 'Historique anonyme introuvable ou déjà rattaché.');
  if (anon.id === ctx.studentId) throw new HttpError(409, 'Cet historique appartient déjà à ton compte.');
  const summary = mergeStudents(db, ctx.accountId, anon.id, ctx.studentId);
  audit(db, `account:${ctx.accountId}`, 'account.anonymous_attached', summary.mergeId, { ...summary, source: anon.id });
  return summary;
}

// ─── Annulation d'une fusion ─────────────────────────────────────────────────

export interface UndoConflict {
  kind: string;
  rowId: string;
  reason: string;
}

/**
 * Annule une fusion SEULEMENT si aucune donnée concernée n'a changé depuis : chaque ligne doit avoir encore
 * le numéro de synchronisation (ou le propriétaire) laissé par la fusion. Au moindre écart, rien n'est écrit et
 * la liste des conflits est renvoyée. Les lignes restaurées reçoivent un nouveau numéro de synchronisation.
 * Pas d'adresse web en H1 : fonction réservée à une future commande d'administration.
 */
export function undoMerge(db: DB, mergeId: string): { ok: true } | { ok: false; conflicts: UndoConflict[] } {
  return transaction(db, () => {
    const m = db.prepare('SELECT * FROM student_merges WHERE id = ?').get(mergeId) as { source_student_id: string; target_student_id: string; undone_at: string | null } | undefined;
    if (!m) return { ok: false as const, conflicts: [{ kind: 'merge', rowId: mergeId, reason: 'fusion introuvable' }] };
    if (m.undone_at) return { ok: false as const, conflicts: [{ kind: 'merge', rowId: mergeId, reason: 'fusion déjà annulée' }] };
    const { source_student_id: source, target_student_id: target } = m;
    const items = db.prepare('SELECT * FROM student_merge_items WHERE merge_id = ? ORDER BY seq').all(mergeId) as { kind: string; row_id: string; before: string | null; after_rev: number | null }[];
    const conflicts: UndoConflict[] = [];
    const act = db.prepare('SELECT rev FROM student_activities WHERE student_id = ? AND id = ?');

    // 1. Vérification complète AVANT toute écriture.
    const srcRow = db.prepare('SELECT merged_into FROM students WHERE id = ?').get(source) as { merged_into: string | null };
    if (srcRow.merged_into !== target) conflicts.push({ kind: 'source', rowId: source, reason: 'l’élève source a changé depuis la fusion' });
    for (const it of items) {
      if (it.kind === 'activity_moved' || it.kind === 'activity_conflict_replaced' || it.kind === 'activity_conflict_time') {
        const cur = act.get(target, it.row_id) as { rev: number } | undefined;
        if (!cur) conflicts.push({ kind: it.kind, rowId: it.row_id, reason: 'activité absente' });
        else if (cur.rev !== it.after_rev) conflicts.push({ kind: it.kind, rowId: it.row_id, reason: 'activité modifiée depuis la fusion' });
        if (it.kind === 'activity_moved' && act.get(source, it.row_id)) conflicts.push({ kind: it.kind, rowId: it.row_id, reason: 'identifiant déjà présent chez la source' });
      } else if (it.kind === 'submission_moved') {
        const s = db.prepare('SELECT student_id, sha256 FROM student_submissions WHERE id = ?').get(it.row_id) as { student_id: string; sha256: string } | undefined;
        if (!s || s.student_id !== target) conflicts.push({ kind: it.kind, rowId: it.row_id, reason: 'pièce modifiée depuis la fusion' });
        else if (db.prepare('SELECT 1 FROM student_submissions WHERE student_id = ? AND sha256 = ?').get(source, s.sha256)) conflicts.push({ kind: it.kind, rowId: it.row_id, reason: 'même fichier déjà présent chez la source' });
      }
    }
    if (conflicts.length) return { ok: false as const, conflicts };

    // 2. Restauration.
    let rev = (db.prepare('SELECT COALESCE(MAX(rev), 0) AS r FROM student_activities').get() as { r: number }).r;
    for (const it of items) {
      if (it.kind === 'activity_moved') {
        const before = JSON.parse(it.before!) as { data: string };
        db.prepare('UPDATE student_activities SET student_id = ?, rev = ?, data = ? WHERE student_id = ? AND id = ?').run(source, ++rev, before.data, target, it.row_id);
      } else if (it.kind === 'activity_conflict_replaced' || it.kind === 'activity_conflict_time') {
        const b = JSON.parse(it.before!) as ActivityRow;
        db.prepare(
          `UPDATE student_activities SET kind = ?, subject = ?, chapter = ?, status = ?, classification_status = ?, started_at = ?, ended_at = ?, active_ms = ?,
             updated_at = ?, rev = ?, deleted = ?, data = ? WHERE student_id = ? AND id = ?`,
        ).run(b.kind, b.subject, b.chapter, b.status, b.classification_status, b.started_at, b.ended_at, b.active_ms, b.updated_at, ++rev, b.deleted, b.data, target, it.row_id);
      } else if (it.kind === 'submission_moved') {
        db.prepare('UPDATE student_submissions SET student_id = ? WHERE id = ?').run(source, it.row_id);
      } else if (it.kind === 'source_frozen') {
        const b = JSON.parse(it.before!) as { anonymous_revoked_at: string | null };
        db.prepare('UPDATE students SET merged_into = NULL, merged_at = NULL, anonymous_revoked_at = ? WHERE id = ?').run(b.anonymous_revoked_at, source);
      }
      // activity_conflict_kept et submission_aliased : rien n'avait été écrit sur les données (les alias sont ignorés une fois la fusion annulée).
    }
    db.prepare('UPDATE student_merges SET undone_at = ? WHERE id = ?').run(isoNow(), mergeId);
    audit(db, 'system', 'account.merge_undone', mergeId);
    return { ok: true as const };
  });
}

/** Pièce d'un élève par identifiant, y compris par l'alias laissé par une fusion (non annulée). */
export function resolveSubmissionAlias(db: DB, studentId: string, id: string): string | null {
  const row = db
    .prepare('SELECT a.submission_id FROM student_submission_aliases a JOIN student_merges m ON m.id = a.merge_id WHERE a.id = ? AND a.student_id = ? AND m.undone_at IS NULL')
    .get(id, studentId) as { submission_id: string } | undefined;
  return row?.submission_id ?? null;
}

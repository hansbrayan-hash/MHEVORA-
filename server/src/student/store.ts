import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { now, type DB } from '../db.ts';
import { authenticateSession, isSessionToken } from './accounts.ts';

/**
 * Comptes élèves et journal pédagogique côté serveur.
 * - Un élève n'accède qu'à SES données : chaque requête est rattachée à l'élève du jeton, jamais à un identifiant fourni.
 * - Le jeton n'est jamais stocké en clair (empreinte SHA-256 seulement).
 * - Synchronisation sans doublon : clé (élève, identifiant d'activité) ; la version la plus récente l'emporte.
 */
export const ACTIVITY_KINDS = ['question', 'document', 'lesson', 'exercise', 'correction', 'flashcards', 'quiz', 'lab'] as const;
const STATUSES = ['in_progress', 'paused', 'completed', 'abandoned'] as const;
const MAX_ACTIVITY_BYTES = 64 * 1024;

const hashToken = (t: string) => createHash('sha256').update(t).digest('hex');

export function registerStudent(db: DB, localId: string | null): { studentId: string; token: string } {
  const studentId = `stu_${randomUUID()}`;
  const token = randomBytes(32).toString('base64url');
  db.prepare('INSERT INTO students (id, token_hash, local_id, created_at) VALUES (?, ?, ?, ?)').run(studentId, hashToken(token), localId?.slice(0, 64) ?? null, now());
  return { studentId, token };
}

/**
 * Élève de la requête : session d'un compte (« mhs_… », voir accounts.ts) ou jeton anonyme d'appareil.
 * Un jeton anonyme révoqué (historique rattaché à un compte) ou fusionné ne donne plus accès à rien.
 */
export function authenticate(db: DB, authorization: string | undefined, t = Date.now()): string | null {
  const token = authorization?.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
  if (token.length < 20 || token.length > 200) return null;
  if (isSessionToken(token)) {
    const s = authenticateSession(db, authorization, t);
    if (s) return s.studentId;
  }
  const row = db.prepare('SELECT id FROM students WHERE token_hash = ? AND anonymous_revoked_at IS NULL AND merged_into IS NULL').get(hashToken(token)) as { id: string } | undefined;
  if (!row) return null;
  db.prepare('UPDATE students SET last_seen_at = ? WHERE id = ?').run(now(), row.id);
  return row.id;
}

export interface StoredActivity {
  id: string;
  studentId: string;
  kind: string;
  subjectId: string | null;
  chapterId: string | null;
  status: string;
  startedAt: number;
  endedAt: number | null;
  activeMs: number;
  updatedAt: number;
  deleted?: boolean;
  classification: { status: string; source: string; confidence: number };
  [k: string]: unknown;
}

/** Contrôle d'une activité reçue : forme, bornes, taille. Renvoie un message d'erreur ou null. */
export function validateActivity(a: unknown): string | null {
  if (!a || typeof a !== 'object') return 'activité invalide';
  const x = a as Record<string, unknown>;
  if (typeof x.id !== 'string' || !/^[A-Za-z0-9_-]{6,80}$/.test(x.id)) return 'identifiant invalide';
  if (!ACTIVITY_KINDS.includes(x.kind as never)) return 'type d’activité inconnu';
  if (!STATUSES.includes(x.status as never)) return 'statut inconnu';
  if (x.subjectId !== null && (typeof x.subjectId !== 'string' || !/^[a-z-]{2,24}$/.test(x.subjectId))) return 'matière invalide';
  if (x.chapterId !== null && x.chapterId !== undefined && (typeof x.chapterId !== 'string' || x.chapterId.length > 60)) return 'chapitre invalide';
  for (const k of ['startedAt', 'activeMs', 'updatedAt'] as const) if (typeof x[k] !== 'number' || !Number.isFinite(x[k]) || (x[k] as number) < 0) return `${k} invalide`;
  if (x.endedAt !== null && x.endedAt !== undefined && (typeof x.endedAt !== 'number' || !Number.isFinite(x.endedAt))) return 'endedAt invalide';
  if ((x.activeMs as number) > 24 * 3600_000) return 'durée invraisemblable';
  const c = x.classification as Record<string, unknown> | undefined;
  if (!c || !['pending', 'confirmed'].includes(String(c.status))) return 'classement invalide';
  if (c.status === 'confirmed' && !x.subjectId) return 'matière manquante pour une activité classée';
  if (!Array.isArray(x.evidence) || !Array.isArray(x.errors) || !Array.isArray(x.notions)) return 'listes manquantes';
  if (JSON.stringify(a).length > MAX_ACTIVITY_BYTES) return 'activité trop volumineuse';
  return null;
}

/**
 * Enregistre un lot d'activités de l'élève authentifié.
 * L'identifiant d'élève éventuellement présent dans le contenu est IGNORÉ : seul compte celui du jeton.
 */
export function upsertActivities(db: DB, studentId: string, list: unknown[]): { accepted: string[]; rejected: { id: unknown; error: string }[] } {
  const accepted: string[] = [];
  const rejected: { id: unknown; error: string }[] = [];
  const get = db.prepare('SELECT updated_at, active_ms FROM student_activities WHERE student_id = ? AND id = ?');
  const put = db.prepare(
    `INSERT INTO student_activities (student_id, id, kind, subject, chapter, status, classification_status, started_at, ended_at, active_ms, updated_at, rev, deleted, data)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(student_id, id) DO UPDATE SET kind=excluded.kind, subject=excluded.subject, chapter=excluded.chapter, status=excluded.status,
       classification_status=excluded.classification_status, started_at=excluded.started_at, ended_at=excluded.ended_at, active_ms=excluded.active_ms,
       updated_at=excluded.updated_at, rev=excluded.rev, deleted=excluded.deleted, data=excluded.data`,
  );
  db.exec('BEGIN');
  try {
    let rev = (db.prepare('SELECT COALESCE(MAX(rev), 0) AS r FROM student_activities').get() as { r: number }).r;
    for (const raw of list) {
      const err = validateActivity(raw);
      if (err) {
        rejected.push({ id: (raw as { id?: unknown })?.id, error: err });
        continue;
      }
      const a = { ...(raw as StoredActivity), studentId };
      const cur = get.get(studentId, a.id) as { updated_at: number; active_ms: number } | undefined;
      // Version plus ancienne que celle du serveur : rien à écrire (l'appareil récupérera la plus récente).
      if (cur && cur.updated_at > a.updatedAt) {
        accepted.push(a.id);
        continue;
      }
      // Le temps actif déjà enregistré n'est jamais perdu.
      if (cur && cur.active_ms > a.activeMs) a.activeMs = cur.active_ms;
      put.run(studentId, a.id, a.kind, a.subjectId ?? null, a.chapterId ?? null, a.status, a.classification.status, a.startedAt, a.endedAt ?? null, a.activeMs, a.updatedAt, ++rev, a.deleted ? 1 : 0, JSON.stringify(a));
      accepted.push(a.id);
    }
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  return { accepted, rejected };
}

/** Activités de l'élève modifiées depuis la révision donnée (synchronisation incrémentale). */
export function listActivities(db: DB, studentId: string, sinceRev = 0): { activities: StoredActivity[]; serverTime: string } {
  const rows = db.prepare('SELECT data, rev FROM student_activities WHERE student_id = ? AND rev > ? ORDER BY rev LIMIT 2000').all(studentId, sinceRev) as { data: string; rev: number }[];
  const last = rows.length ? rows[rows.length - 1].rev : sinceRev;
  return { activities: rows.map((r) => JSON.parse(r.data) as StoredActivity), serverTime: String(last) };
}

/** Synthèse serveur (contrôle, exports) : temps et nombre d'activités par matière, depuis le même journal. */
export function studentSummary(db: DB, studentId: string) {
  return db
    .prepare(
      `SELECT COALESCE(subject, 'a_confirmer') AS subject, COUNT(*) AS activities, ROUND(SUM(active_ms) / 60000.0) AS minutes,
              SUM(CASE WHEN kind = 'question' THEN 1 ELSE 0 END) AS questions, SUM(CASE WHEN kind = 'document' THEN 1 ELSE 0 END) AS documents
       FROM student_activities WHERE student_id = ? AND deleted = 0 GROUP BY COALESCE(subject, 'a_confirmer') ORDER BY minutes DESC`,
    )
    .all(studentId);
}

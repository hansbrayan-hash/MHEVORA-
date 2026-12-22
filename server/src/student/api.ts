import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { resolve, sep } from 'node:path';
import type { Config } from '../config.ts';
import { audit, now, type DB } from '../db.ts';
import { HttpError, readBody, readJsonObject, send, SECURITY_HEADERS } from '../api/http.ts';
import { analyzeDocument, ocrImage } from '../extract/document.ts';
import { classify } from '../classify/classifier.ts';
import { RateLimiter } from '../security/rateLimit.ts';
import { authenticate, listActivities, registerStudent, studentSummary, upsertActivities } from './store.ts';
import { resolveSubmissionAlias } from './accounts.ts';
import { clientIp, type TrustedProxies } from '../security/clientIp.ts';

/**
 * API élève : /api/student/…
 *   POST register                 inscription de l'appareil → { studentId, token }
 *   POST activities               envoi d'un lot d'activités (synchronisation)
 *   GET  activities?since=<rev>   activités modifiées depuis la dernière synchronisation
 *   GET  summary                  synthèse par matière
 *   POST submissions              photo (JPEG/PNG) ou PDF de l'élève → lecture (OCR) et classement proposé
 *   GET  submissions/:id[/file]   une pièce de l'élève (jamais celle d'un autre élève)
 */
const MAX_UPLOAD = 15 * 1024 * 1024;
const UPLOAD_TYPES: Record<string, 'pdf' | 'jpg' | 'png'> = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png' };
const SUBMISSION_KINDS = ['exercise_photo', 'draft_photo', 'pdf', 'exam'] as const;

/** Limite d'inscriptions par adresse (évite la création massive de comptes) : 20 par heure. */
export const registrationLimiter = () => new RateLimiter(20, 3600_000);

/** Signature réelle du fichier : le type annoncé par l'appareil ne suffit pas (une page web déguisée en photo est refusée). */
function matchesSignature(body: Buffer, ext: 'pdf' | 'jpg' | 'png') {
  if (ext === 'pdf') return body.subarray(0, 5).toString('latin1') === '%PDF-';
  if (ext === 'png') return body.length > 8 && body.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return body.length > 3 && body[0] === 0xff && body[1] === 0xd8 && body[2] === 0xff;
}

function studentFilePath(dataDir: string, studentId: string, sha: string, ext: string) {
  const root = resolve(dataDir, 'student-files');
  if (!/^stu_[a-f0-9-]{36}$/.test(studentId) || !/^[a-f0-9]{64}$/.test(sha)) throw new HttpError(400, 'Identifiant invalide');
  const abs = resolve(root, studentId, `${sha}.${ext}`);
  if (!abs.startsWith(root + sep)) throw new HttpError(400, 'Chemin invalide');
  return abs;
}

export async function studentApi(deps: { db: DB; cfg: Config; registrations?: RateLimiter; trusted?: TrustedProxies }, req: IncomingMessage, res: ServerResponse, parts: string[], url: URL) {
  const { db, cfg } = deps;
  const registrations = (deps.registrations ??= registrationLimiter());
  const m = req.method;
  const [a, b, c] = parts;
  const cors = { 'Access-Control-Allow-Origin': '*' };

  if (m === 'OPTIONS') {
    res.writeHead(204, { ...cors, 'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Activity-Id, X-Kind, X-Filename', 'Access-Control-Allow-Methods': 'GET, POST' });
    return res.end();
  }

  if (a === 'register' && m === 'POST') {
    if (!registrations.hit(clientIp(req, deps.trusted ?? null))) throw new HttpError(429, 'Trop d’inscriptions depuis cet appareil, réessaie plus tard.');
    const body = await readJsonObject(req, 4096);
    const out = registerStudent(db, typeof body.localId === 'string' ? body.localId : null);
    audit(db, out.studentId, 'student.register', out.studentId);
    return send(res, 201, out, cors);
  }

  const studentId = authenticate(db, req.headers.authorization);
  if (!studentId) throw new HttpError(401, 'Élève non identifié');

  if (a === 'activities' && !b && m === 'POST') {
    const body = await readJsonObject(req, 4 * 1024 * 1024);
    if (!Array.isArray(body.activities) || body.activities.length > 200) throw new HttpError(400, 'Liste d’activités attendue (200 au plus par envoi)');
    return send(res, 200, upsertActivities(db, studentId, body.activities), cors);
  }
  if (a === 'activities' && !b && m === 'GET') {
    const since = Number(url.searchParams.get('since') ?? 0);
    return send(res, 200, listActivities(db, studentId, Number.isFinite(since) ? since : 0), cors);
  }
  if (a === 'summary' && m === 'GET') return send(res, 200, studentSummary(db, studentId), cors);

  if (a === 'submissions' && !b && m === 'POST') {
    const mime = String(req.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();
    const ext = UPLOAD_TYPES[mime];
    if (!ext) throw new HttpError(415, 'Envoie une photo (JPEG ou PNG) ou un PDF.');
    const kind = SUBMISSION_KINDS.find((k) => k === req.headers['x-kind']) ?? (ext === 'pdf' ? 'pdf' : 'exercise_photo');
    const activityId = String(req.headers['x-activity-id'] ?? '').slice(0, 80) || null;
    const filename = decodeURIComponent(String(req.headers['x-filename'] ?? '')).replace(/[^\p{L}\p{N} ._()-]/gu, '').slice(0, 120) || null;
    const body = await readBody(req, MAX_UPLOAD);
    if (!body.length) throw new HttpError(400, 'Fichier vide');
    if (!matchesSignature(body, ext)) throw new HttpError(415, ext === 'pdf' ? 'Ce fichier n’est pas un PDF valide.' : 'Ce fichier n’est pas une image JPEG ou PNG valide.');
    const sha = createHash('sha256').update(body).digest('hex');

    // Même fichier déjà envoyé par cet élève : analyse existante, pas de doublon.
    const existing = db.prepare('SELECT id, analysis FROM student_submissions WHERE student_id = ? AND sha256 = ?').get(studentId, sha) as { id: string; analysis: string } | undefined;
    if (existing) return send(res, 200, { ...JSON.parse(existing.analysis), id: existing.id, duplicate: true }, cors);

    const analysis = await analyzeSubmission(body, mime, ext, filename, cfg);
    const abs = studentFilePath(cfg.dataDir, studentId, sha, ext);
    // Espace privé de l'élève : lisible uniquement par le compte du serveur.
    mkdirSync(resolve(abs, '..'), { recursive: true, mode: 0o700 });
    if (!existsSync(abs)) writeFileSync(abs, body, { mode: 0o600 });
    const id = `sub_${randomUUID()}`;
    db.prepare('INSERT INTO student_submissions (id, student_id, activity_id, kind, mime, filename, sha256, size_bytes, storage_path, analysis, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
      id, studentId, activityId, kind, mime, filename, sha, body.length, `${studentId}/${sha}.${ext}`, JSON.stringify(analysis), now(),
    );
    return send(res, 201, { ...analysis, id, duplicate: false }, cors);
  }
  if (a === 'submissions' && b && m === 'GET') {
    // Identifiant direct, ou alias laissé par la fusion d'un historique anonyme (même fichier déjà présent dans le compte).
    const subId = (db.prepare('SELECT 1 FROM student_submissions WHERE id = ? AND student_id = ?').get(b, studentId) ? b : resolveSubmissionAlias(db, studentId, b)) ?? b;
    const row = db.prepare('SELECT * FROM student_submissions WHERE id = ? AND student_id = ?').get(subId, studentId) as Record<string, string | number> | undefined;
    if (!row) throw new HttpError(404, 'Pièce introuvable');
    if (c === 'file') {
      const [sid, file] = String(row.storage_path).split('/');
      const [sha, ext] = file.split('.');
      const abs = studentFilePath(cfg.dataDir, sid, sha, ext);
      res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': String(row.mime), 'Content-Length': String(statSync(abs).size), 'Cache-Control': 'private, no-store', 'Content-Security-Policy': "default-src 'none'; sandbox" });
      return createReadStream(abs).pipe(res);
    }
    return send(res, 200, { id: row.id, kind: row.kind, mime: row.mime, filename: row.filename, activityId: row.activity_id, createdAt: row.created_at, ...JSON.parse(String(row.analysis)) }, cors);
  }
  throw new HttpError(404, 'Route inconnue');
}

export interface SubmissionAnalysisResult {
  text: string;
  readable: boolean;
  ocr: boolean;
  pages: number;
  illegiblePages: number[];
  incomplete: string[];
  exam: { docType: string | null; sequence: number | null; classLevel: string | null; series: string[]; subject: string | null; chapters: string[] };
  warnings: string[];
}

/** Lecture d'une pièce de l'élève avec le moteur de la bibliothèque (Poppler + OCR), puis repérage du type d'épreuve. */
export async function analyzeSubmission(body: Buffer, mime: string, ext: string, filename: string | null, cfg: Pick<Config, 'analyze'>): Promise<SubmissionAnalysisResult> {
  let text = '';
  let readable = false;
  let ocr = false;
  let pages = 1;
  let illegiblePages: number[] = [];
  let incomplete: string[] = [];
  const warnings: string[] = [];
  if (ext === 'pdf') {
    const a = await analyzeDocument(body, cfg.analyze);
    text = a.text.replace(/\f/g, '\n');
    pages = a.pages.length;
    ocr = a.ocrPages > 0;
    illegiblePages = a.pages.filter((p) => p.illegible).map((p) => p.page);
    incomplete = a.completeness.map((x) => x.message);
    readable = a.pages.some((p) => !p.blank && !p.illegible);
    warnings.push(...a.warnings);
    if (!a.structure.valid) warnings.push('PDF endommagé ou illisible.');
  } else {
    const r = await ocrImage(body, mime === 'image/jpg' ? 'image/jpeg' : mime);
    text = r.text;
    readable = r.readable;
    ocr = true;
    warnings.push(...r.warnings);
  }
  const d = classify({ url: 'https://eleve.mhevora.local/piece', title: filename, text });
  return {
    text: text.slice(0, 60_000),
    readable,
    ocr,
    pages,
    illegiblePages,
    incomplete,
    exam: {
      docType: d.docType.value,
      sequence: d.sequence.value,
      classLevel: d.classLevel.value,
      series: d.series.value ?? [],
      subject: d.subject.value,
      chapters: d.chapters.map((x) => x.id),
    },
    warnings,
  };
}



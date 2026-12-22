import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { timingSafeEqual, createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import type { Config } from '../config.ts';
import { audit, now, type DB } from '../db.ts';
import { listSources, upsertSource, type Source } from '../sources.ts';
import { createJob, type JobRunner } from '../jobs/runner.ts';
import { CLASSES, CLASS_LABEL, DOC_TYPES, EXAMS, SERIES, SUBJECTS, CHAPTERS } from '../classify/taxonomy.ts';
import type { JobCriteria } from '../search/queries.ts';
import type { Flag } from '../classify/quality.ts';
import type { FileStore } from '../storage/files.ts';
import { HttpError, readJson, send, SECURITY_HEADERS } from './http.ts';
import { registrationLimiter, studentApi } from '../student/api.ts';
import { accountApi } from '../student/accountApi.ts';
import { accountLimiters } from '../student/accounts.ts';
import { parseTrustedProxies } from '../security/clientIp.ts';
import { RateLimiter } from '../security/rateLimit.ts';
/* eslint-disable @typescript-eslint/no-explicit-any */

const ADMIN_DIR = resolve(import.meta.dirname, '..', '..', 'admin');
const MIME: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };

const digest = (s: string) => createHash('sha256').update(s).digest();
function isAdmin(req: IncomingMessage, token: string) {
  const h = req.headers.authorization ?? '';
  const given = h.startsWith('Bearer ') ? h.slice(7) : '';
  return token.length >= 16 && timingSafeEqual(digest(given), digest(token));
}

const parseDoc = (r: Record<string, unknown>): Record<string, any> => ({
  ...r,
  detected: JSON.parse(r.detected as string),
  metadata: JSON.parse(r.metadata as string),
  flags: JSON.parse(r.flags as string) as Flag[],
  pdf_info: r.pdf_info ? JSON.parse(r.pdf_info as string) : null,
  fingerprint: undefined,
});

/** Champs publics d'un document publié (sans chemin de stockage ni texte complet). */
const publicDoc = (r: Record<string, unknown>) => {
  const d = parseDoc(r);
  return {
    id: d.id, title: d.metadata.title, metadata: d.metadata, pages: d.pages, size_bytes: d.size_bytes,
    source: { url: d.final_url, domain: d.source_domain, authority: d.authority, collected_at: d.collected_at },
    official: d.authority === 'official' && d.rights_status === 'public_official', published_at: d.published_at,
  };
};

const CRITERIA_KEYS = ['classLevel', 'series', 'subject', 'schoolYear', 'sequence', 'trimester'] as const;

function validateCriteria(b: Record<string, unknown>): JobCriteria {
  const kind = b.kind === 'programme' ? 'programme' : 'documents';
  const c: JobCriteria = { kind, system: 'cameroun_francophone', scope: (['subject', 'school_year', 'sequence'] as const).find((s) => s === b.scope) ?? 'subject' };
  if (b.classLevel && !(CLASSES as readonly string[]).includes(String(b.classLevel))) throw new HttpError(400, 'Classe inconnue');
  if (b.series && !(SERIES as readonly string[]).includes(String(b.series))) throw new HttpError(400, 'Série inconnue');
  if (b.subject && !(String(b.subject) in SUBJECTS)) throw new HttpError(400, 'Matière inconnue');
  if (b.schoolYear && !/^20\d{2}-20\d{2}$/.test(String(b.schoolYear))) throw new HttpError(400, 'Année scolaire attendue au format 2023-2024');
  for (const k of CRITERIA_KEYS) if (b[k] !== undefined && b[k] !== '' && b[k] !== null) (c as unknown as Record<string, unknown>)[k] = k === 'sequence' || k === 'trimester' ? Number(b[k]) : String(b[k]);
  if (Array.isArray(b.docTypes)) c.docTypes = b.docTypes.map(String).filter((t) => t in DOC_TYPES);
  if (!c.subject || !c.classLevel) throw new HttpError(400, 'Classe et matière sont obligatoires');
  return c;
}

export function createApi(deps: { db: DB; cfg: Config; runner: JobRunner; store: FileStore }) {
  const { db, cfg, runner, store } = deps;
  // Anti force brute : 10 jetons administrateur erronés en 15 minutes bloquent l'adresse 15 minutes.
  const adminFailures = new RateLimiter(10, 15 * 60_000);
  const registrations = registrationLimiter();
  const limiters = accountLimiters();
  // Proxys de confiance (TRUSTED_PROXIES) : une entrée invalide arrête le démarrage plutôt que de croire n'importe quel en-tête.
  const trusted = parseTrustedProxies(cfg.trustedProxies ?? []);

  const getDoc = (id: number) => {
    const r = db.prepare('SELECT * FROM documents WHERE id = ?').get(id) as Record<string, unknown> | undefined;
    if (!r) throw new HttpError(404, 'Document introuvable');
    return r;
  };

  function streamPdf(res: ServerResponse, row: Record<string, unknown>) {
    const f = store.open(row.storage_path as string);
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': 'application/pdf',
      'Content-Length': String(f.size),
      'Content-Disposition': `inline; filename="mhevora-${row.id}.pdf"`,
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'Cache-Control': 'private, max-age=300',
    });
    f.stream.pipe(res);
  }

  async function admin(req: IncomingMessage, res: ServerResponse, parts: string[], url: URL) {
    const actor = 'admin';
    const m = req.method;
    const [a, b, c] = parts;
    if (a === 'taxonomy' && m === 'GET') return send(res, 200, { classes: CLASSES.map((id) => ({ id, label: CLASS_LABEL[id] })), series: SERIES, subjects: Object.entries(SUBJECTS).map(([id, s]) => ({ id, label: s.label })), docTypes: DOC_TYPES, exams: EXAMS, chapters: CHAPTERS });
    if (a === 'sources' && !b && m === 'GET') return send(res, 200, listSources(db));
    if (a === 'sources' && b && m === 'PUT') {
      const body = await readJson(req);
      const cur = listSources(db).find((s) => s.domain === b);
      const next: Omit<Source, 'health'> = {
        domain: b, label: String(body.label ?? cur?.label ?? b),
        authority: (['official', 'institution', 'third_party', 'reference_only'] as const).find((x) => x === body.authority) ?? cur?.authority ?? 'third_party',
        verified: body.verified === undefined ? !!cur?.verified : !!body.verified,
        access: (['crawl', 'wordpress', 'reference_only', 'disabled'] as const).find((x) => x === body.access) ?? cur?.access ?? 'crawl',
        seed_urls: Array.isArray(body.seed_urls) ? body.seed_urls.map(String).filter((u) => /^https:\/\//.test(u)) : cur?.seed_urls ?? [],
        notes: body.notes === undefined ? cur?.notes ?? null : String(body.notes),
      };
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(b)) throw new HttpError(400, 'Domaine invalide');
      upsertSource(db, next);
      audit(db, actor, 'source.update', b, next);
      return send(res, 200, next);
    }
    if (a === 'jobs' && !b && m === 'POST') {
      const criteria = validateCriteria(await readJson(req));
      const id = createJob(db, cfg, criteria, actor);
      audit(db, actor, 'job.create', String(id), criteria);
      runner.kick();
      return send(res, 201, { id });
    }
    if (a === 'jobs' && !b && m === 'GET') {
      const jobs = db.prepare('SELECT * FROM jobs ORDER BY id DESC LIMIT 100').all() as Record<string, unknown>[];
      return send(res, 200, jobs.map((j) => ({ ...j, criteria: JSON.parse(j.criteria as string), summary: runner.summary(j.id as number) })));
    }
    if (a === 'jobs' && b && !c && m === 'GET') {
      const id = Number(b);
      const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(id) as Record<string, unknown> | undefined;
      if (!job) throw new HttpError(404, 'Recherche introuvable');
      return send(res, 200, {
        ...job, criteria: JSON.parse(job.criteria as string), summary: runner.summary(id),
        tasks: db.prepare('SELECT id, type, key, status, attempts, last_error, result FROM tasks WHERE job_id = ? ORDER BY id').all(id),
        discovered: db.prepare('SELECT * FROM discovered_links WHERE job_id = ? ORDER BY id').all(id),
        logs: db.prepare('SELECT level, message, data, at FROM logs WHERE job_id = ? ORDER BY id DESC LIMIT 300').all(id),
      });
    }
    if (a === 'jobs' && b && (c === 'cancel' || c === 'resume') && m === 'POST') {
      if (c === 'cancel') runner.cancel(Number(b));
      else runner.resume(Number(b));
      audit(db, actor, `job.${c}`, b);
      return send(res, 200, { ok: true });
    }
    if (a === 'documents' && !b && m === 'GET') {
      const status = url.searchParams.get('status');
      const rows = (status
        ? db.prepare('SELECT * FROM documents WHERE status = ? ORDER BY id DESC LIMIT 500').all(status)
        : db.prepare('SELECT * FROM documents ORDER BY id DESC LIMIT 500').all()) as Record<string, unknown>[];
      return send(res, 200, rows.map(parseDoc).map((d) => ({ ...d, text_excerpt: undefined })));
    }
    if (a === 'documents' && b && !c && m === 'GET') {
      const id = Number(b);
      return send(res, 200, {
        ...parseDoc(getDoc(id)),
        urls: db.prepare('SELECT url, job_id, found_at FROM document_urls WHERE document_id = ?').all(id),
        programme: db.prepare('SELECT * FROM programme_units WHERE document_id = ? ORDER BY id').all(id),
        history: db.prepare("SELECT actor, action, data, at FROM audit WHERE target = ? AND action LIKE 'document.%' ORDER BY id").all(`document:${id}`),
      });
    }
    if (a === 'documents' && b && c === 'file' && m === 'GET') return streamPdf(res, getDoc(Number(b)));
    if (a === 'documents' && b && !c && m === 'PATCH') {
      const id = Number(b);
      const row = getDoc(id);
      const body = await readJson(req);
      const meta = { ...JSON.parse(row.metadata as string), ...(typeof body.metadata === 'object' && body.metadata ? body.metadata : {}) };
      const rights = (['unknown', 'public_official', 'authorized', 'restricted'] as const).find((x) => x === body.rights_status) ?? row.rights_status;
      if (rights === 'public_official' && row.authority !== 'official') throw new HttpError(400, 'Seul un document d’une source officielle peut être marqué « public officiel ».');
      db.prepare('UPDATE documents SET metadata = ?, rights_status = ?, review_note = COALESCE(?, review_note) WHERE id = ?').run(JSON.stringify(meta), rights as string, body.review_note === undefined ? null : String(body.review_note), id);
      audit(db, actor, 'document.edit', `document:${id}`, { metadata: body.metadata, rights_status: body.rights_status });
      return send(res, 200, parseDoc(getDoc(id)));
    }
    if (a === 'documents' && b && ['accept', 'reject', 'publish', 'unpublish'].includes(c) && m === 'POST') {
      const id = Number(b);
      const row = getDoc(id);
      const body = await readJson(req);
      const flags = JSON.parse(row.flags as string) as Flag[];
      let status: string;
      if (c === 'accept') status = 'accepted';
      else if (c === 'reject') status = 'rejected';
      else if (c === 'unpublish') status = 'accepted';
      else {
        if (row.status !== 'accepted') throw new HttpError(409, 'Accepter le document avant de le publier.');
        if (row.rights_status === 'unknown' || row.rights_status === 'restricted') throw new HttpError(409, 'Droits de diffusion non établis : indiquer « autorisé » ou « public officiel » avant publication.');
        if (flags.some((f) => f.severity === 'blocking')) throw new HttpError(409, 'Document incomplet ou illisible : publication impossible.');
        status = 'published';
      }
      db.prepare(`UPDATE documents SET status = ?, reviewed_by = ?, reviewed_at = ?, review_note = COALESCE(?, review_note), published_at = ${status === 'published' ? '?' : 'NULL'} WHERE id = ?`)
        .run(...([status, actor, now(), body.note ? String(body.note) : null, ...(status === 'published' ? [now()] : []), id] as (string | number | null)[]));
      audit(db, actor, `document.${c}`, `document:${id}`, body.note ? { note: body.note } : undefined);
      return send(res, 200, parseDoc(getDoc(id)));
    }
    if (a === 'stats' && m === 'GET') return send(res, 200, { documents: db.prepare('SELECT status, COUNT(*) AS n FROM documents GROUP BY status').all() });
    throw new HttpError(404, 'Route inconnue');
  }

  /** Bibliothèque publique : uniquement les documents publiés après validation humaine. */
  function library(req: IncomingMessage, res: ServerResponse, parts: string[], url: URL) {
    if (req.method !== 'GET') throw new HttpError(405, 'Méthode non autorisée');
    const [id, sub] = parts;
    if (!id) {
      let rows = (db.prepare("SELECT * FROM documents WHERE status = 'published' ORDER BY published_at DESC").all() as Record<string, unknown>[]).map(publicDoc);
      const f = Object.fromEntries(['classLevel', 'series', 'subject', 'docType', 'chapter'].map((k) => [k, url.searchParams.get(k)]));
      rows = rows.filter((d) => (!f.classLevel || d.metadata.classLevel === f.classLevel) && (!f.subject || d.metadata.subject === f.subject) && (!f.docType || d.metadata.docType === f.docType) && (!f.series || d.metadata.series.includes(f.series)) && (!f.chapter || d.metadata.chapters.includes(f.chapter)));
      return send(res, 200, rows, { 'Access-Control-Allow-Origin': '*' });
    }
    const row = db.prepare("SELECT * FROM documents WHERE id = ? AND status = 'published'").get(Number(id)) as Record<string, unknown> | undefined;
    if (!row) throw new HttpError(404, 'Document introuvable');
    if (sub === 'file') return streamPdf(res, row);
    return send(res, 200, publicDoc(row), { 'Access-Control-Allow-Origin': '*' });
  }

  function staticAdmin(res: ServerResponse, path: string) {
    const rel = path.replace(/^\/admin\/?/, '') || 'index.html';
    const abs = resolve(ADMIN_DIR, rel);
    if (!abs.startsWith(ADMIN_DIR + sep) || !existsSync(abs)) throw new HttpError(404, 'Fichier introuvable');
    res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': MIME[extname(abs)] ?? 'application/octet-stream', 'Content-Security-Policy': "default-src 'self'; frame-src 'self' blob:; object-src blob:; img-src 'self' data:; style-src 'self'; script-src 'self'" });
    res.end(readFileSync(abs));
  }

  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      const path = url.pathname;
      if (path === '/' ) {
        res.writeHead(302, { Location: '/admin/' });
        return res.end();
      }
      if (path === '/admin' || path.startsWith('/admin/')) return staticAdmin(res, path);
      if (path === '/api/health') return send(res, 200, { ok: true, searchProvider: cfg.searchProvider });
      if (path.startsWith('/api/library')) return library(req, res, path.split('/').slice(3).filter(Boolean), url);
      if (path.startsWith('/api/student/')) return await studentApi({ db, cfg, registrations, trusted }, req, res, path.split('/').slice(3).filter(Boolean), url);
      if (path.startsWith('/api/account/')) return await accountApi({ db, trusted, limiters }, req, res, path.split('/').slice(3).filter(Boolean));
      if (path.startsWith('/api/admin/')) {
        const ip = req.socket.remoteAddress ?? '?';
        if (adminFailures.blocked(ip)) throw new HttpError(429, 'Trop de tentatives : réessayez dans 15 minutes.');
        if (!isAdmin(req, cfg.adminToken)) {
          adminFailures.hit(ip);
          audit(db, `ip:${ip}`, 'admin.auth_failed', path);
          throw new HttpError(401, 'Accès réservé à l’administrateur');
        }
        return await admin(req, res, path.split('/').slice(3).filter(Boolean), url);
      }
      throw new HttpError(404, 'Route inconnue');
    } catch (e) {
      const status = e instanceof HttpError ? e.status : 500;
      if (status === 500) console.error(e);
      if (!res.headersSent) send(res, status, { error: status === 500 ? 'Erreur interne' : (e as Error).message });
      else res.end();
    }
  });
}

import { appendFileSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';
import { log, now, type DB } from '../db.ts';
import { ingestPdf, type IngestOutcome } from '../jobs/pipeline.ts';
import { sha256 } from '../classify/quality.ts';
import type { AnalyzeOptions } from '../extract/document.ts';
import type { FileStore } from '../storage/files.ts';
import type { JobCriteria } from '../search/queries.ts';

/**
 * Import massif de PDF déjà récupérés (dossier ou manifeste JSONL).
 * - Chaque fichier garde sa provenance : URL d'origine si le manifeste la donne, sinon « local:<chemin> » signalé comme source inconnue.
 * - Reprise possible : un fichier déjà enregistré (même empreinte) est compté comme doublon, jamais réimporté.
 * - Analyse (Poppler + OCR) en parallèle, enregistrement en base un par un.
 * - Journal JSONL ligne à ligne dans data/imports/ : rien n'est perdu si l'import s'arrête.
 */
export interface ManifestEntry {
  /** Chemin du fichier PDF (relatif au manifeste ou absolu). */
  path: string;
  /** URL d'origine du document (provenance). */
  url?: string;
  /** Page où le document a été trouvé. */
  referrer?: string;
  /** Intitulé tel que publié par la source. */
  title?: string;
}

export interface ImportItemResult {
  path: string;
  status: 'new' | 'duplicate' | 'error' | 'skipped';
  documentId?: number;
  error?: string;
  flags?: string[];
  ms: number;
}

export interface ImportSummary {
  jobId: number;
  total: number;
  imported: number;
  duplicates: number;
  errors: number;
  skipped: number;
  journal: string;
  durationMs: number;
}

const MAX_FILE_BYTES = 80 * 1024 * 1024;

/** Lit un dossier (récursivement) ou un manifeste .jsonl. */
export function loadEntries(source: string): ManifestEntry[] {
  const abs = resolve(source);
  if (statSync(abs).isDirectory()) {
    const out: ManifestEntry[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir).sort()) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (extname(name).toLowerCase() === '.pdf') out.push({ path: p });
      }
    };
    walk(abs);
    return out;
  }
  const base = resolve(abs, '..');
  return readFileSync(abs, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l, i) => {
      let e: ManifestEntry;
      try {
        e = JSON.parse(l) as ManifestEntry;
      } catch {
        throw new Error(`Manifeste : ligne ${i + 1} invalide (JSON attendu)`);
      }
      if (!e.path) throw new Error(`Manifeste : ligne ${i + 1} sans « path »`);
      if (e.url && !/^https?:\/\//.test(e.url)) throw new Error(`Manifeste : ligne ${i + 1}, URL invalide`);
      return { ...e, path: resolve(base, e.path) };
    });
}

export async function bulkImport(
  db: DB,
  store: FileStore,
  entries: ManifestEntry[],
  opts: { dataDir: string; criteria: JobCriteria; concurrency: number; analyze?: AnalyzeOptions; actor: string; onItem?: (r: ImportItemResult, done: number, total: number) => void },
): Promise<ImportSummary> {
  const t0 = Date.now();
  mkdirSync(join(opts.dataDir, 'imports'), { recursive: true });
  const journal = join(opts.dataDir, 'imports', `import-${now().replace(/[:.]/g, '-')}.jsonl`);
  const jobId = Number(
    db.prepare("INSERT INTO jobs (kind, criteria, status, created_by, created_at, started_at) VALUES (?, ?, 'running', ?, ?, ?)").run(opts.criteria.kind, JSON.stringify({ ...opts.criteria, import: entries.length }), opts.actor, now(), now()).lastInsertRowid,
  );
  log(db, jobId, 'info', `Import massif : ${entries.length} fichier(s)`, { journal });
  const summary: ImportSummary = { jobId, total: entries.length, imported: 0, duplicates: 0, errors: 0, skipped: 0, journal, durationMs: 0 };

  let done = 0;
  let queue: ManifestEntry[] = [];
  let next = 0;
  const worker = async () => {
    for (;;) {
      const i = next++;
      if (i >= queue.length) return;
      const e = queue[i];
      const t = Date.now();
      let r: ImportItemResult;
      try {
        const size = statSync(e.path).size;
        if (size > MAX_FILE_BYTES) r = { path: e.path, status: 'skipped', error: `fichier trop gros (${Math.round(size / 1048576)} Mo)`, ms: 0 };
        else {
          const body = readFileSync(e.path);
          if (body.subarray(0, 5).toString('latin1') !== '%PDF-') r = { path: e.path, status: 'skipped', error: 'pas un PDF', ms: Date.now() - t };
          else {
            // Provenance : l'URL d'origine si elle est connue ; sinon une adresse locale, jamais inventée.
            const url = e.url ?? `local:${encodeURI(relative(process.cwd(), e.path).replace(/\\/g, '/'))}`;
            const finalUrl = e.url ?? `https://import.local/${sha256(body).slice(0, 16)}/${encodeURIComponent(basename(e.path))}`;
            const out: IngestOutcome = await ingestPdf(
              { db, store, jobId, criteria: opts.criteria, analyze: opts.analyze },
              { url, finalUrl, status: 200, contentType: 'application/pdf', lastModified: null, body },
              { referrer: e.referrer ?? null, linkText: e.title ?? null },
            );
            if (out.kind === 'new' && !e.url) markUnknownSource(db, out.documentId);
            r = out.kind === 'new' ? { path: e.path, status: 'new', documentId: out.documentId, flags: out.flags.map((f) => f.code), ms: Date.now() - t } : { path: e.path, status: 'duplicate', documentId: out.documentId, ms: Date.now() - t };
          }
        }
      } catch (err) {
        r = { path: e.path, status: 'error', error: (err as Error).message.split('\n')[0], ms: Date.now() - t };
        log(db, jobId, 'warn', `Import : échec ${e.path}`, { error: r.error });
      }
      if (r.status === 'new') summary.imported++;
      else if (r.status === 'duplicate') summary.duplicates++;
      else if (r.status === 'error') summary.errors++;
      else summary.skipped++;
      appendFileSync(journal, JSON.stringify({ ...r, at: now() }) + '\n');
      opts.onItem?.(r, ++done, entries.length);
    }
  };
  // Fichiers à provenance connue d'abord : si un même fichier existe aussi sans URL, c'est la vraie provenance qui est retenue.
  for (const group of [entries.filter((e) => e.url), entries.filter((e) => !e.url)]) {
    queue = group;
    next = 0;
    await Promise.all(Array.from({ length: Math.max(1, Math.min(opts.concurrency, group.length)) }, worker));
  }
  summary.durationMs = Date.now() - t0;
  db.prepare("UPDATE jobs SET status = 'done', finished_at = ? WHERE id = ?").run(now(), jobId);
  log(db, jobId, 'info', 'Import terminé', summary);
  return summary;
}

/** Fichier sans URL d'origine : provenance inconnue, signalée (jamais présentée comme sûre ni officielle). */
function markUnknownSource(db: DB, id: number) {
  const row = db.prepare('SELECT flags FROM documents WHERE id = ?').get(id) as { flags: string };
  const flags = (JSON.parse(row.flags) as { code: string }[]).filter((f) => f.code !== 'third_party_source');
  flags.unshift({ code: 'unknown_source', severity: 'warning', message: 'Source inconnue : fichier importé sans URL d’origine, provenance et authenticité non établies.' } as never);
  db.prepare("UPDATE documents SET authority = 'unknown', source_domain = 'import-local', flags = ? WHERE id = ?").run(JSON.stringify(flags), id);
  db.prepare('UPDATE document_analyses SET flags = ? WHERE document_id = ?').run(JSON.stringify(flags), id);
}

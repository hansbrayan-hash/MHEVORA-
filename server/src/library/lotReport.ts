import type { DB } from '../db.ts';
import type { DocumentMetadata } from '../classify/classifier.ts';
import { evaluationCategory, EVALUATION_CATEGORIES, subjectGroupOf } from './structure.ts';

export interface LotReport {
  jobId: number;
  pagesExplored: number;
  pdfLinksSeen: number;
  downloaded: number;
  duplicates: number;
  refused: { url: string; reason: string }[];
  failed: { key: string; error: string }[];
  /** Documents du lot, classés : séquence (1..6), autre catégorie ou « à classer ». */
  bySequence: Record<number, { id: number; title: string; year: string | null; correction: boolean }[]>;
  byCategory: Record<string, number>;
  toClassify: { id: number; title: string; why: string }[];
  offTarget: number;
  /** Fichiers réellement présents sur le disque (vérification d'accessibilité). */
  filesChecked: number;
  filesMissing: number;
}

/** Bilan d'un lot de collecte : ce qui a réellement été trouvé, téléchargé et enregistré. */
export function lotReport(db: DB, jobId: number, target: { classLevel: string; series: string; subjectGroup: string }, fileExists: (storagePath: string) => boolean): LotReport {
  const tasks = db.prepare('SELECT type, status, key, result, last_error FROM tasks WHERE job_id = ?').all(jobId) as { type: string; status: string; key: string; result: string | null; last_error: string | null }[];
  let pagesExplored = 0;
  let pdfLinksSeen = 0;
  let duplicates = 0;
  for (const t of tasks) {
    const r = t.result ? JSON.parse(t.result) : {};
    if (t.type === 'crawl' && t.status === 'done') {
      pagesExplored++;
      pdfLinksSeen += r.pdfLinks ?? 0;
    }
    if (t.type === 'fetch' && (r.kind === 'duplicate' || r.reason === 'Déjà collecté')) duplicates++;
  }
  const failed = tasks.filter((t) => t.status === 'failed').map((t) => ({ key: t.key, error: t.last_error ?? '' }));
  const refused = (db.prepare('SELECT url, reason FROM discovered_links WHERE job_id = ?').all(jobId) as { url: string; reason: string }[]).map((r) => ({ ...r }));

  const docs = db.prepare('SELECT id, title, metadata, storage_path, duplicate_of FROM documents WHERE job_id = ? ORDER BY id').all(jobId) as { id: number; title: string; metadata: string; storage_path: string; duplicate_of: number | null }[];
  const bySequence: LotReport['bySequence'] = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
  const byCategory: Record<string, number> = {};
  const toClassify: LotReport['toClassify'] = [];
  let offTarget = 0;
  let filesMissing = 0;
  for (const d of docs) {
    if (!fileExists(d.storage_path)) filesMissing++;
    if (d.duplicate_of) duplicates++;
    const m = JSON.parse(d.metadata) as DocumentMetadata;
    const group = subjectGroupOf(m.subject);
    if (m.classLevel && m.classLevel !== target.classLevel) {
      offTarget++;
      continue;
    }
    if (group && group !== target.subjectGroup) {
      offTarget++;
      continue;
    }
    if (m.series.length && !m.series.includes(target.series as never)) {
      offTarget++;
      continue;
    }
    const missing = [!m.classLevel && 'classe', !m.series.length && 'série', !group && 'matière'].filter(Boolean) as string[];
    const cat = evaluationCategory(m);
    if (cat === 'sequence' && !m.sequence) missing.push('numéro de séquence');
    if (missing.length) {
      toClassify.push({ id: d.id, title: d.title, why: `non déterminé : ${missing.join(', ')}` });
      continue;
    }
    if (cat === 'sequence') bySequence[m.sequence!].push({ id: d.id, title: d.title, year: m.schoolYear, correction: m.hasCorrection });
    else byCategory[EVALUATION_CATEGORIES[cat]] = (byCategory[EVALUATION_CATEGORIES[cat]] ?? 0) + 1;
  }
  return { jobId, pagesExplored, pdfLinksSeen, downloaded: docs.length, duplicates, refused, failed, bySequence, byCategory, toClassify, offTarget, filesChecked: docs.length, filesMissing };
}

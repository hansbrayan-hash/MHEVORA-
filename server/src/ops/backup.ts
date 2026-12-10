import { DatabaseSync } from 'node:sqlite';
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { DB } from '../db.ts';

/** Tables dont le contenu est comparé entre la base vivante et sa sauvegarde. */
const CHECKED_TABLES = ['documents', 'students', 'student_activities', 'student_submissions', 'audit'];

export interface BackupResult {
  dir: string;
  counts: Record<string, number>;
}

const countRows = (db: DatabaseSync | DB) => Object.fromEntries(CHECKED_TABLES.map((t) => [t, (db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as { n: number }).n]));

/**
 * Sauvegarde cohérente : copie de la base à chaud (VACUUM INTO, sans arrêter le serveur), puis des fichiers
 * des élèves et de la bibliothèque. Dossier privé (700) ; les sauvegardes les plus anciennes au-delà de `keep` sont supprimées.
 */
export function backup(db: DB, dataDir: string, opts: { keep?: number; withFiles?: boolean; now?: Date } = {}): BackupResult {
  const root = resolve(dataDir, 'backups');
  mkdirSync(root, { recursive: true, mode: 0o700 });
  const stamp = (opts.now ?? new Date()).toISOString().replace(/[:.]/g, '-');
  const dir = join(root, stamp);
  mkdirSync(dir, { mode: 0o700 });
  const file = join(dir, 'mhevora.db');
  db.prepare('VACUUM INTO ?').run(file);
  chmodSync(file, 0o600);
  if (opts.withFiles !== false) {
    for (const sub of ['student-files', 'files']) {
      const src = resolve(dataDir, sub);
      if (existsSync(src)) cpSync(src, join(dir, sub), { recursive: true });
    }
  }
  const keep = opts.keep ?? 7;
  const all = readdirSync(root).sort();
  for (const old of all.slice(0, Math.max(0, all.length - keep))) rmSync(join(root, old), { recursive: true, force: true });
  return { dir, counts: countRows(db) };
}

/** Test de restauration : la sauvegarde s'ouvre, est intègre et contient les mêmes nombres de lignes. */
export function verifyBackup(dir: string, expected: Record<string, number>): { ok: boolean; problems: string[] } {
  const problems: string[] = [];
  const copy = new DatabaseSync(join(dir, 'mhevora.db'), { readOnly: true });
  try {
    const integrity = (copy.prepare('PRAGMA integrity_check').get() as { integrity_check: string }).integrity_check;
    if (integrity !== 'ok') problems.push(`intégrité : ${integrity}`);
    const got = countRows(copy);
    for (const t of CHECKED_TABLES) if (got[t] !== expected[t]) problems.push(`${t} : ${got[t]} lignes au lieu de ${expected[t]}`);
  } finally {
    copy.close();
  }
  return { ok: problems.length === 0, problems };
}

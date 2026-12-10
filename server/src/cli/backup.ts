/**
 * Sauvegarde de la base et des fichiers, suivie d'un test de restauration.
 *   npm run backup              (base + fichiers, 7 sauvegardes conservées)
 *   npm run backup -- --db-only (base seule)
 * À planifier chaque jour sur le serveur de production (tâche planifiée du système), puis copier
 * data/backups/ hors de la machine.
 */
import { parseArgs } from 'node:util';
import { resolve } from 'node:path';
import { loadConfig } from '../config.ts';
import { openDatabase } from '../db.ts';
import { backup, verifyBackup } from '../ops/backup.ts';

const { values } = parseArgs({ options: { 'db-only': { type: 'boolean', default: false }, keep: { type: 'string' } } });
const cfg = loadConfig();
const db = openDatabase(resolve(cfg.dataDir, 'mhevora.db'));
const r = backup(db, cfg.dataDir, { withFiles: !values['db-only'], keep: values.keep ? Number(values.keep) : undefined });
const v = verifyBackup(r.dir, r.counts);
console.log(`Sauvegarde : ${r.dir}`);
console.log(`Contenu : ${Object.entries(r.counts).map(([t, n]) => `${t}=${n}`).join(', ')}`);
console.log(v.ok ? 'Test de restauration : OK' : `Test de restauration : ÉCHEC\n  ${v.problems.join('\n  ')}`);
process.exit(v.ok ? 0 : 1);

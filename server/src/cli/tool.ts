/**
 * Outils d'administration en ligne de commande.
 *   npm run tool -- reclassify     reclasse les documents encore en attente de validation
 *   npm run tool -- resume <n>     reprend la recherche n (tâches échouées ou interrompues)
 */
import { resolve } from 'node:path';
import { loadConfig } from '../config.ts';
import { openDatabase } from '../db.ts';
import { seedSources } from '../sources.ts';
import { JobRunner } from '../jobs/runner.ts';
import { reclassifyPending } from '../jobs/pipeline.ts';
import { FileStore } from '../storage/files.ts';
import { acquireRunnerLock } from '../jobs/lock.ts';

const [cmd, arg] = process.argv.slice(2);
const cfg = loadConfig();
if (!acquireRunnerLock(cfg.dataDir)) {
  console.error('Un autre processus (serveur ou pilote) utilise déjà les données : arrêtez-le d’abord.');
  process.exit(1);
}
const db = openDatabase(resolve(cfg.dataDir, 'mhevora.db'));
seedSources(db);

if (cmd === 'reclassify') {
  console.log(`${await reclassifyPending(db, new FileStore(cfg.dataDir))} document(s) en attente reclassé(s).`);
} else if (cmd === 'resume' && arg) {
  const id = Number(arg);
  db.prepare("UPDATE tasks SET status = 'pending', attempts = 0 WHERE job_id = ? AND status IN ('failed','running')").run(id);
  db.prepare("UPDATE jobs SET status = 'queued', finished_at = NULL, error = NULL WHERE id = ?").run(id);
  const job = db.prepare('SELECT criteria FROM jobs WHERE id = ?').get(id) as { criteria: string } | undefined;
  if (!job) throw new Error('Recherche introuvable');
  const runner = new JobRunner(db, cfg);
  await runner.runJob(id, JSON.parse(job.criteria));
  console.log(runner.summary(id));
} else {
  console.log('Usage : npm run tool -- reclassify | resume <n>');
}

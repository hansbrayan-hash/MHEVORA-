import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';
import { loadConfig } from './config.ts';
import { openDatabase } from './db.ts';
import { seedSources } from './sources.ts';
import { JobRunner } from './jobs/runner.ts';
import { FileStore } from './storage/files.ts';
import { createApi } from './api/server.ts';
import { acquireRunnerLock } from './jobs/lock.ts';

const cfg = loadConfig();
if (cfg.adminToken.length < 16) {
  cfg.adminToken = randomBytes(18).toString('base64url');
  console.log(`\nADMIN_TOKEN absent ou trop court dans server/.env : jeton temporaire pour cette session :\n  ${cfg.adminToken}\n`);
}
const db = openDatabase(resolve(cfg.dataDir, 'mhevora.db'));
seedSources(db);
const runner = new JobRunner(db, cfg);
if (!acquireRunnerLock(cfg.dataDir)) {
  runner.active = false;
  console.log('Un autre processus exécute déjà les recherches (verrou data/runner.lock) : ce serveur sert seulement l’API et l’interface.');
}
runner.recover();
runner.kick();
const server = createApi({ db, cfg, runner, store: new FileStore(cfg.dataDir) });
// Écoute locale uniquement par défaut : l'interface d'administration n'est pas exposée sur le réseau.
const host = process.env.HOST ?? '127.0.0.1';
server.listen(cfg.port, host, () => console.log(`MHÉVORA collecte : http://${host}:${cfg.port}/admin/  (moteur de recherche : ${cfg.searchProvider === 'none' ? 'aucun' : cfg.searchProvider})`));

/**
 * Recherche pilote RÉELLE en ligne de commande (mêmes services que l'interface d'administration).
 * Exemple : npm run pilot -- --class Tle --series C --subject mathematiques [--kind programme] [--max 15] [--sequence 1]
 */
import { parseArgs } from 'node:util';
import { resolve } from 'node:path';
import { loadConfig } from '../config.ts';
import { openDatabase } from '../db.ts';
import { listSources, seedSources } from '../sources.ts';
import { JobRunner, createJob } from '../jobs/runner.ts';
import type { JobCriteria } from '../search/queries.ts';
import { acquireRunnerLock } from '../jobs/lock.ts';

const { values } = parseArgs({ options: { class: { type: 'string', default: 'Tle' }, series: { type: 'string', default: 'C' }, subject: { type: 'string', default: 'mathematiques' }, year: { type: 'string' }, kind: { type: 'string', default: 'documents' }, max: { type: 'string' }, sequence: { type: 'string' } } });
const cfg = loadConfig(values.max ? { maxDocumentsPerJob: Number(values.max) } : {});
if (!acquireRunnerLock(cfg.dataDir)) {
  console.error('Un autre processus (serveur ou pilote) exécute déjà les recherches : arrêtez-le avant de lancer le pilote.');
  process.exit(1);
}
const db = openDatabase(resolve(cfg.dataDir, 'mhevora.db'));
seedSources(db);
const criteria: JobCriteria = { kind: values.kind === 'programme' ? 'programme' : 'documents', system: 'cameroun_francophone', scope: 'subject', classLevel: values.class, series: values.series || undefined, subject: values.subject, schoolYear: values.year, ...(values.sequence ? { sequence: Number(values.sequence), scope: 'sequence' as const } : {}) };
const runner = new JobRunner(db, cfg);
const id = createJob(db, cfg, criteria, 'pilot-cli');
console.log(`Recherche pilote n° ${id} :`, criteria, `| moteur web : ${cfg.searchProvider === 'none' || (!cfg.braveApiKey && !cfg.googleCseKey) ? 'aucun (sources connues seulement)' : cfg.searchProvider}`);
await runner.runJob(id, criteria);

console.log('\n=== BILAN RÉEL ===');
console.log(runner.summary(id));
const docs = db.prepare('SELECT id, title, final_url, size_bytes, pages, text_chars, metadata, flags FROM documents WHERE job_id = ? ORDER BY id').all(id) as Record<string, string>[];
for (const d of docs) {
  const m = JSON.parse(d.metadata);
  console.log(`\n#${d.id} ${d.title}\n   ${d.final_url}\n   ${Math.round(Number(d.size_bytes) / 1024)} Ko, ${d.pages} p., ${d.text_chars} car. | classe=${m.classLevel} séries=${m.series.join('/')} matière=${m.subject} année=${m.schoolYear} séq=${m.sequence} type=${m.docType} examen=${m.exam} corrigé=${m.hasCorrection} chapitres=${m.chapters.join(',')}`);
  console.log(`   alertes : ${JSON.parse(d.flags).map((f: { code: string }) => f.code).join(', ')}`);
}
const links = db.prepare('SELECT url, title, reason FROM discovered_links WHERE job_id = ?').all(id) as Record<string, string>[];
if (links.length) console.log(`\nLiens référencés sans téléchargement (${links.length}) :`), links.slice(0, 30).forEach((l) => console.log(`   - ${l.title ?? ''} ${l.url}\n     → ${l.reason}`));
const failed = db.prepare("SELECT type, key, last_error FROM tasks WHERE job_id = ? AND status = 'failed'").all(id) as Record<string, string>[];
if (failed.length) console.log(`\nÉchecs (${failed.length}) :`), failed.forEach((f) => console.log(`   - ${f.type} ${f.key} : ${f.last_error}`));
console.log('\nÉtat des sources :');
for (const s of listSources(db)) console.log(`   ${s.domain} [${s.authority}${s.verified ? ', vérifié' : ''}] ${s.health ?? 'RAS'}`);

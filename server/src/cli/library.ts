/**
 * Bibliothèque documentaire (Terminale C) en ligne de commande.
 *   npm run library -- init                 crée les objectifs (480 sujets) et les références de la phase 1
 *   npm run library -- references           liste les références du programme et leur fiabilité
 *   npm run library -- import-references    télécharge réellement les références dont la source est accessible
 *   npm run library -- import-file <fichier.pdf> <url d'origine> <clé de référence>
 *                                         enregistre un fichier récupéré à la main avec l'accord de l'administrateur
 *   npm run library -- bilan                bilan trouvés / enregistrés / validés / manquants par matière et séquence
 */
import { resolve } from 'node:path';
import { loadConfig } from '../config.ts';
import { now, log, openDatabase, audit } from '../db.ts';
import { readFileSync } from 'node:fs';
import { ingestPdf } from '../jobs/pipeline.ts';
import { FileStore } from '../storage/files.ts';
import { seedSources } from '../sources.ts';
import { JobRunner } from '../jobs/runner.ts';
import { acquireRunnerLock } from '../jobs/lock.ts';
import type { JobCriteria } from '../search/queries.ts';
import { collectionReport, formatReport, seedCollectionTargets } from '../library/structure.ts';
import { linkReferenceDocument, listReferences, RELIABILITY_LABEL, seedPhase1References, type Reliability } from '../library/references.ts';

const [cmd, ...args] = process.argv.slice(2);
const cfg = loadConfig();
if (!acquireRunnerLock(cfg.dataDir)) {
  console.error('Un autre processus (serveur ou pilote) utilise déjà les données : arrêtez-le d’abord.');
  process.exit(1);
}
const db = openDatabase(resolve(cfg.dataDir, 'mhevora.db'));
seedSources(db);
seedCollectionTargets(db);
seedPhase1References(db);

type Ref = { key: string; kind: string; subject: string | null; series: string | null; title: string; reliability: Reliability; source_url: string | null; document_id: number | null; official_reference: string | null; notes: string | null };

if (cmd === 'init') {
  console.log('Objectifs de collecte et références de la phase 1 enregistrés.');
  console.log(formatReport(collectionReport(db)));
} else if (cmd === 'references') {
  for (const r of listReferences(db) as unknown as Ref[]) {
    console.log(`\n[${RELIABILITY_LABEL[r.reliability]}] ${r.title}${r.series ? ` (série ${r.series})` : ''}`);
    if (r.official_reference) console.log(`   Référence : ${r.official_reference}`);
    if (r.source_url) console.log(`   Source : ${r.source_url}`);
    console.log(`   Fichier original : ${r.document_id ? `document #${r.document_id}` : 'non enregistré'}`);
    if (r.notes) console.log(`   ${r.notes}`);
  }
} else if (cmd === 'import-references') {
  // Seuls les fichiers officiels (ou copies de documents officiels) sont téléchargés — jamais les manuels, protégés par le droit d’auteur —, par le collecteur normal (robots.txt, contrôles, empreinte).
  const refs = (listReferences(db) as unknown as Ref[]).filter((r) => r.source_url && r.kind !== 'manuel' && (r.reliability === 'officiel_verifie' || r.reliability === 'officiel_copie_non_verifiee') && !r.document_id);
  if (!refs.length) console.log('Aucune référence à télécharger.');
  const criteria: JobCriteria = { kind: 'programme', system: 'cameroun_francophone', classLevel: 'Tle', scope: 'school_year' };
  const job = Number(db.prepare("INSERT INTO jobs (kind, criteria, status, created_by, created_at) VALUES ('programme', ?, 'queued', 'library-cli', ?)").run(JSON.stringify(criteria), now()).lastInsertRowid);
  for (const r of refs) db.prepare("INSERT OR IGNORE INTO tasks (job_id, type, key, payload, status, updated_at) VALUES (?, 'fetch', ?, ?, 'pending', ?)").run(job, r.source_url, JSON.stringify({ url: r.source_url, referrer: null, linkText: r.title }), now());
  log(db, job, 'info', 'Import des références officielles', { count: refs.length });
  const runner = new JobRunner(db, cfg);
  await runner.runJob(job, criteria);
  for (const r of refs) {
    const t = db.prepare("SELECT status, result, last_error FROM tasks WHERE job_id = ? AND key = ?").get(job, r.source_url) as { status: string; result: string | null; last_error: string | null };
    const docId = t.result ? (JSON.parse(t.result).documentId as number | undefined) : undefined;
    if (docId) linkReferenceDocument(db, r.key, docId);
    console.log(`${docId ? `✔ document #${docId}` : `✘ ${t.status} ${t.last_error ?? ''}`} — ${r.title}`);
  }
  console.log(runner.summary(job));
} else if (cmd === 'import-file' && args.length === 3) {
  // Import manuel : le fichier a été récupéré par une personne (pas par le robot), l'URL d'origine est conservée.
  const [path, url, key] = args;
  const body = readFileSync(path);
  const criteria: JobCriteria = { kind: 'programme', system: 'cameroun_francophone', classLevel: 'Tle', scope: 'school_year' };
  const job = Number(db.prepare("INSERT INTO jobs (kind, criteria, status, created_by, created_at, started_at, finished_at) VALUES ('programme', ?, 'done', 'admin-import-manuel', ?, ?, ?)").run(JSON.stringify(criteria), now(), now(), now()).lastInsertRowid);
  const out = ingestPdf({ db, store: new FileStore(cfg.dataDir), jobId: job, criteria }, { url, finalUrl: url, status: 200, contentType: 'application/pdf', lastModified: null, body }, { referrer: null, linkText: null });
  linkReferenceDocument(db, key, out.documentId);
  audit(db, 'admin-import-manuel', 'import_file', `document:${out.documentId}`, { url, key, bytes: body.length });
  log(db, job, 'info', `Import manuel : document #${out.documentId} (${out.kind})`, { url, key });
  console.log(`${out.kind === 'new' ? 'Enregistré' : 'Déjà présent'} : document #${out.documentId}, lié à la référence ${key}. Statut : en attente de validation.`);
} else if (cmd === 'bilan') {
  console.log(formatReport(collectionReport(db)));
} else {
  console.log('Usage : npm run library -- init | references | import-references | bilan');
}

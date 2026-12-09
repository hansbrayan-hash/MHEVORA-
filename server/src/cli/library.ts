/**
 * Bibliothèque documentaire (Terminale C) en ligne de commande.
 *   npm run library -- init                 crée les objectifs (480 sujets) et les références de la phase 1
 *   npm run library -- references           liste les références du programme et leur fiabilité
 *   npm run library -- import-references    télécharge réellement les références dont la source est accessible
 *   npm run library -- import-file <fichier.pdf> <url d'origine> <clé de référence>
 *                                         enregistre un fichier récupéré à la main avec l'accord de l'administrateur
 *   npm run library -- lot <n> <matière>    bilan d'un lot de collecte (ex. lot 6 mathematiques)
 *   npm run library -- bilan                bilan trouvés / enregistrés / validés / manquants par matière et séquence
 *   npm run library -- analyze [all|<n>…]   relit les PDF enregistrés avec le moteur renforcé (Poppler + OCR) et compare
 *                                         avec l'ancienne lecture ; n'écrit que dans document_analyses / document_pages
 *   npm run library -- import-batch <dossier|manifeste.jsonl> [--concurrency N] [--no-ocr]
 *                                         import massif de PDF déjà récupérés (provenance conservée, reprise possible)
 */
import { resolve } from 'node:path';
import { loadConfig } from '../config.ts';
import { now, log, openDatabase, audit } from '../db.ts';
import { existsSync, readFileSync } from 'node:fs';
import { lotReport } from '../library/lotReport.ts';
import { analyzeStored, ingestPdf } from '../jobs/pipeline.ts';
import { bulkImport, loadEntries } from '../library/bulkImport.ts';
import { detectTools } from '../extract/tools.ts';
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
  const out = await ingestPdf({ db, store: new FileStore(cfg.dataDir), jobId: job, criteria, analyze: cfg.analyze }, { url, finalUrl: url, status: 200, contentType: 'application/pdf', lastModified: null, body }, { referrer: null, linkText: null });
  linkReferenceDocument(db, key, out.documentId);
  audit(db, 'admin-import-manuel', 'import_file', `document:${out.documentId}`, { url, key, bytes: body.length });
  log(db, job, 'info', `Import manuel : document #${out.documentId} (${out.kind})`, { url, key });
  console.log(`${out.kind === 'new' ? 'Enregistré' : 'Déjà présent'} : document #${out.documentId}, lié à la référence ${key}. Statut : en attente de validation.`);
} else if (cmd === 'lot' && args.length === 2) {
  const store = new FileStore(cfg.dataDir);
  const r = lotReport(db, Number(args[0]), { classLevel: 'Tle', series: 'C', subjectGroup: args[1] }, (p) => existsSync(store.absolute(p)));
  console.log(`Lot n° ${r.jobId} — ${args[1]} Terminale C`);
  console.log(`Pages explorées : ${r.pagesExplored} · liens PDF vus : ${r.pdfLinksSeen} · nouveaux fichiers téléchargés et enregistrés : ${r.downloaded} (fichiers présents sur le disque : ${r.filesChecked - r.filesMissing}/${r.filesChecked}) · doublons écartés : ${r.duplicates}`);
  for (const s of [1, 2, 3, 4, 5, 6]) {
    const list = r.bySequence[s];
    console.log(`\nSéquence ${s} : ${list.length}`);
    for (const d of list) console.log(`   #${d.id} ${d.title}${d.year ? ` (${d.year})` : ''}${d.correction ? ' + corrigé' : ''}`);
  }
  console.log(`\nAutres catégories : ${Object.entries(r.byCategory).map(([k, n]) => `${k} ${n}`).join(' · ') || 'aucune'}`);
  console.log(`Hors cible (autre classe, série ou matière) : ${r.offTarget}`);
  console.log(`À classer manuellement : ${r.toClassify.length}`);
  for (const d of r.toClassify) console.log(`   #${d.id} ${d.title} — ${d.why}`);
  if (r.refused.length) console.log(`Non téléchargés (référencés) : ${r.refused.length}`), r.refused.slice(0, 10).forEach((x) => console.log(`   ${x.url} — ${x.reason}`));
  if (r.failed.length) console.log(`Échecs : ${r.failed.length}`), r.failed.slice(0, 10).forEach((x) => console.log(`   ${x.key} — ${x.error}`));
} else if (cmd === 'bilan') {
  console.log(formatReport(collectionReport(db)));
} else if (cmd === 'analyze') {
  const tools = await detectTools();
  console.log(`Outils : Poppler ${tools.pdftotext ? 'oui' : 'NON'} · Tesseract ${tools.tesseract ? `oui (${tools.tesseractLangs.filter((l) => l !== 'osd').join(', ')})` : 'NON'} · OCR ${cfg.analyze.ocr ? 'activé' : 'désactivé'}`);
  const ids = !args.length || args[0] === 'all'
    ? (db.prepare('SELECT id FROM documents ORDER BY id').all() as { id: number }[]).map((r) => r.id)
    : args.map(Number).filter((n) => Number.isInteger(n) && n > 0);
  type Old = { id: number; title: string | null; pdf_info: string | null; flags: string; detected: string };
  const before = new Map(ids.map((id) => [id, db.prepare('SELECT id, title, pdf_info, flags, detected FROM documents WHERE id = ?').get(id) as Old | undefined]));
  const t0 = Date.now();
  await analyzeStored(db, new FileStore(cfg.dataDir), ids, {
    ...cfg.analyze,
    onProgress: (id, a) => process.stdout.write(`\r  analysé #${id} (${a.pages.length} p., ${a.ocrPages} OCR, ${a.durationMs} ms)          `),
  });
  console.log(`\n${ids.length} document(s) relus en ${Math.round((Date.now() - t0) / 1000)} s. Fiches des documents inchangées.\n`);
  const val = (j: string, k: string) => (JSON.parse(j) as Record<string, { value: unknown }>)[k]?.value ?? null;
  const tot = { better: 0, ocr: 0, illegible: 0, incomplete: 0, changed: 0, unreadableBefore: 0, unreadableAfter: 0 };
  for (const id of ids) {
    const o = before.get(id);
    const n = db.prepare('SELECT readability, ocr_pages, ocr_confidence, formula_lines, illegible_pages, completeness, flags, detected, pages, methods FROM document_analyses WHERE document_id = ?').get(id) as
      | { readability: number; ocr_pages: number; ocr_confidence: number | null; formula_lines: number; illegible_pages: string; completeness: string; flags: string; detected: string; pages: number; methods: string }
      | undefined;
    if (!o || !n) continue;
    const oldR = o.pdf_info ? ((JSON.parse(o.pdf_info) as { readability?: number }).readability ?? 0) : 0;
    const oldUnreadable = (JSON.parse(o.flags) as { code: string }[]).some((f) => f.code === 'unreadable_text' || f.code === 'no_text_layer');
    const newCodes = (JSON.parse(n.flags) as { code: string }[]).map((f) => f.code);
    const newUnreadable = newCodes.includes('unreadable_text') || newCodes.includes('no_text_layer');
    const illegible = JSON.parse(n.illegible_pages) as number[];
    const incomplete = (JSON.parse(n.completeness) as { code: string }[]).map((c) => c.code);
    const changes = (['subject', 'sequence', 'docType', 'classLevel'] as const)
      .filter((k) => JSON.stringify(val(o.detected, k)) !== JSON.stringify(val(n.detected, k)))
      .map((k) => `${k} ${JSON.stringify(val(o.detected, k))}→${JSON.stringify(val(n.detected, k))}`);
    if (n.readability > oldR + 0.1) tot.better++;
    if (n.ocr_pages) tot.ocr++;
    if (illegible.length) tot.illegible++;
    if (incomplete.length) tot.incomplete++;
    if (changes.length) tot.changed++;
    if (oldUnreadable) tot.unreadableBefore++;
    if (newUnreadable) tot.unreadableAfter++;
    const notes = [
      `lisibilité ${oldR.toFixed(2)} → ${n.readability.toFixed(2)}`,
      `${n.pages} p. (${Object.entries(JSON.parse(n.methods) as Record<string, number>).filter(([, v]) => v).map(([k, v]) => `${k} ${v}`).join(', ')})`,
      n.ocr_pages ? `OCR ${n.ocr_pages} p., confiance ${n.ocr_confidence}` : '',
      n.formula_lines ? `${n.formula_lines} lignes de formules` : '',
      illegible.length ? `ILLISIBLE p. ${illegible.join(', ')}` : '',
      incomplete.length ? `INCOMPLET (${incomplete.join(', ')})` : '',
      changes.length ? `classement proposé : ${changes.join(' ; ')}` : '',
    ].filter(Boolean);
    console.log(`#${id} ${(o.title ?? '').slice(0, 60)}\n   ${notes.join(' · ')}`);
  }
  console.log(`\nBilan : ${ids.length} documents · lisibilité nettement améliorée : ${tot.better} · texte illisible/sans texte avant → après : ${tot.unreadableBefore} → ${tot.unreadableAfter}`);
  console.log(`OCR utilisé : ${tot.ocr} · pages illisibles : ${tot.illegible} document(s) · incomplets probables : ${tot.incomplete} · classement différent proposé : ${tot.changed}`);
  console.log('Les nouveaux classements sont des propositions (table document_analyses) : rien n’est modifié ni validé automatiquement.');
} else if (cmd === 'import-batch' && args[0]) {
  const opt = (name: string) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const entries = loadEntries(args[0]);
  const concurrency = Number(opt('--concurrency') ?? cfg.importConcurrency);
  const criteria: JobCriteria = { kind: 'documents', system: 'cameroun_francophone', scope: 'school_year' };
  console.log(`${entries.length} fichier(s) PDF à importer (${concurrency} en parallèle). Journal dans ${resolve(cfg.dataDir, 'imports')}`);
  const s = await bulkImport(db, new FileStore(cfg.dataDir), entries, {
    dataDir: cfg.dataDir, criteria, concurrency, actor: 'admin-import-massif',
    analyze: { ...cfg.analyze, ocr: args.includes('--no-ocr') ? false : cfg.analyze.ocr },
    onItem: (r, done, total) => console.log(`[${done}/${total}] ${r.status === 'new' ? `✔ document #${r.documentId}` : r.status === 'duplicate' ? `= doublon de #${r.documentId}` : `✘ ${r.error}`} — ${r.path}`),
  });
  audit(db, 'admin-import-massif', 'import_batch', `job:${s.jobId}`, { source: args[0], ...s });
  console.log(`\nImport n° ${s.jobId} : ${s.imported} nouveaux, ${s.duplicates} doublons, ${s.skipped} écartés, ${s.errors} erreurs (${Math.round(s.durationMs / 1000)} s).`);
  console.log('Tous les nouveaux documents sont en attente de validation. Relancer la même commande reprend sans réimporter.');
} else {
  console.log('Usage : npm run library -- init | references | import-references | import-file | lot | bilan | analyze | import-batch');
}

import type { Config } from '../config.ts';
import { log, now, type DB } from '../db.ts';
import { Fetcher, FetchRefused } from '../collect/fetcher.ts';
import { detectAnomalies, extractLinks, linkKind, pageTitle } from '../collect/html.ts';
import { listSources, setSourceHealth, sourceForHost, type Source } from '../sources.ts';
import { createProvider, type SearchProvider } from '../search/providers.ts';
import { relevance, siteQueries, webQueries, type JobCriteria } from '../search/queries.ts';
import { FileStore } from '../storage/files.ts';
import { ingestPdf } from './pipeline.ts';

type TaskType = 'search' | 'site_search' | 'crawl' | 'fetch';
interface TaskRow { id: number; job_id: number; type: TaskType; key: string; payload: string; attempts: number }
interface CrawlPayload { url: string; depth: number; maxDepth: number; title?: string }
interface FetchPayload { url: string; referrer: string | null; linkText: string | null }

const MAX_ATTEMPTS = 3;
const MAX_RATE_LIMITED_ATTEMPTS = 6;
const MAX_PAGES_PER_DOMAIN = 25;
const SITE_SEARCH_PAGE_SIZE = 100;
const SITE_SEARCH_MAX_PAGES = 10;

export function createJob(db: DB, cfg: Config, criteria: JobCriteria, createdBy: string): number {
  const r = db.prepare("INSERT INTO jobs (kind, criteria, status, created_by, created_at) VALUES (?, ?, 'queued', ?, ?)").run(criteria.kind, JSON.stringify(criteria), createdBy, now());
  const jobId = Number(r.lastInsertRowid);
  const sources = listSources(db);
  // 1. Sources officielles (MINESEC, OBC) en premier
  for (const s of sources.filter((x) => x.authority === 'official' && x.access === 'crawl')) for (const url of s.seed_urls) addTask(db, jobId, 'crawl', url, { url, depth: 0, maxDepth: 2 } satisfies CrawlPayload);
  // 2. Moteur de recherche configurable (si une clé existe côté serveur)
  if (createProvider(cfg)) {
    const officials = sources.filter((s) => s.authority === 'official').map((s) => s.domain);
    for (const q of webQueries(criteria, officials)) addTask(db, jobId, 'search', q, { query: q });
  }
  // 3. Établissements et sites publics avec connecteur
  for (const s of sources.filter((x) => x.access === 'wordpress')) for (const q of siteQueries(criteria)) addTask(db, jobId, 'site_search', `${s.domain}:${q}`, { domain: s.domain, query: q });
  log(db, jobId, 'info', 'Recherche créée', criteria);
  return jobId;
}

function addTask(db: DB, jobId: number, type: TaskType, key: string, payload: unknown) {
  db.prepare("INSERT OR IGNORE INTO tasks (job_id, type, key, payload, status, updated_at) VALUES (?, ?, ?, ?, 'pending', ?)").run(jobId, type, key, JSON.stringify(payload), now());
}

function discovered(db: DB, jobId: number, url: string, title: string | null, origin: string, reason: string) {
  db.prepare('INSERT OR IGNORE INTO discovered_links (job_id, url, title, source_domain, origin, reason, found_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(jobId, url, title, new URL(url).hostname, origin, reason, now());
}

/** File d'exécution : un travail à la fois, reprise automatique après redémarrage. */
export class JobRunner {
  private running = false;
  /** Faux si un autre processus exécute déjà les recherches (API seule). */
  active = true;
  private cancelRequested = new Set<number>();
  private provider: SearchProvider | null;
  private store: FileStore;

  private db: DB;
  private cfg: Config;
  private fetcherFactory: () => Fetcher;

  constructor(db: DB, cfg: Config, fetcherFactory?: () => Fetcher) {
    this.db = db;
    this.cfg = cfg;
    this.fetcherFactory = fetcherFactory ?? (() => new Fetcher({ userAgent: cfg.userAgent, maxBytes: cfg.maxDownloadBytes, behindProxy: cfg.behindProxy, perHostDelayMs: cfg.perHostDelayMs, accept: ['application/pdf'] }));
    this.provider = createProvider(cfg);
    this.store = new FileStore(cfg.dataDir);
  }

  /** Au démarrage : un travail interrompu (« running ») est remis en file et reprendra là où il s'était arrêté. */
  recover() {
    if (!this.active) return;
    const n = this.db.prepare("UPDATE jobs SET status = 'queued' WHERE status = 'running'").run().changes;
    if (n) log(this.db, null, 'warn', `${n} recherche(s) interrompue(s) remise(s) en file`);
  }

  cancel(jobId: number) {
    this.cancelRequested.add(jobId);
    this.db.prepare("UPDATE jobs SET status = 'cancelled', finished_at = ? WHERE id = ? AND status = 'queued'").run(now(), jobId);
  }

  resume(jobId: number) {
    this.db.prepare("UPDATE tasks SET status = 'pending', attempts = 0 WHERE job_id = ? AND status IN ('failed','running')").run(jobId);
    this.db.prepare("UPDATE jobs SET status = 'queued', finished_at = NULL, error = NULL WHERE id = ? AND status IN ('done','failed','cancelled')").run(jobId);
    this.kick();
  }

  kick() {
    if (this.running || !this.active) return;
    this.running = true;
    void this.loop().finally(() => (this.running = false));
  }

  private async loop() {
    for (;;) {
      const job = this.db.prepare("SELECT id, criteria FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1").get() as { id: number; criteria: string } | undefined;
      if (!job) return;
      await this.runJob(job.id, JSON.parse(job.criteria));
    }
  }

  async runJob(jobId: number, criteria: JobCriteria) {
    const db = this.db;
    db.prepare("UPDATE jobs SET status = 'running', started_at = COALESCE(started_at, ?) WHERE id = ?").run(now(), jobId);
    db.prepare("UPDATE tasks SET status = 'pending' WHERE job_id = ? AND status = 'running'").run(jobId);
    const fetcher = this.fetcherFactory();
    try {
      for (;;) {
        if (this.cancelRequested.has(jobId)) {
          this.cancelRequested.delete(jobId);
          db.prepare("UPDATE jobs SET status = 'cancelled', finished_at = ? WHERE id = ?").run(now(), jobId);
          log(db, jobId, 'warn', 'Recherche annulée par l’administrateur');
          return;
        }
        // Ordre : recherches d'abord, puis téléchargement des PDF déjà repérés, puis exploration de la page suivante
        // (les documents arrivent au fil de l'eau ; les sources officielles ont été ajoutées en premier).
        const task = db.prepare("SELECT * FROM tasks WHERE job_id = ? AND status = 'pending' ORDER BY CASE type WHEN 'search' THEN 0 WHEN 'site_search' THEN 1 WHEN 'fetch' THEN 2 ELSE 3 END, id LIMIT 1").get(jobId) as TaskRow | undefined;
        if (!task) break;
        if ((task.type === 'crawl' || task.type === 'fetch') && this.budgetReached(jobId)) {
          // Lot complet : le reste est mis de côté (repris par un lot suivant), jamais perdu.
          const left = db.prepare("UPDATE tasks SET status = 'skipped', result = ?, updated_at = ? WHERE job_id = ? AND status = 'pending' AND type IN ('crawl','fetch')").run(JSON.stringify({ skipped: true, reason: `Limite de ${this.cfg.maxDocumentsPerJob} documents atteinte` }), now(), jobId);
          log(db, jobId, 'info', `Limite du lot atteinte : ${left.changes} page(s) ou fichier(s) laissés pour un lot suivant`);
          break;
        }
        db.prepare("UPDATE tasks SET status = 'running', attempts = attempts + 1, updated_at = ? WHERE id = ?").run(now(), task.id);
        try {
          const result = await this.process(fetcher, jobId, criteria, task);
          db.prepare("UPDATE tasks SET status = ?, result = ?, last_error = NULL, updated_at = ? WHERE id = ?").run(result.skipped ? 'skipped' : 'done', JSON.stringify(result), now(), task.id);
        } catch (e) {
          const err = e as Error;
          const reason = e instanceof FetchRefused ? e.reason : 'network';
          const permanent = reason !== 'network' && reason !== 'rate_limited';
          const maxAttempts = reason === 'rate_limited' ? MAX_RATE_LIMITED_ATTEMPTS : MAX_ATTEMPTS;
          const status = permanent || task.attempts + 1 >= maxAttempts ? 'failed' : 'pending';
          db.prepare('UPDATE tasks SET status = ?, last_error = ?, updated_at = ? WHERE id = ?').run(status, err.message, now(), task.id);
          log(db, jobId, permanent ? 'info' : 'warn', `${task.type} ${task.key} : ${err.message}`);
          if (status === 'failed' && task.type === 'crawl' && reason === 'network') {
            const src = sourceForHost(listSources(db), new URL(JSON.parse(task.payload).url).hostname);
            if (src) setSourceHealth(db, src.domain, `${now().slice(0, 10)} : site injoignable (${err.message})`);
          }
          if (e instanceof FetchRefused && e.reason === 'robots') discovered(db, jobId, JSON.parse(task.payload).url, null, task.type, 'Interdit par robots.txt : non téléchargé');
        }
      }
      db.prepare("UPDATE jobs SET status = 'done', finished_at = ? WHERE id = ?").run(now(), jobId);
      log(db, jobId, 'info', 'Recherche terminée', this.summary(jobId));
    } catch (e) {
      db.prepare("UPDATE jobs SET status = 'failed', error = ?, finished_at = ? WHERE id = ?").run((e as Error).message, now(), jobId);
      log(db, jobId, 'error', `Échec : ${(e as Error).message}`);
    }
  }

  summary(jobId: number) {
    const docs = this.db.prepare('SELECT COUNT(*) AS n FROM documents WHERE job_id = ?').get(jobId) as { n: number };
    // Documents retrouvés mais déjà présents (même adresse ou même contenu) : non retéléchargés / non dupliqués.
    const dups = this.db.prepare("SELECT COUNT(*) AS n FROM tasks WHERE job_id = ? AND type = 'fetch' AND (result LIKE '%\"kind\":\"duplicate\"%' OR result LIKE '%Déjà collecté%')").get(jobId) as { n: number };
    const links = this.db.prepare('SELECT COUNT(*) AS n FROM discovered_links WHERE job_id = ?').get(jobId) as { n: number };
    const tasks = this.db.prepare('SELECT type, status, COUNT(*) AS n FROM tasks WHERE job_id = ? GROUP BY type, status').all(jobId);
    return { newDocuments: docs.n, alreadyKnown: dups.n, discoveredLinks: links.n, tasks };
  }

  private budgetReached(jobId: number) {
    return (this.db.prepare('SELECT COUNT(*) AS n FROM documents WHERE job_id = ?').get(jobId) as { n: number }).n >= this.cfg.maxDocumentsPerJob;
  }

  /** Oriente un lien trouvé : téléchargement, exploration, ou simple référence (jamais téléchargé). */
  private route(jobId: number, criteria: JobCriteria, url: string, text: string, origin: string, ctx: { referrer: string | null; depth: number; maxDepth: number; sameDomainAs?: string }) {
    let kind;
    try {
      kind = linkKind(url);
    } catch {
      return;
    }
    const sources = listSources(this.db);
    const src = sourceForHost(sources, new URL(url).hostname);
    if (src && (src.access === 'reference_only' || src.access === 'disabled')) {
      if (relevance(text || url, criteria) > 0) discovered(this.db, jobId, url, text || null, origin, src.access === 'disabled' ? 'Source désactivée par l’administrateur' : `${src.label} : référencé seulement (conditions d’utilisation)`);
      return;
    }
    if (kind === 'google_drive') {
      if (relevance(text || url, criteria) > 0) discovered(this.db, jobId, url, text || null, origin, 'Lien Google Drive : téléchargement automatique non effectué, à vérifier manuellement');
      return;
    }
    if (kind === 'pdf') {
      const fileName = decodeURIComponent(new URL(url).pathname.split('/').pop() ?? '');
      if (relevance(`${text} ${fileName}`, criteria) === 0) return;
      addTask(this.db, jobId, 'fetch', url, { url, referrer: ctx.referrer, linkText: text || null } satisfies FetchPayload);
      return;
    }
    if (kind === 'page' && ctx.depth < ctx.maxDepth && ctx.sameDomainAs && new URL(url).hostname === ctx.sameDomainAs) {
      const pages = (this.db.prepare("SELECT COUNT(*) AS n FROM tasks WHERE job_id = ? AND type = 'crawl' AND key LIKE ?").get(jobId, `%${ctx.sameDomainAs}%`) as { n: number }).n;
      if (pages < MAX_PAGES_PER_DOMAIN && relevance(text || url, criteria) > 1) addTask(this.db, jobId, 'crawl', url, { url, depth: ctx.depth + 1, maxDepth: ctx.maxDepth, title: text } satisfies CrawlPayload);
    }
  }

  private async process(fetcher: Fetcher, jobId: number, criteria: JobCriteria, task: TaskRow): Promise<Record<string, unknown> & { skipped?: boolean }> {
    const db = this.db;
    const p = JSON.parse(task.payload);
    switch (task.type) {
      case 'search': {
        if (!this.provider) return { skipped: true, reason: 'Aucun moteur de recherche configuré' };
        const results = await this.provider.search(p.query);
        for (const r of results) this.route(jobId, criteria, r.url, r.title, `recherche web : ${p.query}`, { referrer: null, depth: 0, maxDepth: 1, sameDomainAs: undefined });
        // Pages HTML des résultats : explorées une fois pour y trouver des PDF (sites d'établissements, ressources publiques).
        for (const r of results) {
          if (linkKind(r.url) === 'page' && relevance(r.title, criteria) > 1) addTask(db, jobId, 'crawl', r.url, { url: r.url, depth: 0, maxDepth: 0, title: r.title } satisfies CrawlPayload);
        }
        return { results: results.length, provider: this.provider.name };
      }
      case 'site_search': {
        const src = listSources(db).find((s) => s.domain === p.domain) as Source;
        const api = new URL(`https://${src.domain}/wp-json/wp/v2/search`);
        api.searchParams.set('search', p.query);
        const page = p.page ?? 1;
        api.searchParams.set('per_page', String(SITE_SEARCH_PAGE_SIZE));
        if (page > 1) api.searchParams.set('page', String(page));
        const res = await fetcher.get(api.href, { accept: ['application/json'], maxBytes: 2 * 1024 * 1024 });
        const items = JSON.parse(res.body.toString('utf8')) as { url: string; title: string; type: string }[];
        let kept = 0;
        for (const it of items) {
          const title = it.title.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, '&');
          if (it.type !== 'post' || relevance(`${title} ${it.url}`, criteria) <= 1) continue;
          kept++;
          addTask(db, jobId, 'crawl', it.url, { url: it.url, depth: 0, maxDepth: 0, title } satisfies CrawlPayload);
        }
        // Pages suivantes : le site trie par date ; un lot ne parcourt que les premières pages.
        if (items.length === SITE_SEARCH_PAGE_SIZE && page < SITE_SEARCH_MAX_PAGES) addTask(db, jobId, 'site_search', `${p.domain}:${p.query}:p${page + 1}`, { domain: p.domain, query: p.query, page: page + 1 });
        return { results: items.length, kept, page };
      }
      case 'crawl': {
        const res = await fetcher.get(p.url, { accept: ['text/html', 'application/xhtml'], maxBytes: 5 * 1024 * 1024 });
        const html = res.body.toString('utf8');
        const host = new URL(res.finalUrl).hostname;
        const anomalies = detectAnomalies(html);
        if (anomalies.length) {
          const src = sourceForHost(listSources(db), host);
          if (src) setSourceHealth(db, src.domain, `${now().slice(0, 10)} : ${anomalies.join(' ')} (${res.finalUrl})`);
          log(db, jobId, 'warn', `Anomalie sur ${host} : ${anomalies.join(' ')}`, { url: res.finalUrl });
          return { anomalies, links: 0 };
        }
        const links = extractLinks(html, res.finalUrl);
        const title = p.title || pageTitle(html);
        let pdfs = 0;
        for (const l of links) {
          if (linkKind(l.url) === 'pdf') pdfs++;
          // Le titre de l'article complète un texte de lien générique (« Télécharger ») pour juger la pertinence.
          const text = /^(t[ée]l[ée]charger|download|cliquez|ici|pdf|voir)\b/i.test(l.text) || l.text.length < 4 ? `${title} ${l.text}`.trim() : l.text;
          this.route(jobId, criteria, l.url, text, res.finalUrl, { referrer: res.finalUrl, depth: p.depth, maxDepth: p.maxDepth, sameDomainAs: host });
        }
        return { links: links.length, pdfLinks: pdfs };
      }
      case 'fetch': {
        const known = db.prepare('SELECT document_id FROM document_urls WHERE url = ?').get(p.url) as { document_id: number } | undefined;
        if (known) {
          db.prepare('INSERT OR IGNORE INTO document_urls (document_id, url, job_id, found_at) VALUES (?, ?, ?, ?)').run(known.document_id, p.url, jobId, now());
          return { skipped: true, reason: 'Déjà collecté', documentId: known.document_id };
        }
        if (this.budgetReached(jobId)) return { skipped: true, reason: `Limite de ${this.cfg.maxDocumentsPerJob} documents atteinte` };
        const res = await fetcher.get(p.url, { accept: ['application/pdf'] });
        const out = await ingestPdf({ db, store: this.store, jobId, criteria, analyze: this.cfg.analyze }, res, { referrer: p.referrer, linkText: p.linkText });
        if (out.kind === 'duplicate') log(db, jobId, 'info', `Doublon exact du document #${out.documentId} : ${p.url}`);
        else log(db, jobId, 'info', `Document #${out.documentId} téléchargé (${Math.round(res.body.length / 1024)} Ko)`, { url: res.finalUrl, flags: out.flags.map((f) => f.code) });
        return { ...out, bytes: res.body.length };
      }
    }
  }
}

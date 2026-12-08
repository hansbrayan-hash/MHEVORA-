import { assertSafeUrl, UnsafeUrlError } from '../security/urlGuard.ts';
import { isAllowed, parseRobots, type RobotsRules } from './robots.ts';

export interface FetchOptions {
  userAgent: string;
  maxBytes: number;
  timeoutMs?: number;
  behindProxy: boolean;
  perHostDelayMs: number;
  /** Types MIME acceptés (préfixes). */
  accept: string[];
}

export interface FetchResult {
  url: string;
  finalUrl: string;
  status: number;
  contentType: string;
  lastModified: string | null;
  body: Buffer;
}

export class FetchRefused extends Error {
  readonly reason: 'robots' | 'unsafe' | 'too_large' | 'type' | 'http' | 'network' | 'rate_limited';
  constructor(message: string, reason: FetchRefused['reason']) {
    super(message);
    this.reason = reason;
  }
}

/**
 * Client HTTP de collecte : vérifie chaque URL (y compris après redirection), respecte robots.txt,
 * espace les requêtes par site, limite la taille et la durée des téléchargements.
 */
export class Fetcher {
  private robots = new Map<string, Promise<RobotsRules | null>>();
  private nextSlot = new Map<string, number>();
  /** Délai propre à chaque site, augmenté automatiquement si le site signale une surcharge (HTTP 429). */
  private hostDelay = new Map<string, number>();

  private readonly opts: FetchOptions;
  constructor(opts: FetchOptions) {
    this.opts = opts;
  }

  private async politeWait(host: string) {
    const nowMs = Date.now();
    const at = Math.max(nowMs, this.nextSlot.get(host) ?? 0);
    this.nextSlot.set(host, at + (this.hostDelay.get(host) ?? this.opts.perHostDelayMs));
    if (at > nowMs) await new Promise((r) => setTimeout(r, at - nowMs));
  }

  private async rulesFor(origin: string): Promise<RobotsRules | null> {
    if (!this.robots.has(origin)) {
      this.robots.set(
        origin,
        (async () => {
          try {
            const r = await this.raw(new URL('/robots.txt', origin).href, ['text/'], 512 * 1024, false);
            return r.status === 200 ? parseRobots(r.body.toString('utf8'), this.opts.userAgent) : null;
          } catch {
            return null; // robots.txt absent ou injoignable : pas de restriction déclarée
          }
        })(),
      );
    }
    return this.robots.get(origin)!;
  }

  async get(url: string, opts: { accept?: string[]; maxBytes?: number } = {}): Promise<FetchResult> {
    return this.raw(url, opts.accept ?? this.opts.accept, opts.maxBytes ?? this.opts.maxBytes, true);
  }

  private async raw(url: string, accept: string[], maxBytes: number, checkRobots: boolean): Promise<FetchResult> {
    let current = url;
    for (let hop = 0; hop < 5; hop++) {
      let target: URL;
      try {
        target = await assertSafeUrl(current, { behindProxy: this.opts.behindProxy });
      } catch (e) {
        throw new FetchRefused((e as Error).message, 'unsafe');
      }
      if (checkRobots) {
        const rules = await this.rulesFor(target.origin);
        if (rules && !isAllowed(rules, target.pathname + target.search)) throw new FetchRefused(`Interdit par robots.txt : ${target.pathname}`, 'robots');
      }
      await this.politeWait(target.host);
      let res: Response;
      try {
        res = await fetch(target, {
          redirect: 'manual',
          headers: { 'User-Agent': this.opts.userAgent, Accept: accept.join(', ') || '*/*' },
          signal: AbortSignal.timeout(this.opts.timeoutMs ?? 45_000),
        });
      } catch (e) {
        const err = e as Error & { cause?: { code?: string; message?: string } };
        const detail = err.name === 'TimeoutError' ? 'délai dépassé' : err.cause?.code || err.cause?.message || err.message;
        throw new FetchRefused(`Réseau : site injoignable (${detail})`, 'network');
      }
      if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
        current = new URL(res.headers.get('location')!, target).href;
        await res.body?.cancel();
        continue;
      }
      if (res.status === 429 || res.status === 503) {
        // Le site demande de ralentir : on respecte Retry-After et on espace davantage les requêtes vers ce site.
        const retryAfter = Number(res.headers.get('retry-after'));
        const waitMs = Number.isFinite(retryAfter) && retryAfter > 0 ? Math.min(retryAfter, 600) * 1000 : 60_000;
        this.hostDelay.set(target.host, Math.min(30_000, (this.hostDelay.get(target.host) ?? this.opts.perHostDelayMs) * 2 + 1000));
        this.nextSlot.set(target.host, Date.now() + waitMs);
        await res.body?.cancel();
        throw new FetchRefused(`HTTP ${res.status} : le site demande de ralentir (nouvel essai après ${Math.round(waitMs / 1000)} s)`, 'rate_limited');
      }
      if (res.status !== 200) {
        await res.body?.cancel();
        throw new FetchRefused(`HTTP ${res.status}`, 'http');
      }
      const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
      if (accept.length && !accept.some((a) => contentType.startsWith(a)) && !(accept.includes('application/pdf') && contentType.startsWith('application/octet-stream'))) {
        await res.body?.cancel();
        throw new FetchRefused(`Type de contenu non accepté : ${contentType || 'inconnu'}`, 'type');
      }
      const declared = Number(res.headers.get('content-length') ?? 0);
      if (declared > maxBytes) {
        await res.body?.cancel();
        throw new FetchRefused(`Fichier trop volumineux (${Math.round(declared / 1048576)} Mo)`, 'too_large');
      }
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of res.body as unknown as AsyncIterable<Uint8Array>) {
        size += chunk.byteLength;
        if (size > maxBytes) throw new FetchRefused('Fichier trop volumineux (limite atteinte pendant le téléchargement)', 'too_large');
        chunks.push(Buffer.from(chunk));
      }
      return { url, finalUrl: target.href, status: res.status, contentType, lastModified: res.headers.get('last-modified'), body: Buffer.concat(chunks) };
    }
    throw new FetchRefused('Trop de redirections', 'http');
  }
}

export { UnsafeUrlError };

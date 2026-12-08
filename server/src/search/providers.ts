import type { Config } from '../config.ts';

export interface SearchResult {
  url: string;
  title: string;
  snippet: string;
}

export interface SearchProvider {
  name: string;
  search(query: string): Promise<SearchResult[]>;
}

export class SearchUnavailable extends Error {}

/** Brave Search API (clé côté serveur uniquement : jamais dans l'application mobile). */
class BraveProvider implements SearchProvider {
  name = 'brave';
  private key: string;
  constructor(key: string) {
    this.key = key;
  }
  async search(query: string): Promise<SearchResult[]> {
    const u = new URL('https://api.search.brave.com/res/v1/web/search');
    u.searchParams.set('q', query);
    u.searchParams.set('count', '20');
    u.searchParams.set('country', 'ALL');
    u.searchParams.set('search_lang', 'fr');
    const res = await fetch(u, { headers: { Accept: 'application/json', 'X-Subscription-Token': this.key }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new SearchUnavailable(`Brave : HTTP ${res.status}`);
    const j = (await res.json()) as { web?: { results?: { url: string; title: string; description?: string }[] } };
    return (j.web?.results ?? []).map((r) => ({ url: r.url, title: r.title, snippet: (r.description ?? '').replace(/<[^>]+>/g, '') }));
  }
}

/** Google Programmable Search (Custom Search JSON API). */
class GoogleProvider implements SearchProvider {
  name = 'google';
  private key: string;
  private cx: string;
  constructor(key: string, cx: string) {
    this.key = key;
    this.cx = cx;
  }
  async search(query: string): Promise<SearchResult[]> {
    const u = new URL('https://www.googleapis.com/customsearch/v1');
    u.searchParams.set('key', this.key);
    u.searchParams.set('cx', this.cx);
    u.searchParams.set('q', query);
    u.searchParams.set('num', '10');
    const res = await fetch(u, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new SearchUnavailable(`Google CSE : HTTP ${res.status}`);
    const j = (await res.json()) as { items?: { link: string; title: string; snippet?: string }[] };
    return (j.items ?? []).map((r) => ({ url: r.link, title: r.title, snippet: r.snippet ?? '' }));
  }
}

/** null = aucun moteur configuré : la collecte se limite aux sources connues (sites officiels, connecteurs). */
export function createProvider(cfg: Config): SearchProvider | null {
  if (cfg.searchProvider === 'brave' && cfg.braveApiKey) return new BraveProvider(cfg.braveApiKey);
  if (cfg.searchProvider === 'google' && cfg.googleCseKey && cfg.googleCseCx) return new GoogleProvider(cfg.googleCseKey, cfg.googleCseCx);
  return null;
}

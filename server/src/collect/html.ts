/** Extraction de liens et détection d'anomalies dans une page HTML (sans dépendance). */
export interface PageLink {
  url: string;
  text: string;
}

const decodeEntities = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

export function extractLinks(html: string, base: string): PageLink[] {
  const out = new Map<string, PageLink>();
  const re = /<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const href = decodeEntities((m[1] ?? m[2] ?? m[3] ?? '').trim());
    if (!href || /^(javascript|mailto|tel|data):/i.test(href) || href.startsWith('#')) continue;
    let url: URL;
    try {
      url = new URL(href, base);
    } catch {
      continue;
    }
    if (!/^https?:$/.test(url.protocol)) continue;
    url.hash = '';
    const text = decodeEntities(m[4].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim().slice(0, 300);
    const prev = out.get(url.href);
    if (!prev || (!prev.text && text)) out.set(url.href, { url: url.href, text });
  }
  return [...out.values()];
}

export function pageTitle(html: string): string {
  const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  return m ? decodeEntities(m[1]).replace(/\s+/g, ' ').trim() : '';
}


export type LinkKind = 'pdf' | 'google_drive' | 'scribd' | 'page' | 'other';

export function linkKind(u: string): LinkKind {
  const url = new URL(u);
  const h = url.hostname.toLowerCase();
  if (/\.pdf$/i.test(url.pathname)) return 'pdf';
  if (h === 'drive.google.com' || h === 'docs.google.com') return 'google_drive';
  if (h === 'scribd.com' || h.endsWith('.scribd.com')) return 'scribd';
  if (/\.(docx?|pptx?|xlsx?|zip|rar|jpe?g|png|gif|mp4|mp3|css|js|xml|json)$/i.test(url.pathname)) return 'other';
  return 'page';
}

/**
 * Signes qu'un site est cassé ou compromis : code PHP servi en clair, erreur fatale PHP,
 * ou script de « cloaking » (contenu différent servi aux robots des moteurs de recherche).
 */
export function detectAnomalies(body: string): string[] {
  const a: string[] = [];
  const head = body.slice(0, 200000);
  if (/^\s*<\?php/.test(head) || /<\?php[\s\S]{0,400}\$_SERVER/.test(head)) a.push('Code source PHP servi en clair au lieu d’une page web.');
  if (/(Parse|Fatal) error(?:<\/b>)?\s*:[\s\S]{0,200}on line (?:<b>)?\d+/i.test(head)) a.push('Erreur PHP fatale affichée par le serveur (site en panne).');
  if (/HTTP_USER_AGENT[\s\S]{0,600}(googlebot|bingbot|yandex)/i.test(head)) a.push('Script de cloaking détecté (contenu différent pour les robots) : site probablement compromis.');
  return a;
}

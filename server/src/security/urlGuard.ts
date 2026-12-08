import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';

/**
 * Protection contre les URL dangereuses (SSRF) : on ne contacte que des serveurs publics, en HTTP(S),
 * sur les ports standards, sans identifiants dans l'URL.
 */
export class UnsafeUrlError extends Error {}

const BLOCKED_SUFFIXES = ['.local', '.localhost', '.internal', '.lan', '.home', '.corp', '.intranet', '.arpa'];

export function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split('.').map(Number);
    return (
      a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19)) || a >= 224
    );
  }
  const v6 = ip.toLowerCase();
  if (v6 === '::' || v6 === '::1') return true;
  if (v6.startsWith('::ffff:')) return isPrivateIp(v6.slice(7));
  return /^(fc|fd|fe8|fe9|fea|feb|ff)/.test(v6);
}

/** Vérification syntaxique (sans réseau). */
export function assertSafeUrlSyntax(raw: string): URL {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new UnsafeUrlError('URL invalide');
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new UnsafeUrlError(`Protocole interdit : ${url.protocol}`);
  if (url.username || url.password) throw new UnsafeUrlError('Identifiants interdits dans l’URL');
  if (url.port && url.port !== '80' && url.port !== '443') throw new UnsafeUrlError(`Port interdit : ${url.port}`);
  const host = url.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (!host || host === 'localhost' || !host.includes('.') && isIP(host) === 0) throw new UnsafeUrlError('Hôte interdit');
  if (BLOCKED_SUFFIXES.some((s) => host.endsWith(s))) throw new UnsafeUrlError('Domaine interne interdit');
  if (isIP(host) && isPrivateIp(host)) throw new UnsafeUrlError('Adresse IP privée interdite');
  if (isIP(host)) throw new UnsafeUrlError('Adresse IP directe interdite : utiliser un nom de domaine');
  return url;
}

/**
 * Vérification complète : syntaxe + résolution DNS (toutes les adresses doivent être publiques).
 * Derrière un proxy sortant (qui résout lui-même les noms), une absence de résolution locale est tolérée.
 */
export async function assertSafeUrl(raw: string, opts: { behindProxy: boolean }): Promise<URL> {
  const url = assertSafeUrlSyntax(raw);
  try {
    const addrs = await lookup(url.hostname, { all: true });
    for (const a of addrs) if (isPrivateIp(a.address)) throw new UnsafeUrlError(`Le domaine pointe vers une adresse privée (${a.address})`);
  } catch (e) {
    if (e instanceof UnsafeUrlError) throw e;
    if (!opts.behindProxy) throw new UnsafeUrlError(`Domaine introuvable : ${url.hostname}`);
  }
  return url;
}

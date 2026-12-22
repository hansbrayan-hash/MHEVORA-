import { BlockList, isIP } from 'node:net';
import type { IncomingMessage } from 'node:http';

/**
 * ADRESSE RÉELLE DU CLIENT, DERRIÈRE UN PROXY DE CONFIANCE SEULEMENT.
 *
 * - Liste vide (par défaut) : aucun en-tête n'est lu ; l'adresse est celle de la connexion TCP.
 * - La connexion ne vient PAS d'un proxy de la liste : `X-Forwarded-For` est ignoré (un client peut l'inventer).
 * - La connexion vient d'un proxy de la liste : l'en-tête est lu DE DROITE À GAUCHE. Chaque proxy ajoute à la fin
 *   l'adresse qu'il voit ; on saute les adresses de confiance et on retient la première qui ne l'est pas.
 *   Ce qu'un client a écrit lui-même au début de l'en-tête n'est donc jamais retenu.
 * - Une entrée mal formée arrête la lecture : on garde la dernière adresse sûre.
 *
 * Réglage : TRUSTED_PROXIES="10.0.0.0/8, fd00::/8, 192.0.2.10" (adresses ou plages CIDR, IPv4 ou IPv6).
 */
export type TrustedProxies = BlockList | null;

/** IPv4 écrite à la manière IPv6 (« ::ffff:1.2.3.4ʼ) → « 1.2.3.4 ». */
export function normalizeIp(raw: string | undefined | null): string {
  const s = String(raw ?? '').trim();
  const m = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/i.exec(s);
  return m ? m[1] : s;
}

/** Construit la liste des proxys de confiance. Une entrée invalide est une erreur de configuration (arrêt au démarrage). */
export function parseTrustedProxies(entries: string[]): TrustedProxies {
  const list = entries.map((e) => e.trim()).filter(Boolean);
  if (!list.length) return null;
  const bl = new BlockList();
  for (const entry of list) {
    const [addr, bitsRaw, extra] = entry.split('/');
    const ip = normalizeIp(addr);
    const family = isIP(ip);
    if (!family || extra !== undefined) throw new Error(`TRUSTED_PROXIES : entrée invalide « ${entry} »`);
    const type = family === 4 ? 'ipv4' : 'ipv6';
    if (bitsRaw === undefined) {
      bl.addAddress(ip, type);
      continue;
    }
    const bits = Number(bitsRaw);
    if (!/^\d{1,3}$/.test(bitsRaw) || bits > (family === 4 ? 32 : 128)) throw new Error(`TRUSTED_PROXIES : plage invalide « ${entry} »`);
    bl.addSubnet(ip, bits, type);
  }
  return bl;
}

function isTrusted(trusted: BlockList, ip: string) {
  const family = isIP(ip);
  return family !== 0 && trusted.check(ip, family === 4 ? 'ipv4' : 'ipv6');
}

/** Adresse à utiliser pour les limites de tentatives et le journal. */
export function clientIp(req: IncomingMessage, trusted: TrustedProxies): string {
  const peer = normalizeIp(req.socket.remoteAddress) || '?';
  if (!trusted || !isTrusted(trusted, peer)) return peer;
  const header = req.headers['x-forwarded-for'];
  const raw = Array.isArray(header) ? header.join(',') : (header ?? '');
  const hops = raw.split(',').map((h) => normalizeIp(h)).filter((h) => h.length > 0);
  let candidate = peer;
  for (let i = hops.length - 1; i >= 0; i--) {
    const ip = hops[i];
    if (!isIP(ip)) return candidate; // entrée mal formée : on garde la dernière adresse sûre
    candidate = ip;
    if (!isTrusted(trusted, ip)) return ip;
  }
  return candidate;
}

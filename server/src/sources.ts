import { now, type DB } from './db.ts';

export type Authority = 'official' | 'institution' | 'third_party' | 'reference_only';
export type Access = 'crawl' | 'wordpress' | 'reference_only' | 'disabled';

export interface Source {
  domain: string;
  label: string;
  authority: Authority;
  verified: boolean;
  access: Access;
  seed_urls: string[];
  notes: string | null;
  health: string | null;
}

/**
 * Sources connues au démarrage. « verified » = identité du domaine confirmée.
 * Un document n'est jamais présenté comme officiel si son domaine n'est pas official + verified.
 */
export const DEFAULT_SOURCES: Omit<Source, 'health'>[] = [
  {
    domain: 'minesec.gov.cm',
    label: 'Ministère des Enseignements Secondaires (MINESEC)',
    authority: 'official',
    verified: true,
    access: 'crawl',
    seed_urls: ['https://www.minesec.gov.cm/', 'https://www.minesec.gov.cm/web/index.php/fr/'],
    notes: 'Domaine gouvernemental (.gov.cm).',
  },
  {
    domain: 'obc.cm',
    label: 'Office du Baccalauréat du Cameroun (OBC)',
    authority: 'official',
    verified: false,
    access: 'crawl',
    seed_urls: ['https://www.obc.cm/'],
    notes: 'Domaine indiqué par des annuaires publics ; à confirmer par l’administrateur avant de le marquer vérifié.',
  },
  {
    domain: 'sujetexa.com',
    label: 'Sujetexa (site tiers d’épreuves et corrigés)',
    authority: 'third_party',
    verified: true,
    access: 'wordpress',
    seed_urls: ['https://sujetexa.com/'],
    notes: 'Site privé regroupant des épreuves ; documents de provenance variable, droits à vérifier.',
  },
  {
    domain: 'sujetcam.com',
    label: 'Sujetcam (site tiers d’épreuves)',
    authority: 'third_party',
    verified: true,
    access: 'reference_only',
    seed_urls: [],
    notes: 'Accessible. Conditions d’utilisation et droits à examiner avant toute collecte : référencement seulement pour l’instant.',
  },
  {
    domain: 'sujetplus.com',
    label: 'Sujetplus',
    authority: 'third_party',
    verified: false,
    access: 'disabled',
    seed_urls: [],
    notes: 'Injoignable le 09/12/2026 (connexion impossible).',
  },
  {
    domain: 'camer.school',
    label: 'Camer.school',
    authority: 'third_party',
    verified: false,
    access: 'disabled',
    seed_urls: [],
    notes: 'Injoignable le 09/12/2026 (connexion impossible).',
  },
  {
    domain: 'cameroondesks.com',
    label: 'Cameroon Desks (média)',
    authority: 'reference_only',
    verified: true,
    access: 'reference_only',
    seed_urls: [],
    notes: 'Relaie des documents officiels (listes de manuels) : copies non vérifiées, à confirmer.',
  },
  {
    domain: 'lebledparle.com',
    label: 'Lebledparle (presse)',
    authority: 'reference_only',
    verified: true,
    access: 'reference_only',
    seed_urls: [],
    notes: 'Presse en ligne : sert à confirmer l’existence de textes officiels, jamais comme document officiel.',
  },
  {
    domain: 'scribd.com',
    label: 'Scribd',
    authority: 'reference_only',
    verified: true,
    access: 'reference_only',
    seed_urls: [],
    notes: 'Conditions d’utilisation : pas de téléchargement automatisé. Les documents sont seulement référencés (titre + lien).',
  },
];

type Row = Omit<Source, 'verified' | 'seed_urls'> & { verified: number; seed_urls: string };
const fromRow = (r: Row): Source => ({ ...r, verified: !!r.verified, seed_urls: JSON.parse(r.seed_urls) });

export function seedSources(db: DB) {
  const ins = db.prepare('INSERT OR IGNORE INTO sources (domain, label, authority, verified, access, seed_urls, notes, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  for (const s of DEFAULT_SOURCES) ins.run(s.domain, s.label, s.authority, s.verified ? 1 : 0, s.access, JSON.stringify(s.seed_urls), s.notes, now());
}

export function listSources(db: DB): Source[] {
  return (db.prepare('SELECT * FROM sources ORDER BY authority, domain').all() as unknown as Row[]).map(fromRow);
}

export function upsertSource(db: DB, s: Omit<Source, 'health'>) {
  db.prepare(
    `INSERT INTO sources (domain, label, authority, verified, access, seed_urls, notes, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(domain) DO UPDATE SET label=excluded.label, authority=excluded.authority, verified=excluded.verified, access=excluded.access, seed_urls=excluded.seed_urls, notes=excluded.notes, updated_at=excluded.updated_at`,
  ).run(s.domain, s.label, s.authority, s.verified ? 1 : 0, s.access, JSON.stringify(s.seed_urls), s.notes, now());
}

/** Ajoute un constat d'état (les constats du jour s'accumulent, les anciens sont remplacés). */
export function setSourceHealth(db: DB, domain: string, health: string) {
  const cur = (db.prepare('SELECT health FROM sources WHERE domain = ?').get(domain) as { health: string | null } | undefined)?.health ?? '';
  const today = health.slice(0, 10);
  const kept = cur.split('\n').filter((l) => l.startsWith(today) && l !== health);
  db.prepare('UPDATE sources SET health = ?, updated_at = ? WHERE domain = ?').run([...kept, health].join('\n'), now(), domain);
}

/** Trouve la source d'un nom d'hôte (sous-domaines inclus : www.minesec.gov.cm → minesec.gov.cm). */
export function sourceForHost(sources: Source[], host: string): Source | undefined {
  const h = host.toLowerCase().replace(/\.$/, '');
  return sources.filter((s) => h === s.domain || h.endsWith('.' + s.domain)).sort((a, b) => b.domain.length - a.domain.length)[0];
}

/** Autorité effective d'un document selon son domaine d'origine. */
export function authorityForHost(sources: Source[], host: string): { authority: Authority | 'unknown'; verifiedOfficial: boolean } {
  const s = sourceForHost(sources, host);
  if (!s) return { authority: 'unknown', verifiedOfficial: false };
  return { authority: s.authority, verifiedOfficial: s.authority === 'official' && s.verified };
}

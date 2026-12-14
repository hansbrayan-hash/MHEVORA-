import { resolveApiUrl } from '@/config/appEnv';
import type { ClassLevel, Series, SubjectId } from '@/types/education';

/**
 * Bibliothèque MHÉVORA : documents collectés PUIS validés et publiés par un administrateur
 * (serveur `server/`). L'application ne voit jamais les documents en attente, ni aucune clé d'API.
 * Adresse du serveur : variable EXPO_PUBLIC_API_URL (ex. http://192.168.1.20:8787).
 */
/** Toujours vide dans la version de démonstration (voir config/appEnv) : aucune requête vers un serveur. */
export const API_URL = resolveApiUrl(process.env.EXPO_PUBLIC_API_URL);

export interface LibraryDocument {
  id: number;
  title: string;
  pages: number | null;
  official: boolean;
  metadata: {
    classLevel: string | null;
    series: string[];
    subject: string | null;
    docType: string | null;
    schoolYear: string | null;
    sequence: number | null;
    hasCorrection: boolean;
    chapters: string[];
  };
  source: { url: string; domain: string; authority: string; collected_at: string };
}

export interface LibraryFilter {
  classLevel?: ClassLevel;
  series?: Series;
  subject?: SubjectId;
  chapter?: string;
}

const CLASS_CODE: Record<ClassLevel, string> = { Seconde: '2nde', Première: '1ere', Terminale: 'Tle' };
/** Matières de l'application → matières du serveur (la PCT couvre physique et chimie). */
const SUBJECT_CODES: Record<SubjectId, string[]> = {
  maths: ['mathematiques'], pct: ['physique', 'chimie'], physique: ['physique'], chimie: ['chimie'], ecm: ['ecm'], svt: ['svt'], informatique: ['informatique'], 'langue-francaise': ['langue-francaise'], litterature: ['litterature'],
  anglais: ['anglais'], philosophie: ['philosophie'], 'histoire-geo': ['histoire', 'geographie'],
};

export const DOC_TYPE_LABEL: Record<string, string> = {
  programme_officiel: 'Programme', progression: 'Progression', cours: 'Cours', fiche_td: 'TD', epreuve_sequence: 'Séquence',
  composition_trimestrielle: 'Composition', examen_blanc: 'Examen blanc', epreuve_zero: 'Épreuve zéro', epreuve_officielle: 'Examen officiel', autre: 'Recueil',
};

export function libraryQuery(f: LibraryFilter): string[] {
  const subjects = f.subject ? SUBJECT_CODES[f.subject] : [undefined];
  return subjects.map((s) => {
    const p = new URLSearchParams();
    if (f.classLevel) p.set('classLevel', CLASS_CODE[f.classLevel]);
    if (f.series) p.set('series', f.series === 'TI' ? 'TI' : f.series);
    if (s) p.set('subject', s);
    if (f.chapter) p.set('chapter', f.chapter);
    const q = p.toString();
    return `/api/library${q ? `?${q}` : ''}`;
  });
}

export const isLibraryConfigured = () => API_URL.length > 0;
export const documentFileUrl = (id: number) => `${API_URL}/api/library/${id}/file`;

export async function fetchLibrary(f: LibraryFilter, signal?: AbortSignal): Promise<LibraryDocument[]> {
  if (!isLibraryConfigured()) return [];
  const lists = await Promise.all(
    libraryQuery(f).map(async (path) => {
      const res = await fetch(`${API_URL}${path}`, { signal });
      if (!res.ok) throw new Error(`Bibliothèque indisponible (HTTP ${res.status})`);
      return (await res.json()) as LibraryDocument[];
    }),
  );
  const seen = new Set<number>();
  return lists.flat().filter((d) => !seen.has(d.id) && seen.add(d.id));
}

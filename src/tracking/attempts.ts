import type { Activity } from './types';

/**
 * Tentatives d'une même activité.
 *
 * Ouvrir plusieurs fois le même questionnaire (ou la même série de flashcards, la même simulation…)
 * crée une entrée par tentative dans le journal : chaque tentative est du vrai travail, elle reste
 * comptée dans le temps et dans les preuves. Mais dans les listes « À reprendre » et « Historique »,
 * ces tentatives ne doivent pas apparaître comme des activités indépendantes : on les regroupe ici,
 * sans rien modifier dans le journal.
 */

/** Clé d'une activité : même type + même contenu (refId). Sans refId (question libre, document), chaque entrée est unique. */
export function attemptKey(a: Activity): string {
  return a.refId ? `${a.kind}:${a.refId}` : `id:${a.id}`;
}

export interface AttemptGroup {
  /** La tentative la plus récente : c'est elle qu'on affiche et qu'on ouvre. */
  latest: Activity;
  /** Nombre de tentatives regroupées (1 = une seule). */
  attempts: number;
}

const recency = (a: Activity) => a.updatedAt;

/** Regroupe les tentatives par activité, la plus récente en tête de chaque groupe ; groupes triés du plus récent au plus ancien. */
export function groupAttempts(list: Activity[], keyOf: (a: Activity) => string = attemptKey): AttemptGroup[] {
  const groups = new Map<string, AttemptGroup>();
  for (const a of [...list].sort((x, y) => recency(y) - recency(x))) {
    const k = keyOf(a);
    const g = groups.get(k);
    if (g) g.attempts += 1;
    else groups.set(k, { latest: a, attempts: 1 });
  }
  return [...groups.values()];
}

/** Texte court pour une activité à plusieurs tentatives (rien pour une seule). */
export function attemptsText(attempts: number): string | null {
  return attempts > 1 ? `${attempts} tentatives` : null;
}

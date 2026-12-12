import { minutesOf } from './stats'; // utilisé à l'appel seulement (import circulaire sans effet)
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
  /** Temps de travail EXACT cumulé de toutes les tentatives (minutes). */
  minutes: number;
}

const recency = (a: Activity) => a.updatedAt;

/** Regroupe les tentatives par activité, la plus récente en tête de chaque groupe ; groupes triés du plus récent au plus ancien. */
export function groupAttempts(list: Activity[], keyOf: (a: Activity) => string = attemptKey): AttemptGroup[] {
  const groups = new Map<string, AttemptGroup>();
  for (const a of [...list].sort((x, y) => recency(y) - recency(x))) {
    const k = keyOf(a);
    const g = groups.get(k);
    if (g) {
      g.attempts += 1;
      g.minutes += minutesOf(a);
    } else groups.set(k, { latest: a, attempts: 1, minutes: minutesOf(a) });
  }
  return [...groups.values()];
}

/**
 * Nombre d'activités différentes et de tentatives, ex. « 2 activités différentes · 4 tentatives ».
 * Quand il n'y a qu'une tentative par activité : « 2 activités ». `compact` retire « différentes » (petits espaces).
 */
export function activityCountText(distinct: number, attempts: number, compact = false): string {
  const s = distinct > 1 ? 's' : '';
  if (attempts <= distinct) return `${distinct} activité${s}`;
  return `${distinct} activité${s}${compact ? '' : ` différente${s}`} · ${attempts} tentatives`;
}

/** Texte court pour une activité à plusieurs tentatives (rien pour une seule). */
export function attemptsText(attempts: number): string | null {
  return attempts > 1 ? `${attempts} tentatives` : null;
}

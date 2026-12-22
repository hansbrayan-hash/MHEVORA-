import type { Seance } from './types';

/**
 * Ce que la séance fait apprendre, montré sur sa page d'ouverture : ses objectifs (« Savoir … ») s'ils sont écrits,
 * sinon les titres des explications du déroulé, sans numéro ni « À retenir ».
 */
export function objectifsDeLaSeance(seance: Seance): string[] {
  if (seance.objectifs?.length) return seance.objectifs;
  return seance.deroule
    .filter((d) => d.kind === 'explication')
    .map((d) => seance.explications.find((e) => e.id === d.id)?.titre ?? '')
    .map((t) => t.replace(/^\d+\.\s*/, '').trim())
    .filter((t) => t && !/^à retenir$/i.test(t));
}

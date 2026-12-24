import { SEANCES_INFORMATIQUE } from '@/content/seances/informatique';
import { erreurDeSeance } from './erreurDeSeance';
import { TEXTES_ERREURS_INFORMATIQUE } from './erreursTextesInformatique';
import type { Erreur } from './erreurs';

/**
 * Erreurs fréquentes déclarées par les séances d'informatique (même principe que la physique et la chimie).
 */
export const ERREURS_SEANCES_INFORMATIQUE: Erreur[] = Object.entries(TEXTES_ERREURS_INFORMATIQUE).flatMap(([seanceId, parHypothese]) => {
  const S = SEANCES_INFORMATIQUE.find((x) => x.id === seanceId);
  if (!S) throw new Error(`erreurs d'informatique : séance ${seanceId} introuvable`);
  return Object.entries(parHypothese).map(([h, t]) => erreurDeSeance(S, h, t));
});

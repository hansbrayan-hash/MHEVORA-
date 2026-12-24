import { SEANCES_SVT } from '@/content/seances/svt';
import { erreurDeSeance } from './erreurDeSeance';
import { TEXTES_ERREURS_SVT } from './erreursTextesSvt';
import type { Erreur } from './erreurs';

/**
 * Erreurs fréquentes déclarées par les séances de SVTEEHB (même principe que la physique, la chimie et l'informatique).
 */
export const ERREURS_SEANCES_SVT: Erreur[] = Object.entries(TEXTES_ERREURS_SVT).flatMap(([seanceId, parHypothese]) => {
  const S = SEANCES_SVT.find((x) => x.id === seanceId);
  if (!S) throw new Error(`erreurs de SVTEEHB : séance ${seanceId} introuvable`);
  return Object.entries(parHypothese).map(([h, t]) => erreurDeSeance(S, h, t));
});

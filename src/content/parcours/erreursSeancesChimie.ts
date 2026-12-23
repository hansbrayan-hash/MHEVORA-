import { SEANCES_CHIMIE } from '@/content/seances/chimie';
import { erreurDeSeance } from './erreurDeSeance';
import { TEXTES_ERREURS_CHIMIE } from './erreursTextesChimie';
import type { Erreur } from './erreurs';

/**
 * Erreurs fréquentes déclarées par les séances de chimie (même principe que la physique) : détection, preuve de
 * correction et source sont lues dans la séance ; les textes d'analyse sont rédigés par MHÉVORA, à relire.
 */
export const ERREURS_SEANCES_CHIMIE: Erreur[] = Object.entries(TEXTES_ERREURS_CHIMIE).flatMap(([seanceId, parHypothese]) => {
  const S = SEANCES_CHIMIE.find((x) => x.id === seanceId);
  if (!S) throw new Error(`erreurs de chimie : séance ${seanceId} introuvable`);
  return Object.entries(parHypothese).map(([h, t]) => erreurDeSeance(S, h, t));
});

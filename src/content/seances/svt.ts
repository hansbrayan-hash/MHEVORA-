import type { Seance } from '@/tutor/types';
import { SEANCE_SVT_OSMOSE } from './svt-osmose';
import { SEANCE_SVT_PLASMOLYSE } from './svt-plasmolyse';

/**
 * Séances de SVTEEHB : une par sous-chapitre du référentiel validé (26).
 * Contenu provisoire rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 */
export const SEANCES_SVT: Seance[] = [SEANCE_SVT_OSMOSE, SEANCE_SVT_PLASMOLYSE];

import type { Seance } from '@/tutor/types';
import { SEANCE_SVT_OSMOSE } from './svt-osmose';
import { SEANCE_SVT_PLASMOLYSE } from './svt-plasmolyse';
import { SEANCE_SVT_TURGESCENCE } from './svt-turgescence';
import { SEANCE_SVT_TRANSPORT } from './svt-transport';
import { SEANCE_SVT_RESPIRATION } from './svt-respiration';

/**
 * Séances de SVTEEHB : une par sous-chapitre du référentiel validé (26).
 * Contenu provisoire rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 */
export const SEANCES_SVT: Seance[] = [SEANCE_SVT_OSMOSE, SEANCE_SVT_PLASMOLYSE, SEANCE_SVT_TURGESCENCE, SEANCE_SVT_TRANSPORT, SEANCE_SVT_RESPIRATION];

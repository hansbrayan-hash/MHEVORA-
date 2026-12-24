import type { Seance } from '@/tutor/types';
import { SEANCE_INFO_ARCHI_COMPOSANTS } from './info-archi-composants';
import { SEANCE_INFO_ARCHI_LOGICIELS } from './info-archi-logiciels';
import { SEANCE_INFO_ARCHI_SECURITE } from './info-archi-securite';

/**
 * Séances d'informatique (Terminale C), même moteur que les mathématiques, la physique et la chimie.
 * Une séance par sous-chapitre validé (25). CONTENU PROVISOIRE rédigé par MHÉVORA, à relire par un enseignant.
 */
export const SEANCES_INFORMATIQUE: Seance[] = [SEANCE_INFO_ARCHI_COMPOSANTS, SEANCE_INFO_ARCHI_LOGICIELS, SEANCE_INFO_ARCHI_SECURITE];

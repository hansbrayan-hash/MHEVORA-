import type { Seance } from '@/tutor/types';
import { SEANCE_PHYSIQUE_MESURES_UNITES_SI } from './physique-mesures-unites-si';

/**
 * Séances de physique (Terminale C), autorisées par le propriétaire le 23 décembre 2026 (priorité : physique, puis
 * chimie). Même moteur, même validation que les mathématiques ; une séance par sous-chapitre du référentiel validé.
 * Contenus rédigés par MHÉVORA, à relire par un enseignant (review: 'pending').
 */
export const SEANCES_PHYSIQUE: Seance[] = [SEANCE_PHYSIQUE_MESURES_UNITES_SI];

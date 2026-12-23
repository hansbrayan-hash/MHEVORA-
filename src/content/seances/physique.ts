import type { Seance } from '@/tutor/types';
import { SEANCE_PHYSIQUE_MESURES_UNITES_SI } from './physique-mesures-unites-si';
import { SEANCE_PHYSIQUE_MESURES_ERREURS } from './physique-mesures-erreurs';
import { SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB } from './physique-mesures-incertitudes-ab';
import { SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES } from './physique-mesures-incertitudes-elargies';
import { SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS } from './physique-mesures-chiffres-significatifs';
import { SEANCE_PHYSIQUE_CHAMPS_GRAVITATION } from './physique-champs-gravitation';
import { SEANCE_PHYSIQUE_CHAMPS_ELECTROSTATIQUE } from './physique-champs-electrostatique';
import { SEANCE_PHYSIQUE_CHAMPS_MAGNETIQUE } from './physique-champs-magnetique';
import { SEANCE_PHYSIQUE_NEWTON_REFERENTIELS } from './physique-newton-referentiels';
import { SEANCE_PHYSIQUE_NEWTON_REPERES } from './physique-newton-reperes';
import { SEANCE_PHYSIQUE_NEWTON_TROIS_LOIS } from './physique-newton-trois-lois';
import { SEANCE_PHYSIQUE_NEWTON_CENTRE_INERTIE } from './physique-newton-centre-inertie';
import { SEANCE_PHYSIQUE_NEWTON_ENERGIE_CINETIQUE } from './physique-newton-energie-cinetique';

/**
 * Séances de physique (Terminale C), autorisées par le propriétaire le 23 décembre 2026 (priorité : physique, puis
 * chimie). Même moteur, même validation que les mathématiques ; une séance par sous-chapitre du référentiel validé.
 * Contenus rédigés par MHÉVORA, à relire par un enseignant (review: 'pending').
 */
export const SEANCES_PHYSIQUE: Seance[] = [SEANCE_PHYSIQUE_MESURES_UNITES_SI, SEANCE_PHYSIQUE_MESURES_ERREURS, SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB, SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES, SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS, SEANCE_PHYSIQUE_CHAMPS_GRAVITATION, SEANCE_PHYSIQUE_CHAMPS_ELECTROSTATIQUE, SEANCE_PHYSIQUE_CHAMPS_MAGNETIQUE, SEANCE_PHYSIQUE_NEWTON_REFERENTIELS, SEANCE_PHYSIQUE_NEWTON_REPERES, SEANCE_PHYSIQUE_NEWTON_TROIS_LOIS, SEANCE_PHYSIQUE_NEWTON_CENTRE_INERTIE, SEANCE_PHYSIQUE_NEWTON_ENERGIE_CINETIQUE];

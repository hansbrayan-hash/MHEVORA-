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
import { SEANCE_PHYSIQUE_CINEMATIQUE_CHUTE } from './physique-cinematique-chute-projectile';
import { SEANCE_PHYSIQUE_CINEMATIQUE_PARTICULES } from './physique-cinematique-particules';
import { SEANCE_PHYSIQUE_CINEMATIQUE_SATELLITES } from './physique-cinematique-satellites';
import { SEANCE_PHYSIQUE_OSCILLATEURS_ELASTIQUE } from './physique-oscillateurs-elastique';
import { SEANCE_PHYSIQUE_OSCILLATEURS_PENDULE_SIMPLE } from './physique-oscillateurs-pendule-simple';
import { SEANCE_PHYSIQUE_OSCILLATEURS_ENERGIE } from './physique-oscillateurs-energie';
import { SEANCE_PHYSIQUE_OSCILLATEURS_RESONANCE } from './physique-oscillateurs-resonance';
import { SEANCE_PHYSIQUE_RCRL_RC } from './physique-rcrl-rc';
import { SEANCE_PHYSIQUE_RCRL_RL } from './physique-rcrl-rl';
import { SEANCE_PHYSIQUE_OSCILLATIONS_LC } from './physique-oscillations-lc';
import { SEANCE_PHYSIQUE_OSCILLATIONS_RLC } from './physique-oscillations-rlc';
import { SEANCE_PHYSIQUE_OSCILLATIONS_SINUSOIDAL } from './physique-oscillations-sinusoidal';
import { SEANCE_PHYSIQUE_ELECTRONIQUE_CAPTEURS } from './physique-electronique-capteurs';
import { SEANCE_PHYSIQUE_ELECTRONIQUE_TRANSISTOR } from './physique-electronique-transistor';
import { SEANCE_PHYSIQUE_ELECTRONIQUE_AO } from './physique-electronique-ao';
import { SEANCE_PHYSIQUE_ELECTRONIQUE_CHAINE } from './physique-electronique-chaine';
import { SEANCE_PHYSIQUE_ONDES_PROGRESSIVES } from './physique-ondes-progressives';
import { SEANCE_PHYSIQUE_ONDES_DIFFRACTION } from './physique-ondes-diffraction';
import { SEANCE_PHYSIQUE_ONDES_INTERFERENCES } from './physique-ondes-interferences';
import { SEANCE_PHYSIQUE_ONDES_STATIONNAIRES } from './physique-ondes-stationnaires';
import { SEANCE_PHYSIQUE_ONDES_DOPPLER } from './physique-ondes-doppler';
import { SEANCE_PHYSIQUE_LUMIERE_YOUNG } from './physique-lumiere-young';
import { SEANCE_PHYSIQUE_LUMIERE_PHOTOELECTRIQUE } from './physique-lumiere-photoelectrique';
import { SEANCE_PHYSIQUE_LUMIERE_NIVEAUX } from './physique-lumiere-niveaux';
import { SEANCE_PHYSIQUE_NUCLEAIRE_STABILITE } from './physique-nucleaire-stabilite';
import { SEANCE_PHYSIQUE_NUCLEAIRE_RADIOACTIVITES } from './physique-nucleaire-radioactivites';
import { SEANCE_PHYSIQUE_NUCLEAIRE_DECROISSANCE } from './physique-nucleaire-decroissance';
import { SEANCE_PHYSIQUE_NUCLEAIRE_ENERGIE_LIAISON } from './physique-nucleaire-energie-liaison';
import { SEANCE_PHYSIQUE_NUCLEAIRE_FISSION_FUSION } from './physique-nucleaire-fission-fusion';
import { SEANCE_PHYSIQUE_NUCLEAIRE_RADIOPROTECTION } from './physique-nucleaire-radioprotection';

/**
 * Séances de physique (Terminale C), autorisées par le propriétaire le 23 décembre 2026 (priorité : physique, puis
 * chimie). Même moteur, même validation que les mathématiques ; une séance par sous-chapitre du référentiel validé.
 * Contenus rédigés par MHÉVORA, à relire par un enseignant (review: 'pending').
 */
export const SEANCES_PHYSIQUE: Seance[] = [SEANCE_PHYSIQUE_MESURES_UNITES_SI, SEANCE_PHYSIQUE_MESURES_ERREURS, SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB, SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES, SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS, SEANCE_PHYSIQUE_CHAMPS_GRAVITATION, SEANCE_PHYSIQUE_CHAMPS_ELECTROSTATIQUE, SEANCE_PHYSIQUE_CHAMPS_MAGNETIQUE, SEANCE_PHYSIQUE_NEWTON_REFERENTIELS, SEANCE_PHYSIQUE_NEWTON_REPERES, SEANCE_PHYSIQUE_NEWTON_TROIS_LOIS, SEANCE_PHYSIQUE_NEWTON_CENTRE_INERTIE, SEANCE_PHYSIQUE_NEWTON_ENERGIE_CINETIQUE, SEANCE_PHYSIQUE_CINEMATIQUE_CHUTE, SEANCE_PHYSIQUE_CINEMATIQUE_PARTICULES, SEANCE_PHYSIQUE_CINEMATIQUE_SATELLITES, SEANCE_PHYSIQUE_OSCILLATEURS_ELASTIQUE, SEANCE_PHYSIQUE_OSCILLATEURS_PENDULE_SIMPLE, SEANCE_PHYSIQUE_OSCILLATEURS_ENERGIE, SEANCE_PHYSIQUE_OSCILLATEURS_RESONANCE, SEANCE_PHYSIQUE_RCRL_RC, SEANCE_PHYSIQUE_RCRL_RL, SEANCE_PHYSIQUE_OSCILLATIONS_LC, SEANCE_PHYSIQUE_OSCILLATIONS_RLC, SEANCE_PHYSIQUE_OSCILLATIONS_SINUSOIDAL, SEANCE_PHYSIQUE_ELECTRONIQUE_CAPTEURS, SEANCE_PHYSIQUE_ELECTRONIQUE_TRANSISTOR, SEANCE_PHYSIQUE_ELECTRONIQUE_AO, SEANCE_PHYSIQUE_ELECTRONIQUE_CHAINE, SEANCE_PHYSIQUE_ONDES_PROGRESSIVES, SEANCE_PHYSIQUE_ONDES_DIFFRACTION, SEANCE_PHYSIQUE_ONDES_INTERFERENCES, SEANCE_PHYSIQUE_ONDES_STATIONNAIRES, SEANCE_PHYSIQUE_ONDES_DOPPLER, SEANCE_PHYSIQUE_LUMIERE_YOUNG, SEANCE_PHYSIQUE_LUMIERE_PHOTOELECTRIQUE, SEANCE_PHYSIQUE_LUMIERE_NIVEAUX, SEANCE_PHYSIQUE_NUCLEAIRE_STABILITE, SEANCE_PHYSIQUE_NUCLEAIRE_RADIOACTIVITES, SEANCE_PHYSIQUE_NUCLEAIRE_DECROISSANCE, SEANCE_PHYSIQUE_NUCLEAIRE_ENERGIE_LIAISON, SEANCE_PHYSIQUE_NUCLEAIRE_FISSION_FUSION, SEANCE_PHYSIQUE_NUCLEAIRE_RADIOPROTECTION];

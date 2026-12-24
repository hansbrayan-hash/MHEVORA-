import type { Seance } from '@/tutor/types';
import { SEANCE_SVT_OSMOSE } from './svt-osmose';
import { SEANCE_SVT_PLASMOLYSE } from './svt-plasmolyse';
import { SEANCE_SVT_TURGESCENCE } from './svt-turgescence';
import { SEANCE_SVT_TRANSPORT } from './svt-transport';
import { SEANCE_SVT_RESPIRATION } from './svt-respiration';
import { SEANCE_SVT_MEIOSE } from './svt-meiose';
import { SEANCE_SVT_HYBRIDISME } from './svt-hybridisme';
import { SEANCE_SVT_ARBRES } from './svt-arbres';
import { SEANCE_SVT_MALADIES } from './svt-maladies';
import { SEANCE_SVT_NEURONE } from './svt-neurone';
import { SEANCE_SVT_MESSAGE_NERVEUX } from './svt-message-nerveux';
import { SEANCE_SVT_TRANSMISSION_SYNAPTIQUE } from './svt-transmission-synaptique';
import { SEANCE_SVT_PSYCHOACTIFS } from './svt-psychoactifs';
import { SEANCE_SVT_SOI } from './svt-soi';
import { SEANCE_SVT_IMMUNITE } from './svt-immunite';
import { SEANCE_SVT_ALLERGIES } from './svt-allergies';
import { SEANCE_SVT_AUTO_IMMUNES } from './svt-auto-immunes';
import { SEANCE_SVT_VIH } from './svt-vih';
import { SEANCE_SVT_VACCINATION } from './svt-vaccination';
import { SEANCE_SVT_GLYCEMIE } from './svt-glycemie';
import { SEANCE_SVT_REPRODUCTION } from './svt-reproduction';
import { SEANCE_SVT_RISQUES } from './svt-risques';
import { SEANCE_SVT_PREVENTION } from './svt-prevention';
import { SEANCE_SVT_ALIMENTATION } from './svt-alimentation';
import { SEANCE_SVT_DECHETS } from './svt-dechets';
import { SEANCE_SVT_CONSERVATION } from './svt-conservation';

/**
 * Séances de SVTEEHB : une par sous-chapitre du référentiel validé (26).
 * Contenu provisoire rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 */
export const SEANCES_SVT: Seance[] = [SEANCE_SVT_OSMOSE, SEANCE_SVT_PLASMOLYSE, SEANCE_SVT_TURGESCENCE, SEANCE_SVT_TRANSPORT, SEANCE_SVT_RESPIRATION, SEANCE_SVT_MEIOSE, SEANCE_SVT_HYBRIDISME, SEANCE_SVT_ARBRES, SEANCE_SVT_MALADIES, SEANCE_SVT_NEURONE, SEANCE_SVT_MESSAGE_NERVEUX, SEANCE_SVT_TRANSMISSION_SYNAPTIQUE, SEANCE_SVT_PSYCHOACTIFS, SEANCE_SVT_SOI, SEANCE_SVT_IMMUNITE, SEANCE_SVT_ALLERGIES, SEANCE_SVT_AUTO_IMMUNES, SEANCE_SVT_VIH, SEANCE_SVT_VACCINATION, SEANCE_SVT_GLYCEMIE, SEANCE_SVT_REPRODUCTION, SEANCE_SVT_RISQUES, SEANCE_SVT_PREVENTION, SEANCE_SVT_ALIMENTATION, SEANCE_SVT_DECHETS, SEANCE_SVT_CONSERVATION];

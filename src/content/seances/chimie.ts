import type { Seance } from '@/tutor/types';
import { SEANCE_CHIMIE_STEREO_REPRESENTATIONS } from './chimie-stereo-representations';
import { SEANCE_CHIMIE_STEREO_CONFORMATIONS } from './chimie-stereo-conformations';
import { SEANCE_CHIMIE_STEREO_ZE } from './chimie-stereo-ze';
import { SEANCE_CHIMIE_STEREO_CHIRALITE } from './chimie-stereo-chiralite';
import { SEANCE_CHIMIE_STEREO_CARBONE_ASYMETRIQUE } from './chimie-stereo-carbone-asymetrique';
import { SEANCE_CHIMIE_STEREO_ENANTIOMERIE } from './chimie-stereo-enantiomerie';
import { SEANCE_CHIMIE_STEREO_DIASTEREOISOMERIE } from './chimie-stereo-diastereoisomerie';
import { SEANCE_CHIMIE_ALCOOLS_NOMENCLATURE } from './chimie-alcools-nomenclature';
import { SEANCE_CHIMIE_ALCOOLS_PREPARATION } from './chimie-alcools-preparation';
import { SEANCE_CHIMIE_ALCOOLS_SODIUM } from './chimie-alcools-sodium';
import { SEANCE_CHIMIE_ALCOOLS_DESHYDRATATION } from './chimie-alcools-deshydratation';
import { SEANCE_CHIMIE_ALCOOLS_OXYDATION } from './chimie-alcools-oxydation';

/**
 * Séances de chimie (Terminale C), autorisées par le propriétaire le 23 décembre 2026 (priorité : physique, puis
 * chimie). Même moteur, même validation que les mathématiques et la physique ; une séance par sous-chapitre du
 * référentiel validé. Contenus rédigés par MHÉVORA, à relire par un enseignant (review: 'pending').
 */
export const SEANCES_CHIMIE: Seance[] = [SEANCE_CHIMIE_STEREO_REPRESENTATIONS, SEANCE_CHIMIE_STEREO_CONFORMATIONS, SEANCE_CHIMIE_STEREO_ZE, SEANCE_CHIMIE_STEREO_CHIRALITE, SEANCE_CHIMIE_STEREO_CARBONE_ASYMETRIQUE, SEANCE_CHIMIE_STEREO_ENANTIOMERIE, SEANCE_CHIMIE_STEREO_DIASTEREOISOMERIE, SEANCE_CHIMIE_ALCOOLS_NOMENCLATURE, SEANCE_CHIMIE_ALCOOLS_PREPARATION, SEANCE_CHIMIE_ALCOOLS_SODIUM, SEANCE_CHIMIE_ALCOOLS_DESHYDRATATION, SEANCE_CHIMIE_ALCOOLS_OXYDATION];

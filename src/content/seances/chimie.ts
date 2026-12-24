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
import { SEANCE_CHIMIE_ACIDES_CARBOXYLIQUES } from './chimie-acides-carboxyliques';
import { SEANCE_CHIMIE_ACIDES_CHLORURES_ACYLE } from './chimie-acides-chlorures-acyle';
import { SEANCE_CHIMIE_ACIDES_ANHYDRIDES } from './chimie-acides-anhydrides';
import { SEANCE_CHIMIE_ACIDES_ESTERS_AMIDES } from './chimie-acides-esters-amides';
import { SEANCE_CHIMIE_ACIDES_ESTERIFICATION } from './chimie-acides-esterification';
import { SEANCE_CHIMIE_ACIDES_SAPONIFICATION } from './chimie-acides-saponification';
import { SEANCE_CHIMIE_AMINES_STRUCTURE } from './chimie-amines-structure';
import { SEANCE_CHIMIE_AMINES_CLASSES } from './chimie-amines-classes';
import { SEANCE_CHIMIE_AMINES_BASIQUE } from './chimie-amines-basique';
import { SEANCE_CHIMIE_AA_FORMULE } from './chimie-aa-formule';
import { SEANCE_CHIMIE_AA_CHIRALITE } from './chimie-aa-chiralite';
import { SEANCE_CHIMIE_AA_AMPHOTERE } from './chimie-aa-amphotere';
import { SEANCE_CHIMIE_AA_PEPTIDE } from './chimie-aa-peptide';
import { SEANCE_CHIMIE_PH_PRODUIT_IONIQUE } from './chimie-ph-produit-ionique';
import { SEANCE_CHIMIE_PH_DEFINITION } from './chimie-ph-definition';
import { SEANCE_CHIMIE_PH_ACIDES_FORTS } from './chimie-ph-acides-forts';
import { SEANCE_CHIMIE_COUPLES_FAIBLES } from './chimie-couples-faibles';
import { SEANCE_CHIMIE_COUPLES_KA_PKA } from './chimie-couples-ka-pka';
import { SEANCE_CHIMIE_COUPLES_DISSOCIATION } from './chimie-couples-dissociation';
import { SEANCE_CHIMIE_COUPLES_PREDOMINANCE } from './chimie-couples-predominance';
import { SEANCE_CHIMIE_COUPLES_TAMPONS } from './chimie-couples-tampons';
import { SEANCE_CHIMIE_DOSAGE_TITRAGE } from './chimie-dosage-titrage';
import { SEANCE_CHIMIE_DOSAGE_EQUIVALENCE } from './chimie-dosage-equivalence';
import { SEANCE_CHIMIE_DOSAGE_DEMI } from './chimie-dosage-demi';
import { SEANCE_CHIMIE_DOSAGE_INDICATEURS } from './chimie-dosage-indicateurs';
import { SEANCE_CHIMIE_CINETIQUE_VITESSE } from './chimie-cinetique-vitesse';
import { SEANCE_CHIMIE_CINETIQUE_DEMI } from './chimie-cinetique-demi-reaction';
import { SEANCE_CHIMIE_CINETIQUE_FACTEURS } from './chimie-cinetique-facteurs';

/**
 * Séances de chimie (Terminale C), autorisées par le propriétaire le 23 décembre 2026 (priorité : physique, puis
 * chimie). Même moteur, même validation que les mathématiques et la physique ; une séance par sous-chapitre du
 * référentiel validé. Contenus rédigés par MHÉVORA, à relire par un enseignant (review: 'pending').
 */
export const SEANCES_CHIMIE: Seance[] = [SEANCE_CHIMIE_STEREO_REPRESENTATIONS, SEANCE_CHIMIE_STEREO_CONFORMATIONS, SEANCE_CHIMIE_STEREO_ZE, SEANCE_CHIMIE_STEREO_CHIRALITE, SEANCE_CHIMIE_STEREO_CARBONE_ASYMETRIQUE, SEANCE_CHIMIE_STEREO_ENANTIOMERIE, SEANCE_CHIMIE_STEREO_DIASTEREOISOMERIE, SEANCE_CHIMIE_ALCOOLS_NOMENCLATURE, SEANCE_CHIMIE_ALCOOLS_PREPARATION, SEANCE_CHIMIE_ALCOOLS_SODIUM, SEANCE_CHIMIE_ALCOOLS_DESHYDRATATION, SEANCE_CHIMIE_ALCOOLS_OXYDATION, SEANCE_CHIMIE_ACIDES_CARBOXYLIQUES, SEANCE_CHIMIE_ACIDES_CHLORURES_ACYLE, SEANCE_CHIMIE_ACIDES_ANHYDRIDES, SEANCE_CHIMIE_ACIDES_ESTERS_AMIDES, SEANCE_CHIMIE_ACIDES_ESTERIFICATION, SEANCE_CHIMIE_ACIDES_SAPONIFICATION, SEANCE_CHIMIE_AMINES_STRUCTURE, SEANCE_CHIMIE_AMINES_CLASSES, SEANCE_CHIMIE_AMINES_BASIQUE, SEANCE_CHIMIE_AA_FORMULE, SEANCE_CHIMIE_AA_CHIRALITE, SEANCE_CHIMIE_AA_AMPHOTERE, SEANCE_CHIMIE_AA_PEPTIDE, SEANCE_CHIMIE_PH_PRODUIT_IONIQUE, SEANCE_CHIMIE_PH_DEFINITION, SEANCE_CHIMIE_PH_ACIDES_FORTS, SEANCE_CHIMIE_COUPLES_FAIBLES, SEANCE_CHIMIE_COUPLES_KA_PKA, SEANCE_CHIMIE_COUPLES_DISSOCIATION, SEANCE_CHIMIE_COUPLES_PREDOMINANCE, SEANCE_CHIMIE_COUPLES_TAMPONS, SEANCE_CHIMIE_DOSAGE_TITRAGE, SEANCE_CHIMIE_DOSAGE_EQUIVALENCE, SEANCE_CHIMIE_DOSAGE_DEMI, SEANCE_CHIMIE_DOSAGE_INDICATEURS, SEANCE_CHIMIE_CINETIQUE_VITESSE, SEANCE_CHIMIE_CINETIQUE_DEMI, SEANCE_CHIMIE_CINETIQUE_FACTEURS];

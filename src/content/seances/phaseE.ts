import type { Seance } from '@/tutor/types';
import { SEANCE_MATHS_ARITH_DIVISIBILITE } from './maths-arithmetique-divisibilite';
import { SEANCE_MATHS_ARITH_DIVISION_EUCLIDIENNE } from './maths-arithmetique-division-euclidienne';

import { SEANCE_MATHS_ARITH_NUMERATION } from './maths-arithmetique-numeration';
import { SEANCE_MATHS_ARITH_CONGRUENCES } from './maths-arithmetique-congruences';
import { SEANCE_MATHS_ARITH_PGCD } from './maths-arithmetique-pgcd';
import { SEANCE_MATHS_ARITH_BEZOUT_GAUSS } from './maths-arithmetique-bezout-gauss';
import { SEANCE_MATHS_ARITH_PREMIERS } from './maths-arithmetique-premiers';
import { SEANCE_MATHS_ARITH_DECOMPOSITION } from './maths-arithmetique-decomposition';
import { SEANCE_MATHS_ARITH_FERMAT } from './maths-arithmetique-fermat';
import { SEANCE_MATHS_ARITH_DIOPHANTIENNES } from './maths-arithmetique-diophantiennes';
import { SEANCE_MATHS_CPLX_CONJUGUE } from './maths-complexes-conjugue';
import { SEANCE_MATHS_CPLX_MODULE } from './maths-complexes-module';
import { SEANCE_MATHS_CPLX_ARGUMENT } from './maths-complexes-argument';
import { SEANCE_MATHS_CPLX_FORMES } from './maths-complexes-formes';
import { SEANCE_MATHS_CPLX_MOIVRE_EULER } from './maths-complexes-moivre-euler';
import { SEANCE_MATHS_CPLX_RACINES } from './maths-complexes-racines';
import { SEANCE_MATHS_CPLX_EQUATIONS } from './maths-complexes-equations';
import { SEANCE_MATHS_CPLX_TRANSFORMATIONS } from './maths-complexes-transformations';
import { SEANCE_MATHS_EV_STRUCTURE } from './maths-ev-structure';
import { SEANCE_MATHS_EV_SOUS_ESPACES } from './maths-ev-sous-espaces';
import { SEANCE_MATHS_EV_FAMILLES } from './maths-ev-familles';
import { SEANCE_MATHS_EV_DIMENSION } from './maths-ev-dimension';
import { SEANCE_MATHS_EV_APPLICATIONS } from './maths-ev-applications';
import { SEANCE_MATHS_EV_MATRICES } from './maths-ev-matrices';
import { SEANCE_MATHS_LIMITES_REFERENCE } from './maths-limites-reference';
import { SEANCE_MATHS_LIMITES_OPERATIONS } from './maths-limites-operations';
import { SEANCE_MATHS_LIMITES_FI } from './maths-limites-fi';
import { SEANCE_MATHS_LIMITES_ASYMPTOTES } from './maths-limites-asymptotes';
import { SEANCE_MATHS_LIMITES_CONTINUITE } from './maths-limites-continuite';
import { SEANCE_MATHS_LIMITES_TVI } from './maths-limites-tvi';
import { SEANCE_MATHS_LIMITES_RECIPROQUE } from './maths-limites-reciproque';
import { SEANCE_MATHS_DERIVATION_SUCCESSIVES } from './maths-derivation-successives';
import { SEANCE_MATHS_DERIVATION_COMPOSEE } from './maths-derivation-composee';
import { SEANCE_MATHS_DERIVATION_ACCROISSEMENTS } from './maths-derivation-accroissements';
import { SEANCE_MATHS_DERIVATION_REPRESENTATION } from './maths-derivation-representation';
import { SEANCE_MATHS_LOGEXP_LN } from './maths-logexp-ln';
import { SEANCE_MATHS_LOGEXP_EXP } from './maths-logexp-exp';
import { SEANCE_MATHS_LOGEXP_LOG } from './maths-logexp-log';
import { SEANCE_MATHS_LOGEXP_PUISSANCES } from './maths-logexp-puissances';
import { SEANCE_MATHS_LOGEXP_CROISSANCES } from './maths-logexp-croissances';
import { SEANCE_MATHS_SUITES_ARITH_GEO } from './maths-suites-arith-geo';
import { SEANCE_MATHS_SUITES_MONOTONES } from './maths-suites-monotones';
import { SEANCE_MATHS_SUITES_CONVERGENCE } from './maths-suites-convergence';
import { SEANCE_MATHS_SUITES_RECURRENTES } from './maths-suites-recurrentes';
import { SEANCE_MATHS_INTEGRALES_PRIMITIVES } from './maths-integrales-primitives';
import { SEANCE_MATHS_INTEGRALES_CALCUL } from './maths-integrales-calcul';
import { SEANCE_MATHS_INTEGRALES_CHASLES } from './maths-integrales-chasles';
import { SEANCE_MATHS_INTEGRALES_LINEARITE } from './maths-integrales-linearite';
import { SEANCE_MATHS_INTEGRALES_INEGALITE_MOYENNE } from './maths-integrales-inegalite-moyenne';
import { SEANCE_MATHS_INTEGRALES_VALEUR_MOYENNE } from './maths-integrales-valeur-moyenne';
import { SEANCE_MATHS_INTEGRALES_CHANGEMENT_VARIABLE } from './maths-integrales-changement-variable';
import { SEANCE_MATHS_INTEGRALES_AIRES_VOLUMES } from './maths-integrales-aires-volumes';
import { SEANCE_MATHS_EQUADIFF_PREMIER_ORDRE } from './maths-equadiff-premier-ordre';
import { SEANCE_MATHS_EQUADIFF_SECOND_ORDRE } from './maths-equadiff-second-ordre';
import { SEANCE_MATHS_EQUADIFF_CONDITIONS_INITIALES } from './maths-equadiff-conditions-initiales';
import { SEANCE_MATHS_STATISTIQUES_NUAGE } from './maths-statistiques-nuage';
import { SEANCE_MATHS_STATISTIQUES_POINT_MOYEN } from './maths-statistiques-point-moyen';
import { SEANCE_MATHS_STATISTIQUES_COVARIANCE } from './maths-statistiques-covariance';
import { SEANCE_MATHS_STATISTIQUES_CORRELATION } from './maths-statistiques-correlation';
import { SEANCE_MATHS_PROBABILITES_CONDITIONNELLE } from './maths-probabilites-conditionnelle';
import { SEANCE_MATHS_PROBABILITES_TOTALES } from './maths-probabilites-totales';
import { SEANCE_MATHS_PROBABILITES_INDEPENDANCE } from './maths-probabilites-independance';
import { SEANCE_MATHS_PROBABILITES_VARIABLE_ALEATOIRE } from './maths-probabilites-variable-aleatoire';
import { SEANCE_MATHS_PROBABILITES_BINOMIALE } from './maths-probabilites-binomiale';
import { SEANCE_MATHS_GRAPHES_VOCABULAIRE } from './maths-graphes-vocabulaire';
import { SEANCE_MATHS_GRAPHES_MATRICE } from './maths-graphes-matrice';
import { SEANCE_MATHS_GRAPHES_EULER } from './maths-graphes-euler';
import { SEANCE_MATHS_BARYCENTRES_POINTS } from './maths-barycentres-points';
import { SEANCE_MATHS_BARYCENTRES_REDUCTION } from './maths-barycentres-reduction';
import { SEANCE_MATHS_BARYCENTRES_LIGNES_NIVEAU } from './maths-barycentres-lignes-niveau';
import { SEANCE_MATHS_SIMILITUDES_ISOMETRIES } from './maths-similitudes-isometries';
import { SEANCE_MATHS_SIMILITUDES_DIRECTES_INDIRECTES } from './maths-similitudes-directes-indirectes';
import { SEANCE_MATHS_SIMILITUDES_ECRITURE_COMPLEXE } from './maths-similitudes-ecriture-complexe';
import { SEANCE_MATHS_CONIQUES_FOYER_DIRECTRICE } from './maths-coniques-foyer-directrice';
import { SEANCE_MATHS_CONIQUES_BIFOCALE } from './maths-coniques-bifocale';
import { SEANCE_MATHS_CONIQUES_EQUATIONS_REDUITES } from './maths-coniques-equations-reduites';
import { SEANCE_MATHS_CONIQUES_TANGENTE } from './maths-coniques-tangente';
import { SEANCE_MATHS_CONIQUES_PARAMETRIQUE } from './maths-coniques-parametrique';
import { SEANCE_MATHS_ESPACE_ORIENTATION } from './maths-espace-orientation';
import { SEANCE_MATHS_ESPACE_PRODUIT_VECTORIEL } from './maths-espace-produit-vectoriel';
import { SEANCE_MATHS_ESPACE_PRODUIT_MIXTE } from './maths-espace-produit-mixte';
import { SEANCE_MATHS_ESPACE_DISTANCES } from './maths-espace-distances';
import { SEANCE_MATHS_ESPACE_AIRES_VOLUMES } from './maths-espace-aires-volumes';
import { SEANCE_MATHS_ISOESPACE_TRANSLATION } from './maths-isoespace-translation';
import { SEANCE_MATHS_ISOESPACE_REFLEXION } from './maths-isoespace-reflexion';
import { SEANCE_MATHS_ISOESPACE_DEMI_TOUR } from './maths-isoespace-demi-tour';
import { SEANCE_MATHS_ISOESPACE_ROTATION } from './maths-isoespace-rotation';
/**
 * Séances de la phase E de la mission mathématiques (complétion des 94 sous-chapitres). Contenus provisoires rédigés
 * par MHÉVORA (review: 'pending'), à relire par un enseignant. Leurs erreurs du catalogue sont dans
 * content/parcours/erreursSeancesE.ts (une séance ne lit jamais le modèle de parcours).
 */
export const SEANCES_E: Seance[] = [
  // Arithmétique
  SEANCE_MATHS_ARITH_DIVISIBILITE,
  SEANCE_MATHS_ARITH_DIVISION_EUCLIDIENNE,
  SEANCE_MATHS_ARITH_NUMERATION,
  SEANCE_MATHS_ARITH_CONGRUENCES,
  SEANCE_MATHS_ARITH_PGCD,
  SEANCE_MATHS_ARITH_BEZOUT_GAUSS,
  SEANCE_MATHS_ARITH_PREMIERS,
  SEANCE_MATHS_ARITH_DECOMPOSITION,
  SEANCE_MATHS_ARITH_FERMAT,
  SEANCE_MATHS_ARITH_DIOPHANTIENNES,
  SEANCE_MATHS_CPLX_CONJUGUE,
  SEANCE_MATHS_CPLX_MODULE,
  SEANCE_MATHS_CPLX_ARGUMENT,
  SEANCE_MATHS_CPLX_FORMES,
  SEANCE_MATHS_CPLX_MOIVRE_EULER,
  SEANCE_MATHS_CPLX_RACINES,
  SEANCE_MATHS_CPLX_EQUATIONS,
  SEANCE_MATHS_CPLX_TRANSFORMATIONS,
  SEANCE_MATHS_EV_STRUCTURE,
  SEANCE_MATHS_EV_SOUS_ESPACES,
  SEANCE_MATHS_EV_FAMILLES,
  SEANCE_MATHS_EV_DIMENSION,
  SEANCE_MATHS_EV_APPLICATIONS,
  SEANCE_MATHS_EV_MATRICES,
  SEANCE_MATHS_LIMITES_REFERENCE,
  SEANCE_MATHS_LIMITES_OPERATIONS,
  SEANCE_MATHS_LIMITES_FI,
  SEANCE_MATHS_LIMITES_ASYMPTOTES,
  SEANCE_MATHS_LIMITES_CONTINUITE,
  SEANCE_MATHS_LIMITES_TVI,
  SEANCE_MATHS_LIMITES_RECIPROQUE,
  SEANCE_MATHS_DERIVATION_SUCCESSIVES,
  SEANCE_MATHS_DERIVATION_COMPOSEE,
  SEANCE_MATHS_DERIVATION_ACCROISSEMENTS,
  SEANCE_MATHS_DERIVATION_REPRESENTATION,
  SEANCE_MATHS_LOGEXP_LN,
  SEANCE_MATHS_LOGEXP_EXP,
  SEANCE_MATHS_LOGEXP_LOG,
  SEANCE_MATHS_LOGEXP_PUISSANCES,
  SEANCE_MATHS_LOGEXP_CROISSANCES,
  SEANCE_MATHS_SUITES_ARITH_GEO,
  SEANCE_MATHS_SUITES_MONOTONES,
  SEANCE_MATHS_SUITES_CONVERGENCE,
  SEANCE_MATHS_SUITES_RECURRENTES,
  SEANCE_MATHS_INTEGRALES_PRIMITIVES,
  SEANCE_MATHS_INTEGRALES_CALCUL,
  SEANCE_MATHS_INTEGRALES_CHASLES,
  SEANCE_MATHS_INTEGRALES_LINEARITE,
  SEANCE_MATHS_INTEGRALES_INEGALITE_MOYENNE,
  SEANCE_MATHS_INTEGRALES_VALEUR_MOYENNE,
  SEANCE_MATHS_INTEGRALES_CHANGEMENT_VARIABLE,
  SEANCE_MATHS_INTEGRALES_AIRES_VOLUMES,
  SEANCE_MATHS_EQUADIFF_PREMIER_ORDRE,
  SEANCE_MATHS_EQUADIFF_SECOND_ORDRE,
  SEANCE_MATHS_EQUADIFF_CONDITIONS_INITIALES,
  SEANCE_MATHS_STATISTIQUES_NUAGE,
  SEANCE_MATHS_STATISTIQUES_POINT_MOYEN,
  SEANCE_MATHS_STATISTIQUES_COVARIANCE,
  SEANCE_MATHS_STATISTIQUES_CORRELATION,
  SEANCE_MATHS_PROBABILITES_CONDITIONNELLE,
  SEANCE_MATHS_PROBABILITES_TOTALES,
  SEANCE_MATHS_PROBABILITES_INDEPENDANCE,
  SEANCE_MATHS_PROBABILITES_VARIABLE_ALEATOIRE,
  SEANCE_MATHS_PROBABILITES_BINOMIALE,
  SEANCE_MATHS_GRAPHES_VOCABULAIRE,
  SEANCE_MATHS_GRAPHES_MATRICE,
  SEANCE_MATHS_GRAPHES_EULER,
  SEANCE_MATHS_BARYCENTRES_POINTS,
  SEANCE_MATHS_BARYCENTRES_REDUCTION,
  SEANCE_MATHS_BARYCENTRES_LIGNES_NIVEAU,
  SEANCE_MATHS_SIMILITUDES_ISOMETRIES,
  SEANCE_MATHS_SIMILITUDES_DIRECTES_INDIRECTES,
  SEANCE_MATHS_SIMILITUDES_ECRITURE_COMPLEXE,
  SEANCE_MATHS_CONIQUES_FOYER_DIRECTRICE,
  SEANCE_MATHS_CONIQUES_BIFOCALE,
  SEANCE_MATHS_CONIQUES_EQUATIONS_REDUITES,
  SEANCE_MATHS_CONIQUES_TANGENTE,
  SEANCE_MATHS_CONIQUES_PARAMETRIQUE,
  SEANCE_MATHS_ESPACE_ORIENTATION,
  SEANCE_MATHS_ESPACE_PRODUIT_VECTORIEL,
  SEANCE_MATHS_ESPACE_PRODUIT_MIXTE,
  SEANCE_MATHS_ESPACE_DISTANCES,
  SEANCE_MATHS_ESPACE_AIRES_VOLUMES,
  SEANCE_MATHS_ISOESPACE_TRANSLATION,
  SEANCE_MATHS_ISOESPACE_REFLEXION,
  SEANCE_MATHS_ISOESPACE_DEMI_TOUR,
  SEANCE_MATHS_ISOESPACE_ROTATION,
];


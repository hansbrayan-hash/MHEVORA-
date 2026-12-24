import type { Seance } from '@/tutor/types';
import { SEANCE_INFO_ARCHI_COMPOSANTS } from './info-archi-composants';
import { SEANCE_INFO_ARCHI_LOGICIELS } from './info-archi-logiciels';
import { SEANCE_INFO_ARCHI_SECURITE } from './info-archi-securite';
import { SEANCE_INFO_TABLEUR_REFERENCES } from './info-tableur-references';
import { SEANCE_INFO_TABLEUR_FONCTIONS } from './info-tableur-fonctions';
import { SEANCE_INFO_TABLEUR_GRAPHIQUES } from './info-tableur-graphiques';
import { SEANCE_INFO_RESEAUX_TOPOLOGIES } from './info-reseaux-topologies';
import { SEANCE_INFO_RESEAUX_IPV4 } from './info-reseaux-ipv4';
import { SEANCE_INFO_RESEAUX_CONFIGURATION } from './info-reseaux-configuration';
import { SEANCE_INFO_MERISE_SI } from './info-merise-si';
import { SEANCE_INFO_MERISE_MCD } from './info-merise-mcd';
import { SEANCE_INFO_MERISE_MLD } from './info-merise-mld';
import { SEANCE_INFO_BD_SGBD } from './info-bd-sgbd';
import { SEANCE_INFO_BD_DDL } from './info-bd-ddl';
import { SEANCE_INFO_BD_SELECT } from './info-bd-select';
import { SEANCE_INFO_ALGO_CONTROLE } from './info-algo-controle';
import { SEANCE_INFO_ALGO_TABLEAUX } from './info-algo-tableaux';
import { SEANCE_INFO_ALGO_ENREGISTREMENTS } from './info-algo-enregistrements';
import { SEANCE_INFO_ALGO_RECHERCHE } from './info-algo-recherche';
import { SEANCE_INFO_ALGO_TRI } from './info-algo-tri';
import { SEANCE_INFO_C_STRUCTURE } from './info-c-structure';
import { SEANCE_INFO_C_TYPES } from './info-c-types';
import { SEANCE_INFO_C_ES } from './info-c-es';
import { SEANCE_INFO_C_CONTROLE } from './info-c-controle';
import { SEANCE_INFO_C_COMPILATION } from './info-c-compilation';

/**
 * Séances d'informatique (Terminale C), même moteur que les mathématiques, la physique et la chimie.
 * Une séance par sous-chapitre validé (25). CONTENU PROVISOIRE rédigé par MHÉVORA, à relire par un enseignant.
 */
export const SEANCES_INFORMATIQUE: Seance[] = [SEANCE_INFO_ARCHI_COMPOSANTS, SEANCE_INFO_ARCHI_LOGICIELS, SEANCE_INFO_ARCHI_SECURITE, SEANCE_INFO_TABLEUR_REFERENCES, SEANCE_INFO_TABLEUR_FONCTIONS, SEANCE_INFO_TABLEUR_GRAPHIQUES, SEANCE_INFO_RESEAUX_TOPOLOGIES, SEANCE_INFO_RESEAUX_IPV4, SEANCE_INFO_RESEAUX_CONFIGURATION, SEANCE_INFO_MERISE_SI, SEANCE_INFO_MERISE_MCD, SEANCE_INFO_MERISE_MLD, SEANCE_INFO_BD_SGBD, SEANCE_INFO_BD_DDL, SEANCE_INFO_BD_SELECT, SEANCE_INFO_ALGO_CONTROLE, SEANCE_INFO_ALGO_TABLEAUX, SEANCE_INFO_ALGO_ENREGISTREMENTS, SEANCE_INFO_ALGO_RECHERCHE, SEANCE_INFO_ALGO_TRI, SEANCE_INFO_C_STRUCTURE, SEANCE_INFO_C_TYPES, SEANCE_INFO_C_ES, SEANCE_INFO_C_CONTROLE, SEANCE_INFO_C_COMPILATION];

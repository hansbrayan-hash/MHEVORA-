import type { BlocsParType, DefinitionEtape, TypeEtape } from './types';

/**
 * Catalogue des types d'étape. Chaque étape indique si elle produit une preuve d'acquisition.
 * Les règles de maîtrise restent celles du suivi existant (src/tracking/competencies.ts et objectives.ts).
 * Ce catalogue ne dit que quelles étapes PEUVENT fournir une preuve.
 */
export const ETAPES: Record<TypeEtape, DefinitionEtape> = {
  decouvrir: {
    id: 'decouvrir',
    label: 'Découvrir',
    description: 'Partir d’une situation, d’une question ou d’un phénomène avant toute définition.',
    preuve: 'aucune',
    activites: ['lesson'],
  },
  expliquer: {
    id: 'expliquer',
    label: 'Comprendre',
    description: 'Lire ou suivre l’explication : définition, propriété, loi, mécanisme ou thèse.',
    preuve: 'aucune',
    activites: ['lesson'],
  },
  'exemple-resolu': {
    id: 'exemple-resolu',
    label: 'Exemple corrigé',
    description: 'Chercher d’abord, puis comparer avec une solution ou un modèle commenté.',
    preuve: 'aucune',
    activites: ['lesson'],
  },
  experimenter: {
    id: 'experimenter',
    label: 'Expérimenter',
    description: 'Manipuler une simulation ou réaliser une manipulation, observer et mesurer.',
    preuve: 'selon-mode',
    activites: ['lab'],
  },
  ecouter: {
    id: 'ecouter',
    label: 'Écouter',
    description: 'Écouter un document sonore : texte lu, dialogue, prononciation.',
    preuve: 'aucune',
    activites: ['lesson'],
  },
  'pratique-guidee': {
    id: 'pratique-guidee',
    label: 'S’entraîner avec aide',
    description: 'Faire un exercice avec des indices ou des étapes données.',
    preuve: 'non-autonome',
    activites: ['exercise', 'quiz', 'lab'],
  },
  'pratique-autonome': {
    id: 'pratique-autonome',
    label: 'S’entraîner seul',
    description: 'Faire un exercice sans aide.',
    preuve: 'autonome',
    activites: ['exercise', 'quiz', 'lab'],
  },
  production: {
    id: 'production',
    label: 'Produire',
    description: 'Réaliser une production complète : rédaction, programme, réponse argumentée ou orale.',
    preuve: 'autonome',
    activites: ['exercise', 'correction', 'document'],
  },
  verification: {
    id: 'verification',
    label: 'Vérifier sa compréhension',
    description: 'Répondre à des questions courtes ou des cartes pour vérifier ce qui est compris.',
    preuve: 'autonome',
    activites: ['quiz', 'flashcards', 'exercise'],
  },
  synthese: {
    id: 'synthese',
    label: 'Retenir',
    description: 'Relire l’essentiel : ce qu’il faut retenir.',
    preuve: 'aucune',
    activites: ['lesson'],
  },
  revision: {
    id: 'revision',
    label: 'Réviser',
    description: 'Revenir plus tard sur un savoir déjà travaillé pour ne pas l’oublier.',
    preuve: 'autonome',
    activites: ['quiz', 'flashcards', 'exercise'],
  },
};

export const TYPES_ETAPE = Object.keys(ETAPES) as TypeEtape[];

/** Une étape de ce type peut-elle fournir une preuve d'acquisition (au moins dans un mode) ? */
export const etapeProduitPreuve = (t: TypeEtape) => ETAPES[t].preuve !== 'aucune';

/**
 * Blocs de cours existants qui peuvent réaliser chaque type d'étape. La liste sert au futur rattachement
 * des contenus aux étapes. Elle ne rattache encore rien. TypeScript impose que chaque type de bloc soit classé :
 * un nouveau type de bloc devra être pris en compte ici.
 */
export const BLOCS_PAR_ETAPE: BlocsParType = {
  heading: [],
  section: [],
  text: ['decouvrir', 'expliquer'],
  keypoint: ['expliquer', 'synthese'],
  formula: ['expliquer'],
  definition: ['expliquer'],
  property: ['expliquer'],
  example: ['exemple-resolu'],
  note: ['expliquer'],
  method: ['exemple-resolu', 'expliquer'],
  figure: ['decouvrir', 'expliquer'],
  list: ['expliquer'],
  table: ['expliquer', 'exemple-resolu'],
  code: ['expliquer', 'exemple-resolu'],
  summary: ['synthese'],
  lab: ['experimenter'],
};

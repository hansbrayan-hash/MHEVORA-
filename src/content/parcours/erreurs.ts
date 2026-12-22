import type { Dimension, SubjectFamily } from '@/content/objectives';
import { SUBJECT_FAMILY } from '@/content/objectives';
import type { SubjectId } from '@/types/education';
import { CATALOGUE_ERREURS } from './catalogueErreurs';
import type { TypeEtape } from './types';

/**
 * CATALOGUE DES ERREURS FRÉQUENTES — moteur pédagogique, étape 3, phase D du plan.
 *
 * Une erreur du catalogue n'est pas un message : c'est une hypothèse pédagogique documentée sur ce qui peut se passer
 * dans l'apprentissage (raisonnement erroné, difficulté sous-jacente, démarche à construire, remédiation, preuve de
 * correction). Elle ne dit JAMAIS qu'un élève l'a commise : seule une observation du journal le dit (src/tracking).
 *
 * Trois axes indépendants :
 * - la CATÉGORIE : sur quoi porte l'erreur (une notion, un calcul, un énoncé, une rédaction…) ;
 * - la NATURE : le mécanisme possible (conception erronée, lacune, procédure, inattention, interférence). Une même
 *   erreur visible peut avoir plusieurs natures : le catalogue en donne les possibles, l'observation seule ne tranche pas ;
 * - la DÉTECTION : comment MHÉVORA peut la reconnaître dans le journal, et avec quelle certitude.
 *
 * Toute entrée cite sa source dans un contenu MHÉVORA (note « attention » d'un cours, règle du LAB, explication d'une
 * question). Aucune erreur n'est présentée comme observée chez des élèves ; toutes sont des rédactions MHÉVORA non relues.
 */

// ─── Catégories ────────────────────────────────────────────────────────────────

export type CategorieErreur =
  | 'comprehension-notion'
  | 'confusion'
  | 'generalisation-abusive'
  | 'raisonnement-logique'
  | 'calcul-manipulation'
  | 'application-loi'
  | 'interpretation'
  | 'representation'
  | 'mesure-grandeurs'
  | 'protocole-experimental'
  | 'notation-formalisme'
  | 'methode-demarche'
  | 'redaction-justification'
  | 'langue'
  | 'methode-epreuve';

export interface InfoCategorie {
  label: string;
  /** Ce que recouvre la catégorie. */
  description: string;
  /** Question à se poser pour reconnaître la catégorie (diagnostic). */
  question: string;
  /** Familles de matières où la catégorie a du sens. */
  familles: SubjectFamily[];
  /** Remédiation par défaut : étapes du déroulé (phase A), dans l'ordre. Une erreur peut la préciser. */
  remediation: TypeEtape[];
}

export const CATEGORIES: Record<CategorieErreur, InfoCategorie> = {
  'comprehension-notion': {
    label: 'Compréhension d’une notion',
    description: 'Le sens d’une notion, d’un phénomène ou d’un concept n’est pas (ou mal) construit.',
    question: 'L’élève peut-il dire avec ses mots ce que signifie la notion, et à quoi elle sert ?',
    familles: ['sciences', 'lettres', 'langues'],
    remediation: ['expliquer', 'exemple-resolu', 'verification'],
  },
  confusion: {
    label: 'Confusion entre concepts',
    description: 'Deux concepts, propriétés, notations ou grandeurs voisins sont pris l’un pour l’autre.',
    question: 'L’erreur disparaît-elle si l’on met les deux notions côte à côte et qu’on les distingue ?',
    familles: ['sciences', 'lettres', 'langues'],
    remediation: ['expliquer', 'exemple-resolu', 'verification'],
  },
  'generalisation-abusive': {
    label: 'Généralisation abusive',
    description: 'Une règle vraie dans un cas est étendue hors de son domaine (linéarité supposée, cas particulier pris pour une loi).',
    question: 'La règle utilisée est-elle vraie ici, ou seulement dans un cas particulier ? Un contre-exemple la réfute-t-il ?',
    familles: ['sciences', 'lettres', 'langues'],
    remediation: ['expliquer', 'exemple-resolu', 'verification'],
  },
  'raisonnement-logique': {
    label: 'Raisonnement et logique',
    description: 'Enchaînement logique incorrect : implication inversée, étape manquante, conclusion qui dépasse ce qui est démontré.',
    question: 'Chaque étape découle-t-elle de la précédente, et la conclusion est-elle exactement ce qui a été établi ?',
    familles: ['sciences', 'lettres'],
    remediation: ['exemple-resolu', 'pratique-guidee', 'verification'],
  },
  'calcul-manipulation': {
    label: 'Calcul et manipulation',
    description: 'Erreur dans l’exécution d’un calcul ou d’une transformation (signe, priorité, simplification, développement).',
    question: 'La démarche est-elle juste et seule l’exécution est-elle fausse ?',
    familles: ['sciences'],
    remediation: ['exemple-resolu', 'pratique-guidee', 'pratique-autonome'],
  },
  'application-loi': {
    label: 'Application d’une formule ou d’une loi',
    description: 'Formule, loi, définition ou règle mal appliquée, appliquée hors de ses conditions, ou avec les mauvaises données.',
    question: 'Les conditions d’application sont-elles vérifiées et chaque grandeur est-elle à la bonne place ?',
    familles: ['sciences', 'langues'],
    remediation: ['expliquer', 'exemple-resolu', 'pratique-guidee'],
  },
  interpretation: {
    label: 'Interprétation',
    description: 'Énoncé, consigne, document ou résultat mal lu ou mal interprété ; conclusion qui ne découle pas des données.',
    question: 'Qu’est-ce que l’énoncé (ou le résultat) dit exactement, et que ne dit-il pas ?',
    familles: ['sciences', 'lettres', 'langues'],
    remediation: ['exemple-resolu', 'pratique-guidee', 'verification'],
  },
  representation: {
    label: 'Représentation',
    description: 'Schéma, graphique, figure, modèle ou tableau mal construit ou mal lu.',
    question: 'La représentation respecte-t-elle ses conventions (axes, échelles, sens, légende) ?',
    familles: ['sciences', 'lettres'],
    remediation: ['exemple-resolu', 'experimenter', 'pratique-guidee'],
  },
  'mesure-grandeurs': {
    label: 'Mesure, grandeurs et unités',
    description: 'Lecture d’un instrument, unités, conversions, chiffres significatifs, précision d’un résultat.',
    question: 'Le résultat a-t-il la bonne unité, le bon ordre de grandeur et une précision cohérente avec la mesure ?',
    familles: ['sciences'],
    remediation: ['exemple-resolu', 'experimenter', 'pratique-guidee'],
  },
  'protocole-experimental': {
    label: 'Protocole expérimental',
    description: 'Choix du matériel, ordre des opérations, montage, gestes de manipulation et sécurité.',
    question: 'Chaque geste a-t-il une raison, et que se passerait-il s’il était fait autrement ?',
    familles: ['sciences'],
    remediation: ['experimenter', 'pratique-guidee'],
  },
  'notation-formalisme': {
    label: 'Notation et formalisme',
    description: 'Écriture symbolique incorrecte : notation mathématique, équation chimique, syntaxe d’un langage informatique.',
    question: 'L’écriture respecte-t-elle exactement les règles du formalisme, indépendamment de l’idée ?',
    familles: ['sciences'],
    remediation: ['expliquer', 'pratique-guidee', 'verification'],
  },
  'methode-demarche': {
    label: 'Méthode et démarche',
    description: 'Démarche de résolution absente, inadaptée ou incomplète (étape oubliée, vérification omise).',
    question: 'L’élève sait-il par où commencer et quelles étapes suivre, et les suit-il toutes ?',
    familles: ['sciences', 'lettres', 'langues'],
    remediation: ['exemple-resolu', 'pratique-guidee', 'pratique-autonome'],
  },
  'redaction-justification': {
    label: 'Rédaction, justification et expression',
    description: 'Justification absente ou insuffisante, argument non relié à la thèse, expression imprécise.',
    question: 'Un lecteur peut-il suivre et vérifier chaque affirmation à partir de ce qui est écrit ?',
    familles: ['sciences', 'lettres', 'langues'],
    remediation: ['exemple-resolu', 'production', 'verification'],
  },
  langue: {
    label: 'Langue',
    description: 'Grammaire, conjugaison, lexique, orthographe, interférence avec une autre langue.',
    question: 'L’erreur vient-elle d’une règle inconnue, d’une règle mal appliquée ou d’une habitude d’une autre langue ?',
    familles: ['langues', 'lettres'],
    remediation: ['expliquer', 'pratique-guidee', 'production'],
  },
  'methode-epreuve': {
    label: 'Méthode propre à l’épreuve',
    description: 'Attentes de l’examen non respectées : indications de l’énoncé ignorées, forme attendue, gestion du temps.',
    question: 'La copie répond-elle à ce que l’épreuve demande, sous la forme qu’elle demande ?',
    familles: ['sciences', 'lettres', 'langues'],
    remediation: ['exemple-resolu', 'pratique-autonome'],
  },
};

export const CATEGORIES_ERREUR = Object.keys(CATEGORIES) as CategorieErreur[];

// ─── Natures ───────────────────────────────────────────────────────────────────

/** Mécanisme possible d'une erreur. Il guide la remédiation ; il n'est jamais certain à partir d'une seule réponse. */
export type NatureErreur = 'conception-erronee' | 'lacune' | 'procedure' | 'inattention' | 'interference';

export const NATURES: Record<NatureErreur, { label: string; description: string; remediation: string }> = {
  'conception-erronee': {
    label: 'Conception erronée',
    description: 'Une idée fausse, stable et cohérente pour l’élève : elle revient tant qu’elle n’est pas remise en cause.',
    remediation: 'La mettre à l’épreuve : contre-exemple, prédiction contredite par le résultat, puis reconstruire la bonne idée.',
  },
  lacune: {
    label: 'Lacune',
    description: 'Une connaissance ou une règle absente.',
    remediation: 'Enseigner ce qui manque, puis vérifier.',
  },
  procedure: {
    label: 'Procédure',
    description: 'L’idée est connue mais la façon de faire est mal exécutée ou mal ordonnée.',
    remediation: 'Exemple corrigé étape par étape, puis pratique guidée jusqu’à l’autonomie.',
  },
  inattention: {
    label: 'Inattention',
    description: 'L’élève sait faire mais se trompe ponctuellement.',
    remediation: 'Une habitude de vérification (relire, contrôler l’ordre de grandeur, l’unité, la condition).',
  },
  interference: {
    label: 'Interférence',
    description: 'Une habitude d’un autre domaine ou d’une autre langue est transposée à tort.',
    remediation: 'Comparer explicitement les deux usages et pratiquer le contraste.',
  },
};

// ─── Entrées du catalogue ──────────────────────────────────────────────────────

/** D'où vient la description de l'erreur, dans les contenus MHÉVORA. */
export type SourceErreur =
  /** Note « attention » d'un cours. « explicite » : la note nomme l'erreur ; « deduite » : elle énonce la règle que l'erreur viole. */
  | { kind: 'note-cours'; lessonId: string; section: number; extrait: string; lecture: 'explicite' | 'deduite' }
  /** Règle de validation d'une simulation du LAB (code stable, explication rédigée). */
  | { kind: 'regle-lab'; simulationId: string; code: string }
  /** Explication d'une question de questionnaire. */
  | { kind: 'explication-question'; itemId: string; lecture: 'explicite' | 'deduite' }
  /** Explication ciblée d'une séance du professeur adaptatif, rédigée pour cette erreur (content/seances). */
  | { kind: 'seance'; seanceId: string; explicationId: string };

/** Comment l'erreur peut être reconnue dans le journal. */
export type Detecteur =
  /**
   * Erreur enregistrée par une règle du LAB (code du journal « lab.<code> »). « .* » en fin de code : toute variante.
   * « identifiee » : la règle constate exactement cette erreur ; « hypothese » : la règle constate un résultat qui a
   * d'autres causes possibles.
   */
  | { kind: 'regle-lab'; simulationId: string; code: string; certitude: 'identifiee' | 'hypothese' }
  /**
   * Choix d'une réponse précise à une question : toujours une HYPOTHÈSE (l'élève a pu répondre au hasard).
   * Elle devient « probable » si elle se répète dans des activités distinctes.
   */
  | { kind: 'distracteur'; itemId: string; choix: number[]; justification: string }
  /**
   * Séance du professeur adaptatif : les réponses typiques à ces questions suggèrent l'erreur (HYPOTHÈSE), que des
   * questions de vérification renforcent ou écartent dans la séance. Le journal reçoit « hypothese:<id> » tant que la
   * difficulté n'est pas suffisamment confirmée, « erreur:<id> » ensuite.
   */
  | { kind: 'seance'; seanceId: string; questionIds: string[]; justification: string };

export interface Erreur {
  /** « matière.thème.erreur », stable : il pourra être enregistré dans le journal. */
  id: string;
  matiere: SubjectId;
  /** Sous-chapitres où l'erreur se manifeste (clés du référentiel). Vide seulement pour une matière sans référentiel. */
  sousChapitres: string[];
  /** Chapitre du programme, pour une matière sans référentiel. */
  chapitre?: string;
  categorie: CategorieErreur;
  /** Mécanismes possibles, du plus probable au moins probable. */
  natures: NatureErreur[];
  /** Ce que l'élève fait ou écrit (observable). */
  description: string;
  /** Le raisonnement erroné qui peut la provoquer. */
  raisonnementErrone: string;
  /** La difficulté de compréhension sous-jacente. */
  difficulte: string;
  /** La bonne démarche à construire. */
  bonneDemarche: string;
  remediation: {
    strategie: string;
    /** Étapes du déroulé (phase A) ; à défaut, celles de la catégorie. */
    etapes?: TypeEtape[];
    /** Sous-chapitres prérequis (graphe de la phase B) à revoir si l'erreur persiste. */
    prerequisARevoir?: string[];
  };
  preuveDeCorrection: {
    /** Niveau qui doit être de nouveau réussi. */
    niveau: Dimension;
    /**
     * Éléments MHÉVORA qui l'attestent : « question:quiz.qN », « competence:id » ou « tache:séance.question ».
     * Vide : non vérifiable aujourd'hui.
     */
    attestePar: string[];
    /** Ce qu'un correcteur doit constater, en particulier quand aucun élément automatique n'existe. */
    critere: string;
  };
  detection: Detecteur[];
  sources: SourceErreur[];
  /** Toujours « redige-mhevora » tant qu'aucun enseignant n'a relu l'entrée. */
  verification: 'redige-mhevora' | 'relu-enseignant';
}

// ─── Accès ─────────────────────────────────────────────────────────────────────

const PAR_ID = new Map(CATALOGUE_ERREURS.map((e) => [e.id, e]));

export const erreur = (id: string): Erreur | undefined => PAR_ID.get(id);

/** Erreurs documentées pour un sous-chapitre. */
export const erreursDuSousChapitre = (key: string): Erreur[] => CATALOGUE_ERREURS.filter((e) => e.sousChapitres.includes(key));

export const erreursDeLaMatiere = (subjectId: SubjectId): Erreur[] => CATALOGUE_ERREURS.filter((e) => e.matiere === subjectId);

/** Étapes de remédiation : celles de l'erreur, sinon celles de sa catégorie. */
export const etapesDeRemediation = (e: Erreur): TypeEtape[] => e.remediation.etapes ?? CATEGORIES[e.categorie].remediation;

/** Catégories pertinentes pour une matière (selon sa famille). */
export const categoriesDe = (subjectId: SubjectId): CategorieErreur[] =>
  CATEGORIES_ERREUR.filter((c) => CATEGORIES[c].familles.includes(SUBJECT_FAMILY[subjectId]));

const codeCorrespond = (motif: string, code: string) => (motif.endsWith('.*') ? code.startsWith(motif.slice(0, -1)) : code === motif);

/**
 * Erreurs (et certitude) qu'un code d'erreur du LAB peut révéler. Un code exact l'emporte sur une famille (« .* ») :
 * « solutions.indicateur.aucun » désigne l'absence d'indicateur, pas un indicateur inadapté.
 */
export function erreursParRegleLab(simulationId: string, code: string): { erreur: Erreur; certitude: 'identifiee' | 'hypothese' }[] {
  const exacts: { erreur: Erreur; certitude: 'identifiee' | 'hypothese' }[] = [];
  const familles: { erreur: Erreur; certitude: 'identifiee' | 'hypothese' }[] = [];
  for (const e of CATALOGUE_ERREURS)
    for (const d of e.detection)
      if (d.kind === 'regle-lab' && d.simulationId === simulationId && codeCorrespond(d.code, code))
        (d.code === code ? exacts : familles).push({ erreur: e, certitude: d.certitude });
  return exacts.length ? exacts : familles;
}

/** Erreurs dont un choix de réponse est l'indice (toujours des hypothèses). */
export function erreursParChoix(itemId: string, choix: number): Erreur[] {
  return CATALOGUE_ERREURS.filter((e) => e.detection.some((d) => d.kind === 'distracteur' && d.itemId === itemId && d.choix.includes(choix)));
}

/**
 * Préfixe réservé aux outils futurs (correction par un enseignant, analyse d'une copie) qui identifient directement une
 * erreur du catalogue : une erreur du journal dont le code vaut « erreur:<id> » est identifiée. Rien ne l'utilise encore.
 */
export const PREFIXE_CODE_CATALOGUE = 'erreur:';
/** Hypothèse de cause (séance du professeur adaptatif) : l'erreur du catalogue est SUGGÉRÉE, pas établie. */
export const PREFIXE_CODE_HYPOTHESE = 'hypothese:';

export { CATALOGUE_ERREURS };

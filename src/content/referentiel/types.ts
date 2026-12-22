import type { SubjectId } from '@/types/education';

/**
 * RÉFÉRENTIEL : le programme lui-même (matière → module → chapitre → sous-chapitre), indépendant des contenus.
 *
 * - Il ne contient AUCUN cours, aucune question, aucune activité.
 * - Les contenus (cours, questions, cartes, simulations, parcours) seront reliés aux sous-chapitres
 *   par une table de correspondance séparée (étape 2), sans être recopiés : un même contenu pourra
 *   être relié à plusieurs sous-chapitres, et un sous-chapitre à plusieurs contenus.
 * - Les chapitres sont ceux de src/content/programme.ts (mêmes identifiants) : rien n'est renommé.
 * - Les textes viennent du programme reçu, mot pour mot. Rien n'est ajouté pour combler un manque.
 */

/** Comment le programme reçu est organisé (une matière sans programme détaillé n'a aucun sous-chapitre). */
export type ProgrammeStructure =
  | 'chapitres-et-sous-chapitres'
  | 'chapitres-seulement'
  | 'modules-themes-outils'
  | 'non-fourni';

/** Décision prise par le propriétaire du projet (traçabilité). */
export interface OwnerDecision {
  by: 'proprietaire';
  on: string;
}

/** Une unité du programme issue de la séparation d'un segment (décision du propriétaire). */
export interface SplitUnit {
  slug: string;
  /** Titre de l'unité, validé par le propriétaire (le texte source reste celui du segment). */
  title: string;
  /** Précisions du texte source qui concernent cette unité, mot pour mot. */
  details?: string[];
}

/**
 * Exigence d'apprentissage : ce que le PARCOURS devra traiter distinctement à l'intérieur d'un sous-chapitre.
 * Elle ne change pas le découpage du programme (ce sont des étapes d'apprentissage, pas des unités du programme).
 */
export interface LearningRequirement {
  parts: string[];
  requirement: string;
  decision: OwnerDecision;
}

/**
 * Un SEGMENT : un élément de la liste « Sous-chapitres » du programme (règles R1 à R5), texte EXACT.
 * - Cas général : le segment est UNE unité du programme (un sous-chapitre), identifiée par `slug`.
 * - Cas `split` : le propriétaire a décidé de séparer le segment en plusieurs unités ; le texte source est conservé.
 * Un segment a soit `slug`, soit `split`, jamais les deux.
 */
export interface ProgrammeSegment {
  /** Partie stable de l'identifiant, unique dans le chapitre, jamais réutilisée. */
  slug?: string;
  /** Texte EXACT du programme (seules les formules LaTeX sont écrites en caractères lisibles). */
  text: string;
  /** Séparateur qui suit l'élément dans le texte du programme, s'il n'est pas « , ». */
  sep?: string;
  split?: { units: SplitUnit[]; decision: OwnerDecision };
  learning?: LearningRequirement;
}

export interface ProgrammeChapter {
  /** Identifiant du chapitre dans src/content/programme.ts (existant, inchangé). */
  chapterId: string;
  /** Numéro du chapitre dans le programme reçu. */
  number: number;
  /** Titre tel qu'il figure dans le programme reçu (le titre affiché dans l'application ne change pas). */
  programmeTitle: string;
  /** Ligne « Sous-chapitres » complète, mot pour mot (sans le point final). Les segments la reconstituent exactement. */
  programmeLine: string;
  /** Ligne « Objectifs » du programme, mot pour mot (sans les liens de source). */
  objectives?: string;
  segments: ProgrammeSegment[];
}

export interface ProgrammeModule {
  id: string;
  title: string;
  chapters: ProgrammeChapter[];
}

export interface Referentiel {
  subjectId: SubjectId;
  version: string;
  /** « a-valider » tant que le propriétaire n'a pas validé le rapport de découpage. */
  validation: 'a-valider' | 'valide';
  /** Date de la validation du découpage par le propriétaire (à partir de là, les identifiants sont définitifs). */
  validatedOn?: string;
  structure: ProgrammeStructure;
  source: {
    receivedOn: string;
    from: 'programme-colle-proprietaire';
    /** Faux tant que le texte n'a pas été comparé au texte officiel du MINESEC. */
    verifiedAgainstOfficialText: boolean;
    /** Sources citées dans le texte reçu (non vérifiées). */
    citedSources: string[];
  };
  modules: ProgrammeModule[];
}

/** Vue « à plat » d'une unité du programme (un sous-chapitre), calculée à partir du référentiel. */
export interface SubChapter {
  /** Identifiant complet et stable : « matière/chapitre/slug ». */
  key: string;
  subjectId: SubjectId;
  chapterId: string;
  moduleId: string;
  /** Position dans le chapitre (1, 2, 3…). */
  order: number;
  slug: string;
  /** Titre de l'unité : le texte du programme, ou le titre décidé par le propriétaire si le segment a été séparé. */
  title: string;
  /** Texte source du programme, mot pour mot (identique pour les unités issues d'un même segment). */
  programmeText: string;
  /** Vrai si l'unité vient de la séparation d'un segment (décision du propriétaire). */
  fromSplit: boolean;
  /** Contenu des parenthèses, mot pour mot (règle R2) : précisions, pas des sous-chapitres. */
  details: string[];
  /** Exigence d'apprentissage pour le futur parcours (étapes distinctes), si le propriétaire l'a demandée. */
  learning?: LearningRequirement;
}

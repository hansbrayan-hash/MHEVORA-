import type { SubjectId } from '@/types/education';

/**
 * Objectifs pédagogiques des chapitres et niveaux d'acquisition.
 *
 * CONTENU PROVISOIRE : les objectifs ci-dessous sont rédigés par MHÉVORA à partir de ses propres contenus
 * (objectifs des cours, questions des questionnaires, cartes, étapes du LAB). Ils ne sont PAS présentés comme
 * des compétences officielles du programme APC et devront être relus par un enseignant (`review: 'pending'`).
 * Un chapitre sans objectifs rédigés l'affiche honnêtement (« objectifs à rédiger »).
 *
 * Identifiants stables : ils peuvent être enregistrés dans l'historique des élèves.
 */

/**
 * Niveau démontré par une réponse. Chaque famille de matières utilise ses propres niveaux :
 * on ne demande pas à une dissertation ce qu'on demande à un calcul.
 */
export type Dimension = 'connaissance' | 'comprehension' | 'application' | 'analyse' | 'argumentation' | 'expression';

export type SubjectFamily = 'sciences' | 'lettres' | 'langues';

export const SUBJECT_FAMILY: Record<SubjectId, SubjectFamily> = {
  maths: 'sciences', physique: 'sciences', chimie: 'sciences', pct: 'sciences', svt: 'sciences', informatique: 'sciences',
  philosophie: 'lettres', 'langue-francaise': 'lettres', litterature: 'lettres', 'histoire-geo': 'lettres', ecm: 'lettres',
  anglais: 'langues',
};

export interface DimensionInfo {
  id: Dimension;
  label: string;
  /** Ce que ce niveau veut dire, en une phrase pour l'élève. */
  help: string;
}

/** Niveaux de chaque famille, du plus simple au plus exigeant. Le DERNIER est celui qui atteste la maîtrise. */
export const FAMILY_DIMENSIONS: Record<SubjectFamily, DimensionInfo[]> = {
  sciences: [
    { id: 'connaissance', label: 'Connaissance', help: 'Tu connais la définition, la propriété ou la formule.' },
    { id: 'comprehension', label: 'Compréhension', help: 'Tu sais l’expliquer et reconnaître quand elle s’applique.' },
    { id: 'application', label: 'Application', help: 'Tu sais l’utiliser pour résoudre un exercice.' },
  ],
  lettres: [
    { id: 'connaissance', label: 'Connaissance', help: 'Tu connais les notions, les repères et les règles de méthode.' },
    { id: 'analyse', label: 'Analyse', help: 'Tu comprends un sujet, un texte ou un document et tu en dégages l’enjeu.' },
    { id: 'argumentation', label: 'Argumentation', help: 'Tu construis un raisonnement organisé, appuyé sur des exemples.' },
    { id: 'expression', label: 'Expression écrite', help: 'Tu rédiges un devoir complet, clair et correct.' },
  ],
  langues: [
    { id: 'connaissance', label: 'Connaissance', help: 'Tu connais les règles et le vocabulaire.' },
    { id: 'comprehension', label: 'Compréhension', help: 'Tu comprends un texte ou une consigne.' },
    { id: 'application', label: 'Emploi en contexte', help: 'Tu emploies correctement la règle dans une phrase.' },
    { id: 'expression', label: 'Expression écrite', help: 'Tu rédiges un texte personnel correct.' },
  ],
};

export const DIMENSION_LABEL: Record<Dimension, string> = {
  connaissance: 'Connaissance', comprehension: 'Compréhension', application: 'Application',
  analyse: 'Analyse', argumentation: 'Argumentation', expression: 'Expression écrite',
};

export const dimensionsOf = (subjectId: SubjectId) => FAMILY_DIMENSIONS[SUBJECT_FAMILY[subjectId]];

/**
 * Compétences propres aux matières littéraires (méthodes d'épreuve). Elles servent d'objectifs transversaux
 * dans les chapitres de méthode ; la liste est extensible.
 */
export const LITERARY_SKILLS = ['dissertation', 'commentaire', 'analyse-documentaire', 'argumentation', 'raisonnement', 'expression-ecrite'] as const;
export type LiterarySkill = (typeof LITERARY_SKILLS)[number];

export interface ChapterObjective {
  id: string;
  label: string;
  /** Notions du chapitre (programme.ts) que l'objectif met en jeu. */
  notions: string[];
  /** Niveaux visés, dans l'ordre. L'objectif n'est « maîtrisé » que si TOUS sont acquis. */
  dimensions: Dimension[];
  /** Éléments d'entraînement précis qui l'évaluent : « quiz-id.q1 », « cards-id.c2 ». */
  items?: string[];
  /** Compétences dont les preuves SANS élément précis (LAB, anciennes données) comptent pour cet objectif. */
  competencies?: string[];
  /** Méthode à revoir : partie d'un cours MHÉVORA (0 = première partie). */
  lesson?: { id: string; section: number };
  skill?: LiterarySkill;
}

export interface ChapterGuide {
  description: string;
  objectives: ChapterObjective[];
  /** D'où viennent ces objectifs (affiché à l'élève). */
  source: string;
  review: 'pending' | 'reviewed';
}

const SCI: Dimension[] = ['connaissance', 'comprehension', 'application'];
const q = (quiz: string, ...ids: string[]) => ids.map((i) => `${quiz}.${i}`);
const SUITES = 'quiz-maths-suites-1';
const DOSAGE = 'quiz-chimie-acide-base-1';
const MRUV = 'quiz-physique-cinematique-1';

const FROM_LESSON = 'Objectifs du cours MHÉVORA et de ses exercices — contenu provisoire, en attente de relecture par un enseignant.';
const FROM_PRACTICE = 'Rédigés à partir des questions et cartes MHÉVORA de ce chapitre — contenu provisoire, en attente de relecture par un enseignant.';

export const CHAPTER_GUIDES: Record<string, ChapterGuide> = {
  'maths/suites': {
    description: 'Étudier des suites de nombres : les reconnaître, calculer leurs termes et leurs sommes, prouver une propriété par récurrence et trouver leur limite.',
    source: FROM_LESSON,
    review: 'pending',
    objectives: [
      { id: 'maths.suites.o1', label: 'Reconnaître une suite arithmétique ou géométrique et calculer ses termes', notions: ['suites-arith-geo'], dimensions: SCI, items: q(SUITES, 'q1'), lesson: { id: 'maths-suites', section: 1 } },
      { id: 'maths.suites.o2', label: 'Calculer la somme de termes consécutifs', notions: ['suites-arith-geo'], dimensions: SCI, lesson: { id: 'maths-suites', section: 2 } },
      { id: 'maths.suites.o3', label: 'Étudier le sens de variation d’une suite', notions: ['suites-arith-geo'], dimensions: SCI, lesson: { id: 'maths-suites', section: 3 } },
      { id: 'maths.suites.o4', label: 'Rédiger un raisonnement par récurrence', notions: ['recurrence'], dimensions: SCI, items: q(SUITES, 'q3', 'q4'), competencies: ['maths.suites.recurrence'], lesson: { id: 'maths-suites', section: 4 } },
      { id: 'maths.suites.o5', label: 'Déterminer la limite d’une suite', notions: ['limite-suite'], dimensions: SCI, items: q(SUITES, 'q2', 'q5'), lesson: { id: 'maths-suites', section: 5 } },
    ],
  },
  'physique/cinematique': {
    description: 'Décrire le mouvement d’un point : position, vitesse, accélération, puis exploiter les équations du mouvement rectiligne uniformément varié.',
    source: FROM_LESSON,
    review: 'pending',
    objectives: [
      { id: 'physique.cinematique.o1', label: 'Définir la vitesse et l’accélération d’un point', notions: ['mruv'], dimensions: ['connaissance', 'comprehension'], lesson: { id: 'physique-mruv', section: 0 } },
      { id: 'physique.cinematique.o2', label: 'Reconnaître un mouvement rectiligne uniformément varié', notions: ['mruv'], dimensions: ['connaissance', 'comprehension'], lesson: { id: 'physique-mruv', section: 1 } },
      { id: 'physique.cinematique.o3', label: 'Écrire et exploiter les équations horaires', notions: ['mruv'], dimensions: SCI, items: q(MRUV, 'q1', 'q2', 'q3'), competencies: ['physique.cinematique.equations'], lesson: { id: 'physique-mruv', section: 2 } },
      { id: 'physique.cinematique.o4', label: 'Utiliser la relation indépendante du temps', notions: ['mruv'], dimensions: SCI, items: q(MRUV, 'q4'), lesson: { id: 'physique-mruv', section: 2 } },
    ],
  },
  'chimie/acide-base': {
    description: 'Comprendre les réactions entre acides et bases et réaliser un dosage pour trouver une concentration inconnue.',
    source: FROM_LESSON,
    review: 'pending',
    objectives: [
      { id: 'chimie.acide-base.o1', label: 'Expliquer le principe d’un dosage', notions: ['dosage'], dimensions: ['connaissance', 'comprehension'], lesson: { id: 'pct-dosage-acide-base', section: 0 } },
      { id: 'chimie.acide-base.o2', label: 'Définir et repérer l’équivalence', notions: ['dosage', 'ph'], dimensions: SCI, items: q(DOSAGE, 'q1', 'q5'), competencies: ['pct.dosage.equivalence', 'pct.dosage.indicateur'], lesson: { id: 'pct-dosage-acide-base', section: 2 } },
      { id: 'chimie.acide-base.o3', label: 'Calculer une concentration inconnue', notions: ['dosage'], dimensions: SCI, items: q(DOSAGE, 'q2', 'q3'), competencies: ['pct.dosage.calcul'], lesson: { id: 'pct-dosage-acide-base', section: 3 } },
      { id: 'chimie.acide-base.o4', label: 'Réaliser un dosage au laboratoire', notions: ['dosage'], dimensions: ['connaissance', 'application'], items: q(DOSAGE, 'q4'), competencies: ['pct.dosage.materiel', 'pct.dosage.montage', 'pct.dosage.protocole', 'pct.dosage.lecture'], lesson: { id: 'pct-dosage-acide-base', section: 3 } },
    ],
  },
  'maths/complexes': {
    description: 'Calculer avec les nombres complexes sous leurs différentes formes et résoudre des équations dans ℂ.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'maths.complexes.o1', label: 'Passer de la forme algébrique à la forme exponentielle', notions: ['forme-algebrique', 'forme-exponentielle'], dimensions: SCI, items: q('quiz-maths-complexes-1', 'q1', 'q2', 'q3'), competencies: ['maths.complexes.forme'] },
      { id: 'maths.complexes.o2', label: 'Résoudre une équation dans ℂ', notions: ['equations-complexes'], dimensions: SCI, items: q('quiz-maths-complexes-1', 'q4'), competencies: ['maths.complexes.equation'] },
    ],
  },
  'maths/derivation': {
    description: 'Calculer des dérivées et les utiliser pour étudier les variations d’une fonction.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'maths.derivation.o1', label: 'Connaître les dérivées usuelles et les règles de calcul', notions: ['derivee'], dimensions: SCI, items: q('cards-maths-derivees', 'c1', 'c2', 'c3', 'c4', 'c5'), competencies: ['maths.derivation.calcul'] },
      { id: 'maths.derivation.o2', label: 'Étudier les variations d’une fonction', notions: ['derivee', 'etude-fonction'], dimensions: SCI, competencies: ['maths.derivation.variations'] },
    ],
  },
  'informatique/algorithmique': {
    description: 'Lire, écrire et faire fonctionner des algorithmes : variables, boucles, conditions et recherche dans un tableau.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'informatique.algorithmique.o1', label: 'Suivre l’exécution d’un algorithme (affectations, boucles)', notions: ['algorithme'], dimensions: SCI, items: q('quiz-info-algo-1', 'q1', 'q2') },
      { id: 'informatique.algorithmique.o2', label: 'Choisir une méthode de recherche adaptée', notions: ['tableaux'], dimensions: SCI, items: q('quiz-info-algo-1', 'q3') },
    ],
  },
  'philosophie/methodologie': {
    description: 'Les méthodes de l’épreuve de philosophie : comprendre un sujet, le problématiser, construire un plan et rédiger.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'philosophie.methodologie.o1', label: 'Dégager la problématique d’un sujet', notions: ['dissertation'], dimensions: ['connaissance', 'analyse'], items: q('quiz-philo-methode-1', 'q1', 'q3'), skill: 'dissertation' },
      { id: 'philosophie.methodologie.o2', label: 'Construire un plan argumenté', notions: ['dissertation'], dimensions: ['connaissance', 'argumentation'], items: q('quiz-philo-methode-1', 'q2'), skill: 'raisonnement' },
      { id: 'philosophie.methodologie.o3', label: 'Rédiger une dissertation complète', notions: ['dissertation'], dimensions: ['argumentation', 'expression'], skill: 'expression-ecrite' },
      { id: 'philosophie.methodologie.o4', label: 'Réaliser un commentaire de texte philosophique', notions: ['commentaire'], dimensions: ['connaissance', 'analyse', 'expression'], skill: 'commentaire' },
    ],
  },
  'anglais/grammar': {
    description: 'Use English grammar correctly: tenses, conditionals and reported speech.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'anglais.grammar.o1', label: 'Choisir le bon temps (present perfect, past simple, present continuous)', notions: ['tenses'], dimensions: ['connaissance', 'application'], items: q('quiz-anglais-grammar-1', 'q1', 'q2', 'q4') },
      { id: 'anglais.grammar.o2', label: 'Construire une phrase au conditionnel', notions: ['conditionals'], dimensions: ['connaissance', 'application'], items: q('quiz-anglais-grammar-1', 'q3') },
    ],
  },
  'histoire-geo/decolonisation': {
    description: 'La fin des empires coloniaux en Afrique et le chemin du Cameroun vers l’indépendance et la réunification.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'histoire-geo.decolonisation.o1', label: 'Situer les grands repères de l’histoire du Cameroun', notions: ['cameroun-independance'], dimensions: ['connaissance', 'analyse'], items: q('cards-hg-dates', 'c1', 'c2', 'c3'), competencies: ['hg.reperes.cameroun'] },
      { id: 'histoire-geo.decolonisation.o2', label: 'Analyser un document sur la décolonisation', notions: ['decolonisation'], dimensions: ['connaissance', 'analyse', 'expression'], skill: 'analyse-documentaire' },
    ],
  },
  'ecm/institutions': {
    description: 'L’organisation des pouvoirs au Cameroun : Constitution, Parlement, exécutif.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'ecm.institutions.o1', label: 'Connaître les institutions du Cameroun', notions: ['institutions'], dimensions: ['connaissance', 'analyse'], items: q('cards-ecm-institutions', 'c1', 'c2', 'c3'), competencies: ['ecm.institutions.connaitre'] },
    ],
  },
};

export const chapterGuide = (subjectId: SubjectId, chapterId: string): ChapterGuide | undefined => CHAPTER_GUIDES[`${subjectId}/${chapterId}`];

import { SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS } from '@/content/seances/physique-mesures-chiffres-significatifs';
import { SEANCE_PHYSIQUE_MESURES_ERREURS } from '@/content/seances/physique-mesures-erreurs';
import { SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB } from '@/content/seances/physique-mesures-incertitudes-ab';
import { SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES } from '@/content/seances/physique-mesures-incertitudes-elargies';
import { SEANCE_PHYSIQUE_MESURES_UNITES_SI } from '@/content/seances/physique-mesures-unites-si';
import { SEANCES_CHIMIE } from '@/content/seances/chimie';
import { SEANCES_INFORMATIQUE } from '@/content/seances/informatique';
import { SEANCES_SVT } from '@/content/seances/svt';
import { SEANCES_PHYSIQUE } from '@/content/seances/physique';
import type { Seance } from '@/tutor/types';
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
  /**
   * Protection locale (pilote M1-1) : une même question réussie plusieurs fois ne compte qu'UNE fois pour la maîtrise de
   * cet objectif (refaire la même question n'apporte pas de nouvelle preuve). Absent : règle commune, inchangée.
   */
  uneReussiteParQuestion?: true;
  /**
   * Objectif de synthèse (phase I de la mission). Il n'a pas de séance propre : il regroupe des savoir-faire que d'autres
   * objectifs du MÊME chapitre font travailler en séance (identifiants ci-dessous). Son état découle des leurs : il n'est
   * maîtrisé que lorsqu'ils le sont tous. Ses propres questions (anciens questionnaires, cartes) restent affichées, mais
   * ne suffisent jamais seules. Aucune nouvelle preuve n'est créée.
   */
  travailleDans?: string[];
  /**
   * Objectif qu'aucune activité de MHÉVORA ne peut confirmer (par exemple une rédaction complète, qui se corrige sur
   * papier). Phrase dite à l'élève. Il reste affiché avec ses preuves, mais n'entre pas dans le compte des objectifs
   * maîtrisés du chapitre. Avec `travailleDans`, ces objectifs indiquent seulement où s'entraîner : ils ne le rendent
   * jamais « maîtrisé ».
   */
  horsApplication?: string;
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
/** Éléments d'une séance du professeur adaptatif (même écriture : « séance.question »). */
const seance = q;
/** Toutes les questions évaluées d'une séance (parcours, variantes, nouveaux cas, transferts). */
const evalueesDe = (S: Seance) => S.questions.filter((x) => x.evaluation && !x.retiree).map((x) => `${S.id}.${x.id}`);
const FROM_SEANCES = 'Objectifs des séances MHÉVORA de ce chapitre — contenu provisoire, en attente de relecture par un enseignant.';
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
      { id: 'maths.suites.o1', label: 'Reconnaître une suite arithmétique ou géométrique et calculer ses termes', notions: ['suites-arith-geo'], dimensions: SCI, items: [...q(SUITES, 'q1'), ...seance('seance-maths-suites-arith-geo', 'q-def', 'q-indice', 'q-pb-point-fixe', 'q-pb-raison', 'q-pb-terme', 'v-def', 'v-indice', 'v-pb-point-fixe', 'v-pb-raison', 'v-pb-terme', 't-indice')], lesson: { id: 'maths-suites', section: 1 } },
      { id: 'maths.suites.o2', label: 'Calculer la somme de termes consécutifs', notions: ['suites-arith-geo'], dimensions: SCI, items: seance('seance-maths-suites-arith-geo', 'q-termes', 'q-geo', 'q-somme', 'q-somme-geo', 'v-termes', 'v-geo', 'v-somme', 'v-somme-geo', 't-termes'), lesson: { id: 'maths-suites', section: 2 } },
      { id: 'maths.suites.o3', label: 'Étudier le sens de variation d’une suite', notions: ['suites-arith-geo'], dimensions: SCI, items: seance('seance-maths-suites-monotones', 'q-def', 'q-bornee', 'q-verif', 'q-signe', 'q-quotient', 'q-geo-sens', 'q-pb-difference', 'q-pb-majorant', 'v-def', 'v-bornee', 'v-verif', 'v-signe', 'v-quotient', 'v-geo-sens', 'v-pb-difference', 'v-pb-majorant', 't-verif', 't-signe'), lesson: { id: 'maths-suites', section: 3 } },
      { id: 'maths.suites.o4', label: 'Rédiger un raisonnement par récurrence', notions: ['recurrence'], dimensions: SCI, items: q(SUITES, 'q3', 'q4'), competencies: ['maths.suites.recurrence'], lesson: { id: 'maths-suites', section: 4 }, travailleDans: ['maths.suites.o6'], horsApplication: 'Une rédaction complète se corrige sur papier, par ton enseignant : MHÉVORA ne peut pas la déclarer maîtrisée. La structure et les étapes clés se travaillent dans l’objectif « Comprendre la structure d’une récurrence ».' },
      // Séance pilote M1-1 (content/seances/maths-suites-recurrence.ts) : elle évalue la structure et les étapes clés d'une
      // démonstration, PAS une rédaction complète. Ses questions ne comptent donc pas pour l'objectif « Rédiger » (o4).
      // Les questions sur les puissances (t-pui-1, t-pui-2) vérifient un PRÉREQUIS de calcul : elles restent dans la séance
      // (aide, suivi de l'erreur a × aⁿ), mais ne valident pas la connaissance de la récurrence. Une même question réussie
      // plusieurs fois ne compte qu'une fois (refaire la séance n'apporte pas de nouvelle preuve).
      { id: 'maths.suites.o6', label: 'Comprendre la structure d’une récurrence et en mener les étapes clés', notions: ['recurrence'], dimensions: SCI, items: seance('seance-maths-suites-recurrence', 'q-decouverte', 'q-hypothese', 'q-ordre', 'q-modele', 'q-completer', 'q-fausse-preuve', 'q-div-calcul', 'q-div-conclure', 'q-suite-calcul', 'q-suite-conclure', 't-verif-1', 't-verif-2', 't-init-1', 't-init-2', 't-fausse-2', 't-hyp-1', 't-hyp-2', 't-her-1', 't-her-2', 't-ordre-2', 't-completer-2', 't-div-2', 't-suite-2', 'v-decouverte', 'v-hypothese', 'v-ordre', 'v-modele', 'v-completer', 'v-fausse-preuve', 'v-div-calcul', 'v-div-conclure', 'v-suite-calcul', 'v-suite-conclure'), uneReussiteParQuestion: true, lesson: { id: 'maths-suites', section: 4 } },
      { id: 'maths.suites.o5', label: 'Déterminer la limite d’une suite', notions: ['limite-suite'], dimensions: SCI, items: [...q(SUITES, 'q2', 'q5'), ...seance('seance-maths-suites-convergence', 'q-qn', 'q-thm', 'q-qn-neg', 'q-gendarmes', 'q-limite-calc', 'q-majorant', 'q-pb-converge', 'q-pb-limite', 'v-qn', 'v-thm', 'v-qn-neg', 'v-gendarmes', 'v-limite-calc', 'v-majorant', 'v-pb-converge', 'v-pb-limite', 't-majorant', 't-qn')], lesson: { id: 'maths-suites', section: 5 } },
      { id: 'maths.suites.o7', label: 'Étudier une suite définie par une fonction', notions: ['limite-suite'], dimensions: SCI, items: seance('seance-maths-suites-recurrentes', 'q-calcul-termes', 'q-methode', 'q-sens', 'q-fixe-thm', 'q-pb-u1', 'q-pb-intervalle', 'q-pb-sens', 'q-pb-candidats', 'v-calcul-termes', 'v-methode', 'v-sens', 'v-fixe-thm', 'v-pb-u1', 'v-pb-intervalle', 'v-pb-sens', 'v-pb-candidats', 't-tri', 't-sens'), competencies: ['maths.suites.limite'], lesson: { id: 'maths-suites', section: 6 } },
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
  'physique/mesures': {
    description: 'Exprimer une mesure dans les unités du Système international, repérer les erreurs de mesure et écrire un résultat avec son incertitude.',
    source: FROM_SEANCES,
    review: 'pending',
    objectives: [
      { id: 'physique.mesures.o1', label: 'Utiliser les unités SI : unités de base, conversions, homogénéité', notions: ['incertitudes'], dimensions: SCI, items: evalueesDe(SEANCE_PHYSIQUE_MESURES_UNITES_SI), competencies: ['physique.mesures.resultat'], lesson: { id: 'physique-mesures', section: 0 } },
      { id: 'physique.mesures.o2', label: 'Distinguer erreur aléatoire et erreur systématique, et corriger un décalage', notions: ['incertitudes'], dimensions: SCI, items: evalueesDe(SEANCE_PHYSIQUE_MESURES_ERREURS), competencies: ['physique.mesures.resultat'], lesson: { id: 'physique-mesures', section: 1 } },
      { id: 'physique.mesures.o3', label: 'Évaluer une incertitude de type A ou de type B', notions: ['incertitudes'], dimensions: SCI, items: evalueesDe(SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB), competencies: ['physique.mesures.resultat'], lesson: { id: 'physique-mesures', section: 2 } },
      { id: 'physique.mesures.o4', label: 'Écrire un résultat avec son incertitude élargie et le comparer à une référence', notions: ['incertitudes'], dimensions: SCI, items: evalueesDe(SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES), competencies: ['physique.mesures.resultat'], lesson: { id: 'physique-mesures', section: 2 } },
      { id: 'physique.mesures.o5', label: 'Utiliser les chiffres significatifs', notions: ['incertitudes'], dimensions: SCI, items: evalueesDe(SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS), competencies: ['physique.mesures.resultat'], lesson: { id: 'physique-mesures', section: 3 } },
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
      // Séance pilote du professeur adaptatif (content/seances/maths-complexes-i.ts) : questions évaluées et transferts.
      { id: 'maths.complexes.o0', label: 'Calculer avec i et lire la forme algébrique', notions: ['forme-algebrique'], dimensions: SCI, items: seance('seance-maths-complexes-i', 'q-pourquoi', 'q-i2', 'q-3i-carre', 'q-i4', 'q-i5', 'q-im-3-4i', 'q-re-2i-7', 'q-im-5', 'q-classer', 'q-equation', 't-carre-negatif', 't-carre-negatif-2', 't-i-carre', 't-i-carre-2', 't-puissance', 't-puissance-2', 't-signe', 't-signe-2', 't-cycle', 't-cycle-2', 't-im', 't-im-2', 't-ordre', 't-ordre-2', 't-reel', 't-reel-2', 't-carre-negatif-3', 't-i-carre-3', 't-puissance-3', 't-puissance-4', 't-cycle-3', 't-reel-3', 't-classer-2', 't-equation-2', 'v-pourquoi', 'v-i2', 'v-3i-carre', 'v-i4', 'v-i5', 'v-im-3-4i', 'v-re-2i-7', 'v-im-5', 'v-classer', 'v-equation'), competencies: ['maths.complexes.algebrique'] },
      { id: 'maths.complexes.o1', label: 'Passer de la forme algébrique à la forme exponentielle', notions: ['forme-algebrique', 'forme-exponentielle'], dimensions: SCI, items: q('quiz-maths-complexes-1', 'q1', 'q2', 'q3'), competencies: ['maths.complexes.forme'], travailleDans: ['maths.complexes.o4', 'maths.complexes.o5', 'maths.complexes.o6'] },
      { id: 'maths.complexes.o2', label: 'Résoudre une équation dans ℂ', notions: ['equations-complexes'], dimensions: SCI, items: q('quiz-maths-complexes-1', 'q4'), competencies: ['maths.complexes.equation'], travailleDans: ['maths.complexes.o9', 'maths.complexes.o8'] },
      { id: 'maths.complexes.o3', label: 'Utiliser le conjugué d’un nombre complexe', notions: ['forme-algebrique'], dimensions: SCI, items: seance('seance-maths-cplx-conjugue', 'q-definition', 'q-regle', 'q-somme', 'q-produit', 'q-quotient', 'q-pb-nature', 'q-pb-equation', 'v-definition', 'v-regle', 'v-somme', 'v-produit', 'v-quotient', 'v-pb-nature', 'v-pb-equation', 't-signe', 't-produit'), competencies: ['maths.complexes.algebrique'], lesson: { id: 'maths-complexes', section: 0 } },
      { id: 'maths.complexes.o4', label: 'Calculer un module et l’interpréter comme une distance', notions: ['forme-exponentielle'], dimensions: SCI, items: seance('seance-maths-cplx-module', 'q-definition', 'q-regle', 'q-sens', 'q-calcul', 'q-somme', 'q-pb-longueur', 'q-pb-triangle', 'v-definition', 'v-regle', 'v-sens', 'v-calcul', 'v-somme', 'v-pb-longueur', 'v-pb-triangle', 't-racine', 't-somme'), competencies: ['maths.complexes.forme'], lesson: { id: 'maths-complexes', section: 1 } },
      { id: 'maths.complexes.o5', label: 'Trouver un argument d’un nombre complexe', notions: ['forme-exponentielle'], dimensions: SCI, items: seance('seance-maths-cplx-argument', 'q-definition', 'q-formules', 'q-lecture', 'q-calcul', 'q-produit', 'q-pb-quadrant', 'q-pb-argument', 'v-definition', 'v-formules', 'v-lecture', 'v-calcul', 'v-produit', 'v-pb-quadrant', 'v-pb-argument', 't-quadrant', 't-produit'), competencies: ['maths.complexes.forme'], lesson: { id: 'maths-complexes', section: 1 } },
      { id: 'maths.complexes.o6', label: 'Calculer avec la forme exponentielle', notions: ['forme-exponentielle'], dimensions: SCI, items: seance('seance-maths-cplx-formes', 'q-definition', 'q-ecrire', 'q-negatif', 'q-convertir', 'q-produit', 'q-puissance', 'q-pb-forme', 'q-pb-puissance', 'v-definition', 'v-ecrire', 'v-negatif', 'v-convertir', 'v-produit', 'v-puissance', 'v-pb-forme', 'v-pb-puissance', 't-negatif', 't-puissance'), competencies: ['maths.complexes.forme'], lesson: { id: 'maths-complexes', section: 2 } },
      { id: 'maths.complexes.o7', label: 'Linéariser avec les formules d’Euler', notions: ['forme-exponentielle'], dimensions: SCI, items: seance('seance-maths-cplx-moivre-euler', 'q-euler', 'q-moivre', 'q-methode', 'q-cos2', 'q-sin2', 'q-etape', 'q-cos3', 'v-euler', 'v-moivre', 'v-methode', 'v-cos2', 'v-sin2', 'v-etape', 'v-cos3', 't-euler', 't-binome'), competencies: ['maths.complexes.forme'], lesson: { id: 'maths-complexes', section: 2 } },
      { id: 'maths.complexes.o8', label: 'Trouver les racines n-ièmes d’un nombre complexe', notions: ['equations-complexes'], dimensions: SCI, items: seance('seance-maths-cplx-racines', 'q-nombre', 'q-formule', 'q-figure', 'q-somme', 'q-module', 'q-argument', 'q-pb-nombre', 'q-pb-racine', 'v-nombre', 'v-formule', 'v-figure', 'v-somme', 'v-module', 'v-argument', 'v-pb-nombre', 'v-pb-racine', 't-nombre', 't-module'), competencies: ['maths.complexes.equation'], lesson: { id: 'maths-complexes', section: 3 } },
      { id: 'maths.complexes.o9', label: 'Résoudre une équation du second degré dans ℂ', notions: ['equations-complexes'], dimensions: SCI, items: seance('seance-maths-cplx-equations', 'q-methode', 'q-formule', 'q-delta', 'q-resoudre', 'q-conjuguees', 'q-racine', 'q-pb-delta', 'q-pb-solution', 'v-methode', 'v-formule', 'v-delta', 'v-resoudre', 'v-conjuguees', 'v-racine', 'v-pb-delta', 'v-pb-solution', 't-delta', 't-signes'), competencies: ['maths.complexes.equation'], lesson: { id: 'maths-complexes', section: 3 } },
      { id: 'maths.complexes.o10', label: 'Reconnaître une transformation par son écriture complexe', notions: ['forme-exponentielle'], dimensions: SCI, items: seance('seance-maths-cplx-transformations', 'q-translation', 'q-rotation', 'q-reconnaitre', 'q-image', 'q-point-fixe', 'q-pb-nature', 'q-pb-image', 'v-translation', 'v-rotation', 'v-reconnaitre', 'v-image', 'v-point-fixe', 'v-pb-nature', 'v-pb-image', 't-centre', 't-nature'), competencies: ['maths.complexes.forme'], lesson: { id: 'maths-complexes', section: 4 } },
    ],
  },
  'maths/derivation': {
    description: 'Calculer des dérivées et les utiliser pour étudier les variations d’une fonction.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séance pilote M1-2 (content/seances/maths-derivation-nombre-derive.ts) : le nombre dérivé, du sens au calcul.
      { id: 'maths.derivation.o0', label: 'Comprendre le nombre dérivé, le calculer par la définition et l’utiliser', notions: ['derivee', 'tangente'], dimensions: SCI, items: seance('seance-maths-derivation-nombre-derive', 'q-taux', 'q-secante', 'q-definition', 'q-simplifier', 'q-limite', 'q-lecture', 'q-tangente', 'q-derivabilite', 'q-vitesse', 'q-inverse', 'v-taux', 'v-secante', 'v-definition', 'v-simplifier', 'v-limite', 'v-lecture', 'v-tangente', 'v-derivabilite', 'v-vitesse', 'v-inverse', 't-pente', 't-taux-2', 't-moyenne', 't-instant', 't-valeur', 't-tangente-point', 't-tangente-2', 't-approx', 't-limite-2', 't-inverse-2', 't-deriv-2', 't-lien'), competencies: ['maths.derivation.nombre-derive'], lesson: { id: 'maths-derivation', section: 0 } },
      { id: 'maths.derivation.o1', label: 'Connaître les dérivées usuelles et les règles de calcul', notions: ['derivee'], dimensions: SCI, items: q('cards-maths-derivees', 'c1', 'c2', 'c3', 'c4', 'c5'), competencies: ['maths.derivation.calcul'], travailleDans: ['maths.derivation.o4', 'maths.derivation.o3'] },
      { id: 'maths.derivation.o2', label: 'Étudier les variations d’une fonction', notions: ['derivee', 'etude-fonction'], dimensions: SCI, competencies: ['maths.derivation.variations'], travailleDans: ['maths.derivation.o6'] },
      { id: 'maths.derivation.o3', label: 'Calculer des dérivées successives, étudier la convexité', notions: ['derivee'], dimensions: SCI, items: seance('seance-maths-derivation-successives', 'q-definition', 'q-seconde', 'q-nieme', 'q-cycle', 'q-convexe', 'q-inflexion', 'q-pb-seconde', 'q-pb-compter', 'v-definition', 'v-seconde', 'v-nieme', 'v-cycle', 'v-convexe', 'v-inflexion', 'v-pb-seconde', 'v-pb-compter', 't-inflexion', 't-coefficient'), competencies: ['maths.derivation.calcul'], lesson: { id: 'maths-derivation', section: 2 } },
      { id: 'maths.derivation.o4', label: 'Dériver une composée et une réciproque', notions: ['derivee'], dimensions: SCI, items: seance('seance-maths-derivation-composee', 'q-formule', 'q-usuelle', 'q-trigo', 'q-puissance', 'q-racine', 'q-reciproque', 'q-pb-antecedent', 'q-pb-derivee', 'v-formule', 'v-usuelle', 'v-trigo', 'v-puissance', 'v-racine', 'v-reciproque', 'v-pb-antecedent', 'v-pb-derivee', 't-u-prime', 't-point'), competencies: ['maths.derivation.calcul'], lesson: { id: 'maths-derivation', section: 1 } },
      { id: 'maths.derivation.o5', label: 'Appliquer les accroissements finis', notions: ['derivee'], dimensions: SCI, items: seance('seance-maths-derivation-accroissements', 'q-taf', 'q-hyp', 'q-c', 'q-iaf', 'q-sin', 'q-borne', 'q-pb-majorant', 'q-pb-encadrer', 'v-taf', 'v-hyp', 'v-c', 'v-iaf', 'v-sin', 'v-borne', 'v-pb-majorant', 'v-pb-encadrer', 't-milieu', 't-ponctuelle'), competencies: ['maths.derivation.calcul'], lesson: { id: 'maths-derivation', section: 1 } },
      { id: 'maths.derivation.o6', label: 'Étudier une fonction pour la représenter', notions: ['etude-fonction'], dimensions: SCI, items: seance('seance-maths-derivation-representation', 'q-plan', 'q-signe', 'q-extremum', 'q-cubique', 'q-plat', 'q-pb-derivee', 'q-pb-max', 'q-pb-inflexion', 'v-plan', 'v-extremum', 'v-signe', 'v-cubique', 'v-plat', 'v-pb-derivee', 'v-pb-max', 'v-pb-inflexion', 't-changement', 't-signe-f'), competencies: ['maths.derivation.variations'], lesson: { id: 'maths-derivation', section: 3 } },
    ],
  },
  'maths/integrales': {
    description: 'Calculer des primitives et des intégrales, et s’en servir pour des aires.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séance pilote M1-3 (content/seances/maths-integrales-parties.ts) : l'intégration par parties.
      { id: 'maths.integrales.o0', label: 'Choisir et mener une intégration par parties', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-parties', 'q-produit', 'q-formule', 'q-methode', 'q-choix-u', 'q-calcul-1', 'q-etape', 'q-crochet', 'q-fin', 'q-calcul-2', 'q-primitive', 'v-produit', 'v-formule', 'v-methode', 'v-choix-u', 'v-calcul-1', 'v-etape', 'v-crochet', 'v-fin', 'v-calcul-2', 'v-primitive', 't-roles', 't-methode-2', 't-choix-2', 't-sin', 't-exp-neg', 't-ln', 't-double', 't-crochet-2', 't-primitive-2'), competencies: ['maths.integrales.parties'], lesson: { id: 'maths-integrales', section: 2 } },
      { id: 'maths.integrales.o1', label: 'Trouver une primitive', notions: ['primitives'], dimensions: SCI, items: seance('seance-maths-integrales-primitives', 'q-def', 'q-usuelle', 'q-constante', 'q-puissance', 'q-inverse', 'q-composee', 'q-pb-condition', 'q-pb-valeur', 'v-def', 'v-usuelle', 'v-constante', 'v-puissance', 'v-inverse', 'v-composee', 'v-pb-condition', 'v-pb-valeur', 't-puissance', 't-facteur'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 0 } },
      { id: 'maths.integrales.o2', label: 'Calculer une intégrale', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-calcul', 'q-def', 'q-bornes-egales', 'q-calcul', 'q-calcul-2', 'q-pb-primitive', 'q-pb-valeur', 'q-signe', 'q-fonction', 'v-def', 'v-bornes-egales', 'v-calcul', 'v-calcul-2', 'v-pb-primitive', 'v-pb-valeur', 'v-signe', 'v-fonction', 't-inverse', 't-avec-f'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 1 } },
      { id: 'maths.integrales.o3', label: 'Utiliser la relation de Chasles', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-chasles', 'q-def', 'q-inverser', 'q-ordre', 'q-combiner', 'q-raccord', 'q-abs', 'q-pb-morceau', 'q-pb-total', 'v-def', 'v-inverser', 'v-ordre', 'v-combiner', 'v-raccord', 'v-abs', 'v-pb-morceau', 'v-pb-total', 't-raccord', 't-abs'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 1 } },
      { id: 'maths.integrales.o4', label: 'Utiliser la linéarité de l’intégrale', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-linearite', 'q-def', 'q-constante', 'q-pourquoi', 'q-utiliser', 'q-pb-combinaison', 'q-pb-constante', 'q-produit', 'q-decomposer', 'v-def', 'v-constante', 'v-pourquoi', 'v-utiliser', 'v-pb-combinaison', 'v-pb-constante', 'v-produit', 'v-decomposer', 't-produit', 't-constante'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 1 } },
      { id: 'maths.integrales.o5', label: 'Comparer et encadrer une intégrale', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-inegalite-moyenne', 'q-comparaison', 'q-comparer', 'q-ordre', 'q-enonce', 'q-extremums', 'q-encadrer', 'q-pb-min', 'q-pb-max', 'v-comparaison', 'v-comparer', 'v-ordre', 'v-enonce', 'v-extremums', 'v-encadrer', 'v-pb-min', 'v-pb-max', 't-longueur', 't-extremums'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 1 } },
      { id: 'maths.integrales.o6', label: 'Calculer une valeur moyenne', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-valeur-moyenne', 'q-def', 'q-constante', 'q-interpretation', 'q-calcul', 'q-calcul-2', 'q-bornes', 'q-pb-integrale', 'q-pb-moyenne', 'v-def', 'v-constante', 'v-interpretation', 'v-calcul', 'v-calcul-2', 'v-bornes', 'v-pb-integrale', 'v-pb-moyenne', 't-division', 't-bornes'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 1 } },
      { id: 'maths.integrales.o7', label: 'Changer de variable affine', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-changement-variable', 'q-formule', 'q-pourquoi', 'q-primitive', 'q-dx', 'q-bornes-regle', 'q-calcul', 'q-pb-bornes', 'q-pb-valeur', 'v-formule', 'v-pourquoi', 'v-primitive', 'v-dx', 'v-bornes-regle', 'v-calcul', 'v-pb-bornes', 'v-pb-valeur', 't-facteur', 't-bornes'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 1 } },
      { id: 'maths.integrales.o8', label: 'Calculer des aires et des volumes', notions: ['integrale'], dimensions: SCI, items: seance('seance-maths-integrales-aires-volumes', 'q-aire-formule', 'q-negative', 'q-entre-courbes', 'q-unite', 'q-pb-morceau', 'q-pb-aire', 'q-volume-formule', 'q-volume', 'v-aire-formule', 'v-negative', 'v-entre-courbes', 'v-unite', 'v-pb-morceau', 'v-pb-aire', 'v-volume-formule', 'v-volume', 't-aire', 't-volume'), competencies: ['maths.integrales.calcul'], lesson: { id: 'maths-integrales', section: 3 } },
    ],
  },
  'maths/coniques': {
    description: 'Reconnaître une conique et en lire, calculer et utiliser les éléments caractéristiques.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séance pilote M1-4 (content/seances/maths-coniques-elements.ts) : les éléments caractéristiques d'une conique.
      { id: 'maths.coniques.o0', label: 'Lire et calculer les éléments caractéristiques d’une conique', notions: ['coniques'], dimensions: SCI, items: seance('seance-maths-coniques-elements', 'q-type', 'q-lire-ellipse', 'q-c-ellipse', 'q-excentricite', 'q-c-hyperbole', 'q-asymptote', 'q-lire-hyperbole', 'q-parabole', 'q-pb-hauteur', 'q-pb-foyers', 'v-type', 'v-lire-ellipse', 'v-c-ellipse', 'v-excentricite', 'v-c-hyperbole', 'v-asymptote', 'v-lire-hyperbole', 'v-parabole', 'v-pb-hauteur', 'v-pb-foyers', 't-def', 't-foyer-2', 't-c-2', 't-excentricite-2', 't-asymptote-2', 't-parabole-2', 't-directrice', 't-antenne'), competencies: ['maths.coniques.elements'], lesson: { id: 'maths-coniques', section: 2 } },
      { id: 'maths.coniques.o1', label: 'Utiliser foyer, directrice et excentricité', notions: ['coniques'], dimensions: SCI, items: seance('seance-maths-coniques-foyer-directrice', 'q-definition', 'q-nature', 'q-axe', 'q-parabole', 'q-pb-e', 'q-pb-type', 'q-pb-mf', 'q-pb-sommet', 'v-definition', 'v-nature', 'v-axe', 'v-parabole', 'v-pb-e', 'v-pb-type', 'v-pb-mf', 'v-pb-sommet', 't-nature', 't-inverse'), competencies: ['maths.coniques.elements'], lesson: { id: 'maths-coniques', section: 0 } },
      { id: 'maths.coniques.o2', label: 'Utiliser la définition bifocale', notions: ['coniques'], dimensions: SCI, items: seance('seance-maths-coniques-bifocale', 'q-ellipse', 'q-hyperbole', 'q-focale', 'q-jardinier', 'q-pb-somme', 'q-pb-autre', 'q-pb-distance', 'q-pb-hyper', 'v-ellipse', 'v-hyperbole', 'v-focale', 'v-jardinier', 'v-pb-somme', 'v-pb-autre', 'v-pb-distance', 'v-pb-hyper', 't-deux-a', 't-somme'), competencies: ['maths.coniques.elements'], lesson: { id: 'maths-coniques', section: 2 } },
      { id: 'maths.coniques.o3', label: 'Reconnaître une conique par son équation', notions: ['coniques'], dimensions: SCI, items: seance('seance-maths-coniques-equations-reduites', 'q-ellipse', 'q-parabole', 'q-signes', 'q-carre', 'q-pb-constante', 'q-pb-centre', 'q-pb-nature', 'q-pb-a', 'v-ellipse', 'v-parabole', 'v-signes', 'v-carre', 'v-pb-constante', 'v-pb-centre', 'v-pb-nature', 'v-pb-a', 't-carre', 't-signes'), competencies: ['maths.coniques.elements'], lesson: { id: 'maths-coniques', section: 4 } },
      { id: 'maths.coniques.o4', label: 'Écrire la tangente à une conique', notions: ['coniques'], dimensions: SCI, items: seance('seance-maths-coniques-tangente', 'q-formule', 'q-regle', 'q-sommet', 'q-contact', 'q-pb-pente', 'q-pb-ordonnee', 'q-hyper', 'q-parabole', 'v-formule', 'v-regle', 'v-sommet', 'v-contact', 'v-pb-pente', 'v-pb-ordonnee', 'v-hyper', 'v-parabole', 't-signe', 't-2p'), competencies: ['maths.coniques.elements'] },
      { id: 'maths.coniques.o5', label: 'Utiliser une représentation paramétrique', notions: ['coniques'], dimensions: SCI, items: seance('seance-maths-coniques-parametrique', 'q-ellipse', 'q-parabole', 'q-elimination', 'q-angle', 'q-pb-x', 'q-pb-y', 'q-pb-reconnaitre', 'q-pb-polaire', 'v-ellipse', 'v-parabole', 'v-elimination', 'v-angle', 'v-pb-x', 'v-pb-y', 'v-pb-reconnaitre', 'v-pb-polaire', 't-axes', 't-angle'), competencies: ['maths.coniques.elements'] },
    ],
  },
  'maths/graphes': {
    description: 'Décrire un graphe, reconnaître une chaîne eulérienne et déterminer un plus court chemin.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séance pilote M1-5 (content/seances/maths-graphes-dijkstra.ts) : l'algorithme de Dijkstra.
      { id: 'maths.graphes.o0', label: 'Déterminer un plus court chemin avec l’algorithme de Dijkstra', notions: ['graphes'], dimensions: SCI, items: seance('seance-maths-graphes-dijkstra', 'q-ordre', 'q-premier', 'q-maj-b', 'q-maj-d', 'q-distance', 'q-chemin', 'q-pourquoi', 'q-pb-provisoire', 'q-pb-distance', 'v-ordre', 'v-premier', 'v-maj-b', 'v-maj-d', 'v-distance', 'v-chemin', 'v-pourquoi', 'v-pb-provisoire', 'v-pb-distance', 't-condition', 't-maj', 't-poids', 't-raccourci', 't-glouton'), competencies: ['maths.graphes.dijkstra'], lesson: { id: 'maths-graphes', section: 3 } },
      { id: 'maths.graphes.o1', label: 'Décrire un graphe', notions: ['graphes'], dimensions: SCI, items: seance('seance-maths-graphes-vocabulaire', 'q-degre-def', 'q-pb-degre', 'q-pb-chaine', 'q-connexe', 'q-poignees', 'q-impairs', 'q-aretes', 'q-complet', 'v-degre-def', 'v-pb-degre', 'v-pb-chaine', 'v-connexe', 'v-poignees', 'v-impairs', 'v-aretes', 'v-complet', 't-poignees', 't-longueur'), competencies: ['maths.graphes.euler'], lesson: { id: 'maths-graphes', section: 0 } },
      { id: 'maths.graphes.o2', label: 'Utiliser la matrice d’adjacence', notions: ['graphes'], dimensions: SCI, items: seance('seance-maths-graphes-matrice', 'q-definition', 'q-symetrique', 'q-ligne', 'q-pb-degre', 'q-sens', 'q-puissance', 'q-pb-carre', 'q-pb-chaines', 'v-definition', 'v-symetrique', 'v-ligne', 'v-pb-degre', 'v-sens', 'v-puissance', 'v-pb-carre', 'v-pb-chaines', 't-carre', 't-sens'), competencies: ['maths.graphes.euler'], lesson: { id: 'maths-graphes', section: 1 } },
      { id: 'maths.graphes.o3', label: 'Reconnaître une chaîne ou un cycle eulérien', notions: ['graphes'], dimensions: SCI, items: seance('seance-maths-graphes-euler', 'q-definition', 'q-theoreme', 'q-pb-impairs', 'q-pb-conclusion', 'q-extremites', 'q-connexe', 'q-liste', 'q-ajout', 'v-definition', 'v-theoreme', 'v-pb-impairs', 'v-pb-conclusion', 'v-extremites', 'v-connexe', 'v-liste', 'v-ajout', 't-aretes', 't-cas'), competencies: ['maths.graphes.euler'], lesson: { id: 'maths-graphes', section: 2 } },
    ],
  },
  'maths/statistiques': {
    description: 'Lire un nuage de points, calculer les indicateurs d’une série double et interpréter un ajustement affine.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séance pilote M1-6 (content/seances/maths-statistiques-ajustement.ts) : nuage de points et ajustement affine.
      { id: 'maths.statistiques.o0', label: 'Calculer et interpréter un ajustement affine', notions: ['serie-double', 'ajustement'], dimensions: SCI, items: seance('seance-maths-statistiques-ajustement', 'q-lire', 'q-variance', 'q-covariance', 'q-formule', 'q-a', 'q-b', 'q-estimation', 'q-r', 'q-sens-r', 'q-extrapolation', 'v-lire', 'v-variance', 'v-covariance', 'v-formule', 'v-a', 'v-b', 'v-estimation', 'v-r', 'v-sens-r', 'v-extrapolation', 't-alt-variance', 't-alt-a', 't-alt-estimation', 't-prix-cov', 't-prix-conclusion', 't-prix-cause'), competencies: ['maths.stats.ajustement'], lesson: { id: 'maths-statistiques', section: 2 } },
      { id: 'maths.statistiques.o1', label: 'Lire et décrire un nuage de points', notions: ['serie-double'], dimensions: SCI, items: seance('seance-maths-statistiques-nuage', 'q-definition', 'q-point', 'q-lire', 'q-placer', 'q-sens', 'q-forme', 'q-pb-combien', 'q-pb-entre', 'v-definition', 'v-point', 'v-lire', 'v-placer', 'v-sens', 'v-forme', 'v-pb-combien', 'v-pb-entre', 't-axes', 't-tendance'), competencies: ['maths.stats.ajustement'], lesson: { id: 'maths-statistiques', section: 0 } },
      { id: 'maths.statistiques.o2', label: 'Calculer et utiliser le point moyen', notions: ['serie-double'], dimensions: SCI, items: seance('seance-maths-statistiques-point-moyen', 'q-definition', 'q-calcul', 'q-dans-nuage', 'q-translation', 'q-pb-x', 'q-pb-y', 'q-droite', 'q-ordonnee', 'v-definition', 'v-calcul', 'v-dans-nuage', 'v-translation', 'v-pb-x', 'v-pb-y', 'v-droite', 'v-ordonnee', 't-ponderee', 't-milieu'), competencies: ['maths.stats.ajustement'], lesson: { id: 'maths-statistiques', section: 0 } },
      { id: 'maths.statistiques.o3', label: 'Calculer et interpréter une covariance', notions: ['ajustement'], dimensions: SCI, items: seance('seance-maths-statistiques-covariance', 'q-formule', 'q-variance', 'q-pb-produits', 'q-pb-cov', 'q-calcul', 'q-signe', 'q-translation', 'q-effectifs', 'v-formule', 'v-variance', 'v-pb-produits', 'v-pb-cov', 'v-calcul', 'v-signe', 'v-translation', 'v-effectifs', 't-produit', 't-division'), competencies: ['maths.stats.ajustement'], lesson: { id: 'maths-statistiques', section: 1 } },
      { id: 'maths.statistiques.o4', label: 'Calculer et interpréter le coefficient de corrélation', notions: ['ajustement'], dimensions: SCI, items: seance('seance-maths-statistiques-correlation', 'q-formule', 'q-bornes', 'q-calcul', 'q-pb-r', 'q-signe', 'q-qualite', 'q-pb-conclusion', 'q-cause', 'v-formule', 'v-bornes', 'v-calcul', 'v-pb-r', 'v-signe', 'v-qualite', 'v-pb-conclusion', 'v-cause', 't-variances', 't-cause'), competencies: ['maths.stats.ajustement'], lesson: { id: 'maths-statistiques', section: 2 } },
    ],
  },
  'maths/arithmetique': {
    description: 'Raisonner sur les entiers : divisibilité, division euclidienne, congruences, PGCD, nombres premiers et équations diophantiennes.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.arithmetique.o1', label: 'Utiliser la divisibilité dans ℤ', notions: ['pgcd'], dimensions: SCI, items: seance('seance-maths-arith-divisibilite', 'q-definition', 'q-reconnaitre', 'q-compter', 'q-combinaison', 'q-pb-nombre', 'q-pb-plus-petit', 'v-definition', 'v-reconnaitre', 'v-compter', 'v-combinaison', 'v-pb-nombre', 'v-pb-plus-petit', 't-multiple', 't-notation', 't-premier'), competencies: ['maths.arith.congruence'], lesson: { id: 'maths-arithmetique', section: 0 } },
      { id: 'maths.arithmetique.o2', label: 'Écrire et utiliser la division euclidienne', notions: ['pgcd'], dimensions: SCI, items: seance('seance-maths-arith-division-euclidienne', 'q-condition', 'q-reconnaitre', 'q-quotient', 'q-reste-negatif', 'q-pb-reste', 'q-pb-jour', 'v-condition', 'v-reconnaitre', 'v-quotient', 'v-reste-negatif', 'v-pb-reste', 'v-pb-heure', 'q-pb-jour-bis', 't-quotient-negatif', 't-reste-trop-grand'), competencies: ['maths.arith.congruence'], lesson: { id: 'maths-arithmetique', section: 0 } },
      { id: 'maths.arithmetique.o3', label: 'Écrire un entier en base 2 et en base 10', notions: ['pgcd'], dimensions: SCI, items: seance('seance-maths-arith-numeration', 'q-poids', 'q-methode', 'q-vers-decimal', 'q-etape', 'q-vers-binaire', 'q-base-5', 'v-poids', 'v-methode', 'v-vers-decimal', 'v-etape', 'v-vers-binaire', 'v-base-3', 't-restes', 't-poids'), competencies: ['maths.arith.congruence'], lesson: { id: 'maths-arithmetique', section: 1 } },
      { id: 'maths.arithmetique.o4', label: 'Calculer avec les congruences', notions: ['congruences'], dimensions: SCI, items: seance('seance-maths-arith-congruences', 'q-definition', 'q-reconnaitre', 'q-somme', 'q-puissance', 'q-division', 'q-pb-cas', 'q-pb-calcul', 'v-definition', 'v-reconnaitre', 'v-somme', 'v-puissance', 'v-division', 'v-pb-cas', 'v-pb-calcul', 't-exposant', 't-division'), competencies: ['maths.arith.congruence'], lesson: { id: 'maths-arithmetique', section: 2 } },
      { id: 'maths.arithmetique.o5', label: 'Calculer un PGCD et un PPCM', notions: ['pgcd'], dimensions: SCI, items: seance('seance-maths-arith-pgcd', 'q-relation', 'q-methode', 'q-etape', 'q-pgcd', 'q-ppcm', 'q-pb-cote', 'q-pb-nombre', 'v-relation', 'v-methode', 'v-etape', 'v-pgcd', 'v-ppcm', 'v-pb-bouquets', 'v-pb-fleurs', 't-dernier-reste', 't-ppcm'), competencies: ['maths.arith.bezout'], lesson: { id: 'maths-arithmetique', section: 3 } },
      { id: 'maths.arithmetique.o6', label: 'Utiliser les théorèmes de Bézout et de Gauss', notions: ['bezout'], dimensions: SCI, items: seance('seance-maths-arith-bezout-gauss', 'q-bezout', 'q-conclure', 'q-reciproque', 'q-remonter', 'q-gauss', 'q-gauss-piege', 'q-pb-gauss', 'q-pb-n', 'v-bezout', 'v-conclure', 'v-reciproque', 'v-remonter', 'v-gauss', 'v-gauss-piege', 'v-pb-gauss', 'v-pb-n', 't-gauss', 't-bezout'), competencies: ['maths.arith.bezout'], lesson: { id: 'maths-arithmetique', section: 3 } },
      { id: 'maths.arithmetique.o7', label: 'Reconnaître un nombre premier', notions: ['pgcd'], dimensions: SCI, items: seance('seance-maths-arith-premiers', 'q-definition', 'q-reconnaitre', 'q-borne', 'q-test', 'q-pb-arret', 'q-pb-compte', 'v-definition', 'v-reconnaitre', 'v-borne', 'v-test', 'v-pb-arret', 'v-pb-compte', 't-un', 't-apparence'), competencies: ['maths.arith.bezout'], lesson: { id: 'maths-arithmetique', section: 4 } },
      { id: 'maths.arithmetique.o8', label: 'Décomposer en facteurs premiers et s’en servir', notions: ['pgcd'], dimensions: SCI, items: seance('seance-maths-arith-decomposition', 'q-theoreme', 'q-reconnaitre', 'q-diviseur', 'q-compter', 'q-pgcd', 'q-pb-exposant', 'q-pb-nombre', 'v-theoreme', 'v-reconnaitre', 'v-diviseur', 'v-compter', 'v-pgcd', 'v-pb-exposant', 'v-pb-nombre', 't-non-premier', 't-diviseurs'), competencies: ['maths.arith.bezout'], lesson: { id: 'maths-arithmetique', section: 4 } },
      { id: 'maths.arithmetique.o9', label: 'Utiliser le petit théorème de Fermat', notions: ['congruences'], dimensions: SCI, items: seance('seance-maths-arith-fermat', 'q-enonce', 'q-hypothese', 'q-reconnaitre', 'q-reste', 'q-reste2', 'q-pb-direct', 'q-pb-reste', 'v-enonce', 'v-hypothese', 'v-reconnaitre', 'v-reste', 'v-reste2', 'v-pb-direct', 'v-pb-reste', 't-hypotheses', 't-exposant'), competencies: ['maths.arith.congruence'], lesson: { id: 'maths-arithmetique', section: 4 } },
      { id: 'maths.arithmetique.o10', label: 'Résoudre une équation diophantienne ax + by = c', notions: ['bezout'], dimensions: SCI, items: seance('seance-maths-arith-diophantiennes', 'q-existence', 'q-methode', 'q-particuliere', 'q-forme', 'q-encadree', 'q-compter', 'q-pb-solution', 'q-pb-nombre', 'v-existence', 'v-methode', 'v-particuliere', 'v-forme', 'v-encadree', 'v-compter', 'v-pb-solution', 'v-pb-nombre', 't-echange', 't-pgcd'), competencies: ['maths.arith.bezout'], lesson: { id: 'maths-arithmetique', section: 5 } },
    ],
  },
  'maths/espaces-vectoriels': {
    description: 'Reconnaître les structures d’espace vectoriel, travailler avec des familles de vecteurs et des bases, étudier des applications linéaires et leurs matrices.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.espaces-vectoriels.o1', label: 'Reconnaître un espace vectoriel et calculer des combinaisons linéaires', notions: ['espace-vectoriel'], dimensions: SCI, items: seance('seance-maths-ev-structure', 'q-definition', 'q-exemples', 'q-nul', 'q-combinaison', 'q-fonctions', 'q-pb-nul', 'q-pb-somme', 'v-definition', 'v-exemples', 'v-nul', 'v-combinaison', 'v-fonctions', 'v-pb-nul', 'v-pb-somme', 't-nul', 't-operations'), competencies: ['maths.ev.base'], lesson: { id: 'maths-espaces-vectoriels', section: 0 } },
      { id: 'maths.espaces-vectoriels.o2', label: 'Reconnaître et décrire un sous-espace vectoriel', notions: ['espace-vectoriel'], dimensions: SCI, items: seance('seance-maths-ev-sous-espaces', 'q-definition', 'q-reconnaitre', 'q-preuve', 'q-reunion', 'q-parametre', 'q-appartient', 'q-pb-engendre', 'q-pb-somme', 'v-definition', 'v-reconnaitre', 'v-preuve', 'v-reunion', 'v-parametre', 'v-appartient', 'v-pb-engendre', 'v-pb-somme', 't-reunion', 't-exemple'), competencies: ['maths.ev.base'], lesson: { id: 'maths-espaces-vectoriels', section: 0 } },
      { id: 'maths.espaces-vectoriels.o3', label: 'Distinguer famille libre, génératrice et base', notions: ['espace-vectoriel'], dimensions: SCI, items: seance('seance-maths-ev-familles', 'q-libre', 'q-generatrice', 'q-base', 'q-classer', 'q-cardinal', 'q-parametre', 'q-coordonnees', 'q-pb-base', 'q-pb-coord', 'v-libre', 'v-generatrice', 'v-base', 'v-classer', 'v-cardinal', 'v-parametre', 'v-coordonnees', 'v-pb-base', 'v-pb-coord', 't-libre-generatrice', 't-cardinal'), competencies: ['maths.ev.base'], lesson: { id: 'maths-espaces-vectoriels', section: 1 } },
      { id: 'maths.espaces-vectoriels.o4', label: 'Déterminer la dimension d’un espace ou d’un sous-espace', notions: ['espace-vectoriel'], dimensions: SCI, items: seance('seance-maths-ev-dimension', 'q-definition', 'q-trop', 'q-plan', 'q-polynomes', 'q-droite', 'q-parametres', 'q-pb-dim', 'q-pb-famille', 'v-definition', 'v-trop', 'v-plan', 'v-polynomes', 'v-droite', 'v-parametres', 'v-pb-dim', 'v-pb-famille', 't-ambiant', 't-polynomes'), competencies: ['maths.ev.base'], lesson: { id: 'maths-espaces-vectoriels', section: 1 } },
      { id: 'maths.espaces-vectoriels.o5', label: 'Étudier une application linéaire : noyau, image, rang', notions: ['application-lineaire'], dimensions: SCI, items: seance('seance-maths-ev-applications', 'q-definition', 'q-reconnaitre', 'q-calcul', 'q-injective', 'q-rang', 'q-noyau', 'q-pb-noyau', 'q-pb-image', 'v-definition', 'v-reconnaitre', 'v-injective', 'v-rang', 'v-calcul', 'v-noyau', 'v-pb-noyau', 'v-pb-image', 't-affine', 't-rang'), competencies: ['maths.ev.lineaire'], lesson: { id: 'maths-espaces-vectoriels', section: 2 } },
      { id: 'maths.espaces-vectoriels.o6', label: 'Écrire et utiliser la matrice d’une application linéaire', notions: ['application-lineaire'], dimensions: SCI, items: seance('seance-maths-ev-matrices', 'q-colonnes', 'q-matrice', 'q-image', 'q-ordre', 'q-inversible', 'q-det', 'q-pb-produit', 'q-pb-comparer', 'v-colonnes', 'v-matrice', 'v-image', 'v-ordre', 'v-inversible', 'v-det', 'v-pb-produit', 'v-pb-comparer', 't-lignes', 't-commutatif'), competencies: ['maths.ev.lineaire'], lesson: { id: 'maths-espaces-vectoriels', section: 3 } },
    ],
  },
  'maths/limites': {
    description: 'Calculer des limites, lever les formes indéterminées, interpréter les asymptotes, justifier la continuité et utiliser le théorème des valeurs intermédiaires et la fonction réciproque.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.limites.o1', label: 'Comprendre une limite et connaître les limites de référence', notions: ['limites'], dimensions: SCI, items: seance('seance-maths-limites-reference', 'q-inverse', 'q-exp', 'q-classer', 'q-cote', 'q-somme', 'q-point', 'q-pb-droite', 'q-pb-infini', 'v-inverse', 'v-exp', 'v-classer', 'v-cote', 'v-somme', 'v-point', 'v-pb-droite', 'v-pb-infini', 't-cote', 't-reference'), competencies: ['maths.limites.calcul'], lesson: { id: 'maths-limites', section: 0 } },
      { id: 'maths.limites.o2', label: 'Calculer la limite d’une somme, d’un produit, d’un quotient, d’une composée', notions: ['limites'], dimensions: SCI, items: seance('seance-maths-limites-operations', 'q-somme', 'q-produit', 'q-fi', 'q-quotient', 'q-composee', 'q-calcul', 'q-pb-num', 'q-pb-lim', 'v-somme', 'v-produit', 'v-fi', 'v-quotient', 'v-composee', 'v-calcul', 'v-pb-num', 'v-pb-lim', 't-quotient', 't-signe'), competencies: ['maths.limites.calcul'], lesson: { id: 'maths-limites', section: 0 } },
      { id: 'maths.limites.o3', label: 'Lever une forme indéterminée', notions: ['limites'], dimensions: SCI, items: seance('seance-maths-limites-fi', 'q-reconnaitre', 'q-methode', 'q-moins', 'q-rationnelle', 'q-degres', 'q-zero', 'q-pb-methode', 'q-pb-lim', 'v-reconnaitre', 'v-methode', 'v-moins', 'v-rationnelle', 'v-degres', 'v-zero', 'v-pb-methode', 'v-pb-lim', 't-moins', 't-quotient'), competencies: ['maths.limites.calcul'], lesson: { id: 'maths-limites', section: 0 } },
      { id: 'maths.limites.o4', label: 'Interpréter une limite par une asymptote', notions: ['limites'], dimensions: SCI, items: seance('seance-maths-limites-asymptotes', 'q-verticale', 'q-horizontale', 'q-equation-v', 'q-equation-h', 'q-oblique', 'q-position', 'q-pb-b', 'q-pb-position', 'v-verticale', 'v-horizontale', 'v-equation-v', 'v-equation-h', 'v-oblique', 'v-position', 'v-pb-b', 'v-pb-position', 't-equation', 't-position'), competencies: ['maths.limites.calcul'], lesson: { id: 'maths-limites', section: 2 } },
      { id: 'maths.limites.o5', label: 'Justifier la continuité en un point, raccorder, prolonger', notions: ['continuite'], dimensions: SCI, items: seance('seance-maths-limites-continuite', 'q-definition', 'q-usuelles', 'q-saut', 'q-derivable', 'q-parametre', 'q-prolonger', 'q-pb-limite', 'q-pb-valeur', 'v-definition', 'v-usuelles', 'v-saut', 'v-derivable', 'v-parametre', 'v-prolonger', 'v-pb-limite', 'v-pb-valeur', 't-definie', 't-derivable'), competencies: ['maths.limites.calcul'], lesson: { id: 'maths-limites', section: 3 } },
      { id: 'maths.limites.o6', label: 'Appliquer le théorème des valeurs intermédiaires', notions: ['continuite'], dimensions: SCI, items: seance('seance-maths-limites-tvi', 'q-enonce', 'q-hypothese', 'q-unicite', 'q-continuite', 'q-compter', 'q-encadrer', 'q-pb-produit', 'q-pb-conclure', 'v-enonce', 'v-hypothese', 'v-unicite', 'v-continuite', 'v-compter', 'v-encadrer', 'v-pb-produit', 'v-pb-conclure', 't-unicite', 't-continuite'), competencies: ['maths.limites.tvi'], lesson: { id: 'maths-limites', section: 3 } },
      { id: 'maths.limites.o7', label: 'Étudier une fonction réciproque', notions: ['continuite'], dimensions: SCI, items: seance('seance-maths-limites-reciproque', 'q-bijection', 'q-inverse', 'q-valeur', 'q-expression', 'q-symetrie', 'q-sens', 'q-pb-intervalle', 'q-pb-valeur', 'v-bijection', 'v-symetrie', 'v-inverse', 'v-sens', 'v-valeur', 'v-expression', 'v-pb-intervalle', 'v-pb-valeur', 't-inverse', 't-symetrie'), competencies: ['maths.limites.tvi'], lesson: { id: 'maths-limites', section: 3 } },
    ],
  },
  'maths/probabilites': {
    description: 'Calculer des probabilités conditionnelles, utiliser la formule des probabilités totales et l’indépendance, étudier une variable aléatoire et la loi binomiale.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.probabilites.o1', label: 'Calculer une probabilité conditionnelle', notions: ['variable-aleatoire'], dimensions: SCI, items: seance('seance-maths-probabilites-conditionnelle', 'q-definition', 'q-univers', 'q-pb-inter', 'q-pb-cond', 'q-produit', 'q-arbre', 'q-calcul', 'q-quotient', 'v-definition', 'v-univers', 'v-pb-inter', 'v-pb-cond', 'v-produit', 'v-arbre', 'v-calcul', 'v-quotient', 't-inversion', 't-intersection'), competencies: ['maths.proba.loi'], lesson: { id: 'maths-probabilites', section: 2 } },
      { id: 'maths.probabilites.o2', label: 'Utiliser la formule des probabilités totales', notions: ['variable-aleatoire'], dimensions: SCI, items: seance('seance-maths-probabilites-totales', 'q-partition', 'q-formule', 'q-noeud', 'q-contraire', 'q-calcul', 'q-pb-chemin', 'q-pb-total', 'q-pb-inverse', 'v-partition', 'v-formule', 'v-noeud', 'v-contraire', 'v-calcul', 'v-pb-chemin', 'v-pb-total', 'v-pb-inverse', 't-ponderation', 't-branche'), competencies: ['maths.proba.loi'], lesson: { id: 'maths-probabilites', section: 2 } },
      { id: 'maths.probabilites.o3', label: 'Reconnaître et utiliser l’indépendance', notions: ['variable-aleatoire'], dimensions: SCI, items: seance('seance-maths-probabilites-independance', 'q-definition', 'q-conditionnelle', 'q-tester', 'q-calcul', 'q-incompatibles', 'q-remise', 'q-pb-inter', 'q-pb-union', 'v-definition', 'v-conditionnelle', 'v-tester', 'v-calcul', 'v-incompatibles', 'v-remise', 'v-pb-inter', 'v-pb-union', 't-incompatibles', 't-supposee'), competencies: ['maths.proba.loi'], lesson: { id: 'maths-probabilites', section: 2 } },
      { id: 'maths.probabilites.o4', label: 'Étudier une variable aléatoire discrète', notions: ['variable-aleatoire'], dimensions: SCI, items: seance('seance-maths-probabilites-variable-aleatoire', 'q-somme', 'q-completer', 'q-pb-loi', 'q-formule', 'q-pb-esperance', 'q-pb-variance', 'q-equitable', 'q-repartition', 'v-somme', 'v-completer', 'v-pb-loi', 'v-formule', 'v-pb-esperance', 'v-pb-variance', 'v-equitable', 'v-repartition', 't-variance', 't-repartition'), competencies: ['maths.proba.loi'], lesson: { id: 'maths-probabilites', section: 3 } },
      { id: 'maths.probabilites.o5', label: 'Utiliser la loi binomiale', notions: ['variable-aleatoire', 'denombrement'], dimensions: SCI, items: seance('seance-maths-probabilites-binomiale', 'q-bernoulli', 'q-reconnaitre', 'q-parametres', 'q-formule', 'q-pb-k', 'q-pb-aumoins', 'q-esperance', 'q-variance', 'v-bernoulli', 'v-reconnaitre', 'v-parametres', 'v-formule', 'v-pb-k', 'v-pb-aumoins', 'v-esperance', 'v-variance', 't-coefficient', 't-aumoins'), competencies: ['maths.proba.loi'], lesson: { id: 'maths-probabilites', section: 4 } },
    ],
  },
  'maths/equa-diff': {
    description: 'Résoudre les équations différentielles du premier et du second ordre, et trouver la solution qui vérifie des conditions initiales.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.equadiff.o1', label: 'Résoudre une équation du premier ordre', notions: ['equa-diff'], dimensions: SCI, items: seance('seance-maths-equadiff-premier-ordre', 'q-sol-ay', 'q-verifier', 'q-ecrire', 'q-sol-ayb', 'q-constante', 'q-particuliere', 'q-pb-a', 'q-pb-particuliere', 'v-sol-ay', 'v-verifier', 'v-ecrire', 'v-sol-ayb', 'v-constante', 'v-particuliere', 'v-pb-a', 'v-pb-particuliere', 't-signe', 't-forme'), competencies: ['maths.equadiff.resoudre'], lesson: { id: 'maths-equa-diff', section: 1 } },
      { id: 'maths.equadiff.o2', label: 'Résoudre une équation du second ordre', notions: ['equa-diff'], dimensions: SCI, items: seance('seance-maths-equadiff-second-ordre', 'q-caracteristique', 'q-cas', 'q-reelles', 'q-complexe', 'q-oscillateur', 'q-structure', 'q-pb-particuliere', 'q-pb-generale', 'v-caracteristique', 'v-cas', 'v-reelles', 'v-complexe', 'v-oscillateur', 'v-structure', 'v-pb-particuliere', 'v-pb-generale', 't-beta', 't-indiquee'), competencies: ['maths.equadiff.resoudre'], lesson: { id: 'maths-equa-diff', section: 2 } },
      { id: 'maths.equadiff.o3', label: 'Utiliser des conditions initiales', notions: ['equa-diff'], dimensions: SCI, items: seance('seance-maths-equadiff-conditions-initiales', 'q-unicite', 'q-etapes', 'q-pb-constante', 'q-pb-valeur', 'q-nombre', 'q-derivee', 'q-systeme', 'q-oscillateur', 'v-unicite', 'v-etapes', 'v-pb-constante', 'v-pb-valeur', 'v-nombre', 'v-derivee', 'v-systeme', 'v-oscillateur', 't-particuliere', 't-derivee'), competencies: ['maths.equadiff.resoudre'], lesson: { id: 'maths-equa-diff', section: 2 } },
    ],
  },
  'maths/log-exp': {
    description: 'Utiliser les propriétés de ln et exp, résoudre équations et inéquations, manipuler les bases a et les puissances, et lever des indéterminations par croissances comparées.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.logexp.o1', label: 'Utiliser le logarithme népérien', notions: ['ln'], dimensions: SCI, items: seance('seance-maths-logexp-ln', 'q-def', 'q-signe', 'q-prop', 'q-simplifier', 'q-derivee', 'q-inequation', 'q-pb-validite', 'q-pb-nombre', 'v-def', 'v-signe', 'v-prop', 'v-simplifier', 'v-derivee', 'v-inequation', 'v-pb-validite', 'v-pb-nombre', 't-validite', 't-somme'), competencies: ['maths.logexp.equations'], lesson: { id: 'maths-log-exp', section: 0 } },
      { id: 'maths.logexp.o2', label: 'Utiliser la fonction exponentielle', notions: ['exp'], dimensions: SCI, items: seance('seance-maths-logexp-exp', 'q-def', 'q-prop', 'q-simplifier', 'q-derivee', 'q-equation', 'q-inequation', 'q-pb-poser', 'q-pb-nombre', 'v-def', 'v-prop', 'v-simplifier', 'v-derivee', 'v-equation', 'v-inequation', 'v-pb-poser', 'v-pb-nombre', 't-positive', 't-somme'), competencies: ['maths.logexp.equations'], lesson: { id: 'maths-log-exp', section: 1 } },
      { id: 'maths.logexp.o3', label: 'Calculer avec le logarithme décimal', notions: ['ln'], dimensions: SCI, items: seance('seance-maths-logexp-log', 'q-def', 'q-puissance', 'q-calcul', 'q-prop', 'q-equation', 'q-chiffres', 'q-pb-ph', 'q-pb-conc', 'v-def', 'v-puissance', 'v-calcul', 'v-prop', 'v-equation', 'v-chiffres', 'v-pb-ph', 'v-pb-conc', 't-ln', 't-signe'), competencies: ['maths.logexp.equations'], lesson: { id: 'maths-log-exp', section: 3 } },
      { id: 'maths.logexp.o4', label: 'Utiliser les bases a et les puissances', notions: ['exp'], dimensions: SCI, items: seance('seance-maths-logexp-puissances', 'q-def', 'q-sens', 'q-derivee', 'q-alpha', 'q-calcul', 'q-derivee-alpha', 'q-pb-inegalite', 'q-pb-entier', 'v-def', 'v-sens', 'v-derivee', 'v-alpha', 'v-calcul', 'v-derivee-alpha', 'v-pb-inegalite', 'v-pb-entier', 't-polynome', 't-sens'), competencies: ['maths.logexp.equations'], lesson: { id: 'maths-log-exp', section: 3 } },
      { id: 'maths.logexp.o5', label: 'Utiliser les croissances comparées', notions: ['exp', 'ln'], dimensions: SCI, items: seance('seance-maths-logexp-croissances', 'q-enonce', 'q-ln', 'q-classer', 'q-xlnx', 'q-limite1', 'q-limite2', 'q-pb-limite', 'q-pb-max', 'v-enonce', 'v-ln', 'v-classer', 'v-xlnx', 'v-limite1', 'v-limite2', 'v-pb-limite', 'v-pb-max', 't-quotient', 't-hierarchie'), competencies: ['maths.logexp.equations'], lesson: { id: 'maths-log-exp', section: 2 } },
    ],
  },
  'maths/barycentres': {
    description: 'Construire et calculer le barycentre de points pondérés, réduire des sommes vectorielles et déterminer des lignes de niveau.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.barycentres.o1', label: 'Construire et calculer un barycentre', notions: ['barycentre'], dimensions: SCI, items: seance('seance-maths-barycentres-points', 'q-definition', 'q-condition', 'q-proportionnel', 'q-isobarycentre', 'q-position', 'q-associativite', 'q-pb-x', 'q-pb-y', 'v-definition', 'v-condition', 'v-proportionnel', 'v-isobarycentre', 'v-position', 'v-associativite', 'v-pb-x', 'v-pb-y', 't-cote', 't-division'), competencies: ['maths.barycentre.reduction'], lesson: { id: 'maths-barycentres', section: 0 } },
      { id: 'maths.barycentres.o2', label: 'Réduire une somme pondérée', notions: ['barycentre'], dimensions: SCI, items: seance('seance-maths-barycentres-reduction', 'q-reduction', 'q-constant', 'q-chasles', 'q-choix-g', 'q-centre', 'q-pb-norme', 'q-pb-constant', 'q-pb-leibniz', 'v-reduction', 'v-constant', 'v-chasles', 'v-choix-g', 'v-centre', 'v-pb-norme', 'v-pb-constant', 'v-pb-leibniz', 't-facteur', 't-nulle'), competencies: ['maths.barycentre.reduction'], lesson: { id: 'maths-barycentres', section: 1 } },
      { id: 'maths.barycentres.o3', label: 'Déterminer une ligne de niveau', notions: ['barycentre'], dimensions: SCI, items: seance('seance-maths-barycentres-lignes-niveau', 'q-definition', 'q-natures', 'q-rapport', 'q-vide', 'q-pb-rayon', 'q-pb-scalaire', 'q-pb-droite', 'q-pb-nature', 'v-definition', 'v-natures', 'v-rapport', 'v-vide', 'v-pb-rayon', 'v-pb-scalaire', 'v-pb-droite', 'v-pb-nature', 't-nature', 't-racine'), competencies: ['maths.barycentre.reduction'], lesson: { id: 'maths-barycentres', section: 2 } },
    ],
  },
  'maths/similitudes': {
    description: 'Classer les isométries du plan, déterminer les éléments d’une similitude directe ou indirecte et utiliser son écriture complexe.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.similitudes.o1', label: 'Classer les isométries et composer deux réflexions', notions: ['isometries'], dimensions: SCI, items: seance('seance-maths-similitudes-isometries', 'q-definition', 'q-classes', 'q-angles', 'q-parite', 'q-pb-angle', 'q-pb-centre', 'q-pb-longueur', 'q-pb-direction', 'v-definition', 'v-classes', 'v-angles', 'v-parite', 'v-pb-angle', 'v-pb-centre', 'v-pb-longueur', 'v-pb-direction', 't-double', 't-classe'), competencies: ['maths.similitudes.elements'], lesson: { id: 'maths-similitudes', section: 0 } },
      { id: 'maths.similitudes.o2', label: 'Utiliser les éléments d’une similitude', notions: ['similitudes'], dimensions: SCI, items: seance('seance-maths-similitudes-directes-indirectes', 'q-definition', 'q-sens', 'q-indirecte', 'q-decomposition', 'q-composee', 'q-pb-longueur', 'q-pb-aire', 'q-pb-angle', 'v-definition', 'v-sens', 'v-indirecte', 'v-decomposition', 'v-composee', 'v-pb-longueur', 'v-pb-aire', 'v-pb-angle', 't-aire', 't-angle'), competencies: ['maths.similitudes.elements'], lesson: { id: 'maths-similitudes', section: 1 } },
      { id: 'maths.similitudes.o3', label: 'Utiliser l’écriture complexe d’une similitude', notions: ['similitudes'], dimensions: SCI, items: seance('seance-maths-similitudes-ecriture-complexe', 'q-forme', 'q-elements', 'q-translation', 'q-indirecte', 'q-pb-centre', 'q-pb-image', 'q-coefficient', 'q-pb-analytique', 'v-forme', 'v-elements', 'v-translation', 'v-indirecte', 'v-pb-centre', 'v-pb-image', 'v-coefficient', 'v-pb-analytique', 't-centre', 't-coefficient'), competencies: ['maths.similitudes.elements'], lesson: { id: 'maths-similitudes', section: 1 } },
    ],
  },
  'maths/geometrie-espace': {
    description: 'Orienter l’espace, calculer et utiliser les produits vectoriel et mixte, des distances, des aires et des volumes.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.geometrie-espace.o1', label: 'Reconnaître une base directe', notions: ['produit-vectoriel'], dimensions: SCI, items: seance('seance-maths-espace-orientation', 'q-directe', 'q-regle', 'q-echange', 'q-circulaire', 'q-pb-mixte', 'q-pb-echange', 'q-pb-oppose', 'q-pb-circulaire', 'v-directe', 'v-regle', 'v-echange', 'v-circulaire', 'v-pb-mixte', 'v-pb-echange', 'v-pb-oppose', 'v-pb-circulaire', 't-echange', 't-oppose'), competencies: ['maths.espace.plan'] },
      { id: 'maths.geometrie-espace.o2', label: 'Calculer un produit vectoriel', notions: ['produit-vectoriel'], dimensions: SCI, items: seance('seance-maths-espace-produit-vectoriel', 'q-formule', 'q-colineaires', 'q-orthogonal', 'q-antisym', 'q-pb-x', 'q-pb-y', 'q-pb-vu', 'q-pb-norme', 'v-formule', 'v-colineaires', 'v-orthogonal', 'v-antisym', 'v-pb-x', 'v-pb-y', 'v-pb-vu', 'v-pb-norme', 't-milieu', 't-antisym'), competencies: ['maths.espace.plan'], lesson: { id: 'maths-geometrie-espace', section: 1 } },
      { id: 'maths.geometrie-espace.o3', label: 'Calculer et interpréter un produit mixte', notions: ['produit-vectoriel'], dimensions: SCI, items: seance('seance-maths-espace-produit-mixte', 'q-definition', 'q-nature', 'q-coplanaire', 'q-ortho', 'q-pb-calcul', 'q-pb-m', 'q-pb-base', 'q-pb-combinaison', 'v-definition', 'v-nature', 'v-coplanaire', 'v-ortho', 'v-pb-calcul', 'v-pb-m', 'v-pb-base', 'v-pb-combinaison', 't-vecteur', 't-orthogonaux'), competencies: ['maths.espace.plan'], lesson: { id: 'maths-geometrie-espace', section: 1 } },
      { id: 'maths.geometrie-espace.o4', label: 'Calculer des distances', notions: ['produit-vectoriel'], dimensions: SCI, items: seance('seance-maths-espace-distances', 'q-formule', 'q-droite', 'q-sphere', 'q-nul', 'q-pb-da', 'q-pb-db', 'q-pb-sphere', 'q-pb-droite', 'v-formule', 'v-droite', 'v-sphere', 'v-nul', 'v-pb-da', 'v-pb-db', 'v-pb-sphere', 'v-pb-droite', 't-norme', 't-oubli-d'), competencies: ['maths.espace.plan'], lesson: { id: 'maths-geometrie-espace', section: 3 } },
      { id: 'maths.geometrie-espace.o5', label: 'Calculer aires et volumes', notions: ['produit-vectoriel'], dimensions: SCI, items: seance('seance-maths-espace-aires-volumes', 'q-triangle', 'q-tetra', 'q-moitie', 'q-sixieme', 'q-pb-aire', 'q-pb-parallelogramme', 'q-pb-volume', 'q-pb-hauteur', 'v-triangle', 'v-tetra', 'v-moitie', 'v-sixieme', 'v-pb-aire', 'v-pb-parallelogramme', 'v-pb-volume', 'v-pb-hauteur', 't-demi', 't-sixieme'), competencies: ['maths.espace.plan'], lesson: { id: 'maths-geometrie-espace', section: 1 } },
    ],
  },
  'maths/isometries-espace': {
    description: 'Identifier et utiliser translations, réflexions, demi-tours et rotations de l’espace, et les composer.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      // Séances de la phase E (content/seances/phaseE.ts).
      { id: 'maths.isometries-espace.o1', label: 'Utiliser une translation de l’espace', notions: ['isometries-espace'], dimensions: SCI, items: seance('seance-maths-isoespace-translation', 'q-expression', 'q-invariant', 'q-composee', 'q-reflexions', 'q-pb-x', 'q-pb-z', 'q-pb-antecedent', 'q-pb-plans', 'v-expression', 'v-invariant', 'v-composee', 'v-reflexions', 'v-pb-x', 'v-pb-z', 'v-pb-antecedent', 'v-pb-plans', 't-sens', 't-double'), competencies: ['maths.isoespace.identifier'], lesson: { id: 'maths-isometries-espace', section: 1 } },
      { id: 'maths.isometries-espace.o2', label: 'Calculer l’image par une réflexion', notions: ['isometries-espace'], dimensions: SCI, items: seance('seance-maths-isoespace-reflexion', 'q-formule', 'q-invariant', 'q-caracterisation', 'q-involution', 'q-pb-x', 'q-pb-y', 'q-pb-z', 'q-pb-milieu', 'v-formule', 'v-invariant', 'v-caracterisation', 'v-involution', 'v-pb-x', 'v-pb-y', 'v-pb-z', 'v-pb-milieu', 't-deux', 't-norme'), competencies: ['maths.isoespace.identifier'], lesson: { id: 'maths-isometries-espace', section: 1 } },
      { id: 'maths.isometries-espace.o3', label: 'Utiliser un demi-tour', notions: ['isometries-espace'], dimensions: SCI, items: seance('seance-maths-isoespace-demi-tour', 'q-definition', 'q-invariants', 'q-expression', 'q-perpendiculaires', 'q-pb-axe', 'q-pb-u', 'q-pb-w', 'q-pb-composee', 'v-definition', 'v-invariants', 'v-expression', 'v-perpendiculaires', 'v-pb-axe', 'v-pb-u', 'v-pb-w', 'v-pb-composee', 't-centrale', 't-axe'), competencies: ['maths.isoespace.identifier'], lesson: { id: 'maths-isometries-espace', section: 0 } },
      { id: 'maths.isometries-espace.o4', label: 'Utiliser une rotation autour d’un axe', notions: ['isometries-espace'], dimensions: SCI, items: seance('seance-maths-isoespace-rotation', 'q-formule', 'q-invariants', 'q-composee', 'q-demi-tour', 'q-pb-x', 'q-pb-y', 'q-pb-reflexions', 'q-pb-angle', 'v-formule', 'v-invariants', 'v-composee', 'v-demi-tour', 'v-pb-x', 'v-pb-y', 'v-pb-reflexions', 'v-pb-angle', 't-signe', 't-angle'), competencies: ['maths.isoespace.identifier'], lesson: { id: 'maths-isometries-espace', section: 1 } },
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
  'ecm/institutions': {
    description: 'L’organisation des pouvoirs au Cameroun : Constitution, Parlement, exécutif.',
    source: FROM_PRACTICE,
    review: 'pending',
    objectives: [
      { id: 'ecm.institutions.o1', label: 'Connaître les institutions du Cameroun', notions: ['institutions'], dimensions: ['connaissance', 'analyse'], items: q('cards-ecm-institutions', 'c1', 'c2', 'c3'), competencies: ['ecm.institutions.connaitre'] },
    ],
  },
};

/**
 * Séances de physique et de chimie : chaque séance qui n'est pas déjà rattachée à un objectif écrit à la main devient
 * un objectif de son chapitre (libellé : le titre de la séance ; éléments : ses questions évaluées). Le chapitre reçoit
 * un guide s'il n'en avait pas (description ci-dessous). Contenu provisoire, à relire par un enseignant.
 */
const DESCRIPTIONS_SEANCES: Record<string, string> = {
  'physique/champs': 'Caractériser les champs de gravitation, électrostatique et magnétique, et les forces qu’ils exercent.',
  'physique/newton': 'Choisir un référentiel et un repère, puis appliquer les lois de Newton et le théorème de l’énergie cinétique.',
  'physique/cinematique': 'Appliquer les lois de Newton à la chute libre, aux particules chargées et aux satellites.',
  'physique/oscillateurs': 'Étudier les pendules élastique, simple et pesant : période, énergie, amortissement et résonance.',
  'physique/rc-rl': 'Étudier la charge d’un condensateur et l’établissement du courant dans une bobine.',
  'physique/oscillations-electriques': 'Étudier les oscillations libres et forcées des circuits LC et RLC.',
  'physique/electronique': 'Comprendre les capteurs, le transistor en commutation et l’amplificateur opérationnel.',
  'physique/ondes': 'Décrire la propagation, la diffraction, les interférences, les ondes stationnaires et l’effet Doppler.',
  'physique/lumiere': 'Interpréter les interférences lumineuses, l’effet photoélectrique et les niveaux d’énergie de l’atome.',
  'physique/nucleaire': 'Étudier la stabilité des noyaux, la radioactivité, la décroissance et l’énergie nucléaire.',
  'chimie/stereochimie': 'Représenter les molécules dans l’espace et reconnaître chiralité, énantiomères et diastéréoisomères.',
  'chimie/alcools': 'Nommer les alcools, connaître leur classe et leurs réactions, dont l’oxydation ménagée.',
  'chimie/acides-carboxyliques': 'Connaître les acides carboxyliques et leurs dérivés, l’estérification, l’hydrolyse et la saponification.',
  'chimie/amines': 'Reconnaître une amine, sa classe, et expliquer ses caractères basique et nucléophile.',
  'chimie/acides-amines': 'Étudier les acides α-aminés : formule, chiralité, zwitterion et liaison peptidique.',
  'chimie/ph-eau': 'Utiliser le produit ionique de l’eau et calculer le pH des solutions d’acides et de bases forts.',
  'chimie/couples-acide-base': 'Exploiter Kₐ et pKₐ : acides faibles, domaines de prédominance et solutions tampons.',
  'chimie/cinetique': 'Déterminer une vitesse de réaction, un temps de demi-réaction et l’effet des facteurs cinétiques.',
  'informatique/architecture': 'Décrire l’unité centrale, distinguer logiciels système et d’application, sécuriser un poste de travail.',
  'informatique/tableur': 'Écrire des formules justes : références relatives et absolues, fonctions SI et de recherche, graphiques.',
  'informatique/reseaux': 'Reconnaître topologies et équipements, adresser en IPv4 et configurer un petit réseau local.',
  'informatique/merise': 'Analyser un système d’information, construire un MCD et le traduire en MLD.',
  'informatique/bases-de-donnees': 'Utiliser un SGBD : créer les tables, les mettre à jour et les interroger en SQL.',
  'svt/echanges-cellulaires': 'Expliquer l’osmose et les échanges de solutés, et comparer respiration et fermentation.',
  'svt/genetique': 'Expliquer les brassages génétiques, interpréter des croisements et des arbres généalogiques.',
  'svt/neurophysiologie': 'Expliquer la naissance, la propagation et la transmission du message nerveux.',
  'svt/immunologie': 'Décrire les réponses immunitaires et leurs dysfonctionnements, et comprendre vaccination et sérothérapie.',
  'svt/glycemie-reproduction': 'Expliquer la régulation hormonale de la glycémie et des fonctions sexuelles.',
  'svt/geologie': 'Identifier les risques naturels au Cameroun, leur prévention et la couverture des besoins alimentaires.',
  'svt/biotechnologies': 'Décrire la valorisation des déchets et la conservation des aliments par les micro-organismes.',
  'informatique/programmation-c': 'Écrire, compiler et faire fonctionner un programme C : types, entrées-sorties, boucles et tableaux.',
};
for (const S of [...SEANCES_PHYSIQUE, ...SEANCES_CHIMIE, ...SEANCES_INFORMATIQUE, ...SEANCES_SVT]) {
  const key = `${S.subjectId}/${S.chapterId}`;
  const items = evalueesDe(S);
  const g = (CHAPTER_GUIDES[key] ??= { description: DESCRIPTIONS_SEANCES[key] ?? S.objectif, source: FROM_SEANCES, review: 'pending', objectives: [] });
  if (g.objectives.some((o) => o.items?.some((i) => items.includes(i)))) continue;
  g.objectives.push({ id: `${S.subjectId}.${S.chapterId}.${S.sousChapitre.split('/').pop()}`, label: S.titre, notions: S.notions, dimensions: SCI, items, competencies: [S.competencyId] });
}

export const chapterGuide = (subjectId: SubjectId, chapterId: string): ChapterGuide | undefined => CHAPTER_GUIDES[`${subjectId}/${chapterId}`];

/** Objectifs du même chapitre qu'un objectif (pour les objectifs de synthèse) ; vide si l'objectif n'est pas rédigé. */
export function objectifsDuChapitreDe(objectifId: string): ChapterObjective[] {
  for (const g of Object.values(CHAPTER_GUIDES)) if (g.objectives.some((o) => o.id === objectifId)) return g.objectives;
  return [];
}

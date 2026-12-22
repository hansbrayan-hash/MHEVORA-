/**
 * « MHÉVORA, un univers en mouvement » — chronologie de la scène d'accueil (module pur, worklets Reanimated).
 *
 * 1. L'univers (images Blender du plateau, la caméra s'approche), puis 6 étapes : chacune associe un objet 3D
 *    pré-rendu (Blender, fond transparent) et une carte NATIVE qui affiche les vraies données de l'application.
 * 2. Une seule lecture complète à la première ouverture ; ensuite la scène se pose sur l'étape utile à l'élève.
 * 3. Chaque étape affiche l'état réel de la fonctionnalité : disponible, partiel ou en développement.
 *    Rien n'est présenté comme disponible s'il ne l'est pas.
 */
import { TERMINALE_C } from '@/constants/subjects';
import { listLessons } from '@/content';
import type { ActivityKind } from '@/tracking/types';

/** Nombres réels (jamais écrits en dur : ils suivent la configuration et le contenu). */
const SUBJECT_COUNT = TERMINALE_C.length;
const COURSES = listLessons().length;
/** Matières de l'élève qui ont au moins un cours : les cours ne couvrent pas encore toutes les matières. */
const SUBJECTS_WITH_COURSES = TERMINALE_C.filter((s) => listLessons().some((l) => l.subjectId === s)).length;

export type StepStatus = 'ok' | 'part' | 'dev';
export type ObjectKey = 'matieres' | 'matieres-pull' | 'cours' | 'question' | 'exercices' | 'lab' | 'progression';
export type CardKey = 'apprendre' | 'matiere' | 'cours' | 'question' | 'quiz' | 'lab' | 'progression';
export type Route = '/apprendre' | 'matiere-maths' | 'lecon-suites' | '/question' | 'quiz-suites' | 'lab-dosage' | '/progression';

export interface Phase {
  status: [StepStatus, string];
  cta: string;
  route: Route;
  card: CardKey;
}

export interface Step {
  key: string;
  /** secondes */
  a: number;
  b: number;
  chip: string;
  title: string;
  /** Objet 3D principal, puis éventuellement un second (fondu à `swapAt` secondes après le début). */
  obj?: ObjectKey;
  obj2?: ObjectKey;
  swapAt?: number;
  /** Une étape peut présenter deux vraies fonctions l'une après l'autre (`phase2At` secondes après le début). */
  phases: Phase[];
  phase2At?: number;
}

export const STEPS: Step[] = [
  { key: 'univers', a: 0, b: 4.2, chip: '1 / 7 · L’univers', title: 'Bienvenue dans\nton univers MHÉVORA', phases: [] },
  {
    key: 'matieres', a: 4.2, b: 9.2, chip: '2 / 7 · Tes matières', title: `${SUBJECT_COUNT} matières,\nun même chemin`, obj: 'matieres', obj2: 'matieres-pull', swapAt: 2.4,
    phases: [{ status: ['ok', 'Disponible'], cta: 'Ouvrir Apprendre', route: '/apprendre', card: 'apprendre' }],
  },
  {
    key: 'matiere', a: 9.2, b: 14, chip: '3 / 7 · Espace matière', title: 'Mathématiques,\nchapitre par chapitre', obj: 'matieres-pull',
    phases: [{ status: ['ok', 'Disponible · plan des chapitres indicatif'], cta: 'Voir Mathématiques', route: 'matiere-maths', card: 'matiere' }],
  },
  {
    key: 'cours', a: 14, b: 19, chip: '4 / 7 · Un cours', title: 'Un cours qu’on\nparcourt', obj: 'cours',
    phases: [{ status: ['part', `Partiel · ${COURSES} cours enregistrés, dans ${SUBJECTS_WITH_COURSES} matières sur ${SUBJECT_COUNT}`], cta: 'Ouvrir le cours', route: 'lecon-suites', card: 'cours' }],
  },
  {
    key: 'questions', a: 19, b: 25.5, chip: '5 / 7 · Questions et exercices', title: 'Tu demandes,\ntu t’entraînes', obj: 'question', obj2: 'exercices', swapAt: 3.3, phase2At: 3.3,
    phases: [
      { status: ['dev', 'Matière et chapitre reconnus · réponse rédigée : en développement'], cta: 'Poser une question', route: '/question', card: 'question' },
      { status: ['ok', 'Quiz corrigé et expliqué'], cta: 'S’entraîner', route: 'quiz-suites', card: 'quiz' },
    ],
  },
  {
    key: 'lab', a: 25.5, b: 30.5, chip: '6 / 7 · Le LAB', title: 'Manipuler,\nsans risque', obj: 'lab',
    phases: [{ status: ['part', '1 simulation · dosage acide fort – base forte'], cta: 'Ouvrir le LAB', route: 'lab-dosage', card: 'lab' }],
  },
  {
    key: 'progression', a: 30.5, b: 35.5, chip: '7 / 7 · Ta progression', title: 'Ce que tu as\nvraiment travaillé', obj: 'progression',
    phases: [{ status: ['ok', 'Disponible · cercles, régularité, journal'], cta: 'Voir ma progression', route: '/progression', card: 'progression' }],
  },
];

/** Fin de l'étape 7 → retour vers l'univers et signature, puis repos. */
export const SIGNATURE_AT = 35.5;
export const TOTAL = 39.5;

export function clamp01(x: number): number {
  'worklet';
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
/** Portion [a ; b] de t, ramenée entre 0 et 1. */
export function range(t: number, a: number, b: number): number {
  'worklet';
  return clamp01((t - a) / (b - a));
}
export function easeOut(x: number): number {
  'worklet';
  const k = 1 - clamp01(x);
  return 1 - k * k * k;
}
export function easeInOut(x: number): number {
  'worklet';
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
export function mix(a: number, b: number, k: number): number {
  'worklet';
  return a + (b - a) * k;
}

/** Indice de l'étape affichée à l'instant t (la dernière reste affichée pendant la signature). */
export function stepIndexAt(t: number): number {
  for (let i = STEPS.length - 1; i >= 0; i--) if (t >= STEPS[i].a) return i;
  return 0;
}

/** Instant de repos d'une étape : tout est en place, le bouton d'action est visible. */
export function restTime(index: number): number {
  const s = STEPS[index];
  return s.phase2At ? s.a + s.phase2At + 1.4 : s.a + 2.6;
}

/** Étape utile à l'élève, d'après l'activité réellement à reprendre (sinon : ses matières). */
export function stepForActivity(kind: ActivityKind | null | undefined): number {
  switch (kind) {
    case 'lesson':
    case 'document':
      return 3;
    case 'quiz':
    case 'flashcards':
    case 'exercise':
    case 'correction':
    case 'question':
      return 4;
    case 'lab':
      return 5;
    default:
      return 1;
  }
}

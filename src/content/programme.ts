import type { SubjectId } from '@/types/education';

/**
 * Plan des chapitres de Terminale scientifique (C/D), INDICATIF :
 * il sera remplacé par les programmes officiels APC une fois collectés et validés (agent de collecte).
 * Un chapitre est « disponible » dès qu'au moins une leçon MHÉVORA lui est rattachée.
 */
export interface ChapterPlan {
  id: string;
  title: string;
  /** Leçons MHÉVORA rattachées (identifiants de src/content/lessons). */
  lessonIds: string[];
}

export const PROGRAMME_TLE: Partial<Record<SubjectId, ChapterPlan[]>> = {
  maths: [
    { id: 'arithmetique', title: 'Arithmétique', lessonIds: [] },
    { id: 'complexes', title: 'Nombres complexes', lessonIds: [] },
    { id: 'suites', title: 'Suites numériques', lessonIds: [] },
    { id: 'limites', title: 'Limites et continuité', lessonIds: [] },
    { id: 'derivation', title: 'Dérivabilité et étude de fonctions', lessonIds: [] },
    { id: 'log-exp', title: 'Fonctions logarithme et exponentielle', lessonIds: [] },
    { id: 'integrales', title: 'Calcul intégral', lessonIds: [] },
    { id: 'equa-diff', title: 'Équations différentielles', lessonIds: [] },
    { id: 'probabilites', title: 'Probabilités', lessonIds: [] },
  ],
  pct: [
    { id: 'cinematique', title: 'Cinématique du point', lessonIds: [] },
    { id: 'newton', title: 'Lois de Newton', lessonIds: [] },
    { id: 'oscillateurs', title: 'Oscillateurs mécaniques', lessonIds: [] },
    { id: 'acide-base', title: 'Réactions acido-basiques', lessonIds: ['pct-dosage-acide-base'] },
    { id: 'cinetique', title: 'Cinétique chimique', lessonIds: [] },
    { id: 'alcools', title: 'Alcools et dérivés', lessonIds: [] },
  ],
  svt: [
    { id: 'genetique', title: 'Génétique et brassage', lessonIds: [] },
    { id: 'immunologie', title: 'Immunologie', lessonIds: [] },
    { id: 'neurophysiologie', title: 'Neurophysiologie', lessonIds: [] },
    { id: 'geologie', title: 'Géologie', lessonIds: [] },
  ],
};

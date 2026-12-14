import { chaptersOf } from '@/content/programme';
import type { SubjectId } from '@/types/education';

/**
 * Cercle d'une matière : chapitres TRAVAILLÉS sur les chapitres du plan (avancement, pas maîtrise).
 * Un chapitre est travaillé dès qu'une activité rangée dans ce chapitre compte du travail réel
 * (la liste `Stats.chapters` du journal). Un chapitre absent du plan n'est pas compté.
 * La maîtrise (compétences confirmées) reste dans le Bilan de la matière.
 */
export interface Coverage {
  subjectId: SubjectId;
  worked: number;
  total: number;
  /** 0 → 1 ; 0 si la matière n'a pas encore de plan. */
  ratio: number;
}

export function chapterCoverage(subjectId: SubjectId, workedChapters: { subjectId: SubjectId; chapterId: string }[]): Coverage {
  const plan = chaptersOf(subjectId).map((c) => c.id);
  const done = new Set(workedChapters.filter((c) => c.subjectId === subjectId && plan.includes(c.chapterId)).map((c) => c.chapterId));
  return { subjectId, worked: done.size, total: plan.length, ratio: plan.length ? done.size / plan.length : 0 };
}

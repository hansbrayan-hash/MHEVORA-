import { getSubjectsFor } from '@/constants/curriculum';
import { mockStudent } from '@/data/mock/home';
import type { SubjectId } from '@/types/education';

/** Matières de l'élève (Terminale C : les 8 espaces de travail). */
export function useStudentSubjects(): SubjectId[] {
  return getSubjectsFor(mockStudent.classLevel, mockStudent.series).map((s) => s.id);
}

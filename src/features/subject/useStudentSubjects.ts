import { useStudentProfile } from '@/services/studentProfile';
import type { SubjectId } from '@/types/education';

/** Matières de l'élève : la configuration centrale (Terminale C, 10 matières). */
export function useStudentSubjects(): SubjectId[] {
  return useStudentProfile().subjects;
}

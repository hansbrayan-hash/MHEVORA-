import { STUDENT_CLASS, TERMINALE_C } from '@/constants/subjects';
import { mockStudent } from '@/data/mock/home';
import type { Student, SubjectId } from '@/types/education';

/**
 * Profil scolaire de l'élève : UN seul point d'entrée pour la classe, la série et les matières.
 *
 * Version 1 : aucun compte élève (connexion avec identifiants vérifiés par l'établissement) n'existe encore.
 * Les informations nominatives affichées sont donc celles d'un COMPTE DE DÉMONSTRATION, signalé comme tel partout.
 * Le journal pédagogique, lui, est bien réel : il appartient à cet appareil (voir tracking/identity).
 */
export interface StudentProfile {
  student: Student;
  /** true : identité fictive de démonstration (jamais présentée comme un compte connecté). */
  isDemo: boolean;
  classLabel: string;
  subjects: SubjectId[];
}

const PROFILE: StudentProfile = {
  student: { ...mockStudent, classLevel: STUDENT_CLASS.classLevel, series: STUDENT_CLASS.series },
  isDemo: true,
  classLabel: STUDENT_CLASS.label,
  subjects: TERMINALE_C,
};

export const getStudentProfile = () => PROFILE;
export function useStudentProfile(): StudentProfile {
  return PROFILE;
}

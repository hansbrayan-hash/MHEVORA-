import type { SubjectId } from '@/types/education';

/**
 * Terminale C : un espace de travail par matière du programme
 * (la physique et la chimie sont deux matières distinctes ; Langue française et littérature, ECM).
 */
export const TERMINALE_C: SubjectId[] = ['maths', 'physique', 'chimie', 'informatique', 'francais', 'philosophie', 'histoire-geo', 'ecm', 'anglais'];

/** Une matière « regroupée » couvre aussi ses sous-matières (la PCT des autres classes couvre physique et chimie). */
export const SUBJECT_COVERS: Partial<Record<SubjectId, SubjectId[]>> = { pct: ['physique', 'chimie'] };
export const subjectCovers = (container: SubjectId, s: SubjectId) => container === s || !!SUBJECT_COVERS[container]?.includes(s);


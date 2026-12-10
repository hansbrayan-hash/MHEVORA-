import type { SubjectId } from '@/types/education';

/**
 * CONFIGURATION CENTRALE DES MATIÈRES — version 1 de MHÉVORA : Terminale C.
 * Accueil, Apprendre, Progression, Profil, espaces de travail, statistiques et historique
 * lisent tous cette liste : une matière qui n'y figure pas n'est jamais présentée comme une matière de l'élève.
 * La physique et la chimie sont deux matières distinctes (plus de « PCT » regroupée).
 */
export const STUDENT_CLASS = { classLevel: 'Terminale', series: 'C', label: 'Terminale C' } as const;

/**
 * 9 matières. « francais » n'est qu'un identifiant technique interne (jamais affiché) : la matière s'appelle
 * partout « Langue française et littérature ». L'identifiant est conservé pour ne pas toucher aux données déjà enregistrées.
 */
export const TERMINALE_C: SubjectId[] = ['maths', 'physique', 'chimie', 'informatique', 'philosophie', 'francais', 'histoire-geo', 'ecm', 'anglais'];

export const isStudentSubject = (s: SubjectId | null | undefined): s is SubjectId => !!s && TERMINALE_C.includes(s);

/** Une matière « regroupée » couvre aussi ses sous-matières (ancienne PCT : lecture des données déjà enregistrées). */
export const SUBJECT_COVERS: Partial<Record<SubjectId, SubjectId[]>> = { pct: ['physique', 'chimie'] };
export const subjectCovers = (container: SubjectId, s: SubjectId) => container === s || !!SUBJECT_COVERS[container]?.includes(s);

import { palette } from '@/theme';
import type { ClassLevel, Series, Subject, SubjectId } from '@/types/education';
import { TERMINALE_C } from './subjects';

export * from './subjects';

export const CLASS_LEVELS: ClassLevel[] = ['Seconde', 'Première', 'Terminale'];

export const SERIES: { id: Series; label: string; description: string }[] = [
  { id: 'C', label: 'Série C', description: 'Mathématiques et sciences physiques' },
  { id: 'D', label: 'Série D', description: 'Mathématiques et sciences de la vie et de la Terre' },
  { id: 'TI', label: 'Série TI/E', description: 'Technologies de l’information' },
];

export const SUBJECTS: Record<SubjectId, Subject> = {
  maths: { id: 'maths', name: 'Mathématiques', shortName: 'Maths', icon: 'calculator-outline', tint: palette.sky600, tintSoft: palette.sky100 },
  // Ancienne matière regroupée : n'est plus proposée, gardée pour lire les données déjà enregistrées.
  pct: { id: 'pct', name: 'Physique-Chimie', shortName: 'PCT', icon: 'flask-outline', tint: palette.orange600, tintSoft: palette.orange100 },
  physique: { id: 'physique', name: 'Physique', shortName: 'Physique', icon: 'magnet-outline', tint: palette.orange600, tintSoft: palette.orange100 },
  chimie: { id: 'chimie', name: 'Chimie', shortName: 'Chimie', icon: 'flask-outline', tint: '#C4572B', tintSoft: '#FBE6DC' },
  ecm: { id: 'ecm', name: 'Éducation à la citoyenneté et à la morale', shortName: 'ECM', icon: 'people-outline', tint: '#4F7A3A', tintSoft: '#E8F1E2' },
  // SVTEEHB : sciences de la vie et de la Terre, éducation à l'environnement, hygiène et biotechnologie.
  svt: { id: 'svt', name: 'SVTEEHB', shortName: 'SVTEEHB', icon: 'leaf-outline', tint: '#2F9E76', tintSoft: '#E1F4EC' },
  informatique: { id: 'informatique', name: 'Informatique', shortName: 'Info', icon: 'code-slash-outline', tint: '#6B63D9', tintSoft: '#ECEBFB' },
  'langue-francaise': { id: 'langue-francaise', name: 'Langue française', shortName: 'Langue fr.', icon: 'text-outline', tint: '#C2654A', tintSoft: '#F8E7E1' },
  litterature: { id: 'litterature', name: 'Littérature', shortName: 'Littérature', icon: 'library-outline', tint: '#8E5A86', tintSoft: '#F3E6F0' },
  anglais: { id: 'anglais', name: 'Anglais', shortName: 'Anglais', icon: 'chatbubbles-outline', tint: palette.sky800, tintSoft: palette.sky50 },
  philosophie: { id: 'philosophie', name: 'Philosophie', shortName: 'Philo', icon: 'bulb-outline', tint: '#A0783C', tintSoft: palette.beige100 },
  // Géographie : identifiant historique « histoire-geo » conservé (historique des élèves) ; l'histoire n'est pas au programme de Terminale C.
  'histoire-geo': { id: 'histoire-geo', name: 'Géographie', shortName: 'Géographie', icon: 'earth-outline', tint: '#3C8DA0', tintSoft: '#E2F2F5' },
};

/** Matières principales par série (les matières communes sont ajoutées ensuite). */
const CORE_BY_SERIES: Record<Series, SubjectId[]> = {
  C: ['maths', 'physique', 'chimie', 'svt'],
  D: ['svt', 'maths', 'physique', 'chimie'],
  TI: ['informatique', 'maths', 'physique', 'chimie'],
};

const COMMON: SubjectId[] = ['langue-francaise', 'litterature', 'anglais', 'histoire-geo'];

export function getSubjectsFor(classLevel: ClassLevel, series: Series): Subject[] {
  if (classLevel === 'Terminale' && series === 'C') return TERMINALE_C.map((id) => SUBJECTS[id]);
  const ids = [...CORE_BY_SERIES[series], ...COMMON];
  if (classLevel === 'Terminale') ids.push('philosophie');
  return ids.map((id) => SUBJECTS[id]);
}

/**
 * Nom d'affichage complet d'une matière (jamais d'abréviation ambiguë).
 * Seuls les sigles officiels et connus de tous restent en sigle : ECM, SVTEEHB.
 */
export function subjectDisplayName(id: SubjectId): string {
  if (id === 'ecm') return 'ECM';
  if (id === 'svt') return 'SVTEEHB';
  return SUBJECTS[id].name;
}

import type { SubjectId } from '@/types/education';

/** Grand signe décoratif de chaque matière, en filigrane dans l'en-tête. */
export const GLYPH: Record<SubjectId, string> = {
  maths: '∑', pct: 'λ', physique: 'λ', chimie: 'pH', ecm: '§', svt: 'ζ', informatique: '{ }',
  'langue-francaise': 'é', litterature: '¶', anglais: 'Aa', philosophie: 'φ', 'histoire-geo': '◎',
};

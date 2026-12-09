import type { Quiz } from '@/content/practice';
import type { SubjectId } from '@/types/education';
import { evaluateCompetencies } from './competencies';
import type { Activity } from './types';

export type SuggestionReason = 'retry' | 'new' | 'review';

export interface Suggestion {
  quiz: Quiz;
  reason: SuggestionReason;
  /** Phrase honnête expliquant pourquoi ce questionnaire est proposé. */
  why: string;
}

const dayIndex = (d: Date) => Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86_400_000);

/**
 * Suggestion du jour, calculée à partir du journal réel (aucune récompense fictive) :
 * 1. un questionnaire qui entraîne une compétence où l'élève a échoué et qui n'est pas encore confirmée ;
 * 2. sinon un questionnaire jamais commencé ;
 * 3. sinon celui fait il y a le plus longtemps (révision espacée).
 * Le choix ne change pas au cours d'une même journée.
 */
export function suggestQuiz(activities: Activity[], quizzes: Quiz[], subjects: SubjectId[], today: Date = new Date()): Suggestion | null {
  const pool = quizzes.filter((q) => subjects.includes(q.subjectId));
  if (!pool.length) return null;
  const live = activities.filter((a) => !a.deleted && a.classification.status === 'confirmed');
  const states = evaluateCompetencies(live);
  const weak = new Set(states.filter((c) => c.status !== 'confirmed' && c.lastOutcome === 'failure').map((c) => c.id));
  const lastDone = new Map<string, number>();
  for (const a of live) if (a.kind === 'quiz' && a.refId) lastDone.set(a.refId, Math.max(lastDone.get(a.refId) ?? 0, a.startedAt));
  const pick = <T,>(list: T[]) => list[dayIndex(today) % list.length];

  const retry = pool.filter((q) => q.questions.some((x) => weak.has(x.competencyId)));
  if (retry.length) return { quiz: pick(retry), reason: 'retry', why: 'Tu as eu des erreurs sur une compétence de ce questionnaire lors de ton dernier essai : recommencer aide à la consolider.' };
  const fresh = pool.filter((q) => !lastDone.has(q.id));
  if (fresh.length) return { quiz: pick(fresh), reason: 'new', why: 'Tu ne l’as pas encore essayé.' };
  const oldest = [...pool].sort((a, b) => (lastDone.get(a.id) ?? 0) - (lastDone.get(b.id) ?? 0))[0];
  return { quiz: oldest, reason: 'review', why: 'C’est celui que tu as fait il y a le plus longtemps : bon moment pour réviser.' };
}

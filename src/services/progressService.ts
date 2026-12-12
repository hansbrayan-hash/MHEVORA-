import { useMemo } from 'react';
import { SUBJECTS } from '@/constants/curriculum';
import type { ActivityEvent, Competency, DayActivity, SubjectMastery } from '@/features/progress/model';
import { attemptKey } from '@/tracking/attempts';
import { durationLabel } from '@/utils/format';
import { computeStats, minutesOf, type Stats } from '@/tracking/stats';
import { useActivities } from '@/tracking/store';
import { ACTIVITY_KIND_LABEL, type Activity } from '@/tracking/types';
import type { SubjectId } from '@/types/education';

export interface ProgressData {
  today: Date;
  days: DayActivity[];
  mastery: SubjectMastery[];
  competencies: Competency[];
  events: ActivityEvent[];
  /** Statistiques complètes (tableau de bord). */
  stats: Stats;
  activities: Activity[];
}

/** Évolution d'une matière : taux de bonnes réponses des semaines comptant au moins 3 évaluations (jamais de point inventé). */
export function masteryHistory(stats: Stats): SubjectMastery['history'] {
  return stats.weeks
    .filter((w) => w.successRate !== null)
    .map((w) => ({ label: new Date(w.start).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }), value: w.successRate! }));
}

export function toEvent(a: Activity): ActivityEvent | null {
  if (!a.subjectId || a.deleted) return null;
  const parts = [ACTIVITY_KIND_LABEL[a.kind], durationLabel(minutesOf(a))];
  if (a.status === 'paused' || a.status === 'in_progress') parts.push('à reprendre');
  return { id: a.id, at: a.endedAt ?? a.startedAt, kind: a.kind, subjectId: a.subjectId, title: a.title, detail: parts.join(' · '), score: a.result?.score, group: attemptKey(a) };
}

/**
 * Données de progression : calculées UNIQUEMENT à partir du journal d'activités de l'élève
 * (questions, documents, cours, exercices, quiz, flashcards, LAB…), mis à jour en direct.
 */
export function useProgress(): ProgressData {
  const activities = useActivities();
  return useMemo(() => {
    const today = new Date();
    const stats = computeStats(activities, { today, weeks: 12 });
    const subjects = [...new Set(activities.filter((a) => a.subjectId && a.classification.status === 'confirmed' && !a.deleted).map((a) => a.subjectId as SubjectId))];
    const mastery = subjects
      .map((subjectId) => ({ subjectId, history: masteryHistory(computeStats(activities, { subjectId, today, weeks: 12 })) }))
      .filter((m) => m.history.length);
    const competencies: Competency[] = stats.competencies
      .filter((c) => c.level !== null && SUBJECTS[c.subjectId])
      .map((c) => ({ id: c.id, label: c.label, subjectId: c.subjectId, level: c.level ?? 0, acquired: c.status === 'confirmed', source: 'exercices' as const }));
    const events = activities.map(toEvent).filter((e): e is ActivityEvent => !!e);
    return { today, days: stats.days, mastery, competencies, events, stats, activities };
  }, [activities]);
}

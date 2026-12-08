import { useMemo, useSyncExternalStore } from 'react';
import { mockCompetencies, mockDailyActivity, mockEvents, mockMastery } from '@/data/mock/progress';
import { competenciesFromLab, eventsFromLab, type ActivityEvent, type Competency, type DayActivity, type SubjectMastery } from '@/features/progress/model';
import { getAllReports, subscribeReports } from '@/lab/core/progressStore';
import { getSimulation } from '@/lab/core/registry';
import type { SubjectId } from '@/types/education';

export interface ProgressData {
  today: Date;
  days: DayActivity[];
  mastery: SubjectMastery[];
  competencies: Competency[];
  events: ActivityEvent[];
}

const subjectOf = (id: string): SubjectId => getSimulation(id)?.curriculum.subjectId ?? 'pct';
const titleOf = (id: string) => getSimulation(id)?.title ?? 'Simulation MHÉVORA LAB';

/**
 * Données de progression : démonstration + essais réels de MHÉVORA LAB (mis à jour en direct).
 * Point de remplacement unique quand le suivi serveur existera.
 */
export function useProgress(): ProgressData {
  const reports = useSyncExternalStore(subscribeReports, getAllReports, getAllReports);
  return useMemo(() => {
    const today = new Date();
    const labMinutes = reports.filter((r) => r.mode !== 'demo').map((r) => ({ date: new Date(r.finishedAt), minutes: Math.max(1, Math.round((r.finishedAt - r.startedAt) / 60000)) }));
    const days = mockDailyActivity(today);
    for (const l of labMinutes) {
      const key = `${l.date.getFullYear()}-${String(l.date.getMonth() + 1).padStart(2, '0')}-${String(l.date.getDate()).padStart(2, '0')}`;
      days.push({ date: key, minutes: l.minutes });
    }
    const lab = competenciesFromLab(reports, subjectOf);
    return {
      today,
      days,
      mastery: mockMastery,
      competencies: [...lab, ...mockCompetencies.filter((c) => !lab.some((x) => x.id === c.id))],
      events: [...eventsFromLab(reports, subjectOf, titleOf), ...mockEvents(today)],
    };
  }, [reports]);
}

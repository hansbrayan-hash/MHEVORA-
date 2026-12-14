import type { AttemptReport, SimulationDefinition } from '@/lab/core/types';
import type { NewActivity } from './store';

/**
 * Conversion d'un essai MHÉVORA LAB en activité du journal.
 * - Démonstration : temps compté, aucune preuve (l'élève observe).
 * - Guidé : preuves enregistrées mais non autonomes (indices disponibles).
 * - Pratique : preuves autonomes.
 */
/** `pausedMs` : temps passé hors de l'application pendant l'essai (non compté comme travail). */
export function activityFromLabReport(r: AttemptReport, sim: Pick<SimulationDefinition, 'id' | 'title' | 'curriculum'>, pausedMs = 0): NewActivity & { startedAt: number; endedAt: number } {
  const evaluated = r.mode !== 'demo';
  return {
    id: `lab_${sim.id}_${r.startedAt}`,
    kind: 'lab',
    refId: `${sim.id}:${r.mode}`,
    subjectId: sim.curriculum.subjectId,
    chapterId: sim.curriculum.chapterId ?? null,
    notions: sim.curriculum.notionIds ?? [],
    title: sim.title,
    startedAt: r.startedAt,
    endedAt: r.finishedAt,
    activeMs: Math.max(0, r.finishedAt - r.startedAt - pausedMs),
    classification: { source: 'catalog', confidence: 1, status: 'confirmed' },
    result: evaluated ? { score: r.score, correct: r.steps.filter((s) => s.passed).length, total: r.steps.length, note: r.mode === 'guided' ? 'Mode guidé' : 'Mode pratique' } : { note: 'Démonstration' },
    errors: r.mistakes.map((m) => ({ code: `lab.${m.code}`, label: m.title, competencyId: m.competencyId, severity: m.severity })),
    evidence: evaluated
      ? r.competencies.map((c) => ({ competencyId: c.id, label: c.label, outcome: c.mastered ? ('success' as const) : ('failure' as const), independent: r.mode === 'practice', at: r.finishedAt, level: 'application' as const }))
      : [],
  };
}

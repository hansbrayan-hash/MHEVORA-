import type { AttemptReport, CurriculumLink, LabMode, MistakeRecord, StepOutcome } from './types';

/** Pénalités appliquées au score selon la gravité. */
export const SEVERITY_PENALTY = { minor: 3, major: 8, critical: 15 } as const;

export function computeScore(mistakes: Pick<MistakeRecord, 'severity'>[]): number {
  const penalty = mistakes.reduce((sum, m) => sum + SEVERITY_PENALTY[m.severity], 0);
  return Math.max(0, 100 - penalty);
}

/** Une compétence est maîtrisée si aucune erreur majeure ou critique ne la concerne. */
export function competencyMastery(curriculum: CurriculumLink, mistakes: MistakeRecord[]) {
  return curriculum.competencies.map((c) => ({
    ...c,
    mastered: !mistakes.some((m) => m.competencyId === c.id && m.severity !== 'minor'),
  }));
}

export function buildReport(args: {
  simulationId: string;
  mode: LabMode;
  startedAt: number;
  finishedAt: number;
  curriculum: CurriculumLink;
  mistakes: MistakeRecord[];
  steps: StepOutcome[];
}): AttemptReport {
  // En démonstration, l'élève n'est pas évalué.
  const scored = args.mode === 'demo' ? [] : args.mistakes;
  return {
    simulationId: args.simulationId,
    mode: args.mode,
    startedAt: args.startedAt,
    finishedAt: args.finishedAt,
    score: computeScore(scored),
    mistakes: scored,
    steps: args.steps,
    competencies: competencyMastery(args.curriculum, scored),
  };
}

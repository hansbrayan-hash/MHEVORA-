import { useEffect, useMemo, useReducer, useRef } from 'react';
import { View } from 'react-native';
import { LabShell } from '../../components';
import { buildReport } from '../../core/evaluation';
import type { LabSimulationProps } from '../../core/types';
import { CURRICULUM, DEMO_CAPTIONS, SIMULATION_ID, STEPS, type StepId } from './content';
import { initialState, titrationReducer, type TitrationAction } from './machine';
import { CalculationStep } from './steps/CalculationStep';
import { EquipmentStep } from './steps/EquipmentStep';
import { MountStep } from './steps/MountStep';
import { PreparationStep } from './steps/PreparationStep';
import { ReadingStep } from './steps/ReadingStep';
import { ReportStep } from './steps/ReportStep';
import { SolutionsStep } from './steps/SolutionsStep';
import { TitrationStep } from './steps/TitrationStep';

/** Actions jouées automatiquement en mode démonstration (même moteur que l'élève). */
const DEMO_SCRIPT: Partial<Record<StepId, TitrationAction[]>> = {
  materiel: [
    ...(['burette', 'pipette', 'propipette', 'erlenmeyer', 'support', 'agitateur'] as const).map((id) => ({ type: 'toggleEquipment' as const, id })),
    { type: 'submitEquipment', now: 0 },
  ],
  montage: [
    { type: 'place', item: 'burette', slot: 'pince', now: 0 },
    { type: 'place', item: 'agitateur', slot: 'socle', now: 0 },
    { type: 'place', item: 'erlenmeyer', slot: 'plateau', now: 0 },
  ],
  solutions: [
    { type: 'setSolution', part: 'burette', value: 'soude' },
    { type: 'setSolution', part: 'erlenmeyer', value: 'acide' },
    { type: 'setIndicator', value: 'bbt' },
    { type: 'submitSolutions', now: 0 },
  ],
  preparation: (['rincer-burette', 'remplir-zero', 'rincer-pipette', 'prelever', 'verser-indicateur', 'agiter'] as const).map((id) => ({ type: 'chooseTask' as const, id, now: 0 })),
};

export function TitrationLab({ mode, onComplete, onExit }: LabSimulationProps) {
  const [state, dispatch] = useReducer(titrationReducer, undefined, () => initialState(mode, 0, Date.now()));
  const demo = mode === 'demo';
  const step = STEPS.find((s) => s.id === state.step)!;

  /* Démonstration : joue le script de l'étape, une action toutes les 0,7 s. */
  useEffect(() => {
    if (!demo) return;
    const script = DEMO_SCRIPT[state.step];
    if (!script) return;
    const timers = script.map((a, i) => setTimeout(() => dispatch('now' in a ? { ...a, now: Date.now() } : a), 1800 + i * 700));
    return () => timers.forEach(clearTimeout);
  }, [demo, state.step]);

  const report = useMemo(
    () =>
      buildReport({
        simulationId: SIMULATION_ID,
        mode,
        startedAt: state.startedAt,
        finishedAt: state.finishedAt ?? state.startedAt,
        curriculum: CURRICULUM,
        mistakes: state.mistakes,
        steps: STEPS.filter((s) => s.id !== 'bilan').map((s) => ({ stepId: s.id, passed: STEPS.findIndex((x) => x.id === state.step) > STEPS.findIndex((x) => x.id === s.id), tries: state.tries[s.id] ?? 0 })),
      }),
    [mode, state.startedAt, state.finishedAt, state.mistakes, state.step, state.tries],
  );

  const reported = useRef<number | null>(null);
  useEffect(() => {
    if (state.step === 'bilan' && reported.current !== state.startedAt) {
      reported.current = state.startedAt;
      onComplete?.(report);
    }
  }, [state.step, state.startedAt, report, onComplete]);

  const props = { state, dispatch, demo };
  const body = (() => {
    switch (state.step) {
      case 'materiel': return <EquipmentStep {...props} />;
      case 'montage': return <MountStep {...props} />;
      case 'solutions': return <SolutionsStep {...props} />;
      case 'preparation': return <PreparationStep {...props} />;
      case 'titrage': return <TitrationStep {...props} />;
      case 'lecture': return <ReadingStep {...props} />;
      case 'calcul': return <CalculationStep {...props} />;
      case 'bilan': return <ReportStep {...props} report={report} onRestart={() => dispatch({ type: 'restart', now: Date.now() })} onExit={onExit} />;
    }
  })();

  return (
    <LabShell
      title="Dosage acide fort – base forte"
      mode={mode}
      steps={STEPS}
      currentStep={state.step}
      goal={step.goal}
      hint={step.hint}
      caption={demo ? DEMO_CAPTIONS[state.step] : undefined}
      feedback={state.feedback}
      onDismissFeedback={() => dispatch({ type: 'dismissFeedback' })}
      onExit={onExit}
    >
      <View pointerEvents={demo && state.step !== 'bilan' ? 'none' : 'auto'}>{body}</View>
    </LabShell>
  );
}

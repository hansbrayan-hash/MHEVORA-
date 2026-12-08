/**
 * État et transitions du dosage — reducer pur (aucune dépendance à l'affichage).
 * L'horodatage est fourni dans chaque action (`now`) pour rester déterministe.
 */
import type { LabMode, Mistake, MistakeRecord, ValidationResult } from '../../core/types';
import { BURETTE } from './science/apparatus';
import type { IndicatorId, TitrationSystem } from './science/chemistry';
import { STEPS, type EquipmentId, type MountItem, type MountSlot, type SolutionId, type StepId, type TaskId } from './content';
import {
  buretteEmpty,
  checkFlow,
  preparationComplete,
  systemForAttempt,
  validateConcentration,
  validateEndpoint,
  validateEquipment,
  validateInterpretation,
  validateNextTask,
  validatePlacement,
  validateReading,
  validateRelation,
  validateSolutions,
  type SolutionsChoice,
} from './rules';

export interface Feedback {
  kind: 'error' | 'success' | 'info';
  title: string;
  body: string;
}

export interface TitrationState {
  mode: LabMode;
  attempt: number;
  system: TitrationSystem;
  step: StepId;
  equipment: EquipmentId[];
  placed: Partial<Record<MountItem, MountSlot>>;
  solutions: SolutionsChoice;
  tasks: TaskId[];
  vPoured: number;
  agitation: boolean;
  vStop: number | null;
  reading: number | null;
  relationOk: boolean;
  ca: number | null;
  interpretationOk: boolean;
  feedback: Feedback[];
  mistakes: MistakeRecord[];
  tries: Partial<Record<StepId, number>>;
  /** Avertissements de titrage déjà signalés (une fois par remplissage). */
  warned: string[];
  startedAt: number;
  finishedAt: number | null;
}

export type TitrationAction =
  | { type: 'toggleEquipment'; id: EquipmentId }
  | { type: 'submitEquipment'; now: number }
  | { type: 'place'; item: MountItem; slot: MountSlot; now: number }
  | { type: 'setSolution'; part: 'burette' | 'erlenmeyer'; value: SolutionId }
  | { type: 'setIndicator'; value: IndicatorId | 'aucun' }
  | { type: 'submitSolutions'; now: number }
  | { type: 'chooseTask'; id: TaskId; now: number }
  | { type: 'pour'; volume: number; flow: number; now: number }
  | { type: 'setAgitation'; on: boolean }
  | { type: 'declareEndpoint'; now: number }
  | { type: 'refill' }
  | { type: 'submitReading'; value: number; now: number }
  | { type: 'submitRelation'; id: 'ok' | 'inv' | 'sum'; now: number }
  | { type: 'submitConcentration'; value: number; now: number }
  | { type: 'submitInterpretation'; id: 'stoechio' | 'ph7-toujours' | 'reste-acide'; now: number }
  | { type: 'dismissFeedback' }
  | { type: 'restart'; now: number };

export function initialState(mode: LabMode, attempt: number, now: number): TitrationState {
  return {
    mode,
    attempt,
    system: systemForAttempt(attempt),
    step: 'materiel',
    equipment: [],
    placed: {},
    solutions: { burette: null, erlenmeyer: null, indicator: null },
    tasks: [],
    vPoured: 0,
    agitation: true,
    vStop: null,
    reading: null,
    relationOk: false,
    ca: null,
    interpretationOk: false,
    feedback: [],
    mistakes: [],
    tries: {},
    warned: [],
    startedAt: now,
    finishedAt: null,
  };
}

const nextStep = (step: StepId): StepId => STEPS[Math.min(STEPS.findIndex((s) => s.id === step) + 1, STEPS.length - 1)].id;

const record = (mistakes: Mistake[], now: number): MistakeRecord[] => mistakes.map((m) => ({ ...m, at: now }));

const errorFeedback = (mistakes: Mistake[]): Feedback[] => mistakes.map((m) => ({ kind: 'error', title: m.title, body: m.explanation }));

/** Applique une validation : enregistre les erreurs, ou avance éventuellement d'étape. */
function apply(state: TitrationState, result: ValidationResult, now: number, advance: boolean, patch: Partial<TitrationState> = {}): TitrationState {
  const tries = { ...state.tries, [state.step]: (state.tries[state.step] ?? 0) + 1 };
  if (!result.ok) {
    return { ...state, tries, mistakes: [...state.mistakes, ...record(result.mistakes, now)], feedback: errorFeedback(result.mistakes) };
  }
  const notes: Feedback[] = (result.notes ?? []).map((n) => ({ kind: 'info', title: 'À noter', body: n }));
  const step = advance ? nextStep(state.step) : state.step;
  return { ...state, ...patch, tries, step, feedback: notes, finishedAt: step === 'bilan' ? now : state.finishedAt };
}

export function titrationReducer(state: TitrationState, action: TitrationAction): TitrationState {
  switch (action.type) {
    case 'toggleEquipment': {
      const has = state.equipment.includes(action.id);
      return { ...state, equipment: has ? state.equipment.filter((e) => e !== action.id) : [...state.equipment, action.id] };
    }
    case 'submitEquipment':
      return apply(state, validateEquipment(state.equipment), action.now, true);

    case 'place': {
      const r = validatePlacement(action.item, action.slot, state.placed);
      const placed = r.ok ? { ...state.placed, [action.item]: action.slot } : state.placed;
      const done = Object.keys(placed).length === 3;
      return apply(state, r, action.now, done, { placed });
    }

    case 'setSolution':
      return { ...state, solutions: { ...state.solutions, [action.part]: action.value } };
    case 'setIndicator':
      return { ...state, solutions: { ...state.solutions, indicator: action.value } };
    case 'submitSolutions':
      return apply(state, validateSolutions(state.solutions, state.system), action.now, true);

    case 'chooseTask': {
      if (state.tasks.includes(action.id)) return state;
      const r = validateNextTask(state.tasks, action.id);
      const tasks = r.ok ? [...state.tasks, action.id] : state.tasks;
      return apply(state, r, action.now, r.ok && preparationComplete(tasks), { tasks });
    }

    case 'pour': {
      if (state.step !== 'titrage' || state.vStop !== null) return state;
      const vPoured = Math.min(BURETTE.capacity, state.vPoured + action.volume);
      const indicator = state.solutions.indicator;
      let next: TitrationState = { ...state, vPoured };
      if (indicator && indicator !== 'aucun') {
        const warning = checkFlow({ vPoured, flow: action.flow, agitation: state.agitation, system: state.system, indicator });
        if (warning && !state.warned.includes(warning.code)) {
          next = {
            ...next,
            warned: [...state.warned, warning.code],
            mistakes: [...state.mistakes, ...record([warning], action.now)],
            // En pratique autonome, l'avertissement est enregistré mais pas affiché.
            feedback: state.mode === 'guided' ? errorFeedback([warning]) : state.feedback,
          };
        }
      }
      if (buretteEmpty(vPoured)) {
        next = { ...next, feedback: [{ kind: 'error', title: 'Burette vide', body: 'Tu as versé les 25 mL sans repérer l’équivalence. Recommence le titrage.' }] };
      }
      return next;
    }

    case 'setAgitation':
      return { ...state, agitation: action.on };

    case 'declareEndpoint': {
      const indicator = state.solutions.indicator;
      if (!indicator || indicator === 'aucun') return state;
      const r = validateEndpoint(state.vPoured, state.system, indicator);
      return apply(state, r, action.now, true, { vStop: state.vPoured });
    }

    case 'refill':
      // Nouveau titrage avec le même échantillon : on rince et on remplit à nouveau.
      return { ...state, vPoured: 0, vStop: null, warned: [], feedback: [{ kind: 'info', title: 'Burette remplie', body: 'La burette est à nouveau remplie et ajustée au zéro. Un nouvel échantillon de 10,0 mL d’acide est dans l’erlenmeyer.' }] };

    case 'submitReading':
      return apply(state, validateReading(action.value, state.vPoured), action.now, true, { reading: action.value });

    case 'submitRelation':
      return apply(state, validateRelation(action.id), action.now, false, { relationOk: true });

    case 'submitConcentration': {
      const vRead = state.reading ?? state.vPoured;
      return apply(state, validateConcentration(action.value, { cb: state.system.cb, va: state.system.va, vRead }), action.now, false, { ca: action.value });
    }

    case 'submitInterpretation':
      return apply(state, validateInterpretation(action.id), action.now, true, { interpretationOk: true });

    case 'dismissFeedback':
      return { ...state, feedback: [] };

    case 'restart':
      return initialState(state.mode, state.attempt + 1, action.now);
  }
}

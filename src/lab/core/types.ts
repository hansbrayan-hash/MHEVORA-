/**
 * MHÉVORA LAB — contrats communs à toutes les simulations.
 *
 * Séparation des responsabilités pour chaque simulation :
 *   science/      règles scientifiques déterministes (fonctions pures, testées)
 *   content.ts    données pédagogiques (textes, matériel, explications d'erreurs)
 *   rules.ts      validation des actions de l'élève (fonctions pures, testées)
 *   machine.ts    état de la simulation et transitions (reducer pur)
 *   interactions/ gestes et contrôles (Gesture Handler)
 *   graphics/     rendu (SVG 2D aujourd'hui, 3D demain) + animations (Reanimated)
 */
import type { ComponentType } from 'react';
import type { ClassLevel, Series, SubjectId } from '@/types/education';

/** Les trois façons de vivre une simulation. */
export type LabMode = 'demo' | 'guided' | 'practice';

export const LAB_MODES: { id: LabMode; label: string; description: string; icon: string }[] = [
  { id: 'demo', label: 'Démonstration', description: 'Observe la manipulation réalisée pas à pas, avec explications.', icon: 'play-circle-outline' },
  { id: 'guided', label: 'Guidée', description: 'Manipule toi-même avec des indices et des corrections immédiates.', icon: 'compass-outline' },
  { id: 'practice', label: 'Pratique', description: 'Réalise seul la manipulation. Tu es évalué à la fin.', icon: 'ribbon-outline' },
];

/** Rattachement d'une simulation au programme. */
export interface CurriculumLink {
  subjectId: SubjectId;
  classLevels: ClassLevel[];
  series: Series[];
  chapter: string;
  notion: string;
  /** Identifiants du programme (src/content/programme.ts) pour le suivi pédagogique. */
  chapterId?: string;
  notionIds?: string[];
  /** Compétences visées, identifiants stables (ex. "pct.dosage.lecture-burette"). */
  competencies: { id: string; label: string }[];
}

/** Type de moteur de rendu. "3d" est réservé à une extension future. */
export type RendererKind = 'svg-2d' | '3d';

export interface LabSimulationProps {
  mode: LabMode;
  /** Appelé quand l'élève termine (bilan affiché). */
  onComplete?: (report: AttemptReport) => void;
  onExit?: () => void;
}

export interface SimulationDefinition {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  estimatedMinutes: number;
  renderer: RendererKind;
  curriculum: CurriculumLink;
  modes: LabMode[];
  /** Composant racine de la simulation. */
  Component: ComponentType<LabSimulationProps>;
}

/* ---------- Évaluation ---------- */

export type MistakeSeverity = 'minor' | 'major' | 'critical';

/** Erreur détectée : déterministe, avec une explication pédagogique. */
export interface Mistake {
  code: string;
  stepId: string;
  severity: MistakeSeverity;
  title: string;
  explanation: string;
  competencyId?: string;
}

export interface MistakeRecord extends Mistake {
  at: number; // horodatage (ms)
}

export interface StepOutcome {
  stepId: string;
  passed: boolean;
  tries: number;
}

export interface AttemptReport {
  simulationId: string;
  mode: LabMode;
  startedAt: number;
  finishedAt: number;
  score: number; // 0 → 100
  mistakes: MistakeRecord[];
  steps: StepOutcome[];
  competencies: { id: string; label: string; mastered: boolean }[];
}

/** Résultat d'une validation : soit OK, soit une ou plusieurs erreurs. */
export type ValidationResult = { ok: true; notes?: string[] } | { ok: false; mistakes: Mistake[] };

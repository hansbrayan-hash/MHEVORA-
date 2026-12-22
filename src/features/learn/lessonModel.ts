import type { Lesson, LessonBlock } from '@/content/types';
import type { Activity } from '@/tracking/types';

/**
 * Logique pure du parcours Apprendre (testée sans React Native) :
 * typographie française, sommaire d'un cours, état de lecture, données des illustrations.
 */

/** Espaces insécables : avant « : ; ! ? », dans les guillemets, entre un nombre et son unité. */
export function frenchTypo(s: string): string {
  // Les formules `$…$` sont laissées telles quelles : leur mise en page gère elle-même les espaces (audit phase H).
  if (!s.includes('$')) return typoDuTexte(s);
  return s.split(/(\$[^$]*\$)/).map((x, k) => (k % 2 ? x : typoDuTexte(x))).join('');
}

function typoDuTexte(s: string): string {
  return s
    .replace(/ ([:;!?»])/g, ' $1')
    .replace(/« /g, '« ')
    .replace(/(\d) (min|h|s|m|mL|L|g|mol\/L|m\/s²?|km\/h|°C|%)(?![\p{L}\d])/gu, '$1 $2')
    // Mathématiques : jamais de retour à la ligne autour d'une relation (« 0 ≤ uₙ ≤ 2 », « u₁₀ = 32 »)…
    .replace(/ ([=≤≥<>→⇒≠≈]) /g, '\u00a0$1\u00a0')
    // … ni entre un opérateur et un terme court (« (n − p) », « + 1 »).
    .replace(/ ([+−×]) (?=[^\s]{1,4}(?:[\s).,;:]|$))/g, '\u00a0$1\u00a0')
    // Coefficient fractionnaire collé à son terme (« ½ uₙ »).
    .replace(/½ (?=\S)/g, '½\u00a0');
}

export interface OutlineEntry {
  /** Numéro affiché (1, 2, 3…). */
  number: number;
  title: string;
  /** Index du bloc « section » dans lesson.blocks. */
  blockIndex: number;
}

/** Sommaire : les blocs « section » (et, pour les anciens cours, « heading ») numérotés dans l'ordre. */
export function lessonOutline(blocks: LessonBlock[]): OutlineEntry[] {
  const out: OutlineEntry[] = [];
  blocks.forEach((b, i) => {
    if (b.type === 'section' || b.type === 'heading') out.push({ number: out.length + 1, title: b.type === 'section' ? b.title : b.text, blockIndex: i });
  });
  return out;
}

/** Nombre d'exemples, de définitions… pour présenter le cours honnêtement (« 3 exemples corrigés »). */
export function lessonContents(blocks: LessonBlock[]) {
  const count = (t: LessonBlock['type']) => blocks.filter((b) => b.type === t).length;
  return { definitions: count('definition'), examples: count('example'), labs: count('lab'), figures: count('figure') };
}

export type LessonStatus = 'new' | 'started' | 'read';

/** État de lecture d'un cours d'après le journal réel : lu (au moins une fois terminé), commencé, ou jamais ouvert. */
export function lessonStatus(activities: Activity[], lessonId: string): LessonStatus {
  const mine = activities.filter((a) => !a.deleted && a.kind === 'lesson' && a.refId === lessonId);
  if (mine.some((a) => a.status === 'completed')) return 'read';
  return mine.length ? 'started' : 'new';
}

export const LESSON_STATUS_LABEL: Record<LessonStatus, string> = { new: 'Pas encore ouvert', started: 'Commencé', read: 'Lu' };

/** Libellé de durée de lecture d'un cours. */
export function readingTime(lesson: Pick<Lesson, 'minutes'>): string {
  return `Environ ${lesson.minutes} min de lecture`;
}

/* ---------- Données des illustrations (calculées, jamais dessinées « à la main ») ---------- */

/** uₙ = 2 − 2·(½)ⁿ pour n = 0…count−1. */
export function suiteVers2(count = 8): { n: number; u: number }[] {
  return Array.from({ length: count }, (_, n) => ({ n, u: 2 - 2 * 0.5 ** n }));
}

/**
 * pH lors du dosage d'un acide fort (Ca, Va) par une base forte (Cb), à 25 °C.
 * Avant l'équivalence : excès d'ions H₃O⁺ ; après : excès d'ions HO⁻ ; à l'équivalence : pH = 7.
 */
export function phStrongAcid(vb: number, { ca = 0.075, va = 20, cb = 0.1 } = {}): number {
  const nA = ca * va;
  const nB = cb * vb;
  const v = va + vb;
  if (Math.abs(nA - nB) < 1e-9) return 7;
  if (nA > nB) return -Math.log10((nA - nB) / v);
  return 14 + Math.log10((nB - nA) / v);
}

export function phCurve(max = 30, step = 0.25, opts?: { ca?: number; va?: number; cb?: number }): { v: number; ph: number }[] {
  const out: { v: number; ph: number }[] = [];
  for (let v = 0; v <= max + 1e-9; v += step) out.push({ v: Math.round(v * 100) / 100, ph: phStrongAcid(v, opts) });
  return out;
}

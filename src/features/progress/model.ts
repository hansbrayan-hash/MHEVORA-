import type { AttemptReport } from '@/lab/core/types';
import type { SubjectId } from '@/types/education';

/**
 * Modèle de progression : fonctions pures, testées.
 * Chaque animation de l'onglet Progression et du Profil représente une de ces valeurs calculées.
 */
export interface DayActivity {
  date: string; // AAAA-MM-JJ
  /** Durée EXACTE (non arrondie) : les sommes se font sur les durées exactes, l'arrondi uniquement à l'affichage du total. */
  minutes: number;
  /**
   * Jour actif (série, régularité) : une véritable activité pédagogique ce jour-là (activité terminée ou réponse évaluée)
   * OU au moins `MIN_ACTIVE_MINUTES` minute de travail suivi. Absent (anciennes données) : on applique la règle de durée seule.
   */
  active?: boolean;
}

/** Durée minimale de travail suivi pour qu'une journée compte comme active (sans activité pédagogique terminée). */
export const MIN_ACTIVE_MINUTES = 1;

/** Une journée compte-t-elle comme active ? (jamais pour quelques secondes d'ouverture sans travail réel) */
export const isActiveDay = (d: DayActivity | undefined) => !!d && (d.active ?? d.minutes >= MIN_ACTIVE_MINUTES);

export interface MasteryPoint {
  label: string; // ex. « Séq. 1 »
  value: number; // 0 → 1
}

export interface SubjectMastery {
  subjectId: SubjectId;
  history: MasteryPoint[];
}

export interface Competency {
  id: string;
  label: string;
  subjectId: SubjectId;
  level: number; // 0 → 1
  acquired: boolean;
  source: 'lab' | 'exercices';
}

export interface ActivityEvent {
  id: string;
  at: number; // horodatage ms
  kind: 'lesson' | 'lab' | 'challenge' | 'exercise' | 'question' | 'document' | 'correction' | 'flashcards' | 'quiz';
  subjectId: SubjectId;
  title: string;
  detail: string;
  score?: number; // 0 → 100
  /** Clé de l'activité (même contenu) : les tentatives d'un même jour sont regroupées en une ligne. */
  group?: string;
  /** Nombre de tentatives regroupées dans cette ligne (calculé par `groupByDay`). */
  attempts?: number;
  /** Durée EXACTE (minutes) ; cumulée sur les tentatives regroupées par `groupByDay`. */
  minutes?: number;
}

export const ACQUIRED_THRESHOLD = 0.75;
const DAY = 86_400_000;

export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Jours fusionnés par date (minutes exactes additionnées ; actif si l'une des entrées l'est). */
function byDate(days: DayActivity[]) {
  const m = new Map<string, DayActivity>();
  for (const d of days) {
    const prev = m.get(d.date);
    m.set(d.date, prev ? { date: d.date, minutes: prev.minutes + d.minutes, active: isActiveDay(prev) || isActiveDay(d) } : { ...d, active: isActiveDay(d) });
  }
  return m;
}

/** Les n derniers jours (du plus ancien à aujourd'hui), jours vides compris. */
export function lastDays(days: DayActivity[], today: Date, n: number): DayActivity[] {
  const m = byDate(days);
  return Array.from({ length: n }, (_, i) => {
    const date = isoDay(addDays(today, i - n + 1));
    return m.get(date) ?? { date, minutes: 0, active: false };
  });
}

/** Jours consécutifs d'apprentissage. Si l'élève n'a pas encore travaillé aujourd'hui, la série d'hier compte encore. */
export function currentStreak(days: DayActivity[], today: Date): number {
  const m = byDate(days);
  let d = isActiveDay(m.get(isoDay(today))) ? today : addDays(today, -1);
  let n = 0;
  while (isActiveDay(m.get(isoDay(d)))) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}

/** Minutes de la semaine en cours (lundi → aujourd'hui). */
export function minutesThisWeek(days: DayActivity[], today: Date): number {
  const dow = (today.getDay() + 6) % 7; // lundi = 0
  // Somme des durées exactes (l'arrondi se fait à l'affichage).
  return lastDays(days, today, dow + 1).reduce((a, d) => a + d.minutes, 0);
}

export function totalMinutes(days: DayActivity[]) {
  return days.reduce((a, d) => a + d.minutes, 0);
}

/** Grille de régularité : semaines en colonnes (lundi → dimanche), niveau 0 à 4 ; null = jour futur. */
export function regularityGrid(days: DayActivity[], today: Date, weeks: number): (0 | 1 | 2 | 3 | 4 | null)[][] {
  const m = byDate(days);
  const dow = (today.getDay() + 6) % 7;
  const start = addDays(today, -dow - (weeks - 1) * 7);
  const level = (d: DayActivity | undefined) => (!d || !isActiveDay(d) ? 0 : d.minutes < 15 ? 1 : d.minutes < 35 ? 2 : d.minutes < 60 ? 3 : 4) as 0 | 1 | 2 | 3 | 4;
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const day = addDays(start, w * 7 + d);
      return day.getTime() > today.getTime() ? null : level(m.get(isoDay(day)));
    }),
  );
}

/** Taux de régularité : part des jours actifs sur la période (jours écoulés seulement). */
export function regularityRate(days: DayActivity[], today: Date, n: number): number {
  const window = lastDays(days, today, n);
  return window.filter(isActiveDay).length / n;
}

export const latest = (s: SubjectMastery) => s.history[s.history.length - 1]?.value ?? 0;
export const delta = (s: SubjectMastery) => (s.history.length < 2 ? 0 : latest(s) - s.history[s.history.length - 2].value);

export function overallMastery(subjects: SubjectMastery[]): number {
  return subjects.length ? subjects.reduce((a, s) => a + latest(s), 0) / subjects.length : 0;
}

/** Compétences démontrées dans MHÉVORA LAB (essais évalués uniquement, pas la démonstration). */
export function competenciesFromLab(reports: AttemptReport[], subjectOf: (simulationId: string) => SubjectId): Competency[] {
  const acc = new Map<string, { label: string; subjectId: SubjectId; ok: number; total: number }>();
  for (const r of reports) {
    if (r.mode === 'demo') continue;
    for (const c of r.competencies) {
      const e = acc.get(c.id) ?? { label: c.label, subjectId: subjectOf(r.simulationId), ok: 0, total: 0 };
      e.total++;
      if (c.mastered) e.ok++;
      acc.set(c.id, e);
    }
  }
  return [...acc.entries()].map(([id, e]) => {
    const level = e.ok / e.total;
    return { id, label: e.label, subjectId: e.subjectId, level, acquired: level >= ACQUIRED_THRESHOLD && e.ok >= 1, source: 'lab' as const };
  });
}

export function eventsFromLab(reports: AttemptReport[], subjectOf: (id: string) => SubjectId, titleOf: (id: string) => string): ActivityEvent[] {
  return reports
    .filter((r) => r.mode !== 'demo')
    .map((r) => ({
      id: `lab-${r.simulationId}-${r.finishedAt}`,
      at: r.finishedAt,
      kind: 'lab' as const,
      subjectId: subjectOf(r.simulationId),
      title: titleOf(r.simulationId),
      detail: `${r.mode === 'guided' ? 'Mode guidé' : 'Mode pratique'} · ${Math.max(1, Math.round((r.finishedAt - r.startedAt) / 60_000))} min`,
      score: r.score,
    }));
}

/** Regroupe l'historique par jour, du plus récent au plus ancien. */
export function groupByDay(events: ActivityEvent[], today: Date): { label: string; events: ActivityEvent[] }[] {
  const sorted = [...events].sort((a, b) => b.at - a.at);
  const groups: { key: string; label: string; events: ActivityEvent[] }[] = [];
  for (const e of sorted) {
    const key = isoDay(new Date(e.at));
    const diff = Math.round((new Date(isoDay(today)).getTime() - new Date(key).getTime()) / DAY);
    const label = diff === 0 ? 'Aujourd’hui' : diff === 1 ? 'Hier' : new Date(e.at).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    const g = groups[groups.length - 1];
    // Plusieurs tentatives de la même activité le même jour : une seule ligne (la plus récente), avec leur nombre.
    const same = g && g.key === key && e.group ? g.events.find((x) => x.group === e.group) : undefined;
    if (same) {
      same.attempts = (same.attempts ?? 1) + 1;
      if (same.minutes !== undefined && e.minutes !== undefined) same.minutes += e.minutes;
    }
    else if (g && g.key === key) g.events.push({ ...e, attempts: 1 });
    else groups.push({ key, label, events: [{ ...e, attempts: 1 }] });
  }
  return groups.map(({ label, events: ev }) => ({ label, events: ev }));
}

/* ---------- Géométrie des graphiques ---------- */

/** Points d'une courbe dans un cadre (valeurs 0 → 1). */
export function linePoints(values: number[], width: number, height: number, pad = 8): { x: number; y: number }[] {
  const n = values.length;
  return values.map((v, i) => ({
    x: n === 1 ? width / 2 : pad + (i * (width - 2 * pad)) / (n - 1),
    y: pad + (1 - Math.max(0, Math.min(1, v))) * (height - 2 * pad),
  }));
}

/** Tracé lissé (courbe de Catmull-Rom convertie en Bézier). */
export function smoothPath(pts: { x: number; y: number }[]): string {
  if (!pts.length) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

/** Hauteur relative de chaque barre (la plus haute = 1 ; l'objectif quotidien sert de plancher d'échelle). */
export function barScale(values: number[], floor = 1): number[] {
  const max = Math.max(floor, ...values);
  return values.map((v) => v / max);
}

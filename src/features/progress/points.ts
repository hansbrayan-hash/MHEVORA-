import type { Activity, ActivityKind } from '@/tracking/types';
import { addDays, isActiveDay, isoDay, type DayActivity } from './model';

/**
 * Points MHÉVORA : une règle simple, entièrement affichée à l'élève.
 *  - 1 point par journée active (même règle que la régularité : activité terminée, réponse évaluée ou 1 min de travail) ;
 *  - 1 point bonus si, ce jour-là, au moins une activité pédagogique a été terminée avec un vrai travail ;
 *  - au maximum 2 points par jour : refaire dix fois la même activité ne rapporte rien de plus.
 * Les points sont recalculés à partir du journal : aucun compteur à part, rien ne peut se désynchroniser.
 */
export const POINTS_PER_ACTIVE_DAY = 1;
export const BONUS_POINTS = 1;
export const MAX_POINTS_PER_DAY = 2;

/** Activités pédagogiques qui peuvent donner le bonus (une question posée ou un document importé n'en font pas partie). */
export const BONUS_KINDS: ActivityKind[] = ['lesson', 'exercise', 'correction', 'quiz', 'flashcards', 'lab'];

/** Travail réel minimal pour le bonus : au moins une minute suivie, ou une réponse évaluée. */
export const BONUS_MIN_ACTIVE_MS = 60_000;

export function earnsBonus(a: Activity): boolean {
  return !a.deleted && a.status === 'completed' && BONUS_KINDS.includes(a.kind) && (a.activeMs >= BONUS_MIN_ACTIVE_MS || a.evidence.length > 0);
}

export interface DayPoints {
  date: string;
  active: boolean;
  bonus: boolean;
  points: number;
}

/** Points de chaque journée (clé AAAA-MM-JJ). Le jour d'une activité est celui où elle a commencé, comme dans la régularité. */
export function dailyPoints(days: DayActivity[], activities: Activity[]): Map<string, DayPoints> {
  const active = new Set<string>();
  for (const d of days) if (isActiveDay(d)) active.add(d.date);
  const bonusDays = new Set<string>();
  for (const a of activities) if (earnsBonus(a)) bonusDays.add(isoDay(new Date(a.startedAt)));
  const out = new Map<string, DayPoints>();
  for (const date of active) {
    const bonus = bonusDays.has(date);
    out.set(date, { date, active: true, bonus, points: Math.min(MAX_POINTS_PER_DAY, POINTS_PER_ACTIVE_DAY + (bonus ? BONUS_POINTS : 0)) });
  }
  return out;
}

export interface PointsSummary {
  total: number;
  /** Depuis lundi (semaine du lundi au dimanche, comme l'objectif hebdomadaire). */
  thisWeek: number;
  today: number;
  activeDays: number;
  bonusDays: number;
}

export function pointsSummary(days: DayActivity[], activities: Activity[], today: Date): PointsSummary {
  const map = dailyPoints(days, activities);
  const t = isoDay(today);
  const monday = isoDay(addDays(today, -((today.getDay() + 6) % 7)));
  let total = 0;
  let thisWeek = 0;
  let bonusDays = 0;
  for (const d of map.values()) {
    if (d.date > t) continue;
    total += d.points;
    if (d.date >= monday) thisWeek += d.points;
    if (d.bonus) bonusDays++;
  }
  return { total, thisWeek, today: map.get(t)?.points ?? 0, activeDays: [...map.values()].filter((d) => d.date <= t).length, bonusDays };
}

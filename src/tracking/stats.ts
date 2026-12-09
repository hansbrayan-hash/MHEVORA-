import { findChapter } from '@/content/programme';
import { addDays, isoDay, type DayActivity } from '@/features/progress/model';
import type { SubjectId } from '@/types/education';
import { evaluateCompetencies, type CompetencyState } from './competencies';
import type { Activity, ActivityKind } from './types';

/**
 * Statistiques pédagogiques : UNE seule fonction, calculée à partir du journal d'activités.
 * Elle sert à la fois au tableau de bord général et au détail de chaque matière.
 */
export interface Stats {
  minutes: number;
  activities: number;
  byKind: Partial<Record<ActivityKind, number>>;
  days: DayActivity[];
  chapters: { subjectId: SubjectId; chapterId: string; title: string; activities: number; minutes: number }[];
  notions: { id: string; count: number }[];
  /** Erreurs rencontrées au moins deux fois ; « corrigée » si une réussite sur la même compétence a suivi. */
  recurringErrors: { code: string; label: string; count: number; lastAt: number; resolved: boolean }[];
  competencies: CompetencyState[];
  confirmed: CompetencyState[];
  inProgress: CompetencyState[];
  /** Évolution hebdomadaire (de la plus ancienne à la plus récente) ; successRate null = aucune évaluation cette semaine-là. */
  weeks: { start: string; minutes: number; activities: number; successRate: number | null }[];
  /** Évolution après correction : score avant / après pour chaque reprise. */
  corrections: { activityId: string; title: string; before: number | null; after: number | null }[];
  /** Maîtrise : moyenne des compétences évaluées (null si aucune n'a encore été évaluée — ce n'est pas un échec). */
  mastery: number | null;
  /** Activités interrompues, à reprendre. */
  resumable: Activity[];
  /** Activités dont la matière doit être confirmée par l'élève. */
  pendingClassification: Activity[];
}

const MAX_MINUTES_PER_ACTIVITY = 240;

export const minutesOf = (a: Activity) => Math.min(MAX_MINUTES_PER_ACTIVITY, a.activeMs / 60_000);

/** Lundi de la semaine d'une date. */
const weekStart = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));

export function computeStats(all: Activity[], opts: { subjectId?: SubjectId; today?: Date; weeks?: number } = {}): Stats {
  const today = opts.today ?? new Date();
  const live = all.filter((a) => !a.deleted);
  const activities = opts.subjectId ? live.filter((a) => a.subjectId === opts.subjectId && a.classification.status === 'confirmed') : live;
  const counted = activities.filter((a) => a.activeMs > 0 || a.status === 'completed');

  const byKind: Partial<Record<ActivityKind, number>> = {};
  const dayMap = new Map<string, number>();
  const chapterMap = new Map<string, Stats['chapters'][number]>();
  const notionMap = new Map<string, number>();
  for (const a of counted) {
    byKind[a.kind] = (byKind[a.kind] ?? 0) + 1;
    const m = minutesOf(a);
    const key = isoDay(new Date(a.startedAt));
    dayMap.set(key, (dayMap.get(key) ?? 0) + m);
    if (a.subjectId && a.chapterId && a.classification.status === 'confirmed') {
      const k = `${a.subjectId}/${a.chapterId}`;
      const c = chapterMap.get(k) ?? { subjectId: a.subjectId, chapterId: a.chapterId, title: findChapter(a.subjectId, a.chapterId)?.title ?? a.chapterId, activities: 0, minutes: 0 };
      c.activities++;
      c.minutes += m;
      chapterMap.set(k, c);
    }
    if (a.classification.status === 'confirmed') for (const nId of a.notions) notionMap.set(nId, (notionMap.get(nId) ?? 0) + 1);
  }

  const competencies = evaluateCompetencies(activities);

  // Erreurs récurrentes et leur évolution.
  const errMap = new Map<string, { code: string; label: string; count: number; lastAt: number; competencyId?: string }>();
  for (const a of counted) for (const e of a.errors) {
    const x = errMap.get(e.code) ?? { code: e.code, label: e.label, count: 0, lastAt: 0, competencyId: e.competencyId };
    x.count++;
    x.lastAt = Math.max(x.lastAt, a.endedAt ?? a.startedAt);
    errMap.set(e.code, x);
  }
  const recurringErrors = [...errMap.values()]
    .filter((e) => e.count >= 2)
    .map((e) => ({
      code: e.code,
      label: e.label,
      count: e.count,
      lastAt: e.lastAt,
      resolved: !!e.competencyId && activities.some((a) => a.evidence.some((v) => v.competencyId === e.competencyId && v.outcome === 'success' && v.independent && !v.selfReported && v.at > e.lastAt)),
    }))
    .sort((a, b) => b.count - a.count);

  // Évolution hebdomadaire.
  const nWeeks = opts.weeks ?? 8;
  const first = weekStart(addDays(today, -7 * (nWeeks - 1)));
  const weeks = Array.from({ length: nWeeks }, (_, i) => ({ start: isoDay(addDays(first, i * 7)), minutes: 0, activities: 0, ok: 0, total: 0 }));
  for (const a of counted) {
    const idx = Math.floor((new Date(isoDay(new Date(a.startedAt))).getTime() - new Date(isoDay(first)).getTime()) / (7 * 86_400_000));
    if (idx < 0 || idx >= nWeeks) continue;
    weeks[idx].minutes += minutesOf(a);
    weeks[idx].activities++;
    for (const e of a.evidence) {
      weeks[idx].total++;
      weeks[idx].ok += e.outcome === 'success' ? 1 : e.outcome === 'partial' ? 0.5 : 0;
    }
  }

  const byId = new Map(live.map((a) => [a.id, a]));
  const corrections = activities
    .filter((a) => a.kind === 'correction' && a.followUpOf)
    .map((a) => ({ activityId: a.id, title: a.title, before: byId.get(a.followUpOf!)?.result?.score ?? null, after: a.result?.score ?? null }));

  const assessed = competencies.filter((c) => c.level !== null);
  return {
    minutes: Math.round(counted.reduce((s, a) => s + minutesOf(a), 0)),
    activities: counted.length,
    byKind,
    days: [...dayMap.entries()].map(([date, minutes]) => ({ date, minutes: Math.round(minutes) })),
    chapters: [...chapterMap.values()].sort((a, b) => b.minutes - a.minutes),
    notions: [...notionMap.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count),
    recurringErrors,
    competencies,
    confirmed: competencies.filter((c) => c.status === 'confirmed'),
    inProgress: competencies.filter((c) => c.status === 'in_progress').sort((a, b) => (b.level ?? 0) - (a.level ?? 0)),
    weeks: weeks.map((w) => ({ start: w.start, minutes: Math.round(w.minutes), activities: w.activities, successRate: w.total ? Math.round((w.ok / w.total) * 100) / 100 : null })),
    corrections,
    mastery: assessed.length ? Math.round((assessed.reduce((s, c) => s + (c.level ?? 0), 0) / assessed.length) * 100) / 100 : null,
    resumable: activities.filter((a) => (a.status === 'in_progress' || a.status === 'paused') && a.resume).sort((a, b) => b.updatedAt - a.updatedAt),
    // Les brouillons non envoyés ne sont pas « à confirmer » : seulement les questions et documents soumis.
    pendingClassification: live.filter((a) => a.classification.status === 'pending' && a.status === 'completed'),
  };
}

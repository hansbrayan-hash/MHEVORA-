import { isStudentSubject, TERMINALE_C } from '@/constants/subjects';
import { findChapter } from '@/content/programme';
import { addDays, isoDay, type DayActivity } from '@/features/progress/model';
import type { SubjectId } from '@/types/education';
import { evaluateCompetencies, type CompetencyState } from './competencies';
import { evaluateNotions, type NotionState } from './notions';
import type { Activity, ActivityKind } from './types';

/**
 * Statistiques pédagogiques : UNE seule fonction, calculée à partir du journal d'activités.
 * Elle sert à la fois au tableau de bord général et au détail de chaque matière.
 */
export interface Stats {
  /** Durée totale : somme des durées exactes, arrondie une seule fois à la fin. */
  minutes: number;
  activities: number;
  byKind: Partial<Record<ActivityKind, number>>;
  /** Minutes EXACTES par jour (non arrondies) : chaque total calculé à partir de ces jours est arrondi à la fin. */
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
  /** Dossier pédagogique : état de chaque notion travaillée (découverte → maîtrisée). */
  notionStates: NotionState[];
  /** Évolution mensuelle (6 derniers mois, du plus ancien au plus récent). */
  months: { month: string; label: string; minutes: number; activities: number; successRate: number | null }[];
  /**
   * Vue générale uniquement : synthèse par matière de l'élève. Chaque activité compte dans UNE seule matière ;
   * celles qui restent à ranger (matière incertaine) sont comptées à part, jamais attribuées au hasard.
   * Les minutes de chaque matière et le total sont arrondis séparément, chacun sur sa somme exacte :
   * une matière affiche la même durée ici et dans son espace, et le total ne dépend pas des arrondis intermédiaires.
   */
  bySubject: { subjectId: SubjectId; minutes: number; activities: number; mastery: number | null; confirmed: number }[];
  unclassified: { minutes: number; activities: number };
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

  // Évolution mensuelle.
  const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() - 5 + i, 1);
    return { month: monthKey(d), label: d.toLocaleDateString('fr-FR', { month: 'short' }), minutes: 0, activities: 0, ok: 0, total: 0 };
  });
  for (const a of counted) {
    const m = months.find((x) => x.month === monthKey(new Date(a.startedAt)));
    if (!m) continue;
    m.minutes += minutesOf(a);
    m.activities++;
    for (const e of a.evidence) {
      m.total++;
      m.ok += e.outcome === 'success' ? 1 : e.outcome === 'partial' ? 0.5 : 0;
    }
  }

  // Synthèse par matière (vue générale) : partition exacte des activités comptées.
  const bySubject: Stats['bySubject'] = [];
  const unclassified = { minutes: 0, activities: 0 };
  if (!opts.subjectId) {
    const acc = new Map<SubjectId, { minutes: number; activities: number }>(TERMINALE_C.map((id) => [id, { minutes: 0, activities: 0 }]));
    for (const a of counted) {
      const bucket = a.classification.status === 'confirmed' && isStudentSubject(a.subjectId) ? acc.get(a.subjectId) : undefined;
      const target = bucket ?? unclassified;
      target.minutes += minutesOf(a);
      target.activities++;
    }
    for (const [subjectId, v] of acc) {
      const own = competencies.filter((c) => c.subjectId === subjectId && c.level !== null);
      bySubject.push({
        subjectId,
        minutes: Math.round(v.minutes), // somme exacte de la matière, arrondie à la fin
        activities: v.activities,
        mastery: own.length ? Math.round((own.reduce((x, c) => x + (c.level ?? 0), 0) / own.length) * 100) / 100 : null,
        confirmed: own.filter((c) => c.status === 'confirmed').length,
      });
    }
    unclassified.minutes = Math.round(unclassified.minutes);
  }

  const assessed = competencies.filter((c) => c.level !== null);
  return {
    // Somme des durées exactes de toutes les activités comptées (= matières + à ranger, sans double compte), arrondie à la fin.
    minutes: Math.round(counted.reduce((s, a) => s + minutesOf(a), 0)),
    activities: counted.length,
    byKind,
    days: [...dayMap.entries()].map(([date, minutes]) => ({ date, minutes })),
    chapters: [...chapterMap.values()].sort((a, b) => b.minutes - a.minutes).map((c) => ({ ...c, minutes: Math.round(c.minutes) })),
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
    notionStates: evaluateNotions(activities).filter((n) => !opts.subjectId || n.subjectId === opts.subjectId),
    months: months.map((m) => ({ month: m.month, label: m.label, minutes: Math.round(m.minutes), activities: m.activities, successRate: m.total ? Math.round((m.ok / m.total) * 100) / 100 : null })),
    bySubject,
    unclassified,
  };
}

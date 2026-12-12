import { isStudentSubject, TERMINALE_C } from '@/constants/subjects';
import { findChapter } from '@/content/programme';
import { addDays, isoDay, MIN_ACTIVE_MINUTES, type DayActivity } from '@/features/progress/model';
import type { SubjectId } from '@/types/education';
import { EVALUATIVE_KINDS, evaluateCompetencies, type CompetencyState } from './competencies';
import { evaluateNotions, type NotionState } from './notions';
import type { Activity, ActivityKind, Evidence } from './types';
import { attemptKey, groupAttempts } from './attempts';

/**
 * VOCABULAIRE (le même dans toute l'application) :
 * - « Bonnes réponses » : taux BRUT de réponses correctes = réponses correctes / réponses évaluées par MHÉVORA.
 *   Ce n'est PAS une preuve de maîtrise.
 * - « Compétence confirmée » : compétence qui a satisfait aux critères pédagogiques de validation
 *   (tracking/competencies.ts : CONFIRMATION_RULES).
 *
 * Seuil d'affichage : aucun pourcentage de bonnes réponses n'est affiché avant MIN_EVALUATIONS_FOR_RATE évaluations
 * pertinentes. Ce seuil sert seulement à éviter un « 100 % » trompeur après une ou deux réponses ;
 * il est DISTINCT de la validation d'une compétence (atteindre 3 évaluations ne confirme rien).
 */
export const MIN_EVALUATIONS_FOR_RATE = 3;

/** Bonnes réponses d'un périmètre (général, matière, semaine, mois). rate = null tant que total < MIN_EVALUATIONS_FOR_RATE. */
export interface GoodAnswers {
  /** Réponses correctes. */
  correct: number;
  /**
   * Réponses partiellement justes : comptées comme NON justes dans le taux (taux brut),
   * mais gardées à part pour rester identifiables (corrections pédagogiques, libellés).
   */
  partial: number;
  /** Évaluations pertinentes (réponses évaluées par MHÉVORA). */
  total: number;
  /** correct / total (0 → 1), ou null si moins de MIN_EVALUATIONS_FOR_RATE évaluations. */
  rate: number | null;
}

/**
 * Évaluations pertinentes d'une activité : réponses d'une activité évaluative (quiz, exercice, LAB, correction,
 * flashcards) rangée avec certitude dans une matière. Les auto-évaluations (flashcards « je savais ») ne sont pas
 * des réponses vérifiées : elles ne comptent pas dans les bonnes réponses.
 */
export function relevantEvidence(a: Activity): Evidence[] {
  if (a.deleted || !a.subjectId || a.classification.status !== 'confirmed' || !EVALUATIVE_KINDS.includes(a.kind)) return [];
  return a.evidence.filter((e) => !e.selfReported);
}

/** Libellé unique des bonnes réponses, affiché après « Bonnes réponses : » (jamais présenté comme une maîtrise). */
export function goodAnswersText(g: GoodAnswers): string {
  if (!g.total) return 'pas encore évalué';
  if (g.rate === null) return `${g.total}/${MIN_EVALUATIONS_FOR_RATE} évaluations : pourcentage affiché dès ${MIN_EVALUATIONS_FOR_RATE}`;
  const partial = g.partial ? `, dont ${g.partial} partiellement juste${g.partial > 1 ? 's' : ''} non comptée${g.partial > 1 ? 's' : ''}` : '';
  return `${Math.round(g.rate * 100)} % (${g.correct}/${g.total}${partial})`;
}

/** Statut d'une réponse évaluée, tel qu'il apparaît dans les corrections (le partiel reste distinct du faux). */
export const OUTCOME_LABEL: Record<Evidence['outcome'], string> = { success: 'Juste', partial: 'Partiellement juste', failure: 'À revoir' };

export function goodAnswersOf(items: Evidence[]): GoodAnswers {
  const correct = items.filter((e) => e.outcome === 'success').length;
  const partial = items.filter((e) => e.outcome === 'partial').length;
  const total = items.length;
  return { correct, partial, total, rate: total >= MIN_EVALUATIONS_FOR_RATE ? Math.round((correct / total) * 100) / 100 : null };
}

/**
 * Statistiques pédagogiques : UNE seule fonction, calculée à partir du journal d'activités.
 * Elle sert à la fois au tableau de bord général et au détail de chaque matière.
 */
export interface Stats {
  /** Durée totale EXACTE (somme des durées des activités, indépendante des matières). Toutes les durées de Stats sont exactes : arrondi uniquement à l’affichage. */
  minutes: number;
  /**
   * Nombre de TENTATIVES comptées (chaque ouverture avec du travail réel ; le temps total les inclut toutes).
   * Pour le nombre d'activités différentes, voir `distinct`.
   */
  activities: number;
  /** Nombre d'activités DIFFÉRENTES (les tentatives d'un même contenu comptent pour une). */
  distinct: number;
  byKind: Partial<Record<ActivityKind, number>>;
  /** Activités différentes par type. */
  distinctByKind: Partial<Record<ActivityKind, number>>;
  /** Minutes EXACTES par jour (non arrondies) : chaque total calculé à partir de ces jours est arrondi à la fin. */
  days: DayActivity[];
  chapters: { subjectId: SubjectId; chapterId: string; title: string; activities: number; distinct: number; minutes: number }[];
  notions: { id: string; count: number }[];
  /** Erreurs rencontrées au moins deux fois ; « corrigée » si une réussite sur la même compétence a suivi. */
  recurringErrors: { code: string; label: string; count: number; lastAt: number; resolved: boolean }[];
  competencies: CompetencyState[];
  confirmed: CompetencyState[];
  inProgress: CompetencyState[];
  /**
   * Évolution hebdomadaire (de la plus ancienne à la plus récente).
   * successRate = taux de bonnes réponses de la semaine ; null si moins de MIN_EVALUATIONS_FOR_RATE évaluations.
   */
  weeks: { start: string; minutes: number; activities: number; successRate: number | null; evaluations: number }[];
  /** Évolution après correction : score avant / après pour chaque reprise. */
  corrections: { activityId: string; title: string; before: number | null; after: number | null }[];
  /** Bonnes réponses du périmètre (taux brut, affiché seulement à partir de MIN_EVALUATIONS_FOR_RATE évaluations). */
  goodAnswers: GoodAnswers;
  /**
   * Activités interrompues, à reprendre : une seule entrée par activité (la tentative la plus récente),
   * et seulement si cette dernière tentative n'est pas terminée.
   */
  resumable: Activity[];
  /** Nombre de tentatives (non supprimées) de chaque activité, par clé `attemptKey`. */
  attemptsByKey: Record<string, number>;
  /** Temps EXACT cumulé de toutes les tentatives de chaque activité (minutes), par clé `attemptKey`. */
  attemptMinutesByKey: Record<string, number>;
  /** Activités dont la matière doit être confirmée par l'élève. */
  pendingClassification: Activity[];
  /** Dossier pédagogique : état de chaque notion travaillée (découverte → maîtrisée). */
  notionStates: NotionState[];
  /** Évolution mensuelle (6 derniers mois, du plus ancien au plus récent). */
  months: { month: string; label: string; minutes: number; activities: number; successRate: number | null; evaluations: number }[];
  /**
   * Vue générale uniquement : synthèse par matière de l'élève. Chaque activité compte dans UNE seule matière ;
   * celles qui restent à ranger (matière incertaine) sont comptées à part, jamais attribuées au hasard.
   * Les minutes de chaque matière et le total sont arrondis séparément, chacun sur sa somme exacte :
   * une matière affiche la même durée ici et dans son espace, et le total ne dépend pas des arrondis intermédiaires.
   */
  bySubject: { subjectId: SubjectId; minutes: number; activities: number; distinct: number; goodAnswers: GoodAnswers; confirmed: number }[];
  unclassified: { minutes: number; activities: number; distinct: number };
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
  const kindKeys = new Map<ActivityKind, Set<string>>();
  const chapterKeys = new Map<string, Set<string>>();
  const addKey = <K,>(m: Map<K, Set<string>>, k: K, a: Activity) => m.set(k, (m.get(k) ?? new Set<string>()).add(attemptKey(a)));
  const dayMap = new Map<string, number>();
  const pedagogicalDays = new Set<string>(); // jours avec une activité terminée ou une réponse évaluée
  const chapterMap = new Map<string, Stats['chapters'][number]>();
  const notionMap = new Map<string, number>();
  for (const a of counted) {
    byKind[a.kind] = (byKind[a.kind] ?? 0) + 1;
    addKey(kindKeys, a.kind, a);
    const m = minutesOf(a);
    const key = isoDay(new Date(a.startedAt));
    dayMap.set(key, (dayMap.get(key) ?? 0) + m);
    if (a.status === 'completed' || a.evidence.length) pedagogicalDays.add(key);
    if (a.subjectId && a.chapterId && a.classification.status === 'confirmed') {
      const k = `${a.subjectId}/${a.chapterId}`;
      const c = chapterMap.get(k) ?? { subjectId: a.subjectId, chapterId: a.chapterId, title: findChapter(a.subjectId, a.chapterId)?.title ?? a.chapterId, activities: 0, distinct: 0, minutes: 0 };
      c.activities++;
      addKey(chapterKeys, k, a);
      c.distinct = chapterKeys.get(k)!.size;
      c.minutes += m;
      chapterMap.set(k, c);
    }
    if (a.classification.status === 'confirmed') for (const nId of a.notions) notionMap.set(nId, (notionMap.get(nId) ?? 0) + 1);
  }

  const competencies = evaluateCompetencies(activities);
  const attemptGroups = groupAttempts(activities);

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
  const weeks = Array.from({ length: nWeeks }, (_, i) => ({ start: isoDay(addDays(first, i * 7)), minutes: 0, activities: 0, evidence: [] as Evidence[] }));
  for (const a of counted) {
    const idx = Math.floor((new Date(isoDay(new Date(a.startedAt))).getTime() - new Date(isoDay(first)).getTime()) / (7 * 86_400_000));
    if (idx < 0 || idx >= nWeeks) continue;
    weeks[idx].minutes += minutesOf(a);
    weeks[idx].activities++;
    weeks[idx].evidence.push(...relevantEvidence(a));
  }

  const byId = new Map(live.map((a) => [a.id, a]));
  const corrections = activities
    .filter((a) => a.kind === 'correction' && a.followUpOf)
    .map((a) => ({ activityId: a.id, title: a.title, before: byId.get(a.followUpOf!)?.result?.score ?? null, after: a.result?.score ?? null }));

  // Évolution mensuelle.
  const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() - 5 + i, 1);
    return { month: monthKey(d), label: d.toLocaleDateString('fr-FR', { month: 'short' }), minutes: 0, activities: 0, evidence: [] as Evidence[] };
  });
  for (const a of counted) {
    const m = months.find((x) => x.month === monthKey(new Date(a.startedAt)));
    if (!m) continue;
    m.minutes += minutesOf(a);
    m.activities++;
    m.evidence.push(...relevantEvidence(a));
  }

  // Synthèse par matière (vue générale) : partition exacte des activités comptées.
  const bySubject: Stats['bySubject'] = [];
  const unclassified = { minutes: 0, activities: 0, distinct: 0 };
  const unclassifiedKeys = new Set<string>();
  if (!opts.subjectId) {
    const acc = new Map<SubjectId, { minutes: number; activities: number; keys: Set<string> }>(TERMINALE_C.map((id) => [id, { minutes: 0, activities: 0, keys: new Set<string>() }]));
    for (const a of counted) {
      const bucket = a.classification.status === 'confirmed' && isStudentSubject(a.subjectId) ? acc.get(a.subjectId) : undefined;
      const target = bucket ?? unclassified;
      target.minutes += minutesOf(a);
      target.activities++;
      (bucket ? bucket.keys : unclassifiedKeys).add(attemptKey(a));
    }
    unclassified.distinct = unclassifiedKeys.size;
    for (const [subjectId, v] of acc) {
      const own = competencies.filter((c) => c.subjectId === subjectId && c.level !== null);
      bySubject.push({
        subjectId,
        minutes: v.minutes, // somme exacte de la matière (arrondie seulement à l'affichage)
        activities: v.activities,
        distinct: v.keys.size,
        // Même périmètre que l'espace matière (computeStats avec subjectId) : même chiffre partout.
        goodAnswers: goodAnswersOf(activities.filter((a) => a.subjectId === subjectId).flatMap(relevantEvidence)),
        confirmed: own.filter((c) => c.status === 'confirmed').length,
      });
    }
  }

  return {
    // Somme des durées exactes de toutes les activités comptées (= matières + à ranger, sans double compte),
    // calculée directement sur les activités, jamais à partir des matières. Arrondie seulement à l'affichage.
    minutes: counted.reduce((s, a) => s + minutesOf(a), 0),
    activities: counted.length,
    distinct: new Set(counted.map(attemptKey)).size,
    byKind,
    distinctByKind: Object.fromEntries([...kindKeys].map(([k, set]) => [k, set.size])) as Partial<Record<ActivityKind, number>>,
    days: [...dayMap.entries()].map(([date, minutes]) => ({ date, minutes, active: pedagogicalDays.has(date) || minutes >= MIN_ACTIVE_MINUTES })),
    chapters: [...chapterMap.values()].sort((a, b) => b.minutes - a.minutes),
    notions: [...notionMap.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count),
    recurringErrors,
    competencies,
    confirmed: competencies.filter((c) => c.status === 'confirmed'),
    inProgress: competencies.filter((c) => c.status === 'in_progress').sort((a, b) => (b.level ?? 0) - (a.level ?? 0)),
    weeks: weeks.map((w) => ({ start: w.start, minutes: w.minutes, activities: w.activities, successRate: goodAnswersOf(w.evidence).rate, evaluations: w.evidence.length })),
    corrections,
    goodAnswers: goodAnswersOf(activities.flatMap(relevantEvidence)),
    resumable: attemptGroups.map((g) => g.latest).filter((a) => (a.status === 'in_progress' || a.status === 'paused') && a.resume),
    attemptsByKey: Object.fromEntries(attemptGroups.map((g) => [attemptKey(g.latest), g.attempts])),
    attemptMinutesByKey: Object.fromEntries(attemptGroups.map((g) => [attemptKey(g.latest), g.minutes])),
    // Les brouillons non envoyés ne sont pas « à confirmer » : seulement les questions et documents soumis.
    pendingClassification: live.filter((a) => a.classification.status === 'pending' && a.status === 'completed'),
    notionStates: evaluateNotions(activities).filter((n) => !opts.subjectId || n.subjectId === opts.subjectId),
    months: months.map((m) => ({ month: m.month, label: m.label, minutes: m.minutes, activities: m.activities, successRate: goodAnswersOf(m.evidence).rate, evaluations: m.evidence.length })),
    bySubject,
    unclassified,
  };
}

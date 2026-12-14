import { chapterGuide, dimensionsOf, type ChapterObjective, type Dimension } from '@/content/objectives';
import { DECKS, QUIZZES } from '@/content/practice';
import { chaptersOf, competencyLabel, type ChapterPlan } from '@/content/programme';
import type { SubjectId } from '@/types/education';
import { judgeEvidence, type EvidenceItem } from './competencies';
import type { Activity, Evidence } from './types';

/**
 * Suivi pédagogique : Matière → Chapitre → Objectif → niveaux (connaissance, compréhension, application…).
 * Tout est recalculé à partir du journal d'activités (persistant, synchronisé, propre à l'élève) :
 * aucune donnée n'est écrasée, chaque tentative garde ses réponses, ses erreurs et sa date.
 *
 * Poids pédagogique : une source ne prouve que ce qu'elle peut prouver.
 *  - cours lu, question posée : exposition seulement (« Découvert »), jamais une preuve ;
 *  - carte mémoire (« Je savais ») : connaissance seulement, auto-déclarée ;
 *  - question de questionnaire : le niveau indiqué sur la question ;
 *  - LAB, exercice, correction : application.
 * Un objectif n'est « Maîtrisé » que si TOUS ses niveaux sont acquis : une carte mémoire seule ne suffit jamais.
 */

export type AcquisitionState = 'not_studied' | 'discovered' | 'consolidating' | 'mastered';
export const ACQUISITION_LABEL: Record<AcquisitionState, string> = {
  not_studied: 'Non étudié',
  discovered: 'Découvert',
  consolidating: 'En consolidation',
  mastered: 'Maîtrisé',
};
export const ACQUISITION_ORDER: AcquisitionState[] = ['not_studied', 'discovered', 'consolidating', 'mastered'];

export type DimensionStatus = 'to_assess' | 'in_progress' | 'acquired';

/** Niveaux exigeants : mêmes critères qu'une compétence confirmée (3 réussites autonomes, 2 situations, 2 jours). */
const STRICT: Dimension[] = ['application', 'argumentation', 'expression'];
/** Niveaux de base : 2 réussites, 2 jours différents, la dernière réussie. */
export const BASIC_RULE = { successes: 2, days: 2 } as const;

export interface ResolvedEvidence {
  activityId: string;
  kind: Activity['kind'];
  competencyId: string;
  itemId?: string;
  level: Dimension | null;
  outcome: Evidence['outcome'];
  verified: boolean;
  selfReported: boolean;
  context: string;
  at: number;
}

const ITEM_LEVEL = new Map<string, Dimension>();
const ITEM_INFO = new Map<string, { label: string; explanation?: string; kind: 'quiz' | 'deck'; parentId: string; parentTitle: string }>();
for (const quiz of QUIZZES)
  for (const qu of quiz.questions) {
    ITEM_LEVEL.set(`${quiz.id}.${qu.id}`, qu.level);
    ITEM_INFO.set(`${quiz.id}.${qu.id}`, { label: qu.prompt, explanation: qu.explanation, kind: 'quiz', parentId: quiz.id, parentTitle: quiz.title });
  }
for (const deck of DECKS)
  for (const c of deck.cards) {
    ITEM_LEVEL.set(`${deck.id}.${c.id}`, 'connaissance');
    ITEM_INFO.set(`${deck.id}.${c.id}`, { label: c.front, explanation: c.back, kind: 'deck', parentId: deck.id, parentTitle: deck.title });
  }
export const itemInfo = (itemId: string) => ITEM_INFO.get(itemId);

/**
 * Élément précis de chaque preuve. Les anciennes preuves (sans `itemId`) d'un questionnaire ou d'un paquet
 * sont reliées à leur question seulement quand c'est certain : même nombre de réponses que de preuves,
 * dans le même ordre, avec la même compétence. Sinon elles restent non rattachées (jamais devinées).
 */
function reconstructItems(a: Activity): (string | undefined)[] {
  const out: (string | undefined)[] = a.evidence.map((e) => e.itemId);
  if (out.every(Boolean) || !a.refId) return out;
  let ordered: { id: string; competencyId: string }[] | null = null;
  if (a.kind === 'quiz') {
    const quiz = QUIZZES.find((x) => x.id === a.refId);
    const answers = a.result?.answers;
    if (quiz && answers && answers.length === quiz.questions.length) {
      ordered = quiz.questions.filter((_, i) => answers[i].answer !== '—').map((x) => ({ id: `${quiz.id}.${x.id}`, competencyId: x.competencyId }));
    } else if (quiz && a.evidence.length === quiz.questions.length) {
      ordered = quiz.questions.map((x) => ({ id: `${quiz.id}.${x.id}`, competencyId: x.competencyId }));
    }
  } else if (a.kind === 'flashcards') {
    const deck = DECKS.find((x) => x.id === a.refId);
    if (deck && a.evidence.length === deck.cards.length) ordered = deck.cards.map((c) => ({ id: `${deck.id}.${c.id}`, competencyId: c.competencyId }));
  }
  if (!ordered || ordered.length !== a.evidence.length || ordered.some((o, i) => o.competencyId !== a.evidence[i].competencyId)) return out;
  return out.map((x, i) => x ?? ordered![i].id);
}

const kindLevel = (kind: Activity['kind']): Dimension | null =>
  kind === 'flashcards' ? 'connaissance' : kind === 'lab' || kind === 'exercise' || kind === 'correction' ? 'application' : null;

export function resolveEvidence(a: Activity): ResolvedEvidence[] {
  const items = reconstructItems(a);
  return a.evidence.map((e, i) => {
    const itemId = items[i];
    return {
      activityId: a.id,
      kind: a.kind,
      competencyId: e.competencyId,
      itemId,
      level: e.level ?? (itemId ? ITEM_LEVEL.get(itemId) : undefined) ?? kindLevel(a.kind),
      outcome: e.outcome,
      verified: e.independent && !e.selfReported,
      selfReported: !!e.selfReported,
      context: `${a.kind}:${a.refId ?? a.id}`,
      at: e.at,
    };
  });
}

const dayKey = (t: number) => new Date(t).toDateString();

export interface DimensionProgress {
  id: Dimension;
  status: DimensionStatus;
  successes: number;
  attempts: number;
  /** Acquis uniquement grâce à l'auto-évaluation (cartes mémoire) : affiché comme tel. */
  selfReportedOnly: boolean;
  /** Une activité MHÉVORA existe-t-elle pour évaluer ce niveau ? */
  assessable: boolean;
  /** Ce qui manque pour l'acquérir (phrases courtes). */
  missing: string[];
}

export function judgeDimension(id: Dimension, ev: ResolvedEvidence[], assessable: boolean): DimensionProgress {
  const sorted = [...ev].sort((a, b) => a.at - b.at);
  const base = { id, attempts: sorted.length, assessable };
  if (!sorted.length) return { ...base, status: 'to_assess', successes: 0, selfReportedOnly: false, missing: [] };
  if (STRICT.includes(id)) {
    const j = judgeEvidence(sorted.map((e): EvidenceItem => ({ outcome: e.outcome, verified: e.verified, context: e.context, at: e.at })));
    const g = j.gaps;
    const missing = j.confirmed
      ? []
      : [
          g.successes ? `${g.successes} réussite${g.successes > 1 ? 's' : ''} sans aide de plus` : null,
          g.context ? 'une réussite dans une autre activité (autre questionnaire, exercice ou LAB)' : null,
          g.day ? 'une réussite un autre jour' : null,
          g.last ? 'réussir la prochaine fois (la dernière tentative n’est pas réussie)' : null,
          g.recent ? 'des réussites plus régulières (au moins 75 % sur les dernières)' : null,
        ].filter((x): x is string => !!x);
    return { ...base, status: j.confirmed ? 'acquired' : 'in_progress', successes: j.successes, selfReportedOnly: false, missing };
  }
  // Niveaux de base : la connaissance peut être auto-déclarée (cartes), pas la compréhension ni l'analyse.
  const wins = sorted.filter((e) => e.outcome === 'success' && (e.verified || (id === 'connaissance' && e.selfReported)));
  const days = new Set(wins.map((e) => dayKey(e.at))).size;
  const last = sorted[sorted.length - 1];
  const missing: string[] = [];
  const more = BASIC_RULE.successes - wins.length;
  if (more > 0) missing.push(more > 1 ? `${more} bonnes réponses de plus` : 'une bonne réponse de plus');
  if (days < BASIC_RULE.days) missing.push('une bonne réponse un autre jour');
  if (last.outcome !== 'success') missing.push('réussir la prochaine fois (la dernière réponse n’est pas juste)');
  const acquired = !missing.length;
  return { ...base, status: acquired ? 'acquired' : 'in_progress', successes: wins.length, selfReportedOnly: acquired && wins.every((w) => w.selfReported), missing };
}

export interface ItemResult {
  itemId: string;
  label: string;
  explanation?: string;
  attempts: number;
  lastOutcome: Evidence['outcome'];
  lastAt: number;
}

export interface ObjectiveError {
  code: string;
  label: string;
  count: number;
  lastAt: number;
  /** Une réussite sur le même point a suivi la dernière erreur. */
  resolved: boolean;
  /** Erreur décrite par une règle MHÉVORA (LAB) ; sinon c'est seulement une réponse fausse, sans cause attribuée. */
  identified: boolean;
}

export type Recommendation =
  | { type: 'lesson'; id: string; section: number; reason: string }
  | { type: 'quiz'; id: string; title: string; reason: string }
  | { type: 'deck'; id: string; title: string; reason: string }
  | { type: 'lab'; competencyId: string; reason: string };

export interface ObjectiveProgress {
  objective: ChapterObjective;
  state: AcquisitionState;
  dimensions: DimensionProgress[];
  /** Aucune preuve : diagnostic « À évaluer », rien n'est inventé. */
  toAssess: boolean;
  studied: boolean;
  succeeded: ItemResult[];
  notYet: ItemResult[];
  /** Compétences LAB réussies / pas encore (sans élément précis). */
  competencyResults: { competencyId: string; label: string; lastOutcome: Evidence['outcome'] }[];
  errors: ObjectiveError[];
  recommendations: Recommendation[];
  /** Niveaux visés qu'aucune activité MHÉVORA n'évalue encore. */
  unassessable: Dimension[];
}

const LAB_COMPETENCY = /^pct\.dosage\./;

function objectiveMatches(o: ChapterObjective, e: ResolvedEvidence) {
  return e.itemId ? !!o.items?.includes(e.itemId) : !!o.competencies?.includes(e.competencyId);
}

/** Niveaux qu'une activité MHÉVORA peut évaluer pour cet objectif. */
function assessableLevels(o: ChapterObjective): Set<Dimension> {
  const s = new Set<Dimension>();
  for (const it of o.items ?? []) {
    const l = ITEM_LEVEL.get(it);
    if (l) s.add(l);
  }
  if (o.competencies?.some((c) => LAB_COMPETENCY.test(c))) s.add('application');
  return s;
}

export function evaluateObjective(o: ChapterObjective, subjectId: SubjectId, activities: Activity[]): ObjectiveProgress {
  const live = activities.filter((a) => !a.deleted && a.subjectId === subjectId && a.classification.status === 'confirmed');
  const evidence = live.flatMap(resolveEvidence).filter((e) => objectiveMatches(o, e));
  const assessable = assessableLevels(o);
  const dimensions = o.dimensions.map((d) => judgeDimension(d, evidence.filter((e) => e.level === d), assessable.has(d)));

  const studied = live.some((a) => (a.kind === 'lesson' && o.lesson && a.refId === o.lesson.id && (a.status === 'completed' || a.activeMs >= 60_000)) || ((a.kind === 'question' || a.kind === 'document') && a.notions.some((n) => o.notions.includes(n))));
  let state: AcquisitionState = 'not_studied';
  if (dimensions.length && dimensions.every((d) => d.status === 'acquired')) state = 'mastered';
  else if (evidence.length) state = 'consolidating';
  else if (studied) state = 'discovered';

  // Dernier résultat de chaque question / carte (l'historique complet reste dans le journal).
  const byItem = new Map<string, ResolvedEvidence[]>();
  for (const e of evidence) if (e.itemId) byItem.set(e.itemId, [...(byItem.get(e.itemId) ?? []), e]);
  const results: ItemResult[] = [...byItem.entries()].map(([itemId, list]) => {
    const last = list.reduce((x, y) => (y.at >= x.at ? y : x));
    const info = ITEM_INFO.get(itemId);
    return { itemId, label: info?.label ?? itemId, explanation: info?.explanation, attempts: list.length, lastOutcome: last.outcome, lastAt: last.at };
  });
  const byCompetency = new Map<string, ResolvedEvidence>();
  for (const e of evidence) if (!e.itemId && (!byCompetency.get(e.competencyId) || byCompetency.get(e.competencyId)!.at <= e.at)) byCompetency.set(e.competencyId, e);

  // Erreurs réellement enregistrées : réponse fausse à une question de l'objectif, ou erreur détectée par le LAB.
  const errMap = new Map<string, ObjectiveError & { competencyId?: string }>();
  for (const a of live)
    for (const err of a.errors) {
      const fromItem = o.items?.includes(err.code);
      const fromLab = err.code.startsWith('lab.') && !!err.competencyId && !!o.competencies?.includes(err.competencyId);
      if (!fromItem && !fromLab) continue;
      const at = a.endedAt ?? a.updatedAt;
      const prev = errMap.get(err.code);
      errMap.set(err.code, {
        code: err.code,
        label: fromItem ? ITEM_INFO.get(err.code)?.label ?? err.label : err.label,
        count: (prev?.count ?? 0) + 1,
        lastAt: Math.max(prev?.lastAt ?? 0, at),
        resolved: false,
        identified: fromLab,
        competencyId: err.competencyId,
      });
    }
  const errors = [...errMap.values()]
    .map(({ competencyId, ...e }) => ({
      ...e,
      resolved: evidence.some((x) => x.outcome === 'success' && x.at > e.lastAt && (x.itemId ? x.itemId === e.code : x.competencyId === competencyId)),
    }))
    .sort((a, b) => Number(a.resolved) - Number(b.resolved) || b.lastAt - a.lastAt);

  const recommendations: Recommendation[] = [];
  const need = (d: Dimension) => dimensions.find((x) => x.id === d && x.status !== 'acquired');
  const knowledgeGap = need('connaissance');
  if (o.lesson && (!studied || knowledgeGap || errors.some((e) => !e.resolved))) recommendations.push({ type: 'lesson', id: o.lesson.id, section: o.lesson.section, reason: studied ? 'Revoir la méthode' : 'Découvrir la notion' });
  const parents = new Map<string, { kind: 'quiz' | 'deck'; title: string; levels: Set<Dimension> }>();
  for (const it of o.items ?? []) {
    const info = ITEM_INFO.get(it);
    if (!info) continue;
    const p = parents.get(info.parentId) ?? { kind: info.kind, title: info.parentTitle, levels: new Set<Dimension>() };
    p.levels.add(ITEM_LEVEL.get(it)!);
    parents.set(info.parentId, p);
  }
  for (const [id, p] of parents) {
    if (![...p.levels].some((l) => need(l))) continue;
    recommendations.push(p.kind === 'quiz' ? { type: 'quiz', id, title: p.title, reason: 'S’entraîner' } : { type: 'deck', id, title: p.title, reason: 'Mémoriser' });
  }
  const lab = o.competencies?.find((c) => LAB_COMPETENCY.test(c));
  if (lab && need('application')) recommendations.push({ type: 'lab', competencyId: lab, reason: 'Appliquer au laboratoire' });

  return {
    objective: o,
    state,
    dimensions,
    toAssess: !evidence.length,
    studied,
    succeeded: results.filter((r) => r.lastOutcome === 'success').sort((a, b) => b.lastAt - a.lastAt),
    notYet: results.filter((r) => r.lastOutcome !== 'success').sort((a, b) => b.lastAt - a.lastAt),
    competencyResults: [...byCompetency.values()].map((e) => ({ competencyId: e.competencyId, label: competencyLabel(e.competencyId) ?? e.competencyId, lastOutcome: e.outcome })),
    errors,
    recommendations,
    unassessable: o.dimensions.filter((d) => !assessable.has(d)),
  };
}

export interface ChapterProgress {
  chapter: ChapterPlan;
  number: number;
  state: AcquisitionState;
  /** Objectifs rédigés (provisoires) ; vide = objectifs à rédiger. */
  objectives: ObjectiveProgress[];
  mastered: number;
  /** Activités comptées dans ce chapitre (toutes tentatives). */
  activities: number;
  /** Erreurs non résolues du chapitre (tous objectifs). */
  openErrors: number;
}

/** Une activité compte dès qu'il y a du travail réel (même règle que les statistiques). */
const counted = (a: Activity) => a.activeMs > 0 || a.status === 'completed';

export function evaluateChapter(subjectId: SubjectId, chapter: ChapterPlan, number: number, activities: Activity[]): ChapterProgress {
  const mine = activities.filter((a) => !a.deleted && a.subjectId === subjectId && a.classification.status === 'confirmed' && a.chapterId === chapter.id && counted(a));
  const guide = chapterGuide(subjectId, chapter.id);
  const objectives = (guide?.objectives ?? []).map((o) => evaluateObjective(o, subjectId, activities));
  const mastered = objectives.filter((o) => o.state === 'mastered').length;
  let state: AcquisitionState = 'not_studied';
  if (objectives.length && mastered === objectives.length) state = 'mastered';
  else if (mine.some((a) => a.evidence.length) || objectives.some((o) => o.state === 'consolidating' || o.state === 'mastered')) state = 'consolidating';
  else if (mine.length || objectives.some((o) => o.state === 'discovered')) state = 'discovered';
  return { chapter, number, state, objectives, mastered, activities: mine.length, openErrors: objectives.reduce((n, o) => n + o.errors.filter((e) => !e.resolved).length, 0) };
}

/** Tous les chapitres du programme d'une matière, dans l'ordre du plan (jamais seulement ceux déjà travaillés). */
export function subjectChapters(subjectId: SubjectId, activities: Activity[]): ChapterProgress[] {
  return chaptersOf(subjectId).map((c, i) => evaluateChapter(subjectId, c, i + 1, activities));
}

export { dimensionsOf };

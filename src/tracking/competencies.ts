import { competencyLabel } from '@/content/programme';
import { SEANCES } from '@/content/seances';
import type { SubjectId } from '@/types/education';
import { elementsDeLaCompetence, estAcquis, indexDesErreursConfirmees, parametresDe, partiesDuPerimetre, premiereReponseSeulement, suivreUnite, type PreuveBase, type SuiviMaitrise } from './maitrise';
import type { Activity, ActivityKind, Evidence } from './types';

/**
 * Situation d'une preuve : l'activité (« kind:refId »), précisée par la situation de la preuve quand elle en porte une
 * (séance du professeur adaptatif). Sans situation, la règle est exactement celle d'avant.
 */
export const contexteDePreuve = (a: Pick<Activity, 'kind' | 'refId' | 'id'>, e: Pick<Evidence, 'situation'>): string =>
  `${a.kind}:${a.refId ?? a.id}${e.situation ? `#${e.situation}` : ''}`;

/**
 * Évaluation des compétences fondée sur des PREUVES.
 *
 * - Poser une question, lire un cours ou importer un document n'apporte AUCUNE preuve de maîtrise :
 *   ces activités montrent seulement qu'une notion a été travaillée.
 * - Une compétence n'est « confirmée » qu'après plusieurs réussites autonomes, dans des situations différentes
 *   et à des jours différents, sans échec lors de la dernière évaluation.
 * - Une compétence jamais évaluée n'est pas un échec : elle est « non évaluée ».
 */
export type CompetencyStatus = 'not_assessed' | 'in_progress' | 'confirmed';

export interface CompetencyState {
  id: string;
  label: string;
  subjectId: SubjectId;
  status: CompetencyStatus;
  /** Taux de réussite pondéré des preuves (0 → 1) ; null si aucune preuve. */
  level: number | null;
  /** Réussites autonomes vérifiées. */
  successes: number;
  attempts: number;
  /** Situations différentes (types d'activité / supports) où la compétence a été réussie. */
  contexts: number;
  /** Jours différents où elle a été réussie. */
  days: number;
  /** Dernière preuve : échec récent → compétence à retravailler. */
  lastOutcome: 'success' | 'partial' | 'failure' | null;
  lastAt: number | null;
  /** Ce qui manque pour confirmer la compétence (affiché à l'élève). */
  missing: string[];
  /** Même information que `missing`, sous forme structurée (pour des libellés courts). */
  gaps: CompetencyGaps;
  /** Suivi après l'acquisition (mathématiques, phase B) ; `null` pour les autres matières (règles inchangées). */
  maitrise?: SuiviMaitrise | null;
}

/** Critères de validation encore manquants (règle `judgeEvidence`, inchangée). */
export interface CompetencyGaps {
  /** Réussites autonomes encore nécessaires. */
  successes: number;
  /** Il faut une réussite dans une autre situation. */
  context: boolean;
  /** Il faut une réussite un autre jour. */
  day: boolean;
  /** La dernière évaluation n'est pas réussie. */
  last: boolean;
  /** Le taux de réussite récent est inférieur à 75 %. */
  recent: boolean;
}

/** Activités qui peuvent prouver une compétence (les autres ne font que l'exposer). */
export const EVALUATIVE_KINDS: ActivityKind[] = ['exercise', 'quiz', 'lab', 'correction', 'flashcards'];

export const CONFIRMATION_RULES = { successes: 3, contexts: 2, days: 2 } as const;

const day = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

/** Une preuve, ramenée à ce qui compte pour la validation. */
export interface EvidenceItem {
  outcome: 'success' | 'partial' | 'failure';
  /** Réussite autonome et constatée par MHÉVORA (ni guidée, ni auto-déclarée). */
  verified: boolean;
  /** Situation : support précis (tel quiz, tel exercice, telle simulation). */
  context: string;
  at: number;
}

const value = (o: string) => (o === 'success' ? 1 : o === 'partial' ? 0.5 : 0);

/**
 * Règle de validation pédagogique, commune aux compétences et aux notions :
 * plusieurs réussites autonomes, dans des situations différentes, à des jours différents,
 * la dernière évaluation réussie et un taux récent suffisant.
 */
export function judgeEvidence(raw: EvidenceItem[]) {
  const items = [...raw].sort((x, y) => x.at - y.at);
  let wSum = 0;
  let w = 0;
  for (const it of items) {
    const weight = it.verified || it.outcome !== 'success' ? 1 : 0.3; // une réussite non vérifiée pèse peu
    wSum += value(it.outcome) * weight;
    w += weight;
  }
  const wins = items.filter((i) => i.verified && i.outcome === 'success');
  // Refaire le même quiz ne compte qu'une fois comme situation.
  const contexts = new Set(wins.map((i) => i.context)).size;
  const days = new Set(wins.map((i) => day(i.at))).size;
  const last = items[items.length - 1];
  const recent = items.slice(-5);
  const recentRate = recent.length ? recent.reduce((s, i) => s + value(i.outcome), 0) / recent.length : 0;
  const missing: string[] = [];
  const gaps: CompetencyGaps = {
    successes: Math.max(0, CONFIRMATION_RULES.successes - wins.length),
    context: contexts < CONFIRMATION_RULES.contexts,
    day: days < CONFIRMATION_RULES.days,
    last: !!last && last.outcome !== 'success',
    recent: !!last && last.outcome === 'success' && recentRate < 0.75,
  };
  if (wins.length < CONFIRMATION_RULES.successes) missing.push(`${CONFIRMATION_RULES.successes - wins.length} réussite(s) autonome(s) de plus`);
  if (contexts < CONFIRMATION_RULES.contexts) missing.push('une réussite dans une autre situation (autre exercice, quiz ou LAB)');
  if (days < CONFIRMATION_RULES.days) missing.push('une réussite un autre jour');
  if (last && last.outcome !== 'success') missing.push('réussir la prochaine évaluation (la dernière n’est pas réussie)');
  else if (recentRate < 0.75) missing.push('un taux de réussite récent d’au moins 75 %');
  return {
    confirmed: items.length > 0 && missing.length === 0,
    level: w ? Math.round((wSum / w) * 100) / 100 : null,
    successes: wins.length,
    attempts: items.length,
    failures: items.filter((i) => i.outcome === 'failure').length,
    contexts,
    days,
    recentRate,
    last: last ?? null,
    missing,
    gaps,
  };
}

/** Séances dont les preuves sont protégées pour leur compétence (champ `preuvesDeCompetence`). */
const PROTEGEES = new Map(SEANCES.filter((s) => s.preuvesDeCompetence).map((s) => [s.id, s.preuvesDeCompetence!]));

/**
 * Preuves d'une compétence (ou d'une notion), prêtes à juger. Règle commune pour toutes les preuves, SAUF celles d'une
 * séance protégée (élément « <séance>.<question> ») :
 *  - une question de prérequis de cette séance ne compte pas pour la compétence ;
 *  - une même question ne fournit qu'UNE preuve de réussite autonome : ses réussites suivantes restent des tentatives
 *    réussies (dernier résultat, taux récent), mais ne sont plus vérifiées (ni réussite comptée, ni situation, ni jour).
 * Rien n'est supprimé du journal : le filtre s'applique au moment du calcul.
 */
export function preuvesDeCompetence(pairs: readonly { a: Activity; e: Evidence }[]): EvidenceItem[] {
  const items = pairs
    .filter(({ e }) => !evaluePrerequisDeSeance(e.itemId))
    .map(({ a, e }) => ({ ...evidenceItem(a, e), ...(e.itemId ? { itemId: e.itemId } : {}) }));
  // Mathématiques (phase B, R2) : seule la première réponse à une question peut prouver l'acquisition.
  return premiereReponseSeulement(unePreuveParQuestionDeSeance(items)).map(({ itemId: _itemId, ...it }) => it);
}

/** Preuve prête à qualifier (états de maîtrise, `maitrise.ts`), sans les questions de prérequis des séances. */
export function preuvesAQualifier(pairs: readonly { a: Activity; e: Evidence }[]): PreuveBase[] {
  return pairs
    .filter(({ e }) => !evaluePrerequisDeSeance(e.itemId))
    .map(({ a, e }) => ({
      activityId: a.id,
      kind: a.kind,
      competencyId: e.competencyId,
      ...(e.itemId ? { itemId: e.itemId } : {}),
      outcome: e.outcome,
      verified: e.independent && !e.selfReported,
      selfReported: !!e.selfReported,
      context: contexteDePreuve(a, e),
      at: e.at,
    }));
}

/** Jugement de confirmation sur des preuves qualifiées (règle existante, `judgeEvidence`). */
export const confirmeeAvec = (ps: readonly PreuveBase[]): boolean =>
  judgeEvidence(unePreuveParQuestionDeSeance(ps).map((p) => ({ outcome: p.outcome, verified: p.verified, context: p.context, at: p.at }))).confirmed;

/** Protection de la séance dont vient un élément « <séance>.<question> », et la question. */
function protectionDe(itemId?: string) {
  const k = itemId?.indexOf('.') ?? -1;
  const protection = itemId && k > 0 ? PROTEGEES.get(itemId.slice(0, k)) : undefined;
  return protection ? { protection, question: itemId!.slice(k + 1) } : undefined;
}

/** L'élément est une question de prérequis d'une séance protégée (aide et diagnostic, jamais preuve de la compétence). */
export const evaluePrerequisDeSeance = (itemId?: string): boolean => {
  const p = protectionDe(itemId);
  return !!p && p.protection.prerequis.includes(p.question);
};

/**
 * Règle « une preuve par question », commune à la compétence, à la notion et au sous-chapitre : pour une preuve d'une
 * séance protégée, seule la PREMIÈRE réussite autonome d'une question reste vérifiée ; ses réussites suivantes restent
 * des tentatives réussies mais ne sont plus vérifiées. Toute autre preuve est rendue telle quelle. Copie triée par date ;
 * les objets reçus ne sont jamais modifiés.
 */
export function unePreuveParQuestionDeSeance<T extends { itemId?: string; outcome: Evidence['outcome']; verified: boolean; at: number }>(items: readonly T[]): T[] {
  const vues = new Set<string>();
  return [...items]
    .sort((x, y) => x.at - y.at)
    .map((it) => {
      if (!it.itemId || !protectionDe(it.itemId) || !it.verified || it.outcome !== 'success') return it;
      if (vues.has(it.itemId)) return { ...it, verified: false };
      vues.add(it.itemId);
      return it;
    });
}

export function evaluateCompetencies(activities: Activity[]): CompetencyState[] {
  const erreursConfirmees = indexDesErreursConfirmees(activities);
  type Acc = { label: string; subjectId: SubjectId; items: { a: Activity; e: Evidence }[] };
  const acc = new Map<string, Acc>();
  for (const a of activities) {
    if (a.deleted || !a.subjectId || a.classification.status !== 'confirmed') continue;
    if (!EVALUATIVE_KINDS.includes(a.kind)) continue;
    for (const e of a.evidence) {
      const entry = acc.get(e.competencyId) ?? { label: competencyLabel(e.competencyId) ?? e.label, subjectId: a.subjectId, items: [] };
      entry.items.push({ a, e });
      acc.set(e.competencyId, entry);
    }
  }
  return [...acc.entries()].map(([id, e]) => {
    const j = judgeEvidence(preuvesDeCompetence(e.items));
    // Mathématiques (phase B) : suivi après l'acquisition ; un doute ne retire pas la confirmation, une fragilisation si.
    const params = parametresDe(e.subjectId);
    const maitrise = params ? suivreUnite(preuvesAQualifier(e.items), params, confirmeeAvec, erreursConfirmees, partiesDuPerimetre(elementsDeLaCompetence(id))) : null;
    const confirmed = maitrise ? estAcquis(maitrise) : j.confirmed;
    return {
      id,
      label: e.label,
      subjectId: e.subjectId,
      status: confirmed ? 'confirmed' : 'in_progress',
      maitrise,
      level: j.level,
      successes: j.successes,
      attempts: j.attempts,
      contexts: j.contexts,
      days: j.days,
      lastOutcome: j.last?.outcome ?? null,
      lastAt: j.last?.at ?? null,
      missing: confirmed ? [] : maitrise?.statut === 'fragilise' ? ['deux nouvelles réussites sans aide, deux jours différents, dans deux situations différentes'] : j.missing,
      gaps: j.gaps,
    } satisfies CompetencyState;
  });
}

/** Une réussite n'est vérifiée que si elle est autonome et constatée par MHÉVORA (pas auto-déclarée). */
export function evidenceItem(a: Activity, e: Activity['evidence'][number]): EvidenceItem {
  return { outcome: e.outcome, verified: e.independent && !e.selfReported, context: contexteDePreuve(a, e), at: e.at };
}

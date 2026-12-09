import { competencyLabel } from '@/content/programme';
import type { SubjectId } from '@/types/education';
import type { Activity, ActivityKind } from './types';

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
}

/** Activités qui peuvent prouver une compétence (les autres ne font que l'exposer). */
export const EVALUATIVE_KINDS: ActivityKind[] = ['exercise', 'quiz', 'lab', 'correction', 'flashcards'];

export const CONFIRMATION_RULES = { successes: 3, contexts: 2, days: 2 } as const;

const day = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

export function evaluateCompetencies(activities: Activity[]): CompetencyState[] {
  type Acc = { label: string; subjectId: SubjectId; items: { outcome: 'success' | 'partial' | 'failure'; verified: boolean; context: string; at: number }[] };
  const acc = new Map<string, Acc>();
  for (const a of activities) {
    if (a.deleted || !a.subjectId || a.classification.status !== 'confirmed') continue;
    if (!EVALUATIVE_KINDS.includes(a.kind)) continue;
    for (const e of a.evidence) {
      const entry = acc.get(e.competencyId) ?? { label: competencyLabel(e.competencyId) ?? e.label, subjectId: a.subjectId, items: [] };
      entry.items.push({
        outcome: e.outcome,
        // Une réussite n'est vérifiée que si elle est autonome et constatée par MHÉVORA (pas auto-déclarée).
        verified: e.independent && !e.selfReported,
        context: `${a.kind}:${a.refId ?? a.id}`,
        at: e.at,
      });
      acc.set(e.competencyId, entry);
    }
  }
  return [...acc.entries()].map(([id, e]) => {
    const items = [...e.items].sort((x, y) => x.at - y.at);
    const value = (o: string) => (o === 'success' ? 1 : o === 'partial' ? 0.5 : 0);
    let wSum = 0;
    let w = 0;
    for (const it of items) {
      const weight = it.verified || it.outcome !== 'success' ? 1 : 0.3; // une réussite non vérifiée pèse peu
      wSum += value(it.outcome) * weight;
      w += weight;
    }
    const wins = items.filter((i) => i.verified && i.outcome === 'success');
    // Situation = support précis (tel exercice, tel quiz, telle simulation) : refaire le même quiz ne compte qu'une fois.
    const contexts = new Set(wins.map((i) => i.context)).size;
    const days = new Set(wins.map((i) => day(i.at))).size;
    const last = items[items.length - 1];
    const recent = items.slice(-5);
    const recentRate = recent.reduce((s, i) => s + value(i.outcome), 0) / recent.length;
    const missing: string[] = [];
    if (wins.length < CONFIRMATION_RULES.successes) missing.push(`${CONFIRMATION_RULES.successes - wins.length} réussite(s) autonome(s) de plus`);
    if (contexts < CONFIRMATION_RULES.contexts) missing.push('une réussite dans une autre situation (autre exercice, quiz ou LAB)');
    if (days < CONFIRMATION_RULES.days) missing.push('une réussite un autre jour');
    if (last && last.outcome !== 'success') missing.push('réussir la prochaine évaluation (la dernière n’est pas réussie)');
    else if (recentRate < 0.75) missing.push('un taux de réussite récent d’au moins 75 %');
    return {
      id,
      label: e.label,
      subjectId: e.subjectId,
      status: missing.length ? 'in_progress' : 'confirmed',
      level: w ? Math.round((wSum / w) * 100) / 100 : null,
      successes: wins.length,
      attempts: items.length,
      contexts,
      days,
      lastOutcome: last?.outcome ?? null,
      lastAt: last?.at ?? null,
      missing,
    } satisfies CompetencyState;
  });
}

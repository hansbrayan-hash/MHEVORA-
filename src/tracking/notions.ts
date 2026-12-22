import { isStudentSubject } from '@/constants/subjects';
import { chaptersOf, COMPETENCY_NOTIONS, findNotion, NOTION_DU_SOUS_CHAPITRE, RETIRED_NOTIONS } from '@/content/programme';
import type { SubjectId } from '@/types/education';
import { confirmeeAvec, EVALUATIVE_KINDS, judgeEvidence, preuvesAQualifier, preuvesDeCompetence } from './competencies';
import { estAcquis, indexDesErreursConfirmees, parametresDe, SOUS_CHAPITRES_EVALUES, sousChapitresDeLElement, suivreUnite, type SuiviMaitrise } from './maitrise';
import type { Activity, Evidence } from './types';

/**
 * Dossier pédagogique : ce que MHÉVORA comprend, notion par notion, à partir du journal d'activités.
 *
 * - découverte : la notion est apparue dans une question ou un document de l'élève ;
 * - étudiée : un cours ou une démonstration LAB sur cette notion a été suivi ;
 * - pratiquée : l'élève a été évalué dessus (questionnaire, exercice, simulation, flashcards…) ;
 * - en difficulté : les évaluations récentes montrent des échecs répétés ;
 * - maîtrisée : mêmes exigences qu'une compétence confirmée (réussites autonomes, situations et jours différents).
 *
 * Poser une question ou lire un cours ne rend jamais une notion « maîtrisée ».
 * Une notion jamais travaillée n'apparaît pas : elle n'est pas un échec.
 */
export type NotionStatus = 'discovered' | 'studied' | 'practiced' | 'difficulty' | 'mastered';

export const NOTION_STATUS_LABEL: Record<NotionStatus, string> = {
  discovered: 'Découverte',
  studied: 'Étudiée',
  practiced: 'Pratiquée',
  difficulty: 'En difficulté',
  mastered: 'Confirmée', // même critères de validation que les compétences (tracking/competencies.ts)
};

export interface NotionState {
  /** matière/notion (les identifiants de notion ne sont uniques qu'à l'intérieur d'une matière). */
  key: string;
  subjectId: SubjectId;
  notionId: string;
  chapterId: string | null;
  label: string;
  status: NotionStatus;
  /** Questions et documents de l'élève qui la mentionnent. */
  questions: number;
  /** Cours suivis et démonstrations observées. */
  studied: number;
  attempts: number;
  successes: number;
  level: number | null;
  lastAt: number;
  /** Pour une notion pratiquée : ce qui manque pour la considérer maîtrisée. */
  missing: string[];
  /** Suivi après l'acquisition (mathématiques, phase B) ; `null` pour les autres matières (règles inchangées). */
  maitrise?: SuiviMaitrise | null;
}

const EXPOSURE_KINDS = new Set(['question', 'document']);

/** Notions des matières de l'élève (dans le même ordre que le programme) entraînées par une compétence. */
function notionsOfCompetency(subjectId: SubjectId, competencyId: string): string[] {
  const mapped = COMPETENCY_NOTIONS[competencyId];
  if (!mapped) return [];
  const known = new Set(chaptersOf(subjectId).flatMap((c) => (c.notions ?? []).map((n) => n.id)));
  return mapped.filter((n) => known.has(n));
}

/**
 * Notions évaluées par une preuve (phase B, R10) : d'abord par les sous-chapitres de l'élément évalué
 * (`NOTION_DU_SOUS_CHAPITRE`) ; à défaut seulement, par la compétence (`COMPETENCY_NOTIONS`, dernier recours).
 */
export function notionsDeLaPreuve(subjectId: SubjectId, e: Pick<Evidence, 'competencyId' | 'itemId'>): string[] {
  const parSousChapitre = [...new Set(sousChapitresDeLElement(e.itemId).map((k) => NOTION_DU_SOUS_CHAPITRE[k]).filter(Boolean))];
  const known = new Set(chaptersOf(subjectId).flatMap((c) => (c.notions ?? []).map((n) => n.id)));
  const directes = parSousChapitre.filter((n) => known.has(n));
  return directes.length ? directes : notionsOfCompetency(subjectId, e.competencyId);
}

/**
 * Règle « en difficulté » (inchangée) : au moins deux évaluations, avec un taux de réussite inférieur à 50 %,
 * ou une dernière évaluation échouée après au moins deux échecs. Exportée pour être partagée, pas redéfinie.
 */
export function enDifficulte(j: Pick<ReturnType<typeof judgeEvidence>, 'attempts' | 'level' | 'last' | 'failures'>): boolean {
  return j.attempts >= 2 && ((j.level ?? 0) < 0.5 || (j.last?.outcome === 'failure' && j.failures >= 2));
}

/** Parties d'une notion (R10) : ses sous-chapitres (table directe) qu'au moins un contenu évalue. */
function partiesDeLaNotion(subjectId: SubjectId, notionId: string): string[] {
  return Object.entries(NOTION_DU_SOUS_CHAPITRE)
    .filter(([k, n]) => n === notionId && k.startsWith(`${subjectId}/`) && SOUS_CHAPITRES_EVALUES.has(k))
    .map(([k]) => k)
    .sort();
}

export function evaluateNotions(activities: Activity[]): NotionState[] {
  type Acc = { subjectId: SubjectId; notionId: string; questions: number; studied: number; items: { a: Activity; e: Evidence }[]; lastAt: number };
  const acc = new Map<string, Acc>();
  const get = (subjectId: SubjectId, notionId: string) => {
    const key = `${subjectId}/${notionId}`;
    let e = acc.get(key);
    if (!e) acc.set(key, (e = { subjectId, notionId, questions: 0, studied: 0, items: [], lastAt: 0 }));
    return e;
  };

  for (const a of activities) {
    // Seules les activités classées avec certitude (ou confirmées par l'élève) nourrissent le dossier.
    if (a.deleted || !isStudentSubject(a.subjectId) || a.classification.status !== 'confirmed') continue;
    const subjectId = a.subjectId;
    const at = a.endedAt ?? a.updatedAt;
    const exposed = a.status === 'completed' || a.activeMs >= 60_000;
    for (const notionId of a.notions) {
      const e = get(subjectId, notionId);
      e.lastAt = Math.max(e.lastAt, at);
      if (EXPOSURE_KINDS.has(a.kind)) e.questions++;
      else if ((a.kind === 'lesson' || (a.kind === 'lab' && !a.evidence.length)) && exposed) e.studied++;
    }
    if (!EVALUATIVE_KINDS.includes(a.kind)) continue;
    for (const ev of a.evidence) {
      const targets = notionsDeLaPreuve(subjectId, ev);
      for (const notionId of targets.length ? targets : a.notions) {
        const e = get(subjectId, notionId);
        e.items.push({ a, e: ev });
        e.lastAt = Math.max(e.lastAt, ev.at);
      }
    }
  }

  const erreursConfirmees = indexDesErreursConfirmees(activities);
  return [...acc.entries()]
    .map(([key, e]) => {
      const info = findNotion(e.subjectId, e.notionId);
      const j = judgeEvidence(preuvesDeCompetence(e.items));
      // Mathématiques (phase B) : suivi après l'acquisition, sur le périmètre propre de la notion (ses sous-chapitres).
      const params = parametresDe(e.subjectId);
      const maitrise: SuiviMaitrise | null = params ? suivreUnite(preuvesAQualifier(e.items), params, confirmeeAvec, erreursConfirmees, partiesDeLaNotion(e.subjectId, e.notionId)) : null;
      let status: NotionStatus;
      if (maitrise ? estAcquis(maitrise) : j.attempts && j.confirmed) status = 'mastered';
      else if (maitrise?.statut === 'fragilise') status = 'difficulty';
      else if (enDifficulte(j)) status = 'difficulty';
      else if (j.attempts) status = 'practiced';
      else if (e.studied) status = 'studied';
      else status = 'discovered';
      return {
        key,
        subjectId: e.subjectId,
        notionId: e.notionId,
        chapterId: info?.chapterId ?? null,
        label: info?.label ?? RETIRED_NOTIONS[e.subjectId]?.[e.notionId] ?? e.notionId,
        status,
        questions: e.questions,
        studied: e.studied,
        attempts: j.attempts,
        successes: j.successes,
        level: j.level,
        lastAt: e.lastAt,
        missing: status === 'mastered' || !j.attempts ? [] : j.missing,
        maitrise,
      } satisfies NotionState;
    })
    .sort((a, b) => b.lastAt - a.lastAt);
}

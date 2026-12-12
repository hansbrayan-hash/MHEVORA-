import { isStudentSubject } from '@/constants/subjects';
import { chaptersOf, COMPETENCY_NOTIONS, findNotion } from '@/content/programme';
import type { SubjectId } from '@/types/education';
import { EVALUATIVE_KINDS, evidenceItem, judgeEvidence, type EvidenceItem } from './competencies';
import type { Activity } from './types';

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
}

const EXPOSURE_KINDS = new Set(['question', 'document']);

/** Notions des matières de l'élève (dans le même ordre que le programme) entraînées par une compétence. */
function notionsOfCompetency(subjectId: SubjectId, competencyId: string): string[] {
  const mapped = COMPETENCY_NOTIONS[competencyId];
  if (!mapped) return [];
  const known = new Set(chaptersOf(subjectId).flatMap((c) => (c.notions ?? []).map((n) => n.id)));
  return mapped.filter((n) => known.has(n));
}

export function evaluateNotions(activities: Activity[]): NotionState[] {
  type Acc = { subjectId: SubjectId; notionId: string; questions: number; studied: number; items: EvidenceItem[]; lastAt: number };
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
      const targets = notionsOfCompetency(subjectId, ev.competencyId);
      for (const notionId of targets.length ? targets : a.notions) {
        const e = get(subjectId, notionId);
        e.items.push(evidenceItem(a, ev));
        e.lastAt = Math.max(e.lastAt, ev.at);
      }
    }
  }

  return [...acc.entries()]
    .map(([key, e]) => {
      const info = findNotion(e.subjectId, e.notionId);
      const j = judgeEvidence(e.items);
      let status: NotionStatus;
      if (j.attempts && j.confirmed) status = 'mastered';
      else if (j.attempts >= 2 && ((j.level ?? 0) < 0.5 || (j.last?.outcome === 'failure' && j.failures >= 2))) status = 'difficulty';
      else if (j.attempts) status = 'practiced';
      else if (e.studied) status = 'studied';
      else status = 'discovered';
      return {
        key,
        subjectId: e.subjectId,
        notionId: e.notionId,
        chapterId: info?.chapterId ?? null,
        label: info?.label ?? e.notionId,
        status,
        questions: e.questions,
        studied: e.studied,
        attempts: j.attempts,
        successes: j.successes,
        level: j.level,
        lastAt: e.lastAt,
        missing: status === 'mastered' || !j.attempts ? [] : j.missing,
      } satisfies NotionState;
    })
    .sort((a, b) => b.lastAt - a.lastAt);
}

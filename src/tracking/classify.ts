import { chaptersOf } from '@/content/programme';
import type { SubjectId } from '@/types/education';

/**
 * Identification de la matière, du chapitre et des notions d'une question ou d'un document de l'élève.
 * Fonction pure (fonctionne hors ligne). Elle ne devine jamais : si les indices sont faibles ou partagés
 * entre plusieurs matières, le résultat est « à confirmer » et l'élève choisit.
 */
export interface ClassifyResult {
  subjectId: SubjectId | null;
  chapterId: string | null;
  notions: string[];
  confidence: number;
  needsConfirmation: boolean;
  candidates: { subjectId: SubjectId; chapterId: string | null; score: number }[];
  /** Mots-clés reconnus (montrés à l'élève pour expliquer la proposition). */
  evidence: string[];
}

export const normalize = (s: string) =>
  ` ${s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’ʼ`]/g, "'")
    .replace(/\s+/g, ' ')} `;

/** Noms de matière cités explicitement (« en philo », « exercice de chimie »). */
const SUBJECT_NAMES: Partial<Record<SubjectId, string[]>> = {
  maths: ['mathematiques', 'maths', 'math '],
  physique: ['physique', 'pct'],
  chimie: ['chimie', 'chimique'],
  informatique: ['informatique', 'programmation'],
  philosophie: ['philosophie', 'philo ', 'philosophique'],
  'histoire-geo': ['geographie', 'histoire-geo'],
  ecm: [' ecm ', 'education a la citoyennete', 'citoyennete'],
  anglais: ['anglais', 'english'],
  'langue-francaise': ['francais', 'langue francaise', 'grammaire', 'orthographe', 'conjugaison'],
  litterature: ['litterature', 'litteraire'],
  svt: ['svt', 'biologie', 'sciences de la vie'],
};

/** Indices généraux de matière, sans chapitre précis. */
const SUBJECT_HINTS: Partial<Record<SubjectId, string[]>> = {
  maths: ['calculer', 'demontrer', 'fonction', 'equation', 'resoudre', 'f(x)', 'theoreme'],
  physique: ['vitesse', 'force', 'energie', 'tension', 'intensite', 'm/s', 'newton', 'joule'],
  chimie: ['mol', 'concentration', 'solution', 'reaction', 'molecule', 'formule semi-developpee'],
  anglais: [' the ', ' and ', ' is ', ' are ', ' what ', ' why '],
  philosophie: ['penser', 'philosophe', 'l\'homme', 'pensee'],
  'histoire-geo': ['pays', 'population', 'climat', 'relief', 'region', 'economie'],
};

const count = (text: string, kw: string) => {
  let n = 0;
  let i = text.indexOf(kw);
  while (i !== -1 && n < 20) {
    n++;
    i = text.indexOf(kw, i + kw.length);
  }
  return n;
};
/** Poids d'un mot-clé : une expression précise compte plus qu'un mot court. */
const weight = (kw: string) => (kw.trim().includes(' ') ? 3 : kw.trim().length >= 8 ? 2 : 1);

export function classifyText(raw: string, opts: { subjects: SubjectId[]; hint?: SubjectId | null } = { subjects: [] }): ClassifyResult {
  const text = normalize(raw);
  const evidence: string[] = [];
  const scored: { subjectId: SubjectId; chapterId: string | null; score: number; notions: string[] }[] = [];

  for (const subjectId of opts.subjects) {
    let subjectScore = 0;
    for (const name of SUBJECT_NAMES[subjectId] ?? []) if (text.includes(name)) (subjectScore += 4), evidence.push(name.trim());
    for (const h of SUBJECT_HINTS[subjectId] ?? []) subjectScore += Math.min(2, count(text, h)) * 0.5;
    let best: { chapterId: string | null; score: number; notions: string[] } = { chapterId: null, score: 0, notions: [] };
    for (const ch of chaptersOf(subjectId)) {
      let chScore = 0;
      const notions: string[] = [];
      for (const notion of ch.notions ?? []) {
        let ns = 0;
        for (const kw of notion.keywords) {
          const c = count(text, kw);
          if (c) {
            ns += weight(kw) * Math.min(3, c);
            evidence.push(kw.trim());
          }
        }
        if (ns) notions.push(notion.id);
        chScore += ns;
      }
      if (chScore > best.score) best = { chapterId: ch.id, score: chScore, notions };
    }
    const score = subjectScore + best.score;
    if (score > 0) scored.push({ subjectId, chapterId: best.chapterId, score, notions: best.notions });
  }

  // La matière de l'espace où l'élève pose la question est un indice, pas une certitude.
  if (opts.hint && opts.subjects.includes(opts.hint)) {
    const h = scored.find((s) => s.subjectId === opts.hint);
    if (h) h.score += 2;
    else scored.push({ subjectId: opts.hint, chapterId: null, score: 2, notions: [] });
  }
  scored.sort((a, b) => b.score - a.score);
  const top = scored[0];
  const second = scored[1];
  const candidates = scored.slice(0, 3).map(({ subjectId, chapterId, score }) => ({ subjectId, chapterId, score }));
  if (!top) return { subjectId: null, chapterId: null, notions: [], confidence: 0, needsConfirmation: true, candidates, evidence: [] };

  // Confiance : force des indices et écart avec la deuxième matière.
  const strength = Math.min(1, top.score / 8);
  const margin = second ? (top.score - second.score) / top.score : 1;
  const confidence = Math.round(strength * (0.4 + 0.6 * margin) * 100) / 100;
  const chapterSure = top.chapterId !== null && top.score - (opts.hint === top.subjectId ? 2 : 0) >= 3;
  return {
    subjectId: top.subjectId,
    chapterId: chapterSure ? top.chapterId : null,
    notions: chapterSure ? top.notions : [],
    confidence,
    needsConfirmation: confidence < CONFIRM_THRESHOLD,
    candidates,
    evidence: [...new Set(evidence)].slice(0, 8),
  };
}

/** En dessous de ce seuil, MHÉVORA demande confirmation à l'élève au lieu de classer seul. */
export const CONFIRM_THRESHOLD = 0.55;

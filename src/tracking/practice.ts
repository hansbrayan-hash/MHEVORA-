import { competencyLabel } from '@/content/programme';
import type { FlashcardDeck, Quiz } from '@/content/practice';
import type { DetectedError, Evidence } from './types';

/** Ordre des choix mélangé de façon stable (même ordre si l'élève reprend le questionnaire). */
export function choiceOrder(seed: string, n: number): number[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/**
 * Bilan d'un questionnaire. answers[i] = indice (dans quiz.questions[i].choices) choisi au PREMIER essai, null si non répondu.
 * Une question non répondue n'est ni une réussite ni un échec : aucune preuve n'est créée.
 */
export function scoreQuiz(quiz: Quiz, answers: (number | null)[], at: number) {
  const evidence: Evidence[] = [];
  const errors: DetectedError[] = [];
  let correct = 0;
  let answered = 0;
  quiz.questions.forEach((q, i) => {
    const a = answers[i];
    if (a === null || a === undefined) return;
    answered++;
    const ok = a === q.answer;
    if (ok) correct++;
    evidence.push({ competencyId: q.competencyId, label: competencyLabel(q.competencyId) ?? q.competencyId, outcome: ok ? 'success' : 'failure', independent: true, at, itemId: `${quiz.id}.${q.id}`, level: q.level });
    if (!ok) errors.push({ code: `${quiz.id}.${q.id}`, label: `${competencyLabel(q.competencyId) ?? 'Erreur'} — ${q.prompt}`, competencyId: q.competencyId });
  });
  return { score: answered ? Math.round((correct / answered) * 100) : 0, correct, total: answered, evidence, errors };
}

/** Flashcards : l'élève s'évalue lui-même → preuves marquées « auto-déclarées » (elles ne suffisent pas à confirmer). */
export function scoreDeck(deck: FlashcardDeck, known: (boolean | null)[], at: number) {
  const evidence: Evidence[] = [];
  let k = 0;
  deck.cards.forEach((c, i) => {
    const v = known[i];
    if (v === null || v === undefined) return;
    if (v) k++;
    evidence.push({ competencyId: c.competencyId, label: competencyLabel(c.competencyId) ?? c.competencyId, outcome: v ? 'success' : 'failure', independent: true, selfReported: true, at, itemId: `${deck.id}.${c.id}`, level: 'connaissance' });
  });
  const total = known.filter((v) => v !== null && v !== undefined).length;
  return { score: total ? Math.round((k / total) * 100) : 0, correct: k, total, evidence };
}

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONFIRMATION_RULES } from './competencies';
import { computeStats, goodAnswersOf, goodAnswersText, MIN_EVALUATIONS_FOR_RATE, OUTCOME_LABEL, relevantEvidence } from './stats';
import type { Activity, Evidence } from './types';

/**
 * Indicateurs pédagogiques : « Bonnes réponses » (taux brut) et « Compétence confirmée » (critères de validation).
 * Aucun pourcentage avant 3 évaluations pertinentes ; ce seuil ne confirme rien.
 */
const DAY = 86_400_000;
const T0 = new Date(2026, 11, 7, 10, 0).getTime();
const confirmed = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
const C = 'chimie.acide-base.ph';

function act(p: Partial<Activity> & { id: string }): Activity {
  return {
    studentId: 's1', kind: 'quiz', subjectId: 'chimie', chapterId: 'acide-base', notions: [], title: p.id, startedAt: T0, endedAt: T0 + 60_000,
    activeMs: 60_000, status: 'completed', classification: confirmed, errors: [], evidence: [], updatedAt: T0, ...p,
  };
}
const ev = (outcome: Evidence['outcome'], at = T0, extra: Partial<Evidence> = {}): Evidence => ({ competencyId: C, label: C, outcome, independent: true, at, ...extra });

test('indicateurs : le seuil d’affichage est distinct des critères de confirmation', () => {
  assert.equal(MIN_EVALUATIONS_FOR_RATE, 3);
  assert.notEqual(MIN_EVALUATIONS_FOR_RATE as unknown, CONFIRMATION_RULES as unknown);
});

test('indicateurs : cas réel « Chimie 100 % après 1 activité » → aucun pourcentage', () => {
  const s = computeStats([act({ id: 'q', evidence: [ev('success')] })], { subjectId: 'chimie', today: new Date(T0) });
  assert.equal(s.goodAnswers.total, 1);
  assert.equal(s.goodAnswers.rate, null, 'pas de 100 % sur une seule réponse');
  assert.equal(s.confirmed.length, 0);
  const all = computeStats([act({ id: 'q', evidence: [ev('success')] })], { today: new Date(T0) });
  assert.equal(all.bySubject.find((b) => b.subjectId === 'chimie')?.goodAnswers.rate, null);
});

test('indicateurs : bonnes réponses = taux brut à partir de 3 évaluations', () => {
  const list = [act({ id: 'q', evidence: [ev('success'), ev('failure'), ev('success'), ev('partial')] })];
  const s = computeStats(list, { subjectId: 'chimie', today: new Date(T0) });
  assert.deepEqual(s.goodAnswers, { correct: 2, partial: 1, total: 4, rate: 0.5 }, 'une réponse partielle n’est pas une réponse correcte');
  assert.equal(goodAnswersText(s.goodAnswers), '50 % de bonnes réponses (2/4, dont 1 partiellement juste non comptée)');
  assert.equal(goodAnswersText(goodAnswersOf([ev('success'), ev('success')])), '2/3 évaluations : pourcentage affiché dès 3');
  assert.equal(goodAnswersText(goodAnswersOf([])), 'pas encore évalué');
});

test('indicateurs : 100 % de bonnes réponses ne fait PAS une compétence confirmée', () => {
  // 3 bonnes réponses le même jour, dans le même quiz : taux 100 %, mais critères de validation non remplis.
  const s = computeStats([act({ id: 'q', refId: 'quiz-1', evidence: [ev('success'), ev('success'), ev('success')] })], { subjectId: 'chimie', today: new Date(T0) });
  assert.equal(s.goodAnswers.rate, 1);
  assert.equal(s.confirmed.length, 0);
  assert.equal(s.competencies[0].status, 'in_progress');
});

test('indicateurs : seules les évaluations pertinentes comptent', () => {
  // Auto-évaluation de flashcards, question (non évaluative), activité à matière incertaine : exclues.
  const flash = act({ id: 'f', kind: 'flashcards', evidence: [ev('success', T0, { selfReported: true }), ev('success', T0, { selfReported: true }), ev('success', T0, { selfReported: true })] });
  const question = act({ id: 'qq', kind: 'question', evidence: [ev('success'), ev('success'), ev('success')] });
  const pending = act({ id: 'p', subjectId: null, classification: { source: 'auto', confidence: 0.2, status: 'pending' }, evidence: [ev('success'), ev('success'), ev('success')] });
  for (const a of [flash, question, pending]) assert.equal(relevantEvidence(a).length, 0, a.id);
  const s = computeStats([flash, question, pending], { today: new Date(T0) });
  assert.equal(s.goodAnswers.total, 0);
  assert.equal(s.goodAnswers.rate, null);
});

test('indicateurs : même chiffre dans la vue générale et dans l’espace matière ; semaines sous le seuil sans point', () => {
  const list = [
    act({ id: 'a', evidence: [ev('success'), ev('failure'), ev('success')] }),
    act({ id: 'b', subjectId: 'maths', chapterId: 'suites', evidence: [ev('success', T0, { competencyId: 'maths.suites.limite' })] }),
    act({ id: 'c', startedAt: T0 - 7 * DAY, evidence: [ev('success', T0 - 7 * DAY)] }),
  ];
  const all = computeStats(list, { today: new Date(T0), weeks: 4 });
  for (const b of all.bySubject) {
    const own = computeStats(list, { subjectId: b.subjectId, today: new Date(T0) });
    assert.deepEqual(own.goodAnswers, b.goodAnswers, b.subjectId);
  }
  assert.equal(all.bySubject.find((b) => b.subjectId === 'maths')?.goodAnswers.rate, null, '1 seule évaluation en maths');
  const weeks = all.weeks.filter((w) => w.evaluations > 0);
  assert.deepEqual(weeks.map((w) => [w.evaluations, w.successRate]), [[1, null], [4, 0.75]], 'semaine passée : 1 évaluation → pas de point');
});

test('réponses partiellement justes : comptées comme non justes dans le taux, mais identifiables', () => {
  const ev = (outcome: 'success' | 'partial' | 'failure') => ({ competencyId: 'c', label: 'c', outcome, independent: true, at: 0 });
  const g = goodAnswersOf([ev('success'), ev('partial'), ev('partial'), ev('failure')]);
  assert.equal(g.correct, 1);
  assert.equal(g.partial, 2, 'le statut partiel reste compté à part');
  assert.equal(g.rate, 0.25, 'taux brut : 1 juste sur 4');
  assert.equal(goodAnswersText(g), '25 % de bonnes réponses (1/4, dont 2 partiellement justes non comptées)');
  assert.equal(OUTCOME_LABEL.partial, 'Partiellement juste');
  assert.notEqual(OUTCOME_LABEL.partial, OUTCOME_LABEL.failure);
});

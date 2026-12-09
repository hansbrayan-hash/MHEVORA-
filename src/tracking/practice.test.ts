import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DECKS, QUIZZES } from '@/content/practice';
import { competencyLabel } from '@/content/programme';
import { evaluateCompetencies } from './competencies';
import { choiceOrder, scoreDeck, scoreQuiz } from './practice';

test('banque d’entraînement : chaque question est rattachée à une compétence du programme', () => {
  for (const q of QUIZZES) for (const x of q.questions) {
    assert.ok(competencyLabel(x.competencyId), `${q.id}/${x.id} : compétence ${x.competencyId} inconnue`);
    assert.ok(x.answer >= 0 && x.answer < x.choices.length);
  }
  for (const d of DECKS) for (const c of d.cards) assert.ok(competencyLabel(c.competencyId), `${d.id}/${c.id}`);
});

test('ordre des choix : mélangé mais stable', () => {
  const a = choiceOrder('quiz-x/q1', 4);
  assert.deepEqual(a, choiceOrder('quiz-x/q1', 4));
  assert.deepEqual([...a].sort(), [0, 1, 2, 3]);
  const firsts = new Set(QUIZZES.flatMap((q) => q.questions.map((x) => choiceOrder(`${q.id}/${x.id}`, x.choices.length)[0])));
  assert.ok(firsts.size > 1, 'la bonne réponse n’est pas toujours en premier');
});

test('questionnaire : score, preuves autonomes, erreurs ; question non répondue sans preuve', () => {
  const quiz = QUIZZES[0];
  const r = scoreQuiz(quiz, [0, 1, 0, null, 0], 1000);
  assert.equal(r.total, 4);
  assert.equal(r.correct, 3);
  assert.equal(r.score, 75);
  assert.equal(r.evidence.length, 4);
  assert.equal(r.errors.length, 1);
  assert.ok(r.evidence.every((e) => e.independent && !e.selfReported));
});

test('flashcards : auto-évaluation, jamais suffisante pour confirmer', () => {
  const deck = DECKS[0];
  const r = scoreDeck(deck, deck.cards.map(() => true), 1000);
  assert.equal(r.score, 100);
  const day = 86_400_000;
  const act = (id: string, at: number) => ({ id, studentId: 's', kind: 'flashcards' as const, refId: id, subjectId: 'maths' as const, chapterId: 'derivation', notions: [], title: id, startedAt: at, endedAt: at, activeMs: 1, status: 'completed' as const, classification: { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const }, errors: [], evidence: scoreDeck(deck, deck.cards.map(() => true), at).evidence, updatedAt: at });
  const s = evaluateCompetencies([act('a', 0), act('b', day), act('c', 2 * day)]);
  assert.equal(s[0].status, 'in_progress');
});

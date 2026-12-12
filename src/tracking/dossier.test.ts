import { test } from 'node:test';
import assert from 'node:assert/strict';
import { migrateLegacy } from './merge';
import { evaluateNotions } from './notions';
import { computeStats } from './stats';
import type { Activity, Evidence } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 10, 2, 10, 0).getTime();
const confirmed = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };

function act(p: Partial<Activity> & { id: string }): Activity {
  return {
    studentId: 's1', kind: 'quiz', subjectId: 'maths', chapterId: 'suites', notions: [], title: p.id, startedAt: T0, endedAt: T0 + 600_000,
    activeMs: 600_000, status: 'completed', classification: confirmed, errors: [], evidence: [], updatedAt: T0, ...p,
  };
}
const ev = (competencyId: string, outcome: Evidence['outcome'], at: number, extra: Partial<Evidence> = {}): Evidence => ({ competencyId, label: competencyId, outcome, independent: true, at, ...extra });
const state = (list: Activity[], key: string) => evaluateNotions(list).find((n) => n.key === key);

test('notion découverte par une question, étudiée par un cours : jamais maîtrisée sans évaluation', () => {
  const q = act({ id: 'q', kind: 'question', notions: ['recurrence'] });
  assert.equal(state([q], 'maths/recurrence')?.status, 'discovered');
  const lesson = act({ id: 'l', kind: 'lesson', notions: ['recurrence'] });
  assert.equal(state([q, lesson], 'maths/recurrence')?.status, 'studied');
  assert.equal(state([q, lesson], 'maths/recurrence')?.questions, 1);
  // Une notion jamais travaillée n'apparaît pas (ce n'est pas un échec).
  assert.equal(state([q, lesson], 'maths/limite-suite'), undefined);
});

test('notion pratiquée puis maîtrisée selon les règles de validation', () => {
  const r = 'maths.suites.recurrence';
  const one = [act({ id: 'a', refId: 'quiz-1', evidence: [ev(r, 'success', T0)] })];
  assert.equal(state(one, 'maths/recurrence')?.status, 'practiced');
  const three = [
    ...one,
    act({ id: 'b', refId: 'quiz-2', startedAt: T0 + DAY, evidence: [ev(r, 'success', T0 + DAY)] }),
    act({ id: 'c', kind: 'exercise', refId: 'ex-1', startedAt: T0 + 2 * DAY, evidence: [ev(r, 'success', T0 + 2 * DAY)] }),
  ];
  assert.equal(state(three, 'maths/recurrence')?.status, 'mastered');
  // Flashcards auto-évaluées : pratiquée, jamais maîtrisée.
  const self = [0, 1, 2].map((i) => act({ id: `f${i}`, kind: 'flashcards', refId: `deck-${i}`, startedAt: T0 + i * DAY, evidence: [ev(r, 'success', T0 + i * DAY, { selfReported: true })] }));
  assert.equal(state(self, 'maths/recurrence')?.status, 'practiced');
});

test('notion en difficulté : échecs répétés ; la compétence est reliée à sa notion', () => {
  const r = 'maths.suites.limite';
  const list = [
    act({ id: 'a', refId: 'quiz-1', evidence: [ev(r, 'failure', T0)] }),
    act({ id: 'b', refId: 'quiz-1', startedAt: T0 + DAY, evidence: [ev(r, 'failure', T0 + DAY)] }),
  ];
  assert.equal(state(list, 'maths/limite-suite')?.status, 'difficulty');
  assert.equal(state(list, 'maths/suites-arith-geo')?.status, 'difficulty');
});

test('activités à matière incertaine : ignorées du dossier tant qu’elles ne sont pas rangées', () => {
  const pending = act({ id: 'p', kind: 'question', subjectId: null, notions: ['recurrence'], classification: { source: 'auto', confidence: 0.2, status: 'pending' } });
  assert.equal(evaluateNotions([pending]).length, 0);
});

test('vue générale = somme exacte des matières + activités à ranger', () => {
  const list = [
    act({ id: 'm1', activeMs: 7 * 60_000 + 20_000 }),
    act({ id: 'm2', activeMs: 3 * 60_000 + 40_000 }),
    act({ id: 'p1', subjectId: 'physique', chapterId: 'cinematique', activeMs: 5 * 60_000 + 29_000 }),
    act({ id: 'c1', subjectId: 'chimie', chapterId: 'acide-base', kind: 'lab', activeMs: 12 * 60_000 }),
    act({ id: 'u1', kind: 'question', subjectId: null, classification: { source: 'auto', confidence: 0.1, status: 'pending' }, activeMs: 2 * 60_000 }),
  ];
  const all = computeStats(list, { today: new Date(T0) });
  const sum = all.bySubject.reduce((s, b) => s + b.minutes, 0) + all.unclassified.minutes;
  assert.equal(all.minutes, sum);
  assert.equal(all.bySubject.reduce((s, b) => s + b.activities, 0) + all.unclassified.activities, all.activities);
  assert.equal(all.bySubject.length, 10);
  assert.equal(all.unclassified.activities, 1);
  for (const b of all.bySubject) {
    const own = computeStats(list, { subjectId: b.subjectId, today: new Date(T0) });
    assert.equal(own.minutes, b.minutes, b.subjectId);
    assert.equal(own.activities, b.activities, b.subjectId);
  }
});

test('évolution mensuelle : 6 mois, réussite nulle si rien n’a été évalué', () => {
  // Phase 1 : le taux mensuel (bonnes réponses) n'apparaît qu'à partir de 3 évaluations.
  const r = 'maths.suites.recurrence';
  const list = [act({ id: 'a', evidence: [ev(r, 'success', T0), ev(r, 'success', T0), ev(r, 'success', T0)] }), act({ id: 'b', kind: 'lesson', startedAt: T0 - 20 * DAY })];
  const s = computeStats(list, { today: new Date(T0) });
  assert.equal(s.months.length, 6);
  const nov = s.months[5];
  assert.equal(nov.month, '2026-11');
  assert.equal(nov.successRate, 1);
  assert.equal(computeStats([act({ id: 'seul', evidence: [ev(r, 'success', T0)] })], { today: new Date(T0) }).months[5].successRate, null, '1 évaluation : pas de taux');
  assert.equal(s.months[4].activities, 1);
  assert.equal(s.months[4].successRate, null);
});

test('anciennes données « PCT » : dosage → chimie ; sinon à ranger, sans invention', () => {
  const lab = act({ id: 'l', kind: 'lab', subjectId: 'pct', refId: 'pct-dosage-acide-fort-base-forte:practice' });
  assert.equal(migrateLegacy(lab)?.subjectId, 'chimie');
  const other = act({ id: 'o', kind: 'question', subjectId: 'pct', chapterId: null, title: 'Mouvement circulaire' });
  const m = migrateLegacy(other)!;
  assert.equal(m.subjectId, null);
  assert.equal(m.classification.status, 'pending');
  assert.deepEqual(m.classification.candidates?.map((c) => c.subjectId), ['physique', 'chimie']);
  assert.equal(migrateLegacy(act({ id: 'x' })), null);
});

test('suggestion du jour : erreurs à reprendre, puis nouveauté, puis révision ; matières de l’élève seulement', async () => {
  const { suggestQuiz } = await import('./suggest');
  const { QUIZZES } = await import('@/content/practice');
  const subjects = ['maths', 'physique'] as const;
  const day = new Date(T0);
  const first = suggestQuiz([], QUIZZES, [...subjects], day)!;
  assert.equal(first.reason, 'new');
  assert.ok(subjects.includes(first.quiz.subjectId as never));
  assert.deepEqual(suggestQuiz([], QUIZZES, [...subjects], new Date(T0 + 3_600_000))?.quiz.id, first.quiz.id, 'stable dans la journée');
  assert.equal(suggestQuiz([], QUIZZES, ['svt'], day), null);
  const failed = act({ id: 'f', refId: 'quiz-physique-cinematique-1', subjectId: 'physique', evidence: [ev('physique.cinematique.equations', 'failure', T0)] });
  const s = suggestQuiz([failed], QUIZZES, [...subjects], day)!;
  assert.equal(s.reason, 'retry');
  assert.equal(s.quiz.id, 'quiz-physique-cinematique-1');
  const allDone = QUIZZES.filter((q) => subjects.includes(q.subjectId as never)).map((q, i) => act({ id: q.id, refId: q.id, subjectId: q.subjectId, startedAt: T0 + i * DAY }));
  const r = suggestQuiz(allDone, QUIZZES, [...subjects], day)!;
  assert.equal(r.reason, 'review');
  assert.equal(r.quiz.id, allDone[0].refId);
});

test('LAB : le temps passé hors de l’application n’est pas compté comme travail', async () => {
  const { activityFromLabReport } = await import('./integrations');
  const report = { simulationId: 'sim', mode: 'practice', startedAt: T0, finishedAt: T0 + 20 * 60_000, score: 80, steps: [], mistakes: [], competencies: [] } as never;
  const sim = { id: 'sim', title: 'Dosage', curriculum: { subjectId: 'chimie', chapterId: 'acide-base' } } as never;
  assert.equal(activityFromLabReport(report, sim).activeMs, 20 * 60_000);
  assert.equal(activityFromLabReport(report, sim, 15 * 60_000).activeMs, 5 * 60_000);
});

test('ancienne matière « français » : littérature et langue française séparées, sans perte', () => {
  const comm = migrateLegacy(act({ id: 'c', kind: 'question', subjectId: 'francais' as never, chapterId: 'commentaire-compose' }))!;
  assert.equal(comm.subjectId, 'litterature');
  assert.equal(comm.chapterId, 'commentaire-compose');
  const contr = migrateLegacy(act({ id: 'k', kind: 'question', subjectId: 'francais' as never, chapterId: 'contraction-discussion' }))!;
  assert.equal(contr.subjectId, 'langue-francaise');
  const diss = migrateLegacy(act({ id: 'd', kind: 'question', subjectId: 'langue-francaise', chapterId: 'dissertation-litteraire' }))!;
  assert.equal(diss.subjectId, 'litterature');
  assert.equal(migrateLegacy(comm), null);
  assert.equal(migrateLegacy(contr), null);
});

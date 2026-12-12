import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupByDay } from '@/features/progress/model';
import type { ActivityEvent } from '@/features/progress/model';
import { activityCountText, attemptKey, attemptsText, groupAttempts } from './attempts';
import { computeStats } from './stats';
import type { Activity } from './types';

/**
 * Doublons : plusieurs tentatives d'un même questionnaire = UNE activité dans « À reprendre » et « Historique »,
 * avec son nombre de tentatives ; le journal (temps, preuves, nombre d'activités réalisées) reste inchangé.
 */
const T0 = new Date(2026, 11, 9, 10, 0).getTime();
const MIN = 60_000;
const confirmed = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
const resume = { index: 1, answers: [] };

function act(p: Partial<Activity> & { id: string }): Activity {
  return {
    studentId: 's1', kind: 'quiz', refId: 'quiz-suites-bases', subjectId: 'maths', chapterId: 'suites', notions: [], title: 'Suites : les bases',
    startedAt: T0, endedAt: null, activeMs: 2 * MIN, status: 'paused', resume, classification: confirmed, errors: [], evidence: [], updatedAt: T0, ...p,
  };
}

// Cas réel observé : « Suites : les bases » ouvert 3 fois sans être terminé.
const threeAttempts = [act({ id: 'a1', updatedAt: T0 }), act({ id: 'a2', updatedAt: T0 + MIN }), act({ id: 'a3', updatedAt: T0 + 2 * MIN })];

test('doublons : 3 tentatives du même questionnaire = 1 ligne « À reprendre », la plus récente, 3 tentatives', () => {
  const s = computeStats(threeAttempts, { today: new Date(T0) });
  assert.deepEqual(s.resumable.map((a) => a.id), ['a3']);
  assert.equal(s.attemptsByKey[attemptKey(s.resumable[0])], 3);
  assert.equal(s.attemptMinutesByKey[attemptKey(s.resumable[0])], 6, 'temps exact cumulé des 3 tentatives (2 min chacune)');
  assert.equal(attemptsText(3), '3 tentatives');
  assert.equal(attemptsText(1), null);
});

test('doublons : le nombre d’activités et le temps ne sont pas faussés (chaque tentative reste du vrai travail)', () => {
  const s = computeStats(threeAttempts, { today: new Date(T0) });
  assert.equal(s.activities, 3, 'les 3 tentatives restent comptées comme avant');
  assert.equal(s.minutes, 6);
});

test('doublons : un contenu terminé à sa dernière tentative ne reste pas « à reprendre »', () => {
  const list = [...threeAttempts, act({ id: 'a4', status: 'completed', resume: undefined, updatedAt: T0 + 3 * MIN })];
  assert.deepEqual(computeStats(list, { today: new Date(T0) }).resumable, []);
});

test('doublons : contenus différents, types différents et entrées sans refId ne sont jamais fusionnés', () => {
  const list = [
    act({ id: 'q1' }),
    act({ id: 'q2', refId: 'quiz-complexes', updatedAt: T0 + MIN }),
    act({ id: 'c1', kind: 'correction', updatedAt: T0 + 2 * MIN }), // même refId, autre type
    act({ id: 'free1', kind: 'question', refId: undefined, updatedAt: T0 + 3 * MIN }),
    act({ id: 'free2', kind: 'question', refId: undefined, updatedAt: T0 + 4 * MIN }),
  ];
  const groups = groupAttempts(list);
  assert.equal(groups.length, 5);
  assert.deepEqual(groups.map((g) => g.latest.id), ['free2', 'free1', 'c1', 'q2', 'q1'], 'du plus récent au plus ancien');
  assert.ok(groups.every((g) => g.attempts === 1));
});

test('doublons : une tentative supprimée n’est ni affichée ni comptée', () => {
  const list = [...threeAttempts.slice(0, 2), act({ id: 'a3', deleted: true, updatedAt: T0 + 2 * MIN })];
  const s = computeStats(list, { today: new Date(T0) });
  assert.deepEqual(s.resumable.map((a) => a.id), ['a2']);
  assert.equal(s.attemptsByKey[attemptKey(s.resumable[0])], 2);
});

test('doublons : historique du profil — une ligne par activité et par jour, avec le nombre de tentatives', () => {
  const nextDay = T0 + 86_400_000;
  const list = [...threeAttempts.map((a) => ({ ...a, startedAt: a.updatedAt })), act({ id: 'b1', startedAt: nextDay, updatedAt: nextDay })];
  // Même forme que `toEvent` (services/progressService, non importable ici car lié à React Native) : group = attemptKey.
  const events: ActivityEvent[] = list.map((a) => ({ id: a.id, at: a.startedAt, kind: 'quiz', subjectId: 'maths', title: a.title, detail: '', group: attemptKey(a), minutes: a.activeMs / 60_000 }));
  const groups = groupByDay(events, new Date(nextDay));
  assert.equal(groups.length, 2);
  assert.deepEqual(groups[0].events.map((e) => [e.id, e.attempts]), [['b1', 1]]);
  assert.deepEqual(groups[1].events.map((e) => [e.id, e.attempts, e.minutes]), [['a3', 3, 6]], 'la plus récente des 3 tentatives du jour, temps cumulé');
});

test('compteurs : 2 questionnaires différents en 4 tentatives = 2 activités différentes, 4 tentatives, temps de toutes les tentatives', () => {
  const list = [
    act({ id: 's1', status: 'completed', resume: undefined }),
    act({ id: 's2', updatedAt: T0 + MIN }),
    act({ id: 's3', updatedAt: T0 + 2 * MIN }),
    act({ id: 'c1', refId: 'quiz-complexes', chapterId: 'complexes', updatedAt: T0 + 3 * MIN }),
  ];
  const s = computeStats(list, { today: new Date(T0) });
  assert.equal(s.distinct, 2);
  assert.equal(s.activities, 4);
  assert.equal(s.minutes, 8, 'le temps total compte les 4 tentatives');
  assert.equal(s.distinctByKind.quiz, 2);
  assert.equal(s.byKind.quiz, 4);
  const maths = s.bySubject.find((b) => b.subjectId === 'maths')!;
  assert.deepEqual([maths.distinct, maths.activities], [2, 4], 'même distinction par matière');
  const suites = s.chapters.find((c) => c.chapterId === 'suites')!;
  assert.deepEqual([suites.distinct, suites.activities], [1, 3], 'et par chapitre');
  const own = computeStats(list, { subjectId: 'maths', today: new Date(T0) });
  assert.deepEqual([own.distinct, own.activities], [2, 4], 'même chiffre dans l’espace matière');
  assert.equal(activityCountText(s.distinct, s.activities), '2 activités différentes · 4 tentatives');
  assert.equal(activityCountText(2, 4, true), '2 activités · 4 tentatives');
  assert.equal(activityCountText(2, 2), '2 activités');
  assert.equal(activityCountText(1, 1), '1 activité');
});

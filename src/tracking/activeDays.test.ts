import { test } from 'node:test';
import assert from 'node:assert/strict';
import { currentStreak, isActiveDay, lastDays, regularityGrid, regularityRate } from '@/features/progress/model';
import { computeStats } from './stats';
import type { Activity } from './types';

/**
 * Jour actif : une véritable activité pédagogique (activité terminée ou réponse évaluée)
 * OU au moins 1 minute de travail suivi. Quelques secondes d'ouverture ne suffisent pas.
 */
const DAY = 86_400_000;
const WED = new Date(2026, 11, 9, 18, 0);
const at = (daysAgo: number) => new Date(2026, 11, 9, 10, 0).getTime() - daysAgo * DAY;
const confirmed = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
const sec = (s: number) => s * 1000;

function act(p: Partial<Activity> & { id: string }): Activity {
  return {
    studentId: 's1', kind: 'lesson', refId: p.id, subjectId: 'maths', chapterId: 'suites', notions: [], title: p.id, startedAt: at(0), endedAt: null,
    activeMs: sec(20), status: 'paused', classification: confirmed, errors: [], evidence: [], updatedAt: at(0), ...p,
  };
}

test('jour actif : 20 s d’ouverture sans rien terminer ne comptent pas', () => {
  const s = computeStats([act({ id: 'ouvert' })], { today: WED });
  assert.equal(s.days.length, 1, 'le temps reste bien enregistré');
  assert.equal(isActiveDay(s.days[0]), false);
  assert.equal(currentStreak(s.days, WED), 0);
  assert.equal(regularityRate(s.days, WED, 7), 0);
  assert.equal(regularityGrid(s.days, WED, 1)[0][2], 0, 'mercredi : case vide');
});

test('jour actif : 1 minute de travail suivi suffit', () => {
  const s = computeStats([act({ id: 'a', activeMs: sec(35) }), act({ id: 'b', activeMs: sec(25) })], { today: WED });
  assert.equal(isActiveDay(s.days[0]), true, '35 s + 25 s = 1 min exacte');
  assert.equal(currentStreak(s.days, WED), 1);
});

test('jour actif : une activité pédagogique terminée ou une réponse évaluée compte, même en moins d’une minute', () => {
  const done = computeStats([act({ id: 'quiz', kind: 'quiz', status: 'completed', activeMs: sec(40) })], { today: WED });
  assert.equal(isActiveDay(done.days[0]), true);
  const answered = computeStats([act({ id: 'q', kind: 'quiz', activeMs: sec(30), evidence: [{ competencyId: 'c', label: 'c', outcome: 'failure', independent: true, at: at(0) }] })], { today: WED });
  assert.equal(isActiveDay(answered.days[0]), true);
});

test('jour actif : la série ne passe pas par un jour de simple ouverture', () => {
  const list = [act({ id: 'j0', activeMs: sec(90) }), act({ id: 'j1', startedAt: at(1), activeMs: sec(10) }), act({ id: 'j2', startedAt: at(2), activeMs: sec(120) })];
  const s = computeStats(list, { today: WED });
  assert.equal(currentStreak(s.days, WED), 1, 'hier (10 s) casse la série');
  assert.deepEqual(lastDays(s.days, WED, 3).map(isActiveDay), [true, false, true]);
});

test('jour actif : anciennes données sans indicateur → règle de la minute', () => {
  assert.equal(isActiveDay({ date: '2026-12-09', minutes: 0.4 }), false);
  assert.equal(isActiveDay({ date: '2026-12-09', minutes: 1 }), true);
});

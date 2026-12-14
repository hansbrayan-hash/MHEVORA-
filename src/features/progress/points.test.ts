/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import type { Activity } from '@/tracking/types';
import { dailyPoints, earnsBonus, pointsSummary } from './points';

const at = (y: number, m: number, d: number, h = 10) => new Date(y, m, d, h).getTime();
function act(p: Partial<Activity> & { id: string }): Activity {
  const T = p.startedAt ?? at(2026, 11, 8);
  return {
    studentId: 's1', kind: 'quiz', subjectId: 'maths', chapterId: 'suites', notions: [], title: p.id, startedAt: T, endedAt: T + 600_000,
    activeMs: 600_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: T, ...p,
  } as Activity;
}
const today = new Date(2026, 11, 9, 18); // mercredi 9 décembre 2026

test('bonus : activité pédagogique terminée avec un vrai travail', () => {
  assert.equal(earnsBonus(act({ id: 'a' })), true);
  assert.equal(earnsBonus(act({ id: 'b', status: 'in_progress' })), false, 'pas terminée');
  assert.equal(earnsBonus(act({ id: 'c', kind: 'question' })), false, 'une question posée n’est pas une activité terminée');
  assert.equal(earnsBonus(act({ id: 'd', kind: 'document' })), false);
  assert.equal(earnsBonus(act({ id: 'e', activeMs: 20_000 })), false, 'terminée en 20 s sans réponse évaluée : pas de bonus');
  assert.equal(earnsBonus(act({ id: 'f', activeMs: 20_000, evidence: [{ competencyId: 'x', label: 'x', outcome: 'success', independent: true, at: 0 }] })), true);
  assert.equal(earnsBonus(act({ id: 'g', deleted: true })), false);
});

test('1 point par jour actif, 1 bonus, 2 points au maximum par jour', () => {
  const days = [
    { date: '2026-12-07', minutes: 30, active: true },
    { date: '2026-12-08', minutes: 5, active: true },
    { date: '2026-12-09', minutes: 0.2, active: false },
  ];
  const acts = [
    // lundi : dix questionnaires terminés le même jour → 2 points, pas 11
    ...Array.from({ length: 10 }, (_, i) => act({ id: `q${i}`, refId: 'quiz-suites', startedAt: at(2026, 11, 7, 8 + i) })),
    // mardi : seulement une question posée → 1 point
    act({ id: 'qq', kind: 'question', startedAt: at(2026, 11, 8) }),
  ];
  const m = dailyPoints(days, acts);
  assert.equal(m.get('2026-12-07')?.points, 2);
  assert.equal(m.get('2026-12-08')?.points, 1);
  assert.equal(m.get('2026-12-09'), undefined, 'journée inactive : 0 point');
  const s = pointsSummary(days, acts, today);
  assert.deepEqual(s, { total: 3, thisWeek: 3, today: 0, activeDays: 2, bonusDays: 1 });
});

test('semaine en cours depuis lundi ; anciennes données sans « active »', () => {
  const days = [
    { date: '2026-12-01', minutes: 12 }, // semaine précédente, règle de durée seule
    { date: '2026-12-09', minutes: 3 },
  ];
  const s = pointsSummary(days, [act({ id: 'x', startedAt: at(2026, 11, 9) })], today);
  assert.equal(s.total, 3);
  assert.equal(s.thisWeek, 2);
  assert.equal(s.today, 2);
});

test('aucune activité : 0 point', () => {
  assert.deepEqual(pointsSummary([], [], today), { total: 0, thisWeek: 0, today: 0, activeDays: 0, bonusDays: 0 });
});

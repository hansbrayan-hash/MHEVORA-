/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { barScale, competenciesFromLab, currentStreak, delta, groupByDay, isoDay, lastDays, linePoints, minutesThisWeek, overallMastery, regularityGrid, regularityRate, smoothPath } from './model';
import type { AttemptReport } from '@/lab/core/types';

const today = new Date(2026, 11, 8); // mardi 8 décembre 2026
const days = [
  { date: '2026-12-08', minutes: 20 },
  { date: '2026-12-07', minutes: 40 },
  { date: '2026-12-06', minutes: 10 },
  { date: '2026-12-04', minutes: 70 },
];

test('série de jours, semaine en cours, fenêtre glissante', () => {
  assert.equal(currentStreak(days, today), 3);
  assert.equal(currentStreak(days.slice(1), today), 2, 'pas encore travaillé aujourd’hui : la série d’hier compte');
  assert.equal(minutesThisWeek(days, today), 60, 'lundi 7 + mardi 8');
  const w = lastDays(days, today, 7);
  assert.equal(w.length, 7);
  assert.equal(w[6].date, '2026-12-08');
  assert.equal(w[1].minutes, 0);
  assert.equal(isoDay(today), '2026-12-08');
});

test('grille de régularité : niveaux et jours futurs', () => {
  const g = regularityGrid(days, today, 2);
  assert.equal(g.length, 2);
  assert.deepEqual(g[1].slice(0, 2), [3, 2], 'lundi 40 min → 3, mardi 20 min → 2');
  assert.equal(g[1][2], null, 'mercredi est dans le futur');
  assert.equal(g[0][4], 4, 'vendredi 4 : 70 min');
  assert.equal(regularityRate(days, today, 7), 4 / 7);
});

test('maîtrise : moyenne et évolution', () => {
  const s = [{ subjectId: 'maths' as const, history: [{ label: 'S1', value: 0.5 }, { label: 'S2', value: 0.62 }] }, { subjectId: 'pct' as const, history: [{ label: 'S1', value: 0.4 }] }];
  assert.ok(Math.abs(overallMastery(s) - 0.51) < 1e-9);
  assert.ok(Math.abs(delta(s[0]) - 0.12) < 1e-9);
  assert.equal(delta(s[1]), 0);
});

test('compétences issues du LAB : la démonstration ne compte pas', () => {
  const r = (mode: AttemptReport['mode'], mastered: boolean): AttemptReport => ({ simulationId: 'titrage', mode, startedAt: 0, finishedAt: 60_000, score: 80, mistakes: [], steps: [], competencies: [{ id: 'pct.burette', label: 'Lire une burette', mastered }] });
  const c = competenciesFromLab([r('demo', true), r('guided', true), r('practice', true), r('practice', false)], () => 'pct');
  assert.equal(c.length, 1);
  assert.ok(Math.abs(c[0].level - 2 / 3) < 1e-9);
  assert.equal(c[0].acquired, false);
  assert.equal(competenciesFromLab([r('demo', true)], () => 'pct').length, 0);
});

test('géométrie des graphiques', () => {
  const p = linePoints([0, 1], 100, 50, 10);
  assert.deepEqual(p, [{ x: 10, y: 40 }, { x: 90, y: 10 }]);
  assert.match(smoothPath(p), /^M 10 40 C /);
  assert.deepEqual(barScale([10, 20], 40), [0.25, 0.5]);
  assert.deepEqual(barScale([10, 20]), [0.5, 1]);
});

test('historique groupé par jour', () => {
  const at = (d: number, h: number) => new Date(2026, 11, d, h).getTime();
  const g = groupByDay([
    { id: 'a', at: at(7, 10), kind: 'lesson', subjectId: 'maths', title: 'a', detail: '' },
    { id: 'b', at: at(8, 9), kind: 'lab', subjectId: 'pct', title: 'b', detail: '' },
    { id: 'c', at: at(8, 18), kind: 'lab', subjectId: 'pct', title: 'c', detail: '' },
  ], today);
  assert.deepEqual(g.map((x) => x.label), ['Aujourd’hui', 'Hier']);
  assert.deepEqual(g[0].events.map((e) => e.id), ['c', 'b']);
});

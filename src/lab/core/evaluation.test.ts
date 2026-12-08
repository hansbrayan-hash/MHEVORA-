/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReport, computeScore } from './evaluation';

test('score : 100 sans erreur, pénalités cumulées, jamais négatif', () => {
  assert.equal(computeScore([]), 100);
  assert.equal(computeScore([{ severity: 'minor' }, { severity: 'major' }]), 89);
  assert.equal(computeScore(Array.from({ length: 10 }, () => ({ severity: 'critical' as const }))), 0);
});

test('le mode démonstration n’est pas noté', () => {
  const r = buildReport({
    simulationId: 's',
    mode: 'demo',
    startedAt: 0,
    finishedAt: 1,
    curriculum: { subjectId: 'pct', classLevels: [], series: [], chapter: 'c', notion: 'n', competencies: [{ id: 'k', label: 'K' }] },
    mistakes: [{ code: 'x', stepId: 'a', severity: 'critical', title: '', explanation: '', competencyId: 'k', at: 0 }],
    steps: [],
  });
  assert.equal(r.score, 100);
  assert.equal(r.competencies[0].mastered, true);
});

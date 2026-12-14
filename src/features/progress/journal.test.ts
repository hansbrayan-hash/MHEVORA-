/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import type { Activity } from '@/tracking/types';
import { journalActivities, journalDays, journalKinds } from './journal';

const today = new Date(2026, 11, 8, 18);
const at = (d: number, h: number) => new Date(2026, 11, d, h).getTime();
function act(p: Partial<Activity> & { id: string }): Activity {
  return {
    studentId: 's1', kind: 'quiz', subjectId: 'maths', chapterId: 'suites', notions: [], title: p.id, startedAt: at(8, 10), endedAt: at(8, 10),
    activeMs: 90_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at(8, 10), ...p,
  } as Activity;
}

const list = [
  act({ id: 'q1', refId: 'suites', startedAt: at(8, 9), endedAt: at(8, 9) }),
  act({ id: 'q2', refId: 'suites', startedAt: at(8, 11), endedAt: at(8, 11), status: 'paused', activeMs: 30_000 }),
  act({ id: 'f1', kind: 'flashcards', refId: 'derivees', startedAt: at(7, 19), endedAt: at(7, 19) }),
  act({ id: 'q0', refId: 'suites', startedAt: at(7, 18), endedAt: at(7, 18) }),
  act({ id: 'vide', status: 'abandoned', activeMs: 0 }),
  act({ id: 'suppr', deleted: true }),
  act({ id: 'phy', subjectId: 'physique', startedAt: at(3, 8), endedAt: at(3, 8) }),
];

test('le journal ne garde que le travail réel', () => {
  assert.deepEqual(journalActivities(list).map((a) => a.id).sort(), ['f1', 'phy', 'q0', 'q1', 'q2']);
  assert.deepEqual(journalActivities(list, 'physique').map((a) => a.id), ['phy']);
  assert.deepEqual(journalKinds(journalActivities(list)), ['quiz', 'flashcards']);
});

test('jours du plus récent au plus ancien, tentatives du même jour regroupées', () => {
  const days = journalDays(journalActivities(list), today);
  assert.deepEqual(days.map((d) => d.label.slice(0, 5)), ['Aujou', 'Hier', 'jeudi']);
  const t = days[0].entries;
  assert.equal(t.length, 1, 'deux tentatives du même questionnaire = une entrée');
  assert.equal(t[0].activity.id, 'q2', 'la plus récente est affichée');
  assert.equal(t[0].attempts, 2);
  assert.equal(t[0].minutes, 2, 'temps exact cumulé : 1,5 + 0,5 min');
  assert.equal(days[1].entries.length, 2, 'un autre jour reste une entrée distincte');
});

test('filtre par type', () => {
  const days = journalDays(journalActivities(list), today, 'flashcards');
  assert.equal(days.length, 1);
  assert.equal(days[0].entries[0].activity.id, 'f1');
});

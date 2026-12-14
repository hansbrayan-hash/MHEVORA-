/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { chaptersOf } from '@/content/programme';
import { TERMINALE_C } from '@/constants/subjects';
import { chapterCoverage } from './coverage';

test('plan de maths complété : similitudes, coniques, statistiques, espace', () => {
  const ids = chaptersOf('maths').map((c) => c.id);
  for (const id of ['similitudes', 'coniques', 'statistiques', 'geometrie-espace', 'suites', 'complexes']) assert.ok(ids.includes(id), id);
  assert.equal(new Set(ids).size, ids.length, 'identifiants uniques');
});

test('chaque matière de Terminale C a un plan de chapitres', () => {
  for (const s of TERMINALE_C) assert.ok(chaptersOf(s).length > 0, s);
});

test('cercle : chapitres travaillés sur chapitres du plan', () => {
  const total = chaptersOf('maths').length;
  const worked = [
    { subjectId: 'maths' as const, chapterId: 'suites' },
    { subjectId: 'maths' as const, chapterId: 'suites' }, // même chapitre : compte une fois
    { subjectId: 'maths' as const, chapterId: 'coniques' },
    { subjectId: 'maths' as const, chapterId: 'chapitre-inconnu' }, // hors plan : ignoré
    { subjectId: 'chimie' as const, chapterId: 'acide-base' }, // autre matière
  ];
  const c = chapterCoverage('maths', worked);
  assert.equal(c.worked, 2);
  assert.equal(c.total, total);
  assert.equal(c.ratio, 2 / total);
  assert.deepEqual(chapterCoverage('anglais', worked), { subjectId: 'anglais', worked: 0, total: chaptersOf('anglais').length, ratio: 0 });
});

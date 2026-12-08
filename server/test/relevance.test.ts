import test from 'node:test';
import assert from 'node:assert/strict';
import { relevance } from '../src/search/queries.ts';

const C = { kind: 'documents' as const, classLevel: 'Tle', series: 'C', subject: 'mathematiques' };

test('pertinence : série, classe et matière contradictoires écartées', () => {
  assert.ok(relevance('Corrigé épreuve de maths BAC C-E 2022', C) > 1);
  assert.ok(relevance('Exercices de maths terminales C,D,A,TI probabilités', C) > 1);
  assert.equal(relevance('Fascicule épreuves de maths Terminale D,TI', C), 0);
  assert.equal(relevance('Fascicule anciennes épreuves de maths Terminales A4', C), 0);
  assert.equal(relevance('Cameroun BAC D TI 2019 maths', C), 0);
  assert.equal(relevance('Philosophie Terminale C', C), 0);
  assert.equal(relevance('Maths probatoire C 2021', C), 0);
  assert.ok(relevance('Annales de travaux dirigés de maths terminales CD', C) > 1);
});

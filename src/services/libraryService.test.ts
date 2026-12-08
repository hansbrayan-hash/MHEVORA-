/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { libraryQuery } from './libraryService';

test('requêtes bibliothèque : classe, série, matière et notion traduites pour le serveur', () => {
  assert.deepEqual(libraryQuery({ classLevel: 'Terminale', series: 'C', subject: 'maths' }), ['/api/library?classLevel=Tle&series=C&subject=mathematiques']);
  assert.deepEqual(libraryQuery({ subject: 'pct', chapter: 'acide-base' }), ['/api/library?subject=physique&chapter=acide-base', '/api/library?subject=chimie&chapter=acide-base']);
  assert.deepEqual(libraryQuery({}), ['/api/library']);
});

/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { upperChildren, upperText } from './uppercase';

test('majuscules calculées avant affichage (accents conservés)', () => {
  assert.equal(upperText('Mathématiques · Chapitre 3'), 'MATHÉMATIQUES · CHAPITRE 3');
  assert.equal(upperText('Éducation à la citoyenneté'), 'ÉDUCATION À LA CITOYENNETÉ');
  assert.equal(upperChildren('Physique'), 'PHYSIQUE');
  assert.deepEqual(upperChildren(['Chimie', ' · ', 3]), ['CHIMIE', ' · ', 3]);
  assert.equal(upperChildren(null), null);
});

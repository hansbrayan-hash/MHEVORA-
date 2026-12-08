/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCorrection } from './accountService';
import { mockStudent } from '@/data/mock/home';

test('demande de correction : contrôles avant envoi', () => {
  assert.deepEqual(validateCorrection({ field: 'lastName', requestedValue: 'Mbarga Ateba', reason: 'Mon nom complet figure sur mon acte de naissance.' }, mockStudent), []);
  assert.ok(validateCorrection({ field: 'series', requestedValue: 'C', reason: 'Je suis en série C depuis la rentrée.' }, mockStudent).some((e) => /identique/.test(e)));
  assert.ok(validateCorrection({ field: 'school', requestedValue: 'Lycée de Biyem-Assi', reason: 'court' }, mockStudent).some((e) => /10 caractères/.test(e)));
  assert.ok(validateCorrection({ field: 'firstName', requestedValue: '  ', reason: 'Erreur de saisie à l’inscription.' }, mockStudent).length > 0);
});

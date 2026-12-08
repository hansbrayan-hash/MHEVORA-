/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveReducedMotion, sanitizePreferences } from './preferences';

test('réduction des animations : choix de l’élève prioritaire sur le téléphone', () => {
  assert.equal(resolveReducedMotion('system', true), true);
  assert.equal(resolveReducedMotion('system', false), false);
  assert.equal(resolveReducedMotion('full', true), false);
  assert.equal(resolveReducedMotion('reduced', false), true);
});

test('préférences abîmées → valeurs sûres', () => {
  assert.deepEqual(sanitizePreferences({ motion: 'turbo', haptics: 'oui', weeklyGoalMinutes: 99999 }), { motion: 'system', haptics: true, weeklyGoalMinutes: 300, reminders: true });
  assert.equal(sanitizePreferences({ motion: 'reduced', weeklyGoalMinutes: 180 }).weeklyGoalMinutes, 180);
  assert.equal(sanitizePreferences(null).motion, 'system');
});

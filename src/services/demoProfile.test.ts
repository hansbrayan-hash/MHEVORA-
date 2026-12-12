import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mockStudent } from '@/data/mock/home';
import { getStudentProfile } from './studentProfile';

/** Profil de démonstration : aucun établissement réel n'est affiché. */
test('profil de démonstration : établissement fictif, clairement signalé', () => {
  const p = getStudentProfile();
  assert.equal(p.isDemo, true);
  assert.equal(p.student.school, 'Établissement de démonstration');
  assert.equal(mockStudent.school, 'Établissement de démonstration');
  assert.doesNotMatch(p.student.school, /lycée|collège|leclerc|yaoundé/i);
});

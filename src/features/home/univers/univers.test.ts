/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { TERMINALE_C } from '@/constants/subjects';
import { listLessons } from '@/content';
import { restTime, SIGNATURE_AT, stepForActivity, stepIndexAt, STEPS, TOTAL } from './timeline';

test('les 7 étapes se suivent sans trou ni chevauchement, puis la signature', () => {
  assert.equal(STEPS.length, 7);
  assert.equal(STEPS[0].a, 0);
  for (let i = 1; i < STEPS.length; i++) assert.equal(STEPS[i].a, STEPS[i - 1].b, STEPS[i].key);
  assert.equal(STEPS[STEPS.length - 1].b, SIGNATURE_AT);
  assert.ok(TOTAL > SIGNATURE_AT);
});

test('chaque étape (sauf l’univers) mène à une vraie fonction et affiche son état réel', () => {
  for (const s of STEPS.slice(1)) {
    assert.ok(s.phases.length >= 1, s.key);
    for (const p of s.phases) {
      assert.ok(['ok', 'part', 'dev'].includes(p.status[0]));
      assert.ok(p.cta.length > 0 && p.status[1].length > 0);
    }
  }
});

test('la réponse rédigée n’est jamais présentée comme disponible', () => {
  const q = STEPS.find((s) => s.key === 'questions')!;
  const ask = q.phases.find((p) => p.route === '/question')!;
  assert.equal(ask.status[0], 'dev');
  assert.match(ask.status[1], /en développement/);
});

test('les fonctions partielles sont signalées comme partielles', () => {
  assert.equal(STEPS.find((s) => s.key === 'cours')!.phases[0].status[0], 'part');
  assert.equal(STEPS.find((s) => s.key === 'lab')!.phases[0].status[0], 'part');
});

test('instant de repos : à l’intérieur de son étape, après l’arrivée de la carte', () => {
  STEPS.forEach((s, i) => {
    const r = restTime(i);
    assert.ok(r > s.a + 1.9 && r < s.b - 0.7, s.key);
    assert.equal(stepIndexAt(r), i);
  });
});

test('étape utile : déduite de l’activité réellement à reprendre', () => {
  assert.equal(STEPS[stepForActivity('lesson')].key, 'cours');
  assert.equal(STEPS[stepForActivity('quiz')].key, 'questions');
  assert.equal(STEPS[stepForActivity('lab')].key, 'lab');
  assert.equal(STEPS[stepForActivity(null)].key, 'matieres');
});

test('le nombre de cours annoncé suit le contenu réel, sans laisser croire que toutes les matières en ont', () => {
  const cours = STEPS.find((s) => s.key === 'cours')!.phases[0].status[1];
  const avecCours = TERMINALE_C.filter((s) => listLessons().some((l) => l.subjectId === s)).length;
  assert.match(cours, new RegExp(`${listLessons().length} cours enregistrés, dans ${avecCours} matières sur ${TERMINALE_C.length}`));
});

test('le nombre de matières annoncé suit la configuration centrale', () => {
  const titre = STEPS.find((s) => s.key === 'matieres')!.title;
  assert.ok(titre.startsWith(`${TERMINALE_C.length} matières`), titre);
});

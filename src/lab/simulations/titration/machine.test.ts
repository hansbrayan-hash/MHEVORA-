/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState, titrationReducer as r, type TitrationAction, type TitrationState } from './machine';
import { colorChangeVolume, INDICATORS } from './science/chemistry';
import { roundToReading } from './science/apparatus';

const run = (s: TitrationState, ...actions: TitrationAction[]) => actions.reduce(r, s);
const now = 0;

function upToTitration(mode: 'guided' | 'practice' = 'guided') {
  let s = initialState(mode, 0, now);
  for (const id of ['burette', 'pipette', 'propipette', 'erlenmeyer', 'support', 'agitateur'] as const) s = r(s, { type: 'toggleEquipment', id });
  s = run(
    s,
    { type: 'submitEquipment', now },
    { type: 'place', item: 'burette', slot: 'pince', now },
    { type: 'place', item: 'agitateur', slot: 'socle', now },
    { type: 'place', item: 'erlenmeyer', slot: 'plateau', now },
    { type: 'setSolution', part: 'burette', value: 'soude' },
    { type: 'setSolution', part: 'erlenmeyer', value: 'acide' },
    { type: 'setIndicator', value: 'bbt' },
    { type: 'submitSolutions', now },
  );
  for (const id of ['rincer-burette', 'remplir-zero', 'rincer-pipette', 'prelever', 'verser-indicateur', 'agiter'] as const) s = r(s, { type: 'chooseTask', id, now });
  return s;
}

test('parcours complet sans erreur → bilan avec 100/100', () => {
  let s = upToTitration();
  assert.equal(s.step, 'titrage');
  const vTurn = colorChangeVolume(s.system, INDICATORS.bbt);
  // Versement rapide loin du virage, puis goutte à goutte.
  while (s.vPoured < vTurn - 1.2) s = r(s, { type: 'pour', volume: 0.3, flow: 0.5, now });
  while (s.vPoured < vTurn) s = r(s, { type: 'pour', volume: 0.05, flow: 0.05, now });
  s = r(s, { type: 'declareEndpoint', now });
  assert.equal(s.step, 'lecture');
  s = r(s, { type: 'submitReading', value: roundToReading(s.vPoured), now });
  assert.equal(s.step, 'calcul');
  const ca = (s.system.cb * s.reading!) / s.system.va;
  s = run(s, { type: 'submitRelation', id: 'ok', now }, { type: 'submitConcentration', value: ca, now }, { type: 'submitInterpretation', id: 'stoechio', now });
  assert.equal(s.step, 'bilan');
  assert.deepEqual(s.mistakes, []);
});

test('une erreur est enregistrée, expliquée, et l’élève peut réessayer l’étape', () => {
  let s = initialState('practice', 0, now);
  s = r(s, { type: 'submitEquipment', now });
  assert.equal(s.step, 'materiel');
  assert.ok(s.mistakes.length >= 6);
  assert.equal(s.feedback[0].kind, 'error');
  assert.equal(s.tries.materiel, 1);
});

test('dépassement de l’équivalence détecté, puis nouveau remplissage', () => {
  let s = upToTitration();
  while (s.vPoured < 15) s = r(s, { type: 'pour', volume: 0.3, flow: 0.05, now });
  s = r(s, { type: 'declareEndpoint', now });
  assert.equal(s.step, 'titrage');
  assert.ok(s.mistakes.some((m) => m.code === 'titrage.depassement'));
  s = r(s, { type: 'refill' });
  assert.equal(s.vPoured, 0);
});

test('débit trop rapide près du virage : signalé une seule fois', () => {
  let s = upToTitration();
  const vTurn = colorChangeVolume(s.system, INDICATORS.bbt);
  while (s.vPoured < vTurn - 0.2) s = r(s, { type: 'pour', volume: 0.1, flow: 0.4, now });
  assert.equal(s.mistakes.filter((m) => m.code === 'titrage.debit').length, 1);
});

test('recommencer : nouvel échantillon d’acide et état remis à zéro', () => {
  const s0 = upToTitration();
  const s1 = r(s0, { type: 'restart', now });
  assert.equal(s1.step, 'materiel');
  assert.equal(s1.attempt, 1);
  assert.notEqual(s1.system.ca, s0.system.ca);
});

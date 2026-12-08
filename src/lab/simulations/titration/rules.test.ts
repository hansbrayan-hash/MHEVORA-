/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyEndpoint,
  checkFlow,
  systemForAttempt,
  validateConcentration,
  validateEquipment,
  validateInterpretation,
  validateNextTask,
  validatePlacement,
  validateReading,
  validateRelation,
  validateSolutions,
  preparationComplete,
} from './rules';
import { colorChangeVolume, INDICATORS } from './science/chemistry';

const sys = { ca: 0.1, va: 10, cb: 0.1 };
const codes = (r: ReturnType<typeof validateEquipment>) => (r.ok ? [] : r.mistakes.map((m) => m.code));

test('matériel : sélection correcte acceptée, oublis et intrus détectés', () => {
  const good = ['burette', 'pipette', 'propipette', 'erlenmeyer', 'support', 'agitateur'] as const;
  assert.equal(validateEquipment([...good]).ok, true);
  assert.equal(validateEquipment([...good, 'becher']).ok, true);
  assert.deepEqual(codes(validateEquipment([...good.filter((g) => g !== 'pipette'), 'eprouvette'])), ['materiel.manquant.pipette', 'materiel.inutile.eprouvette']);
});

test('montage : bon emplacement, mauvais emplacement, ordre agitateur → erlenmeyer', () => {
  assert.equal(validatePlacement('burette', 'pince', {}).ok, true);
  assert.equal(validatePlacement('burette', 'socle', {}).ok, false);
  assert.deepEqual(codes(validatePlacement('erlenmeyer', 'plateau', {})), ['montage.ordre.erlenmeyer']);
  assert.equal(validatePlacement('erlenmeyer', 'plateau', { agitateur: 'socle' }).ok, true);
});

test('solutions : protocole correct, inversion et indicateur inadapté détectés', () => {
  assert.equal(validateSolutions({ burette: 'soude', erlenmeyer: 'acide', indicator: 'bbt' }, sys).ok, true);
  const pheno = validateSolutions({ burette: 'soude', erlenmeyer: 'acide', indicator: 'phenolphtaleine' }, sys);
  assert.equal(pheno.ok, true);
  assert.ok(pheno.ok && pheno.notes?.length);
  assert.deepEqual(codes(validateSolutions({ burette: 'acide', erlenmeyer: 'soude', indicator: 'helianthine' }, sys)), [
    'solutions.burette.acide',
    'solutions.erlenmeyer.soude',
    'solutions.indicateur.helianthine',
  ]);
});

test('préparation : pièges et ordre', () => {
  assert.equal(validateNextTask([], 'pipette-bouche').ok, false);
  assert.deepEqual(codes(validateNextTask([], 'remplir-zero')), ['preparation.ordre.remplir-zero']);
  assert.equal(validateNextTask(['rincer-burette'], 'remplir-zero').ok, true);
  assert.equal(preparationComplete(['rincer-burette', 'remplir-zero', 'rincer-pipette', 'prelever', 'verser-indicateur']), false);
  assert.equal(preparationComplete(['rincer-burette', 'remplir-zero', 'rincer-pipette', 'prelever', 'verser-indicateur', 'agiter']), true);
});

test('titrage : classement du point d’arrêt', () => {
  const v = colorChangeVolume(sys, INDICATORS.bbt);
  assert.equal(classifyEndpoint(v - 0.05, sys, 'bbt'), 'not-reached');
  assert.equal(classifyEndpoint(v + 0.05, sys, 'bbt'), 'excellent');
  assert.equal(classifyEndpoint(v + 0.2, sys, 'bbt'), 'slight-overshoot');
  assert.equal(classifyEndpoint(v + 1, sys, 'bbt'), 'overshoot');
});

test('titrage : débit rapide signalé uniquement près du virage', () => {
  assert.equal(checkFlow({ vPoured: 3, flow: 0.5, agitation: true, system: sys, indicator: 'bbt' }), null);
  assert.equal(checkFlow({ vPoured: 9.5, flow: 0.5, agitation: true, system: sys, indicator: 'bbt' })?.code, 'titrage.debit');
  assert.equal(checkFlow({ vPoured: 9.5, flow: 0.05, agitation: true, system: sys, indicator: 'bbt' }), null);
  assert.equal(checkFlow({ vPoured: 2, flow: 0.2, agitation: false, system: sys, indicator: 'bbt' })?.code, 'titrage.agitation');
});

test('lecture : tolérance ±0,05 mL, lecture à l’envers, erreur d’1 mL', () => {
  assert.equal(validateReading(10.05, 10.02).ok, true);
  assert.deepEqual(codes(validateReading(15.0, 10.0)), ['lecture.sens']);
  assert.deepEqual(codes(validateReading(11.0, 10.0)), ['lecture.mL']);
  assert.deepEqual(codes(validateReading(10.3, 10.0)), ['lecture.menisque']);
});

test('calcul : Ca = Cb·VE/Va, unités et inversion détectées', () => {
  const args = { cb: 0.1, va: 10, vRead: 9.5 };
  assert.equal(validateRelation('ok').ok, true);
  assert.equal(validateRelation('inv').ok, false);
  assert.equal(validateConcentration(0.095, args).ok, true);
  assert.deepEqual(codes(validateConcentration(95, args)), ['calcul.unites']);
  assert.deepEqual(codes(validateConcentration(0.1053, args)), ['calcul.inversion']);
  assert.deepEqual(codes(validateConcentration(0.5, args)), ['calcul.faux']);
  assert.equal(validateInterpretation('stoechio').ok, true);
  assert.equal(validateInterpretation('ph7-toujours').ok, false);
});

test('chaque essai produit un échantillon valide (VE entre 8 et 12 mL)', () => {
  for (let a = 0; a < 20; a++) {
    const s = systemForAttempt(a);
    const ve = (s.ca * s.va) / s.cb;
    assert.ok(ve >= 8 - 1e-9 && ve <= 12 + 1e-9);
  }
  assert.notEqual(systemForAttempt(0).ca, systemForAttempt(1).ca);
});

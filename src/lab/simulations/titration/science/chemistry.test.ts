/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { INDICATORS, colorChangeVolume, equivalenceVolume, indicatorSuitability, phAt, solutionColor } from './chemistry';
import { flowRate } from './apparatus';

const sys = { ca: 0.1, va: 10, cb: 0.1 };
const close = (a: number, b: number, eps: number) => assert.ok(Math.abs(a - b) <= eps, `${a} ≠ ${b} (±${eps})`);

test('volume équivalent : Ca·Va = Cb·VE', () => {
  close(equivalenceVolume(sys), 10, 1e-12);
  close(equivalenceVolume({ ca: 0.085, va: 10, cb: 0.1 }), 8.5, 1e-12);
});

test('pH initial d’un acide fort 0,1 mol/L = 1', () => close(phAt(sys, 0), 1, 1e-6));

test('pH = 7 à l’équivalence (acide fort / base fort, 25 °C)', () => close(phAt(sys, 10), 7, 1e-6));

test('demi-équivalence : [H3O+] = 0,1·5/15 → pH ≈ 1,48', () => close(phAt(sys, 5), -Math.log10(0.5 / 15), 1e-6));

test('excès de base : 15 mL → [HO-] = 0,5/25 → pH ≈ 12,30', () => close(phAt(sys, 15), 14 + Math.log10(0.5 / 25), 1e-6));

test('le pH augmente toujours avec le volume versé', () => {
  let prev = -Infinity;
  for (let v = 0; v <= 25; v += 0.01) {
    const ph = phAt(sys, v);
    assert.ok(ph >= prev);
    prev = ph;
  }
});

test('choix de l’indicateur : BBT optimal, phénolphtaléine acceptable, hélianthine inadaptée', () => {
  assert.equal(indicatorSuitability(sys, INDICATORS.bbt), 'optimal');
  assert.equal(indicatorSuitability(sys, INDICATORS.phenolphtaleine), 'acceptable');
  assert.equal(indicatorSuitability(sys, INDICATORS.helianthine), 'unsuitable');
});

test('le virage du BBT se produit à moins d’une goutte de l’équivalence', () => {
  const v = colorChangeVolume(sys, INDICATORS.bbt);
  assert.ok(v > 10 && v - 10 < 0.05);
});

test('couleurs du BBT : jaune en milieu acide, bleu en milieu basique', () => {
  assert.equal(solutionColor(INDICATORS.bbt, 1), INDICATORS.bbt.stops[0].toLowerCase());
  assert.equal(solutionColor(INDICATORS.bbt, 13), INDICATORS.bbt.stops[2].toLowerCase());
});

test('débit : nul robinet fermé, maximal grand ouvert', () => {
  assert.equal(flowRate(0), 0);
  close(flowRate(1), 0.6, 1e-12);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { complexe, ecrire, egaux, lire, rat, valeurDe, verifierComplexe } from './complexe';

const v = (s: string) => {
  const l = lire(s);
  assert.ok(l.ok, `illisible : ${s}`);
  return l as Extract<typeof l, { ok: true }>;
};

test('complexes : valeurs exactes des écritures courantes du téléphone', () => {
  assert.ok(egaux(v('2-3i').valeur, complexe(2, -3)));
  assert.ok(egaux(v('−3i+2').valeur, complexe(2, -3)), 'signe moins typographique, ordre inversé');
  assert.ok(egaux(v(' 2 − 3 i ').valeur, complexe(2, -3)), 'espaces');
  assert.ok(egaux(v('i^2').valeur, complexe(-1)));
  assert.ok(egaux(v('i²').valeur, complexe(-1)), 'exposant Unicode');
  assert.ok(egaux(v('i⁴').valeur, complexe(1)));
  assert.ok(egaux(v('i^100').valeur, complexe(1)));
  assert.ok(egaux(v('i^(-1)').valeur, complexe(0, -1)));
  assert.ok(egaux(v('2i×3i').valeur, complexe(-6)));
  assert.ok(egaux(v('3(1+i)').valeur, complexe(3, 3)), 'multiplication implicite');
  assert.ok(egaux(v('(1+i)(1-i)').valeur, complexe(2)));
  assert.ok(egaux(v('0,1+0,2').valeur, complexe(rat(3, 10))), 'calcul exact, virgule décimale');
  assert.ok(egaux(v('-i^2').valeur, complexe(1)), '−i² = −(i²)');
  assert.ok(egaux(v('1/2+i').valeur, complexe(rat(1, 2), 1)));
});

test('complexes : saisies illisibles, jamais d’exception', () => {
  for (const s of ['', '2+', '(2', 'i^', 'i^1.5', 'x+1', '2++', '1/0', 'i^999', ')(']) assert.equal(lire(s).ok, false, s);
});

test('complexes : forme algébrique simplifiée reconnue sans dépendre de l’ordre', () => {
  for (const s of ['2-3i', '-3i+2', 'i', '-i', '-7', '0', '4i', '-7+2i', '2i-7', '1/2+3i', '3*i+1', '1i', '4-1i']) assert.ok(v(s).simplifiee, s);
  for (const s of ['i^4', 'i*i', '2+3i-1', '0+3i', '5+0i', '4/2', '(2-3i)', '2-3i+0', 'i3']) assert.equal(v(s).simplifiee, false, s);
});

test('complexes : verdicts — juste, faux, à simplifier (pas une erreur), illisible (pas une erreur)', () => {
  const att = valeurDe('1');
  assert.equal(verifierComplexe('1', att, true).kind, 'juste');
  assert.equal(verifierComplexe('4i', att, true).kind, 'faux');
  assert.equal(verifierComplexe('-1', att, true).kind, 'faux');
  assert.equal(verifierComplexe('i^2*i^2', att, true).kind, 'a-simplifier');
  assert.equal(verifierComplexe('i^2*i^2', att, false).kind, 'juste');
  assert.equal(verifierComplexe('???', att, true).kind, 'illisible');
});

test('complexes : écriture lisible', () => {
  assert.equal(ecrire(complexe(2, -3)), '2 − 3i');
  assert.equal(ecrire(complexe(0, -1)), '−i');
  assert.equal(ecrire(complexe(0)), '0');
  assert.equal(ecrire(complexe(-7, 1)), '−7 + i');
  assert.equal(ecrire(complexe(rat(1, 2), 2)), '1/2 + 2i');
});

test('complexes (audit phase C) : « 1/2i » ambiguë redemandée ; i/2, 3i/2, (1/2)i lues et simplifiées ; écriture sans ambiguïté', () => {
  for (const s of ['1/2i', '1/2+1/2i', '3/2i', '1/2(1+i)']) {
    const l = lire(s);
    assert.ok(!l.ok && l.ambigu, `ambiguë : ${s}`);
  }
  assert.ok(egaux(v('i/2').valeur, complexe(0, rat(1, 2))));
  assert.ok(egaux(v('3i/2').valeur, complexe(0, rat(3, 2))));
  assert.ok(egaux(v('(1/2)i').valeur, complexe(0, rat(1, 2))));
  assert.ok(egaux(v('1/(2i)').valeur, complexe(0, rat(-1, 2))), '1/(2i) = −i/2');
  assert.ok(egaux(v('2/(1+i)').valeur, complexe(1, -1)));
  for (const s of ['i/2', '3i/2', '1/2+i/2', '-3i/2+1', '(1/2)i', '1-(3/2)i']) assert.ok(v(s).simplifiee, s);
  for (const s of ['2i/4', '(2/4)i', 'i/1']) assert.equal(v(s).simplifiee, false, s);
  assert.equal(ecrire(complexe(rat(1, 2), rat(1, 2))), '1/2 + i/2');
  assert.equal(ecrire(complexe(0, rat(-3, 2))), '−3i/2');
  // Tout ce que MHÉVORA écrit se relit sans ambiguïté, à la même valeur.
  for (const z of [complexe(rat(1, 2), rat(1, 2)), complexe(0, rat(-3, 2)), complexe(-7, 1), complexe(rat(-5, 3), rat(7, 4))]) {
    const l = lire(ecrire(z));
    assert.ok(l.ok && egaux(l.valeur, z) && l.simplifiee, ecrire(z));
  }
  const r = verifierComplexe('1/2i', complexe(0, rat(1, 2)), true);
  assert.ok(r.kind === 'illisible' && r.ambigu, 'jamais comptée comme fausse');
});

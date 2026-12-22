/**
 * Chapitre « Isométries de l'espace » (phase E) : translation, réflexion, demi-tour, rotation. Les images sont
 * recalculées par des fonctions indépendantes (réflexion par projection, rotation par matrice) ; les composées
 * de réflexions sont calculées point par point ; chaque motif est reconnu.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { correspond } from './diagnostic';
import type { Question } from './types';

type V = [number, number, number];
const dot = (u: V, v: V) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
/** Réflexion de plan n·X + d = 0. */
const reflexion = (n: V, d: number) => (M: V): V => {
  const k = (dot(n, M) + d) / dot(n, n);
  return [M[0] - 2 * k * n[0], M[1] - 2 * k * n[1], M[2] - 2 * k * n[2]];
};
const rotZ = (theta: number) => (M: V): V => [
  M[0] * Math.cos(theta) - M[1] * Math.sin(theta),
  M[0] * Math.sin(theta) + M[1] * Math.cos(theta),
  M[2],
];

const num = (t: string) => {
  const [a, b] = t.split('/').map(Number);
  return b === undefined ? a : a / b;
};
const proche = (a: number, b: number, m = '') => assert.ok(Math.abs(a - b) < 1e-9, `${m} : ${a} ≠ ${b}`);
function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
function attendu(seanceId: string, id: string): number {
  const f = question(seanceId, id).format;
  assert.equal(f.kind, 'nombre', id);
  return num((f as { attendu: string }).attendu);
}
function motifs(seanceId: string, id: string, h: string): number[] {
  const q = question(seanceId, id);
  const ds = (q.diagnostics ?? []).filter((x) => 'valeur' in x.si && x.hypotheses.includes(h));
  assert.ok(ds.length, `${id} : motif ${h} absent`);
  return ds.map((d) => {
    const v = (d.si as { valeur: string }).valeur;
    assert.ok(correspond(q, v, d.si), `${id} : motif non reconnu`);
    assert.notEqual(num(v), attendu(seanceId, id));
    return num(v);
  });
}
const points: V[] = [[0, 0, 0], [1, 2, 3], [-2, 5, 1], [3, -1, -4]];

test('isométries de l’espace — translation : images, antécédents, composée de réflexions parallèles', () => {
  const S = 'seance-maths-isoespace-translation';
  for (const [suf, u, A, Bp] of [['q', [2, -1, 3], [1, 0, -2], [0, 4, 1]], ['v', [-3, 1, 2], [2, 2, 0], [1, 0, 5]]] as [string, V, V, V][]) {
    assert.equal(attendu(S, `${suf}-pb-x`), A[0] + u[0]);
    assert.deepEqual(motifs(S, `${suf}-pb-x`, 'sens'), [A[0] - u[0]]);
    assert.equal(attendu(S, `${suf}-pb-z`), A[2] + u[2]);
    assert.deepEqual(motifs(S, `${suf}-pb-z`, 'sens'), [A[2] - u[2]]);
    assert.equal(attendu(S, `${suf}-pb-antecedent`), Bp[0] - u[0]);
    assert.deepEqual(motifs(S, `${suf}-pb-antecedent`, 'sens'), [Bp[0] + u[0]]);
  }
  // Réflexions de plans z = 0 puis z = 2 ; x = 1 puis x = 4 : translations calculées point par point.
  for (const [id, n, d1, d2, axe] of [['q-pb-plans', [0, 0, 1], 0, -2, 2], ['v-pb-plans', [1, 0, 0], -1, -4, 0]] as [string, V, number, number, number][]) {
    const f = (M: V) => reflexion(n, d2)(reflexion(n, d1)(M));
    const vect = points.map((M) => f(M).map((c, i) => c - M[i]));
    for (const w of vect) assert.deepEqual(w.map((c) => Math.round(c * 1e9) / 1e9), vect[0].map((c) => Math.round(c * 1e9) / 1e9), 'translation');
    proche(attendu(S, id), vect[0][axe], id);
    proche(motifs(S, id, 'double')[0], vect[0][axe] / 2, id);
  }
});

test('isométries de l’espace — réflexion : images, milieu dans le plan, motifs projeté et ‖n‖', () => {
  const S = 'seance-maths-isoespace-reflexion';
  const coord = ['x', 'y', 'z'];
  for (const [suf, n, d, M, milieuIdx] of [['q', [1, 2, 2], -3, [2, 2, 3], 2], ['v', [2, -1, 2], 1, [2, 0, 2], 1]] as [string, V, number, V, number][]) {
    const Mp = reflexion(n, d)(M);
    const H: V = [(M[0] + Mp[0]) / 2, (M[1] + Mp[1]) / 2, (M[2] + Mp[2]) / 2];
    proche(dot(n, H) + d, 0, 'milieu dans le plan');
    const k = (dot(n, M) + d) / dot(n, n);
    const kFaux = (dot(n, M) + d) / Math.sqrt(dot(n, n));
    coord.forEach((c, i) => {
      const id = `${suf}-pb-${c}`;
      proche(attendu(S, id), Mp[i], id);
      proche(motifs(S, id, 'deux')[0], H[i], id);
      proche(motifs(S, id, 'norme')[0], M[i] - 2 * kFaux * n[i], id);
      assert.notEqual(k, kFaux);
    });
    proche(attendu(S, `${suf}-pb-milieu`), H[milieuIdx]);
    // Involution.
    assert.deepEqual(reflexion(n, d)(Mp).map((c) => Math.round(c * 1e9) / 1e9), M);
  }
  assert.deepEqual(reflexion([1, -2, 2], -9)([0, 0, 0]), [2, -4, 4]);
  assert.deepEqual(reflexion([2, 1, 2], -9)([0, 0, 0]), [4, 2, 4]);
});

test('isométries de l’espace — demi-tour : images, axe fixe, composées de réflexions perpendiculaires', () => {
  const S = 'seance-maths-isoespace-demi-tour';
  // Axe parallèle à (Oz) par (1 ; 2 ; 0) = réflexion x = 1 puis réflexion y = 2.
  const dz = (M: V) => reflexion([0, 1, 0], -2)(reflexion([1, 0, 0], -1)(M));
  const dx = (M: V) => reflexion([0, 0, 1], 1)(reflexion([0, 1, 0], -1)(M));
  for (const P of points) {
    assert.deepEqual(dz(P), [2 - P[0], 4 - P[1], P[2]]);
    assert.deepEqual(dx(P), [P[0], 2 - P[1], -2 - P[2]]);
  }
  assert.deepEqual(dz([1, 2, 7]), [1, 2, 7], 'point de l’axe invariant');
  const Md = dz([3, -1, 5]);
  assert.equal(attendu(S, 'q-pb-axe'), Md[2]);
  assert.equal(attendu(S, 'q-pb-u'), Md[0]);
  assert.equal(attendu(S, 'q-pb-w'), Md[1]);
  assert.deepEqual(motifs(S, 'q-pb-axe', 'centrale'), [2 * 0 - 5]);
  assert.deepEqual(motifs(S, 'q-pb-u', 'axe'), [3]);
  assert.deepEqual(motifs(S, 'q-pb-w', 'axe'), [-1]);
  const Me = dx([4, 3, 2]);
  assert.equal(attendu(S, 'v-pb-axe'), Me[0]);
  assert.equal(attendu(S, 'v-pb-u'), Me[1]);
  assert.equal(attendu(S, 'v-pb-w'), Me[2]);
  assert.deepEqual(motifs(S, 'v-pb-axe', 'centrale'), [2 * 0 - 4]);
  assert.deepEqual(motifs(S, 'v-pb-u', 'axe'), [3]);
  assert.deepEqual(motifs(S, 'v-pb-w', 'axe'), [2]);
  // Demi-tour = rotation d'angle π.
  for (const P of points) rotZ(Math.PI)(P).forEach((c, i) => proche(c, [-P[0], -P[1], P[2]][i]));
});

test('isométries de l’espace — rotation : images, angle double des réflexions, sens', () => {
  const S = 'seance-maths-isoespace-rotation';
  for (const [suf, theta, M] of [['q', Math.PI / 2, [2, 3, 1]], ['v', -Math.PI / 2, [1, -4, 2]]] as [string, number, V][]) {
    const Mp = rotZ(theta)(M);
    const Mf = rotZ(-theta)(M);
    proche(attendu(S, `${suf}-pb-x`), Mp[0]);
    proche(attendu(S, `${suf}-pb-y`), Mp[1]);
    proche(motifs(S, `${suf}-pb-x`, 'signe')[0], Mf[0]);
    proche(motifs(S, `${suf}-pb-y`, 'signe')[0], Mf[1]);
  }
  // Réflexions de plans contenant (Oz) : plan (xOz) puis plan d'angle α : rotation d'angle 2α.
  for (const [id, deg] of [['q-pb-reflexions', 45], ['v-pb-reflexions', 60]] as [string, number][]) {
    const a = (deg * Math.PI) / 180;
    const f = (P: V) => reflexion([-Math.sin(a), Math.cos(a), 0], 0)(reflexion([0, 1, 0], 0)(P));
    for (const P of points) f(P).forEach((c, i) => proche(c, rotZ(2 * a)(P)[i], `${id} rotation 2α`));
    assert.equal(attendu(S, id), 2 * deg);
    assert.deepEqual(motifs(S, id, 'angle'), [deg]);
  }
  // Angles des rotations qui envoient (1 ; 0 ; 0) sur (0 ; ±1 ; 0).
  rotZ(Math.PI / 2)([1, 0, 0]).forEach((c, i) => proche(c, [0, 1, 0][i]));
  rotZ((3 * Math.PI) / 2)([1, 0, 0]).forEach((c, i) => proche(c, [0, -1, 0][i]));
  assert.equal(attendu(S, 'q-pb-angle'), 90);
  assert.equal(attendu(S, 'v-pb-angle'), 270);
});

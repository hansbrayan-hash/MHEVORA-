/**
 * Chapitre « Géométrie de l'espace » (phase E) : orientation, produit vectoriel, produit mixte, distances,
 * aires et volumes. Les produits vectoriels et mixtes cités sont recalculés ; les distances sont vérifiées par
 * projection orthogonale explicite ; aires, volumes et hauteurs sont recalculés ; chaque motif est reconnu.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { correspond } from './diagnostic';
import type { Question } from './types';

type V = [number, number, number];
const cross = (u: V, v: V): V => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const dot = (u: V, v: V) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const neg = (u: V): V => [-u[0], -u[1], -u[2]];
const mixte = (u: V, v: V, w: V) => dot(cross(u, v), w);
const norme = (u: V) => Math.sqrt(dot(u, u));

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

test('espace — orientation : produit mixte et effet des échanges, opposés et permutations', () => {
  const S = 'seance-maths-espace-orientation';
  for (const [suf, u, v, w] of [['q', [1, 0, 0], [0, 2, 0], [1, 1, 3]], ['v', [1, 2, 0], [0, 1, 1], [1, 0, 1]]] as [string, V, V, V][]) {
    const m = mixte(u, v, w);
    assert.equal(attendu(S, `${suf}-pb-mixte`), m);
    assert.ok(m > 0, 'base directe');
    const ech = suf === 'q' ? mixte(v, u, w) : mixte(u, w, v);
    assert.equal(attendu(S, `${suf}-pb-echange`), ech);
    assert.deepEqual(motifs(S, `${suf}-pb-echange`, 'echange'), [-ech]);
    const opp = suf === 'q' ? mixte(neg(u), v, w) : mixte(u, v, neg(w));
    assert.equal(attendu(S, `${suf}-pb-oppose`), opp);
    assert.deepEqual(motifs(S, `${suf}-pb-oppose`, 'oppose'), [-opp]);
    const circ = suf === 'q' ? mixte(w, u, v) : mixte(v, w, u);
    assert.equal(attendu(S, `${suf}-pb-circulaire`), circ);
    assert.deepEqual(motifs(S, `${suf}-pb-circulaire`, 'echange'), [-circ]);
  }
  const [i, j, k]: V[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  assert.equal(mixte(j, i, k), -1);
  assert.equal(mixte(j, k, i), 1);
  assert.equal(mixte(i, k, j), -1);
  assert.equal(mixte(k, i, j), 1);
});

test('espace — produit vectoriel : coordonnées, orthogonalité, antisymétrie, identité de Lagrange', () => {
  const S = 'seance-maths-espace-produit-vectoriel';
  for (const [suf, u, v] of [['q', [1, 2, 3], [0, 1, -1]], ['v', [2, 0, 1], [1, 3, -1]]] as [string, V, V][]) {
    const w = cross(u, v);
    assert.equal(dot(w, u), 0);
    assert.equal(dot(w, v), 0);
    proche(dot(w, w), dot(u, u) * dot(v, v) - dot(u, v) ** 2, 'Lagrange');
    assert.equal(attendu(S, `${suf}-pb-x`), w[0]);
    assert.equal(attendu(S, `${suf}-pb-y`), w[1]);
    // Motif « milieu » : xz′ − zx′.
    assert.deepEqual(motifs(S, `${suf}-pb-y`, 'milieu'), [u[0] * v[2] - u[2] * v[0]]);
    assert.equal(attendu(S, `${suf}-pb-vu`), cross(v, u)[1]);
    assert.deepEqual(motifs(S, `${suf}-pb-vu`, 'antisym'), [w[1]]);
    assert.equal(attendu(S, `${suf}-pb-norme`), dot(w, w));
  }
  assert.deepEqual(cross([1, -2, 3], [-2, 4, -6]), [0, 0, 0]);
  assert.equal(cross([1, 0, 2], [3, 1, 0])[1], 6);
});

test('espace — produit mixte : expressions en m, coplanarité, combinaisons linéaires', () => {
  const S = 'seance-maths-espace-produit-mixte';
  for (const [suf, u, v, w, mCop, mBase, a, b] of [
    ['q', [1, 0, 1], [0, 1, 1], (m: number) => [1, 1, m], 2, 3, 1, 1],
    ['v', [1, 2, 0], [0, 1, 1], (m: number) => [2, m, 1], 5, 6, 2, 1],
  ] as [string, V, V, (m: number) => V, number, number, number, number][]) {
    const ctx = getSeance(S)!.contextes!.find((c) => c.id === (suf === 'q' ? 'c-m' : 'c-n'))!;
    const pv = cross(u, v);
    assert.ok(ctx.texte.includes(`(${pv.map((x) => String(x).replace('-', '−')).join(' ; ')})`), `${ctx.id} : produit vectoriel cité`);
    assert.equal(attendu(S, `${suf}-pb-calcul`), mixte(u, v, w(0)));
    assert.equal(attendu(S, `${suf}-pb-m`), mCop);
    assert.equal(mixte(u, v, w(mCop)), 0);
    const signe = mixte(u, v, w(mBase));
    const choix = (question(S, `${suf}-pb-base`).format as { choix: string[]; bonne: number });
    assert.equal(choix.choix[choix.bonne], signe > 0 ? 'une base directe' : 'une base indirecte');
    // →w = a→u + b→v pour la valeur de coplanarité.
    const comb: V = [a * u[0] + b * v[0], a * u[1] + b * v[1], a * u[2] + b * v[2]];
    assert.deepEqual(comb, w(mCop));
    assert.equal(attendu(S, `${suf}-pb-combinaison`), a + b);
  }
  assert.equal(mixte([1, 0, 0], [0, 1, 0], [1, 1, 0]), 0);
  assert.equal(mixte([2, 0, 0], [0, 3, 0], [0, 0, 1]), 6);
});

test('espace — distances : formule du cours comparée à la projection orthogonale explicite', () => {
  const S = 'seance-maths-espace-distances';
  // Projection de M sur le plan n·X + d = 0 : H = M − ((n·M + d)/‖n‖²) n.
  const distPlan = (n: V, d: number, M: V) => {
    const t = (dot(n, M) + d) / dot(n, n);
    const H: V = [M[0] - t * n[0], M[1] - t * n[1], M[2] - t * n[2]];
    proche(dot(n, H) + d, 0, 'H dans le plan');
    return norme(sub(M, H));
  };
  for (const [plan, n, d, pts] of [
    ['p', [2, -1, 2], -3, [['q-pb-da', [1, 2, 4]], ['q-pb-db', [2, 1, -1]]]],
    ['q', [1, 2, -2], 1, [['v-pb-da', [3, 1, 0]], ['v-pb-db', [0, 0, 2]]]],
  ] as [string, V, number, [string, V][]][]) {
    for (const [id, M] of pts) {
      proche(attendu(S, id), distPlan(n, d, M), `${plan} ${id}`);
      proche(motifs(S, id, 'norme')[0], Math.abs(dot(n, M) + d), id);
      proche(motifs(S, id, 'oubli-d')[0], Math.abs(dot(n, M)) / norme(n), id);
    }
  }
  // Sphères : cercle (1/3 < 2) puis aucun point (5/3 > 1).
  proche(distPlan([2, -1, 2], -3, [1, 0, 1]), 1 / 3);
  proche(distPlan([1, 2, -2], 1, [0, 1, -1]), 5 / 3);
  // Droites : d² = ‖AM ∧ u‖² / ‖u‖², comparé à la projection sur la droite.
  for (const [id, A, u, M] of [['q-pb-droite', [0, 0, 0], [1, 1, 0], [1, 0, 0]], ['v-pb-droite', [1, 0, 0], [0, 1, 1], [1, 2, 0]]] as [string, V, V, V][]) {
    const AM = sub(M, A);
    const t = dot(AM, u) / dot(u, u);
    const H: V = [A[0] + t * u[0], A[1] + t * u[1], A[2] + t * u[2]];
    const d2 = dot(sub(M, H), sub(M, H));
    proche(attendu(S, id), d2, id);
    proche(d2, dot(cross(AM, u), cross(AM, u)) / dot(u, u), `${id} formule`);
    proche(motifs(S, id, 'norme')[0], dot(cross(AM, u), cross(AM, u)), id);
  }
  proche(distPlan([2, 2, 1], -2, [1, 1, 1]), 1, 't-norme');
  proche(distPlan([1, 2, 2], -6, [0, 0, 0]), 2, 't-oubli-d');
  proche(distPlan([2, -1, 2], -1, [1, 1, 0]), 0, 'v-nul');
});

test('espace — aires et volumes : produits recalculés à partir des points, hauteur = distance au plan', () => {
  const S = 'seance-maths-espace-aires-volumes';
  for (const [suf, A, B, C, D] of [
    ['q', [1, 1, 0], [-1, 0, 0], [1, 0, 1], [1, 2, 2]],
    ['v', [0, 0, 1], [1, 2, 1], [-3, 0, 4], [2, 0, 2]],
  ] as [string, V, V, V, V][]) {
    const AB = sub(B, A), AC = sub(C, A), AD = sub(D, A);
    const n = cross(AB, AC);
    const m = mixte(AB, AC, AD);
    const ctx = getSeance(S)!.contextes!.find((c) => c.id === (suf === 'q' ? 'c-t' : 'c-u'))!;
    assert.ok(ctx.texte.includes(`(${n.map((x) => String(x).replace('-', '−')).join(' ; ')})`), 'produit vectoriel cité');
    assert.ok(ctx.texte.includes(`= ${m}.`), 'produit mixte cité');
    const aire = norme(n) / 2;
    const V6 = Math.abs(m) / 6;
    proche(attendu(S, `${suf}-pb-aire`), aire);
    proche(motifs(S, `${suf}-pb-aire`, 'demi')[0], 2 * aire);
    proche(attendu(S, `${suf}-pb-parallelogramme`), norme(n));
    proche(attendu(S, `${suf}-pb-volume`), V6);
    assert.deepEqual(motifs(S, `${suf}-pb-volume`, 'sixieme').sort((x, y) => x - y), [2 * V6, 6 * V6].sort((x, y) => x - y));
    const h = (3 * V6) / aire;
    proche(attendu(S, `${suf}-pb-hauteur`), h);
    proche(h, Math.abs(dot(n, AD)) / norme(n), 'hauteur = distance de D au plan (ABC)');
    proche(motifs(S, `${suf}-pb-hauteur`, 'demi')[0], (3 * V6) / (2 * aire));
    proche(motifs(S, `${suf}-pb-hauteur`, 'sixieme')[0], (3 * 2 * V6) / aire);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { evaluer, lireExpression } from '@/math/expression';
import type { Question } from './types';

/**
 * Séances de nombres complexes de la phase E : chaque réponse attendue est RECALCULÉE ici avec une petite
 * arithmétique complexe indépendante, et chaque motif de diagnostic doit correspondre à l'erreur décrite.
 * Le contenu reste à relire par un enseignant : ces tests vérifient les calculs, pas la pédagogie.
 */

function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
function attendu(seanceId: string, id: string): string {
  const f = question(seanceId, id).format;
  if (f.kind === 'nombre' || f.kind === 'expression' || f.kind === 'complexe') return f.attendu;
  if (f.kind === 'choix') return f.choix[f.bonne];
  throw new Error(`${id} : format ${f.kind}`);
}
function motifValeur(seanceId: string, id: string): string {
  const d = question(seanceId, id).diagnostics?.find((x) => 'valeur' in x.si);
  assert.ok(d, `${id} : pas de motif de valeur`);
  return (d!.si as { valeur: string }).valeur;
}

type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const div = (a: C, b: C): C => { const d = b[0] ** 2 + b[1] ** 2; const n = mul(a, conj(b)); return [n[0] / d, n[1] / d]; };
const sc = (k: number, a: C): C => [k * a[0], k * a[1]];
/** Lit « a+bi », « -4-2i », « 2-i », « 13 », « i ». */
function lire(s: string): C {
  const t = s.replace(/\s/g, '');
  const m = /^([+-]?\d*\.?\d*)(?:([+-])(\d*\.?\d*)i)?$/.exec(t);
  if (m && !t.endsWith('i')) return [Number(m[1]), 0];
  const pur = /^([+-]?)(\d*\.?\d*)i$/.exec(t);
  if (pur) return [0, Number(pur[1] + (pur[2] || '1'))];
  const r = /^([+-]?\d+\.?\d*)([+-])(\d*\.?\d*)i$/.exec(t);
  assert.ok(r, `lecture impossible : ${s}`);
  return [Number(r![1]), Number(r![2] + (r![3] || '1'))];
}
const proche = (a: C, b: C, msg: string) => assert.ok(Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9, `${msg} : ${a} ≠ ${b}`);

test('complexes — lecteur de test : quelques écritures', () => {
  proche(lire('2-i'), [2, -1], '2-i');
  proche(lire('-4-2i'), [-4, -2], '-4-2i');
  proche(lire('13'), [13, 0], '13');
  proche(lire('i'), [0, 1], 'i');
  proche(lire('-3i'), [0, -3], '-3i');
});

test('complexes — conjugué : produits, quotients, équations ; motifs = a² − b² et conjugué « opposé »', () => {
  const S = 'seance-maths-cplx-conjugue';
  for (const [id, z] of [['q-produit', [2, 3]], ['v-produit', [1, -4]], ['t-produit', [5, -2]]] as [string, C][]) {
    proche(lire(attendu(S, id)), mul(z, conj(z)), id);
    assert.equal(Number(motifValeur(S, id)), z[0] ** 2 - z[1] ** 2, `${id} : motif`);
  }
  proche(lire(attendu(S, 'q-quotient')), div([3, 1], [1, 1]), 'q-quotient');
  proche(lire(attendu(S, 'v-quotient')), div([5, 5], [2, -1]), 'v-quotient');
  proche(div([1, 2], [2, -1]), [0, 1], 'Z');
  proche(div([3, 1], [1, -3]), [0, 1], 'W');
  // 2z + z̄ = 3 + i et z + 3z̄ = 8 − 4i : vérification de la solution, et du motif obtenu avec « z̄ = −z ».
  const z1 = lire(attendu(S, 'q-pb-equation'));
  proche(add(sc(2, z1), conj(z1)), [3, 1], 'q-pb-equation');
  const f1 = lire(motifValeur(S, 'q-pb-equation'));
  proche(add(sc(2, f1), sc(-1, f1)), [3, 1], 'motif q-pb-equation (z̄ pris égal à −z)');
  const z2 = lire(attendu(S, 'v-pb-equation'));
  proche(add(z2, sc(3, conj(z2))), [8, -4], 'v-pb-equation');
  const f2 = lire(motifValeur(S, 'v-pb-equation'));
  proche(add(f2, sc(-3, f2)), [8, -4], 'motif v-pb-equation (z̄ pris égal à −z)');
});

const mod = (a: C) => Math.hypot(a[0], a[1]);

test('complexes — module : modules, sommes, triangles ; motifs = a² + b² et somme des modules', () => {
  const S = 'seance-maths-cplx-module';
  for (const [id, z] of [['q-calcul', [3, -4]], ['v-calcul', [-5, 12]], ['t-racine', [6, -8]]] as [string, C][]) {
    assert.equal(Number(attendu(S, id)), mod(z), id);
    assert.equal(Number(motifValeur(S, id)), z[0] ** 2 + z[1] ** 2, `${id} : motif`);
  }
  for (const [id, z, w] of [['q-somme', [3, 4], [-3, 4]], ['v-somme', [6, 8], [6, -8]], ['t-somme', [5, 12], [-5, 12]]] as [string, C, C][]) {
    assert.equal(Number(attendu(S, id)), mod(add(z, w)), id);
    assert.equal(Number(motifValeur(S, id)), mod(z) + mod(w), `${id} : motif`);
  }
  for (const [ctx, A, B, Cc, id] of [['abc', [1, 1], [4, 5], [5, -2], 'q-pb-longueur'], ['def', [2, 0], [5, 4], [-2, 3], 'v-pb-longueur']] as [string, C, C, C, string][]) {
    const d = (P: C, Q: C) => mod(add(Q, sc(-1, P)));
    assert.equal(d(A, B), 5, `${ctx} AB`);
    assert.equal(d(A, Cc), 5, `${ctx} AC`);
    assert.ok(Math.abs(d(B, Cc) - Math.sqrt(50)) < 1e-9, `${ctx} BC`);
    assert.equal(Number(attendu(S, id)), d(A, Cc), id);
    assert.equal(Number(motifValeur(S, id)), d(A, Cc) ** 2, `${id} : motif`);
  }
});

const angle = (s: string) => { const l = lireExpression(s); assert.ok(l.ok, s); return evaluer((l as { arbre: Parameters<typeof evaluer>[0] }).arbre, 0); };
const arg = (z: C) => Math.atan2(z[1], z[0]);

test('complexes — argument : atan2 recalculé ; motifs = arctan(b/a) et produit des arguments', () => {
  const S = 'seance-maths-cplx-argument';
  const r3 = Math.sqrt(3);
  for (const [id, z] of [['q-calcul', [-1, 1]], ['q-pb-argument', [-r3, 1]], ['v-calcul', [-1, -r3]], ['v-pb-argument', [-1, -1]], ['t-quadrant', [-4, 0]]] as [string, C][]) {
    assert.ok(Math.abs(angle(attendu(S, id)) - arg(z)) < 1e-9, id);
    assert.ok(Math.abs(angle(motifValeur(S, id)) - Math.atan(z[1] / z[0])) < 1e-9, `${id} : motif`);
  }
  for (const [id, a, b] of [['q-produit', Math.PI / 3, Math.PI / 4], ['v-produit', Math.PI / 6, (2 * Math.PI) / 3], ['t-produit', Math.PI / 2, Math.PI / 3]] as const) {
    assert.ok(Math.abs(angle(attendu(S, id)) - (a + b)) < 1e-9 && a + b <= Math.PI, id);
    assert.ok(Math.abs(angle(motifValeur(S, id)) - a * b) < 1e-9, `${id} : motif`);
  }
});

const expo = (r: number, t: number): C => [r * Math.cos(t), r * Math.sin(t)];
const puiss = (z: C, n: number): C => Array.from({ length: n }).reduce<C>((p) => mul(p, z), [1, 0]);

test('complexes — formes : conversions, produits, puissances ; motifs = module non élevé à la puissance', () => {
  const S = 'seance-maths-cplx-formes';
  const P = Math.PI;
  const r3 = Math.sqrt(3);
  proche(lire(attendu(S, 'q-convertir')), expo(Math.SQRT2, -P / 4), 'q-convertir');
  proche(lire(attendu(S, 'v-convertir')), expo(Math.SQRT2, (3 * P) / 4), 'v-convertir');
  for (const [id, r, t, n] of [['q-puissance', 2, P / 3, 6], ['v-puissance', 3, P / 2, 4], ['t-puissance', 2, P / 4, 4], ['q-pb-puissance', 2, (2 * P) / 3, 3], ['v-pb-puissance', 2, (-5 * P) / 6, 6]] as const) {
    proche(lire(attendu(S, id)), expo(r ** n, n * t), id);
    proche(lire(motifValeur(S, id)), expo(r, n * t), `${id} : motif`);
  }
  proche(puiss([-1, r3], 3), [8, 0], 'z³ direct');
  proche(puiss([-r3, -1], 6), [-64, 0], 'w⁶ direct');
  proche(expo(2, (2 * P) / 3), [-1, r3], 'forme de z');
  proche(expo(-2, -P / 3), [-1, r3], 'distracteur négatif de z (même valeur)');
  proche(expo(2, (-5 * P) / 6), [-r3, -1], 'forme de w');
  proche(expo(-2, P / 6), [-r3, -1], 'distracteur négatif de w (même valeur)');
  proche(expo(-2, P / 3), expo(2, (-2 * P) / 3), '−2e^(iπ/3)');
  proche(expo(-3, P / 4), expo(3, (-3 * P) / 4), '−3e^(iπ/4)');
  proche(mul(expo(3, P / 4), expo(2, P / 12)), expo(6, P / 3), 'produit');
  proche(div(expo(2, P / 3), expo(4, P / 6)), expo(0.5, P / 6), 'quotient');
});

const f = (s: string) => { const l = lireExpression(s); assert.ok(l.ok, s); return (x: number) => evaluer((l as { arbre: Parameters<typeof evaluer>[0] }).arbre, x); };
const memeFonction = (g: (x: number) => number, h: (x: number) => number, msg: string) => {
  for (const x of [-2.1, -0.7, 0, 0.4, 1.3, 2.9]) assert.ok(Math.abs(g(x) - h(x)) < 1e-9, `${msg} en ${x}`);
};

test('complexes — Moivre/Euler : chaque linéarisation égale la puissance ; motifs = sans i, binôme incomplet', () => {
  const S = 'seance-maths-cplx-moivre-euler';
  const cas: [string, (x: number) => number, (x: number) => number | undefined][] = [
    ['q-cos2', (x) => Math.cos(x) ** 2, () => undefined],
    ['q-sin2', (x) => Math.sin(x) ** 2, (x) => -(Math.sin(x) ** 2)],
    ['q-cos3', (x) => Math.cos(x) ** 3, (x) => Math.cos(3 * x) / 4],
    ['v-cos2', (x) => Math.cos(2 * x) ** 2, () => undefined],
    ['v-sin2', (x) => Math.sin(2 * x) ** 2, (x) => -(Math.sin(2 * x) ** 2)],
    ['v-cos3', (x) => Math.sin(x) ** 3, (x) => -Math.sin(3 * x) / 4],
    ['t-euler', (x) => Math.sin(3 * x) ** 2, (x) => -(Math.sin(3 * x) ** 2)],
    ['t-binome', (x) => Math.cos(2 * x) ** 3, (x) => Math.cos(6 * x) / 4],
  ];
  for (const [id, juste, erreur] of cas) {
    memeFonction(f(attendu(S, id)), juste, id);
    if (erreur(0) !== undefined) memeFonction(f(motifValeur(S, id)), (x) => erreur(x)!, `${id} : motif`);
  }
});

/** Les n racines n-ièmes de r·e^(iθ), arguments ramenés dans ]−π ; π]. */
const racines = (r: number, t: number, n: number) =>
  Array.from({ length: n }, (_, k) => { let a = t / n + (2 * k * Math.PI) / n; while (a > Math.PI) a -= 2 * Math.PI; return { z: expo(r ** (1 / n), a), a }; });

test('complexes — racines n-ièmes : modules, arguments, solutions vérifiées ; motifs = |a| non extrait', () => {
  const S = 'seance-maths-cplx-racines';
  const P = Math.PI;
  for (const [id, r, n] of [['q-module', 8, 3], ['v-module', 81, 4], ['t-module', 32, 5]] as const) {
    assert.ok(Math.abs(Number(attendu(S, id)) - r ** (1 / n)) < 1e-9, id);
    assert.equal(Number(motifValeur(S, id)), r, `${id} : motif`);
  }
  for (const [id, r, t, n] of [['q-argument', 8, P / 2, 3], ['v-argument', 16, P / 2, 4]] as const) {
    const pos = racines(r, t, n).map((x) => x.a).filter((a) => a > 0).sort((a, b) => a - b);
    assert.ok(Math.abs(angle(attendu(S, id)) - pos[0]) < 1e-9, id);
  }
  // z⁴ = −4 : quatre solutions, celle du premier quadrant vaut 1 + i.
  const q4 = racines(4, P, 4);
  assert.equal(q4.length, Number(attendu(S, 'q-pb-nombre')));
  for (const { z } of q4) proche(puiss(z, 4), [-4, 0], 'racine de −4');
  proche(lire(attendu(S, 'q-pb-racine')), q4.find(({ z }) => z[0] > 0 && z[1] > 0)!.z, 'q-pb-racine');
  // z³ = −8 : trois solutions, la réelle vaut −2.
  const q3 = racines(8, P, 3);
  assert.equal(q3.length, Number(attendu(S, 'v-pb-nombre')));
  proche(lire(attendu(S, 'v-pb-racine')), q3.find(({ z }) => Math.abs(z[1]) < 1e-9)!.z, 'v-pb-racine');
  assert.equal(Number(motifValeur(S, 'v-pb-racine')), -8);
  // Racines de l'unité : sommes nulles ; −1 n'est pas racine cubique de 1.
  for (const n of [3, 4, 5, 6]) proche(racines(1, 0, n).reduce<C>((s, { z }) => add(s, z), [0, 0]), [0, 0], `somme n = ${n}`);
  proche(puiss([0, -2], 3), [0, 8], '(−2i)³ = 8i');
});

test('complexes — équations : solutions remplacées ; motifs = sans i, mauvais signes', () => {
  const S = 'seance-maths-cplx-equations';
  const P = (b: number, c: number) => (z: C) => add(add(mul(z, z), sc(b, z)), [c, 0]);
  for (const [id, b, c, delta] of [['q-resoudre', -2, 5, 'q-delta'], ['v-resoudre', 4, 13, 'v-delta'], ['q-pb-solution', -6, 13, 'q-pb-delta'], ['v-pb-solution', 2, 17, 'v-pb-delta'], ['t-delta', 6, 25, '']] as const) {
    const D = b * b - 4 * c;
    if (delta) assert.equal(Number(attendu(S, delta)), D, delta);
    const z = lire(attendu(S, id));
    proche(P(b, c)(z), [0, 0], id);
    assert.ok(z[1] > 0, `${id} : partie imaginaire positive`);
    assert.equal(Number(motifValeur(S, id)), (-b + Math.sqrt(-D)) / 2, `${id} : motif sans i`);
  }
  for (const [id, Z] of [['q-racine', [3, -4]], ['v-racine', [-5, 12]], ['t-signes', [8, -6]]] as [string, C][]) {
    const d = lire(attendu(S, id));
    proche(mul(d, d), Z, id);
    assert.ok(d[0] > 0, `${id} : partie réelle positive`);
    const m = lire(motifValeur(S, id));
    proche(mul(m, m), conj(Z), `${id} : motif (racine du conjugué)`);
  }
});

test('complexes — transformations : images, points fixes, figures cohérentes ; motif = b/(a − 1)', () => {
  const S = 'seance-maths-cplx-transformations';
  const t = (a: C, b: C) => (z: C) => add(mul(a, z), b);
  proche(lire(attendu(S, 'q-image')), mul([0, 1], [2, 1]), 'q-image');
  proche(lire(attendu(S, 'v-image')), sc(-2, [1, -3]), 'v-image');
  for (const [id, a, b] of [['q-point-fixe', [0, 1], [1, 1]], ['v-point-fixe', [2, 0], [-3, 1]], ['t-centre', [0, -1], [2, 0]]] as [string, C, C][]) {
    const w = lire(attendu(S, id));
    proche(t(a, b)(w), w, `${id} : point fixe`);
    proche(lire(motifValeur(S, id)), div(b, add(a, [-1, 0])), `${id} : motif`);
  }
  // f : z′ = iz + 2 ; g : z′ = −z + 4 + 2i. Les figures montrent A, A′ = f(A) et le centre.
  const f = t([0, 1], [2, 0]);
  proche(f([1, 1]), [1, 1], 'centre de f');
  proche(f([3, 1]), [1, 3], 'figure f : A′');
  proche(lire(attendu(S, 'q-pb-image')), f([1, -1]), 'q-pb-image');
  const g = t([-1, 0], [4, 2]);
  proche(g([2, 1]), [2, 1], 'centre de g');
  proche(g([1, 0]), [3, 2], 'figure g : A′');
  proche(lire(attendu(S, 'v-pb-image')), g([5, -1]), 'v-pb-image');
  // Figure de l'explication : M(2 ; 1) tourné d'un quart de tour autour de O.
  proche(mul([0, 1], [2, 1]), [-1, 2], 'figure rotation');
  // z′ = 3z − 2 : centre 1 ; z′ = −3z + 1 : centre 1/4.
  proche(div([-2, 0], [-2, 0]), [1, 0], 'centre de 3z − 2');
  proche(t([-3, 0], [1, 0])([0.25, 0]), [0.25, 0], 'centre de −3z + 1');
});

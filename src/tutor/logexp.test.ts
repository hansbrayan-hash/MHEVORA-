/**
 * Chapitre « Logarithmes et exponentielles » (phase E) : chaque réponse attendue et chaque motif d’erreur des séances
 * est recalculé ici, indépendamment du texte (évaluation des expressions, dérivation numérique, résolution directe).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { ERREURS_SEANCES_E } from '@/content/parcours/erreursSeancesE';
import { evaluer, lireExpression } from '@/math/expression';
import type { Question } from './types';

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
function motifsValeur(seanceId: string, id: string): string[] {
  return (question(seanceId, id).diagnostics ?? []).filter((d) => 'valeur' in d.si).map((d) => (d.si as { valeur: string }).valeur);
}
/** Fonction numérique d'une expression saisie. */
function fn(e: string): (x: number) => number {
  const l = lireExpression(e);
  if (!l.ok) throw new Error(`expression illisible : ${e}`);
  return (x) => evaluer(l.arbre, x);
}
/** Dérivée numérique d'ordre n (différences centrées emboîtées). */
function derivee(f: (x: number) => number, n: number, h = 1e-3): (x: number) => number {
  let g = f;
  for (let k = 0; k < n; k++) { const p = g; g = (x) => (p(x + h) - p(x - h)) / (2 * h); }
  return g;
}
/** Deux fonctions égales (à une tolérance relative près) sur une grille de points. */
function egales(f: (x: number) => number, g: (x: number) => number, xs = [-1.3, -0.4, 0.2, 0.9, 1.7], tol = 1e-3): boolean {
  return xs.every((x) => Math.abs(f(x) - g(x)) <= tol * Math.max(1, Math.abs(g(x))));
}
/** Racines réelles de ax² + bx + c. */
function racines(a: number, b: number, c: number): number[] {
  const d = b * b - 4 * a * c;
  return d < 0 ? [] : d === 0 ? [-b / (2 * a)] : [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)];
}

test('log-exp — logarithme népérien : simplifications, dérivées, validité, motifs', () => {
  const S = 'seance-maths-logexp-ln';
  const val = (e: string) => fn(e)(0);
  assert.ok(Math.abs(val(attendu(S, 'q-simplifier')) - (Math.log(12) - Math.log(3) + Math.log(2))) < 1e-12);
  assert.ok(Math.abs(val(attendu(S, 'v-simplifier')) - (2 * Math.log(3) - Math.log(6) + Math.log(4))) < 1e-12);
  assert.ok(Math.abs(val(motifsValeur(S, 'q-simplifier')[0]) - Math.log(12 - 3 + 2)) < 1e-12);
  assert.ok(Math.abs(val(motifsValeur(S, 'v-simplifier')[0]) - Math.log(9 - 6 + 4)) < 1e-12);
  assert.ok(egales(fn(attendu(S, 'q-derivee')), derivee((x) => Math.log(x * x + 1), 1, 1e-5), undefined, 1e-6));
  assert.ok(egales(fn(attendu(S, 'v-derivee')), derivee((x) => Math.log(3 * x - 2), 1, 1e-5), [0.9, 1.3, 2, 5], 1e-6));
  // Équations : racines du polynôme, puis filtre par l'ensemble de validité ; motif = sans filtre.
  for (const [id, r, valide] of [
    ['q-pb-nombre', racines(1, -2, -3), (x: number) => x > 2],
    ['v-pb-nombre', racines(1, 3, -4), (x: number) => x > 0],
  ] as const) {
    assert.equal(Number(attendu(S, id)), r.filter(valide).length, id);
    assert.deepEqual(motifsValeur(S, id).map(Number), [r.length]);
    for (const x of r.filter(valide)) assert.ok(Math.abs(Math.log(x) + Math.log(id === 'q-pb-nombre' ? x - 2 : x + 3) - Math.log(id === 'q-pb-nombre' ? 3 : 4)) < 1e-12);
  }
  assert.deepEqual(racines(1, -1, -2).filter((x) => x > 1), [2]); // t-validite
  // Inéquations : vérification par balayage.
  const ensemble = (g: (x: number) => boolean) => Array.from({ length: 8001 }, (_, k) => -4 + k / 1000).filter((x) => g(x));
  const s1 = ensemble((x) => 2 * x - 1 > 0 && Math.log(2 * x - 1) < 0);
  assert.ok(Math.abs(s1[0] - 0.501) < 1e-9 && Math.abs(s1[s1.length - 1] - 0.999) < 1e-9 && attendu(S, 'q-inequation') === ']1/2 ; 1[');
  const s2 = ensemble((x) => x > 1 && Math.log(x - 1) <= 0);
  assert.ok(Math.abs(s2[0] - 1.001) < 1e-9 && Math.abs(s2[s2.length - 1] - 2) < 1e-9 && attendu(S, 'v-inequation') === ']1 ; 2]');
  assert.ok(Math.abs(Math.log(2 * Math.E) - (Math.log(2) + 1)) < 1e-12); // t-somme
});

test('log-exp — exponentielle : simplifications, dérivées, changements de variable, motifs', () => {
  const S = 'seance-maths-logexp-exp';
  assert.ok(egales(fn(attendu(S, 'q-simplifier')), (x) => (Math.exp(3 * x) * Math.exp(x)) / Math.exp(2 * x), undefined, 1e-9));
  assert.ok(egales(fn(attendu(S, 'v-simplifier')), (x) => Math.exp(2 * x + 1) * Math.exp(-x), undefined, 1e-9));
  assert.ok(egales(fn(attendu(S, 'q-derivee')), derivee((x) => Math.exp(x * x - 1), 1, 1e-5), undefined, 1e-6));
  assert.ok(egales(fn(attendu(S, 'v-derivee')), derivee((x) => Math.exp(-3 * x), 1, 1e-5), undefined, 1e-6));
  // Changement de variable : racines en X, puis solutions x = ln X pour X > 0 ; motif = toutes les racines.
  for (const [id, b, c] of [['q-pb-nombre', -1, -6], ['v-pb-nombre', 1, -2]] as const) {
    const r = racines(1, b, c);
    const sol = r.filter((X) => X > 0).map(Math.log);
    assert.equal(Number(attendu(S, id)), sol.length, id);
    assert.deepEqual(motifsValeur(S, id).map(Number), [r.length]);
    for (const x of sol) assert.ok(Math.abs(Math.exp(2 * x) + b * Math.exp(x) + c) < 1e-9);
  }
  assert.deepEqual(racines(1, -4, -5).filter((X) => X > 0), [5]); // t-positive
  // Inéquations par balayage.
  const xs = Array.from({ length: 4001 }, (_, k) => -2 + k / 1000);
  assert.ok(xs.every((x) => (Math.exp(2 * x - 1) > 1) === (x > 0.5)));
  assert.ok(xs.every((x) => (Math.exp(x + 2) <= Math.E + 1e-12) === (x <= -1 + 1e-12)));
  assert.ok(Math.abs(Math.exp(0.7 + Math.log(2)) - 2 * Math.exp(0.7)) < 1e-12); // t-somme
});

test('log-exp — logarithme décimal : puissances de 10, nombre de chiffres, pH, motifs', () => {
  const S = 'seance-maths-logexp-log';
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  assert.ok(near(Number(attendu(S, 'q-calcul')), Math.log10(0.01)) && near(Number(motifsValeur(S, 'q-calcul')[0]), -Math.log10(0.01)));
  assert.ok(near(Number(attendu(S, 'v-calcul')), Math.log10(0.001)) && near(Number(motifsValeur(S, 'v-calcul')[0]), -Math.log10(0.001)));
  assert.ok(near(Math.log10(Number(attendu(S, 'q-equation'))), -3));
  assert.ok(near(Math.log10(Number(attendu(S, 'v-equation'))), 4));
  // Choix « ln » proposés comme pièges : ce sont bien les valeurs de ln (arrondies au centième).
  assert.equal(Math.log(1000).toFixed(2), '6.91');
  assert.equal(Math.log(10).toFixed(2), '2.30');
  assert.equal(Math.log(Math.sqrt(10)).toFixed(2), '1.15');
  assert.equal(Math.log(1e7).toFixed(1), '16.1');
  // Nombre de chiffres : exact par BigInt, et cohérent avec la valeur approchée donnée.
  assert.equal(String(2n ** 100n).length, Number(attendu(S, 'q-chiffres')));
  assert.equal(String(3n ** 50n).length, Number(attendu(S, 'v-chiffres')));
  assert.equal(Math.floor(100 * 0.30103) + 1, 31);
  assert.equal(Math.floor(50 * 0.47712) + 1, 24);
  // pH et concentrations ; motifs = signe perdu.
  for (const [id, c] of [['q-pb-ph', 1e-3], ['v-pb-ph', 1e-5]] as const) {
    assert.ok(near(Number(attendu(S, id)), -Math.log10(c)), id);
    assert.ok(near(Number(motifsValeur(S, id)[0]), Math.log10(c)), id);
  }
  for (const [id, ph] of [['q-pb-conc', 4], ['v-pb-conc', 6]] as const) {
    assert.ok(Math.abs(Number(attendu(S, id)) - 10 ** -ph) < 1e-15, id);
    assert.ok(near(Number(motifsValeur(S, id)[0]), 10 ** ph), id);
  }
});

test('log-exp — puissances : dérivées, valeurs, seuils, motifs', () => {
  const S = 'seance-maths-logexp-puissances';
  const pos = [0.4, 1, 1.7, 3];
  assert.ok(egales(fn(attendu(S, 'q-derivee')), derivee((x) => 2 ** x, 1, 1e-5), undefined, 1e-6));
  assert.ok(egales(fn(attendu(S, 'v-derivee')), derivee((x) => 3 ** x, 1, 1e-5), undefined, 1e-6));
  assert.ok(!egales(fn(motifsValeur(S, 'q-derivee')[0]), derivee((x) => 2 ** x, 1, 1e-5), undefined, 1e-6));
  assert.ok(!egales(fn(motifsValeur(S, 'v-derivee')[0]), derivee((x) => 3 ** x, 1, 1e-5), undefined, 1e-6));
  assert.ok(egales(fn(attendu(S, 'q-derivee-alpha')), derivee((x) => x ** 1.5, 1, 1e-5), pos, 1e-6));
  assert.ok(egales(fn(attendu(S, 'v-derivee-alpha')), derivee((x) => x ** -0.5, 1, 1e-5), pos, 1e-6));
  assert.ok(Math.abs(4 ** 1.5 - Number(attendu(S, 'q-calcul'))) < 1e-12);
  assert.ok(Math.abs(27 ** (2 / 3) - Number(attendu(S, 'v-calcul'))) < 1e-12);
  // Seuils : premier entier n tel que aⁿ < k ; motif = l'entier précédent ; quotients annoncés dans les contextes.
  for (const [id, a, k, q] of [['q-pb-entier', 0.8, 0.01, 20.64], ['v-pb-entier', 0.5, 0.001, 9.97]] as const) {
    let n = 0;
    while (a ** n >= k) n++;
    assert.equal(Number(attendu(S, id)), n, id);
    assert.deepEqual(motifsValeur(S, id).map(Number), [n - 1]);
    assert.equal(Number((Math.log(k) / Math.log(a)).toFixed(2)), q);
  }
  assert.ok(Math.log(0.5) / Math.log(0.9) > 6.57 && Math.log(0.5) / Math.log(0.9) < 6.59);
  assert.equal(Math.log(2).toFixed(2), '0.69');
});

test('log-exp — croissances comparées : limites numériques, maxima, partage de l’erreur « ∞/∞ »', () => {
  const S = 'seance-maths-logexp-croissances';
  // Limite numérique en +∞ (ou 0⁺) : valeurs de plus en plus proches de 0, ou de plus en plus grandes.
  const tend = (f: (x: number) => number, xs: number[]): '0' | '+∞' | '−∞' => {
    const v = xs.map(f);
    if (v.every((y, k) => k === 0 || Math.abs(y) < Math.abs(v[k - 1])) && Math.abs(v[v.length - 1]) < 1e-3) return '0';
    if (v.every((y, k) => k === 0 || y > v[k - 1]) && v[v.length - 1] > 1e6) return '+∞';
    if (v.every((y, k) => k === 0 || y < v[k - 1]) && v[v.length - 1] < -1e6) return '−∞';
    throw new Error('limite non tranchée');
  };
  const grand = [60, 120, 240, 480], grandLn = [1e8, 1e12, 1e16, 1e20], zero = [1e-2, 1e-4, 1e-6, 1e-8];
  const cas: [string, (x: number) => number, number[]][] = [
    ['q-enonce', (x) => Math.exp(x) / x ** 3, grand],
    ['v-enonce', (x) => Math.exp(x - 10 * Math.log(x)), [200, 400, 600, 700]],
    ['q-ln', (x) => Math.log(x) / x, grandLn],
    ['v-ln', (x) => Math.log(x) / Math.sqrt(x), [1e20, 1e40, 1e80, 1e160]],
    ['q-xlnx', (x) => x * Math.log(x), zero],
    ['v-xlnx', (x) => x * x * Math.log(x), zero],
    ['q-limite1', (x) => Math.exp(x) - x ** 3, grand],
    ['v-limite1', (x) => x - Math.log(x), [1e7, 1e8, 1e9, 1e10]],
    ['q-limite2', (x) => x * x * Math.exp(-x), grand],
    ['v-limite2', (x) => Math.exp(x) / (x * x + 1), grand],
    ['q-pb-limite', (x) => x * Math.exp(-x), grand],
    ['v-pb-limite', (x) => x * x * Math.exp(-x), grand],
    ['t-quotient', (x) => x ** 5 / Math.exp(x), grand],
    ['t-hierarchie', (x) => Math.exp(100 * Math.log(x) - x), [700, 800, 900, 1000]],
  ];
  for (const [id, f, xs] of cas) assert.equal(tend(f, xs), attendu(S, id), id);
  // Maxima : changement de signe de la dérivée donnée, valeur au point.
  for (const [id, f, fp, a] of [
    ['q-pb-max', (x: number) => x * Math.exp(-x), (x: number) => (1 - x) * Math.exp(-x), 1],
    ['v-pb-max', (x: number) => x * x * Math.exp(-x), (x: number) => x * (2 - x) * Math.exp(-x), 2],
  ] as const) {
    assert.ok(egales(fp, derivee(f, 1, 1e-5), [0.3, 1.4, 2.5, 4], 1e-6), id);
    assert.ok(fp(a - 0.1) > 0 && fp(a + 0.1) < 0, id);
    assert.ok(Math.abs(fn(attendu(S, id))(0) - f(a)) < 1e-12, id);
  }
  // Ordres de grandeur de la sonde.
  assert.equal(Math.exp(30).toExponential(1), '1.1e+13');
  assert.equal((30 ** 5).toExponential(1), '2.4e+7');
  // L'erreur « ∞/∞ = 1 » est une seule entrée, suivie par deux séances.
  const e = ERREURS_SEANCES_E.filter((x) => x.id === 'maths.limites.fi-infini-sur-infini');
  assert.equal(e.length, 1);
  assert.deepEqual(e[0].detection.map((d) => (d.kind === 'seance' ? d.seanceId : '')), ['seance-maths-limites-fi', S]);
  assert.ok(e[0].preuveDeCorrection.attestePar.includes(`tache:${S}.t-quotient`));
  assert.ok(e[0].sousChapitres.includes('maths/log-exp/croissances-comparees'));
});

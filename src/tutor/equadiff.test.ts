/**
 * Chapitre « Équations différentielles » (phase E) : chaque réponse attendue et chaque motif d'erreur des séances est
 * recalculé ici, indépendamment du texte, en vérifiant l'équation par dérivées numériques.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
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
function fn(e: string, v = 'x'): (x: number) => number {
  const l = lireExpression(e, v);
  if (!l.ok) throw new Error(`expression illisible : ${e}`);
  return (x) => evaluer(l.arbre, x);
}
const val = (e: string) => fn(e)(0);
const d1 = (f: (x: number) => number, x: number, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
const d2 = (f: (x: number) => number, x: number, h = 1e-3) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const proche = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
const XS = [-0.7, 0.1, 0.6, 1.3];
/** y vérifie y′ = ay + b aux points d'essai. */
const solution1 = (y: (x: number) => number, a: number, b: number) => XS.every((x) => proche(d1(y, x), a * y(x) + b, 1e-5));

test('équations différentielles — premier ordre : solutions, solutions constantes, coefficient a', () => {
  const S = 'seance-maths-equadiff-premier-ordre';
  // Fonctions proposées comme solutions (choix justes) et pièges.
  assert.ok(solution1((x) => 5 * Math.exp(-3 * x), -3, 0) && !solution1((x) => Math.exp(3 * x), -3, 0));
  assert.ok(solution1((x) => 7 * Math.exp(x / 2), 0.5, 0) && !solution1((x) => Math.exp(2 * x), 0.5, 0));
  for (const C of [-2, 0.5, 3]) {
    assert.ok(solution1((x) => C * Math.exp(4 * x), 4, 0), 'y′ − 4y = 0');
    assert.ok(solution1((x) => C * Math.exp(-3 * x), -3, 0), 'y′ + 3y = 0');
    assert.ok(solution1((x) => C * Math.exp(2 * x) - 4, 2, 8) && !solution1((x) => C * Math.exp(2 * x) + 4, 2, 8), 'y′ = 2y + 8');
    assert.ok(solution1((x) => C * Math.exp(-2 * x) + 3, -2, 6), '(E) : y′ = −2y + 6');
    assert.ok(solution1((x) => C * Math.exp(x / 2) - 4, 0.5, 2), '(F) : y′ = y/2 + 2');
  }
  // Solutions constantes : 0 = ak + b, et le motif −k n'en est pas une (sauf k = 0).
  for (const [id, a, b] of [['q-particuliere', 3, -6], ['v-particuliere', -2, 5], ['q-pb-particuliere', -2, 6], ['v-pb-particuliere', 0.5, 2], ['t-signe', 4, -12]] as const) {
    const k = val(attendu(S, id));
    assert.ok(proche(a * k + b, 0), id);
    for (const m of motifsValeur(S, id)) assert.ok(proche(val(m), -k), `${id} : motif ${m}`);
  }
  assert.equal(val(attendu(S, 'q-pb-a')), -2);
  assert.deepEqual(motifsValeur(S, 'q-pb-a').map(val), [2]);
  assert.equal(val(attendu(S, 'v-pb-a')), 0.5);
  assert.deepEqual(motifsValeur(S, 'v-pb-a').map(val), [-0.5, 1]);
  // Solution constante de y′ = −5y + 10 et sonde y′ = y + 2.
  assert.ok(proche(-5 * 2 + 10, 0) && proche(-2 + 2, 0));
});

/** y vérifie y″ + ay′ + by = g aux points d'essai. */
const solution2 = (y: (x: number) => number, a: number, b: number, g: (x: number) => number = () => 0) =>
  XS.every((x) => {
    const [t2, t1, t0] = [d2(y, x, 1e-4), a * d1(y, x), b * y(x)];
    return Math.abs(t2 + t1 + t0 - g(x)) <= 1e-5 * (1 + Math.abs(t2) + Math.abs(t1) + Math.abs(t0));
  });

test('équations différentielles — second ordre : formes des solutions, β, solutions particulières', () => {
  const S = 'seance-maths-equadiff-second-ordre';
  const AB: [number, number][] = [[1, 0], [0, 1], [-0.7, 1.3]];
  for (const [A, B] of AB) {
    // Bonnes réponses.
    assert.ok(solution2((x) => A * Math.exp(3 * x) + B * Math.exp(-2 * x), -1, -6), 'y″ − y′ − 6y');
    assert.ok(solution2((x) => A * Math.exp(x) + B * Math.exp(4 * x), -5, 4), 'y″ − 5y′ + 4y');
    assert.ok(solution2((x) => Math.exp(-x) * (A * Math.cos(2 * x) + B * Math.sin(2 * x)), 2, 5), 'y″ + 2y′ + 5y');
    assert.ok(solution2((x) => Math.exp(x) * (A * Math.cos(3 * x) + B * Math.sin(3 * x)), -2, 10), 'y″ − 2y′ + 10y');
    assert.ok(solution2((x) => A * Math.cos(3 * x) + B * Math.sin(3 * x), 0, 9) && solution2((x) => A * Math.cos(4 * x) + B * Math.sin(4 * x), 0, 16));
    assert.ok(solution2((x) => A * Math.cos(5 * x) + B * Math.sin(5 * x), 0, 25));
    assert.ok(solution2((x) => A * Math.exp(x) + B * Math.exp(2 * x) + 2 * x + 3, -3, 2, (x) => 4 * x), '(E)');
    assert.ok(solution2((x) => A * Math.cos(2 * x) + B * Math.sin(2 * x) + 2, 0, 4, () => 8), '(F)');
    // Racine double : (Ax + B)e^(rx) pour r² − 4r + 4 (r = 2).
    assert.ok(solution2((x) => (A * x + B) * Math.exp(2 * x), -4, 4));
  }
  // Pièges « β » : cos 9x, cos 4x (β doublé), cos 6x, cos 25x ne sont pas solutions.
  assert.ok(!solution2((x) => Math.cos(9 * x), 0, 9) && !solution2((x) => Math.exp(-x) * Math.cos(4 * x), 2, 5));
  assert.ok(!solution2((x) => Math.exp(x) * Math.cos(6 * x), -2, 10) && !solution2((x) => Math.cos(25 * x), 0, 25));
  // Solutions particulières : attendu juste, motif « forme tronquée » faux.
  const y0 = fn(attendu(S, 'q-pb-particuliere'));
  assert.ok(solution2(y0, -3, 2, (x) => 4 * x) && !solution2(fn(motifsValeur(S, 'q-pb-particuliere')[0]), -3, 2, (x) => 4 * x));
  assert.ok(solution2(() => Number(attendu(S, 'v-pb-particuliere')), 0, 4, () => 8));
  // Transfert : k cos 2x avec k = −1 pour y″ + y = 3 cos 2x.
  assert.ok(solution2((x) => -Math.cos(2 * x), 0, 1, (x) => 3 * Math.cos(2 * x)));
});

test('équations différentielles — conditions initiales : constantes, valeurs, systèmes, motifs', () => {
  const S = 'seance-maths-equadiff-conditions-initiales';
  // Premier ordre : y = Ce^(ax) − b/a ; la bonne constante donne y(0) = y₀, le motif « C = y₀ » ne le donne pas.
  for (const [idC, idV, a, b, y0, xv] of [['q-pb-constante', 'q-pb-valeur', -2, 6, 1, Math.log(2)], ['v-pb-constante', 'v-pb-valeur', 0.5, 2, 0, 2 * Math.log(2)]] as const) {
    const k = -b / a;
    const C = val(attendu(S, idC));
    const y = (x: number) => C * Math.exp(a * x) + k;
    assert.ok(proche(y(0), y0) && solution1(y, a, b), idC);
    const Cfaux = val(motifsValeur(S, idC)[0]);
    assert.equal(Cfaux, y0, `${idC} : le motif est C = y₀`);
    assert.ok(proche(y(xv), val(attendu(S, idV))), idV);
    assert.ok(proche(Cfaux * Math.exp(a * xv) + k, val(motifsValeur(S, idV)[0])), `${idV} : valeur avec la constante fausse`);
  }
  // Second ordre : solutions avec conditions, motifs « dérivée mal écrite ».
  for (const [id, w, y0, y1] of [['q-oscillateur', 2, 1, 6], ['v-oscillateur', 3, 2, 3]] as const) {
    const y = fn(attendu(S, id));
    assert.ok(solution2(y, 0, w * w) && proche(y(0), y0) && proche(d1(y, 0), y1, 1e-5), id);
    const m = fn(motifsValeur(S, id)[0]);
    assert.ok(solution2(m, 0, w * w) && proche(m(0), y0) && !proche(d1(m, 0), y1, 1e-3), `${id} : motif`);
  }
  // Systèmes : la solution du bon système vérifie les conditions.
  const yq = (x: number) => -Math.exp(x) + Math.exp(2 * x);
  assert.ok(proche(yq(0), 0) && proche(d1(yq, 0), 1, 1e-5) && solution2(yq, -3, 2));
  const yv = (x: number) => Math.exp(-x) + Math.exp(3 * x);
  assert.ok(proche(yv(0), 2) && proche(d1(yv, 0), 2, 1e-5) && solution2(yv, -2, -3));
  // Dérivées en 0 annoncées.
  const [A, B] = [0.7, -1.9];
  assert.ok(proche(d1((x) => A * Math.cos(2 * x) + B * Math.sin(2 * x), 0), 2 * B, 1e-5));
  assert.ok(proche(d1((x) => (A * x + B) * Math.exp(x), 0), A + B, 1e-5));
  // Transferts.
  assert.ok(proche(-3 + 4, 1) && proche(d1((x) => 2 * Math.sin(5 * x), 0), 10, 1e-5));
});

/**
 * Chapitre « Suites » (phase E) : chaque réponse attendue et chaque motif d'erreur des séances est recalculé ici,
 * indépendamment du texte, en calculant les termes de proche en proche.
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
/** Suite d'une expression en n. */
function suite(e: string): (n: number) => number {
  const l = lireExpression(e, 'n');
  if (!l.ok) throw new Error(`expression illisible : ${e}`);
  return (n) => evaluer(l.arbre, n);
}
/** Termes u₀ … u_N d'une suite récurrente. */
function termes(u0: number, f: (u: number) => number, N: number): number[] {
  const t = [u0];
  for (let k = 0; k < N; k++) t.push(f(t[k]));
  return t;
}
const somme = (a: number, b: number, u: (n: number) => number) => { let s = 0; for (let k = a; k <= b; k++) s += u(k); return s; };
const proche = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));

test('suites — arithmétiques, géométriques, arithmético-géométriques : termes, sommes, motifs', () => {
  const S = 'seance-maths-suites-arith-geo';
  // uₙ₊₁ : on remplace n par n + 1 ; le motif est uₙ + 1.
  for (const [id, u] of [['q-indice', (n: number) => 2 * n * n + 1], ['v-indice', (n: number) => 3 ** n - n]] as const) {
    for (let n = 0; n <= 6; n++) {
      assert.ok(proche(suite(attendu(S, id))(n), u(n + 1)), id);
      assert.ok(proche(suite(motifsValeur(S, id)[0])(n), u(n) + 1), id);
    }
  }
  // Sommes ; motifs = un terme de moins.
  assert.equal(Number(attendu(S, 'q-somme')), somme(0, 30, (n) => 2 * n + 5));
  assert.equal(Number(motifsValeur(S, 'q-somme')[0]), 30 * (5 + 65) / 2);
  assert.equal(Number(attendu(S, 'v-somme')), somme(1, 20, (n) => 3 * n - 1));
  assert.equal(Number(motifsValeur(S, 'v-somme')[0]), 19 * (2 + 59) / 2);
  assert.equal(Number(attendu(S, 'q-somme-geo')), somme(0, 10, (n) => 2 ** n));
  assert.equal(Number(motifsValeur(S, 'q-somme-geo')[0]), somme(0, 9, (n) => 2 ** n));
  assert.equal(Number(attendu(S, 'v-somme-geo')), somme(0, 8, (n) => 3 * 2 ** n));
  assert.equal(Number(motifsValeur(S, 'v-somme-geo')[0]), somme(0, 7, (n) => 3 * 2 ** n));
  // Arithmético-géométriques : point fixe, raison de vₙ, terme général contre le calcul de proche en proche.
  for (const [suf, u0, a, b] of [['', 5, 0.5, 2], ['v', 1, 3, -4]] as const) {
    const p = (id: string) => (suf ? `v-pb-${id}` : `q-pb-${id}`);
    const l = Number(attendu(S, p('point-fixe')));
    assert.ok(proche(l, a * l + b));
    assert.equal(Number(attendu(S, p('raison')).replace(',', '.')), a);
    const t = termes(u0, (u) => a * u + b, 6);
    const v = t.map((x) => x - l);
    for (let n = 0; n < 6; n++) assert.ok(proche(v[n + 1], a * v[n]));
    for (let n = 0; n <= 6; n++) assert.ok(proche(suite(attendu(S, p('terme')))(n), t[n]), `${p('terme')} n=${n}`);
    assert.ok(!proche(suite(motifsValeur(S, p('terme'))[0])(0), t[0]));
  }
  assert.equal(20 - 5 + 1, Number(attendu(S, 't-termes')));
});

test('suites — monotones et bornées : différences, quotients, sens, majorants, contre-exemples', () => {
  const S = 'seance-maths-suites-monotones';
  const u = (n: number) => n / (n + 1), w = (n: number) => (2 * n + 1) / (n + 3);
  for (let n = 0; n <= 6; n++) {
    assert.ok(proche(suite(attendu(S, 'q-pb-difference'))(n), u(n + 1) - u(n)));
    assert.ok(proche(suite(attendu(S, 'v-pb-difference'))(n), w(n + 1) - w(n)));
    assert.ok(proche(w(n), 2 - 5 / (n + 3)));
  }
  // Majorants : le bon majore tous les termes (calculés loin) ; le piège est dépassé à un rang annoncé.
  const N = 100000;
  for (const [f, M, piege, rang] of [[u, 1, 0.9, 10], [w, 2, 1.5, 8]] as const) {
    for (let n = 0; n <= N; n += 997) assert.ok(f(n) < M);
    assert.ok(f(rang) > piege && f(rang - 1) <= piege + 1e-12);
  }
  assert.equal(attendu(S, 'q-pb-majorant'), '1');
  assert.equal(attendu(S, 'v-pb-majorant'), '2');
  // Quotients des suites géométriques.
  assert.ok(proche(Number(attendu(S, 'q-quotient')), (5 * 0.8 ** 4) / (5 * 0.8 ** 3)));
  assert.ok(proche(Number(attendu(S, 'v-quotient')), (2 * 1.5 ** 4) / (2 * 1.5 ** 3)));
  // Sens de variation : signe de la différence sur 0..50.
  const sens = (f: (n: number) => number) => {
    const d = Array.from({ length: 50 }, (_, n) => f(n + 1) - f(n));
    return d.every((x) => x > 0) ? 'croissante' : d.every((x) => x < 0) ? 'décroissante' : 'ni';
  };
  assert.equal(sens((n) => -1 / (n + 1)), attendu(S, 'q-signe'));
  assert.equal(sens((n) => 1 + 1 / (n + 1)), attendu(S, 'v-signe'));
  assert.equal(sens((n) => -3 * 2 ** n), attendu(S, 'q-geo-sens'));
  assert.equal(sens((n) => -4 * 0.5 ** n), attendu(S, 'v-geo-sens'));
  // Contre-exemples annoncés.
  const p1 = (n: number) => n * (10 - n), p2 = (n: number) => n * n - 6 * n, p3 = (n: number) => n * n - 10 * n + 30;
  assert.deepEqual([0, 1, 2, 3, 5, 6].map(p1), [0, 9, 16, 21, 25, 24]);
  assert.deepEqual([0, 1, 2, 3, 4].map(p2), [0, -5, -8, -9, -8]);
  assert.deepEqual([0, 1, 2, 3, 5, 6].map(p3), [30, 21, 14, 9, 5, 6]);
});

test('suites — convergence : qⁿ, gendarmes, limites monotones, motifs', () => {
  const S = 'seance-maths-suites-convergence';
  const loin = (f: (n: number) => number) => f(2000);
  assert.ok(Math.abs(loin((n) => 4 - 3 * 0.2 ** n) - Number(attendu(S, 'q-limite-calc'))) < 1e-12);
  assert.ok(Math.abs(loin((n) => 1 + 2 * 0.9 ** n) - Number(attendu(S, 'v-limite-calc'))) < 1e-12);
  assert.ok(Math.abs(loin((n) => 1 - 1 / (n + 1)) - Number(attendu(S, 'q-majorant'))) < 1e-3);
  assert.ok(Math.abs(loin((n) => 3 - 2 / (n + 1)) - Number(attendu(S, 'v-majorant'))) < 1e-2);
  // Récurrences des problèmes : monotonie et bornes admises vérifiées, limite = point fixe ≠ borne donnée.
  for (const [id, u0, a, b, borne, sens] of [['q-pb-limite', 0, 0.5, 1, 3, 1], ['v-pb-limite', 10, 0.2, 4, 0, -1]] as const) {
    const t = termes(u0, (u) => a * u + b, 200);
    for (let n = 0; n < 200; n++) assert.ok(sens * (t[n + 1] - t[n]) >= 0 && sens * (borne - t[n]) >= 0, id);
    assert.ok(Math.abs(t[200] - Number(attendu(S, id))) < 1e-9, id);
    assert.deepEqual(motifsValeur(S, id).map(Number), [borne]);
  }
  // Gendarmes : les deux bornes ont la même limite que l'attendu.
  assert.ok(Math.abs(1 - 1 / 1e9 - Number(attendu(S, 'q-gendarmes'))) < 1e-6 && Math.abs(1 + 1 / 1e9 - 1) < 1e-6);
  assert.ok(Math.abs(2 + 3 / 1e9 - Number(attendu(S, 'v-gendarmes'))) < 1e-6);
  // Ordres de grandeur annoncés dans l'explication.
  assert.equal(0.99 ** 100 > 0.36 && 0.99 ** 100 < 0.37, true);
  assert.equal((0.99 ** 1000).toExponential(0), '4e-5');
  assert.ok(1.01 ** 1000 > 20000 && 1.01 ** 1000 < 21000);
});

test('suites — uₙ₊₁ = f(uₙ) : termes, intervalles stables, sens, limites et tri des candidats', () => {
  const S = 'seance-maths-suites-recurrentes';
  assert.equal(Number(attendu(S, 'q-calcul-termes')), termes(2, (u) => u * u - 1, 2)[2]);
  assert.equal(Number(attendu(S, 'v-calcul-termes')), termes(3, (u) => 1 / (u - 1), 2)[2]);
  const val = (e: string) => { const l = lireExpression(e); assert.ok(l.ok); return evaluer(l.arbre, 0); };
  for (const [suf, u0, f, a, b, sens, l, autre] of [
    ['q', 1, (x: number) => Math.sqrt(x + 6), 0, 3, 'croissante', 3, -2],
    ['v', 5, (x: number) => Math.sqrt(2 * x + 3), 3, 5, 'décroissante', 3, -1],
  ] as const) {
    const t = termes(u0, f, 300);
    assert.ok(proche(val(attendu(S, `${suf}-pb-u1`)), t[1]));
    // Intervalle stable (f croissante : image = [f(a) ; f(b)]) et termes dedans.
    assert.ok(f(a) >= a && f(b) <= b);
    for (const x of t) assert.ok(x >= a - 1e-12 && x <= b + 1e-12);
    const d = t.slice(1).map((x, k) => x - t[k]);
    assert.equal(d.every((x) => x >= 0) ? 'croissante' : d.every((x) => x <= 0) ? 'décroissante' : 'non monotone', attendu(S, `${suf}-pb-sens`));
    assert.equal(sens, attendu(S, `${suf}-pb-sens`));
    // Limite = la racine de ℓ = f(ℓ) dans l'intervalle ; l'autre racine vérifie l'équation au carré mais est exclue.
    assert.ok(Math.abs(t[300] - l) < 1e-9 && String(l) === attendu(S, `${suf}-pb-candidats`));
    assert.ok(proche(l, f(l)) && autre < a);
  }
  assert.ok(Math.abs(Math.sqrt(6) - Math.sqrt(0 + 6)) < 1e-12 && Math.sqrt(13).toFixed(2) === '3.61' && Math.sqrt(7).toFixed(2) === '2.65');
  // Contre-exemple de l'explication : même f, départ 10, suite décroissante.
  const t10 = termes(10, (x) => Math.sqrt(x + 6), 5);
  assert.ok(t10[1] === 4 && t10.slice(1).every((x, k) => x < t10[k]));
});

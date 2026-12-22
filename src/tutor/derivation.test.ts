/**
 * Chapitre « Dérivation » (phase E) : chaque réponse attendue et chaque motif d'erreur des séances est recalculé
 * ici, indépendamment du texte, par dérivation numérique (différences centrées) et évaluation des expressions.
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
/** Abscisses où une fonction change de signe, sur [a ; b] (pas de 1e-3). */
function changementsDeSigne(f: (x: number) => number, a: number, b: number): number {
  let n = 0;
  for (let x = a; x < b; x += 1e-3) if (f(x) * f(x + 1e-3) < 0) n++;
  return n;
}

test('dérivation — dérivées successives : calculs, inflexions, motifs', () => {
  const S = 'seance-maths-derivation-successives';
  const verifie = (id: string, f: (x: number) => number, n: number, h?: number) =>
    assert.ok(egales(fn(attendu(S, id)), derivee(f, n, h)), `${id} : ${attendu(S, id)}`);
  verifie('q-seconde', (x) => x ** 3 + 2 * x ** 2, 2);
  verifie('v-seconde', (x) => 2 * x ** 3 - x + 5, 2);
  verifie('q-nieme', (x) => Math.exp(2 * x), 3, 1e-2);
  verifie('v-nieme', (x) => Math.exp(3 * x), 2);
  verifie('q-pb-seconde', (x) => x ** 4 - 6 * x ** 2, 2);
  verifie('v-pb-seconde', (x) => x ** 4 - 2 * x ** 2, 2);
  // Points d'inflexion : changements de signe de f″ ; motif : zéros de f′.
  const f = (x: number) => x ** 4 - 6 * x ** 2, g = (x: number) => x ** 4 - 2 * x ** 2;
  assert.equal(Number(attendu(S, 'q-pb-compter')), changementsDeSigne(derivee(f, 2), -5, 5));
  assert.equal(Number(attendu(S, 'v-pb-compter')), changementsDeSigne(derivee(g, 2), -5, 5));
  assert.deepEqual(motifsValeur(S, 'q-pb-compter'), [String(changementsDeSigne(derivee(f, 1), -5.0005, 5))]);
  assert.deepEqual(motifsValeur(S, 'v-pb-compter'), [String(changementsDeSigne(derivee(g, 1), -5.0005, 5))]);
  // Inflexions des questions à choix : zéro de f″ (6x, 6x − 12, 6x − 6).
  assert.equal(attendu(S, 'q-inflexion'), 'x = 0');
  assert.equal(attendu(S, 'v-inflexion'), 'x = 2');
  assert.equal(attendu(S, 't-inflexion'), 'En x = 1');
  // Motifs « coefficient » : a·e^(ax) et n·a·e^(ax).
  assert.deepEqual(motifsValeur(S, 'q-nieme'), ['2exp(2x)', '6exp(2x)']);
  assert.deepEqual(motifsValeur(S, 'v-nieme'), ['3exp(3x)', '6exp(3x)']);
  // Cycles trigonométriques.
  assert.ok(egales(derivee(Math.sin, 4, 1e-2), Math.sin, undefined, 1e-3));
  assert.ok(egales(derivee(Math.cos, 2), (x) => -Math.cos(x)));
});

test('dérivation — composée et réciproque : expressions, nombres dérivés, motifs', () => {
  const S = 'seance-maths-derivation-composee';
  const verifie = (e: string, f: (x: number) => number, xs?: number[]) => assert.ok(egales(fn(e), derivee(f, 1, 1e-5), xs, 1e-6), e);
  verifie(attendu(S, 'q-puissance'), (x) => (2 * x + 1) ** 5);
  verifie(attendu(S, 'v-puissance'), (x) => (1 - 3 * x) ** 4);
  verifie(attendu(S, 'q-racine'), (x) => Math.sqrt(x * x + 1));
  verifie(attendu(S, 'v-racine'), (x) => Math.sin(x * x));
  // Les motifs « sans u′ » ne sont PAS la dérivée.
  for (const [id, f] of [['q-puissance', (x: number) => (2 * x + 1) ** 5], ['v-puissance', (x: number) => (1 - 3 * x) ** 4], ['q-racine', (x: number) => Math.sqrt(x * x + 1)], ['v-racine', (x: number) => Math.sin(x * x)]] as const)
    for (const m of motifsValeur(S, id)) assert.ok(!egales(fn(m), derivee(f, 1, 1e-5), undefined, 1e-6), `${id} : le motif ${m} serait juste`);
  // Réciproques : antécédent, puis 1/f′(antécédent) ; motif : 1/f′(y).
  const fp = (x: number) => 3 * x * x + 1, gp = (x: number) => 5 * x ** 4 + 2;
  const rat = (s: string) => { const [a, b] = s.split('/').map(Number); return b ? a / b : a; };
  assert.equal(Number(attendu(S, 'q-pb-antecedent')) ** 3 + Number(attendu(S, 'q-pb-antecedent')), 2);
  assert.equal(Number(attendu(S, 'v-pb-antecedent')) ** 5 + 2 * Number(attendu(S, 'v-pb-antecedent')) + 1, 4);
  assert.equal(rat(attendu(S, 'q-pb-derivee')), 1 / fp(1));
  assert.equal(rat(attendu(S, 'v-pb-derivee')), 1 / gp(1));
  assert.equal(rat(motifsValeur(S, 'q-pb-derivee')[0]), 1 / fp(2));
  assert.equal(rat(motifsValeur(S, 'v-pb-derivee')[0]), 1 / gp(4));
  // Réciproque numérique : pente de f⁻¹ en 2 par dichotomie.
  const inv = (f: (x: number) => number, y: number) => { let a = -10, b = 10; for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (f(m) < y) a = m; else b = m; } return (a + b) / 2; };
  const finv = (y: number) => inv((x) => x ** 3 + x, y);
  assert.ok(Math.abs(derivee(finv, 1, 1e-5)(2) - 0.25) < 1e-6);
  assert.equal(attendu(S, 't-point'), `1/${3 * 2 ** 2}`);
});

test('dérivation — accroissements finis : c, majorants, encadrements, motifs', () => {
  const S = 'seance-maths-derivation-accroissements';
  const rat = (s: string) => { const [a, b] = s.split('/').map(Number); return b ? a / b : a; };
  // c vérifie f′(c) = pente de la corde, et n'est pas le milieu (motif).
  const verifieC = (id: string, f: (x: number) => number, fp: (x: number) => number, a: number, b: number) => {
    const c = rat(attendu(S, id));
    assert.ok(c > a && c < b);
    assert.ok(Math.abs(fp(c) - (f(b) - f(a)) / (b - a)) < 1e-12, id);
    for (const m of motifsValeur(S, id)) assert.equal(rat(m), (a + b) / 2);
  };
  verifieC('q-c', (x) => 1 / x, (x) => -1 / x ** 2, 1, 4);
  verifieC('v-c', (x) => 1 / x, (x) => -1 / x ** 2, 1, 9);
  assert.ok(Math.abs(1 / (2 * Math.sqrt(1)) - (2 - 0) / 4) < 1e-12); // t-milieu : c = 1
  // Majorants = max de |f′| ; motif = min de |f′| (valeur à l'autre borne).
  const majorant = (id: string, fp: (x: number) => number, a: number, b: number) => {
    const xs = Array.from({ length: 1001 }, (_, k) => a + ((b - a) * k) / 1000).map((x) => Math.abs(fp(x)));
    assert.ok(Math.abs(rat(attendu(S, id)) - Math.max(...xs)) < 1e-12, id);
    for (const m of motifsValeur(S, id)) assert.ok(Math.abs(rat(m) - Math.min(...xs)) < 1e-12 || rat(m) < Math.max(...xs), id);
  };
  majorant('q-borne', (x) => 3 * x * x, 1, 2);
  majorant('v-borne', (x) => 2 * x, -3, 1);
  majorant('q-pb-majorant', (x) => -1 / x ** 2, 2, 2.5);
  majorant('v-pb-majorant', (x) => 1 / (2 * Math.sqrt(x)), 1, 1.21);
  // Encadrements : M × longueur ; juste ≥ écart réel ; motif < écart réel (inégalité fausse).
  const encadre = (id: string, M: number, L: number, ecart: number) => {
    const v = rat(attendu(S, id));
    assert.ok(Math.abs(v - M * L) < 1e-12 && v >= ecart, id);
    for (const m of motifsValeur(S, id)) assert.ok(rat(m) < ecart, `${id} : le motif ${m} devrait donner une inégalité fausse`);
  };
  encadre('q-pb-encadrer', 0.25, 0.5, Math.abs(1 / 2.5 - 1 / 2));
  encadre('v-pb-encadrer', 0.5, 0.21, Math.abs(Math.sqrt(1.21) - 1));
});

test('dérivation — représentation graphique : dérivées, extremums, inflexions, cas sans changement de signe', () => {
  const S = 'seance-maths-derivation-representation';
  const f = (x: number) => x ** 3 - 3 * x + 1, g = (x: number) => x ** 3 - 12 * x + 2;
  assert.ok(egales(fn(attendu(S, 'q-pb-derivee')), derivee(f, 1, 1e-5), undefined, 1e-6));
  assert.ok(egales(fn(attendu(S, 'v-pb-derivee')), derivee(g, 1, 1e-5), undefined, 1e-6));
  // Maximum local : là où f′ passe de + à − ; le motif est le minimum local.
  for (const [id, h, a, b] of [['q-pb-max', f, -1, 1], ['v-pb-max', g, -2, 2]] as const) {
    const d = derivee(h, 1, 1e-5);
    assert.ok(d(a - 0.1) > 0 && d(a + 0.1) < 0 && d(b - 0.1) < 0 && d(b + 0.1) > 0, id);
    assert.equal(Number(attendu(S, id)), h(a));
    assert.deepEqual(motifsValeur(S, id).map(Number), [h(b)]);
  }
  assert.equal(Number(attendu(S, 'q-pb-inflexion')), f(0));
  assert.equal(Number(attendu(S, 'v-pb-inflexion')), g(0));
  // h et k : dérivées données exactes, sans changement de signe → 0 extremum.
  const h = (x: number) => x ** 3 + 3 * x * x + 3 * x, k = (x: number) => x ** 3 - 6 * x * x + 12 * x;
  assert.ok(egales((x) => 3 * (x + 1) ** 2, derivee(h, 1, 1e-5), undefined, 1e-6));
  assert.ok(egales((x) => 3 * (x - 2) ** 2, derivee(k, 1, 1e-5), undefined, 1e-6));
  for (const [hh, a] of [[h, -1], [k, 2]] as const) assert.equal(changementsDeSigne(derivee(hh, 1, 1e-5), a - 3, a + 3), 0);
  assert.equal(attendu(S, 'q-plat'), '0');
  assert.equal(attendu(S, 'v-plat'), '0');
});

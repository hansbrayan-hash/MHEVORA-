/**
 * Chapitre « Limites et continuité » (phase E) : chaque réponse attendue et chaque motif d'erreur des séances est
 * recalculé ici, indépendamment du texte, par évaluation numérique des fonctions près du point étudié.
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
function motifValeur(seanceId: string, id: string): string {
  const d = question(seanceId, id).diagnostics?.find((x) => 'valeur' in x.si);
  assert.ok(d, `${id} : pas de motif de valeur`);
  return (d!.si as { valeur: string }).valeur;
}
/** Choix désigné par un motif { choix: k }. */
function choixDuMotif(seanceId: string, id: string, rang = 0): string {
  const q = question(seanceId, id);
  const d = q.diagnostics?.[rang];
  assert.ok(d && 'choix' in d.si && q.format.kind === 'choix', `${id} : pas de motif de choix`);
  return q.format.kind === 'choix' ? q.format.choix[(d!.si as { choix: number }).choix] : '';
}

type Vers = number | '+inf' | '-inf';
/** Limite estimée numériquement : un nombre (arrondi au millième) ou ±Infinity. */
function limite(f: (x: number) => number, a: Vers, cote: 'gauche' | 'droite' | 'deux' = 'deux'): number {
  const pts = (h: number) => {
    if (a === '+inf') return [1 / h];
    if (a === '-inf') return [-1 / h];
    if (cote === 'gauche') return [a - h];
    if (cote === 'droite') return [a + h];
    return [a - h, a + h];
  };
  const ys = [1e-4, 1e-8, 1e-12].map((h) => pts(h).map(f));
  const est = (k: number) => {
    const [y1, y2, y3] = ys.map((v) => v[k]);
    if (Math.abs(y3 - y2) < 1e-3 * Math.max(1, Math.abs(y3))) return Math.round(y3 * 1000) / 1000;
    if (y3 > y2 && y2 > y1 && y3 - y2 >= 0.5 * (y2 - y1)) return Infinity;
    if (y3 < y2 && y2 < y1 && y2 - y3 >= 0.5 * (y1 - y2)) return -Infinity;
    throw new Error(`limite indécidable : ${y1}, ${y2}, ${y3}`);
  };
  const r = est(0);
  if (ys[0].length === 2) assert.equal(est(1), r, 'limites à gauche et à droite différentes');
  return Object.is(r, -0) ? 0 : r;
}
/** Lit « +∞ », « −∞ » ou un nombre. */
const lu = (s: string) => (s === '+∞' ? Infinity : s === '−∞' ? -Infinity : Number(s.replace('−', '-').replace(',', '.')));

test('limites — limites de référence, à gauche et à droite', () => {
  const S = 'seance-maths-limites-reference';
  const L = (id: string) => lu(attendu(S, id));
  assert.equal(L('q-inverse'), limite((x) => 1 / x, '+inf'));
  assert.equal(L('v-inverse'), limite(Math.sqrt, '+inf'));
  assert.equal(L('q-exp'), limite(Math.exp, '-inf'));
  assert.equal(L('v-exp'), limite(Math.log, 0, 'droite'));
  assert.equal(L('q-cote'), limite((x) => 1 / x, 0, 'gauche'));
  assert.equal(L('v-cote'), limite((x) => 1 / (x - 3), 3, 'gauche'));
  assert.equal(L('q-somme'), limite((x) => 2 + 3 / x, '+inf'));
  assert.equal(L('v-somme'), limite((x) => 5 - 1 / x ** 2, '-inf'));
  assert.equal(L('q-point'), limite((x) => x ** 2 + 3 * x, 1));
  assert.equal(L('v-point'), limite((x) => x ** 3 + 1, -2));
  assert.equal(L('q-pb-droite'), limite((x) => 3 / (x - 2), 2, 'droite'));
  assert.equal(L('q-pb-infini'), limite((x) => 3 / (x - 2), '+inf'));
  assert.equal(L('v-pb-droite'), limite((x) => 1 - 1 / x ** 2, 0));
  assert.equal(L('v-pb-infini'), limite((x) => 1 - 1 / x ** 2, '+inf'));
  assert.equal(L('t-cote'), limite((x) => 2 / (x + 1), -1, 'droite'));
  assert.equal(L('t-reference'), limite((x) => Math.exp(-x), '+inf'));
  // Motifs « côté » : la limite de l'autre côté.
  assert.equal(lu(choixDuMotif(S, 'q-cote')), limite((x) => 1 / x, 0, 'droite'));
  assert.equal(lu(choixDuMotif(S, 'q-pb-droite')), limite((x) => 3 / (x - 2), 2, 'gauche'));
  // Classements.
  const rangs = (id: string) => { const f = question(S, id).format; if (f.kind !== 'classement') throw new Error(id); return f.attendu; };
  const cat = (l: number) => (l === Infinity ? 'plus-infini' : l === -Infinity ? 'moins-infini' : l === 0 ? 'zero' : l === 1 ? 'un' : '?');
  const plus = [(x: number) => x ** 2, Math.sqrt, (x: number) => 1 / x, (x: number) => Math.exp(-x), Math.log];
  assert.deepEqual(rangs('q-classer'), plus.map((f) => cat(limite(f, '+inf'))));
  const zero = [(x: number) => 1 / x, (x: number) => x ** 2, Math.log, Math.sqrt, Math.exp];
  assert.deepEqual(rangs('v-classer'), zero.map((f) => cat(limite(f, 0, 'droite'))));
});

test('limites — opérations : produits, quotients, composées', () => {
  const S = 'seance-maths-limites-operations';
  const L = (id: string) => lu(attendu(S, id));
  assert.equal(L('q-composee'), limite((x) => Math.exp(-1 / x), '+inf'));
  assert.equal(L('v-composee'), limite((x) => Math.sqrt(4 + 1 / x), '+inf'));
  assert.equal(L('q-calcul'), limite((x) => (x ** 2 + 1) * (-3 + 1 / x), '+inf'));
  assert.equal(L('v-calcul'), limite((x) => x ** 3 * (2 + Math.exp(x)), '-inf'));
  const h = (x: number) => (2 * x + 1) / (x - 1) ** 2;
  const k = (x: number) => (x - 4) / (x + 2) ** 2;
  assert.equal(L('q-pb-num'), 2 * 1 + 1);
  assert.equal(L('v-pb-num'), -2 - 4);
  assert.equal(L('q-pb-lim'), limite(h, 1));
  assert.equal(L('v-pb-lim'), limite(k, -2));
  assert.equal(L('t-quotient'), limite((x) => -5 / x, 0, 'droite'));
  // Règles abstraites : f et g de référence ayant les limites annoncées.
  assert.equal(L('q-produit'), limite((x) => -x * -2, '+inf'));
  assert.equal(L('v-produit'), limite((x) => x * -0.5, '+inf'));
  assert.equal(L('q-quotient'), limite((x) => 3 / x, 0, 'droite'));
  assert.equal(L('v-quotient'), limite((x) => -2 / x, 0, 'droite'));
  // Motifs « signe » : l'opposé de la bonne limite ; motifs « quotient » : 0.
  for (const id of ['q-produit', 'v-produit', 'q-calcul', 'v-calcul', 't-signe']) assert.equal(lu(choixDuMotif(S, id)), -L(id), id);
  for (const id of ['q-quotient', 'v-quotient', 'q-pb-lim', 'v-pb-lim', 't-quotient']) assert.equal(lu(choixDuMotif(S, id)), 0, id);
});

test('limites — formes indéterminées : degrés, factorisation, conjuguée', () => {
  const S = 'seance-maths-limites-fi';
  const L = (id: string) => lu(attendu(S, id));
  const n = (id: string) => { const [a, b] = attendu(S, id).split('/').map(Number); return b ? a / b : a; };
  assert.equal(L('q-moins'), limite((x) => x ** 2 - x, '+inf'));
  assert.equal(L('v-moins'), limite((x) => x ** 3 - 5 * x ** 2, '+inf'));
  assert.equal(L('t-moins'), limite((x) => 2 * x ** 2 - 3 * x ** 3, '+inf'));
  assert.equal(L('t-quotient'), limite((x) => x ** 2 / (x + 1), '+inf'));
  assert.equal(n('q-rationnelle'), limite((x) => (3 * x ** 2 + 1) / (2 * x ** 2 - x), '+inf'));
  assert.equal(n('v-rationnelle'), limite((x) => (4 * x ** 3 - x) / (2 * x ** 3 + 5), '-inf'));
  assert.equal(n('q-degres'), limite((x) => (5 * x + 2) / (x ** 2 + 1), '+inf'));
  assert.equal(n('v-degres'), limite((x) => (3 * x - 1) / (x ** 2 + 2 * x), '-inf'));
  assert.equal(n('q-zero'), limite((x) => (x ** 2 - 9) / (x - 3), 3));
  assert.equal(n('v-zero'), limite((x) => (x ** 2 + x - 2) / (x - 1), 1));
  // Conjuguée : la limite numérique à 1e8 (au-delà, la soustraction perd sa précision).
  const r = (x: number) => Math.sqrt(x * x + 4 * x) - x, s6 = (x: number) => Math.sqrt(x * x + 6 * x) - x;
  assert.ok(Math.abs(r(1e8) - n('q-pb-lim')) < 1e-6);
  assert.ok(Math.abs(s6(1e8) - n('v-pb-lim')) < 1e-6);
  // Motifs : 0 pour ∞ − ∞, 1 ou quotient des coefficients pour ∞/∞.
  for (const id of ['q-moins', 'v-moins', 't-moins']) assert.equal(choixDuMotif(S, id), '0', id);
  assert.equal(motifValeur(S, 'q-pb-lim'), '0');
  assert.equal(motifValeur(S, 'q-rationnelle'), '1');
  assert.equal(motifValeur(S, 'q-degres'), '5');
  assert.equal(motifValeur(S, 'v-degres'), '3');
});

test('limites — asymptotes : équations, coefficients, positions', () => {
  const S = 'seance-maths-limites-asymptotes';
  const n = (id: string) => Number(attendu(S, id));
  const f1 = (x: number) => (x + 1) / (x - 4), f2 = (x: number) => (2 * x - 1) / (x + 3);
  assert.equal(Math.abs(limite(f1, n('q-equation-v'), 'droite')), Infinity);
  assert.equal(limite(f1, '+inf'), n('q-equation-h'));
  assert.equal(Math.abs(limite(f2, n('v-equation-v'), 'droite')), Infinity);
  assert.equal(limite(f2, '+inf'), n('v-equation-h'));
  // Motifs « équation » : le nombre de l'autre asymptote.
  assert.equal(Number(motifValeur(S, 'q-equation-v')), n('q-equation-h'));
  assert.equal(Number(motifValeur(S, 'q-equation-h')), n('q-equation-v'));
  assert.equal(Number(motifValeur(S, 'v-equation-v')), n('v-equation-h'));
  assert.equal(Number(motifValeur(S, 'v-equation-h')), n('v-equation-v'));
  // Obliques : l'écart tend vers 0 ; positions par le signe de l'écart.
  const f = (x: number) => 2 * x + 3 + 5 / (x + 1), g = (x: number) => -x + 1 - 2 / (x - 2);
  assert.equal(limite((x) => f(x) - (2 * x + n('q-pb-b')), '+inf'), 0);
  assert.equal(limite((x) => g(x) - (-x + n('v-pb-b')), '+inf'), 0);
  const position = (ecart: (x: number) => number, xs: number[]) =>
    xs.every((x) => ecart(x) > 0) ? 'Au-dessus' : xs.every((x) => ecart(x) < 0) ? 'En dessous' : '?';
  assert.equal(attendu(S, 'q-pb-position'), position((x) => f(x) - (2 * x + 3), [-0.9, 0, 1, 10, 1000]));
  assert.equal(attendu(S, 'v-pb-position'), position((x) => g(x) - (-x + 1), [2.1, 3, 10, 1000]));
  assert.equal(attendu(S, 'q-position'), position((x) => 1 / (x - 1), [1.1, 2, 100]));
  assert.equal(attendu(S, 'v-position'), position((x) => -1 / x ** 2, [-5, -0.1, 0.1, 5]));
  assert.equal(attendu(S, 't-position'), position((x) => 3 / x ** 2, [-5, -0.1, 0.1, 5]));
});

test('limites — continuité : raccords, prolongements, sauts', () => {
  const S = 'seance-maths-limites-continuite';
  const n = (id: string) => Number(attendu(S, id));
  const a = n('q-parametre');
  assert.equal(limite((x) => x ** 2 + 1, 2, 'gauche'), a * 2 - 1);
  const b = n('v-parametre');
  assert.equal(limite((x) => 3 * x + b, 1, 'gauche'), 1 ** 2 + 4);
  assert.equal(n('q-prolonger'), limite((x) => (x ** 2 - 1) / (x - 1), 1));
  assert.equal(n('v-prolonger'), limite((x) => (x ** 2 - 9) / (x + 3), -3));
  assert.equal(n('q-pb-limite'), limite((x) => (x ** 2 - 4) / (x - 2), 2));
  assert.equal(n('v-pb-limite'), limite((x) => (x ** 2 + 2 * x) / x, 0));
  assert.equal(attendu(S, 'q-pb-valeur'), `Seulement k = ${n('q-pb-limite')}`);
  assert.equal(attendu(S, 'v-pb-valeur'), `Seulement m = ${n('v-pb-limite')}`);
  // Sauts annoncés dans les retours.
  assert.equal(limite((x) => x + 1, 1, 'gauche'), 2);
  assert.equal(limite((x) => x + 3, 0, 'droite'), 3);
  // |x| : continue en 0, taux d'accroissement −1 à gauche et +1 à droite.
  assert.equal(limite(Math.abs, 0), 0);
  assert.equal(limite((h) => Math.abs(h) / h, 0, 'gauche'), -1);
  assert.equal(limite((h) => Math.abs(h) / h, 0, 'droite'), 1);
});

test('limites — TVI : changements de signe, encadrements, conclusions', () => {
  const S = 'seance-maths-limites-tvi';
  const n = (id: string) => Number(attendu(S, id));
  const changements = (f: (x: number) => number, xs: number[]) => xs.slice(1).filter((x, i) => f(xs[i]) * f(x) < 0).length;
  const p1 = (x: number) => x ** 3 - 3 * x + 1, p2 = (x: number) => x ** 3 - 6 * x ** 2 + 9 * x - 1;
  assert.equal(n('q-compter'), changements(p1, [-2, -1, 0, 1, 2]));
  assert.equal(n('v-compter'), changements(p2, [0, 1, 2, 3, 4]));
  // Encadrement : a < α < a + 0,1 avec un changement de signe.
  const enc = (f: (x: number) => number, a: number) => f(a) < 0 && f(a + 0.1) > 0;
  assert.ok(enc((x) => x ** 3 + 2 * x - 2, n('q-encadrer')));
  assert.ok(enc((x) => x ** 3 + x - 5, n('v-encadrer')));
  const f = (x: number) => x ** 3 + x - 3, g = (x: number) => x ** 5 + x + 1;
  assert.equal(n('q-pb-produit'), f(1) * f(2));
  assert.equal(n('v-pb-produit'), g(-1) * g(0));
  // Les fonctions des contextes sont strictement croissantes : dérivées positives sur une grille.
  for (let x = 1; x <= 2; x += 0.05) assert.ok(3 * x ** 2 + 1 > 0);
  for (let x = -1; x <= 0; x += 0.05) assert.ok(5 * x ** 4 + 1 > 0);
  // Les valeurs annoncées dans les retours.
  assert.deepEqual([-2, -1, 0, 1, 2].map(p1), [-1, 3, 1, -1, 3]);
  assert.deepEqual([0, 1, 2, 3, 4].map(p2), [-1, 3, 1, -1, 3]);
});

test('limites — fonction réciproque : valeurs, expressions, motifs « inverse »', () => {
  const S = 'seance-maths-limites-reciproque';
  const n = (id: string) => Number(attendu(S, id));
  assert.equal(n('q-valeur') ** 3 + 1, 9);
  assert.equal(2 * n('v-valeur') ** 3 - 3, 13);
  assert.equal(n('q-pb-valeur') ** 2 + 1, 10);
  assert.ok(n('q-pb-valeur') >= 0);
  assert.equal(n('v-pb-valeur') ** 3 - 1, 26);
  // Expressions : f(f⁻¹(x)) = x, sur quelques points.
  const fn = (e: string) => {
    const l = lireExpression(e);
    if (!l.ok) throw new Error(e);
    return (x: number) => evaluer(l.arbre, x);
  };
  const r1 = fn(attendu(S, 'q-expression')), r2 = fn(attendu(S, 'v-expression'));
  for (const x of [-3, 0, 1.5, 7]) {
    assert.ok(Math.abs(3 * r1(x) - 6 - x) < 1e-12);
    assert.ok(Math.abs((r2(x) - 2) / 5 - x) < 1e-12);
  }
  // Motifs « inverse » : 1/y.
  assert.equal(motifValeur(S, 'q-valeur'), '1/9');
  assert.equal(motifValeur(S, 'v-valeur'), '1/13');
  assert.equal(motifValeur(S, 'q-pb-valeur'), '1/10');
  assert.equal(motifValeur(S, 'v-pb-valeur'), '1/26');
  // Intervalles images annoncés.
  assert.equal(limite((x) => x ** 2 + 1, '+inf'), Infinity);
  assert.equal(limite((x) => x ** 3 - 1, '-inf'), -Infinity);
});

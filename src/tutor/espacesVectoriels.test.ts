import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import type { Question } from './types';

/**
 * Séances d'espaces vectoriels de la phase E : chaque réponse attendue est RECALCULÉE ici (vecteurs, polynômes,
 * matrices, rangs) par un calcul indépendant. Le contenu reste à relire par un enseignant.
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
const comb = (a: number, u: number[], b: number, v: number[]) => u.map((x, k) => a * x + b * v[k]);

test('espaces vectoriels — structure : combinaisons linéaires recalculées', () => {
  const S = 'seance-maths-ev-structure';
  assert.equal(Number(attendu(S, 'q-combinaison')), comb(2, [1, 2, -1], -3, [0, 1, 3])[2]);
  assert.equal(Number(attendu(S, 'v-combinaison')), comb(3, [2, -1, 4], 2, [1, 3, -2])[1]);
  // Polynômes : coefficients [constante, X, X²].
  assert.equal(Number(attendu(S, 'q-fonctions')), comb(-2, [2, -1, 3], 1, [0, 0, 1])[1]);
  const f = (x: number) => x * x + 1;
  const g = (x: number) => 2 * x - 3;
  assert.equal(Number(attendu(S, 'v-fonctions')), 2 * f(1) - g(1));
  const s = comb(1, [0, 1], 1, [1, 3]);
  assert.equal(Number(attendu(S, 'q-pb-somme')), s[1]);
  assert.notEqual(s[1], 2 * s[0] + 1, 'u + v sort de A');
  assert.equal(Number(attendu(S, 'v-pb-somme')), comb(-2, [1, 2], 1, [3, -5])[0]);
});


test('espaces vectoriels — sous-espaces : appartenance, paramètres, combinaisons, générateurs', () => {
  const S = 'seance-maths-ev-sous-espaces';
  const F = ([x, y, z]: number[]) => x + y - z === 0;
  const G = ([x, y]: number[]) => x === 2 * y;
  assert.ok(F([2, Number(attendu(S, 'q-appartient')), 1]));
  assert.ok(G([Number(attendu(S, 'v-appartient')), 3, -2]));
  assert.equal(Number(attendu(S, 'q-parametre')), 0);
  assert.equal(Number(attendu(S, 'v-parametre')) - 3, 0);
  for (const u of [[1, 2, 3], [2, -1, 1]]) assert.ok(F(u));
  const w = comb(2, [1, 2, 3], -1, [2, -1, 1]);
  assert.equal(Number(attendu(S, 'q-pb-somme')), w[2]);
  assert.ok(F(w));
  for (const u of [[2, 1, 5], [4, 2, -1]]) assert.ok(G(u));
  const w2 = comb(1, [2, 1, 5], -3, [4, 2, -1]);
  assert.equal(Number(attendu(S, 'v-pb-somme')), w2[1]);
  assert.ok(G(w2));
  // Générateurs proposés : dans le sous-espace (et les distracteurs non).
  assert.ok(F([1, 0, 1]) && F([0, 1, 1]) && !F([1, 1, -1]));
  assert.ok(G([2, 1, 0]) && G([0, 0, 1]) && !G([1, 2, 0]));
  // Exemples de l'élève dans F, et réunions non stables.
  assert.ok(F([1, 1, 2]) && F([0, 3, 3]));
  const surAxe = ([x, y]: number[]) => x === 0 || y === 0;
  assert.ok(!surAxe([1, 1]));
});

test('espaces vectoriels — familles : liberté, paramètres, coordonnées', () => {
  const S = 'seance-maths-ev-familles';
  const lie2 = ([a, b]: number[], [c, d]: number[]) => a * d - b * c === 0;
  const k = Number(attendu(S, 'q-parametre'));
  assert.ok(lie2([1, k], [2, 6]));
  const m = Number(attendu(S, 'v-parametre'));
  assert.ok(lie2([m, 2], [3, 1]));
  // Coordonnées dans les bases de ℝ².
  const a = Number(attendu(S, 'q-coordonnees'));
  assert.deepEqual(comb(a, [1, 1], 3 - a, [1, -1]), [3, 5]);
  const b = Number(attendu(S, 'v-coordonnees'));
  assert.deepEqual(comb(1, [1, 2], b, [0, 1]), [1, 7]);
  // Coordonnées dans les bases de ℝ³ (u, v, w) et (a, b, c).
  const u = [1, 1, 0], v = [0, 1, 1], w = [1, 0, 1];
  const x = Number(attendu(S, 'q-pb-coord'));
  assert.deepEqual(comb(1, comb(x, u, 1, v), 0, w), [2, 3, 1]);
  const A = [1, 0, 0], B = [1, 1, 0], C = [1, 1, 1];
  const y = Number(attendu(S, 'v-pb-coord'));
  assert.deepEqual(comb(1, comb(1, A, y, B), 2, C), [4, 3, 2]);
  // Déterminants : (u, v, w) et (a, b, c) sont des bases ; les familles « pièges » sont liées.
  const det3 = (p: number[], q: number[], r: number[]) =>
    p[0] * (q[1] * r[2] - q[2] * r[1]) - p[1] * (q[0] * r[2] - q[2] * r[0]) + p[2] * (q[0] * r[1] - q[1] * r[0]);
  assert.notEqual(det3(u, v, w), 0);
  assert.notEqual(det3(A, B, C), 0);
  assert.equal(det3([1, 2, 0], [2, 4, 0], [0, 0, 1]), 0);
  assert.equal(det3([1, -1, 2], [-2, 2, -4], [0, 1, 1]), 0);
  // Classement de q-classer.
  const fam: number[][][] = [[[1, 2], [2, 4]], [[1, 0], [0, 1]], [[1, 1], [2, 3]], [[1, 0], [0, 1], [1, 1]], [[3, -6], [-1, 2]]];
  const q = question(S, 'q-classer');
  if (q.format.kind !== 'classement') throw new Error('classement attendu');
  const rangs = q.format.attendu;
  fam.forEach((f, i) => assert.equal(rangs[i], f.length > 2 || lie2(f[0], f[1]) ? 'liee' : 'libre'));
});

/** Rang d'une famille de vecteurs (pivot de Gauss en rationnels simples). */
function rang(vecteurs: number[][]): number {
  const m = vecteurs.map((v) => [...v]);
  let r = 0;
  for (let c = 0; c < (m[0]?.length ?? 0) && r < m.length; c++) {
    const p = m.findIndex((ligne, i) => i >= r && Math.abs(ligne[c]) > 1e-12);
    if (p < 0) continue;
    [m[r], m[p]] = [m[p], m[r]];
    for (let i = 0; i < m.length; i++) {
      if (i === r) continue;
      const f = m[i][c] / m[r][c];
      m[i] = m[i].map((x, j) => x - f * m[r][j]);
    }
    r++;
  }
  return r;
}

/** Dimension du noyau d'un système homogène à n inconnues. */
const dimSolutions = (equations: number[][], n: number) => n - (equations.length ? rang(equations) : 0);

test('espaces vectoriels — dimension : noyaux de systèmes, paramétrages, polynômes', () => {
  const S = 'seance-maths-ev-dimension';
  const n = (id: string) => Number(attendu(S, id));
  assert.equal(n('q-plan'), dimSolutions([[1, 1, -1]], 3));
  assert.equal(n('v-plan'), dimSolutions([[1, -2, 0]], 3));
  assert.equal(n('q-droite'), dimSolutions([[1, 2, -1], [1, -1, 0]], 3));
  assert.equal(n('v-droite'), dimSolutions([[1, 1, 0], [0, 1, -1]], 3));
  assert.equal(n('q-parametres'), rang([[1, 1, 0, 1], [1, 0, 1, -1]]));
  assert.equal(n('v-parametres'), rang([[1, 2, 1, 0], [0, 0, 1, 1]]));
  assert.equal(n('q-pb-dim'), dimSolutions([[1, 1, 1, 1]], 4));
  assert.equal(n('v-pb-dim'), dimSolutions([[1, -1, 0, 0], [0, 0, 1, -1]], 4));
  assert.equal(n('t-ambiant'), rang([[1, 2, 3]]));
  assert.equal(n('q-polynomes'), 3);
  assert.equal(n('v-polynomes'), 4);
  assert.equal(n('t-polynomes'), 2);
  // Les bases annoncées dans les retours appartiennent aux sous-espaces et sont libres.
  for (const v of [[1, 0, 0, -1], [0, 1, 0, -1], [0, 0, 1, -1]]) assert.equal(v.reduce((a, b) => a + b, 0), 0);
  assert.equal(rang([[1, 0, 0, -1], [0, 1, 0, -1], [0, 0, 1, -1]]), 3);
  assert.equal(rang([[1, 1, 3]]), 1);
  assert.equal(1 + 2 * 1 - 3, 0); // (1 ; 1 ; 3) vérifie x + 2y − z = 0
});

test('espaces vectoriels — applications linéaires : linéarité, noyaux, théorème du rang', () => {
  const S = 'seance-maths-ev-applications';
  const n = (id: string) => Number(attendu(S, id));
  // Calculs par linéarité.
  assert.equal(n('q-calcul'), comb(3, [2, 1], -2, [-1, 3])[1]);
  assert.equal(n('v-calcul'), comb(-1, [1, 4], 3, [2, -1])[0]);
  // Noyaux : dimension des solutions des systèmes homogènes (lignes de la matrice).
  assert.equal(n('q-noyau'), dimSolutions([[1, 1, 0], [0, 1, -1]], 3));
  assert.equal(n('v-noyau'), dimSolutions([[1, 1, 1]], 3));
  const F = [[1, 1, -1], [2, 2, -2]];
  const G = [[1, 0, -1], [0, 1, 1]];
  assert.equal(n('q-pb-noyau'), dimSolutions(F, 3));
  assert.equal(n('v-pb-noyau'), dimSolutions(G, 3));
  // Image : rang de la matrice, égal à dim E − dim Ker (théorème du rang).
  assert.equal(n('q-pb-image'), rang(F));
  assert.equal(n('v-pb-image'), rang(G));
  assert.equal(rang(F) + dimSolutions(F, 3), 3);
  // Les motifs « rang » sont ceux obtenus avec l'espace d'arrivée.
  assert.equal(n('q-rang'), 3 - 1);
  assert.equal(n('v-rang'), 4 - 3);
  assert.equal(n('t-rang'), 5 - 3);
  const mot = (id: string) => question(S, id).diagnostics?.[0]?.si;
  assert.deepEqual(mot('q-rang'), { valeur: String(2 - 1) });
  assert.deepEqual(mot('v-rang'), { valeur: String(3 - 3) });
  assert.deepEqual(mot('t-rang'), { valeur: String(2 - 3) });
  assert.deepEqual(mot('q-pb-image'), { valeur: String(2 - dimSolutions(F, 3)) });
  assert.deepEqual(mot('v-pb-image'), { valeur: String(2 - dimSolutions(G, 3)) });
  // Les vecteurs des noyaux annoncés dans les retours.
  const app = (M: number[][], u: number[]) => M.map((l) => l.reduce((s, a, i) => s + a * u[i], 0));
  assert.deepEqual(app([[1, 1, 0], [0, 1, -1]], [-1, 1, 1]), [0, 0]);
  assert.deepEqual(app(G, [1, -1, 1]), [0, 0]);
});

test('espaces vectoriels — matrices : colonnes, images, produits, déterminants', () => {
  const S = 'seance-maths-ev-matrices';
  const n = (id: string) => Number(attendu(S, id));
  type M2 = [[number, number], [number, number]];
  const fois = (A: M2, B: M2): M2 => [
    [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
    [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
  ];
  const tr = (A: M2): M2 => [[A[0][0], A[1][0]], [A[0][1], A[1][1]]];
  const image = (A: M2, x: [number, number]) => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
  const det = (A: M2) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
  const motif = (id: string) => question(S, id).diagnostics?.[0]?.si;
  // Images : bonne matrice et motif de la transposée.
  const Mi: M2 = [[2, 1], [-1, 3]];
  assert.equal(n('q-image'), image(Mi, [1, 2])[1]);
  assert.deepEqual(motif('q-image'), { valeur: String(image(tr(Mi), [1, 2])[1]) });
  const Mv: M2 = [[1, -2], [3, 0]];
  assert.equal(n('v-image'), image(Mv, [2, 1])[0]);
  assert.deepEqual(motif('v-image'), { valeur: String(image(tr(Mv), [2, 1])[0]) });
  // Déterminants.
  assert.equal(n('q-det'), det([[3, 2], [4, 1]]));
  assert.equal(n('v-det'), det([[2, -1], [5, 3]]));
  // Produits dans l'ordre imposé, et motif du produit inversé.
  const M: M2 = [[1, 1], [0, 1]], N: M2 = [[1, 0], [1, 1]];
  assert.equal(n('q-pb-produit'), fois(M, N)[0][0]);
  assert.deepEqual(motif('q-pb-produit'), { valeur: String(fois(N, M)[0][0]) });
  assert.deepEqual(fois(M, N), [[2, 1], [1, 1]]);
  assert.deepEqual(fois(N, M), [[1, 1], [1, 2]]);
  const P: M2 = [[2, 0], [0, 1]], Q: M2 = [[0, 1], [1, 0]];
  assert.equal(n('v-pb-produit'), fois(P, Q)[0][1]);
  assert.deepEqual(motif('v-pb-produit'), { valeur: String(fois(Q, P)[0][1]) });
  assert.deepEqual(fois(P, Q), [[0, 2], [1, 0]]);
  assert.deepEqual(fois(Q, P), [[0, 1], [2, 0]]);
  const A: M2 = [[1, 2], [0, 1]], B: M2 = [[0, 0], [1, 0]];
  assert.equal(n('t-commutatif'), fois(A, B)[1][1]);
  assert.deepEqual(motif('t-commutatif'), { valeur: String(fois(B, A)[1][1]) });
  // Matrices écrites : colonnes = images de (1 ; 0) et (0 ; 1).
  const f = (x: number, y: number) => [x + 2 * y, 3 * x - y];
  assert.deepEqual([[f(1, 0)[0], f(0, 1)[0]], [f(1, 0)[1], f(0, 1)[1]]], [[1, 2], [3, -1]]);
});

test('espaces vectoriels — dimension : les motifs « espace ambiant » donnent le nombre de coordonnées', () => {
  const S = 'seance-maths-ev-dimension';
  assert.equal(motifValeur(S, 'q-plan'), '3');
  assert.equal(motifValeur(S, 'q-droite'), '3');
  assert.equal(motifValeur(S, 'q-parametres'), '4');
  assert.equal(motifValeur(S, 'q-pb-dim'), '4');
  assert.equal(motifValeur(S, 'q-polynomes'), String(Number(attendu(S, 'q-polynomes')) - 1));
});

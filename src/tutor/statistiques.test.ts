/**
 * Chapitre « Statistique à deux variables » (phase E) : chaque réponse attendue et chaque motif d'erreur des séances
 * nuage, point moyen, covariance et corrélation est recalculé ici à partir des séries, indépendamment du texte.
 * (Le pilote M1-6 a son propre test : src/tutor/ajustement.test.ts.)
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { SERIES_NUAGE } from '@/content/seances/maths-statistiques-nuage';
import { correspond } from './diagnostic';
import type { Question } from './types';

function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
/** Valeur d'un nombre écrit « 9/4 », « -3/2 », « 5,5 ». */
function num(t: string): number {
  const s = t.replace(',', '.').replace('−', '-');
  if (s.includes('/')) {
    const [a, b] = s.split('/');
    return Number(a) / Number(b);
  }
  return Number(s);
}
function attendu(seanceId: string, id: string): number {
  const f = question(seanceId, id).format;
  assert.equal(f.kind, 'nombre', `${id} : format nombre attendu`);
  return num((f as { attendu: string }).attendu);
}
function motifs(seanceId: string, id: string): Record<string, number> {
  const q = question(seanceId, id);
  const r: Record<string, number> = {};
  for (const d of q.diagnostics ?? []) {
    if (!('valeur' in d.si)) continue;
    const v = (d.si as { valeur: string }).valeur;
    // Le motif doit être lu par le moteur et reconnu tel quel.
    assert.ok(correspond(q, v, d.si), `${id} : motif « ${v} » non reconnu par le moteur`);
    for (const h of d.hypotheses) r[h] = num(v);
  }
  return r;
}
const proche = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const moyenne = (v: number[], n?: number[]) => {
  const e = n ?? v.map(() => 1);
  return v.reduce((s, x, k) => s + x * e[k], 0) / e.reduce((s, x) => s + x, 0);
};
/** Moyenne des valeurs DISTINCTES (motif « non pondérée »). */
const nonPonderee = (v: number[]) => moyenne(v);
const milieu = (v: number[]) => (Math.min(...v) + Math.max(...v)) / 2;
function indicateurs(x: number[], y: number[], n?: number[]) {
  const e = n ?? x.map(() => 1);
  const N = e.reduce((s, v) => s + v, 0);
  const mx = moyenne(x, e);
  const my = moyenne(y, e);
  const sxy = x.reduce((s, v, k) => s + e[k] * v * y[k], 0);
  const cov = sxy / N - mx * my;
  const ecarts = x.reduce((s, v, k) => s + e[k] * (v - mx) * (y[k] - my), 0);
  return { N, mx, my, sxy, moyProduits: sxy / N, cov, ecarts };
}

test('statistiques — nuage de points : lectures, dénombrements, motifs « axes inversés »', () => {
  const S = 'seance-maths-statistiques-nuage';
  const [XE, YE] = SERIES_NUAGE.E;
  const [XF, YF] = SERIES_NUAGE.F;
  const lireY = (xs: readonly number[], ys: readonly number[], x: number) => ys[xs.indexOf(x)];
  const lireX = (xs: readonly number[], ys: readonly number[], y: number) => xs[ys.indexOf(y)];
  assert.equal(attendu(S, 'q-lire'), lireY(XE, YE, 4));
  assert.equal(motifs(S, 'q-lire').axes, lireX(XE, YE, 4), 'motif : abscisse du point d’ordonnée 4');
  assert.equal(attendu(S, 'v-lire'), lireY(XF, YF, 5));
  assert.equal(motifs(S, 'v-lire').axes, lireX(XF, YF, 5));
  assert.equal(attendu(S, 'q-pb-combien'), YE.filter((y) => y >= 6).length);
  assert.equal(attendu(S, 'q-pb-entre'), XE.filter((x, k) => x > 3 && YE[k] < 9).length);
  assert.equal(attendu(S, 'v-pb-combien'), YF.filter((y) => y <= 6).length);
  assert.equal(attendu(S, 'v-pb-entre'), XF.filter((x, k) => x >= 6 && YF[k] > 4).length);
  // Tendances annoncées : covariance de signe attendu ; nuage G dispersé, nuage H presque aligné.
  const r = (x: readonly number[], y: readonly number[]) => {
    const i = indicateurs([...x], [...y]);
    const vx = indicateurs([...x], [...x]).cov;
    const vy = indicateurs([...y], [...y]).cov;
    return i.cov / Math.sqrt(vx * vy);
  };
  assert.ok(r(XE, YE) > 0.9 && r(XF, YF) < -0.9, 'E monte, F descend');
  assert.ok(Math.abs(r(...SERIES_NUAGE.G)) < 0.3, 'G dispersé');
  assert.ok(r(...SERIES_NUAGE.H) < -0.95, 'H presque aligné');
  // Les figures montrent exactement les points des séries.
  const c = getSeance(S)!.contextes!.find((k) => k.id === 'c-e')!;
  const pts = c.figure!.elements.filter((e) => e.k === 'point').map((e) => (e as { en: [number, number] }).en);
  assert.deepEqual(pts, XE.map((x, k) => [x, YE[k]]));
});

test('statistiques — point moyen : moyennes pondérées, motifs « non pondérée » et « milieu »', () => {
  const S = 'seance-maths-statistiques-point-moyen';
  for (const [id, v] of [['q-calcul', [2, 5, 8, 9]], ['v-calcul', [1, 3, 4, 12]]] as const) {
    assert.ok(proche(attendu(S, id), moyenne([...v])), id);
    assert.ok(proche(motifs(S, id).milieu, milieu([...v])), `${id} : milieu`);
  }
  // c-p : (1 ; 4) ×2, (2 ; 4) ×1, (5 ; 7) ×1 ; c-q : (0 ; 10) ×3, (2 ; 7) ×1, (6 ; 2) ×1.
  const series = { p: { x: [1, 2, 5], y: [4, 4, 7], n: [2, 1, 1] }, q: { x: [0, 2, 6], y: [10, 7, 2], n: [3, 1, 1] } };
  for (const [k, ids] of [['p', ['q-pb-x', 'q-pb-y']], ['q', ['v-pb-x', 'v-pb-y']]] as const) {
    const s = series[k];
    for (const [id, v] of [[ids[0], s.x], [ids[1], s.y]] as const) {
      assert.ok(proche(attendu(S, id), moyenne(v, s.n)), id);
      const m = motifs(S, id);
      assert.ok(proche(m.ponderee, nonPonderee(v)), `${id} : non pondérée`);
      assert.ok(proche(m.milieu, milieu(v)), `${id} : milieu`);
      assert.ok(!proche(m.ponderee, attendu(S, id)) && !proche(m.milieu, attendu(S, id)), `${id} : motifs distincts`);
    }
  }
  // Droites par G.
  assert.equal(attendu(S, 'q-ordonnee'), 7 - 2 * 3);
  assert.equal(attendu(S, 'v-ordonnee'), 6 + 0.5 * 4);
  // Points moyens des questions de compréhension et du contrôle.
  assert.deepEqual([moyenne([1, 2, 6]), moyenne([1, 5, 3])], [3, 3]);
  assert.deepEqual([moyenne([0, 1, 5]), moyenne([2, 0, 1])], [2, 1]);
  assert.ok(1.5 * 2 + 2 !== 6);
  // Transferts.
  assert.equal(moyenne([2, 6], [3, 1]), 3);
  assert.equal(moyenne([20, 21, 22, 33]), 24);
});

test('statistiques — covariance : sommes, covariances, motifs « produit » et « division »', () => {
  const S = 'seance-maths-statistiques-covariance';
  const C = indicateurs([0, 1, 2, 3, 4], [1, 1, 2, 4, 7]);
  const D = indicateurs([1, 3, 5, 7, 9], [9, 8, 6, 3, 4]);
  assert.deepEqual([C.mx, C.my, D.mx, D.my], [2, 3, 5, 6], 'points moyens annoncés');
  assert.ok(proche(attendu(S, 'q-pb-produits'), C.moyProduits) && proche(motifs(S, 'q-pb-produits').division, C.sxy));
  assert.ok(proche(attendu(S, 'v-pb-produits'), D.moyProduits) && proche(motifs(S, 'v-pb-produits').division, D.sxy));
  const cas: [string, ReturnType<typeof indicateurs>][] = [
    ['q-pb-cov', C],
    ['v-pb-cov', D],
    ['q-calcul', indicateurs([1, 2, 3, 4], [2, 3, 5, 6])],
    ['v-calcul', indicateurs([2, 4, 6], [1, 3, 8])],
    ['q-effectifs', indicateurs([1, 5], [1, 5], [3, 1])],
    ['v-effectifs', indicateurs([0, 2], [4, 0], [3, 1])],
  ];
  for (const [id, I] of cas) {
    assert.ok(proche(attendu(S, id), I.cov), `${id} : covariance`);
    assert.ok(proche(I.cov, I.ecarts / I.N), `${id} : les deux formules concordent`);
    const m = motifs(S, id);
    assert.ok(proche(m.produit, I.moyProduits), `${id} : motif « produit »`);
    assert.ok(proche(m.division, I.ecarts), `${id} : motif « division »`);
    assert.ok(!proche(m.produit, I.cov) && !proche(m.division, I.cov) && !proche(m.produit, m.division), `${id} : motifs distincts`);
  }
  // Points moyens annoncés dans les énoncés avec effectifs.
  assert.deepEqual([cas[4][1].mx, cas[4][1].my, cas[5][1].mx, cas[5][1].my], [2, 2, 0.5, 3]);
  // Transferts.
  const T1 = indicateurs([0, 2, 4], [3, 3, 6]);
  assert.deepEqual([T1.mx, T1.my, T1.cov, T1.moyProduits], [2, 4, 2, 10]);
  const T2 = indicateurs([1, 3], [2, 6]);
  assert.deepEqual([T2.ecarts, T2.cov], [4, 2]);
});

test('statistiques — corrélation : coefficients, seuils, motif « variances »', () => {
  const S = 'seance-maths-statistiques-correlation';
  const cas: [string, number, number, number][] = [
    ['q-calcul', 6, 4, 16],
    ['v-calcul', -3, 1, 25],
    ['q-pb-r', -12, 9, 25],
    ['v-pb-r', 9, 4, 25],
  ];
  for (const [id, cov, vx, vy] of cas) {
    const r = cov / Math.sqrt(vx * vy);
    assert.ok(proche(attendu(S, id), r) && Math.abs(r) <= 1, `${id} : r`);
    assert.ok(proche(motifs(S, id).variances, cov / (vx * vy)), `${id} : motif « variances »`);
  }
  // Conclusions selon le seuil 0,87 de l'énoncé.
  assert.ok(Math.abs(attendu(S, 'q-pb-r')) < 0.87 && Math.abs(attendu(S, 'v-pb-r')) >= 0.87);
  // Transfert.
  assert.ok(proche(4 / Math.sqrt(4 * 9), 2 / 3) && proche(4 / (4 * 9), 1 / 9));
});

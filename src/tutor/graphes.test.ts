/**
 * Chapitre « Théorie des graphes » (phase E) : vocabulaire, matrice d'adjacence, chaînes eulériennes.
 * Chaque réponse est recalculée à partir des listes d'arêtes des figures (degrés, matrices, produits) ; l'existence
 * d'une chaîne ou d'un cycle eulérien est vérifiée par une recherche exhaustive, indépendante du théorème.
 * (Le pilote M1-5 Dijkstra a son propre test.)
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { ARETES_VOCABULAIRE } from '@/content/seances/maths-graphes-vocabulaire';
import { ARETES_MATRICE } from '@/content/seances/maths-graphes-matrice';
import { ARETES_EULER } from '@/content/seances/maths-graphes-euler';
import { correspond } from './diagnostic';
import type { Question } from './types';

type Aretes = [string, string][];

function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
function attendu(seanceId: string, id: string): number {
  const f = question(seanceId, id).format;
  assert.equal(f.kind, 'nombre', id);
  return Number((f as { attendu: string }).attendu);
}
function motif(seanceId: string, id: string, h: string): number {
  const q = question(seanceId, id);
  const d = (q.diagnostics ?? []).find((x) => 'valeur' in x.si && x.hypotheses.includes(h));
  assert.ok(d, `${id} : motif ${h} absent`);
  const v = (d!.si as { valeur: string }).valeur;
  assert.ok(correspond(q, v, d!.si), `${id} : motif non reconnu`);
  return Number(v);
}
function bonneChoix(seanceId: string, id: string): string {
  const f = question(seanceId, id).format;
  assert.equal(f.kind, 'choix');
  return (f as { choix: string[]; bonne: number }).choix[(f as { bonne: number }).bonne];
}
const sommetsDe = (a: Aretes) => [...new Set(a.flat())].sort();
const degre = (a: Aretes, s: string) => a.filter(([x, y]) => x === s || y === s).length;
function matrice(a: Aretes, ordre: string[], oriente = false): number[][] {
  const M = ordre.map(() => ordre.map(() => 0));
  for (const [x, y] of a) {
    M[ordre.indexOf(x)][ordre.indexOf(y)] = 1;
    if (!oriente) M[ordre.indexOf(y)][ordre.indexOf(x)] = 1;
  }
  return M;
}
const produit = (A: number[][], B: number[][]) => A.map((l) => B[0].map((_, j) => l.reduce((s, v, k) => s + v * B[k][j], 0)));
/** Recherche exhaustive d'une chaîne utilisant chaque arête une fois ; renvoie les couples (départ, arrivée) possibles. */
function chainesEuleriennes(a: Aretes): [string, string][] {
  const res: [string, string][] = [];
  const explore = (s: string, depart: string, restantes: number[]) => {
    if (restantes.length === 0) {
      res.push([depart, s]);
      return;
    }
    for (const k of restantes) {
      const [x, y] = a[k];
      if (x === s || y === s) explore(x === s ? y : x, depart, restantes.filter((r) => r !== k));
    }
  };
  for (const s of sommetsDe(a)) explore(s, s, a.map((_, k) => k));
  return res;
}

test('graphes — vocabulaire : degrés, lemme des poignées de mains, longueurs, motifs', () => {
  const S = 'seance-maths-graphes-vocabulaire';
  const { A, B, C } = ARETES_VOCABULAIRE;
  assert.equal(attendu(S, 'q-pb-degre'), degre(A, 'B'));
  assert.equal(attendu(S, 'v-pb-degre'), degre(B, 'T'));
  for (const a of [A, B]) assert.equal(sommetsDe(a).reduce((s, x) => s + degre(a, x), 0), 2 * a.length, 'lemme');
  // Chaînes : chaque arête existe ; longueur = arêtes, motif = sommets.
  const chaine = (a: Aretes, c: string[]) => {
    for (let k = 0; k + 1 < c.length; k++) assert.ok(a.some(([x, y]) => (x === c[k] && y === c[k + 1]) || (y === c[k] && x === c[k + 1])), `${c[k]}–${c[k + 1]}`);
    return c.length - 1;
  };
  const q = chaine(A, ['A', 'C', 'D', 'E']);
  assert.ok(attendu(S, 'q-pb-chaine') === q && motif(S, 'q-pb-chaine', 'longueur') === q + 1);
  const v = chaine(B, ['P', 'R', 'T', 'S', 'U']);
  assert.ok(attendu(S, 'v-pb-chaine') === v && motif(S, 'v-pb-chaine', 'longueur') === v + 1);
  // Nombre d'arêtes par les degrés, motif = somme des degrés.
  for (const [id, somme] of [['q-aretes', 6 * 3], ['v-aretes', 4 * 3 + 2 * 2], ['q-complet', 5 * 4], ['v-complet', 6 * 5]] as const) {
    assert.ok(attendu(S, id) === somme / 2 && motif(S, id, 'poignees') === somme, id);
  }
  // Graphe C non connexe : K et N dans deux composantes.
  const composante = (a: Aretes, s: string) => {
    const vus = new Set([s]);
    for (let ch = true; ch; ) {
      ch = false;
      for (const [x, y] of a) if (vus.has(x) !== vus.has(y)) { vus.add(x); vus.add(y); ch = true; }
    }
    return vus;
  };
  assert.ok(!composante(C, 'K').has('N'));
  assert.equal(3 + 3 + 2 + 2 + 1, 11, 'somme impaire annoncée');
});

test('graphes — matrice d’adjacence : matrices des énoncés, degrés, M², graphes orientés', () => {
  const S = 'seance-maths-graphes-matrice';
  const M = matrice(ARETES_MATRICE.M, ['A', 'B', 'C', 'D']);
  const N = matrice(ARETES_MATRICE.N, ['P', 'Q', 'R', 'S']);
  // Les matrices écrites dans les contextes sont celles des figures.
  const ecrite = (id: string) => {
    const t = getSeance(S)!.contextes!.find((c) => c.id === id)!.texte;
    const corps = t.slice(t.indexOf('{pmatrix}') + 9, t.indexOf('\\end'));
    return corps.split('\\\\').map((l) => l.split('&').map((x) => Number(x.trim())));
  };
  assert.deepEqual(ecrite('c-m'), M);
  assert.deepEqual(ecrite('c-n'), N);
  const ligne = (X: number[][], i: number) => X[i].reduce((s, v) => s + v, 0);
  assert.equal(attendu(S, 'q-pb-degre'), ligne(M, 2));
  assert.equal(attendu(S, 'v-pb-degre'), ligne(N, 0));
  const M2 = produit(M, M);
  const N2 = produit(N, N);
  assert.ok(attendu(S, 'q-pb-carre') === M2[0][0] && motif(S, 'q-pb-carre', 'carre') === M[0][0] ** 2);
  assert.ok(attendu(S, 'q-pb-chaines') === M2[1][3] && motif(S, 'q-pb-chaines', 'carre') === M[1][3] ** 2);
  assert.ok(attendu(S, 'v-pb-carre') === N2[0][0] && motif(S, 'v-pb-carre', 'carre') === N[0][0] ** 2);
  assert.ok(attendu(S, 'v-pb-chaines') === N2[3][1] && motif(S, 'v-pb-chaines', 'carre') === N[3][1] ** 2);
  // Orientés : ligne = départ.
  const O1 = matrice([['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'C']], ['A', 'B', 'C'], true);
  assert.ok(attendu(S, 'q-sens') === O1[1][0] && motif(S, 'q-sens', 'sens') === O1[0][1]);
  const O2 = matrice([['P', 'Q'], ['Q', 'R'], ['R', 'P']], ['P', 'Q', 'R'], true);
  assert.ok(attendu(S, 'v-sens') === O2[0][2] && motif(S, 'v-sens', 'sens') === O2[2][0]);
  // Transfert : deux sommets reliés.
  assert.equal(produit([[0, 1], [1, 0]], [[0, 1], [1, 0]])[0][0], 1);
});

test('graphes — chaînes eulériennes : degrés, existence par recherche exhaustive, arête à ajouter', () => {
  const S = 'seance-maths-graphes-euler';
  const { E, F } = ARETES_EULER;
  const impairs = (a: Aretes) => sommetsDe(a).filter((s) => degre(a, s) % 2 === 1);
  assert.equal(attendu(S, 'q-pb-impairs'), impairs(E).length);
  assert.equal(attendu(S, 'v-pb-impairs'), impairs(F).length);
  assert.deepEqual(impairs(E), ['A', 'C']);
  // G : des chaînes eulériennes, toutes de A à C (ou C à A), aucun cycle.
  const cE = chainesEuleriennes(E);
  assert.ok(cE.length > 0 && cE.every(([d, f]) => (d === 'A' && f === 'C') || (d === 'C' && f === 'A')));
  assert.match(bonneChoix(S, 'q-pb-conclusion'), /de A à C/);
  // H : un cycle eulérien existe ; le cycle cité est valide.
  assert.ok(chainesEuleriennes(F).some(([d, f]) => d === f));
  const cite = ['P', 'Q', 'R', 'S', 'T', 'R', 'P'];
  const utilisees = cite.slice(1).map((s, k) => F.findIndex(([x, y]) => (x === cite[k] && y === s) || (y === cite[k] && x === s)));
  assert.ok(utilisees.every((k) => k >= 0) && new Set(utilisees).size === F.length);
  // Ajouter A–C donne un cycle ; ajouter B–D non ; A et C ne sont pas déjà adjacents.
  assert.ok(!E.some(([x, y]) => (x === 'A' && y === 'C') || (x === 'C' && y === 'A')));
  assert.ok(chainesEuleriennes([...E, ['A', 'C']]).some(([d, f]) => d === f));
  assert.ok(!chainesEuleriennes([...E, ['B', 'D']]).some(([d, f]) => d === f));
  assert.equal(bonneChoix(S, 'q-ajout'), 'A–C');
  // Listes de degrés : nombre de sommets impairs.
  const nImp = (l: number[]) => l.filter((d) => d % 2).length;
  assert.deepEqual([nImp([2, 4, 3, 3, 2]), nImp([3, 3, 3, 3, 2]), nImp([1, 3, 2, 2])], [2, 4, 2]);
  // Deux triangles séparés : aucune chaîne eulérienne.
  assert.equal(chainesEuleriennes([['a', 'b'], ['b', 'c'], ['c', 'a'], ['d', 'e'], ['e', 'f'], ['f', 'd']]).length, 0);
});

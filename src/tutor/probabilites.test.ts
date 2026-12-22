/**
 * Chapitre « Probabilités » (phase E) : chaque réponse attendue et chaque motif d'erreur des cinq séances est
 * recalculé ici à partir des données des énoncés (effectifs, arbres, faces du dé, loi binomiale).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { correspond } from './diagnostic';
import type { Question } from './types';

function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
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
/** Motifs « valeur » d'une question, par hypothèse (liste, car une hypothèse peut avoir plusieurs motifs). */
function motifs(seanceId: string, id: string): Record<string, number[]> {
  const q = question(seanceId, id);
  const r: Record<string, number[]> = {};
  for (const d of q.diagnostics ?? []) {
    if (!('valeur' in d.si)) continue;
    const v = (d.si as { valeur: string }).valeur;
    assert.ok(correspond(q, v, d.si), `${id} : motif « ${v} » non reconnu par le moteur`);
    for (const h of d.hypotheses) (r[h] ??= []).push(num(v));
  }
  return r;
}
const proche = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const contient = (l: number[] | undefined, v: number) => !!l?.some((x) => proche(x, v));
/** Vérifie la réponse et que les motifs sont distincts d'elle. */
function verifier(S: string, id: string, juste: number, m: Record<string, number[]> = {}) {
  assert.ok(proche(attendu(S, id), juste), `${id} : attendu ${attendu(S, id)} ≠ ${juste}`);
  const got = motifs(S, id);
  for (const [h, vs] of Object.entries(m)) for (const v of vs) assert.ok(contient(got[h], v), `${id} : motif ${h} = ${v} absent`);
  for (const vs of Object.values(got)) for (const v of vs) assert.ok(!proche(v, juste), `${id} : un motif égale la bonne réponse`);
}

test('probabilités — conditionnelle : effectifs, produit, quotient, motifs inversion / intersection', () => {
  const S = 'seance-maths-probabilites-conditionnelle';
  // Lycée : 200 élèves, 120 F ; sportifs : 90 F + 40 G.
  verifier(S, 'q-pb-inter', 90 / 200, { intersection: [90 / 120] });
  verifier(S, 'q-pb-cond', 90 / 120, { inversion: [90 / 130], intersection: [90 / 200] });
  // Test : 500 personnes, 100 malades ; positifs : 80 M + 40 non M.
  verifier(S, 'v-pb-inter', 80 / 500, { intersection: [80 / 100] });
  verifier(S, 'v-pb-cond', 80 / 120, { inversion: [80 / 100], intersection: [80 / 500] });
  verifier(S, 'q-calcul', 0.6 * 0.5, { intersection: [0.5] });
  verifier(S, 'v-calcul', 0.3 * 0.6, { intersection: [0.6] });
  verifier(S, 'q-quotient', 0.1 / 0.4, { inversion: [0.1 / 0.2] });
  verifier(S, 'v-quotient', 0.2 / 0.25, { inversion: [0.2 / 0.5] });
});

test('probabilités — totales : chemins, somme, probabilité inverse, motifs pondération / branche', () => {
  const S = 'seance-maths-probabilites-totales';
  const tot = (p: number[], c: number[]) => p.reduce((s, x, k) => s + x * c[k], 0);
  verifier(S, 'q-calcul', tot([0.3, 0.7], [0.5, 0.2]), { ponderation: [0.7], branche: [0.15] });
  verifier(S, 'v-calcul', tot([0.8, 0.2], [0.25, 0.5]), { ponderation: [0.75], branche: [0.2] });
  const A = { p: [0.6, 0.4], c: [0.05, 0.1] };
  verifier(S, 'q-pb-chemin', 0.4 * 0.1);
  verifier(S, 'q-pb-total', tot(A.p, A.c), { ponderation: [0.15], branche: [0.03, 0.04] });
  verifier(S, 'q-pb-inverse', (0.6 * 0.05) / tot(A.p, A.c));
  const B = { p: [0.5, 0.3, 0.2], c: [0.02, 0.05, 0.1] };
  verifier(S, 'v-pb-chemin', 0.2 * 0.1);
  verifier(S, 'v-pb-total', tot(B.p, B.c), { ponderation: [0.17], branche: [0.5 * 0.02 + 0.3 * 0.05] });
  verifier(S, 'v-pb-inverse', (0.2 * 0.1) / tot(B.p, B.c));
  verifier(S, 'q-contraire', 0.7);
  verifier(S, 'v-contraire', 0.65);
  verifier(S, 'v-noeud', 1 - 0.2 - 0.5);
  // Transferts.
  assert.ok(proche(tot([0.6, 0.4], [0.1, 0.2]), 0.14) && proche(tot([0.5, 0.5], [0.5, 0.25]), 3 / 8));
});

test('probabilités — indépendance : produits, unions, tirages sans remise, motifs', () => {
  const S = 'seance-maths-probabilites-independance';
  verifier(S, 'q-calcul', 0.3 * 0.6, { incompatibles: [0] });
  verifier(S, 'v-calcul', 0.25 * 0.8, { incompatibles: [0] });
  verifier(S, 'q-pb-inter', (1 / 6) * (1 / 2));
  verifier(S, 'q-pb-union', 1 / 6 + 1 / 2 - 1 / 12, { incompatibles: [1 / 6 + 1 / 2] });
  // Urne 3 R / 2 N sans remise : énumération exhaustive des tirages ordonnés.
  const urne = ['R', 'R', 'R', 'N', 'N'];
  let rr = 0;
  let auMoinsUneR = 0;
  let total = 0;
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    if (i === j) continue;
    total++;
    if (urne[i] === 'R' && urne[j] === 'R') rr++;
    if (urne[i] === 'R' || urne[j] === 'R') auMoinsUneR++;
  }
  verifier(S, 'v-pb-inter', rr / total, { supposee: [(3 / 5) ** 2] });
  verifier(S, 'v-pb-union', auMoinsUneR / total, { supposee: [1 - (2 / 5) ** 2] });
  // Tests d'indépendance annoncés.
  assert.ok(proche(0.4 * 0.5, 0.2) && !proche(0.3 * 0.5, 0.1));
  // Transfert : 4 cartes dont 2 as, sans remise.
  assert.ok(proche((2 / 4) * (1 / 3), 1 / 6));
});

test('probabilités — variable aléatoire : lois recalculées sur les issues, espérance, variance, répartition', () => {
  const S = 'seance-maths-probabilites-variable-aleatoire';
  const loi = (valeurs: number[]) => {
    const m = new Map<number, number>();
    for (const v of valeurs) m.set(v, (m.get(v) ?? 0) + 1 / valeurs.length);
    return m;
  };
  const E = (l: Map<number, number>) => [...l].reduce((s, [x, p]) => s + p * x, 0);
  const E2 = (l: Map<number, number>) => [...l].reduce((s, [x, p]) => s + p * x * x, 0);
  // Dé : faces 1..6 → gain.
  const gain = (f: number) => (f === 6 ? 6 : f >= 4 ? 2 : -2);
  const X = loi([1, 2, 3, 4, 5, 6].map(gain));
  verifier(S, 'q-pb-loi', X.get(2)!);
  verifier(S, 'q-pb-esperance', E(X));
  verifier(S, 'q-pb-variance', E2(X) - E(X) ** 2, { variance: [E2(X)] });
  // Urne : 10, 5, 5, 0, 0.
  const Y = loi([10, 5, 5, 0, 0]);
  verifier(S, 'v-pb-loi', Y.get(5)!);
  verifier(S, 'v-pb-esperance', E(Y));
  verifier(S, 'v-pb-variance', E2(Y) - E(Y) ** 2, { variance: [E2(Y)] });
  verifier(S, 'q-completer', 1 - 0.1 - 0.3);
  verifier(S, 'v-completer', 1 - 0.35 - 0.4);
  // Transferts : X ∈ {0, 2} équiprobable ; F(2) pour 1/4, 1/4, 1/2.
  const T = loi([0, 2]);
  assert.ok(proche(E2(T) - E(T) ** 2, 1) && proche(E2(T), 2));
  assert.ok(proche(0.2 + 0.5, 0.7) && proche(0.25 + 0.5, 0.75));
});

test('probabilités — loi binomiale : P(X = k), au moins un, espérance, variance, motifs', () => {
  const S = 'seance-maths-probabilites-binomiale';
  const C = (n: number, k: number): number => (k === 0 || k === n ? 1 : C(n - 1, k - 1) + C(n - 1, k));
  const P = (n: number, p: number, k: number) => C(n, k) * p ** k * (1 - p) ** (n - k);
  verifier(S, 'q-pb-k', P(4, 1 / 3, 2), { coefficient: [(1 / 3) ** 2 * (2 / 3) ** 2] });
  verifier(S, 'q-pb-aumoins', 1 - P(4, 1 / 3, 0), { aumoins: [1 - (1 / 3) ** 4, 4 / 3] });
  verifier(S, 'v-pb-k', P(3, 1 / 4, 1), { coefficient: [(1 / 4) * (3 / 4) ** 2] });
  verifier(S, 'v-pb-aumoins', 1 - P(3, 1 / 4, 0), { aumoins: [1 - (1 / 4) ** 3, 3 / 4] });
  verifier(S, 'q-esperance', 20 * 0.15);
  verifier(S, 'v-esperance', 12 / 3);
  verifier(S, 'q-variance', 10 * 0.2 * 0.8);
  verifier(S, 'v-variance', 20 * 0.5 * 0.5);
  // La loi somme à 1 ; E = np recalculée par la définition.
  for (const [n, p] of [[4, 1 / 3], [3, 1 / 4]] as const) {
    const ks = Array.from({ length: n + 1 }, (_, k) => k);
    assert.ok(proche(ks.reduce((s, k) => s + P(n, p, k), 0), 1));
    assert.ok(proche(ks.reduce((s, k) => s + k * P(n, p, k), 0), n * p));
  }
  // Transferts.
  assert.ok(proche(P(3, 0.5, 1), 3 / 8) && proche(1 - (5 / 6) ** 3, 91 / 216));
});

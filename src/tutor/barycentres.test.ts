/**
 * Chapitre « Barycentres » (phase E) : barycentre de points pondérés, réduction de sommes, lignes de niveau.
 * Les réponses attendues sont recalculées ; les identités utilisées (réduction vectorielle, Leibniz, MA² ± MB²,
 * →MA·→MB) sont vérifiées numériquement sur des points tirés au hasard ; chaque motif d'erreur est reconnu.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { POINTS_BARYCENTRE } from '@/content/seances/maths-barycentres-points';
import { correspond } from './diagnostic';
import type { Question } from './types';

type P = [number, number];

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
  assert.notEqual(Number(v), attendu(seanceId, id), `${id} : le motif égale la bonne réponse`);
  return Number(v);
}
const proche = (a: number, b: number, m = '') => assert.ok(Math.abs(a - b) < 1e-9, `${m} : ${a} ≠ ${b}`);
const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const mul = (k: number, a: P): P => [k * a[0], k * a[1]];
const dot = (a: P, b: P) => a[0] * b[0] + a[1] * b[1];
const d2 = (a: P, b: P) => dot(sub(a, b), sub(a, b));
const bary = (pts: [P, number][]): P => {
  const s = pts.reduce((t, [, c]) => t + c, 0);
  return mul(1 / s, pts.reduce((t, [p, c]) => add(t, mul(c, p)), [0, 0] as P));
};
let graine = 7;
const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647) * 20 - 10;
const point = (): P => [alea(), alea()];

test('barycentres — points pondérés : coordonnées, positions, motifs', () => {
  const S = 'seance-maths-barycentres-points';
  for (const [cle, qx, qy] of [['A', 'q-pb-x', 'q-pb-y'], ['B', 'v-pb-x', 'v-pb-y']] as const) {
    const pts = POINTS_BARYCENTRE[cle].map(([, x, y, c]) => [[x, y] as P, c] as [P, number]);
    const G = bary(pts);
    // Relation de définition.
    const somme = pts.reduce((t, [p, c]) => add(t, mul(c, sub(p, G))), [0, 0] as P);
    proche(Math.hypot(...somme), 0, `${cle} : Σ α GA`);
    assert.equal(attendu(S, qx), G[0]);
    assert.equal(attendu(S, qy), G[1]);
    const n = pts.length;
    const sx = pts.reduce((t, [p, c]) => t + c * p[0], 0);
    const sy = pts.reduce((t, [p, c]) => t + c * p[1], 0);
    assert.equal(motif(S, qx, 'division'), sx / n);
    assert.equal(motif(S, qy, 'division'), sy / n);
  }
  // Deux points sur une droite : AG = β/(α+β) AB ; motif = α/(α+β) AB.
  for (const [id, a, b, ab] of [['q-position', 1, 3, 8], ['v-position', 2, 3, 10]] as const) {
    const G = bary([[[0, 0], a], [[ab, 0], b]]);
    assert.equal(attendu(S, id), G[0]);
    assert.equal(motif(S, id, 'cote'), (a / (a + b)) * ab);
  }
  // Transfert : abscisses 0 (1) et 10 (4) → 8.
  assert.equal(bary([[[0, 0], 1], [[10, 0], 4]])[0], 8);
  // Associativité : {(A,1),(B,1),(C,2)} = milieu de [IC] ; {(A,1),(B,2),(C,3)} = milieu de [HC].
  for (let k = 0; k < 5; k++) {
    const [A, B, C] = [point(), point(), point()];
    const I = bary([[A, 1], [B, 1]]);
    const G1 = bary([[A, 1], [B, 1], [C, 2]]);
    proche(d2(G1, mul(0.5, add(I, C))), 0, 'milieu IC');
    const H = bary([[A, 1], [B, 2]]);
    proche(d2(bary([[A, 1], [B, 2], [C, 3]]), mul(0.5, add(H, C))), 0, 'milieu HC');
  }
});

test('barycentres — réduction : facteur α+β+γ, vecteur constant, Leibniz', () => {
  const S = 'seance-maths-barycentres-reduction';
  // Identités sur des points aléatoires.
  for (let k = 0; k < 10; k++) {
    const [A, B, C, M] = [point(), point(), point(), point()];
    const [a, b, c] = [2, 3, -1];
    const G = bary([[A, a], [B, b], [C, c]]);
    const gauche = add(add(mul(a, sub(A, M)), mul(b, sub(B, M))), mul(c, sub(C, M)));
    proche(d2(gauche, mul(a + b + c, sub(G, M))), 0, 'réduction');
    // Somme nulle : MA + MB − 2MC = CA + CB pour tout M.
    const v = add(add(sub(A, M), sub(B, M)), mul(-2, sub(C, M)));
    proche(d2(v, add(sub(A, C), sub(B, C))), 0, 'constant');
    // Leibniz.
    const G2 = bary([[A, 1], [B, 2]]);
    proche(d2(M, A) + 2 * d2(M, B), 3 * d2(M, G2) + d2(G2, A) + 2 * d2(G2, B), 'Leibniz');
  }
  // Contextes : c-r AB = 6, (A,1),(B,2) ; c-s AB = 4, (A,3),(B,1).
  const contexte = (ab: number, a: number, b: number) => {
    const G = bary([[[0, 0], a], [[ab, 0], b]]);
    return { AG: G[0], GB: ab - G[0] };
  };
  const r = contexte(6, 1, 2);
  assert.deepEqual([r.AG, r.GB], [4, 2]);
  const s = contexte(4, 3, 1);
  assert.deepEqual([s.AG, s.GB], [1, 3]);
  assert.ok(attendu(S, 'q-pb-norme') === 3 * 3 && motif(S, 'q-pb-norme', 'facteur') === 3);
  assert.ok(attendu(S, 'v-pb-norme') === 4 * 2 && motif(S, 'v-pb-norme', 'facteur') === 2);
  assert.ok(attendu(S, 'q-pb-constant') === 2 * 6 && motif(S, 'q-pb-constant', 'nulle') === 0);
  assert.ok(attendu(S, 'v-pb-constant') === 3 * 4 && motif(S, 'v-pb-constant', 'nulle') === 0);
  assert.equal(attendu(S, 'q-pb-leibniz'), 1 * r.AG ** 2 + 2 * r.GB ** 2);
  assert.equal(attendu(S, 'v-pb-leibniz'), 3 * s.AG ** 2 + 1 * s.GB ** 2);
  assert.ok(attendu(S, 'q-centre') === 3 * 4 && motif(S, 'q-centre', 'facteur') === 4);
  assert.ok(attendu(S, 'v-centre') === 4 * 3 && motif(S, 'v-centre', 'facteur') === 3);
});

test('barycentres — lignes de niveau : identités, rayons, distances IH, cas particuliers', () => {
  const S = 'seance-maths-barycentres-lignes-niveau';
  for (let k = 0; k < 10; k++) {
    const [A, B, M] = [point(), point(), point()];
    const I = mul(0.5, add(A, B));
    const ab2 = d2(A, B);
    proche(d2(M, A) + d2(M, B), 2 * d2(M, I) + ab2 / 2, 'somme');
    proche(d2(M, A) - d2(M, B), 2 * dot(sub(M, I), sub(B, A)), 'différence');
    proche(dot(sub(A, M), sub(B, M)), d2(M, I) - ab2 / 4, 'produit scalaire');
  }
  // Rayon d'un cercle MI² = c ; IH = k / (2AB) pour la droite.
  const somme = (ab: number, k: number) => (k - ab ** 2 / 2) / 2;
  const scal = (ab: number, k: number) => k + ab ** 2 / 4;
  for (const [id, c] of [['q-pb-rayon', somme(4, 26)], ['v-pb-rayon', somme(6, 68)], ['q-pb-scalaire', scal(4, 12)], ['v-pb-scalaire', scal(6, 27)]] as const) {
    assert.equal(attendu(S, id), Math.sqrt(c), id);
    assert.equal(motif(S, id, 'racine'), c, id);
  }
  assert.equal(attendu(S, 'q-pb-droite'), 16 / (2 * 4));
  assert.equal(attendu(S, 'v-pb-droite'), 36 / (2 * 6));
  // Vérification directe : un point de la droite x = IH (A(−2;0), B(2;0)) vérifie MA² − MB² = 16.
  const M: P = [2, 5];
  assert.equal(d2(M, [-2, 0]) - d2(M, [2, 0]), 16);
  // Cas particuliers : vide (MI² = −2) et point (MI² = 0) ; v-pb-nature : MI² = 16.
  assert.equal(somme(4, 4), -2);
  assert.equal(scal(4, -4), 0);
  assert.equal(somme(6, 50), 16);
  // Exemple de la figure : MA² + MB² = 26 → rayon 3 ; MA² − MB² = 8 → x = 1.
  assert.equal(Math.sqrt(somme(4, 26)), 3);
  assert.equal(8 / (2 * 4), 1);
});

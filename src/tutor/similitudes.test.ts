/**
 * Chapitre « Similitudes planes » (phase E) : isométries, similitudes directes et indirectes, écriture complexe.
 * Composées de réflexions calculées en coordonnées ; images, centres et coefficients recalculés en complexes ;
 * aires par la formule du lacet ; chaque motif d'erreur est reconnu par le moteur.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { reflexion } from '@/content/seances/maths-similitudes-isometries';
import { TRIANGLE_SIMILITUDE } from '@/content/seances/maths-similitudes-directes-indirectes';
import { correspond } from './diagnostic';
import type { Question } from './types';

type C = [number, number];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const div = (a: C, b: C): C => {
  const n = b[0] ** 2 + b[1] ** 2;
  return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n];
};
const proche = (a: C, b: C, m = '') => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9, `${m} : ${a} ≠ ${b}`);
/** Lit '1+2i', '-i', '2', '-1-2i'. */
function lireC(t: string): C {
  const m = t.replace(/\s/g, '').match(/^([+-]?\d*\.?\d*)?(?:([+-]?\d*\.?\d*)i)?$/);
  assert.ok(m, t);
  if (!t.includes('i')) return [Number(t), 0];
  const re = t.match(/^([+-]?\d+(?:\.\d+)?)(?=[+-])/);
  const reste = re ? t.slice(re[1].length) : t;
  const im = reste.replace('i', '');
  return [re ? Number(re[1]) : 0, im === '' || im === '+' ? 1 : im === '-' ? -1 : Number(im)];
}

function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
function attendu(seanceId: string, id: string): string {
  const f = question(seanceId, id).format as { attendu?: string };
  assert.ok(f.attendu !== undefined, id);
  return f.attendu!;
}
function motif(seanceId: string, id: string, h: string): string {
  const q = question(seanceId, id);
  const d = (q.diagnostics ?? []).find((x) => 'valeur' in x.si && x.hypotheses.includes(h));
  assert.ok(d, `${id} : motif ${h} absent`);
  const v = (d!.si as { valeur: string }).valeur;
  assert.ok(correspond(q, v, d!.si), `${id} : motif non reconnu`);
  assert.notEqual(v, attendu(seanceId, id));
  return v;
}

test('similitudes — isométries : composée de deux réflexions (rotation 2θ, translation 2d)', () => {
  const S = 'seance-maths-similitudes-isometries';
  const deg = Math.PI / 180;
  for (const [id, theta] of [['q-pb-angle', 30], ['v-pb-angle', 40]] as const) {
    // Réflexion d'axe d'angle 0 puis d'axe d'angle θ : rotation d'angle 2θ, vérifiée sur un point.
    const M: C = [2.5, -1];
    const image = reflexion(theta * deg, reflexion(0, M));
    const rot: C = [Math.cos(2 * theta * deg), Math.sin(2 * theta * deg)];
    proche(image, mul(rot, M), id);
    assert.equal(Number(attendu(S, id)), 2 * theta);
    assert.equal(Number(motif(S, id, 'double')), theta);
  }
  // Axes parallèles y = 0 et y = d : (x, y) → (x, y + 2d).
  for (const [id, d] of [['q-pb-longueur', 3], ['v-pb-longueur', 5]] as const) {
    const M: C = [1, 0.7];
    const r1: C = [M[0], -M[1]];
    const r2: C = [r1[0], 2 * d - r1[1]];
    proche(sub(r2, M), [0, 2 * d], id);
    assert.equal(Number(attendu(S, id)), 2 * d);
    assert.equal(Number(motif(S, id, 'double')), d);
  }
  // Une réflexion change le signe des angles orientés (déterminant −1), une rotation non.
  const u: C = [1, 0];
  const v: C = [Math.cos(50 * deg), Math.sin(50 * deg)];
  const angle = (a: C, b: C) => Math.round(Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) / deg);
  assert.equal(angle(reflexion(0.3, u), reflexion(0.3, v)), -50);
});

test('similitudes — directes et indirectes : longueurs × k, aires × k², composées', () => {
  const S = 'seance-maths-similitudes-directes-indirectes';
  const aire = (p: C[]) => Math.abs(p.reduce((s, a, k) => s + (a[0] * p[(k + 1) % p.length][1] - p[(k + 1) % p.length][0] * a[1]), 0)) / 2;
  // Figure : z′ = 2iz ; aire 0,5 → 2.
  const img = TRIANGLE_SIMILITUDE.map((p) => mul([0, 2], p));
  assert.equal(aire(TRIANGLE_SIMILITUDE), 0.5);
  assert.equal(aire(img), 2);
  proche(img[0], [0, 2]);
  proche(img[1], [0, 4]);
  proche(img[2], [-2, 2]);
  // Contextes.
  assert.equal(Number(attendu(S, 'q-pb-longueur')), 3 * 2);
  assert.equal(Number(attendu(S, 'v-pb-longueur')), 2 * 5);
  assert.ok(Number(attendu(S, 'q-pb-aire')) === 5 * 9 && Number(motif(S, 'q-pb-aire', 'aire')) === 5 * 3);
  assert.ok(Number(attendu(S, 'v-pb-aire')) === 7 * 4 && Number(motif(S, 'v-pb-aire', 'aire')) === 7 * 2);
  assert.equal(Number(attendu(S, 'q-pb-angle')), 90);
  assert.equal(Number(attendu(S, 'v-pb-angle')), 60);
  // Composées : rapports multipliés (vérifié avec a = k e^{iθ}).
  const sim = (k: number, t: number): C => [k * Math.cos((t * Math.PI) / 180), k * Math.sin((t * Math.PI) / 180)];
  const c1 = mul(sim(3, 30), sim(2, 60));
  assert.ok(Math.abs(Math.hypot(...c1) - Number(attendu(S, 'q-composee'))) < 1e-9);
  const c2 = mul(sim(4, 45), sim(0.5, 45));
  assert.ok(Math.abs(Math.hypot(...c2) - Number(attendu(S, 'v-composee'))) < 1e-9);
});

test('similitudes — écriture complexe : centres, images, coefficients, écriture analytique', () => {
  const S = 'seance-maths-similitudes-ecriture-complexe';
  const centre = (a: C, b: C) => div(b, sub([1, 0], a));
  for (const [qc, qi, a, b] of [['q-pb-centre', 'q-pb-image', [0, 2], [5, 0]], ['v-pb-centre', 'v-pb-image', [1, -1], [0, 2]]] as [string, string, C, C][]) {
    const w = centre(a, b);
    proche(lireC(attendu(S, qc)), w, qc);
    proche(add(mul(a, w), b), w, `${qc} point fixe`);
    proche(lireC(motif(S, qc, 'centre')), div(b, sub(a, [1, 0])), qc);
    proche(lireC(attendu(S, qi)), add(mul(a, [1, 1]), b), qi);
    // Écriture analytique : image de (x, y) = (2, 3) comparée à la bonne réponse proposée.
    const f = question(S, qc === 'q-pb-centre' ? 'q-pb-analytique' : 'v-pb-analytique').format as { choix: string[]; bonne: number };
    const z = add(mul(a, [2, 3]), b);
    const texte = f.choix[f.bonne].replace(/x/g, '(2)').replace(/y/g, '(3)').replace(/−/g, '-');
    const [, ex, ey] = texte.match(/′ = (.*) et .*′ = (.*)$/)!;
    const val = (e: string) => Function(`return ${e.replace(/(\d|\))\s*\(/g, '$1*(')}`)() as number;
    proche([val(ex), val(ey)], z, `${qc} analytique`);
  }
  // Coefficient par deux points et leurs images ; motif = inverse.
  for (const [id, A, A2, B, B2] of [['q-coefficient', [0, 0], [1, 0], [1, 0], [1, 1]], ['v-coefficient', [0, 0], [2, 0], [1, 0], [2, -1]]] as [string, C, C, C, C][]) {
    const a = div(sub(B2, A2), sub(B, A));
    proche(lireC(attendu(S, id)), a, id);
    proche(lireC(motif(S, id, 'coefficient')), div(sub(B, A), sub(B2, A2)), id);
  }
  // Exemples des explications.
  proche(centre([1, 1], [2, 0]), [0, 2], 'exemple (1 + i)z + 2');
  proche(add(mul([1, 1], [1, 0]), [2, 0]), [3, 1], 'image de M sur la figure');
  proche(centre([3, 0], [4, 0]), [-2, 0], 'transfert 3z + 4');
  proche(centre([-1, 0], [4, 0]), [2, 0], 'symétrie −z + 4');
});

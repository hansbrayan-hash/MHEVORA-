/**
 * Chapitre « Coniques » (phase E) : foyer-directrice, bifocale, équations réduites, tangente, paramétrage.
 * (Le pilote M1-4 « éléments caractéristiques » a son propre test.) Les points cités sont vérifiés sur les
 * équations ; les distances aux foyers, les complétions de carrés, les pentes de tangentes (comparées à la pente
 * obtenue par dérivation implicite) et les points paramétrés sont recalculés ; chaque motif est reconnu.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { correspond } from './diagnostic';
import type { Question } from './types';

const num = (t: string) => {
  const [a, b] = t.split('/').map(Number);
  return b === undefined ? a : a / b;
};
const proche = (a: number, b: number, m = '') => assert.ok(Math.abs(a - b) < 1e-9, `${m} : ${a} ≠ ${b}`);
function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
function attendu(seanceId: string, id: string): number {
  const f = question(seanceId, id).format;
  assert.equal(f.kind, 'nombre', id);
  return num((f as { attendu: string }).attendu);
}
function motifs(seanceId: string, id: string, h: string): number[] {
  const q = question(seanceId, id);
  const ds = (q.diagnostics ?? []).filter((x) => 'valeur' in x.si && x.hypotheses.includes(h));
  assert.ok(ds.length, `${id} : motif ${h} absent`);
  return ds.map((d) => {
    const v = (d.si as { valeur: string }).valeur;
    assert.ok(correspond(q, v, d.si), `${id} : motif non reconnu`);
    assert.notEqual(num(v), attendu(seanceId, id));
    return num(v);
  });
}
const dist = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

test('coniques — foyer et directrice : e = MF/MH, MF = e × MH, sommet de parabole, figure', () => {
  const S = 'seance-maths-coniques-foyer-directrice';
  // Figure : M(0 ; √3) sur x²/4 + y²/3 = 1, F(1 ; 0), D : x = 4.
  const M: [number, number] = [0, Math.sqrt(3)];
  proche(M[0] ** 2 / 4 + M[1] ** 2 / 3, 1, 'M sur l’ellipse');
  proche(dist(M, [1, 0]) / (4 - M[0]), 1 / 2, 'e de la figure');
  // Tout point de l'ellipse vérifie MF = e × MH (définition).
  for (let t = 0; t < 6.28; t += 0.7) {
    const P: [number, number] = [2 * Math.cos(t), Math.sqrt(3) * Math.sin(t)];
    proche(dist(P, [1, 0]), 0.5 * (4 - P[0]), `t = ${t}`);
  }
  for (const [id, mf, mh] of [['q-pb-e', 3, 6], ['v-pb-e', 6, 4]] as const) {
    assert.equal(attendu(S, id), mf / mh);
    assert.deepEqual(motifs(S, id, 'inverse'), [mh / mf]);
  }
  for (const [id, e, mh] of [['q-pb-mf', 2, 1.5], ['v-pb-mf', 1 / 3, 9]] as const) {
    proche(attendu(S, id), e * mh, id);
    proche(motifs(S, id, 'inverse')[0], mh / e, id);
  }
  assert.equal(attendu(S, 'q-pb-sommet'), (3 + -1) / 2);
  assert.equal(attendu(S, 'v-pb-sommet'), (5 + 1) / 2);
});

test('coniques — bifocale : sommes et différences des distances aux foyers', () => {
  const S = 'seance-maths-coniques-bifocale';
  // Figure : M(3 ; 2,4) sur x²/25 + y²/9 = 1.
  proche(9 / 25 + 2.4 ** 2 / 9, 1);
  proche(dist([3, 2.4], [4, 0]) + dist([3, 2.4], [-4, 0]), 10, 'figure');
  // Ellipses : MF + MF′ = 2a vérifié sur des points ; motifs a et 2c.
  for (const [qs, qa, a, b, mf] of [['q-pb-somme', 'q-pb-autre', 5, 3, 3], ['v-pb-somme', 'v-pb-autre', 13, 5, 8]] as const) {
    const c = Math.sqrt(a * a - b * b);
    for (let t = 0.3; t < 6.28; t += 1.1) {
      const P: [number, number] = [a * Math.cos(t), b * Math.sin(t)];
      proche(dist(P, [c, 0]) + dist(P, [-c, 0]), 2 * a, `${qs} t = ${t}`);
    }
    assert.equal(attendu(S, qs), 2 * a);
    assert.deepEqual(motifs(S, qs, 'deux-a').sort((x, y) => x - y), [a, 2 * c].sort((x, y) => x - y));
    assert.equal(attendu(S, qa), 2 * a - mf);
    assert.deepEqual(motifs(S, qa, 'deux-a'), [a - mf]);
  }
  // Hyperboles : M sur la branche proche de F′ avec MF donné ; le point existe.
  for (const [qd, qh, a, b, mf] of [['q-pb-distance', 'q-pb-hyper', 3, 4, 10], ['v-pb-distance', 'v-pb-hyper', 4, 3, 11]] as const) {
    const c = Math.sqrt(a * a + b * b);
    assert.equal(attendu(S, qd), 2 * c);
    const mf2 = mf - 2 * a;
    assert.equal(attendu(S, qh), mf2);
    // Point de la branche gauche (x < 0) : MF − MF′ = 2a ; on le reconstruit (x = −a²/c × … ) et on vérifie MF.
    const x = -(mf * mf - mf2 * mf2) / (4 * c);
    const y2 = b * b * (x * x / (a * a) - 1);
    assert.ok(x <= -a && y2 >= 0, `${qh} : point inexistant`);
    proche(dist([x, Math.sqrt(y2)], [c, 0]), mf, `${qh} MF`);
    proche(dist([x, Math.sqrt(y2)], [-c, 0]), mf2, `${qh} MF′`);
    assert.deepEqual(motifs(S, qh, 'somme'), [2 * a - mf]);
    assert.deepEqual(motifs(S, qh, 'deux-a'), [mf - a]);
  }
});

test('coniques — équations réduites : complétion des carrés, centres, demi-axes', () => {
  const S = 'seance-maths-coniques-equations-reduites';
  const egal = (f: (x: number, y: number) => number, g: (x: number, y: number) => number, m: string) => {
    for (const [x, y] of [[0, 0], [1, 2], [-3, 0.5], [2.5, -4]]) proche(f(x, y), g(x, y), m);
  };
  // c-c : x² + 4y² − 2x + 16y + 13 = (x − 1)² + 4(y + 2)² − 4.
  egal((x, y) => x * x + 4 * y * y - 2 * x + 16 * y + 13, (x, y) => (x - 1) ** 2 + 4 * (y + 2) ** 2 - 4, 'c-c');
  assert.equal(attendu(S, 'q-pb-constante'), 4);
  assert.deepEqual(motifs(S, 'q-pb-constante', 'carre'), [-13]);
  assert.equal(attendu(S, 'q-pb-centre'), -2);
  assert.equal(attendu(S, 'q-pb-a'), Math.sqrt(4 / 1));
  // c-d : 9x² − 4y² + 36x + 8y − 4 = 9(x + 2)² − 4(y − 1)² − 36.
  egal((x, y) => 9 * x * x - 4 * y * y + 36 * x + 8 * y - 4, (x, y) => 9 * (x + 2) ** 2 - 4 * (y - 1) ** 2 - 36, 'c-d');
  assert.equal(attendu(S, 'v-pb-constante'), 36);
  assert.deepEqual(motifs(S, 'v-pb-constante', 'carre'), [4]);
  assert.equal(attendu(S, 'v-pb-centre'), -2);
  assert.equal(attendu(S, 'v-pb-a'), Math.sqrt(36 / 9));
  // Exemple du cours (figure) : x² − 4y² − 2x − 8y − 7 = (x − 1)² − 4(y + 1)² − 4.
  egal((x, y) => x * x - 4 * y * y - 2 * x - 8 * y - 7, (x, y) => (x - 1) ** 2 - 4 * (y + 1) ** 2 - 4, 'figure');
  // Choix : 2y² + 12y = 2(y + 3)² − 18 ; x² − 6x = (x − 3)² − 9.
  egal((_, y) => 2 * y * y + 12 * y, (_, y) => 2 * (y + 3) ** 2 - 18, 'v-carre');
  egal((x) => x * x - 6 * x, (x) => (x - 3) ** 2 - 9, 'q-carre');
});

test('coniques — tangente : pentes par dédoublement comparées à la dérivation implicite', () => {
  const S = 'seance-maths-coniques-tangente';
  // Pente de la tangente en (x0, y0) à Ax² + By² = 1 : −A x0 / (B y0) ; à y² = 2px : p / y0.
  const penteQuad = (A: number, B: number, x0: number, y0: number) => {
    proche(A * x0 * x0 + B * y0 * y0, 1, 'point sur la courbe');
    return (-A * x0) / (B * y0);
  };
  for (const [id, a2, b2, x0, y0] of [['q-pb-pente', 18, 2, 3, 1], ['v-pb-pente', 12, 4, 3, 1]] as const) {
    const m = penteQuad(1 / a2, 1 / b2, x0, y0);
    proche(attendu(S, id), m, id);
    proche(motifs(S, id, 'signe')[0], -m, id);
    // Ordonnée à l'origine : y = (1 − x x0 / a²) × b² / y0 pour x = 0.
    const ordo = b2 / y0;
    const idO = id.replace('pente', 'ordonnee');
    proche(attendu(S, idO), ordo, idO);
    proche(motifs(S, idO, 'signe')[0], -ordo, idO);
    // La tangente ne recoupe pas l'ellipse : une seule racine double.
    const f = (x: number) => (x * x) / a2 + (ordo + m * x) ** 2 / b2 - 1;
    proche(f(x0), 0, 'contact');
    assert.ok(f(x0 + 0.5) > 0 && f(x0 - 0.5) > 0, `${id} : la droite coupe l’ellipse`);
  }
  for (const [id, a2, b2, x0, y0] of [['q-hyper', 4, 3, 4, 3], ['v-hyper', 9, 4, 5, 8 / 3]] as const) {
    const m = penteQuad(1 / a2, -1 / b2, x0, y0);
    proche(attendu(S, id), m, id);
    proche(motifs(S, id, 'signe')[0], -m, id);
  }
  for (const [id, deuxP, x0, y0] of [['q-parabole', 4, 1, 2], ['v-parabole', 8, 8, 8]] as const) {
    proche(y0 * y0, deuxP * x0, 'point sur la parabole');
    const p = deuxP / 2;
    proche(attendu(S, id), p / y0, id);
    proche(motifs(S, id, 'deux-p')[0], (2 * p) / y0, id);
  }
  // Figure : x²/4 + y²/3 = 1 en (1 ; 1,5), tangente de pente −1/2 et d'ordonnée 2.
  proche(penteQuad(1 / 4, 1 / 3, 1, 1.5), -1 / 2, 'figure');
});

test('coniques — représentation paramétrique : points calculés et vérifiés, droite du point π/4', () => {
  const S = 'seance-maths-coniques-parametrique';
  for (const [qx, qy, a, b] of [['q-pb-x', 'q-pb-y', 5, 3], ['v-pb-x', 'v-pb-y', 6, 2]] as const) {
    proche(attendu(S, qx), a * Math.cos(Math.PI / 3), qx);
    proche(motifs(S, qx, 'axes')[0], b * Math.cos(Math.PI / 3), qx);
    proche(attendu(S, qy), b * Math.sin(Math.PI / 6), qy);
    proche(motifs(S, qy, 'axes')[0], a * Math.sin(Math.PI / 6), qy);
    for (let t = 0; t < 6.28; t += 0.9) proche((a * Math.cos(t)) ** 2 / (a * a) + (b * Math.sin(t)) ** 2 / (b * b), 1);
    // Point de paramètre π/4 : y/x = b/a.
    const t = Math.PI / 4;
    proche((b * Math.sin(t)) / (a * Math.cos(t)), b / a, 'pente du point π/4');
  }
  assert.match((question(S, 'q-pb-polaire').format as { choix: string[] }).choix[0], /3\/5/);
  assert.match((question(S, 'v-pb-polaire').format as { choix: string[] }).choix[0], /x\/3/);
  // Hyperbole et parabole paramétrées.
  for (let t = -1.2; t < 1.2; t += 0.4) {
    proche((3 / Math.cos(t)) ** 2 / 9 - (2 * Math.tan(t)) ** 2 / 4, 1, 'hyperbole');
    proche(t * t, 4 * (t * t / 4), 'parabole y² = 4x');
  }
});

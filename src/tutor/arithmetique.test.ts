import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import type { Question } from './types';

/**
 * Séances d'arithmétique de la phase E : chaque réponse attendue est RECALCULÉE ici par une méthode indépendante
 * (boucles sur les entiers, algorithme d'Euclide, restes), et chaque motif de diagnostic doit bien correspondre à
 * l'erreur décrite. Le contenu reste à relire par un enseignant : ces tests vérifient les calculs, pas la pédagogie.
 */

function question(seanceId: string, id: string): Question {
  const q = getSeance(seanceId)?.questions.find((x) => x.id === id);
  assert.ok(q, `${seanceId}.${id} introuvable`);
  return q!;
}
function attendu(seanceId: string, id: string): string {
  const f = question(seanceId, id).format;
  if (f.kind === 'nombre' || f.kind === 'expression') return f.attendu;
  if (f.kind === 'choix') return f.choix[f.bonne];
  throw new Error(`${id} : format ${f.kind}`);
}

const diviseurs = (n: number) => Array.from({ length: 2 * Math.abs(n) + 1 }, (_, k) => k - Math.abs(n)).filter((d) => d !== 0 && n % d === 0);
const positifs = (n: number) => diviseurs(n).filter((d) => d > 0);
/** Entiers n de [−200 ; 200] tels que p(n) divise q(n) (p(n) ≠ 0). */
const solutions = (p: (n: number) => number, q: (n: number) => number) => Array.from({ length: 401 }, (_, k) => k - 200).filter((n) => p(n) !== 0 && q(n) % p(n) === 0);

test('arithmétique — divisibilité : diviseurs comptés, problèmes résolus par balayage', () => {
  const D = 'seance-maths-arith-divisibilite';
  for (const [id, n] of [['q-compter', 12], ['v-compter', -20], ['t-premier', 7]] as const) {
    assert.equal(attendu(D, id), String(diviseurs(n).length), id);
    // Le diagnostic « diviseurs positifs seulement » vise exactement la moitié.
    const diag = question(D, id).diagnostics?.find((d) => 'valeur' in d.si);
    assert.equal(diag && 'valeur' in diag.si ? diag.si.valeur : null, String(positifs(n).length), `${id} : motif`);
  }
  const p1 = solutions((n) => n + 2, (n) => 3 * n + 11);
  assert.deepEqual(p1, [-7, -3, -1, 3]);
  assert.equal(attendu(D, 'q-pb-nombre'), String(p1.length));
  assert.equal(attendu(D, 'q-pb-plus-petit'), String(Math.min(...p1)));
  const p2 = solutions((n) => n - 1, (n) => 2 * n + 5);
  assert.deepEqual(p2, [-6, 0, 2, 8]);
  assert.equal(attendu(D, 'v-pb-nombre'), String(p2.length));
  assert.equal(attendu(D, 'v-pb-plus-petit'), String(Math.min(...p2)));
  // Motifs « diviseurs positifs seulement » : plus petite solution quand le diviseur est positif.
  assert.equal(String(Math.min(...p1.filter((n) => n + 2 > 0))), '-1');
  assert.equal(String(Math.min(...p2.filter((n) => n - 1 > 0))), '2');
  assert.equal(attendu(D, 't-multiple'), String(-56 / 8));
  // Combinaisons : (2n + 7) − 2(n + 3) = 1 et (3n + 5) − 3(n + 1) = 2 pour tout n.
  for (let n = -5; n <= 5; n++) {
    assert.equal(2 * n + 7 - 2 * (n + 3), 1);
    assert.equal(3 * n + 5 - 3 * (n + 1), 2);
  }
  assert.equal(attendu(D, 'v-reconnaitre'), '4');
  assert.ok(diviseurs(-18).includes(-6) && diviseurs(-18).includes(9) && !diviseurs(-18).includes(4));
});

/** Division euclidienne exacte (reste entre 0 et |b| − 1), indépendante du `%` de JavaScript. */
const division = (a: number, b: number) => {
  const q = Math.floor(a / Math.abs(b)) * Math.sign(b);
  return { q, r: a - b * q };
};

test('arithmétique — division euclidienne : quotients et restes recalculés, motifs = reste négatif ou trop grand', () => {
  const D = 'seance-maths-arith-division-euclidienne';
  assert.equal(attendu(D, 'q-quotient'), String(division(2026, 7).q));
  assert.equal(attendu(D, 'v-quotient'), String(division(1000, 13).q));
  assert.equal(attendu(D, 'q-reste-negatif'), String(division(-23, 4).r));
  assert.equal(attendu(D, 'v-reste-negatif'), String(division(-50, 7).r));
  assert.equal(attendu(D, 't-quotient-negatif'), String(division(-7, 3).q));
  assert.equal(attendu(D, 't-reste-trop-grand'), String(division(83, 9).r));
  assert.equal(attendu(D, 'q-pb-reste'), String(division(100, 7).r));
  assert.equal(attendu(D, 'v-pb-reste'), String(division(50, 24).r));
  // Motifs : reste « tronqué » de JavaScript (négatif) et reste avec un paquet de moins (trop grand).
  assert.equal(String(-23 % 4), '-3');
  assert.equal(String(-50 % 7), '-1');
  assert.equal(String(Math.trunc(-7 / 3)), '-2');
  assert.equal(83 - 9 * 8, 11);
  assert.equal(100 - 7 * 13, 9);
  assert.equal(50 - 24 * 1, 26);
  // Problèmes : jour dans 100 jours depuis lundi, heure dans 50 h depuis 9 h, jour dans 30 jours depuis vendredi.
  const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  assert.equal(attendu(D, 'q-pb-jour'), JOURS[division(100, 7).r]);
  assert.equal(attendu(D, 'v-pb-heure'), `${division(9 + 50, 24).r} h`);
  assert.equal(attendu(D, 'q-pb-jour-bis'), JOURS[division(4 + 30, 7).r]);
  // Les égalités proposées sont toutes justes en calcul : seule la condition sur le reste les départage.
  assert.ok(47 === 5 * 9 + 2 && 47 === 5 * 8 + 7 && 47 === 5 * 10 - 3 && 47 === 4 * 10 + 7);
  assert.ok(60 === 8 * 7 + 4 && 60 === 8 * 6 + 12 && 60 === 8 * 8 - 4);
});

test('arithmétique — numération : conversions recalculées ; motifs = restes à l’envers ou poids doublés', () => {
  const D = 'seance-maths-arith-numeration';
  const versBase = (n: number, b: number) => n.toString(b);
  const depuis = (t: string, b: number) => parseInt(t, b);
  const miroir = (t: string) => String(Number([...t].reverse().join('')));
  for (const [id, n] of [['q-vers-binaire', 38], ['v-vers-binaire', 52], ['t-restes', 13]] as const) {
    assert.equal(attendu(D, id), versBase(n, 2), id);
    const diag = question(D, id).diagnostics!.find((d) => 'valeur' in d.si)!.si as { valeur: string };
    assert.equal(diag.valeur, miroir(versBase(n, 2)), `${id} : motif = restes lus à l’envers`);
  }
  for (const [id, t, b] of [['q-vers-decimal', '110011', 2], ['v-vers-decimal', '101101', 2], ['t-poids', '1110', 2], ['q-base-5', '243', 5], ['v-base-3', '2101', 3], ['v-poids', '10000', 2]] as const) {
    assert.equal(attendu(D, id), String(depuis(t, b)), id);
    const diag = question(D, id).diagnostics!.find((d) => 'valeur' in d.si)!.si as { valeur: string };
    assert.equal(diag.valeur, String(depuis(t, b) * b), `${id} : motif = poids décalés (× ${b})`);
  }
  assert.equal(attendu(D, 'q-poids'), '8');
  assert.equal(attendu(D, 'q-etape'), versBase(26, 2));
  assert.equal(attendu(D, 'v-etape'), versBase(22, 2));
  // Restes successifs annoncés dans les énoncés.
  const restes = (n: number) => { const r: number[] = []; for (; n > 0; n = Math.floor(n / 2)) r.push(n % 2); return r; };
  assert.deepEqual(restes(26), [0, 1, 0, 1, 1]);
  assert.deepEqual(restes(22), [0, 1, 1, 0, 1]);
  // Le piège de q-methode : écrire 4 → 100 et 5 → 101 donne 100101₂ = 37, pas 45.
  assert.equal(depuis('100101', 2), 37);
});

/** aᵏ modulo n par exponentiation rapide (BigInt : aucun dépassement). */
const puissanceMod = (a: number, k: number, n: number) => {
  let r = 1n, b = BigInt(a) % BigInt(n), e = BigInt(k);
  const m = BigInt(n);
  for (; e > 0n; e >>= 1n, b = (b * b) % m) if (e & 1n) r = (r * b) % m;
  return Number(r);
};
const mod = (a: number, n: number) => ((a % n) + n) % n;

test('arithmétique — congruences : restes recalculés ; motif = exposant réduit modulo n ; division abusive', () => {
  const D = 'seance-maths-arith-congruences';
  assert.equal(attendu(D, 'q-somme'), String(mod(17 * 23 + 41, 5)));
  assert.equal(attendu(D, 'v-somme'), String(mod(29 * 31 - 8, 6)));
  for (const [id, a, k, n] of [['q-puissance', 2, 100, 7], ['v-puissance', 3, 50, 7], ['t-exposant', 2, 50, 5]] as const) {
    assert.equal(attendu(D, id), String(puissanceMod(a, k, n)), id);
    const diag = question(D, id).diagnostics!.find((d) => 'valeur' in d.si)!.si as { valeur: string };
    assert.equal(diag.valeur, String(puissanceMod(a, mod(k, n), n)), `${id} : motif = exposant réduit modulo ${n}`);
    assert.notEqual(diag.valeur, attendu(D, id), `${id} : le motif doit différer de la bonne réponse`);
  }
  // Disjonction des restes : n³ − n ≡ 0 [3] et n⁵ − n ≡ 0 [5] dans tous les cas.
  assert.ok([0, 1, 2].every((r) => mod(r ** 3 - r, 3) === 0));
  assert.ok([0, 1, 2, 3, 4].every((r) => mod(r ** 5 - r, 5) === 0));
  assert.equal(attendu(D, 'q-pb-calcul'), String(mod(2 ** 3 - 2, 3)));
  assert.equal(attendu(D, 'v-pb-calcul'), String(mod(2 ** 5 - 2, 5)));
  // Division : solutions perdues.
  const sols = (a: number, b: number, n: number) => Array.from({ length: n }, (_, x) => x).filter((x) => mod(a * x - b, n) === 0);
  assert.deepEqual(sols(4, 8, 12), [2, 5, 8, 11]);
  assert.deepEqual(sols(6, 6, 9), [1, 4, 7]);
  assert.equal(attendu(D, 't-division'), String(sols(3, 3, 6).length));
  // Reconnaître : 38 ≡ 3 [7] ; −2 ≡ 4 [6].
  assert.equal(mod(38, 7), 3);
  assert.equal(mod(-2, 6), 4);
  assert.ok(mod(-4, 7) !== 4 && mod(15, 4) !== 0 && mod(-4, 6) !== 4 && mod(24, 6) !== 4);
});

const pgcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : pgcd(b, a % b));
/** Lignes de l'algorithme d'Euclide : [a, b, q, r]. */
const euclide = (a: number, b: number) => {
  const l: [number, number, number, number][] = [];
  for (; b !== 0; [a, b] = [b, a % b]) l.push([a, b, Math.floor(a / b), a % b]);
  return l;
};

test('arithmétique — PGCD et PPCM : recalculés ; motifs = dernier quotient, reste nul, produit', () => {
  const D = 'seance-maths-arith-pgcd';
  for (const [id, a, b] of [['q-etape', 1071, 462], ['v-etape', 480, 135], ['q-pgcd', 391, 299], ['v-pgcd', 1001, 455], ['t-dernier-reste', 208, 117], ['q-pb-cote', 360, 252], ['v-pb-bouquets', 84, 120]] as const) {
    assert.equal(attendu(D, id), String(pgcd(a, b)), id);
    const dernierQuotient = String(euclide(a, b).at(-1)![2]);
    for (const d of question(D, id).diagnostics ?? []) if ('valeur' in d.si) assert.ok([dernierQuotient, '0'].includes(d.si.valeur), `${id} : motif ${d.si.valeur}`);
  }
  // Étapes écrites dans les énoncés.
  assert.deepEqual(euclide(1071, 462), [[1071, 462, 2, 147], [462, 147, 3, 21], [147, 21, 7, 0]]);
  assert.deepEqual(euclide(480, 135), [[480, 135, 3, 75], [135, 75, 1, 60], [75, 60, 1, 15], [60, 15, 4, 0]]);
  const ppcm = (a: number, b: number) => (a * b) / pgcd(a, b);
  for (const [id, a, b] of [['q-ppcm', 391, 299], ['v-ppcm', 84, 120], ['t-ppcm', 12, 18]] as const) {
    assert.equal(attendu(D, id), String(ppcm(a, b)), id);
    const diag = question(D, id).diagnostics!.find((d) => 'valeur' in d.si)!.si as { valeur: string };
    assert.equal(diag.valeur, String(a * b), `${id} : motif = produit`);
  }
  assert.equal(attendu(D, 'q-pb-nombre'), String((360 / 36) * (252 / 36)));
  assert.equal(attendu(D, 'v-pb-fleurs'), String(84 / 12 + 120 / 12));
  assert.equal(pgcd(221, 323), 17);
});

test('arithmétique — Bézout et Gauss : égalités, coefficients et conclusions recalculés', () => {
  const D = 'seance-maths-arith-bezout-gauss';
  // Égalités écrites dans les énoncés.
  assert.equal(7 * 3 + 5 * -4, 1);
  assert.equal(9 * 4 + 7 * -5, 1);
  assert.equal(3 * 4 + 5 * -2, 2);
  assert.equal(4 * 5 + 9 * -2, 2);
  assert.equal(5 * 4 + 3 * -6, 2);
  for (const [a, b] of [[3, 5], [4, 9], [5, 3]]) assert.equal(pgcd(a, b), 1, 'le PGCD vaut 1, pas 2');
  // Coefficients : unique u dans l'intervalle annoncé.
  const us = (a: number, b: number, de: number, a_: number) => Array.from({ length: a_ - de + 1 }, (_, k) => de + k).filter((u) => (1 - a * u) % b === 0);
  assert.deepEqual(us(17, 5, -4, 0), [Number(attendu(D, 'q-remonter'))]);
  assert.deepEqual(us(23, 7, -7, 0), [Number(attendu(D, 'v-remonter'))]);
  assert.deepEqual(euclide(17, 5).map((l) => l.slice(2)), [[3, 2], [2, 1], [2, 0]]);
  assert.deepEqual(euclide(23, 7).map((l) => l.slice(2)), [[3, 2], [3, 1], [2, 0]]);
  // Gauss : plus petit n > 0 tel que 9 | 4n, 8 | 5n ; contre-exemples ; conclusion « 3 divise c ».
  const plusPetit = (a: number, b: number) => Array.from({ length: 100 }, (_, k) => k + 1).find((n) => (b * n) % a === 0)!;
  assert.equal(attendu(D, 'q-pb-n'), String(plusPetit(9, 4)));
  assert.equal(attendu(D, 'v-pb-n'), String(plusPetit(8, 5)));
  assert.ok((4 * 3) % 6 === 0 && 3 % 6 !== 0);
  assert.ok((15 * 2) % 10 === 0 && 2 % 10 !== 0);
  const cs = Array.from({ length: 60 }, (_, k) => k + 1).filter((c) => (4 * c) % 6 === 0);
  assert.ok(cs.every((c) => c % 3 === 0) && cs.some((c) => c % 6 !== 0), '6 | 4c ⇔ 3 | c');
});

const estPremier = (n: number) => n >= 2 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, k) => k + 2).every((d) => n % d !== 0);
const plusPetitDiviseurPremier = (n: number) => Array.from({ length: n - 1 }, (_, k) => k + 2).find((d) => n % d === 0 && estPremier(d))!;

test('arithmétique — nombres premiers : primalité, plus petits diviseurs, comptes ; motifs = 1 compté, test incomplet', () => {
  const D = 'seance-maths-arith-premiers';
  assert.ok(estPremier(97) && !estPremier(91) && !estPremier(1) && !estPremier(87));
  assert.ok(!estPremier(119) && estPremier(113) && estPremier(2) && estPremier(101));
  for (const [id, n] of [['q-test', 221], ['v-test', 403], ['t-apparence', 391]] as const) {
    assert.ok(!estPremier(n));
    assert.equal(attendu(D, id), String(plusPetitDiviseurPremier(n)), id);
  }
  const compte = (b: number) => Array.from({ length: b }, (_, k) => k + 1).filter(estPremier).length;
  assert.equal(attendu(D, 'q-pb-compte'), String(compte(50)));
  assert.equal(attendu(D, 'v-pb-compte'), String(compte(100)));
  assert.equal((question(D, 'q-pb-compte').diagnostics![0].si as { valeur: string }).valeur, String(compte(50) + 1));
  assert.equal((question(D, 'v-pb-compte').diagnostics![0].si as { valeur: string }).valeur, String(compte(100) + 1));
  // Bornes : 13² ≤ 221 < 17², 19² ≤ 403 < 23², 7² ≤ 100 < 11².
  assert.ok(13 ** 2 <= 221 && 221 < 17 ** 2 && 19 ** 2 <= 403 && 403 < 23 ** 2 && 11 ** 2 > 100 && 11 ** 2 > 50);
  // « Faux premiers » cités : impairs, non multiples de 3 ni de 5, composés.
  for (const n of [49, 91, 119, 221, 391]) assert.ok(n % 2 && n % 3 && n % 5 && !estPremier(n), String(n));
});

/** Décomposition en facteurs premiers : { premier: exposant }. */
const facteurs = (n: number) => {
  const f: Record<number, number> = {};
  for (let p = 2; n > 1; p++) while (n % p === 0) { f[p] = (f[p] ?? 0) + 1; n /= p; }
  return f;
};
const nbDiviseurs = (n: number) => Object.values(facteurs(n)).reduce((a, e) => a * (e + 1), 1);
const produitExposants = (n: number) => Object.values(facteurs(n)).reduce((a, e) => a * e, 1);

test('arithmétique — décomposition : facteurs, exposants, nombres de diviseurs ; motif = produit des exposants', () => {
  const D = 'seance-maths-arith-decomposition';
  assert.deepEqual(facteurs(360), { 2: 3, 3: 2, 5: 1 });
  assert.deepEqual(facteurs(180), { 2: 2, 3: 2, 5: 1 });
  assert.deepEqual(facteurs(1260), { 2: 2, 3: 2, 5: 1, 7: 1 });
  assert.deepEqual(facteurs(600), { 2: 3, 3: 1, 5: 2 });
  assert.deepEqual(facteurs(120), { 2: 3, 3: 1, 5: 1 });
  assert.equal(attendu(D, 'q-pb-exposant'), String(facteurs(1260)[3]));
  assert.equal(attendu(D, 'v-pb-exposant'), String(facteurs(600)[2]));
  for (const [id, n] of [['q-compter', 72], ['v-compter', 200], ['q-pb-nombre', 1260], ['v-pb-nombre', 600], ['t-diviseurs', 48]] as const) {
    assert.equal(attendu(D, id), String(nbDiviseurs(n)), id);
    assert.equal(attendu(D, id), String(Array.from({ length: n }, (_, k) => k + 1).filter((d) => n % d === 0).length), `${id} : compte direct`);
    const diag = question(D, id).diagnostics!.find((d) => 'valeur' in d.si)!.si as { valeur: string };
    assert.equal(diag.valeur, String(produitExposants(n)), `${id} : motif`);
  }
  assert.equal(attendu(D, 'q-pgcd'), String(pgcd(360, 84)));
  assert.equal(attendu(D, 'v-pgcd'), String(pgcd(360, 252)));
  // Écritures proposées : toutes égales au nombre, une seule en facteurs premiers.
  assert.ok([2 ** 3 * 9 * 5, 4 * 9 * 10, 2 * 180, 36 * 10].every((x) => x === 360));
  assert.ok([4 * 9 * 5, 4 * 45, 2 * 90, 36 * 5].every((x) => x === 180));
  assert.ok(360 % (4 * 3 * 5) === 0 && 360 % 16 !== 0 && 360 % 7 !== 0 && 360 % 27 !== 0);
  assert.ok(756 % (2 * 9 * 7) === 0 && 756 % 8 !== 0 && 756 % 5 !== 0 && 756 % 81 !== 0 && 4 * 27 * 7 === 756);
});

test('arithmétique — Fermat : restes recalculés ; motifs = exposant réduit modulo p au lieu de p − 1', () => {
  const F = 'seance-maths-arith-fermat';
  const pm = (a: number, n: number, p: number) => String(Number(puissanceMod(a, n, p)));
  const cas = [['q-reste', 2, 100, 7], ['q-reste2', 3, 2026, 5], ['q-pb-reste', 5, 50, 13], ['v-reste', 3, 100, 7], ['v-reste2', 2, 2026, 11], ['v-pb-reste', 3, 35, 17], ['t-exposant', 6, 25, 11]] as const;
  for (const [id, a, n, p] of cas) {
    assert.ok(estPremier(p) && a % p !== 0, id);
    assert.equal(attendu(F, id), pm(a, n, p), id);
    assert.equal(pm(a, n, p), pm(a, n % (p - 1), p), `${id} : réduction modulo p − 1`);
    const diag = question(F, id).diagnostics!.find((d) => 'valeur' in d.si)!.si as { valeur: string };
    assert.equal(diag.valeur, pm(a, n % p, p), `${id} : motif`);
    assert.notEqual(diag.valeur, attendu(F, id), `${id} : motif distinct`);
  }
  assert.equal(attendu(F, 'q-pb-direct'), pm(5, 12, 13));
  assert.equal(attendu(F, 'v-pb-direct'), pm(3, 16, 17));
  // Choix : contre-exemples et congruences proposées.
  assert.equal(pm(2, 8, 9), '4');
  assert.equal(pm(3, 12, 13), '1');
  assert.notEqual(pm(3, 8, 9), '1');
  assert.equal(pm(7, 6, 7), '0');
  assert.notEqual(pm(5, 7, 7), '1');
  assert.equal(pm(2, 10, 11), '1');
  assert.notEqual(pm(4, 5, 6), '1');
  assert.notEqual(pm(3, 11, 11), '1');
  assert.equal(pm(10, 8, 9), '1');
});

/** Solutions entières de ax + by = c avec xMin ≤ x ≤ xMax (y entier quelconque, ou ≥ 0 si naturels). */
const solutionsDio = (a: number, b: number, c: number, xMin: number, xMax: number, naturels = false) => {
  const s: [number, number][] = [];
  for (let x = xMin; x <= xMax; x++) if ((c - a * x) % b === 0) { const y = (c - a * x) / b; if (!naturels || y >= 0) s.push([x, y]); }
  return s;
};
/** Compte « erroné » : pas b au lieu de b/PGCD, à partir de la solution particulière x₀ donnée dans le corrigé. */
const compteSansSimplifier = (a: number, b: number, c: number, x0: number, xMin: number, xMax: number, naturels = false) =>
  solutionsDio(a, b, c, xMin, xMax, naturels).filter(([x]) => (x - x0) % Math.abs(b) === 0).length;

test('arithmétique — équations diophantiennes : existence, solutions, comptes ; motif = pas non simplifié', () => {
  const D = 'seance-maths-arith-diophantiennes';
  assert.ok(10 % pgcd(6, 9) !== 0 && 20 % pgcd(8, 12) === 0);
  assert.equal(3 * 2 + 5 * -1, 1);
  assert.equal(7 * -1 + 4 * 2, 1);
  assert.equal(4 * 2 + 7 * -1, 1);
  assert.equal(5 * 2 + 3 * -3, 1);
  assert.equal(3 * 3 + 8 * -1, 1);
  // Solution encadrée : unique dans l'intervalle.
  assert.deepEqual(solutionsDio(4, 7, 1, 10, 16), [[16, -9]]);
  assert.equal(attendu(D, 'q-encadree'), '-9');
  assert.deepEqual(solutionsDio(5, 3, 1, 10, 12), [[11, -18]]);
  assert.equal(attendu(D, 'v-encadree'), '-18');
  // Comptes et motifs.
  for (const [id, a, b, c, x0, max] of [['q-compter', 6, 10, 8, 3, 20], ['v-compter', 4, 6, 10, 1, 20], ['t-pgcd', 9, 12, 3, -1, 30]] as const) {
    assert.equal(attendu(D, id), String(solutionsDio(a, b, c, 0, max).length), id);
    assert.ok((c - a * x0) % b === 0, `${id} : x₀ du corrigé`);
    const diag = question(D, id).diagnostics!.find((d) => 'valeur' in d.si)!.si as { valeur: string };
    assert.equal(diag.valeur, String(compteSansSimplifier(a, b, c, x0, 0, max)), `${id} : motif`);
  }
  assert.deepEqual(solutionsDio(5, 8, 79, 0, 79, true), [[3, 8], [11, 3]]);
  assert.equal(attendu(D, 'q-pb-nombre'), '2');
  assert.deepEqual(solutionsDio(10, 25, 110, 0, 110, true), [[1, 4], [6, 2], [11, 0]]);
  assert.equal(attendu(D, 'v-pb-nombre'), '3');
  assert.equal(compteSansSimplifier(10, 25, 110, 6, 0, 110, true), 1);
  // Choix proposés comme chargements / paiements.
  assert.deepEqual([[11, 3], [3, 11], [7, 5], [15, 1]].map(([x, y]) => 5 * x + 8 * y), [79, 103, 75, 83]);
  assert.deepEqual([[6, 2], [2, 6], [5, 3], [4, 3]].map(([x, y]) => 10 * x + 25 * y), [110, 170, 125, 115]);
});

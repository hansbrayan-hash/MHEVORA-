/**
 * Chapitre « Intégrales » (phase E) : chaque réponse attendue et chaque motif d'erreur des séances est recalculé ici,
 * indépendamment du texte : dérivées numériques pour les primitives, méthode de Simpson pour les intégrales.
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
function fn(e: string): (x: number) => number {
  const l = lireExpression(e);
  if (!l.ok) throw new Error(`expression illisible : ${e}`);
  return (x) => evaluer(l.arbre, x);
}
const val = (e: string) => fn(e)(0);
const derivee = (f: (x: number) => number, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
/** Intégrale de Simpson à 2000 pas. */
function integrale(f: (x: number) => number, a: number, b: number, n = 2000): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h);
  return (s * h) / 3;
}
const proche = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
/** F est une primitive de f sur les points xs. */
const primitiveDe = (F: (x: number) => number, f: (x: number) => number, xs: number[]) => xs.every((x) => proche(derivee(F, x), f(x), 1e-5));

test('intégrales — primitives : attendus dérivés, motifs faux, conditions', () => {
  const S = 'seance-maths-integrales-primitives';
  const xs = [0.4, 0.9, 1.3, 2.1];
  const cas: [string, (x: number) => number][] = [
    ['q-puissance', (x) => x ** 4],
    ['v-puissance', (x) => 1 / x ** 2],
    ['q-composee', (x) => x * Math.exp(x * x)],
    ['v-composee', (x) => x / (x * x + 1)],
  ];
  for (const [id, f] of cas) {
    assert.ok(primitiveDe(fn(attendu(S, id)), f, xs), id);
    for (const m of motifsValeur(S, id)) assert.ok(!primitiveDe(fn(m), f, xs), `${id} : le motif ${m} ne doit pas être une primitive`);
  }
  // Primitives imposées : dérivée et condition, puis valeur.
  const F = fn(attendu(S, 'q-pb-condition')), G = fn(attendu(S, 'v-pb-condition'));
  assert.ok(primitiveDe(F, (x) => 3 * x * x - 4 * x + 1, xs) && proche(F(1), 2));
  assert.ok(primitiveDe(G, (x) => 4 * x ** 3 + 2 * x - 5, xs) && proche(G(0), 3));
  assert.ok(proche(F(2), Number(attendu(S, 'q-pb-valeur'))) && proche(G(2), Number(attendu(S, 'v-pb-valeur'))));
  // Le motif de q-pb-condition (−4x² au lieu de −2x²) n'est pas une primitive.
  for (const m of motifsValeur(S, 'q-pb-condition')) assert.ok(!primitiveDe(fn(m), (x) => 3 * x * x - 4 * x + 1, xs));
  // Questions à choix : primitives et constantes.
  assert.ok(primitiveDe(Math.sin, Math.cos, xs) && primitiveDe((x) => -Math.cos(x), Math.sin, xs));
  assert.ok(primitiveDe((x) => (2 / 3) * x * Math.sqrt(x), Math.sqrt, xs) && !primitiveDe((x) => x * Math.sqrt(x), Math.sqrt, xs));
  assert.ok(primitiveDe((x) => Math.sin(3 * x) / 3, (x) => Math.cos(3 * x), xs) && !primitiveDe((x) => Math.sin(3 * x), (x) => Math.cos(3 * x), xs));
  assert.ok(primitiveDe((x) => 3 * Math.log(x), (x) => 3 / x, xs));
  for (const x of xs) assert.ok(proche(Math.sin(x) ** 2 - -(Math.cos(x) ** 2), 1));
  assert.ok(primitiveDe((x) => Math.sin(x) ** 2, (x) => 2 * Math.sin(x) * Math.cos(x), xs));
  assert.equal(attendu(S, 'q-usuelle'), 'sin x');
  assert.equal(attendu(S, 'v-usuelle'), '−cos x');
});

test('intégrales — calcul sur [a ; b] : valeurs par Simpson, motifs « crochet inversé » et « f au lieu de F »', () => {
  const S = 'seance-maths-integrales-calcul';
  const cas: [string, (x: number) => number, number, number][] = [
    ['q-calcul', Math.sin, 0, Math.PI],
    ['q-calcul-2', (x) => 1 / x ** 2, 1, 2],
    ['v-calcul', (x) => 1 / x, 1, Math.E],
    ['v-calcul-2', (x) => 4 * x ** 3 + 1, 0, 1],
    ['q-pb-valeur', (x) => 2 * x + 1, 1, 3],
    ['v-pb-valeur', (x) => 3 * x * x - 1, 0, 2],
  ];
  for (const [id, f, a, b] of cas) {
    const I = integrale(f, a, b);
    assert.ok(proche(val(attendu(S, id)), I), `${id} : ${attendu(S, id)} ≠ ${I}`);
    const [inverse, avecF] = motifsValeur(S, id).map(val);
    assert.ok(proche(inverse, -I), `${id} : crochet inversé`);
    assert.ok(proche(avecF, f(b) - f(a)), `${id} : f(b) − f(a)`);
  }
  // Primitives des problèmes.
  assert.ok(primitiveDe(fn(attendu(S, 'q-pb-primitive')), (x) => 2 * x + 1, [0.5, 1.5, 2.5]));
  assert.ok(primitiveDe(fn(attendu(S, 'v-pb-primitive')), (x) => 3 * x * x - 1, [0.5, 1.5, 2.5]));
  // Transferts, bornes égales, signes.
  assert.ok(proche(integrale((x) => x, 2, 4), Number(attendu(S, 't-inverse'))));
  assert.ok(proche(integrale((x) => 3 * x * x, 0, 1), Number(attendu(S, 't-avec-f'))) && 3 * 1 - 0 === 3);
  assert.equal(integrale((x) => x ** 3 + Math.exp(x), 2, 2), 0);
  assert.ok(integrale((x) => x * x + 1, 1, 0) < 0 && attendu(S, 'q-signe') === 'négative');
  assert.ok(integrale((x) => x - 3, 0, 2) < 0 && attendu(S, 'v-signe') === 'négative');
  // Fonction intégrale : la dérivée de x ↦ ∫ₐˣ f est f.
  const Fln = (x: number) => integrale(Math.log, 1, x), G = (x: number) => integrale((t) => Math.exp(-t * t), 0, x);
  for (const x of [0.5, 1.7, 2.4]) {
    assert.ok(proche(derivee(Fln, x, 1e-3), Math.log(x), 1e-5) && proche(derivee(G, x, 1e-3), Math.exp(-x * x), 1e-5));
  }
});

test('intégrales — Chasles : valeurs absolues découpées, motifs « sans découpage », combinaisons', () => {
  const S = 'seance-maths-integrales-chasles';
  const cas: [string, (x: number) => number, (x: number) => number, number, number][] = [
    ['q-abs', Math.abs, (x) => x, -2, 2],
    ['v-abs', Math.abs, (x) => x, -1, 3],
    ['q-pb-morceau', Math.abs, (x) => x, -1, 0],
    ['q-pb-total', Math.abs, (x) => x, -1, 2],
    ['v-pb-morceau', (x) => Math.abs(x - 1), (x) => x - 1, 0, 1],
    ['v-pb-total', (x) => Math.abs(x - 1), (x) => x - 1, 0, 4],
  ];
  for (const [id, f, sansBarres, a, b] of cas) {
    // Simpson sur des morceaux qui s'arrêtent au point anguleux (0 ou 1) : exact pour ces fonctions affines par morceaux.
    const pivot = id.startsWith('v-pb') ? 1 : 0;
    const I = pivot > a && pivot < b ? integrale(f, a, pivot) + integrale(f, pivot, b) : integrale(f, a, b);
    assert.ok(proche(val(attendu(S, id)), I), `${id} : ${attendu(S, id)} ≠ ${I}`);
    for (const m of motifsValeur(S, id)) assert.ok(proche(val(m), integrale(sansBarres, a, b)), `${id} : motif ${m}`);
  }
  assert.ok(proche(integrale(Math.abs, -3, 0) + integrale(Math.abs, 0, 3), Number(attendu(S, 't-abs'))));
  // Combinaisons : Chasles et motif « addition sans raccord ».
  assert.equal(Number(attendu(S, 'q-combiner')), 7 - 3);
  assert.deepEqual(motifsValeur(S, 'q-combiner'), ['10']);
  assert.equal(Number(attendu(S, 'v-combiner')), -2 + 5);
  assert.equal(Number(attendu(S, 'q-inverser')), -5);
  assert.equal(Number(attendu(S, 'v-inverser')), 3);
  // Chasles avec b hors de [a ; c], sur une fonction quelconque.
  const g = (x: number) => Math.exp(x) - x * x;
  assert.ok(proche(integrale(g, 0, 3), integrale(g, 0, 5) + integrale(g, 5, 3)));
  assert.ok(proche(integrale(g, 2, 4), integrale(g, 2, 1) + integrale(g, 1, 4)));
});

test('intégrales — linéarité : calculs par Simpson, contre-exemples du produit, motifs « constante sans longueur »', () => {
  const S = 'seance-maths-integrales-linearite';
  const cas: [string, (x: number) => number, number, number][] = [
    ['q-utiliser', (x) => 2 * Math.sin(x) + 1, 0, Math.PI],
    ['v-utiliser', (x) => 3 * Math.exp(x) - 2 * x, 0, 1],
    ['q-decomposer', (x) => (x * x + 1) / x, 1, 2],
    ['v-decomposer', (x) => (x + 2) / x, 1, Math.E],
    ['v-constante', () => 3, 2, 7],
  ];
  for (const [id, f, a, b] of cas) assert.ok(proche(val(attendu(S, id)), integrale(f, a, b)), id);
  // Motif « constante sans longueur » : la constante ajoutée telle quelle.
  assert.deepEqual(motifsValeur(S, 'q-utiliser').map(val), [2 * 2 + 1]);
  assert.deepEqual(motifsValeur(S, 'v-constante').map(Number), [3]);
  // Problèmes (valeurs données dans le contexte).
  assert.equal(Number(attendu(S, 'q-pb-combinaison')), 2 * 3 - 3 * -1);
  assert.equal(Number(attendu(S, 'q-pb-constante')), 3 + 4 * 2);
  assert.deepEqual(motifsValeur(S, 'q-pb-constante').map(Number), [3 + 4]);
  assert.equal(Number(attendu(S, 'v-pb-combinaison')), 3 * 5 - 2);
  assert.equal(Number(attendu(S, 'v-pb-constante')), 2 - 2 * 3);
  assert.deepEqual(motifsValeur(S, 'v-pb-constante').map(Number), [2 - 2]);
  // Contre-exemples du produit, avec les valeurs approchées annoncées.
  assert.ok(proche(integrale((x) => x * x, 0, 1), 1 / 3) && proche(integrale((x) => x, 0, 1) ** 2, 1 / 4));
  assert.ok(proche(integrale((x) => x * x, 0, 2), 8 / 3) && proche(integrale((x) => x, 0, 2), 2));
  const e2 = integrale((x) => Math.exp(2 * x), 0, 1), e1 = integrale(Math.exp, 0, 1) ** 2;
  assert.ok(e2.toFixed(2) === '3.19' && e1.toFixed(2) === '2.95');
});

test('intégrales — inégalité de la moyenne : encadrements vrais, extremums intérieurs, erreur partagée avec la linéarité', () => {
  const S = 'seance-maths-integrales-inegalite-moyenne';
  // Les encadrements annoncés contiennent bien la valeur de l'intégrale.
  const encadre = (f: (x: number) => number, a: number, b: number, m: number, M: number) => {
    const I = integrale(f, a, b);
    return m * (b - a) <= I && I <= M * (b - a);
  };
  const f = (x: number) => 1 / (1 + x * x), g = (x: number) => Math.exp(-x * x);
  assert.ok(encadre(f, 0, 1, 0.5, 1) && proche(integrale(f, 0, 1), Math.PI / 4) && (Math.PI / 4).toFixed(3) === '0.785');
  assert.ok(encadre(g, 0, 2, Math.exp(-4), 1) && encadre(Math.log, 1, 3, 0, Math.log(3)) && encadre(Math.exp, 0, 2, 1, Math.exp(2)));
  assert.ok(proche(Number(val(attendu(S, 'q-pb-min'))), 0.5 * 1) && proche(Number(attendu(S, 'q-pb-max')), 1));
  assert.ok(proche(val(attendu(S, 'v-pb-min')), 2 * Math.exp(-4)) && proche(Number(attendu(S, 'v-pb-max')), 2));
  assert.ok(proche(val(attendu(S, 'q-encadrer')), 2 * Math.log(3)) && proche(val(attendu(S, 'v-encadrer')), 2 * Math.exp(2)));
  // Motifs « longueur oubliée » : la borne sans le facteur b − a.
  assert.ok(proche(val(motifsValeur(S, 'q-encadrer')[0]), Math.log(3)));
  assert.ok(proche(val(motifsValeur(S, 'v-encadrer')[0]), Math.exp(2)));
  assert.ok(proche(val(motifsValeur(S, 'v-pb-min')[0]), Math.exp(-4)));
  // Extremums intérieurs : la vraie borne diffère de la valeur aux extrémités (motif).
  const mini = (h: (x: number) => number, a: number, b: number) => Math.min(...Array.from({ length: 3001 }, (_, k) => h(a + ((b - a) * k) / 3000)));
  const maxi = (h: (x: number) => number, a: number, b: number) => Math.max(...Array.from({ length: 3001 }, (_, k) => h(a + ((b - a) * k) / 3000)));
  assert.ok(proche(mini((x) => x * x, -1, 2), Number(attendu(S, 'q-extremums'))) && Number(motifsValeur(S, 'q-extremums')[0]) === Math.min(1, 4));
  assert.ok(proche(maxi(Math.sin, 0, Math.PI), Number(attendu(S, 'v-extremums'))) && Number(motifsValeur(S, 'v-extremums')[0]) === 0);
  assert.ok(proche(mini((x) => (x - 1) ** 2, 0, 3), Number(attendu(S, 't-extremums'))));
  // Comparaisons.
  assert.ok(integrale((x) => x ** 3, 0, 1) <= integrale((x) => x * x, 0, 1));
  assert.ok(integrale((x) => 1 / x ** 2, 1, 2) <= integrale((x) => 1 / x, 1, 2));
});

test('intégrales — l’erreur « constante sans longueur » est suivie par la linéarité ET l’inégalité de la moyenne', async () => {
  const { ERREURS_SEANCES_E } = await import('@/content/parcours/erreursSeancesE');
  const e = ERREURS_SEANCES_E.find((x) => x.id === 'maths.integrales.constante-sans-longueur');
  assert.ok(e);
  const seances = e!.detection.map((d) => (d as { seanceId: string }).seanceId);
  assert.ok(seances.includes('seance-maths-integrales-linearite') && seances.includes('seance-maths-integrales-inegalite-moyenne'));
  assert.ok(e!.sousChapitres.includes('maths/integrales/linearite') && e!.sousChapitres.includes('maths/integrales/inegalite-moyenne'));
  assert.ok(e!.preuveDeCorrection.attestePar.includes('tache:seance-maths-integrales-inegalite-moyenne.t-longueur'));
});

test('intégrales — valeur moyenne : μ par Simpson, motifs « sans division » et « moyenne des bornes »', () => {
  const S = 'seance-maths-integrales-valeur-moyenne';
  const cas: [string, (x: number) => number, number, number][] = [
    ['q-calcul', Math.sin, 0, Math.PI],
    ['q-calcul-2', Math.exp, 0, 2],
    ['v-calcul', Math.cos, 0, Math.PI / 2],
    ['v-calcul-2', (x) => 1 / x, 1, 3],
    ['q-pb-moyenne', (t) => 3 * t * t, 0, 2],
    ['v-pb-moyenne', (x) => 1 / x, 1, Math.E],
  ];
  for (const [id, f, a, b] of cas) {
    const I = integrale(f, a, b);
    assert.ok(proche(val(attendu(S, id)), I / (b - a)), id);
    const [sansDivision, bornes] = motifsValeur(S, id).map(val);
    assert.ok(proche(sansDivision, I), `${id} : motif sans division`);
    assert.ok(proche(bornes, (f(a) + f(b)) / 2), `${id} : motif moyenne des bornes`);
    assert.ok(!proche(I / (b - a), (f(a) + f(b)) / 2), `${id} : f n'est pas affine, les deux valeurs diffèrent`);
  }
  assert.ok(proche(integrale((t) => 3 * t * t, 0, 2), Number(attendu(S, 'q-pb-integrale'))));
  assert.ok(proche(integrale((x) => 1 / x, 1, Math.E), Number(attendu(S, 'v-pb-integrale'))));
  assert.ok((2 / Math.PI).toFixed(2) === '0.64' && ((Math.exp(2) - 1) / 2).toFixed(2) === '3.19' && (1 / (Math.E - 1)).toFixed(2) === '0.58');
  // Questions à choix et transferts.
  assert.ok(proche(integrale((x) => x * x, 0, 2) / 2, 4 / 3) && proche(integrale((x) => x ** 3, 0, 1), 1 / 4));
  assert.ok(proche(integrale((x) => 2 * x, 0, 4) / 4, Number(attendu(S, 't-division'))) && proche(integrale((x) => 2 * x, 0, 4), 16));
  assert.ok(proche(integrale((x) => x * x, 0, 3) / 3, Number(attendu(S, 't-bornes'))) && (0 + 9) / 2 === 4.5);
});

test('intégrales — changement de variable affine : valeurs, primitives, motifs « facteur » et « bornes non changées »', () => {
  const S = 'seance-maths-integrales-changement-variable';
  // [id, f(x), a, b, α, β, g(u)] : f(x) = g(αx + β).
  const cas: [string, (x: number) => number, number, number, number, number, (u: number) => number][] = [
    ['q-calcul', (x) => Math.cos(2 * x), 0, Math.PI / 4, 2, 0, Math.cos],
    ['v-calcul', (x) => Math.exp(2 * x), 0, 1, 2, 0, Math.exp],
    ['q-pb-valeur', (x) => (2 * x + 1) ** 3, 0, 1, 2, 1, (u) => u ** 3],
    ['v-pb-valeur', (x) => Math.exp(3 * x - 3), 1, 2, 3, -3, Math.exp],
  ];
  for (const [id, f, a, b, al, be, g] of cas) {
    const I = integrale(f, a, b);
    assert.ok(proche(val(attendu(S, id)), I), id);
    // Le changement de variable donne la même valeur.
    assert.ok(proche(integrale(g, al * a + be, al * b + be) / al, I), `${id} : changement de variable`);
    const [facteur, bornes] = motifsValeur(S, id).map(val);
    assert.ok(proche(facteur, al * I), `${id} : motif sans 1/α`);
    assert.ok(proche(bornes, integrale(g, a, b) / al), `${id} : motif bornes non changées`);
  }
  // Primitives.
  const xs = [0.2, 0.7, 1.4];
  assert.ok(primitiveDe(fn(attendu(S, 'q-primitive')), (x) => (3 * x - 1) ** 4, xs));
  assert.ok(primitiveDe(fn(attendu(S, 'v-primitive')), (x) => 1 / (2 * x + 1), xs));
  for (const [id, f] of [['q-primitive', (x: number) => (3 * x - 1) ** 4], ['v-primitive', (x: number) => 1 / (2 * x + 1)]] as const) {
    assert.ok(!primitiveDe(fn(motifsValeur(S, id)[0]), f, xs) && primitiveDe((x) => fn(motifsValeur(S, id)[0])(x) / (id === 'q-primitive' ? 3 : 2), f, xs));
  }
  assert.ok(primitiveDe((x) => -Math.cos(4 * x) / 4, (x) => Math.sin(4 * x), xs));
  // Transfert « bornes » et nouvelles bornes annoncées.
  assert.ok(proche(integrale((x) => (x - 1) ** 2, 1, 2), 1 / 3) && proche(integrale((u) => u * u, 1, 2), 7 / 3));
  assert.deepEqual([2 * 0 + 1, 2 * 1 + 1, 3 * 1 - 3, 3 * 2 - 3, 3 * 1 - 1, 3 * 2 - 1], [1, 3, 0, 3, 2, 5]);
});

test('intégrales — l’erreur « facteur oublié » est suivie par les primitives ET le changement de variable', async () => {
  const { ERREURS_SEANCES_E } = await import('@/content/parcours/erreursSeancesE');
  const e = ERREURS_SEANCES_E.find((x) => x.id === 'maths.integrales.primitive-facteur-oublie');
  assert.ok(e);
  const seances = e!.detection.map((d) => (d as { seanceId: string }).seanceId);
  assert.ok(seances.includes('seance-maths-integrales-primitives') && seances.includes('seance-maths-integrales-changement-variable'));
});

test('intégrales — aires et volumes : aires découpées, motifs « intégrale = aire », volumes avec f²', () => {
  const S = 'seance-maths-integrales-aires-volumes';
  const aire = (f: (x: number) => number, a: number, b: number, coupures: number[] = []) => {
    const pts = [a, ...coupures, b];
    return pts.slice(1).reduce((s, x, k) => s + Math.abs(integrale(f, pts[k], x)), 0);
  };
  const fa = (x: number) => x * x - 1, gb = (x: number) => x * (x - 3);
  assert.ok(proche(val(attendu(S, 'q-pb-morceau')), aire(fa, 0, 1)) && proche(val(motifsValeur(S, 'q-pb-morceau')[0]), integrale(fa, 0, 1)));
  assert.ok(proche(val(attendu(S, 'q-pb-aire')), aire(fa, 0, 2, [1])) && proche(val(motifsValeur(S, 'q-pb-aire')[0]), integrale(fa, 0, 2)));
  assert.ok(proche(val(attendu(S, 'v-pb-morceau')), aire(gb, 0, 3)) && proche(val(motifsValeur(S, 'v-pb-morceau')[0]), integrale(gb, 0, 3)));
  assert.ok(proche(val(attendu(S, 'v-pb-aire')), aire(gb, 0, 4, [3])));
  assert.deepEqual(motifsValeur(S, 'v-pb-aire').map(val).map((x) => Math.abs(x).toFixed(9)), [Math.abs(integrale(gb, 0, 4)).toFixed(9), Math.abs(integrale(gb, 0, 4)).toFixed(9)]);
  // Signes des fonctions annoncés dans les contextes.
  assert.ok(fa(0.5) < 0 && fa(1.5) > 0 && gb(1.5) < 0 && gb(3.5) > 0);
  // Entre deux courbes.
  assert.ok(proche(val(attendu(S, 'q-entre-courbes')), integrale((x) => x - x * x, 0, 1)) && proche(val(motifsValeur(S, 'q-entre-courbes')[0]), -1 / 6));
  assert.ok(proche(val(attendu(S, 'v-entre-courbes')), integrale((x) => x * x - x ** 3, 0, 1)));
  // Unités.
  assert.equal(Number(attendu(S, 'q-unite')), 3 * 2 * 2);
  assert.equal(Number(attendu(S, 'v-unite')), 2 * 3 * 3);
  // Volumes : π∫f², motifs π∫f, cylindre et cône.
  const volume = (f: (x: number) => number, a: number, b: number) => Math.PI * integrale((x) => f(x) ** 2, a, b);
  assert.ok(proche(val(attendu(S, 'q-volume')), volume(Math.sqrt, 0, 4)) && proche(val(motifsValeur(S, 'q-volume')[0]), Math.PI * (2 / 3) * 4 ** 1.5)); // ∫₀⁴ √x dx = (2/3)·4^(3/2), exact (Simpson est imprécis en 0 pour √x)
  assert.ok(proche(val(attendu(S, 'v-volume')), volume((x) => x / 2, 0, 2)) && proche(val(motifsValeur(S, 'v-volume')[0]), Math.PI * integrale((x) => x / 2, 0, 2)));
  assert.ok(proche(volume((x) => x / 2, 0, 2), (1 / 3) * Math.PI * 1 ** 2 * 2) && proche(volume(() => 2, 0, 3), 12 * Math.PI));
  // Transferts.
  assert.ok(proche(integrale(Math.sin, Math.PI, 2 * Math.PI), -2) && proche(integrale((x) => -Math.exp(x), 0, 1), 1 - Math.E));
});

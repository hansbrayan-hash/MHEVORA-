import test from 'node:test';
import assert from 'node:assert/strict';
import { comparer, evaluer, interpretation, lireExpression } from './expression';
import { comparerFractions, enFraction } from './rationnelles';
import { problemesDeFigure, tracer, type Figure } from './figure';
import { mettreEnPage } from './layout';
import { analyser } from './parse';
import { enParole } from './parole';

const A = (s: string, v = 'x') => {
  const l = lireExpression(s, v);
  assert.ok(l.ok, `illisible : ${s}`);
  return l.arbre;
};

test('expressions : écritures du téléphone, multiplication implicite, fonctions et constantes', () => {
  assert.equal(evaluer(A('3x²+2'), 2), 14);
  assert.equal(evaluer(A('3 × x ^ 2 − 1'), 1), 2);
  assert.equal(evaluer(A('2(x+1)'), 3), 8);
  assert.equal(evaluer(A('x(x+1)'), 3), 12);
  assert.equal(evaluer(A('2^3^2'), 0), 512, 'puissance associative à droite');
  assert.equal(evaluer(A('-2^2'), 0), -4, '−2² = −(2²)');
  assert.equal(evaluer(A('x^-1'), 4), 0.25);
  assert.ok(Math.abs(evaluer(A('2ln(3)'), 0) - 2 * Math.log(3)) < 1e-12);
  assert.ok(Math.abs(evaluer(A('xe^x'), 1) - Math.E) < 1e-12, 'x e^x');
  assert.ok(Math.abs(evaluer(A('ln x + 1'), Math.E) - 2) < 1e-12, '« ln x » sans parenthèses');
  assert.ok(Math.abs(evaluer(A('sin(2x)'), 1) - Math.sin(2)) < 1e-12, 'sin(2x)');
  assert.ok(Math.abs(evaluer(A('√(x+1)'), 3) - 2) < 1e-12);
  assert.ok(Math.abs(evaluer(A('π'), 0) - Math.PI) < 1e-12);
  assert.ok(Math.abs(evaluer(A('exp(2t)', 't'), 0.5) - Math.E) < 1e-12, 'autre variable');
  assert.ok(Number.isNaN(evaluer(A('ln(x)'), -1)), 'hors du domaine : NaN');
  assert.ok(Number.isNaN(evaluer(A('1/x'), 0)));
  for (const s of ['', 'x++', '(x+1', 'y+1', 'x^', 'alert(1)', 'x;1']) assert.equal(lireExpression(s).ok, false, s);
});

test('expressions : comparaison par valeurs, à une constante près, domaine et indécidable', () => {
  assert.equal(comparer(A('2x ln x + x'), A('x(2ln(x)+1)')), 'egales', 'égalité sur le domaine de l’attendue');
  assert.equal(comparer(A('2x'), A('2x+3')), 'differentes');
  assert.equal(comparer(A('x^3/3 + 7'), A('x^3/3'), { aUneConstantePres: true }), 'egales', 'primitive : constante libre');
  assert.equal(comparer(A('x^3/3 + x'), A('x^3/3'), { aUneConstantePres: true }), 'differentes');
  assert.equal(comparer(A('2ln(x)'), A('ln(x^2)')), 'domaine-different', 'défini pour l’attendue (x < 0) mais pas pour la réponse');
  assert.equal(comparer(A('2ln(x)'), A('ln(x^2)'), { domaine: [0.1, 6] }), 'egales', 'sur ]0 ; +∞[ elles sont égales');
  assert.equal(comparer(A('x'), A('ln(x-100)')), 'indecidable', 'attendue presque jamais définie : il faut un domaine');
  assert.equal(comparer(A('x+1e-12'), A('x')), 'differentes', 'pas de lecture « 1e-12 » : e est la constante');
});

test('figures déclaratives : courbe coupée aux discontinuités, graphe, contrôle des figures', () => {
  const hyperbole: Figure = { description: 'Courbe de la fonction inverse.', cadre: { x: [-4, 4], y: [-4, 4] }, axes: true, orthonorme: true, elements: [{ k: 'courbe', f: '1/x' }] };
  const t = tracer(hyperbole, 320);
  assert.equal(t.hauteur, 320, 'orthonormé : hauteur déduite de la largeur');
  const courbe = t.primitives.find((p) => p.k === 'chemin' && p.epais);
  assert.ok(courbe && courbe.k === 'chemin');
  assert.equal((courbe.d.match(/M/g) ?? []).length, 2, 'deux branches : le tracé est coupé en 0');
  const graphe: Figure = {
    description: 'Graphe pondéré à trois sommets.',
    cadre: { x: [0, 4], y: [0, 3] },
    elements: [{ k: 'graphe', sommets: [{ id: 'A', en: [0.5, 1.5] }, { id: 'B', en: [2, 2.5] }, { id: 'C', en: [3.5, 1] }], aretes: [{ de: 'A', a: 'B', poids: '3' }, { de: 'B', a: 'C', poids: '2', oriente: true }] }],
  };
  assert.deepEqual(problemesDeFigure(graphe), []);
  const textes = tracer(graphe, 320).primitives.filter((p) => p.k === 'texte').map((p) => (p as { t: string }).t);
  assert.deepEqual(textes.sort(), ['2', '3', 'A', 'B', 'C']);
  const parabole: Figure = { description: 'Parabole y² = 4x.', cadre: { x: [-1, 5], y: [-4, 4] }, axes: true, orthonorme: true, elements: [{ k: 'parametree', x: 't^2/4', y: 't', de: -4, a: 4 }, { k: 'point', en: [1, 0], nom: 'F' }] };
  assert.deepEqual(problemesDeFigure(parabole), []);
  assert.ok(problemesDeFigure({ ...hyperbole, description: ' ' }).includes('description manquante'));
  assert.ok(problemesDeFigure({ ...hyperbole, elements: [{ k: 'courbe', f: 'x+' }] }).some((p) => p.includes('illisible')));
  assert.ok(problemesDeFigure({ ...graphe, elements: [{ k: 'graphe', sommets: [{ id: 'A', en: [1, 1] }], aretes: [{ de: 'A', a: 'Z' }] }] }).some((p) => p.includes('sommet inconnu')));
});

test('formules : \\binom (coefficient binomial) lu, mis en page sans barre de fraction, dit « k parmi n »', () => {
  const r = analyser('\\binom{n}{k}');
  assert.deepEqual(r.erreurs, []);
  assert.equal(enParole(r.arbre), 'k parmi n');
  const rendu = mettreEnPage(r.arbre, { taille: 20 });
  const frac = mettreEnPage(analyser('\\frac{n}{k}').arbre, { taille: 20 });
  assert.ok(rendu.largeur > frac.largeur, 'les parenthèses élargissent');
  const rects = (x: typeof rendu) => JSON.stringify(x).match(/"t":"rect"/g)?.length ?? 0;
  assert.equal(rects(frac), 1, 'la fraction a sa barre');
  assert.equal(rects(rendu), 0, 'le coefficient binomial n’a pas de barre');
});

test('expressions (audit phase C) : écritures ambiguës refusées, interprétation montrée, valeur approchée reconnue', () => {
  // Ambiguïtés : jamais lues au hasard, toujours redemandées.
  for (const s of ['sin 2x', 'ln 2x', '√2x', 'cos 3(x+1)', 'e^2x']) {
    const l = lireExpression(s);
    assert.ok(!l.ok && l.ambigu, `ambigu : ${s}`);
  }
  // Lectures conventionnelles non ambiguës, conservées.
  for (const s of ['ln x', 'ln 3', '2ln3', 'sin x cos x', 'x ln x', 'e^(2x)', 'ln x^2', 'x^2(x+1)']) assert.ok(lireExpression(s).ok, s);
  assert.equal(lireExpression('2 3').ok, false, '« 2 3 » n’est pas lu « 23 »');
  assert.ok(lireExpression('4·2ⁿ', 'n').ok, 'exposant ⁿ du téléphone');
  // Interprétation explicite.
  assert.equal(interpretation(A('2x ln x')), '2·x·ln(x)');
  assert.equal(interpretation(A('x^-1')), 'x^(−1)');
  assert.equal(interpretation(A('3(x+1)^2')), '3·(x + 1)^2');
  assert.equal(interpretation(A('1-(x-2)')), '1 − (x − 2)');
  assert.equal(interpretation(A('(1-x)-2')), '1 − x − 2');
  assert.equal(interpretation(A('ln 3^2')), 'ln(3^2)');
  assert.equal(interpretation(A('-x^2')), '−x^2');
  for (const s of ['2x ln x', 'x^-1', '3(x+1)^2', '1-(x-2)', '(1-x)-2', 'ln 3^2', 'e^(x/2)', '1/(x+1)/2', 'π√x']) {
    const relu = lireExpression(interpretation(A(s)));
    assert.ok(relu.ok && comparer(relu.arbre, A(s), { domaine: [0.5, 5] }) === 'egales', `l’interprétation relue a la même valeur : ${s}`);
  }
  // Valeur approchée d'une valeur exacte : reconnue, jamais « égale ».
  assert.equal(comparer(A('2.1972245773'), A('2ln(3)')), 'approchee');
  assert.equal(comparer(A('1.4142'), A('sqrt(2)')), 'differentes', 'trop grossière : différente');
  assert.equal(comparer(A('0.5x'), A('x/2')), 'egales', 'un décimal exact reste exact');
  assert.equal(comparer(A('0.5'), A('1/2')), 'egales');
  // Variable entière : (−1)ⁿ est défini sur les entiers ; cos(πn) = (−1)ⁿ pour une suite.
  assert.equal(comparer(A('cos(pi n)', 'n'), A('(-1)^n', 'n'), { domaine: [0, 6], entier: true }), 'egales');
  assert.equal(comparer(A('cos(pi n)', 'n'), A('(-1)^n', 'n'), { domaine: [0, 6] }), 'indecidable', 'sans points entiers, (−1)ⁿ n’est pas évaluable');
  assert.equal(comparer(A('n', 'n'), A('n^2', 'n'), { domaine: [0, 1], entier: true }), 'differentes', 'au moins 10 entiers, même si le domaine est court');
  // Domaine : une réponse non définie là où l'attendue l'est est différente ; ln|x| prolonge ln x.
  assert.equal(comparer(A('ln(x)+0*sqrt(x-3)'), A('ln(x)')), 'domaine-different');
  assert.equal(comparer(A('ln(abs(x))'), A('ln(x)')), 'domaine-different', 'ln|x| n’est pas ln x');
});

test('fractions rationnelles (audit phase C) : comparaison exacte, dénominateurs et domaines contrôlés', () => {
  const F = (s: string) => enFraction(A(s))!;
  assert.equal(comparerFractions(F('1/(x-1) - 1/(x+1)'), F('2/(x^2-1)')), 'egales', 'même dénominateur');
  assert.equal(comparerFractions(F('(x^2-1)/(x-1)'), F('x+1')), 'domaine-plus-petit', 'non défini en 1 alors que x + 1 l’est');
  assert.equal(comparerFractions(F('x+1'), F('(x^2-1)/(x-1)')), 'domaine-plus-grand', 'défini en 1, où l’attendue ne l’est pas');
  assert.equal(comparerFractions(F('(x^2-1)/(x-1)'), F('(x+1)(x-1)/(x-1)')), 'egales', 'mêmes domaines');
  assert.equal(comparerFractions(F('1/x^2'), F('x^-2')), 'egales');
  assert.equal(comparerFractions(F('(2x+1)/(x+3)'), F('2 - 5/(x+3)')), 'egales');
  assert.equal(comparerFractions(F('(2x+1)/(x+3)'), F('2 - 5/(x+2)')), 'differentes');
  assert.equal(comparerFractions(F('0,1x'), F('x/10')), 'egales', 'décimal exact');
  assert.equal(comparerFractions(F('x^3/3 + 7'), F('x^3/3'), { aUneConstantePres: true }), 'egales');
  assert.equal(comparerFractions(F('x^3/3 + x'), F('x^3/3'), { aUneConstantePres: true }), 'differentes');
  assert.equal(comparerFractions(F('(x+1)/(x-2) + 4'), F('(x+1)/(x-2)'), { aUneConstantePres: true }), 'egales');
  // Polynômes qui coïncident en beaucoup de points mais ne sont pas égaux : la méthode exacte ne se trompe pas.
  const piege = 'x + (x-1)(x-2)(x-3)(x-4)(x-5)(x-6)(x-7)(x-8)(x-9)(x-10)(x-11)(x-12)/1000000000000000';
  assert.equal(comparerFractions(F(piege), F('x')), 'differentes');
  assert.equal(comparer(A(piege), A('x'), { domaine: [1, 12], entier: true }), 'differentes', 'comparer passe par la méthode exacte');
  // Hors fractions rationnelles : rien n'est prétendu exact.
  for (const s of ['ln(x)', 'e^x', 'sqrt(x)', 'x^(1/2)', 'pi x', 'sin(x)/x']) assert.equal(enFraction(A(s)), null, s);
  assert.equal(comparer(A('(x^2-1)/(x-1)'), A('x+1')), 'domaine-different', 'domaine plus petit : refusé');
  assert.equal(comparer(A('0.333333333333'), A('1/3')), 'approchee', 'décimal proche d’une fraction : valeur approchée');
  assert.equal(comparer(A('0.3'), A('1/3')), 'differentes');
});

test('domaines de définition : ln|x| et ln x, équivalences sous condition, validité partielle', () => {
  // ln|x| et ln x : mêmes valeurs sur ]0 ; +∞[, domaines différents.
  assert.equal(comparer(A('ln(abs(x))'), A('ln(x)')), 'domaine-different');
  assert.equal(comparer(A('ln(x)'), A('ln(abs(x))')), 'domaine-different', 'primitive de 1/x : ln x ne couvre pas x < 0');
  assert.equal(comparer(A('ln(x)'), A('ln(abs(x))'), { domaine: [0.2, 6] }), 'egales', 'sur ]0 ; +∞[ annoncé par l’énoncé : égales');
  assert.equal(comparer(A('ln(x)+3'), A('ln(abs(x))'), { aUneConstantePres: true }), 'domaine-different');
  assert.equal(comparer(A('ln(abs(x))+3'), A('ln(abs(x))'), { aUneConstantePres: true }), 'egales');
  // Équivalences vraies seulement sous condition.
  assert.equal(comparer(A('2ln(x)'), A('ln(x^2)'), { domaine: [0.2, 6] }), 'egales', 'ln(x²) = 2 ln x pour x > 0');
  assert.equal(comparer(A('2ln(abs(x))'), A('ln(x^2)')), 'egales', 'ln(x²) = 2 ln|x| partout où il est défini');
  assert.equal(comparer(A('x'), A('exp(ln(x))')), 'domaine-different', 'e^(ln x) = x seulement pour x > 0');
  assert.equal(comparer(A('x'), A('exp(ln(x))'), { domaine: [0.2, 6] }), 'egales');
  assert.equal(comparer(A('x'), A('(sqrt(x))^2')), 'domaine-different');
  assert.equal(comparer(A('sqrt(x)*sqrt(x+1)'), A('sqrt(x(x+1))')), 'domaine-different', '√a·√b = √(ab) seulement pour a, b ≥ 0');
  // Validité partielle : juste sur une partie seulement de l'intervalle demandé.
  assert.equal(comparer(A('x'), A('sqrt(x^2)')), 'partielle', '√(x²) = x seulement pour x ≥ 0');
  assert.equal(comparer(A('x'), A('sqrt(x^2)'), { domaine: [0, 5] }), 'egales');
  assert.equal(comparer(A('x'), A('abs(x)'), { domaine: [-4, 5] }), 'partielle');
  assert.equal(comparer(A('-x'), A('abs(x)'), { domaine: [-4, 5] }), 'partielle');
  assert.equal(comparer(A('x+1'), A('abs(x)+1')), 'partielle');
  // Domaine plus petit d'une toute petite partie de l'intervalle : détecté par la grille fine.
  assert.equal(comparer(A('x + 0*sqrt(4.9-x)'), A('x')), 'domaine-different');
  // Fractions rationnelles : contrôle exact, sauf si l'énoncé restreint l'intervalle.
  assert.equal(comparer(A('(x^2-1)/(x-1)'), A('x+1')), 'domaine-different');
  assert.equal(comparer(A('x+1'), A('(x^2-1)/(x-1)')), 'domaine-different');
  assert.equal(comparer(A('(x^2-1)/(x-1)'), A('x+1'), { domaine: [1.5, 6] }), 'egales', 'sur ]1 ; +∞[ : égales');
  assert.equal(comparer(A('1/x'), A('1/x')), 'egales');
});

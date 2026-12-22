import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Module » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La séance relie le module à une DISTANCE (|z| = OM, |z_B − z_A| = AB),
 * fait employer √(a² + b²) et les règles du produit, puis s'en sert pour étudier un triangle.
 * Erreurs suivies : oublier la racine carrée ; |z + z′| = |z| + |z′| (erreur déjà au catalogue, complétée).
 * Vérifications : src/tutor/complexes.test.ts.
 */

export const SEANCE_MATHS_CPLX_MODULE: Seance = {
  id: 'seance-maths-cplx-module',
  titre: 'Le module d’un nombre complexe',
  subjectId: 'maths',
  objectif: 'Calculer le module d’un nombre complexe, connaître ses règles, et s’en servir pour mesurer des distances dans le plan.',
  objectifs: [
    'Calculer le module d’un nombre complexe.',
    'Mesurer une distance avec les complexes.',
    'Connaître les règles du module (produit, quotient, mais pas la somme).',
  ],
  chapterId: 'complexes',
  notions: ['forme-exponentielle'],
  competencyId: 'maths.complexes.forme',
  sousChapitre: 'maths/complexes/module',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-regle': ['v-regle'],
    'q-sens': ['v-sens'],
    'q-calcul': ['v-calcul'],
    'q-somme': ['v-somme'],
    'q-pb-longueur': ['v-pb-longueur'],
    'q-pb-triangle': ['v-pb-triangle'],
  },
  limite: 'Les figures se tracent sur papier ; la séance vérifie les longueurs et la conclusion.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-calculer' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-regle' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'question', id: 'q-pb-longueur' },
    { kind: 'question', id: 'q-pb-triangle' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-abc', titre: 'Un triangle', texte: 'Dans le plan complexe, A, B et C ont pour affixes z_A = 1 + i, z_B = 4 + 5i et z_C = 5 − 2i.' },
    { id: 'c-def', titre: 'Un autre triangle', texte: 'Dans le plan complexe, A, B et C ont pour affixes z_A = 2, z_B = 5 + 4i et z_C = −2 + 3i.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Le module est une distance',
      approches: [
        {
          titre: 'La définition, et les distances',
          texte: 'Le module de z = a + ib est |z| = $\\sqrt{a^{2} + b^{2}}$. Si M a pour affixe z, |z| est la distance OM (Pythagore).\nExemple : |3 + 4i| = $\\sqrt{9 + 16}$ = 5.\n\nEntre deux points : AB = |z_B − z_A|.\nPour A(1 + i) et B(4 + 5i) : z_B − z_A = 3 + 4i, donc AB = 5.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le module, c’est la longueur de la flèche qui va de O au point. a et b sont les deux côtés d’un triangle rectangle, le module est l’hypoténuse.',
        },
      ],
      exemple: { enonce: 'Module de −5 + 12i.', etapes: ['a = −5 et b = 12 : a² + b² = 25 + 144 = 169.', '|−5 + 12i| = √169 = 13.', 'Le point est à distance 13 de O.'] },
    },
    {
      id: 'e-calculer',
      titre: 'Les règles de calcul',
      approches: [
        {
          titre: 'Produit et quotient oui, somme non',
          texte: '|z·z′| = |z|·|z′| ; |z/z′| = |z|/|z′| ; |zⁿ| = |z|ⁿ ; |z̄| = |z|.\nExemple : |(3 + 4i)(1 − i)| = 5 × √2, sans développer.\n\nMais pour une somme, |z + z′| n’est PAS |z| + |z′| en général :\n|(3 + 4i) + (−3 + 4i)| = |8i| = 8, alors que 5 + 5 = 10.\nPour une somme, on calcule d’abord la somme, puis son module.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les longueurs se multiplient quand on multiplie les nombres. Mais deux flèches mises bout à bout ne donnent pas une flèche de longueur la somme, sauf si elles vont dans la même direction.',
        },
      ],
      exemple: { enonce: '|(1 + i)⁴| ?', etapes: ['|1 + i| = $\\sqrt{1 + 1}$ = √2.', 'Règle de la puissance : |(1 + i)⁴| = (√2)⁴.', '(√2)⁴ = 4.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: '|a + ib| = $\\sqrt{a² + b²}$ ≥ 0. AB = |z_B − z_A|.\n\nLe module se calcule simplement sur les produits et quotients ; pour une somme, on calcule d’abord la somme.',
        },
        {
          titre: 'En géométrie',
          texte: 'Comparer AB, AC, BC permet de reconnaître un triangle isocèle, équilatéral ; avec Pythagore, un triangle rectangle.',
        },
      ],
      exemple: { enonce: 'Ensemble des points M(z) tels que |z − 2i| = 3.', etapes: ['|z − 2i| = distance de M au point d’affixe 2i.', 'C’est le cercle de centre (0 ; 2) et de rayon 3.'] },
    },
    {
      id: 'x-racine',
      titre: 'Ne pas oublier la racine',
      approches: [
        {
          titre: 'Module et carré du module',
          texte: 'a² + b² est le CARRÉ du module : |3 − 4i|² = 25, donc |3 − 4i| = 5.\n\nUne longueur se mesure dans la même unité que a et b : 5, pas 25.',
        },
        {
          titre: 'Contrôle',
          texte: '|z| est au moins égal à |a| et à |b|, et au plus égal à |a| + |b|. Pour 3 − 4i : entre 4 et 7. 25 est hors de cet intervalle.',
        },
      ],
      exemple: { enonce: '|6 + 8i| ?', etapes: ['36 + 64 = 100.', '√100 = 10.'] },
    },
    {
      id: 'x-somme',
      titre: 'Le module d’une somme',
      approches: [
        {
          titre: 'Calculer la somme d’abord',
          texte: '(3 + 4i) + (−3 + 4i) = 8i, dont le module est 8. Ajouter les modules (5 + 5 = 10) donne autre chose.\n\nDeux vecteurs de longueur 5 non alignés ont une somme plus courte que 10.',
        },
        {
          titre: 'Ce qui reste vrai',
          texte: 'Seulement l’inégalité |z + z′| ≤ |z| + |z′|. L’égalité n’a lieu que si z et z′ ont « la même direction ».',
        },
      ],
      exemple: { enonce: '|(6 + 8i) + (6 − 8i)| ?', etapes: ['La somme vaut 12.', 'Son module est 12 (et non 10 + 10 = 20).'] },
    },
  ],

  hypotheses: [
    { id: 'racine', erreurId: 'maths.complexes.module-sans-racine', libelle: 'tu as peut-être calculé a² + b² sans prendre la racine carrée', sondes: ['s-racine'], explication: 'x-racine', transferts: ['t-racine'] },
    { id: 'somme', erreurId: 'maths.complexes.module-somme', libelle: 'tu as peut-être ajouté les modules au lieu de calculer le module de la somme', sondes: ['s-somme'], explication: 'x-somme', transferts: ['t-somme'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-regle', 'v-definition'] },
      enonce: 'Le module de z = a + ib (a et b réels) est :',
      format: { kind: 'choix', choix: ['$\\sqrt{a² + b²}$', 'a² + b²', 'a + b', '$\\sqrt{a² − b²}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-module', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['racine'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi a² + b² : il manque la racine carrée. |3 + 4i| = 5, pas 25.' },
        { si: { choix: 2 }, texte: 'Tu as choisi a + b : le module est une longueur, calculée avec Pythagore. |3 + 4i| = 5, pas 7.' },
        { si: { choix: 3 }, texte: 'Tu as choisi un signe moins : Pythagore additionne les carrés.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '|a + ib| = $\\sqrt{a² + b²}$. a² + b² est le carré du module.',
    },
    {
      id: 'q-regle',
      accompagnement: { nouveauxCas: ['v-sens', 'v-regle'] },
      enonce: 'Laquelle de ces égalités est vraie pour tous nombres complexes z et z′ ?',
      format: { kind: 'choix', choix: ['|z·z′| = |z|·|z′|', '|z + z′| = |z| + |z′|', '|z̄| = −|z|', '|z²| = 2|z|'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regles-module', contexte: 'produit' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi la somme : c’est faux en général. |(3 + 4i) + (−3 + 4i)| = 8, et pas 10.' },
        { si: { choix: 2 }, texte: 'Tu as choisi −|z| : un module est une longueur, toujours positive. |z̄| = |z|.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 2|z| : |z²| = |z|². Par exemple |2i|² = 4, alors que 2|2i| = 4… mais pour 3i, 9 ≠ 6.' },
      ],
      retourJuste: 'Oui : le module d’un produit est le produit des modules.',
      retourFaux: '|z·z′| = |z|·|z′|. Pour la somme, on a seulement |z + z′| ≤ |z| + |z′|. Et |z̄| = |z|, |z²| = |z|².',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-sens'] },
      enonce: 'A et B ont pour affixes z_A et z_B. Que représente |z_B − z_A| ?',
      format: { kind: 'choix', choix: ['La distance AB', 'L’angle ($\\vec{u}$, $\\vec{AB}$)', 'L’affixe du milieu de [AB]', 'L’aire du triangle OAB'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-module', contexte: 'distance' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi un angle : un module est une longueur. L’angle, c’est l’argument.' },
        { si: { choix: 2 }, texte: 'Tu as choisi le milieu : le milieu a pour affixe (z_A + z_B)/2.' },
        { si: { choix: 3 }, texte: 'Tu as choisi une aire : |z_B − z_A| est une longueur, la distance AB.' },
      ],
      retourJuste: 'Oui : c’est la longueur du vecteur $\\vec{AB}$.',
      retourFaux: 'z_B − z_A est l’affixe du vecteur $\\vec{AB}$ ; son module est la longueur AB.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-somme', 'v-calcul'] },
      enonce: 'Calcule |3 − 4i|.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-module', contexte: '3-4i' } },
      diagnostics: [{ si: { valeur: '25' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui : $\\sqrt{9 + 16}$ = 5.',
      retourFaux: '|3 − 4i| = $\\sqrt{3² + (−4)²}$ = √25 = 5.',
    },
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 't-somme'] },
      enonce: 'Calcule |(3 + 4i) + (−3 + 4i)|.',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'module-somme', contexte: '3+4i,-3+4i' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : la somme vaut 8i, de module 8.',
      retourFaux: 'On calcule d’abord la somme : 8i. Son module est 8. Ajouter les modules (5 + 5) donne 10, qui est faux.',
    },
    {
      id: 'q-pb-longueur',
      contexte: 'c-abc',
      accompagnement: { nouveauxCas: ['v-pb-triangle', 'v-pb-longueur'] },
      enonce: 'Calcule la longueur AC.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-points', contexte: 'abc' } },
      diagnostics: [{ si: { valeur: '25' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui : z_C − z_A = 4 − 3i, de module 5.',
      retourFaux: 'AC = |z_C − z_A| = |4 − 3i| = $\\sqrt{16 + 9}$ = 5.',
    },
    {
      id: 'q-pb-triangle',
      contexte: 'c-abc',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-triangle'] },
      enonce: 'On trouve AB = 5, AC = 5 et BC = √50. Le triangle ABC est :',
      format: { kind: 'choix', choix: ['rectangle isocèle en A', 'équilatéral', 'isocèle en A, non rectangle', 'rectangle en B'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nature-triangle', contexte: 'abc' } },
      retourJuste: 'Oui : AB = AC et AB² + AC² = 50 = BC².',
      retourFaux: 'AB = AC : isocèle en A. Et AB² + AC² = 25 + 25 = 50 = BC² : rectangle en A (Pythagore).',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-sens', 't-racine'] },
      enonce: 'Pour tout nombre complexe z, |z|² est égal à :',
      format: { kind: 'choix', choix: ['z·z̄', 'z²', '2 Re(z)', '|z|'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-module', contexte: 'carre' } },
      retourJuste: 'Oui : z·z̄ = a² + b² = |z|².',
      retourFaux: 'z·z̄ = a² + b² = |z|². z² n’est pas réel en général.',
    },
    {
      id: 'v-regle',
      accompagnement: { nouveauxCas: ['v-calcul', 't-somme'] },
      enonce: 'Laquelle de ces égalités est vraie pour tous nombres complexes z et z′ (z′ ≠ 0) ?',
      format: { kind: 'choix', choix: ['|z / z′| = |z| / |z′|', '|z − z′| = |z| − |z′|', '|z / z′| = |z| − |z′|', '|iz| = i|z|'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regles-module', contexte: 'quotient' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      retourJuste: 'Oui.',
      retourFaux: '|z / z′| = |z| / |z′|. Le module ne se distribue pas sur une somme ni une différence ; et |iz| = |z| (un module est réel).',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-calcul', 't-racine'] },
      enonce: 'L’ensemble des points M d’affixe z tels que |z| = 2 est :',
      format: { kind: 'choix', choix: ['le cercle de centre O et de rayon 2', 'le point d’affixe 2', 'la droite x = 2', 'le disque de centre O et de rayon 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-module', contexte: 'cercle' } },
      retourJuste: 'Oui : OM = 2.',
      retourFaux: '|z| = OM. OM = 2 décrit le cercle de centre O et de rayon 2 (le disque serait OM ≤ 2).',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-somme', 't-racine'] },
      enonce: 'Calcule |−5 + 12i|.',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-module', contexte: '-5+12i' } },
      diagnostics: [{ si: { valeur: '169' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui : √169 = 13.',
      retourFaux: '|−5 + 12i| = $\\sqrt{25 + 144}$ = √169 = 13.',
    },
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 't-somme'] },
      enonce: 'Calcule |(6 + 8i) + (6 − 8i)|.',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'module-somme', contexte: '6+8i,6-8i' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : la somme vaut 12.',
      retourFaux: 'La somme vaut 12, de module 12. Ajouter les modules (10 + 10 = 20) est faux.',
    },
    {
      id: 'v-pb-longueur',
      contexte: 'c-def',
      accompagnement: { nouveauxCas: ['v-pb-triangle', 't-racine'] },
      enonce: 'Calcule la longueur AC.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-points', contexte: 'def' } },
      diagnostics: [{ si: { valeur: '25' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui : z_C − z_A = −4 + 3i, de module 5.',
      retourFaux: 'AC = |z_C − z_A| = |−4 + 3i| = $\\sqrt{16 + 9}$ = 5.',
    },
    {
      id: 'v-pb-triangle',
      contexte: 'c-def',
      accompagnement: { nouveauxCas: ['v-calcul', 't-somme'] },
      enonce: 'On trouve AB = 5, AC = 5 et BC = √50. Le triangle ABC est :',
      format: { kind: 'choix', choix: ['rectangle isocèle en A', 'équilatéral', 'isocèle en A, non rectangle', 'rectangle en C'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nature-triangle', contexte: 'def' } },
      retourJuste: 'Oui.',
      retourFaux: 'AB = AC : isocèle en A. AB² + AC² = 50 = BC² : rectangle en A.',
    },

    // ─── Transferts ───
    {
      id: 't-racine',
      enonce: 'Calcule |6 − 8i|.',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-module', contexte: '6-8i' } },
      diagnostics: [{ si: { valeur: '100' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui : √100 = 10.',
      retourFaux: '|6 − 8i| = $\\sqrt{36 + 64}$ = √100 = 10.',
    },
    {
      id: 't-somme',
      enonce: 'Calcule |(5 + 12i) + (−5 + 12i)|.',
      format: { kind: 'nombre', attendu: '24' },
      evaluation: { niveau: 'application', situation: { capacite: 'module-somme', contexte: '5+12i,-5+12i' } },
      diagnostics: [{ si: { valeur: '26' }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : la somme vaut 24i, de module 24.',
      retourFaux: 'La somme vaut 24i, de module 24 (et non 13 + 13 = 26).',
    },

    // ─── Sondes ───
    {
      id: 's-racine',
      enonce: '|3 + 4i| vaut :',
      format: { kind: 'choix', choix: ['5', '25'], bonne: 0 },
      sonde: { hypothese: 'racine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '9 + 16 = 25 est le carré du module ; le module est √25 = 5.',
    },
    {
      id: 's-somme',
      enonce: 'Pour tous z et z′, a-t-on toujours |z + z′| = |z| + |z′| ?',
      format: { kind: 'choix', choix: ['Non, seulement |z + z′| ≤ |z| + |z′|', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'somme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Contre-exemple : |1 + (−1)| = 0, alors que |1| + |−1| = 2.',
    },
  ],
};

import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Coniques, sous-chapitre « Équations cartésiennes réduites » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Équations réduites (y² = 2px, x²/a² + y²/b² = 1, x²/a² − y²/b² = 1) ;
 * reconnaître Ax² + By² + Cx + Dy + E = 0 en complétant les carrés ; nature selon les signes de A et B ; centre.
 * Erreurs suivies : carré complété sans le terme correctif ; nature déduite à tort des signes.
 * Vérifications : src/tutor/coniques.test.ts (équations développées et comparées en plusieurs points).
 */

const FE: Figure = {
  description: 'Hyperbole d’équation (x − 1)²/4 − (y + 1)² = 1, de centre Ω(1 ; −1). Ses sommets sont (3 ; −1) et (−1 ; −1). C’est la courbe d’équation x² − 4y² − 2x − 8y − 7 = 0 après complétion des carrés.',
  cadre: { x: [-5, 7], y: [-5, 3] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '1+2/cos(t)', y: '-1+tan(t)', de: -1.25, a: 1.25 },
    { k: 'parametree', x: '1-2/cos(t)', y: '-1+tan(t)', de: -1.25, a: 1.25 },
    { k: 'point', en: [1, -1], nom: 'Ω', ton: 'accent' },
    { k: 'point', en: [3, -1] },
    { k: 'point', en: [-1, -1] },
  ],
};

export const SEANCE_MATHS_CONIQUES_EQUATIONS_REDUITES: Seance = {
  id: 'seance-maths-coniques-equations-reduites',
  titre: 'Reconnaître une conique par son équation',
  subjectId: 'maths',
  objectif: 'Ramener une équation à une forme réduite pour reconnaître la conique et son centre.',
  objectifs: [
    'Connaître les trois équations réduites.',
    'Reconnaître la nature d’une conique sur son équation générale.',
    'Compléter les carrés pour trouver le centre et la forme réduite.',
  ],
  chapterId: 'coniques',
  notions: ['coniques'],
  competencyId: 'maths.coniques.elements',
  sousChapitre: 'maths/coniques/equations-cartesiennes-reduites',
  review: 'pending',
  variantes: {
    'q-ellipse': ['v-ellipse'],
    'q-parabole': ['v-parabole'],
    'q-signes': ['v-signes'],
    'q-carre': ['v-carre'],
    'q-pb-constante': ['v-pb-constante'],
    'q-pb-centre': ['v-pb-centre'],
    'q-pb-nature': ['v-pb-nature'],
    'q-pb-a': ['v-pb-a'],
  },
  limite: 'Les calculs complets se rédigent sur papier : ici on vérifie chaque étape clé.',

  deroule: [
    { kind: 'explication', id: 'e-reduites' },
    { kind: 'question', id: 'q-ellipse' },
    { kind: 'question', id: 'q-parabole' },
    { kind: 'question', id: 'q-signes' },
    { kind: 'explication', id: 'e-carres' },
    { kind: 'question', id: 'q-carre' },
    { kind: 'question', id: 'q-pb-constante' },
    { kind: 'question', id: 'q-pb-centre' },
    { kind: 'question', id: 'q-pb-nature' },
    { kind: 'question', id: 'q-pb-a' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-c', titre: 'Une équation', texte: 'Γ est la courbe d’équation x² + 4y² − 2x + 16y + 13 = 0. On complète les carrés : x² − 2x = (x − 1)² − 1 et 4y² + 16y = 4(y + 2)² − 16.' },
    { id: 'c-d', titre: 'Une autre équation', texte: 'Γ est la courbe d’équation 9x² − 4y² + 36x + 8y − 4 = 0. On complète les carrés : 9x² + 36x = 9(x + 2)² − 36 et −4y² + 8y = −4(y − 1)² + 4.' },
  ],

  explications: [
    {
      id: 'e-reduites',
      titre: 'Les trois équations réduites',
      approches: [
        {
          titre: 'Réduites, puis équation générale',
          texte: 'Dans un repère adapté :\nParabole : y² = 2px (p > 0).\nEllipse : x²/a² + y²/b² = 1.\nHyperbole : x²/a² − y²/b² = 1.\nLe signe entre les deux carrés distingue ellipse (+) et hyperbole (−) ; un seul carré : parabole.\n\nÉquation générale Ax² + By² + Cx + Dy + E = 0 :\nA et B de même signe : ellipse (cercle si A = B), un point ou le vide ;\nA et B de signes contraires : hyperbole ou deux droites ;\nA = 0 ou B = 0 : parabole ou cas dégénéré.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On regarde les deux carrés x² et y². Même signe : ellipse. Signes contraires : hyperbole. Un seul des deux : parabole.',
        },
      ],
      exemple: { enonce: 'Nature de 4x² + 9y² = 36.', etapes: ['On divise par 36 pour avoir 1 à droite : x²/9 + y²/4 = 1.', 'Signe + entre les carrés : ellipse.', 'a = 3 et b = 2.'] },
    },
    {
      id: 'e-carres',
      titre: 'Compléter les carrés',
      approches: [
        {
          titre: 'La règle',
          texte: 'x² + 2kx = (x + k)² − k². On n’oublie pas le terme −k².\n\nAvec un coefficient devant x² : 4y² + 16y = 4(y² + 4y) = 4[(y + 2)² − 4] = 4(y + 2)² − 16.',
        },
        {
          titre: 'Exemple du cours',
          texte: 'x² − 4y² − 2x − 8y − 7 = 0 devient (x − 1)² − 1 − 4(y + 1)² + 4 − 7 = 0, soit (x − 1)²/4 − (y + 1)² = 1 : hyperbole de centre Ω(1 ; −1).',
          figure: FE,
        },
      ],
      exemple: { enonce: 'x² − 6x.', etapes: ['k = −3.', '(x − 3)² − 9.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Méthode',
          texte: 'Compléter les carrés (sans oublier les termes correctifs), regrouper les constantes, diviser pour obtenir 1 à droite.',
        },
        {
          titre: 'Lecture',
          texte: 'Même signe : ellipse ; signes contraires : hyperbole ; un seul carré : parabole. Le centre se lit dans (x − x₀)² et (y − y₀)².',
        },
      ],
      exemple: { enonce: '(x + 2)²/4 − (y − 1)²/9 = 1.', etapes: ['Hyperbole.', 'Centre (−2 ; 1), a = 2.'] },
    },
    {
      id: 'x-carre',
      titre: 'Le terme correctif',
      approches: [
        {
          titre: 'Le piège',
          texte: '(x − 1)² = x² − 2x + 1 : il y a un 1 en trop. Donc x² − 2x = (x − 1)² − 1.\n\nOublier ce −1 (et le −16 pour y) change la constante, donc la taille de la conique, et peut même faire croire que l’ensemble est vide.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Redévelopper : 4(y + 2)² − 16 = 4y² + 16y + 16 − 16 = 4y² + 16y.',
        },
      ],
      exemple: { enonce: 'x² + 4x.', etapes: ['(x + 2)² − 4.', 'Contrôle : x² + 4x + 4 − 4.'] },
    },
    {
      id: 'x-signes',
      titre: 'Les signes de A et B',
      approches: [
        {
          titre: 'La règle',
          texte: 'Regarder les coefficients de x² ET de y² : 3x² + 5y² (même signe) donne une ellipse ; 3x² − 5y² (signes contraires) une hyperbole.\n\nLes termes en x et en y, et la constante, ne changent pas la nature (sauf cas dégénérés).',
        },
        {
          titre: 'Pourquoi',
          texte: 'Après complétion, on obtient A(x − x₀)² + B(y − y₀)² = k : c’est la forme réduite d’une ellipse si A et B ont le même signe.',
        },
      ],
      exemple: { enonce: '9x² − 4y² + 36x + 8y − 4 = 0.', etapes: ['9 > 0, −4 < 0.', 'Hyperbole.'] },
    },
  ],

  hypotheses: [
    { id: 'carre', erreurId: 'maths.coniques.carre-sans-correctif', libelle: 'tu as peut-être oublié le terme correctif en complétant le carré', sondes: ['s-carre'], explication: 'x-carre', transferts: ['t-carre'] },
    { id: 'signes', erreurId: 'maths.coniques.nature-signes', libelle: 'tu as peut-être mal lu la nature à partir des signes des coefficients de x² et de y²', sondes: ['s-signes'], explication: 'x-signes', transferts: ['t-signes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ellipse',
      accompagnement: { nouveauxCas: ['v-parabole', 'v-ellipse'] },
      enonce: 'L’équation réduite d’une ellipse de centre O et d’axes portés par les axes du repère est :',
      format: { kind: 'choix', choix: ['x²/a² + y²/b² = 1', 'x²/a² − y²/b² = 1', 'y² = 2px', 'x² + y² = 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reduite', contexte: 'ellipse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le signe moins entre les carrés donne une hyperbole.' },
        { si: { choix: 2 }, texte: 'Un seul carré : c’est une parabole.' },
        { si: { choix: 3 }, texte: 'x² + y² = 0 n’est que le point O.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Ellipse : x²/a² + y²/b² = 1 (le signe + entre les carrés).',
    },
    {
      id: 'q-parabole',
      accompagnement: { nouveauxCas: ['v-ellipse', 'v-parabole'] },
      enonce: 'L’équation y² = 2px (p > 0) est celle :',
      format: { kind: 'choix', choix: ['d’une parabole de sommet O', 'd’une ellipse', 'd’une hyperbole', 'd’un cercle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reduite-parabole', contexte: 'forme' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une ellipse a deux carrés, x² et y².' },
        { si: { choix: 2 }, texte: 'Une hyperbole a deux carrés de signes contraires.' },
        { si: { choix: 3 }, texte: 'Un cercle a x² et y² avec le même coefficient.' },
      ],
      retourJuste: 'Oui : un seul carré.',
      retourFaux: 'Un seul carré (y²) : parabole.',
    },
    {
      id: 'q-signes',
      accompagnement: { nouveauxCas: ['v-carre', 'v-signes'] },
      enonce: 'La courbe d’équation 3x² + 5y² − 6x + 10y − 7 = 0 est, si elle n’est pas dégénérée :',
      format: { kind: 'choix', choix: ['une ellipse', 'une hyperbole', 'une parabole', 'deux droites'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signes', contexte: 'meme-signe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '3 et 5 sont de même signe : ellipse, pas hyperbole.' },
        { si: { choix: 2 }, texte: 'Il y a les deux carrés x² et y² : pas une parabole.' },
        { si: { choix: 3 }, texte: 'Deux droites viennent de coefficients de signes contraires.' },
      ],
      retourJuste: 'Oui : 3 et 5 sont de même signe.',
      retourFaux: 'Coefficients de x² et y² de même signe : ellipse.',
    },
    {
      id: 'q-carre',
      accompagnement: { nouveauxCas: ['v-signes', 'v-carre'] },
      enonce: 'x² − 6x est égal à :',
      format: { kind: 'choix', choix: ['(x − 3)² − 9', '(x − 3)²', '(x − 6)² − 36', '(x + 3)² − 9'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'carre', contexte: 'unitaire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le terme correctif −9 : (x − 3)² = x² − 6x + 9.' },
        { si: { choix: 2 }, texte: 'On prend la MOITIÉ du coefficient de x : k = −3, pas −6.' },
        { si: { choix: 3 }, texte: 'Le signe : x² − 6x donne (x − 3)², pas (x + 3)².' },
      ],
      retourJuste: 'Oui : (x − 3)² = x² − 6x + 9.',
      retourFaux: '(x − 3)² = x² − 6x + 9, donc x² − 6x = (x − 3)² − 9.',
    },
    {
      id: 'q-pb-constante',
      contexte: 'c-c',
      accompagnement: { nouveauxCas: ['v-pb-nature', 'v-pb-constante'] },
      enonce: 'L’équation devient (x − 1)² + 4(y + 2)² = k. Que vaut k ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'constante', contexte: 'c' } },
      diagnostics: [{ si: { valeur: '-13' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : 1 + 16 − 13.',
      retourFaux: '(x − 1)² − 1 + 4(y + 2)² − 16 + 13 = 0, donc k = 1 + 16 − 13 = 4.',
    },
    {
      id: 'q-pb-centre',
      contexte: 'c-c',
      accompagnement: { nouveauxCas: ['v-pb-constante', 'v-pb-centre'] },
      enonce: 'Quelle est l’ordonnée du centre de Γ ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'centre', contexte: 'c' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : centre (1 ; −2).',
      retourFaux: '(y + 2)² = (y − (−2))² : ordonnée −2.',
    },
    {
      id: 'q-pb-nature',
      contexte: 'c-c',
      accompagnement: { nouveauxCas: ['v-pb-constante', 'v-pb-nature'] },
      enonce: 'Quelle est la nature de Γ ?',
      format: { kind: 'choix', choix: ['une ellipse', 'une hyperbole', 'une parabole', 'l’ensemble vide'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature', contexte: 'c' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }, { si: { choix: 3 }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : (x − 1)²/4 + (y + 2)² = 1.',
      retourFaux: '(x − 1)² + 4(y + 2)² = 4 avec 4 > 0 : ellipse (x − 1)²/4 + (y + 2)² = 1.',
    },
    {
      id: 'q-pb-a',
      contexte: 'c-c',
      accompagnement: { nouveauxCas: ['v-pb-constante', 'v-pb-a'] },
      enonce: 'Dans la forme réduite (x − 1)²/a² + (y + 2)²/b² = 1, que vaut a (a > 0) ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'demi-axe', contexte: 'c' } },
      retourJuste: 'Oui : a² = 4.',
      retourFaux: 'On divise par 4 : (x − 1)²/4 + (y + 2)²/1 = 1, donc a² = 4 et a = 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-ellipse',
      accompagnement: { nouveauxCas: ['v-parabole', 't-signes'] },
      enonce: 'L’équation réduite d’une hyperbole de centre O, d’axe focal (Ox), est :',
      format: { kind: 'choix', choix: ['x²/a² − y²/b² = 1', 'x²/a² + y²/b² = 1', 'x² = 2py', 'xy = 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reduite', contexte: 'hyperbole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Hyperbole : x²/a² − y²/b² = 1.',
    },
    {
      id: 'v-parabole',
      accompagnement: { nouveauxCas: ['v-ellipse', 't-carre'] },
      enonce: 'L’équation x² = 6y est celle :',
      format: { kind: 'choix', choix: ['d’une parabole de sommet O', 'd’une ellipse', 'd’une hyperbole', 'd’une droite'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reduite-parabole', contexte: 'verticale' } },
      retourJuste: 'Oui : d’axe (Oy).',
      retourFaux: 'Un seul carré : parabole, ici tournée vers le haut.',
    },
    {
      id: 'v-signes',
      accompagnement: { nouveauxCas: ['v-carre', 't-signes'] },
      enonce: 'La courbe d’équation 2x² − 3y² + 4x + 6y − 10 = 0 est, si elle n’est pas dégénérée :',
      format: { kind: 'choix', choix: ['une hyperbole', 'une ellipse', 'une parabole', 'un cercle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signes', contexte: 'signes-contraires' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : 2 et −3 sont de signes contraires.',
      retourFaux: 'Signes contraires devant x² et y² : hyperbole.',
    },
    {
      id: 'v-carre',
      accompagnement: { nouveauxCas: ['v-signes', 't-carre'] },
      enonce: '2y² + 12y est égal à :',
      format: { kind: 'choix', choix: ['2(y + 3)² − 18', '2(y + 3)²', '2(y + 3)² − 9', '(2y + 3)² − 9'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'carre', contexte: 'coefficient' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre'] }, { si: { choix: 2 }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : 2[(y + 3)² − 9].',
      retourFaux: '2(y² + 6y) = 2[(y + 3)² − 9] = 2(y + 3)² − 18.',
    },
    {
      id: 'v-pb-constante',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-nature', 't-carre'] },
      enonce: 'L’équation devient 9(x + 2)² − 4(y − 1)² = k. Que vaut k ?',
      format: { kind: 'nombre', attendu: '36' },
      evaluation: { niveau: 'application', situation: { capacite: 'constante', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : 36 − 4 + 4.',
      retourFaux: '9(x + 2)² − 36 − 4(y − 1)² + 4 − 4 = 0, donc k = 36.',
    },
    {
      id: 'v-pb-centre',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-constante', 't-signes'] },
      enonce: 'Quelle est l’abscisse du centre de Γ ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'centre', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : centre (−2 ; 1).',
      retourFaux: '(x + 2)² = (x − (−2))² : abscisse −2.',
    },
    {
      id: 'v-pb-nature',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-constante', 't-carre'] },
      enonce: 'Quelle est la nature de Γ ?',
      format: { kind: 'choix', choix: ['une hyperbole', 'une ellipse', 'une parabole', 'l’ensemble vide'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature', contexte: 'd' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : (x + 2)²/4 − (y − 1)²/9 = 1.',
      retourFaux: 'Signes contraires : hyperbole (x + 2)²/4 − (y − 1)²/9 = 1.',
    },
    {
      id: 'v-pb-a',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-constante', 't-signes'] },
      enonce: 'Dans la forme réduite (x + 2)²/a² − (y − 1)²/b² = 1, que vaut a (a > 0) ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'demi-axe', contexte: 'd' } },
      retourJuste: 'Oui : a² = 36 / 9 = 4.',
      retourFaux: 'On divise par 36 : (x + 2)²/4 − (y − 1)²/9 = 1, donc a = 2 (et b = 3).',
    },

    // ─── Transferts ───
    {
      id: 't-carre',
      enonce: 'x² + 4x est égal à :',
      format: { kind: 'choix', choix: ['(x + 2)² − 4', '(x + 2)²'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'carre', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre'] }],
      retourJuste: 'Oui.',
      retourFaux: '(x + 2)² = x² + 4x + 4 : il faut retirer 4.',
    },
    {
      id: 't-signes',
      enonce: 'La courbe d’équation 4x² + 9y² = 36 est :',
      format: { kind: 'choix', choix: ['une ellipse', 'une hyperbole'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'signes', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : x²/9 + y²/4 = 1.',
      retourFaux: 'Même signe : ellipse x²/9 + y²/4 = 1.',
    },

    // ─── Sondes ───
    {
      id: 's-carre',
      enonce: '(x − 1)² est égal à :',
      format: { kind: 'choix', choix: ['x² − 2x + 1', 'x² − 2x'], bonne: 0 },
      sonde: { hypothese: 'carre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : d’où x² − 2x = (x − 1)² − 1.',
      retourFaux: '(x − 1)² = x² − 2x + 1.',
    },
    {
      id: 's-signes',
      enonce: 'Les coefficients de x² et de y² sont de signes contraires. La conique (non dégénérée) est :',
      format: { kind: 'choix', choix: ['une hyperbole', 'une ellipse'], bonne: 0 },
      sonde: { hypothese: 'signes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Signes contraires : hyperbole.',
    },
  ],
};

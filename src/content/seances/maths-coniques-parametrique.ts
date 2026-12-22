import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Coniques, sous-chapitre « Représentation paramétrique » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * COURS PARTIEL : le cours `maths-coniques` ne traite pas les représentations paramétriques ; les explications de
 * cette séance portent le contenu et doivent être relues avec une attention particulière.
 * Type de savoir : objet géométrique. Ellipse x = a cos t, y = b sin t ; hyperbole x = a / cos t, y = b tan t ;
 * parabole y² = 2px : x = t²/(2p), y = t ; élimination du paramètre ; t n'est pas l'angle polaire de M
 * (c'est celui du point du cercle principal).
 * Erreurs suivies : a et b échangés ; paramètre pris pour l'angle (Ox, OM).
 * Vérifications : src/tutor/coniques.test.ts (points calculés et vérifiés sur l'équation cartésienne).
 */

const C4 = Math.SQRT1_2;
const FP: Figure = {
  description: 'Ellipse x²/25 + y²/9 = 1 et son cercle principal, de centre O et de rayon 5. Le point P du cercle d’angle π/4 est sur la droite y = x ; le point M de l’ellipse de paramètre t = π/4 a la même abscisse que P, mais il est plus bas : il n’est pas sur la droite y = x.',
  cadre: { x: [-6, 6], y: [-5.5, 5.5] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '5*cos(t)', y: '5*sin(t)', de: 0, a: 6.2832, ton: 'gris' },
    { k: 'parametree', x: '5*cos(t)', y: '3*sin(t)', de: 0, a: 6.2832 },
    { k: 'droite', par: [0, 0], vers: [1, 1], pointille: true, ton: 'second' },
    { k: 'segment', de: [5 * C4, 5 * C4], a: [5 * C4, 3 * C4], pointille: true, ton: 'gris' },
    { k: 'point', en: [5 * C4, 5 * C4], nom: 'P' },
    { k: 'point', en: [5 * C4, 3 * C4], nom: 'M', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_CONIQUES_PARAMETRIQUE: Seance = {
  id: 'seance-maths-coniques-parametrique',
  titre: 'Représentation paramétrique d’une conique',
  subjectId: 'maths',
  objectif: 'Utiliser une représentation paramétrique d’une ellipse, d’une hyperbole ou d’une parabole.',
  objectifs: [
    'Connaître une représentation paramétrique de chaque conique.',
    'Savoir pourquoi elle convient (éliminer le paramètre).',
    'Savoir ce que représente t.',
  ],
  chapterId: 'coniques',
  notions: ['coniques'],
  competencyId: 'maths.coniques.elements',
  sousChapitre: 'maths/coniques/representation-parametrique',
  review: 'pending',
  variantes: {
    'q-ellipse': ['v-ellipse'],
    'q-parabole': ['v-parabole'],
    'q-elimination': ['v-elimination'],
    'q-angle': ['v-angle'],
    'q-pb-x': ['v-pb-x'],
    'q-pb-y': ['v-pb-y'],
    'q-pb-reconnaitre': ['v-pb-reconnaitre'],
    'q-pb-polaire': ['v-pb-polaire'],
  },
  limite: 'Le tracé point par point se fait sur papier ou à la calculatrice : ici on vérifie les formules et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-parametres' },
    { kind: 'question', id: 'q-ellipse' },
    { kind: 'question', id: 'q-parabole' },
    { kind: 'question', id: 'q-elimination' },
    { kind: 'question', id: 'q-pb-x' },
    { kind: 'question', id: 'q-pb-y' },
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-angle' },
    { kind: 'question', id: 'q-pb-reconnaitre' },
    { kind: 'question', id: 'q-pb-polaire' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e', titre: 'Une ellipse', texte: 'L’ellipse E a pour équation x²/25 + y²/9 = 1. On la décrit par x = 5 cos t et y = 3 sin t, t parcourant [0 ; 2π[.' },
    { id: 'c-f', titre: 'Une autre ellipse', texte: 'L’ellipse E a pour équation x²/36 + y²/4 = 1. On la décrit par x = 6 cos t et y = 2 sin t, t parcourant [0 ; 2π[.' },
  ],

  explications: [
    {
      id: 'e-parametres',
      titre: 'Décrire une conique avec un paramètre',
      approches: [
        {
          titre: 'Les trois représentations, et pourquoi',
          texte: 'Ellipse x²/a² + y²/b² = 1 : x = a cos t, y = b sin t, t ∈ [0 ; 2π[.\nHyperbole x²/a² − y²/b² = 1 : x = a / cos t, y = b tan t (cos t ≠ 0).\nParabole y² = 2px : x = t²/(2p), y = t, t réel.\nLe coefficient a, lu sous x², va avec x.\n\nPourquoi (on élimine t) : pour l’ellipse, x/a = cos t et y/b = sin t, donc x²/a² + y²/b² = cos²t + sin²t = 1. Pour la parabole, t = y, donc x = y²/(2p).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Quand t avance, le point (x ; y) se promène sur la courbe. Pour l’ellipse, c’est le cercle (cos t ; sin t) étiré de a en largeur et de b en hauteur.',
        },
      ],
      exemple: { enonce: 'x²/25 + y²/9 = 1, point de paramètre t = π/3.', etapes: ['a = 5 (sous x²) et b = 3.', 'x = 5 cos(π/3) = 5 × 1/2 = 5/2.', 'y = 3 sin(π/3) = 3√3/2.'] },
    },
    {
      id: 'e-sens',
      titre: 'Que représente t ?',
      approches: [
        {
          titre: 'Pas l’angle de M',
          texte: 'Pour une ellipse, t n’est PAS l’angle (Ox, OM). C’est l’angle du point P du cercle principal (centre O, rayon a) qui a la même abscisse que M.\n\nPour t = π/4, P est sur y = x, mais M est plus bas, sur y = (b/a)x.',
          figure: FP,
        },
        {
          titre: 'Le cas du cercle',
          texte: 'Si a = b, l’ellipse est un cercle et M = P : là seulement, t est l’angle (Ox, OM).',
        },
      ],
      exemple: { enonce: 'x = 5 cos t, y = 3 sin t, t = π/4.', etapes: ['M(5√2/2 ; 3√2/2).', 'y/x = 3/5 ≠ 1 : M n’est pas sur y = x.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Formules',
          texte: 'Ellipse : (a cos t ; b sin t). Hyperbole : (a / cos t ; b tan t). Parabole y² = 2px : (t²/(2p) ; t).',
        },
        {
          titre: 'Pièges',
          texte: 'a va avec x (le nombre sous x²). t est l’angle du cercle principal, pas celui de M (sauf pour un cercle).',
        },
      ],
      exemple: { enonce: 'x = 3 cos t, y = 5 sin t.', etapes: ['x²/9 + y²/25 = 1.', 'Grand axe vertical.'] },
    },
    {
      id: 'x-axes',
      titre: 'a va avec x',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Pour x²/25 + y²/9 = 1, a² = 25 est sous x² : x = 5 cos t et y = 3 sin t.\n\nÉchanger donne x = 3 cos t, y = 5 sin t : c’est l’ellipse x²/9 + y²/25 = 1, tournée d’un quart de tour.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Pour t = 0, on doit obtenir le sommet (a ; 0) : ici (5 ; 0), qui vérifie 25/25 + 0 = 1.',
        },
      ],
      exemple: { enonce: 'x²/49 + y²/4 = 1.', etapes: ['x = 7 cos t, y = 2 sin t.'] },
    },
    {
      id: 'x-angle',
      titre: 't n’est pas l’angle polaire',
      approches: [
        {
          titre: 'Sur la figure',
          texte: 'Le point P(5 cos t ; 5 sin t) du cercle principal fait l’angle t avec (Ox). M(5 cos t ; 3 sin t) a été « écrasé » verticalement : son angle est plus petit.',
          figure: FP,
        },
        {
          titre: 'Le calcul',
          texte: 'tan de l’angle (Ox, OM) = y/x = (b sin t)/(a cos t) = (b/a) tan t, différent de tan t dès que a ≠ b.',
        },
      ],
      exemple: { enonce: 'a = 6, b = 2, t = π/4.', etapes: ['y/x = 2/6 = 1/3.', 'M est sur y = x/3.'] },
    },
  ],

  hypotheses: [
    { id: 'axes', erreurId: 'maths.coniques.parametre-axes-inverses', libelle: 'tu as peut-être échangé a et b dans la représentation paramétrique', sondes: ['s-axes'], explication: 'x-axes', transferts: ['t-axes'] },
    { id: 'angle', erreurId: 'maths.coniques.parametre-angle-polaire', libelle: 'tu as peut-être pris le paramètre t pour l’angle (Ox, OM)', sondes: ['s-angle'], explication: 'x-angle', transferts: ['t-angle'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ellipse',
      accompagnement: { nouveauxCas: ['v-parabole', 'v-ellipse'] },
      enonce: 'Une représentation paramétrique de l’ellipse x²/a² + y²/b² = 1 est :',
      format: { kind: 'choix', choix: ['x = a cos t, y = b sin t', 'x = b cos t, y = a sin t', 'x = a / cos t, y = b tan t', 'x = a t, y = b t'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'ellipse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as échangé a et b : a, lu sous x², va avec x.' },
        { si: { choix: 2 }, texte: 'a/cos t et b tan t, c’est l’hyperbole.' },
        { si: { choix: 3 }, texte: '(at ; bt) décrit une droite, pas une ellipse.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Ellipse : x = a cos t, y = b sin t.',
    },
    {
      id: 'q-parabole',
      accompagnement: { nouveauxCas: ['v-ellipse', 'v-parabole'] },
      enonce: 'Une représentation paramétrique de la parabole y² = 2px est :',
      format: { kind: 'choix', choix: ['x = t²/(2p), y = t', 'x = t, y = t²/(2p)', 'x = 2p t², y = t', 'x = p cos t, y = p sin t'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-parabole', contexte: 'parabole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as échangé x et y : c’est y qui est au carré dans y² = 2px, donc y = t.' },
        { si: { choix: 2 }, texte: 'x = t²/(2p) : on divise par 2p, on ne multiplie pas.' },
        { si: { choix: 3 }, texte: 'Cosinus et sinus décrivent un cercle, pas une parabole.' },
      ],
      retourJuste: 'Oui : y = t, puis x = y²/(2p).',
      retourFaux: 'On pose y = t ; l’équation donne x = t²/(2p).',
    },
    {
      id: 'q-elimination',
      accompagnement: { nouveauxCas: ['v-angle', 'v-elimination'] },
      enonce: 'Pourquoi le point (a cos t ; b sin t) est-il sur l’ellipse x²/a² + y²/b² = 1 pour tout t ?',
      format: { kind: 'choix', choix: ['Parce que cos²t + sin²t = 1', 'Parce que cos t + sin t = 1', 'Parce que a > b', 'Ce n’est vrai que pour t = 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'elimination', contexte: 'ellipse' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'cos t + sin t n’est pas toujours 1 (pour t = π/4, il vaut √2). Ce sont les CARRÉS dont la somme vaut 1.' },
        { si: { choix: 2 }, texte: 'a > b n’intervient pas : c’est cos²t + sin²t = 1.' },
        { si: { choix: 3 }, texte: 'C’est vrai pour tout t, grâce à cos²t + sin²t = 1.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'x²/a² + y²/b² = cos²t + sin²t = 1.',
    },
    {
      id: 'q-angle',
      accompagnement: { nouveauxCas: ['v-elimination', 'v-angle'] },
      enonce: 'Pour l’ellipse x = a cos t, y = b sin t avec a ≠ b, le paramètre t est :',
      format: { kind: 'choix', choix: ['l’angle du point du cercle principal de même abscisse que M', 'l’angle (Ox, OM)', 'la longueur OM', 'l’abscisse de M'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'angle', contexte: 'ellipse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }],
      retourJuste: 'Oui.',
      retourFaux: 't est l’angle du point P du cercle de rayon a, pas l’angle de M (sauf si a = b).',
    },
    {
      id: 'q-pb-x',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-reconnaitre', 'v-pb-x'] },
      enonce: 'Quelle est l’abscisse du point de E de paramètre t = π/3 ?',
      format: { kind: 'nombre', attendu: '5/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'abscisse', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '3/2' }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : 5 × 1/2.',
      retourFaux: 'x = 5 cos(π/3) = 5/2.',
    },
    {
      id: 'q-pb-y',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-reconnaitre', 'v-pb-y'] },
      enonce: 'Quelle est l’ordonnée du point de E de paramètre t = π/6 ?',
      format: { kind: 'nombre', attendu: '3/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'ordonnee', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '5/2' }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : 3 × 1/2.',
      retourFaux: 'y = 3 sin(π/6) = 3/2.',
    },
    {
      id: 'q-pb-reconnaitre',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-reconnaitre'] },
      enonce: 'La courbe x = 4 cos t, y = 2 sin t (t ∈ [0 ; 2π[) a pour équation :',
      format: { kind: 'choix', choix: ['x²/16 + y²/4 = 1', 'x²/4 + y²/16 = 1', 'x²/16 − y²/4 = 1', 'x² + y² = 16'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre', contexte: 'quatre-deux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : cos²t + sin²t = 1.',
      retourFaux: 'x/4 = cos t, y/2 = sin t : x²/16 + y²/4 = 1.',
    },
    {
      id: 'q-pb-polaire',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-polaire'] },
      enonce: 'Le point M de E de paramètre t = π/4 est sur la droite :',
      format: { kind: 'choix', choix: ['y = (3/5)x', 'y = x', 'y = (5/3)x', 'y = 3x'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'polaire', contexte: 'e' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }, { si: { choix: 2 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : y/x = 3 sin t / (5 cos t) = 3/5.',
      retourFaux: 'M(5√2/2 ; 3√2/2) : y/x = 3/5. t = π/4 n’est pas l’angle de M.',
    },

    // ─── Variantes ───
    {
      id: 'v-ellipse',
      accompagnement: { nouveauxCas: ['v-parabole', 't-axes'] },
      enonce: 'Une représentation paramétrique de l’hyperbole x²/a² − y²/b² = 1 est :',
      format: { kind: 'choix', choix: ['x = a / cos t, y = b tan t', 'x = a cos t, y = b sin t', 'x = b / cos t, y = a tan t', 'x = a tan t, y = b / cos t'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'hyperbole' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Hyperbole : x = a / cos t, y = b tan t.',
    },
    {
      id: 'v-parabole',
      accompagnement: { nouveauxCas: ['v-ellipse', 't-angle'] },
      enonce: 'Une représentation paramétrique de la parabole y² = 4x est :',
      format: { kind: 'choix', choix: ['x = t²/4, y = t', 'x = t, y = t²/4', 'x = 4t², y = t', 'x = 2t², y = t'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-parabole', contexte: 'quatre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : 2p = 4.',
      retourFaux: 'y = t, x = t²/4.',
    },
    {
      id: 'v-elimination',
      accompagnement: { nouveauxCas: ['v-angle', 't-axes'] },
      enonce: 'Pourquoi le point (a / cos t ; b tan t) est-il sur l’hyperbole x²/a² − y²/b² = 1 ?',
      format: { kind: 'choix', choix: ['Parce que 1/cos²t − tan²t = 1', 'Parce que cos²t + sin²t = 1', 'Parce que tan t = sin t', 'Ce n’est vrai que pour t = 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'elimination', contexte: 'hyperbole' } },
      retourJuste: 'Oui : (1 − sin²t)/cos²t = 1.',
      retourFaux: 'x²/a² − y²/b² = 1/cos²t − sin²t/cos²t = cos²t/cos²t = 1.',
    },
    {
      id: 'v-angle',
      accompagnement: { nouveauxCas: ['v-elimination', 't-angle'] },
      enonce: 'Pour le cercle x = 2 cos t, y = 2 sin t, le paramètre t est-il l’angle (Ox, OM) ?',
      format: { kind: 'choix', choix: ['Oui : pour un cercle, M est sur le cercle principal', 'Non, jamais', 'Seulement pour t = 0', 'Seulement si t > 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'angle', contexte: 'cercle' } },
      retourJuste: 'Oui : a = b, M = P.',
      retourFaux: 'Pour un cercle, a = b : M est le point d’angle t.',
    },
    {
      id: 'v-pb-x',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-reconnaitre', 't-axes'] },
      enonce: 'Quelle est l’abscisse du point de E de paramètre t = π/3 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'abscisse', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : 6 × 1/2.',
      retourFaux: 'x = 6 cos(π/3) = 3.',
    },
    {
      id: 'v-pb-y',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-reconnaitre', 't-angle'] },
      enonce: 'Quelle est l’ordonnée du point de E de paramètre t = π/6 ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'ordonnee', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : 2 × 1/2.',
      retourFaux: 'y = 2 sin(π/6) = 1.',
    },
    {
      id: 'v-pb-reconnaitre',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-axes'] },
      enonce: 'La courbe x = 3 cos t, y = 5 sin t (t ∈ [0 ; 2π[) a pour équation :',
      format: { kind: 'choix', choix: ['x²/9 + y²/25 = 1', 'x²/25 + y²/9 = 1', 'x²/9 − y²/25 = 1', 'x² + y² = 25'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre', contexte: 'trois-cinq' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : grand axe vertical.',
      retourFaux: 'x/3 = cos t, y/5 = sin t : x²/9 + y²/25 = 1.',
    },
    {
      id: 'v-pb-polaire',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-angle'] },
      enonce: 'Le point M de E de paramètre t = π/4 est sur la droite :',
      format: { kind: 'choix', choix: ['y = x/3', 'y = x', 'y = 3x', 'y = 6x'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'polaire', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }, { si: { choix: 2 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : y/x = 2/6.',
      retourFaux: 'y/x = 2 sin t / (6 cos t) = 1/3 pour t = π/4.',
    },

    // ─── Transferts ───
    {
      id: 't-axes',
      enonce: 'Une représentation paramétrique de l’ellipse x²/49 + y²/4 = 1 est :',
      format: { kind: 'choix', choix: ['x = 7 cos t, y = 2 sin t', 'x = 2 cos t, y = 7 sin t'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'formule', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : a = 7 va avec x.',
      retourFaux: 'a² = 49 est sous x² : x = 7 cos t.',
    },
    {
      id: 't-angle',
      enonce: 'Sur l’ellipse x = 4 cos t, y = sin t, le point de paramètre π/4 est-il sur la droite y = x ?',
      format: { kind: 'choix', choix: ['Non : il est sur y = x/4', 'Oui, puisque t = π/4'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'polaire', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y/x = sin t / (4 cos t) = 1/4 pour t = π/4.',
    },

    // ─── Sondes ───
    {
      id: 's-axes',
      enonce: 'Pour t = 0, le point x = a cos t, y = b sin t est :',
      format: { kind: 'choix', choix: ['(a ; 0)', '(b ; 0)'], bonne: 0 },
      sonde: { hypothese: 'axes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : le sommet sur (Ox).',
      retourFaux: 'cos 0 = 1, sin 0 = 0 : (a ; 0).',
    },
    {
      id: 's-angle',
      enonce: 'Pour une ellipse non circulaire, le paramètre t est-il l’angle (Ox, OM) ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'angle', pour: [{ choix: 1 }] },
      retourJuste: 'C’est bien cela : t est l’angle du point du cercle principal.',
      retourFaux: 'Non : y/x = (b/a) tan t.',
    },
  ],
};

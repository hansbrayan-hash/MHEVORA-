import type { Figure } from '@/math/figure';
import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PILOTE M1-4 — Terminale C, Mathématiques, Coniques : les éléments caractéristiques.
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Le gabarit (src/content/parcours/methodes.ts) impose une FIGURE et demande de
 * lire sur une figure, de calculer un élément caractéristique et de relier figure et calcul dans un même problème.
 * Déroulé :
 *   une famille de courbes (MF = e·MH ; l'excentricité décide du type) → l'ellipse lue sur sa figure (sommets,
 *   foyers, c² = a² − b², excentricité) → l'hyperbole (c² = a² + b², asymptotes) et le passage figure → équation →
 *   la parabole (foyer à p/2) → un problème : l'arche d'un pont → nouveaux cas (axe vertical, antenne parabolique).
 *
 * Notations du cours MHÉVORA (src/content/lessons/maths-coniques.ts) : y² = 2px ; x²/a² ± y²/b² = 1 ; e = c/a.
 * Toutes les valeurs ont été vérifiées par calcul (src/tutor/coniques.test.ts les recalcule, et vérifie sur les
 * figures que chaque point marqué est bien là où l'énoncé le dit). Identifiants stables.
 */

const r = String.raw;
const DEUX_PI = 6.2832;

/** Ellipse x²/25 + y²/9 = 1 : sommets, foyers (±4 ; 0). */
const ELLIPSE_COURS: Figure = {
  description: 'Ellipse d’équation x²/25 + y²/9 = 1. Sommets A(5 ; 0), A′(−5 ; 0), B(0 ; 3), B′(0 ; −3). Foyers F(4 ; 0) et F′(−4 ; 0), sur le grand axe.',
  cadre: { x: [-6, 6], y: [-4, 4] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '5*cos(t)', y: '3*sin(t)', de: 0, a: DEUX_PI },
    { k: 'point', en: [5, 0], nom: 'A' },
    { k: 'point', en: [-5, 0], nom: 'A′' },
    { k: 'point', en: [0, 3], nom: 'B' },
    { k: 'point', en: [0, -3], nom: 'B′' },
    { k: 'point', en: [4, 0], nom: 'F', ton: 'accent' },
    { k: 'point', en: [-4, 0], nom: 'F′', ton: 'accent' },
  ],
};

/** Ellipse x²/25 + y²/16 = 1 : quatre points marqués, dont un foyer (3 ; 0). */
const ELLIPSE_A_LIRE: Figure = {
  description: 'Ellipse d’équation x²/25 + y²/16 = 1. Quatre points sont marqués sur l’axe des abscisses ou des ordonnées : P(5 ; 0), Q(3 ; 0), R(0 ; 4) et S(4 ; 0).',
  cadre: { x: [-6, 6], y: [-5, 5] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '5*cos(t)', y: '4*sin(t)', de: 0, a: DEUX_PI },
    { k: 'point', en: [5, 0], nom: 'P' },
    { k: 'point', en: [3, 0], nom: 'Q' },
    { k: 'point', en: [0, 4], nom: 'R' },
    { k: 'point', en: [4, 0], nom: 'S' },
  ],
};

/** Ellipse x²/9 + y²/25 = 1, grand axe VERTICAL : foyers (0 ; ±4). */
const ELLIPSE_VERTICALE: Figure = {
  description: 'Ellipse d’équation x²/9 + y²/25 = 1, dont le grand axe est vertical. Quatre points sont marqués : P(0 ; 5), Q(0 ; 4), R(3 ; 0) et S(0 ; 3).',
  cadre: { x: [-5, 5], y: [-6, 6] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '3*cos(t)', y: '5*sin(t)', de: 0, a: DEUX_PI },
    { k: 'point', en: [0, 5], nom: 'P' },
    { k: 'point', en: [0, 4], nom: 'Q' },
    { k: 'point', en: [3, 0], nom: 'R' },
    { k: 'point', en: [0, 3], nom: 'S' },
  ],
};

/** Hyperbole x²/16 − y²/9 = 1 : sommets (±4 ; 0), foyers (±5 ; 0), asymptotes y = ±3x/4. */
const HYPERBOLE_COURS: Figure = {
  description: 'Hyperbole d’équation x²/16 − y²/9 = 1 : deux branches. Sommets (4 ; 0) et (−4 ; 0), foyers F(5 ; 0) et F′(−5 ; 0). Les deux asymptotes, en pointillé, passent par l’origine et par les points (4 ; 3) et (4 ; −3).',
  cadre: { x: [-8, 8], y: [-6, 6] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '4/cos(t)', y: '3*tan(t)', de: -1.2, a: 1.2 },
    { k: 'parametree', x: '-4/cos(t)', y: '3*tan(t)', de: -1.2, a: 1.2 },
    { k: 'droite', par: [0, 0], vers: [4, 3], pointille: true, ton: 'second' },
    { k: 'droite', par: [0, 0], vers: [4, -3], pointille: true, ton: 'second' },
    { k: 'point', en: [5, 0], nom: 'F', ton: 'accent' },
    { k: 'point', en: [-5, 0], nom: 'F′', ton: 'accent' },
    { k: 'point', en: [4, 0] },
    { k: 'point', en: [-4, 0] },
  ],
};

/** Hyperbole x²/4 − y² = 1 : sommets (±2 ; 0), asymptote par (2 ; 1). */
const HYPERBOLE_A_LIRE: Figure = {
  description: 'Hyperbole de centre O. Ses sommets sont (2 ; 0) et (−2 ; 0). Une asymptote, en pointillé, passe par O et par le point (2 ; 1) ; l’autre par O et (2 ; −1).',
  cadre: { x: [-6, 6], y: [-4, 4] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '2/cos(t)', y: 'tan(t)', de: -1.25, a: 1.25 },
    { k: 'parametree', x: '-2/cos(t)', y: 'tan(t)', de: -1.25, a: 1.25 },
    { k: 'droite', par: [0, 0], vers: [2, 1], pointille: true, ton: 'second' },
    { k: 'droite', par: [0, 0], vers: [2, -1], pointille: true, ton: 'second' },
    { k: 'point', en: [2, 0] },
    { k: 'point', en: [-2, 0] },
    { k: 'point', en: [2, 1] },
  ],
};

/** Hyperbole x²/9 − y²/4 = 1 : sommets (±3 ; 0), asymptote par (3 ; 2). */
const HYPERBOLE_A_LIRE_2: Figure = {
  description: 'Hyperbole de centre O. Ses sommets sont (3 ; 0) et (−3 ; 0). Une asymptote, en pointillé, passe par O et par le point (3 ; 2) ; l’autre par O et (3 ; −2).',
  cadre: { x: [-8, 8], y: [-5, 5] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '3/cos(t)', y: '2*tan(t)', de: -1.2, a: 1.2 },
    { k: 'parametree', x: '-3/cos(t)', y: '2*tan(t)', de: -1.2, a: 1.2 },
    { k: 'droite', par: [0, 0], vers: [3, 2], pointille: true, ton: 'second' },
    { k: 'droite', par: [0, 0], vers: [3, -2], pointille: true, ton: 'second' },
    { k: 'point', en: [3, 0] },
    { k: 'point', en: [-3, 0] },
    { k: 'point', en: [3, 2] },
  ],
};

/** Parabole y² = 4x : foyer (1 ; 0), directrice x = −1. */
const PARABOLE_COURS: Figure = {
  description: 'Parabole d’équation y² = 4x, de sommet O, tournée vers la droite. Son foyer est F(1 ; 0) ; sa directrice, en pointillé, est la droite verticale x = −1. Le point M(1 ; 2) de la parabole est à la distance 2 de F et à la distance 2 de la directrice.',
  cadre: { x: [-2, 5], y: [-4, 4] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: 't^2/4', y: 't', de: -4, a: 4 },
    { k: 'droite', par: [-1, -1], vers: [-1, 1], pointille: true, ton: 'second', nom: 'D' },
    { k: 'point', en: [1, 0], nom: 'F', ton: 'accent' },
    { k: 'point', en: [1, 2], nom: 'M' },
    { k: 'segment', de: [1, 2], a: [1, 0], pointille: true },
    { k: 'segment', de: [1, 2], a: [-1, 2], pointille: true },
  ],
};

/** Arche de pont : demi-ellipse de demi-axes 5 et 3. */
const PONT: Figure = {
  description: 'Arche d’un pont en demi-ellipse, posée sur le sol (axe des abscisses). Elle part de (−5 ; 0), monte jusqu’à (0 ; 3) et redescend en (5 ; 0). Un trait vertical en pointillé marque la hauteur de l’arche à 4 m du centre.',
  cadre: { x: [-6, 6], y: [-1, 4] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '5*cos(t)', y: '3*sin(t)', de: 0, a: 3.1416 },
    { k: 'segment', de: [4, 0], a: [4, 1.8], pointille: true, ton: 'accent' },
    { k: 'point', en: [4, 1.8], nom: 'M' },
  ],
};

/** Tunnel : demi-ellipse de demi-axes 6 et 4. */
const TUNNEL: Figure = {
  description: 'Entrée d’un tunnel en demi-ellipse, posée sur la route (axe des abscisses). Elle part de (−6 ; 0), monte jusqu’à (0 ; 4) et redescend en (6 ; 0). Un trait vertical en pointillé marque la hauteur du tunnel à 3 m du centre.',
  cadre: { x: [-7, 7], y: [-1, 5] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '6*cos(t)', y: '4*sin(t)', de: 0, a: 3.1416 },
    { k: 'segment', de: [3, 0], a: [3, 3.464], pointille: true, ton: 'accent' },
    { k: 'point', en: [3, 3.464], nom: 'M' },
  ],
};

export const SEANCE_MATHS_CONIQUES_ELEMENTS: Seance = {
  id: 'seance-maths-coniques-elements',
  titre: 'Les éléments caractéristiques d’une conique',
  subjectId: 'maths',
  objectif: 'Reconnaître une conique, lire et calculer ses éléments caractéristiques (sommets, foyers, excentricité, asymptotes, directrice), et relier la figure à l’équation dans un problème.',
  chapterId: 'coniques',
  notions: ['coniques'],
  competencyId: 'maths.coniques.elements',
  sousChapitre: 'maths/coniques/elements-caracteristiques',
  review: 'pending',
  variantes: {
    'q-type': ['v-type'],
    'q-lire-ellipse': ['v-lire-ellipse'],
    'q-c-ellipse': ['v-c-ellipse'],
    'q-excentricite': ['v-excentricite'],
    'q-c-hyperbole': ['v-c-hyperbole'],
    'q-asymptote': ['v-asymptote'],
    'q-lire-hyperbole': ['v-lire-hyperbole'],
    'q-parabole': ['v-parabole'],
    'q-pb-hauteur': ['v-pb-hauteur'],
    'q-pb-foyers': ['v-pb-foyers'],
  },
  limite: 'Cette séance porte sur les coniques données par leur équation réduite. Réduire une équation (compléter les carrés) et tracer soi-même une conique se travaillent sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-decouverte' },
    { kind: 'question', id: 'q-type' },
    { kind: 'explication', id: 'e-ellipse' },
    { kind: 'question', id: 'q-lire-ellipse' },
    { kind: 'question', id: 'q-c-ellipse' },
    { kind: 'question', id: 'q-excentricite' },
    { kind: 'explication', id: 'e-hyperbole' },
    { kind: 'question', id: 'q-c-hyperbole' },
    { kind: 'question', id: 'q-asymptote' },
    { kind: 'question', id: 'q-lire-hyperbole' },
    { kind: 'explication', id: 'e-parabole' },
    { kind: 'question', id: 'q-parabole' },
    { kind: 'question', id: 'q-pb-hauteur' },
    { kind: 'question', id: 'q-pb-foyers' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  // ─── Énoncés partagés ────────────────────────────────────────────────────────
  contextes: [
    {
      id: 'c-pont',
      titre: 'L’arche d’un pont',
      texte: r`L’arche d’un pont a la forme d’une demi-ellipse. Elle mesure $10$ m de large au sol et $3$ m de haut en son milieu.

On prend un repère d’origine le milieu de l’arche au sol, l’axe des abscisses sur le sol, en mètres. L’arche est la moitié supérieure ($y \geq 0$) de l’ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$.`,
      figure: PONT,
    },
    {
      id: 'c-tunnel',
      titre: 'L’entrée d’un tunnel',
      texte: r`L’entrée d’un tunnel a la forme d’une demi-ellipse. Elle mesure $12$ m de large au niveau de la route et $4$ m de haut en son milieu.

On prend un repère d’origine le milieu de l’entrée, l’axe des abscisses sur la route, en mètres. L’entrée est la moitié supérieure ($y \geq 0$) de l’ellipse $\dfrac{x^2}{36} + \dfrac{y^2}{16} = 1$.`,
      figure: TUNNEL,
    },
  ],

  // ─── Explications ────────────────────────────────────────────────────────────
  explications: [
    {
      id: 'e-decouverte',
      titre: 'Une même famille de courbes',
      approches: [
        {
          titre: 'Foyer, directrice, excentricité',
          texte: r`On fixe un point $F$ (le foyer), une droite $D$ (la directrice) et un nombre $e > 0$ (l’excentricité). La conique est l’ensemble des points $M$ tels que $MF = e \times MH$, où $H$ est le projeté de $M$ sur $D$.

Si $e = 1$ : parabole. Si $e < 1$ : ellipse, une courbe fermée. Si $e > 1$ : hyperbole, deux branches.`,
          figure: PARABOLE_COURS,
        },
        {
          titre: 'Le jardinier et sa ficelle',
          texte: r`Pour tracer une ellipse, un jardinier plante deux piquets $F$ et $F'$, y attache une ficelle plus longue que $FF'$, et tend la ficelle avec un bâton qu’il fait tourner.

En tout point $M$ du tracé, $MF + MF' =$ la longueur de la ficelle. C’est la définition bifocale : $MF + MF' = 2a$. Les deux piquets sont les foyers.`,
          figure: ELLIPSE_COURS,
        },
      ],
      exemple: {
        enonce: r`Une conique a pour excentricité $e = 0,6$. Quelle est sa nature ?`,
        etapes: [r`$e = 0,6 < 1$.`, 'C’est une ellipse : une courbe fermée, avec deux foyers.'],
      },
    },
    {
      id: 'e-ellipse',
      titre: 'Lire une ellipse',
      approches: [
        {
          titre: 'Ce que dit l’équation',
          texte: r`L’ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ avec $a > b > 0$ a pour centre $O$.

Ses sommets sont $(\pm a ; 0)$ et $(0 ; \pm b)$ : on les lit en posant $y = 0$, puis $x = 0$. Le grand axe, de longueur $2a$, est horizontal.

Ses foyers sont SUR le grand axe, À L’INTÉRIEUR de l’ellipse : $(\pm c ; 0)$ avec $c^2 = a^2 - b^2$.

Son excentricité est $e = \dfrac{c}{a}$ (et non $\dfrac{b}{a}$) : comme $c < a$, $e < 1$.`,
          figure: ELLIPSE_COURS,
        },
        {
          titre: 'L’excentricité',
          texte: r`L’excentricité est $e = \dfrac{c}{a}$. Comme $c < a$, on a $e < 1$.

Plus $e$ est proche de $0$, plus l’ellipse ressemble à un cercle (les foyers sont près du centre). Plus $e$ est proche de $1$, plus elle est aplatie.

Si le plus grand dénominateur est sous $y^2$, le grand axe est vertical : les foyers sont $(0 ; \pm c)$.`,
        },
      ],
      exemple: {
        enonce: r`Éléments de l’ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$.`,
        etapes: [r`$a = 5$ et $b = 3$ : sommets $(\pm 5 ; 0)$ et $(0 ; \pm 3)$.`, r`$c^2 = 25 - 9 = 16$, donc $c = 4$ : foyers $(\pm 4 ; 0)$.`, r`Excentricité : $e = \dfrac{4}{5}$.`],
      },
    },
    {
      id: 'e-hyperbole',
      titre: 'Lire une hyperbole',
      approches: [
        {
          titre: 'Ce qui change',
          texte: r`L’hyperbole $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ a deux branches. Ses sommets sont $(\pm a ; 0)$ ; elle ne coupe pas l’axe des ordonnées.

Ses foyers $(\pm c ; 0)$ sont À L’EXTÉRIEUR des sommets, avec cette fois $c^2 = a^2 + b^2$. Donc $c > a$ et $e = \dfrac{c}{a} > 1$.

Asymptotes : les droites $y = \dfrac{b}{a}x$ et $y = -\dfrac{b}{a}x$, dont les branches se rapprochent loin du centre.`,
          figure: HYPERBOLE_COURS,
        },
        {
          titre: 'Les asymptotes',
          texte: r`Loin du centre, les branches se rapprochent de deux droites : les asymptotes $y = \dfrac{b}{a}x$ et $y = -\dfrac{b}{a}x$.

Repère sur la figure : l’asymptote passe par $O$ et par le point $(a ; b)$. On monte de $b$ quand on avance de $a$ : la pente est $\dfrac{b}{a}$.`,
          figure: HYPERBOLE_COURS,
        },
      ],
      exemple: {
        enonce: r`Éléments de l’hyperbole $\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1$.`,
        etapes: [r`$a = 4$ et $b = 3$ : sommets $(\pm 4 ; 0)$.`, r`$c^2 = 16 + 9 = 25$, donc $c = 5$ : foyers $(\pm 5 ; 0)$.`, r`Asymptotes : $y = \pm\dfrac{3}{4}x$. Excentricité : $\dfrac{5}{4}$.`],
      },
    },
    {
      id: 'e-parabole',
      titre: 'Lire une parabole',
      approches: [
        {
          titre: 'Foyer et directrice',
          texte: r`La parabole $y^2 = 2px$ ($p > 0$) a pour sommet $O$ et pour axe l’axe des abscisses.

Son foyer est $F\left(\dfrac{p}{2} ; 0\right)$ et sa directrice la droite $x = -\dfrac{p}{2}$. Le sommet est au MILIEU, entre le foyer et la directrice.

Ici $e = 1$ : chaque point $M$ est à la même distance du foyer et de la directrice.`,
          figure: PARABOLE_COURS,
        },
        {
          titre: 'Ne pas confondre p et 2p',
          texte: r`Le nombre devant $x$ est $2p$, pas $p$. Pour $y^2 = 4x$ : $2p = 4$, donc $p = 2$, et le foyer est à $\dfrac{p}{2} = 1$ du sommet.

On peut retenir : le foyer est au QUART du coefficient de $x$.`,
        },
      ],
      exemple: {
        enonce: r`Foyer et directrice de $y^2 = 8x$.`,
        etapes: [r`$2p = 8$, donc $p = 4$.`, r`Foyer $F(2 ; 0)$ : $\dfrac{p}{2} = 2$.`, r`Directrice : $x = -2$.`],
      },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trois coniques',
          texte: r`Ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ : $c^2 = a^2 - b^2$, foyers à l’intérieur, $e < 1$.

Hyperbole $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ : $c^2 = a^2 + b^2$, foyers à l’extérieur des sommets, $e > 1$, asymptotes $y = \pm\dfrac{b}{a}x$.

Parabole $y^2 = 2px$ : foyer $\left(\dfrac{p}{2} ; 0\right)$, directrice $x = -\dfrac{p}{2}$, $e = 1$.`,
        },
        {
          titre: 'Les pièges',
          texte: r`Un foyer n’est pas un sommet : il n’est pas sur la courbe.

Le signe dans $c^2 = a^2 \pm b^2$ dépend de la conique : moins pour l’ellipse, plus pour l’hyperbole.

La pente d’une asymptote est $\dfrac{b}{a}$, pas $\dfrac{a}{b}$.

Dans $y^2 = 2px$, le foyer est à $\dfrac{p}{2}$, pas à $p$.

Toujours contrôler sur la figure : un foyer d’ellipse est entre le centre et un sommet.`,
        },
      ],
      exemple: {
        enonce: r`Nature et foyers de $\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1$.`,
        etapes: [r`Un signe moins : hyperbole, $a = 3$, $b = 4$.`, r`$c^2 = 9 + 16 = 25$ : foyers $(\pm 5 ; 0)$, à l’extérieur des sommets $(\pm 3 ; 0)$.`],
      },
    },

    // Explications ciblées (une par hypothèse).
    {
      id: 'x-foyer',
      titre: 'Un foyer n’est pas un sommet',
      approches: [
        {
          titre: 'Où est chacun',
          texte: r`Les sommets sont SUR la courbe : on les trouve en coupant par les axes ($y = 0$ ou $x = 0$). Pour une ellipse, ce sont $(\pm a ; 0)$ et $(0 ; \pm b)$.

Les foyers ne sont PAS sur la courbe. Pour une ellipse, ils sont à l’intérieur, à la distance $c$ du centre, avec $c < a$.`,
          figure: ELLIPSE_COURS,
        },
        {
          titre: 'Un contrôle',
          texte: r`Le jardinier plante ses piquets (les foyers) à l’intérieur du massif, jamais sur le bord.

Si tu trouves un « foyer » d’ellipse qui est sur la courbe, c’est un sommet : il faut encore calculer $c = \sqrt{a^2 - b^2}$.`,
        },
      ],
      exemple: {
        enonce: r`Foyers de $\dfrac{x^2}{100} + \dfrac{y^2}{36} = 1$.`,
        etapes: [r`$a = 10$ : les sommets sont $(\pm 10 ; 0)$.`, r`$c = \sqrt{100 - 36} = 8$ : les foyers sont $(\pm 8 ; 0)$, à l’intérieur.`],
      },
    },
    {
      id: 'x-c',
      titre: 'Moins pour l’ellipse, plus pour l’hyperbole',
      approches: [
        {
          titre: 'Ce que montre la figure',
          texte: r`Pour l’ellipse, les foyers sont à l’intérieur : $c < a$, donc $c^2 = a^2 - b^2$ (plus petit que $a^2$).

Pour l’hyperbole, les foyers sont au-delà des sommets : $c > a$, donc $c^2 = a^2 + b^2$ (plus grand que $a^2$).`,
          figure: HYPERBOLE_COURS,
        },
        {
          titre: 'Un moyen de s’en souvenir',
          texte: r`L’équation et la formule de $c$ ont des signes OPPOSÉS.

Ellipse : $+$ dans l’équation, $-$ dans $c^2 = a^2 - b^2$.

Hyperbole : $-$ dans l’équation, $+$ dans $c^2 = a^2 + b^2$.`,
        },
      ],
      exemple: {
        enonce: r`Comparer $\dfrac{x^2}{25} + \dfrac{y^2}{16} = 1$ et $\dfrac{x^2}{25} - \dfrac{y^2}{16} = 1$.`,
        etapes: [r`Ellipse : $c^2 = 25 - 16 = 9$, $c = 3$.`, r`Hyperbole : $c^2 = 25 + 16 = 41$, $c = \sqrt{41}$.`],
      },
    },
    {
      id: 'x-asymptote',
      titre: 'La pente d’une asymptote est b/a',
      approches: [
        {
          titre: 'Le rectangle',
          texte: r`Trace le rectangle de sommets $(\pm a ; \pm b)$. Les asymptotes sont ses diagonales.

Une diagonale part de $O$ et arrive en $(a ; b)$ : on avance de $a$ et on monte de $b$. La pente est $\dfrac{b}{a}$, « ce qu’on monte divisé par ce qu’on avance ».`,
          figure: HYPERBOLE_COURS,
        },
        {
          titre: 'Retrouver avec l’équation',
          texte: r`Pour $x$ très grand, le $1$ de l’équation devient négligeable : $\dfrac{x^2}{a^2} \approx \dfrac{y^2}{b^2}$, donc $y \approx \pm\dfrac{b}{a}x$.

$b$ est sous $y^2$ : il va avec $y$.`,
        },
      ],
      exemple: {
        enonce: r`Asymptotes de $\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$.`,
        etapes: [r`$a = 2$, $b = 3$.`, r`$y = \pm\dfrac{3}{2}x$ : on monte de $3$ quand on avance de $2$.`],
      },
    },
    {
      id: 'x-parabole',
      titre: 'Le foyer est à p/2 du sommet',
      approches: [
        {
          titre: 'Le sommet au milieu',
          texte: r`Le sommet $O$ est un point de la parabole : il est à la même distance du foyer et de la directrice. Il est donc au MILIEU.

Le foyer $\left(\dfrac{p}{2} ; 0\right)$ et la directrice $x = -\dfrac{p}{2}$ sont à $\dfrac{p}{2}$ de part et d’autre.`,
          figure: PARABOLE_COURS,
        },
        {
          titre: 'Trouver p',
          texte: r`Dans $y^2 = 2px$, le coefficient de $x$ vaut $2p$. On le divise par $2$ pour avoir $p$, puis encore par $2$ pour avoir $\dfrac{p}{2}$.

Contrôle sur $y^2 = 4x$ : le point $M(1 ; 2)$ est à $2$ de $F(1 ; 0)$ et à $2$ de la droite $x = -1$.`,
        },
      ],
      exemple: {
        enonce: r`Foyer de $y^2 = 20x$.`,
        etapes: [r`$2p = 20$, $p = 10$.`, r`Foyer : $\left(5 ; 0\right)$ ; directrice $x = -5$.`],
      },
    },
  ],

  // ─── Hypothèses ──────────────────────────────────────────────────────────────
  hypotheses: [
    { id: 'foyer-sommet', erreurId: 'maths.coniques.foyer-pour-sommet', libelle: 'tu as peut-être confondu un foyer avec un sommet (le foyer n’est pas sur la courbe)', sondes: ['s-foyer'], explication: 'x-foyer', transferts: ['t-foyer-2'] },
    { id: 'c-regle', erreurId: 'maths.coniques.c-ellipse-hyperbole', libelle: 'tu as peut-être utilisé la relation de l’autre conique : c² = a² − b² pour l’ellipse, c² = a² + b² pour l’hyperbole', sondes: ['s-c'], explication: 'x-c', transferts: ['t-c-2'] },
    { id: 'asymptote-inverse', erreurId: 'maths.coniques.asymptote-a-sur-b', libelle: 'tu as peut-être inversé la pente des asymptotes : c’est b/a, pas a/b', sondes: ['s-asymptote'], explication: 'x-asymptote', transferts: ['t-asymptote-2'] },
    { id: 'parabole-p', erreurId: 'maths.coniques.foyer-parabole-p', libelle: 'tu as peut-être placé le foyer de y² = 2px à p (ou à 2p) du sommet, au lieu de p/2', sondes: ['s-parabole'], explication: 'x-parabole', transferts: ['t-parabole-2', 't-antenne', 't-directrice'] },
  ],

  // ─── Questions ───────────────────────────────────────────────────────────────
  questions: [
    // Parcours principal.
    {
      id: 'q-type',
      accompagnement: { nouveauxCas: ['t-def'] },
      enonce: r`Une conique a pour excentricité $e = \dfrac{3}{2}$. Quelle est sa nature ?`,
      format: { kind: 'choix', choix: ['Une hyperbole', 'Une ellipse', 'Une parabole', 'Un cercle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relier-excentricite-type', contexte: 'e-superieur-1' } },
      retourJuste: r`Oui : $e > 1$, c’est une hyperbole (deux branches).`,
      retourFaux: r`$e = 1,5 > 1$ : c’est une hyperbole. Ellipse si $e < 1$, parabole si $e = 1$ ; le cercle est le cas limite $e = 0$.`,
    },
    {
      id: 'q-lire-ellipse',
      figure: ELLIPSE_A_LIRE,
      accompagnement: { nouveauxCas: ['t-foyer-2'] },
      enonce: r`L’ellipse tracée a pour équation $\dfrac{x^2}{25} + \dfrac{y^2}{16} = 1$. Lequel des points marqués est un foyer ?`,
      format: { kind: 'choix', choix: ['Q', 'P', 'R', 'S'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-figure', contexte: 'ellipse-horizontale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['foyer-sommet'] }, { si: { choix: 2 }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : $c = \sqrt{25 - 16} = 3$, le foyer est $Q(3 ; 0)$, à l’intérieur. $P$ et $R$ sont des sommets.`,
      retourFaux: r`$c = \sqrt{25 - 16} = 3$ : un foyer est $Q(3 ; 0)$. $P(5 ; 0)$ et $R(0 ; 4)$ sont des sommets, SUR la courbe. $S(4 ; 0)$ ne correspond à rien de particulier.`,
    },
    {
      id: 'q-c-ellipse',
      accompagnement: { nouveauxCas: ['t-foyer-2', 't-c-2'] },
      enonce: r`Pour l’ellipse $\dfrac{x^2}{169} + \dfrac{y^2}{144} = 1$, calcule la distance $c$ du centre à un foyer.`,
      format: { kind: 'expression', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-c', contexte: 'ellipse-169-144' } },
      aide: r`Pour une ellipse, $c^2 = a^2 - b^2$.`,
      diagnostics: [{ si: { valeur: 'sqrt(313)' }, hypotheses: ['c-regle'] }, { si: { valeur: '13' }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : $c^2 = 169 - 144 = 25$, donc $c = 5$.`,
      retourFaux: r`Pour une ellipse, $c^2 = a^2 - b^2 = 169 - 144 = 25$, donc $c = 5$. ($13$ est $a$, la distance du centre à un sommet.)`,
    },
    {
      id: 'q-excentricite',
      accompagnement: { nouveauxCas: ['t-c-2', 't-excentricite-2'] },
      enonce: r`Calcule l’excentricité de l’ellipse $\dfrac{x^2}{100} + \dfrac{y^2}{64} = 1$.`,
      format: { kind: 'nombre', attendu: '3/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-excentricite', contexte: 'ellipse-100-64' } },
      aide: r`Calcule d’abord $c$, puis $e = \dfrac{c}{a}$.`,
      retourJuste: r`Oui : $c = \sqrt{100 - 64} = 6$ et $e = \dfrac{6}{10} = \dfrac{3}{5}$.`,
      retourFaux: r`$a = 10$, $c = \sqrt{100 - 64} = 6$, donc $e = \dfrac{c}{a} = \dfrac{3}{5}$. ($\dfrac{4}{5}$ serait $\dfrac{b}{a}$, qui n’est pas l’excentricité.)`,
    },
    {
      id: 'q-c-hyperbole',
      accompagnement: { nouveauxCas: ['t-excentricite-2', 't-c-2'] },
      enonce: r`Pour l’hyperbole $\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1$, calcule la distance $c$ du centre à un foyer.`,
      format: { kind: 'expression', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-c', contexte: 'hyperbole-16-9' } },
      aide: r`Pour une hyperbole, $c^2 = a^2 + b^2$.`,
      diagnostics: [{ si: { valeur: 'sqrt(7)' }, hypotheses: ['c-regle'] }, { si: { valeur: '4' }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : $c^2 = 16 + 9 = 25$, donc $c = 5$. Les foyers sont au-delà des sommets $(\pm 4 ; 0)$.`,
      retourFaux: r`Pour une hyperbole, $c^2 = a^2 + b^2 = 16 + 9 = 25$, donc $c = 5$. ($\sqrt{7}$ vient de la relation de l’ellipse ; $4$ est $a$.)`,
    },
    {
      id: 'q-asymptote',
      accompagnement: { nouveauxCas: ['t-c-2', 't-asymptote-2'] },
      enonce: r`L’hyperbole $\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1$ a une asymptote de pente positive $y = mx$. Écris l’expression de $y$.`,
      format: { kind: 'expression', attendu: '3x/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-asymptote', contexte: 'hyperbole-16-9' } },
      diagnostics: [{ si: { valeur: '4x/3' }, hypotheses: ['asymptote-inverse'] }],
      retourJuste: r`Oui : $y = \dfrac{b}{a}x = \dfrac{3}{4}x$. Elle passe par $O$ et par $(4 ; 3)$.`,
      retourFaux: r`$a = 4$, $b = 3$ : l’asymptote passe par $O$ et par $(a ; b) = (4 ; 3)$. Sa pente est $\dfrac{b}{a} = \dfrac{3}{4}$ : $y = \dfrac{3}{4}x$.`,
    },
    {
      id: 'q-lire-hyperbole',
      figure: HYPERBOLE_A_LIRE,
      accompagnement: { nouveauxCas: ['t-asymptote-2'] },
      enonce: 'Quelle est l’équation de l’hyperbole tracée ?',
      format: {
        kind: 'choix',
        choix: [r`$\dfrac{x^2}{4} - y^2 = 1$`, r`$\dfrac{x^2}{4} + y^2 = 1$`, r`$x^2 - \dfrac{y^2}{4} = 1$`, r`$\dfrac{x^2}{2} - y^2 = 1$`],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-figure', contexte: 'hyperbole-vers-equation' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['asymptote-inverse'] }],
      retourJuste: r`Oui : sommets $(\pm 2 ; 0)$ donc $a = 2$ ; l’asymptote passe par $(2 ; 1)$ donc $b = 1$.`,
      retourFaux: r`Sommets $(\pm 2 ; 0)$ : $a = 2$, $a^2 = 4$. L’asymptote passe par $(a ; b) = (2 ; 1)$ : $b = 1$. D’où $\dfrac{x^2}{4} - y^2 = 1$. Un « $+$ » donnerait une ellipse ; $\dfrac{x^2}{2}$ oublie de mettre $a$ au carré.`,
    },
    {
      id: 'q-parabole',
      accompagnement: { nouveauxCas: ['t-directrice', 't-parabole-2'] },
      enonce: r`Quelle est l’abscisse du foyer de la parabole $y^2 = 12x$ ?`,
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'foyer-parabole', contexte: 'parabole-12' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['parabole-p'] }, { si: { valeur: '12' }, hypotheses: ['parabole-p'] }],
      retourJuste: r`Oui : $2p = 12$, $p = 6$, foyer $(3 ; 0)$.`,
      retourFaux: r`$2p = 12$ donc $p = 6$, et le foyer est en $\left(\dfrac{p}{2} ; 0\right) = (3 ; 0)$. La directrice est $x = -3$ ; le sommet est au milieu.`,
    },
    {
      id: 'q-pb-hauteur',
      contexte: 'c-pont',
      accompagnement: { nouveauxCas: ['t-antenne'] },
      enonce: r`Quelle est la hauteur de l’arche à $4$ m du centre ? (valeur exacte, en m)`,
      format: { kind: 'expression', attendu: '9/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'relier-figure-calcul', contexte: 'pont' } },
      aide: r`Remplace $x$ par $4$ dans l’équation, puis calcule $y \geq 0$.`,
      retourJuste: r`Oui : $\dfrac{16}{25} + \dfrac{y^2}{9} = 1$, donc $y^2 = \dfrac{81}{25}$ et $y = \dfrac{9}{5} = 1,8$ m.`,
      retourFaux: r`Avec $x = 4$ : $\dfrac{y^2}{9} = 1 - \dfrac{16}{25} = \dfrac{9}{25}$, donc $y^2 = \dfrac{81}{25}$ et $y = \dfrac{9}{5}$ m (on garde $y \geq 0$).`,
    },
    {
      id: 'q-pb-foyers',
      contexte: 'c-pont',
      accompagnement: { nouveauxCas: ['t-antenne'] },
      enonce: 'Quelle est la distance entre les deux foyers de cette ellipse, en mètres ?',
      format: { kind: 'expression', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-focale', contexte: 'pont' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : $c = \sqrt{25 - 9} = 4$, les foyers sont $(\pm 4 ; 0)$ : $8$ m. Ils sont au sol, sous l’arche.`,
      retourFaux: r`$c = \sqrt{25 - 9} = 4$ : les foyers sont $(4 ; 0)$ et $(-4 ; 0)$, distants de $2c = 8$ m. $10$ m est la largeur de l’arche, entre les deux sommets.`,
    },

    // Variantes (2ᵉ passage, un autre jour).
    {
      id: 'v-type',
      accompagnement: { nouveauxCas: ['t-def'] },
      enonce: r`Une conique a pour excentricité $e = 1$. Quelle est sa nature ?`,
      format: { kind: 'choix', choix: ['Une parabole', 'Une ellipse', 'Une hyperbole', 'Un cercle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relier-excentricite-type', contexte: 'e-egal-1' } },
      retourJuste: r`Oui : $e = 1$, c’est une parabole : $MF = MH$.`,
      retourFaux: r`$e = 1$ : c’est une parabole, chaque point est à la même distance du foyer et de la directrice. Ellipse si $e < 1$, hyperbole si $e > 1$.`,
    },
    {
      id: 'v-lire-ellipse',
      figure: ELLIPSE_VERTICALE,
      accompagnement: { nouveauxCas: ['t-foyer-2'] },
      enonce: r`L’ellipse tracée a pour équation $\dfrac{x^2}{9} + \dfrac{y^2}{25} = 1$. Lequel des points marqués est un foyer ?`,
      format: { kind: 'choix', choix: ['Q', 'P', 'R', 'S'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-figure', contexte: 'ellipse-verticale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['foyer-sommet'] }, { si: { choix: 2 }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : le grand axe est vertical ($25 > 9$), $c = \sqrt{25 - 9} = 4$ et le foyer est $Q(0 ; 4)$.`,
      retourFaux: r`Le plus grand dénominateur est sous $y^2$ : le grand axe est vertical. $c = \sqrt{25 - 9} = 4$ : un foyer est $Q(0 ; 4)$. $P(0 ; 5)$ et $R(3 ; 0)$ sont des sommets, sur la courbe.`,
    },
    {
      id: 'v-c-ellipse',
      accompagnement: { nouveauxCas: ['t-foyer-2', 't-c-2'] },
      enonce: r`Pour l’ellipse $\dfrac{x^2}{100} + \dfrac{y^2}{36} = 1$, calcule la distance $c$ du centre à un foyer.`,
      format: { kind: 'expression', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-c', contexte: 'ellipse-100-36' } },
      diagnostics: [{ si: { valeur: 'sqrt(136)' }, hypotheses: ['c-regle'] }, { si: { valeur: '10' }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : $c^2 = 100 - 36 = 64$, donc $c = 8$.`,
      retourFaux: r`Pour une ellipse, $c^2 = a^2 - b^2 = 100 - 36 = 64$, donc $c = 8$. ($10$ est $a$, la distance à un sommet.)`,
    },
    {
      id: 'v-excentricite',
      accompagnement: { nouveauxCas: ['t-c-2', 't-excentricite-2'] },
      enonce: r`Calcule l’excentricité de l’ellipse $\dfrac{x^2}{169} + \dfrac{y^2}{25} = 1$.`,
      format: { kind: 'nombre', attendu: '12/13' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-excentricite', contexte: 'ellipse-169-25' } },
      retourJuste: r`Oui : $c = \sqrt{169 - 25} = 12$ et $e = \dfrac{12}{13}$. Proche de $1$ : l’ellipse est très aplatie.`,
      retourFaux: r`$a = 13$, $c = \sqrt{169 - 25} = 12$, donc $e = \dfrac{c}{a} = \dfrac{12}{13}$.`,
    },
    {
      id: 'v-c-hyperbole',
      accompagnement: { nouveauxCas: ['t-excentricite-2', 't-c-2'] },
      enonce: r`Pour l’hyperbole $\dfrac{x^2}{144} - \dfrac{y^2}{25} = 1$, calcule la distance $c$ du centre à un foyer.`,
      format: { kind: 'expression', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-c', contexte: 'hyperbole-144-25' } },
      diagnostics: [{ si: { valeur: 'sqrt(119)' }, hypotheses: ['c-regle'] }, { si: { valeur: '12' }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : $c^2 = 144 + 25 = 169$, donc $c = 13$.`,
      retourFaux: r`Pour une hyperbole, $c^2 = a^2 + b^2 = 144 + 25 = 169$, donc $c = 13$. ($12$ est $a$ ; $\sqrt{119}$ vient de la relation de l’ellipse.)`,
    },
    {
      id: 'v-asymptote',
      accompagnement: { nouveauxCas: ['t-c-2', 't-asymptote-2'] },
      enonce: r`L’hyperbole $\dfrac{x^2}{4} - \dfrac{y^2}{25} = 1$ a une asymptote de pente positive $y = mx$. Écris l’expression de $y$.`,
      format: { kind: 'expression', attendu: '5x/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-asymptote', contexte: 'hyperbole-4-25' } },
      diagnostics: [{ si: { valeur: '2x/5' }, hypotheses: ['asymptote-inverse'] }],
      retourJuste: r`Oui : $y = \dfrac{b}{a}x = \dfrac{5}{2}x$, très pentue car $b > a$.`,
      retourFaux: r`$a = 2$, $b = 5$ : l’asymptote passe par $(2 ; 5)$. Pente $\dfrac{b}{a} = \dfrac{5}{2}$ : $y = \dfrac{5}{2}x$.`,
    },
    {
      id: 'v-lire-hyperbole',
      figure: HYPERBOLE_A_LIRE_2,
      accompagnement: { nouveauxCas: ['t-asymptote-2'] },
      enonce: 'Quelle est l’équation de l’hyperbole tracée ?',
      format: {
        kind: 'choix',
        choix: [r`$\dfrac{x^2}{9} - \dfrac{y^2}{4} = 1$`, r`$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$`, r`$\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$`, r`$\dfrac{x^2}{3} - \dfrac{y^2}{2} = 1$`],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-figure', contexte: 'hyperbole-vers-equation-2' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['asymptote-inverse'] }],
      retourJuste: r`Oui : $a = 3$ (sommets) et $b = 2$ (l’asymptote passe par $(3 ; 2)$).`,
      retourFaux: r`Sommets $(\pm 3 ; 0)$ : $a = 3$. L’asymptote passe par $(a ; b) = (3 ; 2)$ : $b = 2$. D’où $\dfrac{x^2}{9} - \dfrac{y^2}{4} = 1$.`,
    },
    {
      id: 'v-parabole',
      accompagnement: { nouveauxCas: ['t-directrice', 't-parabole-2'] },
      enonce: r`Quelle est l’abscisse du foyer de la parabole $y^2 = 6x$ ?`,
      format: { kind: 'nombre', attendu: '3/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'foyer-parabole', contexte: 'parabole-6' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['parabole-p'] }, { si: { valeur: '6' }, hypotheses: ['parabole-p'] }],
      retourJuste: r`Oui : $2p = 6$, $p = 3$, foyer $\left(\dfrac{3}{2} ; 0\right)$.`,
      retourFaux: r`$2p = 6$ donc $p = 3$, et le foyer est en $\left(\dfrac{p}{2} ; 0\right) = \left(\dfrac{3}{2} ; 0\right)$.`,
    },
    {
      id: 'v-pb-hauteur',
      contexte: 'c-tunnel',
      accompagnement: { nouveauxCas: ['t-antenne'] },
      enonce: r`Quelle est la hauteur du tunnel à $3$ m du centre ? (valeur exacte, en m)`,
      format: { kind: 'expression', attendu: '2sqrt(3)' },
      evaluation: { niveau: 'application', situation: { capacite: 'relier-figure-calcul', contexte: 'tunnel' } },
      aide: r`Remplace $x$ par $3$ dans l’équation, puis calcule $y \geq 0$.`,
      retourJuste: r`Oui : $\dfrac{y^2}{16} = 1 - \dfrac{9}{36} = \dfrac{3}{4}$, donc $y^2 = 12$ et $y = 2\sqrt{3} \approx 3,46$ m.`,
      retourFaux: r`Avec $x = 3$ : $\dfrac{y^2}{16} = 1 - \dfrac{1}{4} = \dfrac{3}{4}$, donc $y^2 = 12$ et $y = \sqrt{12} = 2\sqrt{3}$ m.`,
    },
    {
      id: 'v-pb-foyers',
      contexte: 'c-tunnel',
      accompagnement: { nouveauxCas: ['t-antenne'] },
      enonce: 'Quelle est la distance entre les deux foyers de cette ellipse, en mètres ? (valeur exacte)',
      format: { kind: 'expression', attendu: '4sqrt(5)' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-focale', contexte: 'tunnel' } },
      diagnostics: [{ si: { valeur: '12' }, hypotheses: ['foyer-sommet'] }],
      retourJuste: r`Oui : $c = \sqrt{36 - 16} = \sqrt{20} = 2\sqrt{5}$, et $2c = 4\sqrt{5} \approx 8,9$ m.`,
      retourFaux: r`$c = \sqrt{36 - 16} = 2\sqrt{5}$ : les foyers sont distants de $2c = 4\sqrt{5}$ m. $12$ m est la largeur du tunnel, entre les sommets.`,
    },

    // Nouveaux cas et transferts (évalués, hors du parcours).
    {
      id: 't-def',
      enonce: r`Une ellipse a pour foyers $F$ et $F'$, et pour demi-grand axe $a$. Pour tout point $M$ de l’ellipse :`,
      format: { kind: 'choix', choix: [r`$MF + MF' = 2a$`, r`$MF = MF'$`, r`$MF \times MF' = a^2$`, r`$MF + MF' = a$`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-bifocale', contexte: 'ellipse' } },
      retourJuste: 'Exact : c’est la ficelle du jardinier, de longueur 2a.',
      retourFaux: r`La somme des distances aux deux foyers est constante : $MF + MF' = 2a$. En un sommet $(a ; 0)$ : $(a - c) + (a + c) = 2a$.`,
    },
    {
      id: 't-foyer-2',
      enonce: r`Quels sont les foyers de l’ellipse $\dfrac{x^2}{36} + \dfrac{y^2}{20} = 1$ ?`,
      format: { kind: 'choix', choix: [r`$(4 ; 0)$ et $(-4 ; 0)$`, r`$(6 ; 0)$ et $(-6 ; 0)$`, r`$(\sqrt{56} ; 0)$ et $(-\sqrt{56} ; 0)$`, r`$(0 ; 4)$ et $(0 ; -4)$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'situer-foyers', contexte: 'ellipse-36-20' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['foyer-sommet'] }, { si: { choix: 2 }, hypotheses: ['c-regle'] }],
      retourJuste: r`Oui : $c = \sqrt{36 - 20} = 4$, sur le grand axe horizontal.`,
      retourFaux: r`$c = \sqrt{36 - 20} = 4$ ; le grand axe est horizontal ($36 > 20$) : foyers $(\pm 4 ; 0)$. $(\pm 6 ; 0)$ sont les sommets.`,
    },
    {
      id: 't-c-2',
      enonce: r`Pour l’hyperbole $\dfrac{x^2}{9} - \dfrac{y^2}{7} = 1$, calcule la distance $c$ du centre à un foyer.`,
      format: { kind: 'expression', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-c', contexte: 'hyperbole-9-7' } },
      diagnostics: [{ si: { valeur: 'sqrt(2)' }, hypotheses: ['c-regle'] }],
      retourJuste: r`Oui : $c^2 = 9 + 7 = 16$, $c = 4$.`,
      retourFaux: r`Hyperbole : $c^2 = a^2 + b^2 = 9 + 7 = 16$, donc $c = 4$, plus grand que $a = 3$.`,
    },
    {
      id: 't-excentricite-2',
      enonce: r`Calcule l’excentricité de l’hyperbole $\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1$.`,
      format: { kind: 'expression', attendu: '5/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-excentricite', contexte: 'hyperbole-16-9' } },
      diagnostics: [{ si: { valeur: 'sqrt(7)/4' }, hypotheses: ['c-regle'] }],
      retourJuste: r`Oui : $c = 5$, $e = \dfrac{5}{4} > 1$.`,
      retourFaux: r`$c^2 = 16 + 9 = 25$, $c = 5$, $e = \dfrac{c}{a} = \dfrac{5}{4}$. Pour une hyperbole, $e > 1$ toujours.`,
    },
    {
      id: 't-asymptote-2',
      enonce: r`L’hyperbole $\dfrac{x^2}{25} - \dfrac{y^2}{4} = 1$ a une asymptote de pente positive $y = mx$. Écris l’expression de $y$.`,
      format: { kind: 'expression', attendu: '2x/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-asymptote', contexte: 'hyperbole-25-4' } },
      diagnostics: [{ si: { valeur: '5x/2' }, hypotheses: ['asymptote-inverse'] }],
      retourJuste: r`Oui : $y = \dfrac{2}{5}x$, peu pentue car $b < a$.`,
      retourFaux: r`$a = 5$, $b = 2$ : l’asymptote passe par $(5 ; 2)$, pente $\dfrac{2}{5}$.`,
    },
    {
      id: 't-parabole-2',
      enonce: r`Une parabole a pour foyer $F(5 ; 0)$ et pour directrice la droite $x = -5$. Son équation est $y^2 = kx$. Que vaut $k$ ?`,
      format: { kind: 'nombre', attendu: '20' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-parabole', contexte: 'foyer-5' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['parabole-p'] }, { si: { valeur: '5' }, hypotheses: ['parabole-p'] }],
      retourJuste: r`Oui : $\dfrac{p}{2} = 5$, $p = 10$, $k = 2p = 20$.`,
      retourFaux: r`Le foyer est en $\dfrac{p}{2} = 5$, donc $p = 10$ et $y^2 = 2px = 20x$ : $k = 20$.`,
    },
    {
      id: 't-directrice',
      enonce: r`La directrice de la parabole $y^2 = 10x$ est la droite $x = d$. Que vaut $d$ ?`,
      format: { kind: 'nombre', attendu: '-5/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'directrice-parabole', contexte: 'parabole-10' } },
      diagnostics: [{ si: { valeur: '-5' }, hypotheses: ['parabole-p'] }, { si: { valeur: '-10' }, hypotheses: ['parabole-p'] }],
      retourJuste: r`Oui : $2p = 10$, $p = 5$, directrice $x = -\dfrac{5}{2}$.`,
      retourFaux: r`$2p = 10$, $p = 5$ ; la directrice est $x = -\dfrac{p}{2} = -\dfrac{5}{2}$, symétrique du foyer $\left(\dfrac{5}{2} ; 0\right)$ par rapport au sommet.`,
    },
    {
      id: 't-antenne',
      enonce: r`Une antenne parabolique a pour section la parabole $y^2 = 8x$ (en dm). Le récepteur doit être placé au foyer. À quelle distance du sommet, en dm ?`,
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'foyer-parabole', contexte: 'antenne' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['parabole-p'] }, { si: { valeur: '8' }, hypotheses: ['parabole-p'] }],
      retourJuste: r`Oui : $2p = 8$, $p = 4$, foyer à $\dfrac{p}{2} = 2$ dm. Les ondes reçues parallèlement à l’axe s’y concentrent.`,
      retourFaux: r`$2p = 8$, $p = 4$ : le foyer est à $\dfrac{p}{2} = 2$ dm du sommet.`,
    },

    // Sondes (jamais des preuves).
    {
      id: 's-foyer',
      enonce: r`Pour l’ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$, le point $(5 ; 0)$ est :`,
      format: { kind: 'choix', choix: ['un sommet', 'un foyer', 'le centre'], bonne: 0 },
      sonde: { hypothese: 'foyer-sommet', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : il est sur la courbe. Les foyers sont $(\pm 4 ; 0)$.`,
      retourFaux: r`$(5 ; 0)$ vérifie l’équation : il est SUR la courbe, c’est un sommet. Les foyers sont $(\pm 4 ; 0)$, à l’intérieur.`,
    },
    {
      id: 's-c',
      enonce: r`Pour une hyperbole $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$, on a :`,
      format: { kind: 'choix', choix: [r`$c^2 = a^2 + b^2$`, r`$c^2 = a^2 - b^2$`, r`$c = a + b$`], bonne: 0 },
      sonde: { hypothese: 'c-regle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : pour l’hyperbole, c² = a² + b².',
      retourFaux: r`Pour l’hyperbole, $c^2 = a^2 + b^2$ ; c’est pour l’ellipse que $c^2 = a^2 - b^2$.`,
    },
    {
      id: 's-asymptote',
      enonce: r`L’hyperbole $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ a pour asymptote de pente positive :`,
      format: { kind: 'choix', choix: [r`$y = \dfrac{b}{a}x$`, r`$y = \dfrac{a}{b}x$`, r`$y = bx$`], bonne: 0 },
      sonde: { hypothese: 'asymptote-inverse', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : elle passe par $(a ; b)$.`,
      retourFaux: r`L’asymptote passe par $O$ et $(a ; b)$ : sa pente est $\dfrac{b}{a}$.`,
    },
    {
      id: 's-parabole',
      enonce: r`Pour la parabole $y^2 = 2px$, à quelle distance du sommet se trouve le foyer ?`,
      format: { kind: 'choix', choix: [r`$\dfrac{p}{2}$`, r`$p$`, r`$2p$`], bonne: 0 },
      sonde: { hypothese: 'parabole-p', pour: [{ choix: 1 }, { choix: 2 }] },
      retourJuste: r`Oui : le foyer est en $\left(\dfrac{p}{2} ; 0\right)$.`,
      retourFaux: r`Le foyer est en $\left(\dfrac{p}{2} ; 0\right)$, la directrice en $x = -\dfrac{p}{2}$ : le sommet est au milieu.`,
    },
  ],
};

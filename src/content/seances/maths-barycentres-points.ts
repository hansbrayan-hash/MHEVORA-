import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Barycentres, sous-chapitre « Barycentre de n points pondérés » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Définition, existence (somme des coefficients non nulle), homogénéité,
 * isobarycentre, position sur une droite, associativité, coordonnées.
 * Erreurs suivies : barycentre placé du côté du plus petit coefficient ; coordonnées divisées par le nombre de
 * points au lieu de la somme des coefficients.
 * Vérifications : src/tutor/barycentres.test.ts (coordonnées recalculées, relation vectorielle vérifiée).
 */

const r = String.raw;

/** Points pondérés des deux contextes : [nom, x, y, coefficient]. */
export const POINTS_BARYCENTRE = {
  A: [['A', 0, 0, 1], ['B', 6, 0, 2], ['C', 0, 6, 3]] as [string, number, number, number][],
  B: [['A', 2, 1, 1], ['B', 8, 1, 3], ['C', 2, 7, 2]] as [string, number, number, number][],
};

const FA: Figure = {
  description: 'Repère orthonormé. Triangle de sommets A(0 ; 0), B(6 ; 0) et C(0 ; 6), avec leurs coefficients 1, 2 et 3. Le barycentre G(2 ; 3) est à l’intérieur du triangle, plus près de C, qui a le plus grand coefficient.',
  cadre: { x: [-1, 7], y: [-1, 7] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'polygone', sommets: [[0, 0], [6, 0], [0, 6]], ton: 'gris' },
    { k: 'point', en: [0, 0], nom: 'A (1)' },
    { k: 'point', en: [6, 0], nom: 'B (2)' },
    { k: 'point', en: [0, 6], nom: 'C (3)' },
    { k: 'point', en: [2, 3], nom: 'G', ton: 'accent' },
  ],
};

/** Deux points pondérés sur une droite : A coefficient 1, B coefficient 3, AB = 8. */
const FB: Figure = {
  description: 'Segment [AB] de longueur 8. A porte le coefficient 1, B le coefficient 3. Le barycentre G est sur [AB], à 6 de A et à 2 de B.',
  cadre: { x: [-1, 9], y: [-1, 1.5] },
  elements: [
    { k: 'segment', de: [0, 0], a: [8, 0], ton: 'gris' },
    { k: 'point', en: [0, 0], nom: 'A (1)' },
    { k: 'point', en: [8, 0], nom: 'B (3)' },
    { k: 'point', en: [6, 0], nom: 'G', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_BARYCENTRES_POINTS: Seance = {
  id: 'seance-maths-barycentres-points',
  titre: 'Le barycentre de points pondérés',
  subjectId: 'maths',
  objectif: 'Définir, construire et calculer le barycentre de points pondérés.',
  objectifs: [
    'Savoir ce qu’est le barycentre de points pondérés, et quand il existe.',
    'Placer le barycentre de deux points.',
    'Calculer ses coordonnées et regrouper des points (associativité).',
  ],
  chapterId: 'barycentres',
  notions: ['barycentre'],
  competencyId: 'maths.barycentre.reduction',
  sousChapitre: 'maths/barycentres/barycentre-n-points-ponderes',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-condition': ['v-condition'],
    'q-proportionnel': ['v-proportionnel'],
    'q-isobarycentre': ['v-isobarycentre'],
    'q-position': ['v-position'],
    'q-associativite': ['v-associativite'],
    'q-pb-x': ['v-pb-x'],
    'q-pb-y': ['v-pb-y'],
  },
  limite: 'La construction à la règle se fait sur papier : ici on vérifie les relations et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-condition' },
    { kind: 'question', id: 'q-proportionnel' },
    { kind: 'question', id: 'q-isobarycentre' },
    { kind: 'question', id: 'q-position' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-associativite' },
    { kind: 'question', id: 'q-pb-x' },
    { kind: 'question', id: 'q-pb-y' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'Trois points pondérés', texte: 'Dans un repère : A(0 ; 0) avec le coefficient 1, B(6 ; 0) avec le coefficient 2, C(0 ; 6) avec le coefficient 3. G est le barycentre de ces trois points pondérés.', figure: FA },
    { id: 'c-b', titre: 'Un autre système', texte: 'Dans un repère : A(2 ; 1) avec le coefficient 1, B(8 ; 1) avec le coefficient 3, C(2 ; 7) avec le coefficient 2. G est le barycentre de ces trois points pondérés.' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Un point d’équilibre',
      approches: [
        {
          titre: 'La définition et les règles',
          texte: 'Si α + β + γ ≠ 0, il existe un unique point G tel que $\\alpha\\vec{GA} + \\beta\\vec{GB} + \\gamma\\vec{GC} = \\vec{0}$ : le barycentre de {(A, α) ; (B, β) ; (C, γ)}. Si la somme des coefficients est nulle, il n’y a pas de barycentre.\n\nDeux points : $\\vec{AG} = \\frac{\\beta}{\\alpha + \\beta}\\vec{AB}$. Avec des coefficients positifs, G est sur [AB], plus près du point au PLUS GRAND coefficient (comme une balance).\n\nOn peut multiplier tous les coefficients par un même réel non nul : {(A, 2) ; (B, 6)} et {(A, 1) ; (B, 3)} ont le même barycentre.\nCoefficients égaux : isobarycentre (milieu pour 2 points, centre de gravité pour un triangle).',
          figure: FB,
        },
        {
          titre: 'Plus simplement',
          texte: 'Imagine des poids posés aux points A, B, C. Le barycentre est le point où l’ensemble tient en équilibre. Le poids le plus lourd attire G vers lui.',
        },
      ],
      exemple: { enonce: 'G barycentre de {(A, 1) ; (B, 3)} avec AB = 8.', etapes: ['Formule à deux points : $\\vec{AG} = \\frac{3}{1 + 3}\\vec{AB}$ = $\\frac{3}{4}\\vec{AB}$.', 'AG = 3/4 × 8 = 6.', 'G est plus près de B, qui a le plus grand coefficient.'] },
    },
    {
      id: 'e-calcul',
      titre: 'Calculer et regrouper',
      approches: [
        {
          titre: 'Coordonnées et associativité',
          texte: 'Coordonnées : $x_{G} = \\frac{\\alpha x_{A} + \\beta x_{B} + \\gamma x_{C}}{\\alpha + \\beta + \\gamma}$, et de même pour y. On divise par la SOMME DES COEFFICIENTS.\n\nAssociativité : on peut remplacer deux points par leur barycentre partiel, affecté de la somme de leurs coefficients.\nG barycentre de {(A, 1) ; (B, 1) ; (C, 2)} : I milieu de [AB] reçoit le coefficient 2, et G est le barycentre de {(I, 2) ; (C, 2)}, donc le milieu de [IC].',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les coordonnées de G sont une moyenne pondérée. Et on peut regrouper des poids : deux poids de 1 en A et B valent un poids de 2 en leur milieu.',
        },
      ],
      exemple: { enonce: 'A(0 ; 0) coef. 1, B(6 ; 0) coef. 2, C(0 ; 6) coef. 3.', etapes: ['Somme des coefficients : 1 + 2 + 3 = 6.', 'x = (1 × 0 + 2 × 6 + 3 × 0)/6 = 2 ; y = (0 + 0 + 3 × 6)/6 = 3.', 'G(2 ; 3).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Définition et règles',
          texte: 'Existe si la somme des coefficients n’est pas nulle. On peut multiplier tous les coefficients par un même réel non nul. Coefficients égaux : isobarycentre (milieu, centre de gravité).',
        },
        {
          titre: 'Calcul',
          texte: 'Coordonnées : moyenne pondérée, divisée par la somme des coefficients. Associativité : regrouper des points en un barycentre partiel.',
        },
      ],
      exemple: { enonce: '{(A, 2) ; (B, 6)}.', etapes: ['Même barycentre que {(A, 1) ; (B, 3)}.', r`$\vec{AG} = \frac{3}{4}\vec{AB}$.`] },
    },
    {
      id: 'x-cote',
      titre: 'Le barycentre penche vers le plus grand coefficient',
      approches: [
        {
          titre: 'La balance',
          texte: 'Une masse 1 en A et une masse 3 en B : le point d’équilibre est plus près de B, la masse la plus lourde.\n\n' + r`Le coefficient de B apparaît dans $\vec{AG} = \frac{3}{4}\vec{AB}$ : AG est la plus grande distance.`,
        },
        {
          titre: 'Le contrôle',
          texte: r`Vérifier $\alpha\vec{GA} + \beta\vec{GB} = \vec{0}$ : avec AG = 6, GB = 2 et AB = 8, on a 1 × 6 = 3 × 2.`,
        },
      ],
      exemple: { enonce: '{(A, 1) ; (B, 4)}, AB = 10.', etapes: ['AG = 4/5 × 10 = 8.', 'GB = 2 : 1 × 8 = 4 × 2.'] },
    },
    {
      id: 'x-division',
      titre: 'Diviser par la somme des coefficients',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Diviser par le nombre de points ne marche que si tous les coefficients valent 1.\n\nAvec les coefficients 1, 2, 3, on divise par 1 + 2 + 3 = 6, pas par 3.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Le barycentre de points à coefficients positifs est à l’intérieur du triangle : une coordonnée plus grande que toutes celles des points signale l’erreur.',
        },
      ],
      exemple: { enonce: 'Abscisses 0 (coefficient 1) et 10 (coefficient 4).', etapes: ['x = (0 + 40) / 5 = 8.', 'Diviser par 2 donnerait 20, hors du segment.'] },
    },
  ],

  hypotheses: [
    { id: 'cote', erreurId: 'maths.barycentres.cote-inverse', libelle: 'tu as peut-être placé le barycentre du côté du plus petit coefficient', sondes: ['s-cote'], explication: 'x-cote', transferts: ['t-cote'] },
    { id: 'division', erreurId: 'maths.barycentres.division-nombre-points', libelle: 'tu as peut-être divisé par le nombre de points au lieu de la somme des coefficients', sondes: ['s-division'], explication: 'x-division', transferts: ['t-division'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-condition', 'v-definition'] },
      enonce: 'G est le barycentre de {(A, α) ; (B, β)}, avec α + β ≠ 0. Cela signifie :',
      format: { kind: 'choix', choix: [r`$\alpha\vec{GA} + \beta\vec{GB} = \vec{0}$`, r`$\alpha\vec{GA} = \beta\vec{GB}$`, 'G est le milieu de [AB]', 'GA = GB'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'deux-points' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut une SOMME nulle : αGA + βGB = 0, pas une égalité entre les deux.' },
        { si: { choix: 2 }, texte: 'Le milieu correspond seulement à α = β.' },
        { si: { choix: 3 }, texte: 'GA = GB décrit la médiatrice, pas un barycentre.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: r`Définition : $\alpha\vec{GA} + \beta\vec{GB} = \vec{0}$.`,
    },
    {
      id: 'q-condition',
      accompagnement: { nouveauxCas: ['v-definition', 'v-condition'] },
      enonce: 'Le barycentre de {(A, α) ; (B, β) ; (C, γ)} existe à condition que :',
      format: { kind: 'choix', choix: ['α + β + γ ≠ 0', 'α, β et γ soient positifs', 'A, B et C ne soient pas alignés', 'α = β = γ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'existence', contexte: 'trois-points' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les coefficients peuvent être négatifs : seule leur somme doit être non nulle.' },
        { si: { choix: 2 }, texte: 'Des points alignés ont aussi un barycentre.' },
        { si: { choix: 3 }, texte: 'Les coefficients peuvent être différents.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La seule condition : la somme des coefficients n’est pas nulle.',
    },
    {
      id: 'q-proportionnel',
      accompagnement: { nouveauxCas: ['v-isobarycentre', 'v-proportionnel'] },
      enonce: 'G est le barycentre de {(A, 2) ; (B, 6)}. G est aussi le barycentre de :',
      format: { kind: 'choix', choix: ['{(A, 1) ; (B, 3)}', '{(A, 3) ; (B, 1)}', '{(A, 6) ; (B, 2)}', '{(A, 4) ; (B, 8)}'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'homogeneite', contexte: 'diviser' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as échangé les coefficients : on divise tout par 2, (A, 1) et (B, 3).' },
        { si: { choix: 2 }, texte: 'Tu as échangé les coefficients de A et B.' },
        { si: { choix: 3 }, texte: 'On a ajouté 2 : il faut MULTIPLIER (ou diviser) tous les coefficients par le même nombre.' },
      ],
      retourJuste: 'Oui : on a divisé les deux coefficients par 2.',
      retourFaux: 'On peut multiplier ou diviser TOUS les coefficients par un même réel non nul : 2 et 6 deviennent 1 et 3.',
    },
    {
      id: 'q-isobarycentre',
      accompagnement: { nouveauxCas: ['v-proportionnel', 'v-isobarycentre'] },
      enonce: 'L’isobarycentre de trois points A, B, C non alignés (coefficients égaux) est :',
      format: { kind: 'choix', choix: ['le centre de gravité du triangle ABC', 'le centre du cercle circonscrit', 'le milieu de [AB]', 'l’orthocentre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'isobarycentre', contexte: 'triangle' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le centre du cercle circonscrit est à égale distance des sommets, ce n’est pas le barycentre.' },
        { si: { choix: 2 }, texte: 'C a aussi un coefficient : ce n’est pas le milieu de [AB].' },
        { si: { choix: 3 }, texte: 'L’orthocentre est l’intersection des hauteurs, pas le barycentre.' },
      ],
      retourJuste: 'Oui : le point d’intersection des médianes.',
      retourFaux: 'Coefficients égaux : G est le centre de gravité, aux deux tiers de chaque médiane.',
    },
    {
      id: 'q-position',
      accompagnement: { nouveauxCas: ['v-associativite', 'v-position'] },
      enonce: 'G est le barycentre de {(A, 1) ; (B, 3)} et AB = 8. Que vaut AG ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'position', contexte: 'deux-points' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['cote'] }],
      retourJuste: 'Oui : G est plus près de B.',
      retourFaux: r`$\vec{AG} = \frac{3}{4}\vec{AB}$, donc AG = 6.`,
    },
    {
      id: 'q-associativite',
      accompagnement: { nouveauxCas: ['v-position', 'v-associativite'] },
      enonce: 'G est le barycentre de {(A, 1) ; (B, 1) ; (C, 2)} et I est le milieu de [AB]. G est :',
      format: { kind: 'choix', choix: ['le milieu de [IC]', 'le point I', 'le point C', 'le centre de gravité de ABC'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'associativite', contexte: 'milieu' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C a le coefficient 2 : il attire G vers lui.' },
        { si: { choix: 2 }, texte: 'I a aussi le coefficient 2 : G est à mi-chemin de I et C.' },
        { si: { choix: 3 }, texte: 'Les coefficients ne sont pas égaux : ce n’est pas le centre de gravité.' },
      ],
      retourJuste: 'Oui : G est le barycentre de {(I, 2) ; (C, 2)}.',
      retourFaux: 'I remplace A et B avec le coefficient 1 + 1 = 2. G est le barycentre de {(I, 2) ; (C, 2)} : le milieu de [IC].',
    },
    {
      id: 'q-pb-x',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-position', 'v-pb-x'] },
      enonce: 'Quelle est l’abscisse de G ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'a-abscisse' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['division'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x = (1 × 0 + 2 × 6 + 3 × 0) / (1 + 2 + 3) = 12 / 6 = 2.',
    },
    {
      id: 'q-pb-y',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-position', 'v-pb-y'] },
      enonce: 'Quelle est l’ordonnée de G ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'a-ordonnee' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : G(2 ; 3).',
      retourFaux: 'y = (1 × 0 + 2 × 0 + 3 × 6) / 6 = 18 / 6 = 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-condition', 't-cote'] },
      enonce: 'G est le barycentre de {(A, α) ; (B, β) ; (C, γ)}. Pour tout point O :',
      format: { kind: 'choix', choix: [r`$\vec{OG} = \frac{\alpha\vec{OA} + \beta\vec{OB} + \gamma\vec{OC}}{\alpha + \beta + \gamma}$`, r`$\vec{OG} = \frac{\vec{OA} + \vec{OB} + \vec{OC}}{3}$`, r`$\vec{OG} = \alpha\vec{OA} + \beta\vec{OB} + \gamma\vec{OC}$`, r`$\vec{OG} = \vec{0}$`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'point-o' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }],
      retourJuste: 'Oui.',
      retourFaux: 'On pondère par les coefficients et on divise par leur somme.',
    },
    {
      id: 'v-condition',
      accompagnement: { nouveauxCas: ['v-definition', 't-division'] },
      enonce: 'Le système {(A, 2) ; (B, −2)} admet-il un barycentre ?',
      format: { kind: 'choix', choix: ['Non : la somme des coefficients est nulle', 'Oui : le milieu de [AB]', 'Oui : le point A', 'Oui, si A ≠ B'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'existence', contexte: 'somme-nulle' } },
      retourJuste: 'Oui.',
      retourFaux: '2 + (−2) = 0 : pas de barycentre.',
    },
    {
      id: 'v-proportionnel',
      accompagnement: { nouveauxCas: ['v-isobarycentre', 't-cote'] },
      enonce: 'Les systèmes {(A, −1) ; (B, −3)} et {(A, 1) ; (B, 3)} ont-ils le même barycentre ?',
      format: { kind: 'choix', choix: ['Oui : on a multiplié les coefficients par −1', 'Non : les coefficients négatifs changent le côté', 'Non : le premier n’a pas de barycentre', 'Oui, mais seulement si AB = 4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'homogeneite', contexte: 'negatif' } },
      retourJuste: 'Oui.',
      retourFaux: 'Multiplier tous les coefficients par le même réel non nul (ici −1) ne change pas le barycentre.',
    },
    {
      id: 'v-isobarycentre',
      accompagnement: { nouveauxCas: ['v-proportionnel', 't-division'] },
      enonce: 'L’isobarycentre de deux points A et B est :',
      format: { kind: 'choix', choix: ['le milieu de [AB]', 'le point A', 'un point quelconque de (AB)', 'il n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'isobarycentre', contexte: 'deux-points' } },
      retourJuste: 'Oui.',
      retourFaux: 'Coefficients égaux : le milieu.',
    },
    {
      id: 'v-position',
      accompagnement: { nouveauxCas: ['v-associativite', 't-division'] },
      enonce: 'G est le barycentre de {(A, 2) ; (B, 3)} et AB = 10. Que vaut AG ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'position', contexte: 'deux-points-b' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['cote'] }],
      retourJuste: 'Oui.',
      retourFaux: r`$\vec{AG} = \frac{3}{5}\vec{AB}$, donc AG = 6.`,
    },
    {
      id: 'v-associativite',
      accompagnement: { nouveauxCas: ['v-position', 't-cote'] },
      enonce: 'G est le barycentre de {(A, 1) ; (B, 2) ; (C, 3)} et H celui de {(A, 1) ; (B, 2)}. G est :',
      format: { kind: 'choix', choix: ['le milieu de [HC]', 'le point H', 'le barycentre de {(H, 1) ; (C, 3)}', 'le milieu de [AB]'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'associativite', contexte: 'partiel' } },
      retourJuste: 'Oui : G est le barycentre de {(H, 3) ; (C, 3)}.',
      retourFaux: 'H reçoit 1 + 2 = 3, comme C : G est le milieu de [HC].',
    },
    {
      id: 'v-pb-x',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-position', 't-division'] },
      enonce: 'Quelle est l’abscisse de G ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'b-abscisse' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['division'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x = (1 × 2 + 3 × 8 + 2 × 2) / 6 = 30 / 6 = 5.',
    },
    {
      id: 'v-pb-y',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-position', 't-cote'] },
      enonce: 'Quelle est l’ordonnée de G ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'b-ordonnee' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : G(5 ; 3).',
      retourFaux: 'y = (1 × 1 + 3 × 1 + 2 × 7) / 6 = 18 / 6 = 3.',
    },

    // ─── Transferts ───
    {
      id: 't-cote',
      enonce: 'Une tige porte une masse de 1 kg en A et une masse de 4 kg en B. Son point d’équilibre G est :',
      format: { kind: 'choix', choix: ['plus près de B', 'plus près de A'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'position', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote'] }],
      retourJuste: 'Oui : du côté de la masse la plus lourde.',
      retourFaux: 'AG = 4/5 AB : G est plus près de B.',
    },
    {
      id: 't-division',
      enonce: 'Sur un axe, le point d’abscisse 0 a le coefficient 1 et le point d’abscisse 10 le coefficient 4. L’abscisse du barycentre est :',
      format: { kind: 'choix', choix: ['8', '20'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }],
      retourJuste: 'Oui : 40 / 5.',
      retourFaux: '(1 × 0 + 4 × 10) / (1 + 4) = 8.',
    },

    // ─── Sondes ───
    {
      id: 's-cote',
      enonce: 'Avec des coefficients positifs et β plus grand que α, le barycentre de {(A, α) ; (B, β)} est plus près de :',
      format: { kind: 'choix', choix: ['B', 'A'], bonne: 0 },
      sonde: { hypothese: 'cote', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le barycentre est attiré par le plus grand coefficient.',
    },
    {
      id: 's-division',
      enonce: 'Dans la formule de l’abscisse du barycentre, on divise par :',
      format: { kind: 'choix', choix: ['la somme des coefficients', 'le nombre de points'], bonne: 0 },
      sonde: { hypothese: 'division', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On divise par la somme des coefficients.',
    },
  ],
};

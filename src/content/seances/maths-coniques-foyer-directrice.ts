import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Coniques, sous-chapitre « Définition par foyer et directrice » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. MF = e × MH (H projeté de M sur la directrice D) ; nature selon e
 * (parabole e = 1, ellipse e < 1, hyperbole e > 1) ; axe focal ; sommet d'une parabole au milieu de [FK].
 * Erreurs suivies : nature confondue selon e ; excentricité calculée à l'envers (MH / MF).
 * Vérifications : src/tutor/coniques.test.ts (rapports recalculés, point de la figure vérifié sur l'ellipse).
 */

const FD: Figure = {
  description: 'Ellipse d’équation x²/4 + y²/3 = 1, de foyer F(1 ; 0) et de directrice D, la droite verticale x = 4. Le point M(0 ; √3) de l’ellipse a pour projeté H(4 ; √3) sur D : MF = 2 et MH = 4, donc MF = (1/2) × MH et l’excentricité vaut 1/2.',
  cadre: { x: [-2.6, 4.8], y: [-2.3, 2.6] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '2*cos(t)', y: '1.732*sin(t)', de: 0, a: 6.2832 },
    { k: 'droite', par: [4, 0], vers: [4, 1], nom: 'D', ton: 'second' },
    { k: 'segment', de: [0, 1.732], a: [1, 0], ton: 'accent' },
    { k: 'segment', de: [0, 1.732], a: [4, 1.732], pointille: true, ton: 'accent' },
    { k: 'point', en: [1, 0], nom: 'F', ton: 'accent' },
    { k: 'point', en: [0, 1.732], nom: 'M' },
    { k: 'point', en: [4, 1.732], nom: 'H' },
  ],
};

export const SEANCE_MATHS_CONIQUES_FOYER_DIRECTRICE: Seance = {
  id: 'seance-maths-coniques-foyer-directrice',
  titre: 'Foyer, directrice, excentricité',
  subjectId: 'maths',
  objectif: 'Utiliser la définition d’une conique par foyer, directrice et excentricité.',
  objectifs: [
    'Connaître la définition par foyer, directrice et excentricité.',
    'Trouver la nature et l’axe focal.',
    'Calculer avec la définition (e, MF, sommet d’une parabole).',
  ],
  chapterId: 'coniques',
  notions: ['coniques'],
  competencyId: 'maths.coniques.elements',
  sousChapitre: 'maths/coniques/definition-foyer-directrice',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-nature': ['v-nature'],
    'q-axe': ['v-axe'],
    'q-parabole': ['v-parabole'],
    'q-pb-e': ['v-pb-e'],
    'q-pb-type': ['v-pb-type'],
    'q-pb-mf': ['v-pb-mf'],
    'q-pb-sommet': ['v-pb-sommet'],
  },
  limite: 'Le tracé point par point d’une conique se fait sur papier : ici on vérifie la définition et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-nature' },
    { kind: 'question', id: 'q-axe' },
    { kind: 'question', id: 'q-parabole' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-pb-e' },
    { kind: 'question', id: 'q-pb-type' },
    { kind: 'question', id: 'q-pb-mf' },
    { kind: 'question', id: 'q-pb-sommet' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'Une conique', texte: 'Une conique a pour foyer F et pour directrice D. Le point M de la conique, de projeté H sur D, vérifie MF = 3 et MH = 6.' },
    { id: 'c-g', titre: 'Une autre conique', texte: 'Une conique a pour foyer F et pour directrice D. Le point M de la conique, de projeté H sur D, vérifie MF = 6 et MH = 4.' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Un rapport constant',
      approches: [
        {
          titre: 'La définition et la nature',
          texte: 'F est un point, D une droite qui ne passe pas par F, e un réel strictement positif. La conique de foyer F, de directrice D et d’excentricité e est l’ensemble des points M tels que MF = e × MH, où H est le projeté orthogonal de M sur D.\n\ne = 1 : parabole (MF = MH).\ne < 1 : ellipse.\ne > 1 : hyperbole.\n\nL’axe focal, perpendiculaire à D et passant par F, est un axe de symétrie.',
          figure: FD,
        },
        {
          titre: 'Plus simplement',
          texte: 'Chaque point de la courbe compare sa distance au point F et sa distance à la droite D. Le rapport des deux est toujours le même nombre e : il décide de la forme.',
        },
      ],
      exemple: { enonce: 'M(0 ; √3), F(1 ; 0), D : x = 4.', etapes: ['MF = √((0 − 1)² + 3) = √4 = 2.', 'MH = distance de M à la droite x = 4 : 4.', 'e = MF/MH = 1/2 < 1 : c’est une ellipse.'] },
    },
    {
      id: 'e-calcul',
      titre: 'Calculer avec la définition',
      approches: [
        {
          titre: 'L’excentricité, et le sommet d’une parabole',
          texte: 'e = MF / MH : la distance au FOYER divisée par la distance à la DIRECTRICE. Un seul point de la conique suffit. Inversement, MF = e × MH.\n\nSommet d’une parabole : soit K le projeté de F sur D. Le sommet S est sur l’axe focal et vérifie SF = SK : c’est le milieu de [FK].',
        },
        {
          titre: 'Plus simplement',
          texte: 'e se calcule « foyer sur directrice ». Pour une parabole, le sommet est exactement à mi-chemin entre le foyer et la directrice.',
        },
      ],
      exemple: { enonce: 'Parabole de foyer F(3 ; 0), directrice x = −1 : sommet.', etapes: ['K, projeté de F sur la directrice : K(−1 ; 0).', 'Le sommet est le milieu de [FK] : ((3 + (−1))/2 ; 0).', 'Sommet : (1 ; 0).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Définition',
          texte: 'MF = e × MH. e = 1 parabole, e < 1 ellipse, e > 1 hyperbole. Axe focal : perpendiculaire à D par F.',
        },
        {
          titre: 'Calculs',
          texte: 'e = MF / MH ; MF = e × MH. Sommet d’une parabole : milieu de [FK].',
        },
      ],
      exemple: { enonce: 'e = 2 et MH = 1,5.', etapes: ['MF = 2 × 1,5 = 3.'] },
    },
    {
      id: 'x-nature',
      titre: 'e < 1 : ellipse ; e > 1 : hyperbole',
      approches: [
        {
          titre: 'Une image',
          texte: 'Si e < 1, les points sont plus près du foyer que de la directrice : la courbe se referme autour de F, c’est une ellipse.\n\nSi e > 1, ils peuvent s’éloigner sans fin des deux côtés de D : deux branches, c’est une hyperbole.',
        },
        {
          titre: 'Retenir',
          texte: 'Ellipse : e entre 0 et 1 (0 pour le cercle). Parabole : exactement 1. Hyperbole : plus grand que 1.',
        },
      ],
      exemple: { enonce: 'e = 0,97.', etapes: ['e < 1 : ellipse, très allongée.'] },
    },
    {
      id: 'x-inverse',
      titre: 'e = MF / MH, foyer en haut',
      approches: [
        {
          titre: 'Le piège',
          texte: 'MF = e × MH donne e = MF / MH. Avec MF = 3 et MH = 6 : e = 1/2, pas 2.\n\nInverser le rapport échange ellipse et hyperbole.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Remplacer dans MF = e × MH : 3 = (1/2) × 6. Avec e = 2, on aurait 2 × 6 = 12 ≠ 3.',
        },
      ],
      exemple: { enonce: 'MF = 4, MH = 2.', etapes: ['e = 4 / 2 = 2.', 'Hyperbole.'] },
    },
  ],

  hypotheses: [
    { id: 'nature', erreurId: 'maths.coniques.nature-excentricite', libelle: 'tu as peut-être échangé ellipse et hyperbole selon la valeur de e', sondes: ['s-nature'], explication: 'x-nature', transferts: ['t-nature'] },
    { id: 'inverse', erreurId: 'maths.coniques.excentricite-inverse', libelle: 'tu as peut-être calculé MH / MF au lieu de MF / MH', sondes: ['s-inverse'], explication: 'x-inverse', transferts: ['t-inverse'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-nature', 'v-definition'] },
      enonce: 'M est un point de la conique de foyer F, de directrice D et d’excentricité e. H est le projeté de M sur D. Alors :',
      format: { kind: 'choix', choix: ['MF = e × MH', 'MH = e × MF', 'MF + MH = e', 'MF = MH + e'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'relation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé : e multiplie la distance à la DIRECTRICE, MF = e × MH.' },
        { si: { choix: 2 }, texte: 'C’est un rapport (une multiplication), pas une somme.' },
        { si: { choix: 3 }, texte: 'MF = e × MH, pas MH + e.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Définition : MF = e × MH.',
    },
    {
      id: 'q-nature',
      accompagnement: { nouveauxCas: ['v-definition', 'v-nature'] },
      enonce: 'Une conique d’excentricité e = 0,5 est :',
      format: { kind: 'choix', choix: ['une ellipse', 'une hyperbole', 'une parabole', 'un cercle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nature', contexte: 'inferieur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'e > 1 donnerait une hyperbole ; ici e = 0,5 < 1.' },
        { si: { choix: 2 }, texte: 'La parabole correspond à e = 1 exactement.' },
        { si: { choix: 3 }, texte: 'Le cercle n’a pas de directrice ; avec e = 0,5, c’est une ellipse.' },
      ],
      retourJuste: 'Oui : e < 1.',
      retourFaux: 'e < 1 : ellipse.',
    },
    {
      id: 'q-axe',
      accompagnement: { nouveauxCas: ['v-parabole', 'v-axe'] },
      enonce: 'L’axe focal d’une conique de foyer F et de directrice D est :',
      format: { kind: 'choix', choix: ['la droite passant par F et perpendiculaire à D', 'la droite D elle-même', 'la droite passant par F et parallèle à D', 'n’importe quelle droite passant par F'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'axe', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’axe focal passe par F ; D ne passe pas par F.' },
        { si: { choix: 2 }, texte: 'L’axe focal est PERPENDICULAIRE à D.' },
        { si: { choix: 3 }, texte: 'Il est bien précis : par F, perpendiculaire à D.' },
      ],
      retourJuste: 'Oui : c’est un axe de symétrie de la conique.',
      retourFaux: 'L’axe focal passe par F et est perpendiculaire à D ; la conique est symétrique par rapport à lui.',
    },
    {
      id: 'q-parabole',
      accompagnement: { nouveauxCas: ['v-axe', 'v-parabole'] },
      enonce: 'Pour tout point M d’une parabole de foyer F et de directrice D (H projeté de M sur D) :',
      format: { kind: 'choix', choix: ['MF = MH', 'MF = 2 MH', 'MF < MH', 'MF = MH / 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'parabole', contexte: 'equidistance' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['nature'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Pour une parabole, e = 1 : MF = 1 × MH.' },
        { si: { choix: 2 }, texte: 'Pour une parabole, les deux distances sont ÉGALES.' },
        { si: { choix: 3 }, texte: 'e = 1 : MF = MH, pas la moitié.' },
      ],
      retourJuste: 'Oui : e = 1, M est à égale distance de F et de D.',
      retourFaux: 'Parabole : e = 1, donc MF = MH.',
    },
    {
      id: 'q-pb-e',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-sommet', 'v-pb-e'] },
      enonce: 'Quelle est l’excentricité de cette conique ?',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'excentricite', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : 3 / 6.',
      retourFaux: 'e = MF / MH = 3 / 6 = 1/2.',
    },
    {
      id: 'q-pb-type',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-sommet', 'v-pb-type'] },
      enonce: 'Quelle est la nature de cette conique ?',
      format: { kind: 'choix', choix: ['une ellipse', 'une hyperbole', 'une parabole', 'on ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature-calcul', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature', 'inverse'] }],
      retourJuste: 'Oui : e = 1/2 < 1.',
      retourFaux: 'e = 1/2 < 1 : ellipse.',
    },
    {
      id: 'q-pb-mf',
      accompagnement: { nouveauxCas: ['v-pb-e', 'v-pb-mf'] },
      enonce: 'Une conique a pour excentricité 2. Un de ses points M est à la distance 1,5 de la directrice. Que vaut MF ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance', contexte: 'hyperbole' } },
      diagnostics: [{ si: { valeur: '3/4' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : 2 × 1,5.',
      retourFaux: 'MF = e × MH = 2 × 1,5 = 3.',
    },
    {
      id: 'q-pb-sommet',
      accompagnement: { nouveauxCas: ['v-pb-e', 'v-pb-sommet'] },
      enonce: 'Une parabole a pour foyer F(3 ; 0) et pour directrice la droite x = −1. Quelle est l’abscisse de son sommet ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'sommet', contexte: 'trois' } },
      retourJuste: 'Oui : milieu de [FK] avec K(−1 ; 0).',
      retourFaux: 'Le sommet est le milieu de F(3 ; 0) et K(−1 ; 0) : abscisse 1.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-nature', 't-inverse'] },
      enonce: 'Dans la définition MF = e × MH, le point H est :',
      format: { kind: 'choix', choix: ['le projeté orthogonal de M sur la directrice', 'le projeté de F sur la directrice', 'le sommet de la conique', 'un point quelconque de la directrice'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'point-h' } },
      retourJuste: 'Oui : MH est la distance de M à D.',
      retourFaux: 'H est le projeté orthogonal de M sur D : MH est la distance de M à la directrice.',
    },
    {
      id: 'v-nature',
      accompagnement: { nouveauxCas: ['v-definition', 't-nature'] },
      enonce: 'Une conique d’excentricité e = 3 est :',
      format: { kind: 'choix', choix: ['une hyperbole', 'une ellipse', 'une parabole', 'un cercle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nature', contexte: 'superieur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : e > 1.',
      retourFaux: 'e > 1 : hyperbole.',
    },
    {
      id: 'v-axe',
      accompagnement: { nouveauxCas: ['v-parabole', 't-inverse'] },
      enonce: 'La directrice d’une conique est :',
      format: { kind: 'choix', choix: ['perpendiculaire à l’axe focal', 'parallèle à l’axe focal', 'confondue avec l’axe focal', 'tangente à la conique'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'axe', contexte: 'directrice' } },
      retourJuste: 'Oui.',
      retourFaux: 'L’axe focal est, par construction, perpendiculaire à D.',
    },
    {
      id: 'v-parabole',
      accompagnement: { nouveauxCas: ['v-axe', 't-nature'] },
      enonce: 'Pour tout point M d’une ellipse de foyer F et de directrice D (H projeté de M sur D) :',
      format: { kind: 'choix', choix: ['MF < MH', 'MF = MH', 'MF > MH', 'MF = 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'parabole', contexte: 'ellipse' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : e < 1.',
      retourFaux: 'Ellipse : MF = e × MH avec e < 1, donc MF < MH.',
    },
    {
      id: 'v-pb-e',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-pb-sommet', 't-inverse'] },
      enonce: 'Quelle est l’excentricité de cette conique ?',
      format: { kind: 'nombre', attendu: '3/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'excentricite', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '2/3' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : 6 / 4.',
      retourFaux: 'e = MF / MH = 6 / 4 = 3/2.',
    },
    {
      id: 'v-pb-type',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-pb-sommet', 't-nature'] },
      enonce: 'Quelle est la nature de cette conique ?',
      format: { kind: 'choix', choix: ['une hyperbole', 'une ellipse', 'une parabole', 'on ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature-calcul', contexte: 'g' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature', 'inverse'] }],
      retourJuste: 'Oui : e = 3/2 > 1.',
      retourFaux: 'e = 3/2 > 1 : hyperbole.',
    },
    {
      id: 'v-pb-mf',
      accompagnement: { nouveauxCas: ['v-pb-e', 't-inverse'] },
      enonce: 'Une conique a pour excentricité 1/3. Un de ses points M est à la distance 9 de la directrice. Que vaut MF ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance', contexte: 'ellipse' } },
      diagnostics: [{ si: { valeur: '27' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : 9 / 3.',
      retourFaux: 'MF = e × MH = (1/3) × 9 = 3.',
    },
    {
      id: 'v-pb-sommet',
      accompagnement: { nouveauxCas: ['v-pb-e', 't-nature'] },
      enonce: 'Une parabole a pour foyer F(5 ; 0) et pour directrice la droite x = 1. Quelle est l’abscisse de son sommet ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'sommet', contexte: 'cinq' } },
      retourJuste: 'Oui.',
      retourFaux: 'Milieu de F(5 ; 0) et K(1 ; 0) : abscisse 3.',
    },

    // ─── Transferts ───
    {
      id: 't-nature',
      enonce: 'Une comète suit une conique d’excentricité 0,97 autour du Soleil, placé au foyer. Sa trajectoire est :',
      format: { kind: 'choix', choix: ['une ellipse : la comète revient', 'une hyperbole : la comète ne revient pas'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : e < 1.',
      retourFaux: '0,97 < 1 : ellipse, trajectoire fermée.',
    },
    {
      id: 't-inverse',
      enonce: 'Un point M d’une conique vérifie MF = 4 et MH = 2. L’excentricité vaut :',
      format: { kind: 'choix', choix: ['2', '1/2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'excentricite', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : 4 / 2.',
      retourFaux: 'e = MF / MH = 4 / 2 = 2.',
    },

    // ─── Sondes ───
    {
      id: 's-nature',
      enonce: 'Une conique d’excentricité strictement inférieure à 1 est :',
      format: { kind: 'choix', choix: ['une ellipse', 'une hyperbole'], bonne: 0 },
      sonde: { hypothese: 'nature', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'e < 1 : ellipse.',
    },
    {
      id: 's-inverse',
      enonce: 'L’excentricité se calcule par :',
      format: { kind: 'choix', choix: ['MF / MH', 'MH / MF'], bonne: 0 },
      sonde: { hypothese: 'inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'MF = e × MH donne e = MF / MH.',
    },
  ],
};

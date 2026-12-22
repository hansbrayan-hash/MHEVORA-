import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Isométries de l'espace, sous-chapitre « Rotation autour d'un axe » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Rotation d'axe (Oz) orienté par →k et d'angle θ : x′ = x cos θ − y sin θ,
 * y′ = x sin θ + y cos θ, z′ = z ; points invariants = l'axe ; composée de deux réflexions de plans sécants
 * selon Δ faisant un angle θ : rotation d'axe Δ et d'angle 2θ ; rotation d'angle π = demi-tour.
 * Erreurs suivies : signe du sinus (rotation de −θ) ; angle θ au lieu de 2θ pour la composée de réflexions.
 * Vérifications : src/tutor/isoespace.test.ts (images recalculées ; composée de réflexions calculée matriciellement).
 */

const FR: Figure = {
  description: 'Vue de dessus (axe (Oz) pointant vers nous) : M a pour projeté (2 ; 3) et son image par la rotation d’axe (Oz) et d’angle π/2 a pour projeté (−3 ; 2). On tourne dans le sens direct (inverse des aiguilles d’une montre), et la cote ne change pas.',
  cadre: { x: [-4, 4], y: [-1.5, 4] },
  axes: true,
  orthonorme: true,
  grille: true,
  elements: [
    { k: 'segment', de: [0, 0], a: [2, 3], ton: 'gris' },
    { k: 'segment', de: [0, 0], a: [-3, 2], ton: 'gris' },
    { k: 'parametree', x: '3.606*cos(t)', y: '3.606*sin(t)', de: 0.983, a: 2.554, ton: 'second' },
    { k: 'point', en: [0, 0], nom: 'O' },
    { k: 'point', en: [2, 3], nom: 'M' },
    { k: 'point', en: [-3, 2], nom: 'M′', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_ISOESPACE_ROTATION: Seance = {
  id: 'seance-maths-isoespace-rotation',
  titre: 'Rotation autour d’un axe',
  subjectId: 'maths',
  objectif: 'Utiliser l’expression d’une rotation d’axe (Oz) et reconnaître une rotation comme composée de réflexions.',
  objectifs: [
    'Utiliser l’expression d’une rotation d’axe (Oz).',
    'Calculer les images par un quart de tour.',
    'Reconnaître une rotation comme composée de deux réflexions.',
  ],
  chapterId: 'isometries-espace',
  notions: ['isometries-espace'],
  competencyId: 'maths.isoespace.identifier',
  sousChapitre: 'maths/isometries-espace/rotation-autour-axe',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-invariants': ['v-invariants'],
    'q-composee': ['v-composee'],
    'q-demi-tour': ['v-demi-tour'],
    'q-pb-x': ['v-pb-x'],
    'q-pb-y': ['v-pb-y'],
    'q-pb-reflexions': ['v-pb-reflexions'],
    'q-pb-angle': ['v-pb-angle'],
  },
  limite: 'Les angles non remarquables demandent une calculatrice : on s’en tient ici aux quarts de tour.',

  deroule: [
    { kind: 'explication', id: 'e-rotation' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-invariants' },
    { kind: 'question', id: 'q-composee' },
    { kind: 'question', id: 'q-demi-tour' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-pb-x' },
    { kind: 'question', id: 'q-pb-y' },
    { kind: 'question', id: 'q-pb-reflexions' },
    { kind: 'question', id: 'q-pb-angle' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-r', titre: 'Un quart de tour', texte: 'r est la rotation d’axe (Oz), orienté par $\\vec{k}$, et d’angle π/2. M(2 ; 3 ; 1) a pour image M′ = r(M).' },
    { id: 'c-s', titre: 'Un quart de tour dans l’autre sens', texte: 'r est la rotation d’axe (Oz), orienté par $\\vec{k}$, et d’angle −π/2. M(1 ; −4 ; 2) a pour image M′ = r(M).' },
  ],

  explications: [
    {
      id: 'e-rotation',
      titre: 'Tourner autour d’un axe',
      approches: [
        {
          titre: 'Définition, expression, réflexions',
          texte: 'La rotation d’axe (Oz), orienté par $\\vec{k}$, et d’angle θ fait tourner chaque point d’un angle θ dans le plan horizontal qui le contient ; sa cote ne change pas :\nx′ = x cos θ − y sin θ\ny′ = x sin θ + y cos θ\nz′ = z.\nLes points invariants sont ceux de l’axe (θ non multiple de 2π).\n\nSi P et P′ se coupent selon Δ en faisant un angle θ, la réflexion de plan P suivie de celle de plan P′ est la rotation d’axe Δ et d’angle 2θ. Avec θ = π/2 : angle π, c’est un demi-tour.',
          figure: FR,
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est un manège : chaque point tourne autour du poteau central, à hauteur constante. En x et y, c’est la rotation du plan que tu connais.',
        },
      ],
      exemple: { enonce: 'θ = π/2, M(1 ; 0 ; 4).', etapes: ['cos(π/2) = 0 et sin(π/2) = 1.', 'x′ = 1 × 0 − 0 × 1 = 0 ; y′ = 1 × 1 + 0 × 0 = 1.', 'z′ = 4 : M′(0 ; 1 ; 4).'] },
    },
    {
      id: 'e-calcul',
      titre: 'Les quarts de tour',
      approches: [
        {
          titre: 'Angle π/2 et angle −π/2',
          texte: 'π/2 : cos = 0, sin = 1, donc x′ = −y, y′ = x, z′ = z.\n\n−π/2 : cos = 0, sin = −1, donc x′ = y, y′ = −x, z′ = z.\n\nContrôle : (1 ; 0 ; 0) doit aller sur (0 ; 1 ; 0) pour +π/2, sur (0 ; −1 ; 0) pour −π/2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un quart de tour échange x et y, avec un signe moins. Pour savoir où le mettre, on regarde où va (1 ; 0 ; 0).',
        },
      ],
      exemple: { enonce: 'θ = π/2, M(2 ; 3 ; 1).', etapes: ['x′ = −y = −3.', 'y′ = x = 2.', 'z′ = 1 : M′(−3 ; 2 ; 1).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Formule',
          texte: 'x′ = x cos θ − y sin θ, y′ = x sin θ + y cos θ, z′ = z. Le signe « − » est dans la première ligne.',
        },
        {
          titre: 'Réflexions',
          texte: 'Plans sécants selon Δ, angle θ : rotation d’axe Δ et d’angle 2θ. Angle π : demi-tour.',
        },
      ],
      exemple: { enonce: 'Plans à 60°.', etapes: ['Rotation d’angle 120°.'] },
    },
    {
      id: 'x-signe',
      titre: 'Où est le signe moins ?',
      approches: [
        {
          titre: 'Le contrôle avec $\\vec{i}$',
          texte: 'Pour θ = π/2, la rotation directe envoie (1 ; 0 ; 0) sur (0 ; 1 ; 0) : y′ = x sin θ doit être +1. Et (0 ; 1 ; 0) va sur (−1 ; 0 ; 0) : x′ = −y sin θ.\n\nMettre le « − » ailleurs fait tourner de −θ.',
        },
        {
          titre: 'Comme les complexes',
          texte: 'Dans le plan horizontal, c’est la multiplication par e^{iθ} : (x + iy)(cos θ + i sin θ) a pour partie réelle x cos θ − y sin θ.',
        },
      ],
      exemple: { enonce: 'θ = π/2, M(2 ; 3 ; 1).', etapes: ['M′(−3 ; 2 ; 1), et non (3 ; −2 ; 1).'] },
    },
    {
      id: 'x-angle',
      titre: 'L’angle double',
      approches: [
        {
          titre: 'Pourquoi 2θ',
          texte: 'Un point du plan P reste fixe par la première réflexion, puis la seconde le renvoie symétriquement par rapport à P′ : il tourne de 2θ autour de Δ.',
        },
        {
          titre: 'Exemple',
          texte: 'Plans perpendiculaires (θ = 90°) : rotation de 180°, un demi-tour, comme on l’a vu avec (x ; y ; z) ↦ (−x ; −y ; z).',
        },
      ],
      exemple: { enonce: 'Plans à 45°.', etapes: ['Rotation d’angle 90°.'] },
    },
  ],

  hypotheses: [
    { id: 'signe', erreurId: 'maths.isoespace.rotation-signe-sinus', libelle: 'tu as peut-être mal placé le signe du sinus et tourné dans l’autre sens', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
    { id: 'angle', erreurId: 'maths.isoespace.rotation-angle-simple', libelle: 'tu as peut-être pris l’angle des plans au lieu du double', sondes: ['s-angle'], explication: 'x-angle', transferts: ['t-angle'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-invariants', 'v-formule'] },
      enonce: 'Pour la rotation d’axe (Oz) et d’angle θ, x′ = :',
      format: { kind: 'choix', choix: ['x cos θ − y sin θ', 'x cos θ + y sin θ', 'x sin θ + y cos θ', 'x cos θ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le signe : la première ligne a un « − », x cos θ − y sin θ.' },
        { si: { choix: 2 }, texte: 'Ça, c’est y′.' },
        { si: { choix: 3 }, texte: 'Il manque le terme − y sin θ.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'x′ = x cos θ − y sin θ.',
    },
    {
      id: 'q-invariants',
      accompagnement: { nouveauxCas: ['v-formule', 'v-invariants'] },
      enonce: 'Les points invariants de la rotation d’axe Δ et d’angle π/3 forment :',
      format: { kind: 'choix', choix: ['la droite Δ', 'un seul point', 'un plan', 'l’ensemble vide'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariants', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tout l’axe reste fixe, pas un seul point.' },
        { si: { choix: 2 }, texte: 'Un plan de points fixes, c’est une réflexion.' },
        { si: { choix: 3 }, texte: 'Les points de l’axe ne bougent pas.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Seuls les points de l’axe ne bougent pas.',
    },
    {
      id: 'q-composee',
      accompagnement: { nouveauxCas: ['v-demi-tour', 'v-composee'] },
      enonce: 'P et P′ se coupent selon Δ en faisant un angle θ. La réflexion de plan P suivie de celle de plan P′ est :',
      format: { kind: 'choix', choix: ['la rotation d’axe Δ et d’angle 2θ', 'la rotation d’axe Δ et d’angle θ', 'une translation', 'le demi-tour d’axe Δ dans tous les cas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'composee', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’angle est DOUBLÉ : 2θ.' },
        { si: { choix: 2 }, texte: 'Une translation vient de plans parallèles ; ici ils se coupent.' },
        { si: { choix: 3 }, texte: 'Demi-tour seulement si θ = π/2.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Rotation d’axe Δ, d’angle 2θ.',
    },
    {
      id: 'q-demi-tour',
      accompagnement: { nouveauxCas: ['v-composee', 'v-demi-tour'] },
      enonce: 'La rotation d’axe Δ et d’angle π est :',
      format: { kind: 'choix', choix: ['le demi-tour d’axe Δ', 'une symétrie centrale', 'l’identité', 'une réflexion'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'demi-tour', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La symétrie centrale fixe un point ; la rotation fixe tout l’axe.' },
        { si: { choix: 2 }, texte: 'L’identité, c’est l’angle 0 (ou 2π).' },
        { si: { choix: 3 }, texte: 'Une rotation n’est jamais une réflexion.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Angle π : demi-tour.',
    },
    {
      id: 'q-pb-x',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-pb-reflexions', 'v-pb-x'] },
      enonce: 'Quelle est l’abscisse de M′ ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 'r' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : x′ = −y.',
      retourFaux: 'x′ = 2 × 0 − 3 × 1 = −3.',
    },
    {
      id: 'q-pb-y',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-y'] },
      enonce: 'Quelle est l’ordonnée de M′ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-y', contexte: 'r' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : y′ = x.',
      retourFaux: 'y′ = 2 × 1 + 3 × 0 = 2.',
    },
    {
      id: 'q-pb-reflexions',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-reflexions'] },
      enonce: 'Deux plans contenant (Oz) font un angle de 45°. La composée des réflexions est une rotation d’axe (Oz). Quelle est la mesure de son angle, en degrés ?',
      format: { kind: 'nombre', attendu: '90' },
      evaluation: { niveau: 'application', situation: { capacite: 'reflexions', contexte: '45' } },
      diagnostics: [{ si: { valeur: '45' }, hypotheses: ['angle'] }],
      retourJuste: 'Oui : 2 × 45.',
      retourFaux: 'L’angle double : 90°.',
    },
    {
      id: 'q-pb-angle',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-angle'] },
      enonce: 'Une rotation d’axe (Oz), orienté par $\\vec{k}$, envoie A(1 ; 0 ; 0) sur B(0 ; 1 ; 0). Quelle est la mesure de son angle, en degrés, entre 0 et 360 ?',
      format: { kind: 'nombre', attendu: '90' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle', contexte: 'ab' } },
      diagnostics: [{ si: { valeur: '270' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : un quart de tour direct.',
      retourFaux: 'De $\\vec{i}$ vers $\\vec{j}$ : sens direct, 90°.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-invariants', 't-signe'] },
      enonce: 'Pour la rotation d’axe (Oz) et d’angle θ, y′ = :',
      format: { kind: 'choix', choix: ['x sin θ + y cos θ', '−x sin θ + y cos θ', 'x cos θ − y sin θ', 'y cos θ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'y' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y′ = x sin θ + y cos θ.',
    },
    {
      id: 'v-invariants',
      accompagnement: { nouveauxCas: ['v-formule', 't-angle'] },
      enonce: 'La rotation d’axe Δ et d’angle 2π est :',
      format: { kind: 'choix', choix: ['l’identité', 'le demi-tour d’axe Δ', 'une réflexion', 'une translation non nulle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariants', contexte: 'tour-complet' } },
      retourJuste: 'Oui : un tour complet.',
      retourFaux: 'Un tour complet ramène chaque point à sa place.',
    },
    {
      id: 'v-composee',
      accompagnement: { nouveauxCas: ['v-demi-tour', 't-signe'] },
      enonce: 'Deux plans perpendiculaires se coupent selon Δ. La composée des deux réflexions est la rotation d’axe Δ et d’angle :',
      format: { kind: 'choix', choix: ['π (un demi-tour)', 'π/2', '2π', 'π/4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'composee', contexte: 'perpendiculaires' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }],
      retourJuste: 'Oui : 2 × π/2.',
      retourFaux: 'Angle double : 2 × π/2 = π.',
    },
    {
      id: 'v-demi-tour',
      accompagnement: { nouveauxCas: ['v-composee', 't-angle'] },
      enonce: 'La rotation d’axe (Oz) et d’angle π associe à M(x ; y ; z) le point :',
      format: { kind: 'choix', choix: ['(−x ; −y ; z)', '(−x ; −y ; −z)', '(x ; y ; −z)', '(−y ; x ; z)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'demi-tour', contexte: 'expression' } },
      retourJuste: 'Oui : cos π = −1, sin π = 0.',
      retourFaux: 'x′ = −x, y′ = −y, z′ = z.',
    },
    {
      id: 'v-pb-x',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-reflexions', 't-signe'] },
      enonce: 'Quelle est l’abscisse de M′ ?',
      format: { kind: 'nombre', attendu: '-4' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 's' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : x′ = y.',
      retourFaux: 'cos(−π/2) = 0, sin(−π/2) = −1 : x′ = y = −4.',
    },
    {
      id: 'v-pb-y',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-angle'] },
      enonce: 'Quelle est l’ordonnée de M′ ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-y', contexte: 's' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : y′ = −x.',
      retourFaux: 'y′ = −x = −1.',
    },
    {
      id: 'v-pb-reflexions',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-signe'] },
      enonce: 'Deux plans contenant (Oz) font un angle de 60°. La composée des réflexions est une rotation d’axe (Oz). Quelle est la mesure de son angle, en degrés ?',
      format: { kind: 'nombre', attendu: '120' },
      evaluation: { niveau: 'application', situation: { capacite: 'reflexions', contexte: '60' } },
      diagnostics: [{ si: { valeur: '60' }, hypotheses: ['angle'] }],
      retourJuste: 'Oui.',
      retourFaux: '2 × 60 = 120°.',
    },
    {
      id: 'v-pb-angle',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-angle'] },
      enonce: 'Une rotation d’axe (Oz), orienté par $\\vec{k}$, envoie A(1 ; 0 ; 0) sur B(0 ; −1 ; 0). Quelle est la mesure de son angle, en degrés, entre 0 et 360 ?',
      format: { kind: 'nombre', attendu: '270' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle', contexte: 'ab-moins' } },
      diagnostics: [{ si: { valeur: '90' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : −90°, soit 270°.',
      retourFaux: 'De $\\vec{i}$ vers −$\\vec{j}$ : sens indirect, −90°, soit 270°.',
    },

    // ─── Transferts ───
    {
      id: 't-signe',
      enonce: 'Image de (1 ; 0 ; 0) par la rotation d’axe (Oz) et d’angle π/2 :',
      format: { kind: 'choix', choix: ['(0 ; 1 ; 0)', '(0 ; −1 ; 0)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'image-y', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y′ = x sin(π/2) = 1.',
    },
    {
      id: 't-angle',
      enonce: 'Deux plans sécants font un angle de 30°. La composée des réflexions est une rotation d’angle :',
      format: { kind: 'choix', choix: ['60°', '30°'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reflexions', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le double : 60°.',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'x′ = x cos θ … y sin θ :',
      format: { kind: 'choix', choix: ['−', '+'], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le signe moins : x cos θ − y sin θ.',
    },
    {
      id: 's-angle',
      enonce: 'Deux réflexions de plans faisant un angle θ : rotation d’angle :',
      format: { kind: 'choix', choix: ['2θ', 'θ'], bonne: 0 },
      sonde: { hypothese: 'angle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '2θ.',
    },
  ],
};

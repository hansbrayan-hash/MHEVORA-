import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Isométries de l'espace, sous-chapitre « Demi-tour » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Demi-tour d'axe Δ = rotation d'axe Δ et d'angle π = symétrie orthogonale
 * par rapport à la droite Δ ; points invariants = Δ ; expression pour un axe parallèle à un axe du repère ;
 * composée de deux réflexions de plans perpendiculaires.
 * Erreurs suivies : confusion avec la symétrie centrale (toutes les coordonnées changent) ; coordonnées
 * inversées (on change la coordonnée de l'axe et on garde les autres).
 * Vérifications : src/tutor/isoespace.test.ts (images recalculées ; milieu sur l'axe ; composées de réflexions).
 */

const FD: Figure = {
  description: 'Vue de dessus, le long de l’axe Δ parallèle à (Oz) passant par Ω(1 ; 2 ; 0) : l’axe apparaît comme le point Ω. M (projeté en (3 ; −1)) a pour image M′ (projeté en (−1 ; 5)) : Ω est le milieu, et la cote de M ne change pas.',
  cadre: { x: [-2, 4], y: [-2, 6] },
  axes: true,
  orthonorme: true,
  grille: true,
  elements: [
    { k: 'segment', de: [3, -1], a: [-1, 5], pointille: true },
    { k: 'point', en: [1, 2], nom: 'Ω', ton: 'second' },
    { k: 'point', en: [3, -1], nom: 'M' },
    { k: 'point', en: [-1, 5], nom: 'M′', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_ISOESPACE_DEMI_TOUR: Seance = {
  id: 'seance-maths-isoespace-demi-tour',
  titre: 'Le demi-tour',
  subjectId: 'maths',
  objectif: 'Reconnaître un demi-tour, écrire son expression et calculer des images.',
  objectifs: [
    'Reconnaître un demi-tour et ses points invariants.',
    'Écrire son expression quand l’axe est un axe du repère, ou parallèle à un axe.',
    'Le distinguer d’une symétrie centrale.',
  ],
  chapterId: 'isometries-espace',
  notions: ['isometries-espace'],
  competencyId: 'maths.isoespace.identifier',
  sousChapitre: 'maths/isometries-espace/demi-tour',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-invariants': ['v-invariants'],
    'q-expression': ['v-expression'],
    'q-perpendiculaires': ['v-perpendiculaires'],
    'q-pb-axe': ['v-pb-axe'],
    'q-pb-u': ['v-pb-u'],
    'q-pb-w': ['v-pb-w'],
    'q-pb-composee': ['v-pb-composee'],
  },
  limite: 'Le demi-tour se visualise sur une maquette : ici on raisonne sur les coordonnées.',

  deroule: [
    { kind: 'explication', id: 'e-demi-tour' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-invariants' },
    { kind: 'question', id: 'q-expression' },
    { kind: 'question', id: 'q-perpendiculaires' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-pb-axe' },
    { kind: 'question', id: 'q-pb-u' },
    { kind: 'question', id: 'q-pb-w' },
    { kind: 'question', id: 'q-pb-composee' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-d', titre: 'Un demi-tour d’axe vertical', texte: 'Δ est la droite parallèle à (Oz) passant par Ω(1 ; 2 ; 0). On note M′ l’image de M(3 ; −1 ; 5) par le demi-tour d’axe Δ.' },
    { id: 'c-e', titre: 'Un demi-tour d’axe horizontal', texte: 'Δ est la droite parallèle à (Ox) passant par Ω(0 ; 1 ; −1). On note M′ l’image de M(4 ; 3 ; 2) par le demi-tour d’axe Δ.' },
  ],

  explications: [
    {
      id: 'e-demi-tour',
      titre: 'Un demi-tour, c’est un retournement autour d’une droite',
      approches: [
        {
          titre: 'Définition et expressions',
          texte: 'Le demi-tour d’axe Δ est la rotation d’axe Δ et d’angle π. C’est aussi la symétrie orthogonale par rapport à la droite Δ : le milieu de [MM′] est sur Δ et (MM′) est perpendiculaire à Δ. Les points invariants sont ceux de Δ.\n\nAxe (Oz) : (x ; y ; z) ↦ (−x ; −y ; z). Axe (Ox) : (x ; y ; z) ↦ (x ; −y ; −z).\nLa coordonnée de l’axe est CONSERVÉE ; les deux autres changent de signe.\n\nDeux réflexions de plans perpendiculaires donnent le demi-tour autour de leur droite commune.',
          figure: FD,
        },
        {
          titre: 'Plus simplement',
          texte: 'Imagine une broche à rôtir : on tourne de 180° autour d’elle. Ce qui est le long de la broche ne bouge pas ; le reste passe de l’autre côté.',
        },
      ],
      exemple: { enonce: 'Demi-tour d’axe (Oy), M(1 ; 2 ; 3).', etapes: ['L’axe est (Oy) : on garde y = 2.', 'x et z changent de signe : −1 et −3.', 'M′(−1 ; 2 ; −3).'] },
    },
    {
      id: 'e-calcul',
      titre: 'Axe parallèle à un axe du repère',
      approches: [
        {
          titre: 'La méthode, et le piège',
          texte: 'Pour l’axe parallèle à (Oz) passant par Ω(a ; b ; 0) :\nx′ = 2a − x, y′ = 2b − y, z′ = z.\nDans le plan perpendiculaire à l’axe, c’est une symétrie centrale de centre (a ; b) ; le long de l’axe, rien ne bouge.\n\nNe pas confondre : la symétrie centrale de centre Ω change les TROIS coordonnées, (2a − x ; 2b − y ; 2c − z). Elle n’a qu’un point invariant ; le demi-tour en a une droite.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Même idée que l’axe (Oz), mais le centre de la symétrie, vu d’en haut, est (a ; b) au lieu de O.',
        },
      ],
      exemple: { enonce: 'Axe parallèle à (Oz) par Ω(1 ; 2 ; 0), M(3 ; −1 ; 5).', etapes: ['x′ = 2 × 1 − 3 = −1.', 'y′ = 2 × 2 − (−1) = 5 ; z′ = 5, la cote ne change pas.', 'M′(−1 ; 5 ; 5).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Demi-tour',
          texte: 'Rotation d’angle π. Invariants : l’axe. Coordonnée de l’axe conservée, les deux autres « symétrisées ».',
        },
        {
          titre: 'Composée',
          texte: 'Deux réflexions de plans perpendiculaires : demi-tour autour de leur intersection.',
        },
      ],
      exemple: { enonce: 'Plans x = 1 et y = 2.', etapes: ['Intersection : la droite parallèle à (Oz) par (1 ; 2 ; 0).', 'Composée : demi-tour autour de cette droite.'] },
    },
    {
      id: 'x-centrale',
      titre: 'Demi-tour ou symétrie centrale ?',
      approches: [
        {
          titre: 'Les invariants',
          texte: 'Symétrie centrale : un seul point invariant, et toutes les coordonnées changent.\nDemi-tour : toute une droite invariante, et la coordonnée de l’axe ne change pas.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Prendre un point de l’axe autre que Ω : par un demi-tour il reste en place ; par la symétrie centrale de centre Ω, il bouge.',
        },
      ],
      exemple: { enonce: 'Axe (Oy), A(0 ; 5 ; 0).', etapes: ['Demi-tour : A′ = A.', 'Symétrie de centre O : A′(0 ; −5 ; 0).'] },
    },
    {
      id: 'x-axe',
      titre: 'Quelle coordonnée garder ?',
      approches: [
        {
          titre: 'La règle',
          texte: 'Le demi-tour d’axe (Oz) tourne autour de l’axe vertical : la hauteur z ne change pas ; x et y changent de signe.\n\nGarder x et y et changer z, c’est la réflexion de plan (xOy), une autre transformation.',
        },
        {
          titre: 'Retenir',
          texte: 'Demi-tour d’axe (Oz) : (−x ; −y ; z). Réflexion de plan (xOy) : (x ; y ; −z).',
        },
      ],
      exemple: { enonce: 'Demi-tour d’axe (Oz), (1 ; 2 ; 3).', etapes: ['(−1 ; −2 ; 3).'] },
    },
  ],

  hypotheses: [
    { id: 'centrale', erreurId: 'maths.isoespace.demi-tour-centrale', libelle: 'tu as peut-être confondu le demi-tour avec une symétrie centrale', sondes: ['s-centrale'], explication: 'x-centrale', transferts: ['t-centrale'] },
    { id: 'axe', erreurId: 'maths.isoespace.demi-tour-coordonnees', libelle: 'tu as peut-être changé la coordonnée de l’axe au lieu des deux autres', sondes: ['s-axe'], explication: 'x-axe', transferts: ['t-axe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-invariants', 'v-definition'] },
      enonce: 'Le demi-tour d’axe Δ est :',
      format: { kind: 'choix', choix: ['la rotation d’axe Δ et d’angle π', 'la symétrie centrale de centre un point de Δ', 'la réflexion de plan contenant Δ', 'une translation de direction Δ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'rotation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La symétrie centrale n’a qu’un point fixe ; le demi-tour fixe toute la droite Δ.' },
        { si: { choix: 2 }, texte: 'Une réflexion fixe un plan entier.' },
        { si: { choix: 3 }, texte: 'Une translation ne fixe aucun point.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Demi-tour = rotation d’angle π autour de Δ.',
    },
    {
      id: 'q-invariants',
      accompagnement: { nouveauxCas: ['v-definition', 'v-invariants'] },
      enonce: 'Les points invariants du demi-tour d’axe Δ forment :',
      format: { kind: 'choix', choix: ['la droite Δ', 'un seul point', 'un plan', 'l’ensemble vide'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariants', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Toute la broche Δ reste en place, pas un seul point.' },
        { si: { choix: 2 }, texte: 'Un plan de points fixes, c’est une réflexion.' },
        { si: { choix: 3 }, texte: 'Les points de l’axe ne bougent pas.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les points de l’axe ne bougent pas.',
    },
    {
      id: 'q-expression',
      accompagnement: { nouveauxCas: ['v-perpendiculaires', 'v-expression'] },
      enonce: 'Le demi-tour d’axe (Oz) associe à M(x ; y ; z) le point :',
      format: { kind: 'choix', choix: ['(−x ; −y ; z)', '(−x ; −y ; −z)', '(x ; y ; −z)', '(x ; −y ; z)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'expression', contexte: 'oz' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }, { si: { choix: 2 }, hypotheses: ['axe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Changer les trois signes, c’est la symétrie de centre O. L’axe (Oz) garde z.' },
        { si: { choix: 2 }, texte: 'Seul z change : c’est la réflexion de plan (xOy).' },
        { si: { choix: 3 }, texte: 'Seul y change : c’est une réflexion, pas un demi-tour.' },
      ],
      retourJuste: 'Oui : z conservé.',
      retourFaux: 'La coordonnée de l’axe (z) est conservée, x et y changent de signe.',
    },
    {
      id: 'q-perpendiculaires',
      accompagnement: { nouveauxCas: ['v-expression', 'v-perpendiculaires'] },
      enonce: 'La composée de deux réflexions de plans perpendiculaires, sécants selon Δ, est :',
      format: { kind: 'choix', choix: ['le demi-tour d’axe Δ', 'une symétrie centrale', 'une translation', 'l’identité'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'perpendiculaires', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux réflexions sécantes donnent une rotation autour de leur droite commune, pas une symétrie centrale.' },
        { si: { choix: 2 }, texte: 'Une translation vient de plans PARALLÈLES.' },
        { si: { choix: 3 }, texte: 'L’identité vient de deux fois le même plan.' },
      ],
      retourJuste: 'Oui : rotation d’angle 2 × π/2 = π.',
      retourFaux: 'Plans sécants avec un angle π/2 : rotation d’angle π autour de Δ, donc demi-tour.',
    },
    {
      id: 'q-pb-axe',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-composee', 'v-pb-axe'] },
      enonce: 'Quelle est la cote de M′ ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'coord-axe', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '-5' }, hypotheses: ['centrale', 'axe'] }],
      retourJuste: 'Oui : la coordonnée de l’axe ne change pas.',
      retourFaux: 'L’axe est parallèle à (Oz) : z′ = z = 5.',
    },
    {
      id: 'q-pb-u',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-axe', 'v-pb-u'] },
      enonce: 'Quelle est l’abscisse de M′ ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'coord-u', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['axe'] }],
      retourJuste: 'Oui : 2 × 1 − 3.',
      retourFaux: 'x′ = 2a − x = 2 − 3 = −1.',
    },
    {
      id: 'q-pb-w',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-axe', 'v-pb-w'] },
      enonce: 'Quelle est l’ordonnée de M′ ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'coord-w', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['axe'] }],
      retourJuste: 'Oui : 2 × 2 − (−1).',
      retourFaux: 'y′ = 2b − y = 4 + 1 = 5.',
    },
    {
      id: 'q-pb-composee',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-axe', 'v-pb-composee'] },
      enonce: 'La composée des réflexions de plans x = 1 et y = 2 est :',
      format: { kind: 'choix', choix: ['le demi-tour d’axe Δ', 'la symétrie centrale de centre Ω', 'la translation de vecteur (2 ; 4 ; 0)', 'la réflexion de plan z = 0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'composee', contexte: 'd' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les plans x = 1 et y = 2 se coupent selon une droite : c’est un demi-tour autour d’elle, pas une symétrie centrale.' },
        { si: { choix: 2 }, texte: 'Ces plans ne sont pas parallèles : pas de translation.' },
        { si: { choix: 3 }, texte: 'Deux réflexions donnent une rotation, pas une réflexion.' },
      ],
      retourJuste: 'Oui : les plans sont perpendiculaires et se coupent selon Δ.',
      retourFaux: 'x ↦ 2 − x et y ↦ 4 − y, z inchangé : c’est le demi-tour d’axe Δ.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-invariants', 't-centrale'] },
      enonce: 'Un demi-tour est une rotation d’angle :',
      format: { kind: 'choix', choix: ['π', 'π/2', '2π', 'π/4'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'angle' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un demi-tour : angle π.',
    },
    {
      id: 'v-invariants',
      accompagnement: { nouveauxCas: ['v-definition', 't-axe'] },
      enonce: 'Par le demi-tour d’axe (Ox), l’image de A(2 ; 0 ; 0) est :',
      format: { kind: 'choix', choix: ['A lui-même', '(−2 ; 0 ; 0)', '(0 ; 2 ; 0)', '(2 ; 0 ; 2)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariants', contexte: 'ox' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }],
      retourJuste: 'Oui : A est sur l’axe.',
      retourFaux: 'A est sur (Ox) : il est invariant.',
    },
    {
      id: 'v-expression',
      accompagnement: { nouveauxCas: ['v-perpendiculaires', 't-centrale'] },
      enonce: 'Le demi-tour d’axe (Ox) associe à M(x ; y ; z) le point :',
      format: { kind: 'choix', choix: ['(x ; −y ; −z)', '(−x ; −y ; −z)', '(−x ; y ; z)', '(x ; y ; −z)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'expression', contexte: 'ox' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }, { si: { choix: 2 }, hypotheses: ['axe'] }],
      retourJuste: 'Oui : x conservé.',
      retourFaux: 'x est conservé ; y et z changent de signe.',
    },
    {
      id: 'v-perpendiculaires',
      accompagnement: { nouveauxCas: ['v-expression', 't-axe'] },
      enonce: 'La composée des réflexions de plans (xOy) et (xOz) est :',
      format: { kind: 'choix', choix: ['le demi-tour d’axe (Ox)', 'la symétrie centrale de centre O', 'le demi-tour d’axe (Oz)', 'l’identité'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'perpendiculaires', contexte: 'xoy-xoz' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }, { si: { choix: 2 }, hypotheses: ['axe'] }],
      retourJuste: 'Oui : (x ; y ; z) ↦ (x ; y ; −z) ↦ (x ; −y ; −z).',
      retourFaux: 'Les deux plans se coupent selon (Ox) : (x ; −y ; −z).',
    },
    {
      id: 'v-pb-axe',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-composee', 't-centrale'] },
      enonce: 'Quelle est l’abscisse de M′ ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'coord-axe', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['centrale', 'axe'] }],
      retourJuste: 'Oui : l’axe est parallèle à (Ox).',
      retourFaux: 'x′ = x = 4.',
    },
    {
      id: 'v-pb-u',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-axe', 't-axe'] },
      enonce: 'Quelle est l’ordonnée de M′ ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'coord-u', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['axe'] }],
      retourJuste: 'Oui : 2 × 1 − 3.',
      retourFaux: 'y′ = 2 − 3 = −1.',
    },
    {
      id: 'v-pb-w',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-axe', 't-centrale'] },
      enonce: 'Quelle est la cote de M′ ?',
      format: { kind: 'nombre', attendu: '-4' },
      evaluation: { niveau: 'application', situation: { capacite: 'coord-w', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['axe'] }],
      retourJuste: 'Oui : 2 × (−1) − 2.',
      retourFaux: 'z′ = −2 − 2 = −4.',
    },
    {
      id: 'v-pb-composee',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-axe', 't-axe'] },
      enonce: 'La composée des réflexions de plans y = 1 et z = −1 est :',
      format: { kind: 'choix', choix: ['le demi-tour d’axe Δ', 'la symétrie centrale de centre Ω', 'la translation de vecteur (0 ; 2 ; −2)', 'la réflexion de plan x = 0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'composee', contexte: 'e' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y ↦ 2 − y, z ↦ −2 − z, x inchangé : demi-tour d’axe Δ.',
    },

    // ─── Transferts ───
    {
      id: 't-centrale',
      enonce: 'Image de (1 ; 2 ; 3) par le demi-tour d’axe (Oy) :',
      format: { kind: 'choix', choix: ['(−1 ; 2 ; −3)', '(−1 ; −2 ; −3)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'expression', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centrale'] }],
      retourJuste: 'Oui : y conservé.',
      retourFaux: '(−1 ; −2 ; −3) est l’image par la symétrie de centre O.',
    },
    {
      id: 't-axe',
      enonce: 'Image de (1 ; 2 ; 3) par le demi-tour d’axe (Oz) :',
      format: { kind: 'choix', choix: ['(−1 ; −2 ; 3)', '(1 ; 2 ; −3)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'coord-axe', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axe'] }],
      retourJuste: 'Oui.',
      retourFaux: '(1 ; 2 ; −3) est l’image par la réflexion de plan (xOy).',
    },

    // ─── Sondes ───
    {
      id: 's-centrale',
      enonce: 'Les points invariants d’un demi-tour forment :',
      format: { kind: 'choix', choix: ['une droite', 'un seul point'], bonne: 0 },
      sonde: { hypothese: 'centrale', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : l’axe.',
      retourFaux: 'Une droite : l’axe.',
    },
    {
      id: 's-axe',
      enonce: 'Pour le demi-tour d’axe (Oz), la ou les coordonnées conservées sont :',
      format: { kind: 'choix', choix: ['z', 'x et y'], bonne: 0 },
      sonde: { hypothese: 'axe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Seule z est conservée.',
    },
  ],
};

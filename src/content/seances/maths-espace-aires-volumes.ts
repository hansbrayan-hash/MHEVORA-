import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Géométrie de l'espace, sous-chapitre « Aires et volumes » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Aire du parallélogramme ‖→AB ∧ →AC‖, du triangle ½‖→AB ∧ →AC‖ ;
 * volume du parallélépipède |[→AB, →AC, →AD]|, du tétraèdre (1/6)|[→AB, →AC, →AD]| ; hauteur par 3V / aire.
 * Erreurs suivies : oubli du ½ pour le triangle ; facteur 1/3 (ou aucun) au lieu de 1/6 pour le tétraèdre.
 * Vérifications : src/tutor/espace.test.ts (aires, volumes et hauteur recalculés ; hauteur = distance au plan).
 */

const FT: Figure = {
  description: 'Tétraèdre ABCD dessiné en perspective : la base ABC est un triangle, D est le sommet. Son volume vaut un tiers de l’aire de la base fois la hauteur, soit un sixième du volume du parallélépipède construit sur vecteur AB, vecteur AC, vecteur AD.',
  cadre: { x: [-0.4, 2.9], y: [-0.4, 2.6] },
  orthonorme: true,
  elements: [
    { k: 'segment', de: [0, 0], a: [2.4, 0] },
    { k: 'segment', de: [2.4, 0], a: [1.6, 0.9] },
    { k: 'segment', de: [0, 0], a: [1.6, 0.9], pointille: true },
    { k: 'segment', de: [0, 0], a: [1.1, 2.2] },
    { k: 'segment', de: [2.4, 0], a: [1.1, 2.2] },
    { k: 'segment', de: [1.6, 0.9], a: [1.1, 2.2] },
    { k: 'point', en: [0, 0], nom: 'A' },
    { k: 'point', en: [2.4, 0], nom: 'B' },
    { k: 'point', en: [1.6, 0.9], nom: 'C' },
    { k: 'point', en: [1.1, 2.2], nom: 'D', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_ESPACE_AIRES_VOLUMES: Seance = {
  id: 'seance-maths-espace-aires-volumes',
  titre: 'Aires et volumes avec les produits vectoriel et mixte',
  subjectId: 'maths',
  objectif: 'Calculer l’aire d’un triangle, le volume d’un tétraèdre et une hauteur.',
  objectifs: [
    'Calculer l’aire d’un triangle ou d’un parallélogramme avec le produit vectoriel.',
    'Calculer le volume d’un tétraèdre avec le produit mixte.',
    'En déduire une hauteur.',
  ],
  chapterId: 'geometrie-espace',
  notions: ['produit-vectoriel'],
  competencyId: 'maths.espace.plan',
  sousChapitre: 'maths/geometrie-espace/aires-volumes',
  review: 'pending',
  variantes: {
    'q-triangle': ['v-triangle'],
    'q-tetra': ['v-tetra'],
    'q-moitie': ['v-moitie'],
    'q-sixieme': ['v-sixieme'],
    'q-pb-aire': ['v-pb-aire'],
    'q-pb-parallelogramme': ['v-pb-parallelogramme'],
    'q-pb-volume': ['v-pb-volume'],
    'q-pb-hauteur': ['v-pb-hauteur'],
  },
  limite: 'Les produits vectoriel et mixte se calculent sur papier : ils sont donnés dans l’énoncé.',

  deroule: [
    { kind: 'explication', id: 'e-formules' },
    { kind: 'question', id: 'q-triangle' },
    { kind: 'question', id: 'q-tetra' },
    { kind: 'question', id: 'q-moitie' },
    { kind: 'question', id: 'q-sixieme' },
    { kind: 'explication', id: 'e-hauteur' },
    { kind: 'question', id: 'q-pb-aire' },
    { kind: 'question', id: 'q-pb-parallelogramme' },
    { kind: 'question', id: 'q-pb-volume' },
    { kind: 'question', id: 'q-pb-hauteur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-t', titre: 'Un tétraèdre', texte: 'A(1 ; 1 ; 0), B(−1 ; 0 ; 0), C(1 ; 0 ; 1) et D(1 ; 2 ; 2). On a calculé $\\vec{AB}$ ∧ $\\vec{AC}$ = (−1 ; 2 ; 2) et [$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$] = 6.' },
    { id: 'c-u', titre: 'Un autre tétraèdre', texte: 'A(0 ; 0 ; 1), B(1 ; 2 ; 1), C(−3 ; 0 ; 4) et D(2 ; 0 ; 2). On a calculé $\\vec{AB}$ ∧ $\\vec{AC}$ = (6 ; −3 ; 6) et [$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$] = 18.' },
  ],

  explications: [
    {
      id: 'e-formules',
      titre: 'Les quatre formules',
      approches: [
        {
          titre: 'Aires et volumes',
          texte: 'Parallélogramme construit sur $\\vec{AB}$ et $\\vec{AC}$ : ‖$\\vec{AB}$ ∧ $\\vec{AC}$‖.\nTriangle ABC : il est la moitié du parallélogramme, donc ½‖$\\vec{AB}$ ∧ $\\vec{AC}$‖.\n\nParallélépipède construit sur $\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$ : |[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|.\nTétraèdre ABCD : (1/6)|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|.\n\nLe 1/6 vient de V = (1/3) × aire de la base × hauteur (pyramide), avec une base triangulaire, moitié du parallélogramme : 1/3 × 1/2 = 1/6.',
          figure: FT,
        },
        {
          titre: 'Plus simplement',
          texte: 'Le produit vectoriel donne l’aire du parallélogramme, le produit mixte le volume du pavé. Le triangle en est la moitié ; le tétraèdre, une pyramide à base triangulaire, en est le sixième.',
        },
      ],
      exemple: { enonce: '‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ = 3, [$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$] = 6.', etapes: ['Le triangle est la moitié du parallélogramme : aire de ABC = 3/2.', 'Le tétraèdre est le sixième du pavé : volume = 6/6 = 1.', 'On garde la valeur absolue : un volume est positif.'] },
    },
    {
      id: 'e-hauteur',
      titre: 'Retrouver une hauteur',
      approches: [
        {
          titre: 'La relation, et un contrôle',
          texte: 'V = (1/3) × aire(ABC) × h, où h est la distance de D au plan (ABC).\nDonc h = 3V / aire(ABC).\n\nContrôle : on peut aussi calculer h comme la distance de D au plan (ABC), dont un vecteur normal est $\\vec{AB}$ ∧ $\\vec{AC}$. Les deux résultats doivent coïncider.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On connaît le volume et l’aire de la base : la hauteur est ce qui manque dans « volume = un tiers de base fois hauteur ».',
        },
      ],
      exemple: { enonce: 'V = 1, aire(ABC) = 3/2.', etapes: ['On part de V = (1/3) × aire × h.', 'On isole h : h = 3V / aire.', 'h = 3 × 1 / (3/2) = 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Facteurs',
          texte: 'Triangle : ½. Tétraèdre : 1/6. Parallélogramme et parallélépipède : pas de facteur.',
        },
        {
          titre: 'Hauteur',
          texte: 'h = 3V / aire de la base, à contrôler avec la distance au plan.',
        },
      ],
      exemple: { enonce: '‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ = 9, [$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$] = 18.', etapes: ['Aire 9/2, volume 3.', 'h = 9 / (9/2) = 2.'] },
    },
    {
      id: 'x-demi',
      titre: 'Le triangle est la moitié',
      approches: [
        {
          titre: 'Sur la figure',
          texte: 'La diagonale [BC] coupe le parallélogramme construit sur $\\vec{AB}$ et $\\vec{AC}$ en deux triangles égaux : l’aire du triangle ABC est la moitié de ‖$\\vec{AB}$ ∧ $\\vec{AC}$‖.',
        },
        {
          titre: 'Exemple',
          texte: 'O, I(1 ; 0 ; 0), J(0 ; 1 ; 0) : $\\vec{OI}$ ∧ $\\vec{OJ}$ = $\\vec{k}$, de norme 1 ; le triangle OIJ a pour aire 1/2, pas 1.',
        },
      ],
      exemple: { enonce: '‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ = 10.', etapes: ['Aire de ABC = 5.'] },
    },
    {
      id: 'x-sixieme',
      titre: 'Pourquoi 1/6 et pas 1/3',
      approches: [
        {
          titre: 'Deux facteurs',
          texte: 'Volume d’une pyramide : (1/3) × base × hauteur. La base du tétraèdre est un TRIANGLE, d’aire ½‖$\\vec{AB}$ ∧ $\\vec{AC}$‖. D’où (1/3) × (1/2) = 1/6.\n\nLe facteur 1/3 seul serait celui d’une pyramide à base parallélogramme.',
        },
        {
          titre: 'Six tétraèdres',
          texte: 'Un parallélépipède se découpe en six tétraèdres de même volume.',
        },
      ],
      exemple: { enonce: '[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$] = 12.', etapes: ['V = 12/6 = 2, et non 4.'] },
    },
  ],

  hypotheses: [
    { id: 'demi', erreurId: 'maths.espace.aire-triangle-sans-demi', libelle: 'tu as peut-être oublié le facteur ½ pour l’aire du triangle', sondes: ['s-demi'], explication: 'x-demi', transferts: ['t-demi'] },
    { id: 'sixieme', erreurId: 'maths.espace.volume-tetraedre-facteur', libelle: 'tu as peut-être utilisé 1/3 (ou aucun facteur) au lieu de 1/6 pour le tétraèdre', sondes: ['s-sixieme'], explication: 'x-sixieme', transferts: ['t-sixieme'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-triangle',
      accompagnement: { nouveauxCas: ['v-tetra', 'v-triangle'] },
      enonce: 'L’aire du triangle ABC est :',
      format: { kind: 'choix', choix: ['½‖$\\vec{AB}$ ∧ $\\vec{AC}$‖', '‖$\\vec{AB}$ ∧ $\\vec{AC}$‖', '½|$\\vec{AB}$·$\\vec{AC}$|', '½‖$\\vec{AB}$‖ + ½‖$\\vec{AC}$‖'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-aire', contexte: 'triangle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['demi'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est l’aire du parallélogramme : le triangle en est la moitié.' },
        { si: { choix: 2 }, texte: 'L’aire vient du produit VECTORIEL, pas du produit scalaire.' },
        { si: { choix: 3 }, texte: 'On ne fait pas une somme de longueurs : l’aire vient de ‖AB ∧ AC‖.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Aire(ABC) = ½‖$\\vec{AB}$ ∧ $\\vec{AC}$‖.',
    },
    {
      id: 'q-tetra',
      accompagnement: { nouveauxCas: ['v-triangle', 'v-tetra'] },
      enonce: 'Le volume du tétraèdre ABCD est :',
      format: { kind: 'choix', choix: ['(1/6)|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|', '(1/3)|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|', '|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|', '(1/2)|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-volume', contexte: 'tetraedre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sixieme'] }, { si: { choix: 2 }, hypotheses: ['sixieme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '1/3 oublie que la base est un triangle, moitié du parallélogramme.' },
        { si: { choix: 2 }, texte: 'C’est le volume du parallélépipède entier.' },
        { si: { choix: 3 }, texte: '1/2, ce serait un prisme, pas une pyramide.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'V = (1/6)|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|.',
    },
    {
      id: 'q-moitie',
      accompagnement: { nouveauxCas: ['v-sixieme', 'v-moitie'] },
      enonce: 'Pourquoi l’aire du triangle ABC vaut-elle ½‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ ?',
      format: { kind: 'choix', choix: ['Le triangle est la moitié du parallélogramme construit sur $\\vec{AB}$ et $\\vec{AC}$', 'Parce que sin θ ≤ 1', 'Parce que $\\vec{AB}$ et $\\vec{AC}$ sont orthogonaux', 'Parce que le triangle a trois côtés'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'moitie', contexte: 'justification' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'sin θ ≤ 1 est vrai mais n’explique pas le ½.' },
        { si: { choix: 2 }, texte: 'AB et AC ne sont pas forcément orthogonaux.' },
        { si: { choix: 3 }, texte: 'Le nombre de côtés n’explique rien : le triangle est la moitié du parallélogramme.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ est l’aire du parallélogramme ; la diagonale le coupe en deux triangles égaux.',
    },
    {
      id: 'q-sixieme',
      accompagnement: { nouveauxCas: ['v-moitie', 'v-sixieme'] },
      enonce: 'D’où vient le facteur 1/6 du volume du tétraèdre ?',
      format: { kind: 'choix', choix: ['1/3 (pyramide) × 1/2 (base triangulaire)', '1/3 seulement : c’est une pyramide', 'Le tétraèdre a six arêtes', '1/2 × 1/3 × 1/2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sixieme', contexte: 'justification' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sixieme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il manque le ½ de la base triangulaire.' },
        { si: { choix: 2 }, texte: 'Le nombre d’arêtes n’a rien à voir : c’est 1/3 × 1/2.' },
        { si: { choix: 3 }, texte: '1/2 × 1/3 × 1/2 = 1/12 : un ½ de trop.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'V = (1/3) × aire(ABC) × h, et aire(ABC) = ½‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ : 1/3 × 1/2 = 1/6.',
    },
    {
      id: 'q-pb-aire',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-pb-volume', 'v-pb-aire'] },
      enonce: 'Calcule l’aire du triangle ABC.',
      format: { kind: 'nombre', attendu: '3/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'aire', contexte: 't' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['demi'] }],
      retourJuste: 'Oui : ½ × 3.',
      retourFaux: '‖(−1 ; 2 ; 2)‖ = √9 = 3, donc aire = 3/2.',
    },
    {
      id: 'q-pb-parallelogramme',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-pb-aire', 'v-pb-parallelogramme'] },
      enonce: 'Calcule l’aire du parallélogramme construit sur $\\vec{AB}$ et $\\vec{AC}$.',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'parallelogramme', contexte: 't' } },
      retourJuste: 'Oui : ‖$\\vec{AB}$ ∧ $\\vec{AC}$‖.',
      retourFaux: '√(1 + 4 + 4) = 3.',
    },
    {
      id: 'q-pb-volume',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-pb-aire', 'v-pb-volume'] },
      enonce: 'Calcule le volume du tétraèdre ABCD.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'volume', contexte: 't' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['sixieme'] }, { si: { valeur: '6' }, hypotheses: ['sixieme'] }],
      retourJuste: 'Oui : 6/6.',
      retourFaux: 'V = (1/6) × 6 = 1.',
    },
    {
      id: 'q-pb-hauteur',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-pb-aire', 'v-pb-hauteur'] },
      enonce: 'Calcule la distance h de D au plan (ABC), à partir du volume et de l’aire.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'hauteur', contexte: 't' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['demi'] }, { si: { valeur: '4' }, hypotheses: ['sixieme'] }],
      retourJuste: 'Oui : 3 × 1 / (3/2).',
      retourFaux: 'h = 3V / aire = 3 × 1 / (3/2) = 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-triangle',
      accompagnement: { nouveauxCas: ['v-tetra', 't-demi'] },
      enonce: 'O est l’origine, I(1 ; 0 ; 0), J(0 ; 1 ; 0). L’aire du triangle OIJ est :',
      format: { kind: 'choix', choix: ['1/2', '1', '2', '√2'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-aire', contexte: 'oij' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['demi'] }],
      retourJuste: 'Oui : ½‖$\\vec{k}$‖.',
      retourFaux: '$\\vec{OI}$ ∧ $\\vec{OJ}$ = $\\vec{k}$, de norme 1 : aire = 1/2.',
    },
    {
      id: 'v-tetra',
      accompagnement: { nouveauxCas: ['v-triangle', 't-sixieme'] },
      enonce: 'Le volume du parallélépipède construit sur $\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$ est :',
      format: { kind: 'choix', choix: ['|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|', '(1/6)|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|', '(1/3)|[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|', '‖$\\vec{AB}$ ∧ $\\vec{AC}$‖'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-volume', contexte: 'parallelepipede' } },
      retourJuste: 'Oui : pas de facteur.',
      retourFaux: 'Parallélépipède : |[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]|, sans facteur.',
    },
    {
      id: 'v-moitie',
      accompagnement: { nouveauxCas: ['v-sixieme', 't-demi'] },
      enonce: 'Si $\\vec{AB}$ ∧ $\\vec{AC}$ = $\\vec{0}$, l’aire du triangle ABC vaut :',
      format: { kind: 'choix', choix: ['0, car A, B, C sont alignés', '1/2', 'elle n’est pas définie', '‖$\\vec{AB}$‖'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'moitie', contexte: 'alignes' } },
      retourJuste: 'Oui : triangle aplati.',
      retourFaux: '$\\vec{AB}$ et $\\vec{AC}$ colinéaires : A, B, C alignés, aire nulle.',
    },
    {
      id: 'v-sixieme',
      accompagnement: { nouveauxCas: ['v-moitie', 't-sixieme'] },
      enonce: 'Le volume du tétraèdre ABCD est quelle fraction du volume du parallélépipède construit sur $\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$ ?',
      format: { kind: 'choix', choix: ['1/6', '1/3', '1/2', '1/4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sixieme', contexte: 'fraction' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sixieme'] }],
      retourJuste: 'Oui.',
      retourFaux: '1/6 : le parallélépipède se découpe en six tétraèdres de même volume.',
    },
    {
      id: 'v-pb-aire',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-pb-volume', 't-demi'] },
      enonce: 'Calcule l’aire du triangle ABC.',
      format: { kind: 'nombre', attendu: '9/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'aire', contexte: 'u' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['demi'] }],
      retourJuste: 'Oui.',
      retourFaux: '‖(6 ; −3 ; 6)‖ = √81 = 9, donc aire = 9/2.',
    },
    {
      id: 'v-pb-parallelogramme',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-pb-aire', 't-sixieme'] },
      enonce: 'Calcule l’aire du parallélogramme construit sur $\\vec{AB}$ et $\\vec{AC}$.',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'parallelogramme', contexte: 'u' } },
      retourJuste: 'Oui.',
      retourFaux: '√(36 + 9 + 36) = 9.',
    },
    {
      id: 'v-pb-volume',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-pb-aire', 't-sixieme'] },
      enonce: 'Calcule le volume du tétraèdre ABCD.',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'volume', contexte: 'u' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['sixieme'] }, { si: { valeur: '18' }, hypotheses: ['sixieme'] }],
      retourJuste: 'Oui : 18/6.',
      retourFaux: 'V = 18/6 = 3.',
    },
    {
      id: 'v-pb-hauteur',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-pb-aire', 't-demi'] },
      enonce: 'Calcule la distance h de D au plan (ABC), à partir du volume et de l’aire.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'hauteur', contexte: 'u' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['demi'] }, { si: { valeur: '4' }, hypotheses: ['sixieme'] }],
      retourJuste: 'Oui : 9 / (9/2).',
      retourFaux: 'h = 3 × 3 / (9/2) = 2.',
    },

    // ─── Transferts ───
    {
      id: 't-demi',
      enonce: '‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ = 10. L’aire du triangle ABC vaut :',
      format: { kind: 'choix', choix: ['5', '10'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'aire', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['demi'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La moitié : 5.',
    },
    {
      id: 't-sixieme',
      enonce: '[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$] = 12. Le volume du tétraèdre ABCD vaut :',
      format: { kind: 'choix', choix: ['2', '4'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'volume', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sixieme'] }],
      retourJuste: 'Oui : 12/6.',
      retourFaux: '12/6 = 2 (et non 12/3).',
    },

    // ─── Sondes ───
    {
      id: 's-demi',
      enonce: 'Aire du triangle ABC = … × ‖$\\vec{AB}$ ∧ $\\vec{AC}$‖ :',
      format: { kind: 'choix', choix: ['1/2', '1'], bonne: 0 },
      sonde: { hypothese: 'demi', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '1/2.',
    },
    {
      id: 's-sixieme',
      enonce: 'Volume du tétraèdre ABCD = … × |[$\\vec{AB}$, $\\vec{AC}$, $\\vec{AD}$]| :',
      format: { kind: 'choix', choix: ['1/6', '1/3'], bonne: 0 },
      sonde: { hypothese: 'sixieme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '1/6.',
    },
  ],
};

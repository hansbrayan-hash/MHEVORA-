import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Isométries de l'espace, sous-chapitre « Réflexion par rapport à un plan » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Caractérisation (milieu de [MM′] dans P, →MM′ normal à P) ; points
 * invariants = P ; involution ; image : M′ = M − 2 (ax₀ + by₀ + cz₀ + d)/(a² + b² + c²) →n.
 * Erreurs suivies : oubli du facteur 2 (on obtient le projeté H) ; division par ‖→n‖ au lieu de ‖→n‖².
 * Vérifications : src/tutor/isoespace.test.ts (images recalculées ; milieu dans P ; →MM′ colinéaire à →n).
 */

const FR: Figure = {
  description: 'Un plan P vu par la tranche (une droite), un point M d’un côté, son projeté orthogonal H sur P et son image M′ de l’autre côté. H est le milieu de [MM′] et vecteur MM′ est colinéaire au vecteur normal vecteur n.',
  cadre: { x: [-2.4, 2.4], y: [-0.6, 2.4] },
  orthonorme: true,
  elements: [
    { k: 'droite', par: [0, 0], vers: [0, 1], nom: 'P' },
    { k: 'segment', de: [-1.6, 1.2], a: [1.6, 1.2], pointille: true, ton: 'gris' },
    { k: 'vecteur', de: [0, 0.3], a: [0.8, 0.3], nom: '→n', ton: 'second' },
    { k: 'point', en: [-1.6, 1.2], nom: 'M' },
    { k: 'point', en: [0, 1.2], nom: 'H' },
    { k: 'point', en: [1.6, 1.2], nom: 'M′', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_ISOESPACE_REFLEXION: Seance = {
  id: 'seance-maths-isoespace-reflexion',
  titre: 'Réflexion par rapport à un plan',
  subjectId: 'maths',
  objectif: 'Caractériser une réflexion de l’espace et calculer l’image d’un point.',
  objectifs: [
    'Caractériser une réflexion par rapport à un plan.',
    'Calculer l’image d’un point avec la formule.',
    'Contrôler le résultat avec le milieu.',
  ],
  chapterId: 'isometries-espace',
  notions: ['isometries-espace'],
  competencyId: 'maths.isoespace.identifier',
  sousChapitre: 'maths/isometries-espace/reflexion-rapport-plan',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-invariant': ['v-invariant'],
    'q-caracterisation': ['v-caracterisation'],
    'q-involution': ['v-involution'],
    'q-pb-x': ['v-pb-x'],
    'q-pb-y': ['v-pb-y'],
    'q-pb-z': ['v-pb-z'],
    'q-pb-milieu': ['v-pb-milieu'],
  },
  limite: 'Le calcul complet se pose sur papier : ici on demande une coordonnée à la fois.',

  deroule: [
    { kind: 'explication', id: 'e-reflexion' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-invariant' },
    { kind: 'question', id: 'q-caracterisation' },
    { kind: 'question', id: 'q-involution' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-pb-x' },
    { kind: 'question', id: 'q-pb-y' },
    { kind: 'question', id: 'q-pb-z' },
    { kind: 'question', id: 'q-pb-milieu' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-p', titre: 'Un plan et un point', texte: 'Dans un repère orthonormé, P a pour équation x + 2y + 2z − 3 = 0 et M(2 ; 2 ; 3). M′ est l’image de M par la réflexion de plan P.' },
    { id: 'c-q', titre: 'Un autre plan', texte: 'Dans un repère orthonormé, Q a pour équation 2x − y + 2z + 1 = 0 et M(2 ; 0 ; 2). M′ est l’image de M par la réflexion de plan Q.' },
  ],

  explications: [
    {
      id: 'e-reflexion',
      titre: 'Ce qu’est une réflexion',
      approches: [
        {
          titre: 'Caractérisation et formule',
          texte: 'M′ est l’image de M par la réflexion de plan P si :\n• le milieu H de [MM′] est dans P ;\n• $\\vec{MM′}$ est colinéaire au vecteur normal $\\vec{n}$.\nLes points invariants sont ceux de P. Appliquer deux fois la même réflexion redonne M.\n\nFormule. Pour P : ax + by + cz + d = 0 et M(x₀ ; y₀ ; z₀), avec v = ax₀ + by₀ + cz₀ + d et k = v/(a² + b² + c²) :\nH = M − k$\\vec{n}$ et M′ = M − 2k$\\vec{n}$, soit $\\vec{MM′}$ = −2k$\\vec{n}$.',
          figure: FR,
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est un miroir plan : le point traverse le miroir perpendiculairement et se retrouve à la même distance de l’autre côté.',
        },
      ],
      exemple: { enonce: 'Réflexion de plan (xOy), d’équation z = 0, M(1 ; 2 ; 3).', etapes: ['Le vecteur normal est $\\vec{k}$ : M se déplace verticalement.', 'Le milieu doit être dans z = 0 : la cote devient −3.', 'M′(1 ; 2 ; −3).'] },
    },
    {
      id: 'e-calcul',
      titre: 'Calculer une image',
      approches: [
        {
          titre: 'Les étapes, et le contrôle',
          texte: '1. Remplacer M dans le premier membre : on obtient v.\n2. Diviser par a² + b² + c² (le carré de la norme, sans racine) : k.\n3. M′ = M − 2k$\\vec{n}$.\n\nContrôle : le milieu de [MM′] doit vérifier l’équation de P.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On mesure de combien M « dépasse » du plan (k), puis on recule de deux fois ce dépassement le long du vecteur normal.',
        },
      ],
      exemple: { enonce: 'P : x + 2y + 2z − 3 = 0, M(2 ; 2 ; 3).', etapes: ['v = 2 + 4 + 6 − 3 = 9 ; a² + b² + c² = 9, donc k = 1.', 'M′ = M − 2$\\vec{n}$ = (2 − 2 ; 2 − 4 ; 3 − 4) = (0 ; −2 ; −1).', 'Milieu (1 ; 0 ; 1) : 1 + 0 + 2 − 3 = 0, il est bien dans P.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Formule',
          texte: 'k = (ax₀ + by₀ + cz₀ + d)/(a² + b² + c²) ; projeté H = M − k$\\vec{n}$ ; image M′ = M − 2k$\\vec{n}$.',
        },
        {
          titre: 'Contrôle',
          texte: 'Milieu de [MM′] dans P ; $\\vec{MM′}$ colinéaire à $\\vec{n}$.',
        },
      ],
      exemple: { enonce: 'Q : 2x − y + 2z + 1 = 0, M(2 ; 0 ; 2).', etapes: ['v = 9, k = 1.', 'M′ = (−2 ; 2 ; −2).'] },
    },
    {
      id: 'x-deux',
      titre: 'Le facteur 2',
      approches: [
        {
          titre: 'Projeté et image',
          texte: 'M − k$\\vec{n}$ est le projeté H, sur le plan. Pour aller de l’autre côté, il faut avancer encore autant : M′ = M − 2k$\\vec{n}$.\n\nSans le 2, on s’arrête sur le plan.',
          figure: FR,
        },
        {
          titre: 'Le contrôle',
          texte: 'Si le point trouvé vérifie l’équation de P, c’est H, pas M′ (sauf si M est déjà dans P).',
        },
      ],
      exemple: { enonce: 'M(2 ; 2 ; 3), $\\vec{n}$(1 ; 2 ; 2), k = 1.', etapes: ['H = (1 ; 0 ; 1), dans P.', 'M′ = (0 ; −2 ; −1).'] },
    },
    {
      id: 'x-norme',
      titre: 'Le carré de la norme',
      approches: [
        {
          titre: 'Pourquoi le carré',
          texte: 'k$\\vec{n}$ doit avoir pour longueur la distance de M à P, |v|/‖$\\vec{n}$‖. Comme ‖k$\\vec{n}$‖ = |k| ‖$\\vec{n}$‖, il faut k = v/‖$\\vec{n}$‖² : on divise par a² + b² + c², sans racine.',
        },
        {
          titre: 'Ne pas confondre',
          texte: 'Distance à un plan : on divise par √(a² + b² + c²). Image par réflexion : on divise par a² + b² + c².',
        },
      ],
      exemple: { enonce: '$\\vec{n}$(1 ; 2 ; 2), v = 9.', etapes: ['k = 9/9 = 1 (et non 9/3 = 3).'] },
    },
  ],

  hypotheses: [
    { id: 'deux', erreurId: 'maths.isoespace.reflexion-sans-deux', libelle: 'tu as peut-être oublié le facteur 2 et calculé le projeté sur le plan', sondes: ['s-deux'], explication: 'x-deux', transferts: ['t-deux'] },
    { id: 'norme', erreurId: 'maths.isoespace.reflexion-norme-sans-carre', libelle: 'tu as peut-être divisé par la norme de $\\vec{n}$ au lieu de son carré', sondes: ['s-norme'], explication: 'x-norme', transferts: ['t-norme'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-invariant', 'v-formule'] },
      enonce: 'Avec v = ax₀ + by₀ + cz₀ + d, l’image de M(x₀ ; y₀ ; z₀) par la réflexion de plan ax + by + cz + d = 0 vérifie $\\vec{MM′}$ = :',
      format: { kind: 'choix', choix: ['−2v/(a² + b² + c²) × $\\vec{n}$', '−v/(a² + b² + c²) × $\\vec{n}$', '−2v/√(a² + b² + c²) × $\\vec{n}$', '2v × $\\vec{n}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux'] }, { si: { choix: 2 }, hypotheses: ['norme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce vecteur va de M au projeté H, à mi-chemin. Pour M′, il faut le double.' },
        { si: { choix: 2 }, texte: 'On divise par a² + b² + c², sans racine carrée.' },
        { si: { choix: 3 }, texte: 'Il manque la division par a² + b² + c², et le signe.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{MM′}$ = −2v/(a² + b² + c²) × $\\vec{n}$.',
    },
    {
      id: 'q-invariant',
      accompagnement: { nouveauxCas: ['v-formule', 'v-invariant'] },
      enonce: 'Les points invariants de la réflexion de plan P forment :',
      format: { kind: 'choix', choix: ['le plan P', 'une droite de P', 'un seul point', 'l’ensemble vide'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariant', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une droite de points fixes, c’est une rotation. Ici, tout le plan P est fixe.' },
        { si: { choix: 2 }, texte: 'Tous les points du miroir restent en place, pas un seul.' },
        { si: { choix: 3 }, texte: 'Les points de P ne bougent pas.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les points de P sont invariants, et eux seuls.',
    },
    {
      id: 'q-caracterisation',
      accompagnement: { nouveauxCas: ['v-involution', 'v-caracterisation'] },
      enonce: 'M′ est l’image de M (hors de P) par la réflexion de plan P si et seulement si :',
      format: { kind: 'choix', choix: ['le milieu de [MM′] est dans P et $\\vec{MM′}$ est normal à P', 'M′ est dans P', '$\\vec{MM′}$ est parallèle à P', 'MM′ est égal à la distance de M à P'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caracterisation', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux'] }, { si: { choix: 3 }, hypotheses: ['deux'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'M′ est de l’autre côté de P, pas dans P.' },
        { si: { choix: 2 }, texte: 'MM′ est perpendiculaire à P, pas parallèle.' },
        { si: { choix: 3 }, texte: 'MM′ vaut le DOUBLE de la distance de M à P.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Milieu dans P et $\\vec{MM′}$ colinéaire à $\\vec{n}$.',
    },
    {
      id: 'q-involution',
      accompagnement: { nouveauxCas: ['v-caracterisation', 'v-involution'] },
      enonce: 'La réflexion de plan P appliquée deux fois de suite est :',
      format: { kind: 'choix', choix: ['l’identité', 'la réflexion de plan P', 'une translation non nulle', 'un demi-tour'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'involution', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux fois le miroir ramène le point à sa place : c’est l’identité.' },
        { si: { choix: 2 }, texte: 'Deux réflexions de plans parallèles distincts donnent une translation ; ici, c’est le même plan.' },
        { si: { choix: 3 }, texte: 'Un demi-tour vient de deux plans perpendiculaires.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'M ↦ M′ ↦ M : c’est l’identité.',
    },
    {
      id: 'q-pb-x',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-milieu', 'v-pb-x'] },
      enonce: 'Quelle est l’abscisse de M′ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['deux'] }, { si: { valeur: '-4' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : 2 − 2 × 1 × 1.',
      retourFaux: 'v = 9, k = 9/9 = 1 ; x′ = 2 − 2 × 1 × 1 = 0.',
    },
    {
      id: 'q-pb-y',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-y'] },
      enonce: 'Quelle est l’ordonnée de M′ ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-y', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['deux'] }, { si: { valeur: '-10' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : 2 − 2 × 1 × 2.',
      retourFaux: 'y′ = 2 − 2 × 1 × 2 = −2.',
    },
    {
      id: 'q-pb-z',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-z'] },
      enonce: 'Quelle est la cote de M′ ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-z', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['deux'] }, { si: { valeur: '-9' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : 3 − 2 × 1 × 2.',
      retourFaux: 'z′ = 3 − 2 × 1 × 2 = −1.',
    },
    {
      id: 'q-pb-milieu',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-milieu'] },
      enonce: 'Quelle est la cote du milieu de [MM′] ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'milieu', contexte: 'p' } },
      retourJuste: 'Oui : c’est le projeté H(1 ; 0 ; 1), qui est dans P.',
      retourFaux: 'H = M − k$\\vec{n}$ = (1 ; 0 ; 1) : cote 1.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-invariant', 't-deux'] },
      enonce: 'H est le projeté orthogonal de M sur P et M′ son image par la réflexion de plan P. Alors $\\vec{MM′}$ = :',
      format: { kind: 'choix', choix: ['2$\\vec{MH}$', '$\\vec{MH}$', '½$\\vec{MH}$', '−$\\vec{MH}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'projete' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux'] }],
      retourJuste: 'Oui : H est le milieu de [MM′].',
      retourFaux: 'H est le milieu de [MM′] : $\\vec{MM′}$ = 2$\\vec{MH}$.',
    },
    {
      id: 'v-invariant',
      accompagnement: { nouveauxCas: ['v-formule', 't-norme'] },
      enonce: 'La réflexion de plan (xOy) associe à M(x ; y ; z) le point :',
      format: { kind: 'choix', choix: ['(x ; y ; −z)', '(−x ; −y ; z)', '(x ; y ; z)', '(−x ; −y ; −z)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariant', contexte: 'xoy' } },
      retourJuste: 'Oui : les points de cote nulle sont invariants.',
      retourFaux: 'Seule la cote change de signe : (x ; y ; −z).',
    },
    {
      id: 'v-caracterisation',
      accompagnement: { nouveauxCas: ['v-involution', 't-deux'] },
      enonce: 'Pour la réflexion de plan P, le segment [MM′] (M hors de P) est :',
      format: { kind: 'choix', choix: ['perpendiculaire à P, et son milieu est dans P', 'contenu dans P', 'parallèle à P', 'de longueur égale à la distance de M à P'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caracterisation', contexte: 'segment' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['deux'] }],
      retourJuste: 'Oui.',
      retourFaux: '[MM′] est perpendiculaire à P, coupé en son milieu par P ; sa longueur est le double de la distance.',
    },
    {
      id: 'v-involution',
      accompagnement: { nouveauxCas: ['v-caracterisation', 't-norme'] },
      enonce: 'M′ est l’image de M par la réflexion de plan P. L’image de M′ par cette réflexion est :',
      format: { kind: 'choix', choix: ['M', 'M′', 'le projeté de M sur P', 'le symétrique de M′ par rapport à M'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'involution', contexte: 'image' } },
      retourJuste: 'Oui.',
      retourFaux: 'La réflexion est sa propre réciproque : l’image de M′ est M.',
    },
    {
      id: 'v-pb-x',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-milieu', 't-deux'] },
      enonce: 'Quelle est l’abscisse de M′ ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['deux'] }, { si: { valeur: '-10' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : 2 − 2 × 1 × 2.',
      retourFaux: 'v = 4 − 0 + 4 + 1 = 9, k = 1 ; x′ = 2 − 2 × 2 = −2.',
    },
    {
      id: 'v-pb-y',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-norme'] },
      enonce: 'Quelle est l’ordonnée de M′ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-y', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['deux'] }, { si: { valeur: '6' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : 0 − 2 × 1 × (−1).',
      retourFaux: 'y′ = 0 − 2 × (−1) = 2.',
    },
    {
      id: 'v-pb-z',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-deux'] },
      enonce: 'Quelle est la cote de M′ ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-z', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['deux'] }, { si: { valeur: '-10' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui.',
      retourFaux: 'z′ = 2 − 2 × 2 = −2.',
    },
    {
      id: 'v-pb-milieu',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-norme'] },
      enonce: 'Quelle est l’ordonnée du milieu de [MM′] ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'milieu', contexte: 'q' } },
      retourJuste: 'Oui : H(0 ; 1 ; 0), dans Q.',
      retourFaux: 'H = M − k$\\vec{n}$ = (0 ; 1 ; 0) : ordonnée 1.',
    },

    // ─── Transferts ───
    {
      id: 't-deux',
      enonce: 'Image de l’origine O par la réflexion de plan x − 2y + 2z − 9 = 0 :',
      format: { kind: 'choix', choix: ['(2 ; −4 ; 4)', '(1 ; −2 ; 2)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux'] }],
      retourJuste: 'Oui : k = −1, O′ = O + 2$\\vec{n}$.',
      retourFaux: 'v = −9, k = −1 : O′ = −2k$\\vec{n}$ = 2$\\vec{n}$ = (2 ; −4 ; 4). (1 ; −2 ; 2) est le projeté.',
    },
    {
      id: 't-norme',
      enonce: 'Image de l’origine O par la réflexion de plan 2x + y + 2z − 9 = 0 :',
      format: { kind: 'choix', choix: ['(4 ; 2 ; 4)', '(12 ; 6 ; 12)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'image-y', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : k = −9/9 = −1.',
      retourFaux: 'On divise par a² + b² + c² = 9 : k = −1, O′ = 2$\\vec{n}$ = (4 ; 2 ; 4).',
    },

    // ─── Sondes ───
    {
      id: 's-deux',
      enonce: 'Le point M − k$\\vec{n}$ (avec k = v/(a² + b² + c²)) est :',
      format: { kind: 'choix', choix: ['le projeté H, milieu de [MM′]', 'l’image M′'], bonne: 0 },
      sonde: { hypothese: 'deux', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'C’est le projeté ; M′ = M − 2k$\\vec{n}$.',
    },
    {
      id: 's-norme',
      enonce: 'Dans la formule de l’image par réflexion, on divise v par :',
      format: { kind: 'choix', choix: ['a² + b² + c²', '√(a² + b² + c²)'], bonne: 0 },
      sonde: { hypothese: 'norme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Par a² + b² + c², sans racine.',
    },
  ],
};

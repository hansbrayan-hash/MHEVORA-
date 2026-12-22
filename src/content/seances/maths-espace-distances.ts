import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Géométrie de l'espace, sous-chapitre « Distances » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Distance d'un point à un plan |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²) ;
 * distance d'un point à une droite ‖→AM ∧ →u‖ / ‖→u‖ ; position d'une sphère et d'un plan (d comparé à R).
 * Erreurs suivies : oubli de la division par la norme (vecteur normal ou directeur) ; oubli de d au numérateur.
 * Vérifications : src/tutor/espace.test.ts (distances recalculées par projection orthogonale explicite).
 */

const FD: Figure = {
  description: 'Un plan P dessiné en perspective (parallélogramme), un point M au-dessus et son projeté orthogonal H sur P. La distance de M à P est la longueur MH, mesurée selon le vecteur normal vecteur n.',
  cadre: { x: [-0.4, 3.4], y: [-0.4, 2.6] },
  orthonorme: true,
  elements: [
    { k: 'polygone', sommets: [[0, 0], [2.4, 0], [3.2, 0.9], [0.8, 0.9]], ton: 'gris' },
    { k: 'texte', en: [0.3, 0.15], t: 'P' },
    { k: 'segment', de: [1.6, 2.2], a: [1.6, 0.45], pointille: true },
    { k: 'vecteur', de: [2.6, 0.45], a: [2.6, 1.3], nom: '→n', ton: 'second' },
    { k: 'point', en: [1.6, 2.2], nom: 'M', ton: 'accent' },
    { k: 'point', en: [1.6, 0.45], nom: 'H' },
    { k: 'texte', en: [1.75, 1.35], t: 'd' },
  ],
};

export const SEANCE_MATHS_ESPACE_DISTANCES: Seance = {
  id: 'seance-maths-espace-distances',
  titre: 'Distances dans l’espace',
  subjectId: 'maths',
  objectif: 'Calculer la distance d’un point à un plan ou à une droite et situer une sphère par rapport à un plan.',
  objectifs: [
    'Calculer la distance d’un point à un plan.',
    'Calculer la distance d’un point à une droite.',
    'Situer une sphère par rapport à un plan.',
  ],
  chapterId: 'geometrie-espace',
  notions: ['produit-vectoriel'],
  competencyId: 'maths.espace.plan',
  sousChapitre: 'maths/geometrie-espace/distances',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-droite': ['v-droite'],
    'q-sphere': ['v-sphere'],
    'q-nul': ['v-nul'],
    'q-pb-da': ['v-pb-da'],
    'q-pb-db': ['v-pb-db'],
    'q-pb-sphere': ['v-pb-sphere'],
    'q-pb-droite': ['v-pb-droite'],
  },
  limite: 'Les racines se simplifient sur papier : quand la distance n’est pas rationnelle, on demande son carré.',

  deroule: [
    { kind: 'explication', id: 'e-distance' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-droite' },
    { kind: 'question', id: 'q-sphere' },
    { kind: 'question', id: 'q-nul' },
    { kind: 'explication', id: 'e-methode' },
    { kind: 'question', id: 'q-pb-da' },
    { kind: 'question', id: 'q-pb-db' },
    { kind: 'question', id: 'q-pb-sphere' },
    { kind: 'question', id: 'q-pb-droite' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-p', titre: 'Un plan', texte: 'Dans un repère orthonormé, P est le plan d’équation 2x − y + 2z − 3 = 0.' },
    { id: 'c-q', titre: 'Un autre plan', texte: 'Dans un repère orthonormé, Q est le plan d’équation x + 2y − 2z + 1 = 0.' },
  ],

  explications: [
    {
      id: 'e-distance',
      titre: 'Distance à un plan, à une droite',
      approches: [
        {
          titre: 'Plan, droite, sphère',
          texte: 'Distance de M(x₀ ; y₀ ; z₀) au plan ax + by + cz + d = 0 (longueur MH, H projeté orthogonal de M) :\nd = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).\nElle est nulle si et seulement si M est sur le plan.\n\nDistance de M à la droite passant par A et dirigée par $\\vec{u}$ :\nd = ‖$\\vec{AM}$ ∧ $\\vec{u}$‖ / ‖$\\vec{u}$‖.\n\nSphère de centre Ω, de rayon R, et plan à la distance d de Ω : cercle si d < R ; tangent (un point) si d = R ; rien si d > R.',
          figure: FD,
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour un plan : on remplace les coordonnées du point dans l’équation, on prend la valeur absolue, on divise par la longueur du vecteur normal. Pour la sphère, on compare cette distance au rayon.',
        },
      ],
      exemple: { enonce: 'O(0 ; 0 ; 0) et le plan 6x + 3y + 2z − 6 = 0.', etapes: ['Numérateur : |6 × 0 + 3 × 0 + 2 × 0 − 6| = 6.', 'Dénominateur : √(36 + 9 + 4) = √49 = 7.', 'd = 6/7.'] },
    },
    {
      id: 'e-methode',
      titre: 'Calculer sans oublier',
      approches: [
        {
          titre: 'Numérateur et dénominateur',
          texte: 'Numérateur : on remplace x, y, z par les coordonnées du point dans TOUT le premier membre, constante d comprise, puis on prend la valeur absolue.\n\nDénominateur : on divise par la norme du vecteur normal $\\vec{n}$(a ; b ; c). Si cette norme vaut 3, la distance est trois fois plus petite que le numérateur.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux oublis fréquents : la constante d au numérateur, et la racine carrée au dénominateur.',
        },
      ],
      exemple: { enonce: 'A(1 ; 2 ; 4) et 2x − y + 2z − 3 = 0.', etapes: ['|2 × 1 − 2 + 2 × 4 − 3| = |5| = 5 (sans oublier le −3).', '√(4 + 1 + 4) = 3.', 'd = 5/3.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Formules',
          texte: 'Plan : |ax₀ + by₀ + cz₀ + d| / ‖$\\vec{n}$‖. Droite : ‖$\\vec{AM}$ ∧ $\\vec{u}$‖ / ‖$\\vec{u}$‖.',
        },
        {
          titre: 'Sphère et plan',
          texte: 'Comparer la distance du centre au plan avec le rayon : d < R cercle, d = R tangent, d > R vide.',
        },
      ],
      exemple: { enonce: 'Ω à la distance 1/3 de P, R = 2.', etapes: ['1/3 < 2 : P coupe la sphère selon un cercle.'] },
    },
    {
      id: 'x-norme',
      titre: 'Diviser par la norme',
      approches: [
        {
          titre: 'Pourquoi',
          texte: 'L’équation 2x − y + 2z − 3 = 0 décrit le même plan que 4x − 2y + 4z − 6 = 0. Sans division, on trouverait deux « distances » différentes : la division par ‖$\\vec{n}$‖ rend le résultat indépendant de l’équation choisie.',
        },
        {
          titre: 'Pour une droite',
          texte: 'De même, ‖$\\vec{AM}$ ∧ $\\vec{u}$‖ dépend de la longueur de $\\vec{u}$ : il faut diviser par ‖$\\vec{u}$‖.',
        },
      ],
      exemple: { enonce: 'A(1 ; 2 ; 4), P : 2x − y + 2z − 3 = 0.', etapes: ['Numérateur 5, norme 3.', 'd = 5/3, et non 5.'] },
    },
    {
      id: 'x-d',
      titre: 'La constante d compte',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Au numérateur, c’est |ax₀ + by₀ + cz₀ + d|, constante comprise. Sans d, on calculerait la distance au plan parallèle passant par O.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Un point du plan doit donner une distance nulle : c’est le cas seulement si on garde d.',
        },
      ],
      exemple: { enonce: 'A(1 ; 2 ; 4), P : 2x − y + 2z − 3 = 0.', etapes: ['|2 − 2 + 8 − 3| / 3 = 5/3.', 'Sans le −3 : 8/3… faux.'] },
    },
  ],

  hypotheses: [
    { id: 'norme', erreurId: 'maths.espace.distance-sans-norme', libelle: 'tu as peut-être oublié de diviser par la norme du vecteur', sondes: ['s-norme'], explication: 'x-norme', transferts: ['t-norme'] },
    { id: 'oubli-d', erreurId: 'maths.espace.distance-oubli-constante', libelle: 'tu as peut-être oublié la constante d au numérateur', sondes: ['s-oubli-d'], explication: 'x-d', transferts: ['t-oubli-d'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-droite', 'v-formule'] },
      enonce: 'La distance de M(x₀ ; y₀ ; z₀) au plan ax + by + cz + d = 0 est :',
      format: { kind: 'choix', choix: ['|ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)', '|ax₀ + by₀ + cz₀ + d|', '|ax₀ + by₀ + cz₀| / √(a² + b² + c²)', '|ax₀ + by₀ + cz₀ + d| / (a² + b² + c²)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-plan', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['norme'] }, { si: { choix: 2 }, hypotheses: ['oubli-d'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut diviser par la norme du vecteur normal, √(a² + b² + c²).' },
        { si: { choix: 2 }, texte: 'Tu as oublié la constante d au numérateur.' },
        { si: { choix: 3 }, texte: 'On divise par la RACINE de a² + b² + c².' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'd = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).',
    },
    {
      id: 'q-droite',
      accompagnement: { nouveauxCas: ['v-formule', 'v-droite'] },
      enonce: 'La distance de M à la droite passant par A et dirigée par $\\vec{u}$ est :',
      format: { kind: 'choix', choix: ['‖$\\vec{AM}$ ∧ $\\vec{u}$‖ / ‖$\\vec{u}$‖', '‖$\\vec{AM}$ ∧ $\\vec{u}$‖', '|$\\vec{AM}$·$\\vec{u}$| / ‖$\\vec{u}$‖', '‖$\\vec{AM}$‖'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-droite', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['norme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut diviser par ‖u‖, sinon la distance dépend de la longueur de u.' },
        { si: { choix: 2 }, texte: 'Pour une droite, c’est le produit VECTORIEL.' },
        { si: { choix: 3 }, texte: '‖AM‖ est la distance à A, pas à la droite.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'd = ‖$\\vec{AM}$ ∧ $\\vec{u}$‖ / ‖$\\vec{u}$‖.',
    },
    {
      id: 'q-sphere',
      accompagnement: { nouveauxCas: ['v-nul', 'v-sphere'] },
      enonce: 'Un plan est à la distance d du centre d’une sphère de rayon R, avec d < R. Leur intersection est :',
      format: { kind: 'choix', choix: ['un cercle', 'un point', 'vide', 'la sphère entière'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sphere', contexte: 'inferieur' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un seul point (tangent), c’est quand d = R.' },
        { si: { choix: 2 }, texte: 'Vide, c’est quand d > R. Ici le plan passe plus près du centre que le rayon.' },
        { si: { choix: 3 }, texte: 'Un plan ne contient jamais toute une sphère.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'd < R : le plan coupe la sphère selon un cercle.',
    },
    {
      id: 'q-nul',
      accompagnement: { nouveauxCas: ['v-sphere', 'v-nul'] },
      enonce: 'La distance de M au plan P est nulle si et seulement si :',
      format: { kind: 'choix', choix: ['M appartient à P', 'M est l’origine', 'P passe par l’origine', '$\\vec{OM}$ est normal à P'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nul', contexte: 'propriete' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La distance nulle veut dire que M est sur le plan, pas qu’il est l’origine.' },
        { si: { choix: 2 }, texte: 'Que P passe par O ne dit rien de M.' },
        { si: { choix: 3 }, texte: 'Être normal au plan ne met pas M sur le plan.' },
      ],
      retourJuste: 'Oui : M = H.',
      retourFaux: 'MH = 0 signifie M = H, donc M ∈ P.',
    },
    {
      id: 'q-pb-da',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-sphere', 'v-pb-da'] },
      enonce: 'Calcule la distance du point A(1 ; 2 ; 4) au plan P.',
      format: { kind: 'nombre', attendu: '5/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-a', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['norme'] }, { si: { valeur: '8/3' }, hypotheses: ['oubli-d'] }],
      retourJuste: 'Oui : 5/3.',
      retourFaux: '|2 − 2 + 8 − 3| / √(4 + 1 + 4) = 5/3.',
    },
    {
      id: 'q-pb-db',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-da', 'v-pb-db'] },
      enonce: 'Calcule la distance du point B(2 ; 1 ; −1) au plan P.',
      format: { kind: 'nombre', attendu: '2/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-b', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['norme'] }, { si: { valeur: '1/3' }, hypotheses: ['oubli-d'] }],
      retourJuste: 'Oui.',
      retourFaux: '|4 − 1 − 2 − 3| / 3 = 2/3.',
    },
    {
      id: 'q-pb-sphere',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-da', 'v-pb-sphere'] },
      enonce: 'La sphère de centre Ω(1 ; 0 ; 1) et de rayon 2 et le plan P :',
      format: { kind: 'choix', choix: ['se coupent selon un cercle', 'sont tangents', 'ne se coupent pas', 'sont confondus'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sphere-plan', contexte: 'p' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tangent demande d = R. Compare la distance de Ω au plan avec 2.' },
        { si: { choix: 2 }, texte: 'Ils ne se coupent pas si d > R. Calcule la distance de Ω à P.' },
        { si: { choix: 3 }, texte: 'Une sphère et un plan ne sont jamais confondus.' },
      ],
      retourJuste: 'Oui : d = 1/3 < 2.',
      retourFaux: 'd(Ω, P) = |2 − 0 + 2 − 3| / 3 = 1/3 < 2 : un cercle.',
    },
    {
      id: 'q-pb-droite',
      accompagnement: { nouveauxCas: ['v-pb-da', 'v-pb-droite'] },
      enonce: 'D est la droite passant par O et dirigée par $\\vec{u}$(1 ; 1 ; 0) ; M(1 ; 0 ; 0). Calcule le carré d² de la distance de M à D.',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-droite', contexte: 'o' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : d = √2/2.',
      retourFaux: '$\\vec{OM}$ ∧ $\\vec{u}$ = (0 ; 0 ; 1), de norme 1 ; ‖$\\vec{u}$‖ = √2 ; d² = 1/2.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-droite', 't-norme'] },
      enonce: 'La distance de l’origine O au plan ax + by + cz + d = 0 est :',
      format: { kind: 'choix', choix: ['|d| / √(a² + b² + c²)', '|d|', '0', '|a + b + c + d|'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-plan', contexte: 'origine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['norme'] }, { si: { choix: 2 }, hypotheses: ['oubli-d'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x₀ = y₀ = z₀ = 0 : il reste |d| / √(a² + b² + c²).',
    },
    {
      id: 'v-droite',
      accompagnement: { nouveauxCas: ['v-formule', 't-oubli-d'] },
      enonce: 'Pour la distance de M à la droite (A ; $\\vec{u}$), on divise ‖$\\vec{AM}$ ∧ $\\vec{u}$‖ par :',
      format: { kind: 'choix', choix: ['‖$\\vec{u}$‖', '‖$\\vec{AM}$‖', 'rien : on ne divise pas', '‖$\\vec{u}$‖²'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-droite', contexte: 'denominateur' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['norme'] }],
      retourJuste: 'Oui.',
      retourFaux: 'On divise par ‖$\\vec{u}$‖.',
    },
    {
      id: 'v-sphere',
      accompagnement: { nouveauxCas: ['v-nul', 't-norme'] },
      enonce: 'Un plan est à la distance R du centre d’une sphère de rayon R. Le plan est :',
      format: { kind: 'choix', choix: ['tangent à la sphère', 'sécant selon un grand cercle', 'extérieur à la sphère', 'passant par le centre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sphere', contexte: 'egal' } },
      retourJuste: 'Oui : un seul point commun.',
      retourFaux: 'd = R : tangent.',
    },
    {
      id: 'v-nul',
      accompagnement: { nouveauxCas: ['v-sphere', 't-oubli-d'] },
      enonce: 'Le point A(1 ; 1 ; 0) vérifie 2x − y + 2z − 1 = 0. Sa distance à ce plan vaut :',
      format: { kind: 'choix', choix: ['0', '1/3', '1', '3'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nul', contexte: 'point-du-plan' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-d'] }],
      retourJuste: 'Oui : A est sur le plan.',
      retourFaux: 'A vérifie l’équation, donc A est sur le plan : distance nulle.',
    },
    {
      id: 'v-pb-da',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-sphere', 't-norme'] },
      enonce: 'Calcule la distance du point A(3 ; 1 ; 0) au plan Q.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-a', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['norme'] }, { si: { valeur: '5/3' }, hypotheses: ['oubli-d'] }],
      retourJuste: 'Oui : 6/3.',
      retourFaux: '|3 + 2 − 0 + 1| / √(1 + 4 + 4) = 6/3 = 2.',
    },
    {
      id: 'v-pb-db',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-da', 't-oubli-d'] },
      enonce: 'Calcule la distance du point B(0 ; 0 ; 2) au plan Q.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-b', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['norme'] }, { si: { valeur: '4/3' }, hypotheses: ['oubli-d'] }],
      retourJuste: 'Oui.',
      retourFaux: '|0 + 0 − 4 + 1| / 3 = 1.',
    },
    {
      id: 'v-pb-sphere',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-da', 't-norme'] },
      enonce: 'La sphère de centre Ω(0 ; 1 ; −1) et de rayon 1 et le plan Q :',
      format: { kind: 'choix', choix: ['ne se coupent pas', 'se coupent selon un cercle', 'sont tangents', 'sont confondus'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sphere-plan', contexte: 'q' } },
      retourJuste: 'Oui : d = 5/3 > 1.',
      retourFaux: 'd(Ω, Q) = |0 + 2 + 2 + 1| / 3 = 5/3 > 1 : aucun point commun.',
    },
    {
      id: 'v-pb-droite',
      accompagnement: { nouveauxCas: ['v-pb-da', 't-oubli-d'] },
      enonce: 'D est la droite passant par A(1 ; 0 ; 0) et dirigée par $\\vec{u}$(0 ; 1 ; 1) ; M(1 ; 2 ; 0). Calcule le carré d² de la distance de M à D.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-droite', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : d = √2.',
      retourFaux: '$\\vec{AM}$(0 ; 2 ; 0), $\\vec{AM}$ ∧ $\\vec{u}$ = (2 ; 0 ; 0), de norme 2 ; ‖$\\vec{u}$‖ = √2 ; d² = 4/2 = 2.',
    },

    // ─── Transferts ───
    {
      id: 't-norme',
      enonce: 'Distance du point (1 ; 1 ; 1) au plan 2x + 2y + z − 2 = 0 :',
      format: { kind: 'choix', choix: ['1', '3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-a', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['norme'] }],
      retourJuste: 'Oui : 3/3.',
      retourFaux: '|2 + 2 + 1 − 2| / √9 = 1.',
    },
    {
      id: 't-oubli-d',
      enonce: 'Distance de l’origine O au plan x + 2y + 2z − 6 = 0 :',
      format: { kind: 'choix', choix: ['2', '0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-b', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-d'] }],
      retourJuste: 'Oui : 6/3.',
      retourFaux: '|−6| / 3 = 2 : O n’est pas sur le plan.',
    },

    // ─── Sondes ───
    {
      id: 's-norme',
      enonce: 'Dans la formule de la distance à un plan, le dénominateur est :',
      format: { kind: 'choix', choix: ['√(a² + b² + c²)', 'il n’y a pas de dénominateur'], bonne: 0 },
      sonde: { hypothese: 'norme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On divise par √(a² + b² + c²).',
    },
    {
      id: 's-oubli-d',
      enonce: 'Le numérateur de la distance à un plan est :',
      format: { kind: 'choix', choix: ['|ax₀ + by₀ + cz₀ + d|', '|ax₀ + by₀ + cz₀|'], bonne: 0 },
      sonde: { hypothese: 'oubli-d', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La constante d est comprise.',
    },
  ],
};

import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Géométrie de l'espace, sous-chapitre « Orientation de l'espace » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * COURS PARTIEL : le cours `maths-geometrie-espace` ne fait qu'évoquer le repère orthonormé direct ; les
 * explications de cette séance portent le contenu.
 * Type de savoir : objet géométrique. Base directe (règle de la main droite, bonhomme d'Ampère) ; (→i, →j, →k)
 * directe ; échanger deux vecteurs ou en remplacer un par son opposé change l'orientation ; une permutation
 * circulaire la conserve ; dans un repère orthonormé direct, la base (→u, →v, →w) est directe si et seulement si
 * [→u, →v, →w] > 0.
 * Erreurs suivies : échange de deux vecteurs (ou permutation circulaire) mal jugé ; opposé d'un vecteur mal jugé.
 * Vérifications : src/tutor/espace.test.ts (déterminants recalculés pour chaque permutation).
 */

const r = String.raw;

const FO: Figure = {
  description: 'Repère de l’espace dessiné en perspective : vecteur i vers l’avant à gauche, vecteur j vers la droite, vecteur k vers le haut. Pour une base directe, en tournant de vecteur i vers vecteur j (le plus court chemin), on visse vers vecteur k, comme un tire-bouchon.',
  cadre: { x: [-1.6, 2.2], y: [-1.4, 2] },
  orthonorme: true,
  elements: [
    { k: 'vecteur', de: [0, 0], a: [-0.9, -0.8], nom: '→i', ton: 'principal' },
    { k: 'vecteur', de: [0, 0], a: [1.6, 0], nom: '→j', ton: 'principal' },
    { k: 'vecteur', de: [0, 0], a: [0, 1.6], nom: '→k', ton: 'accent' },
    { k: 'point', en: [0, 0], nom: 'O' },
  ],
};

export const SEANCE_MATHS_ESPACE_ORIENTATION: Seance = {
  id: 'seance-maths-espace-orientation',
  titre: 'L’orientation de l’espace',
  subjectId: 'maths',
  objectif: 'Reconnaître une base directe ou indirecte et l’effet des échanges sur l’orientation.',
  objectifs: [
    'Reconnaître une base directe avec la règle de la main droite.',
    'Savoir ce que changent un échange, un opposé, une permutation circulaire.',
    'Utiliser le signe du produit mixte.',
  ],
  chapterId: 'geometrie-espace',
  notions: ['produit-vectoriel'],
  competencyId: 'maths.espace.plan',
  sousChapitre: 'maths/geometrie-espace/orientation-espace',
  review: 'pending',
  variantes: {
    'q-directe': ['v-directe'],
    'q-regle': ['v-regle'],
    'q-echange': ['v-echange'],
    'q-circulaire': ['v-circulaire'],
    'q-pb-mixte': ['v-pb-mixte'],
    'q-pb-echange': ['v-pb-echange'],
    'q-pb-oppose': ['v-pb-oppose'],
    'q-pb-circulaire': ['v-pb-circulaire'],
  },
  limite: 'La règle de la main droite se vérifie avec la main : ici on raisonne sur les échanges et les signes.',

  deroule: [
    { kind: 'explication', id: 'e-orientation' },
    { kind: 'question', id: 'q-regle' },
    { kind: 'question', id: 'q-echange' },
    { kind: 'question', id: 'q-circulaire' },
    { kind: 'explication', id: 'e-signe' },
    { kind: 'question', id: 'q-directe' },
    { kind: 'question', id: 'q-pb-mixte' },
    { kind: 'question', id: 'q-pb-echange' },
    { kind: 'question', id: 'q-pb-oppose' },
    { kind: 'question', id: 'q-pb-circulaire' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-o', titre: 'Trois vecteurs', texte: 'Dans un repère orthonormé direct : $\\vec{u}$(1 ; 0 ; 0), $\\vec{v}$(0 ; 2 ; 0) et $\\vec{w}$(1 ; 1 ; 3).' },
    { id: 'c-p', titre: 'Trois autres vecteurs', texte: 'Dans un repère orthonormé direct : $\\vec{u}$(1 ; 2 ; 0), $\\vec{v}$(0 ; 1 ; 1) et $\\vec{w}$(1 ; 0 ; 1).' },
  ],

  explications: [
    {
      id: 'e-orientation',
      titre: 'Bases directes et indirectes',
      approches: [
        {
          titre: 'La main droite, et les changements',
          texte: 'Une base ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est directe si, avec la main droite, le pouce suit $\\vec{u}$, l’index $\\vec{v}$ et le majeur $\\vec{w}$. Sinon, elle est indirecte. Le repère usuel (O ; $\\vec{i}$, $\\vec{j}$, $\\vec{k}$) est choisi direct.\n\nÉchanger deux vecteurs change l’orientation : ($\\vec{j}$, $\\vec{i}$, $\\vec{k}$) est indirecte.\nRemplacer un vecteur par son opposé la change aussi : ($\\vec{i}$, $\\vec{j}$, −$\\vec{k}$) est indirecte.\nUne permutation circulaire la conserve : ($\\vec{j}$, $\\vec{k}$, $\\vec{i}$) est directe.',
          figure: FO,
        },
        {
          titre: 'Plus simplement',
          texte: 'Pouce, index, majeur de la main droite, dans l’ordre des vecteurs. Échanger deux doigts, c’est passer à la main gauche ; faire « tourner » les trois, non.',
        },
      ],
      exemple: { enonce: '($\\vec{k}$, $\\vec{i}$, $\\vec{j}$) : directe ou indirecte ?', etapes: ['On part de ($\\vec{i}$, $\\vec{j}$, $\\vec{k}$), directe.', 'On décale tout d’un cran : $\\vec{k}$ passe devant. C’est une permutation circulaire.', 'L’orientation est conservée : directe.'] },
    },
    {
      id: 'e-signe',
      titre: 'Le signe du produit mixte',
      approches: [
        {
          titre: 'Le critère, et les règles de calcul',
          texte: 'Dans un repère orthonormé direct, ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est une base directe si et seulement si $[\\vec{u}, \\vec{v}, \\vec{w}] > 0$ ; indirecte s’il est négatif ; ce n’est pas une base s’il est nul.\n\nÉchanger deux vecteurs change le signe du produit mixte. Remplacer un vecteur par son opposé aussi. Une permutation circulaire ne le change pas.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le signe du produit mixte dit l’orientation : + directe, − indirecte, 0 pas une base. Et les mêmes règles d’échange s’appliquent au signe.',
        },
      ],
      exemple: { enonce: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 5 : que valent [$\\vec{v}$, $\\vec{u}$, $\\vec{w}$] et [$\\vec{w}$, $\\vec{u}$, $\\vec{v}$] ?', etapes: ['Échange de $\\vec{u}$ et $\\vec{v}$ : le signe change, −5.', '($\\vec{w}$, $\\vec{u}$, $\\vec{v}$) est une permutation circulaire : 5.', 'La première base est indirecte, la seconde directe.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Orientation',
          texte: 'Main droite : pouce, index, majeur. ($\\vec{i}$, $\\vec{j}$, $\\vec{k}$) est directe.',
        },
        {
          titre: 'Changements',
          texte: 'Un échange ou un opposé : l’orientation change (signe du produit mixte changé). Permutation circulaire : rien ne change.',
        },
      ],
      exemple: { enonce: '($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) directe.', etapes: ['($\\vec{v}$, $\\vec{u}$, $\\vec{w}$) indirecte.', '($\\vec{w}$, $\\vec{u}$, $\\vec{v}$) directe.'] },
    },
    {
      id: 'x-echange',
      titre: 'Échange ou permutation circulaire',
      approches: [
        {
          titre: 'Compter les échanges',
          texte: 'Une permutation circulaire ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) → ($\\vec{v}$, $\\vec{w}$, $\\vec{u}$) revient à DEUX échanges successifs : deux changements de signe se compensent.\n\nUn seul échange change l’orientation.',
        },
        {
          titre: 'Exemple',
          texte: 'De ($\\vec{i}$, $\\vec{j}$, $\\vec{k}$) : échanger $\\vec{i}$ et $\\vec{j}$ donne ($\\vec{j}$, $\\vec{i}$, $\\vec{k}$), indirecte ; échanger ensuite $\\vec{i}$ et $\\vec{k}$ donne ($\\vec{j}$, $\\vec{k}$, $\\vec{i}$), de nouveau directe.',
        },
      ],
      exemple: { enonce: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 6.', etapes: ['[$\\vec{v}$, $\\vec{u}$, $\\vec{w}$] = −6.', '[$\\vec{w}$, $\\vec{u}$, $\\vec{v}$] = 6.'] },
    },
    {
      id: 'x-oppose',
      titre: 'Un vecteur opposé change l’orientation',
      approches: [
        {
          titre: 'Le produit mixte',
          texte: 'Le produit mixte est linéaire par rapport à chaque vecteur : [−$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = −[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$].\n\nRetourner un seul des trois vecteurs revient à regarder la base dans un miroir.',
        },
        {
          titre: 'Deux opposés',
          texte: 'Remplacer deux vecteurs par leurs opposés change deux fois le signe : l’orientation revient.',
        },
      ],
      exemple: { enonce: '($\\vec{i}$, $\\vec{j}$, −$\\vec{k}$).', etapes: ['[$\\vec{i}$, $\\vec{j}$, −$\\vec{k}$] = −1.', 'Indirecte.'] },
    },
  ],

  hypotheses: [
    { id: 'echange', erreurId: 'maths.espace.orientation-echange', libelle: 'tu as peut-être mal jugé l’effet d’un échange ou d’une permutation circulaire', sondes: ['s-echange'], explication: 'x-echange', transferts: ['t-echange'] },
    { id: 'oppose', erreurId: 'maths.espace.orientation-oppose', libelle: 'tu as peut-être pensé qu’un vecteur opposé ne change pas l’orientation', sondes: ['s-oppose'], explication: 'x-oppose', transferts: ['t-oppose'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-directe',
      accompagnement: { nouveauxCas: ['v-regle', 'v-directe'] },
      enonce: 'Dans un repère orthonormé direct, la base ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est directe si et seulement si :',
      format: { kind: 'choix', choix: ['[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] > 0', '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 0', '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] < 0', '$\\vec{u}$·$\\vec{v}$ > 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'critere', contexte: 'mixte' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un produit mixte nul veut dire que les vecteurs sont coplanaires : pas une base.' },
        { si: { choix: 2 }, texte: 'Négatif : base indirecte.' },
        { si: { choix: 3 }, texte: 'Le produit scalaire de deux vecteurs ne dit rien de l’orientation.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Directe ⇔ produit mixte strictement positif.',
    },
    {
      id: 'q-regle',
      accompagnement: { nouveauxCas: ['v-directe', 'v-regle'] },
      enonce: 'Avec la règle de la main droite, pour une base directe ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) :',
      format: { kind: 'choix', choix: ['le pouce suit $\\vec{u}$, l’index $\\vec{v}$ et le majeur $\\vec{w}$', 'le pouce suit $\\vec{w}$, l’index $\\vec{v}$ et le majeur $\\vec{u}$', 'les trois doigts suivent le même vecteur', 'on utilise la main gauche'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle', contexte: 'main-droite' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’ordre compte : le pouce suit le PREMIER vecteur.' },
        { si: { choix: 2 }, texte: 'Chaque doigt suit un vecteur différent.' },
        { si: { choix: 3 }, texte: 'C’est la main DROITE.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Pouce = premier vecteur, index = deuxième, majeur = troisième.',
    },
    {
      id: 'q-echange',
      accompagnement: { nouveauxCas: ['v-circulaire', 'v-echange'] },
      enonce: 'La base ($\\vec{j}$, $\\vec{i}$, $\\vec{k}$) est :',
      format: { kind: 'choix', choix: ['indirecte', 'directe', 'pas une base', 'directe ou indirecte selon le repère'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange', contexte: 'ij' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'On a échangé $\\vec{i}$ et $\\vec{j}$ : un échange change l’orientation.' },
        { si: { choix: 2 }, texte: 'Ce sont bien trois vecteurs indépendants : c’est une base.' },
        { si: { choix: 3 }, texte: 'Le repère usuel est direct : la réponse ne dépend pas du repère.' },
      ],
      retourJuste: 'Oui : un seul échange.',
      retourFaux: 'On a échangé $\\vec{i}$ et $\\vec{j}$ : l’orientation change.',
    },
    {
      id: 'q-circulaire',
      accompagnement: { nouveauxCas: ['v-echange', 'v-circulaire'] },
      enonce: 'La base ($\\vec{j}$, $\\vec{k}$, $\\vec{i}$) est :',
      format: { kind: 'choix', choix: ['directe', 'indirecte', 'pas une base', 'ni directe ni indirecte'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'circulaire', contexte: 'jki' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est une permutation circulaire (on décale d’un cran) : l’orientation est conservée.' },
        { si: { choix: 2 }, texte: 'Les trois vecteurs forment bien une base.' },
        { si: { choix: 3 }, texte: 'Toute base est directe ou indirecte : ici, directe.' },
      ],
      retourJuste: 'Oui : permutation circulaire.',
      retourFaux: 'Permutation circulaire de ($\\vec{i}$, $\\vec{j}$, $\\vec{k}$) : deux échanges, l’orientation est conservée.',
    },
    {
      id: 'q-pb-mixte',
      contexte: 'c-o',
      accompagnement: { nouveauxCas: ['v-pb-oppose', 'v-pb-mixte'] },
      enonce: 'Calcule le produit mixte [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$].',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'o' } },
      retourJuste: 'Oui : la base est directe.',
      retourFaux: '$\\vec{u}$ ∧ $\\vec{v}$ = (0 ; 0 ; 2), puis (0 ; 0 ; 2)·(1 ; 1 ; 3) = 6.',
    },
    {
      id: 'q-pb-echange',
      contexte: 'c-o',
      accompagnement: { nouveauxCas: ['v-pb-mixte', 'v-pb-echange'] },
      enonce: 'Que vaut [$\\vec{v}$, $\\vec{u}$, $\\vec{w}$] ?',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'echange-calcul', contexte: 'o' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['echange'] }],
      retourJuste: 'Oui : un échange change le signe.',
      retourFaux: 'Échanger $\\vec{u}$ et $\\vec{v}$ change le signe : −6.',
    },
    {
      id: 'q-pb-oppose',
      contexte: 'c-o',
      accompagnement: { nouveauxCas: ['v-pb-mixte', 'v-pb-oppose'] },
      enonce: 'Que vaut [−$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] ?',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'oppose-calcul', contexte: 'o' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['oppose'] }],
      retourJuste: 'Oui : la base (−$\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est indirecte.',
      retourFaux: '[−$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = −[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = −6.',
    },
    {
      id: 'q-pb-circulaire',
      contexte: 'c-o',
      accompagnement: { nouveauxCas: ['v-pb-mixte', 'v-pb-circulaire'] },
      enonce: 'Que vaut [$\\vec{w}$, $\\vec{u}$, $\\vec{v}$] ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'circulaire-calcul', contexte: 'o' } },
      diagnostics: [{ si: { valeur: '-6' }, hypotheses: ['echange'] }],
      retourJuste: 'Oui : permutation circulaire.',
      retourFaux: 'Permutation circulaire : même produit mixte, 6.',
    },

    // ─── Variantes ───
    {
      id: 'v-directe',
      accompagnement: { nouveauxCas: ['v-regle', 't-echange'] },
      enonce: 'Dans un repère orthonormé direct, si [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 0, alors :',
      format: { kind: 'choix', choix: ['($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) n’est pas une base', '($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est directe', '($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est indirecte', 'les vecteurs sont orthogonaux'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'critere', contexte: 'nul' } },
      retourJuste: 'Oui : les vecteurs sont coplanaires.',
      retourFaux: 'Produit mixte nul : vecteurs coplanaires, ce n’est pas une base.',
    },
    {
      id: 'v-regle',
      accompagnement: { nouveauxCas: ['v-directe', 't-oppose'] },
      enonce: 'Avec le bonhomme d’Ampère couché sur $\\vec{u}$, la tête vers $\\vec{w}$, regardant $\\vec{v}$. La base ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est directe si $\\vec{v}$ est :',
      format: { kind: 'choix', choix: ['à sa gauche', 'à sa droite', 'derrière lui', 'au-dessus de lui'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle', contexte: 'ampere' } },
      retourJuste: 'Oui.',
      retourFaux: 'Bonhomme couché sur le premier vecteur, tête vers le troisième : le deuxième est à sa gauche pour une base directe.',
    },
    {
      id: 'v-echange',
      accompagnement: { nouveauxCas: ['v-circulaire', 't-oppose'] },
      enonce: 'La base ($\\vec{i}$, $\\vec{k}$, $\\vec{j}$) est :',
      format: { kind: 'choix', choix: ['indirecte', 'directe', 'pas une base', 'directe si $\\vec{k}$ est vertical'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange', contexte: 'jk' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      retourJuste: 'Oui : $\\vec{j}$ et $\\vec{k}$ échangés.',
      retourFaux: 'Un seul échange ($\\vec{j}$ et $\\vec{k}$) : indirecte.',
    },
    {
      id: 'v-circulaire',
      accompagnement: { nouveauxCas: ['v-echange', 't-echange'] },
      enonce: 'La base ($\\vec{k}$, $\\vec{i}$, $\\vec{j}$) est :',
      format: { kind: 'choix', choix: ['directe', 'indirecte', 'pas une base', 'ni directe ni indirecte'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'circulaire', contexte: 'kij' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Permutation circulaire : directe.',
    },
    {
      id: 'v-pb-mixte',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-oppose', 't-echange'] },
      enonce: 'Calcule le produit mixte [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$].',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'p' } },
      retourJuste: 'Oui : base directe.',
      retourFaux: '$\\vec{u}$ ∧ $\\vec{v}$ = (2 ; −1 ; 1), puis (2 ; −1 ; 1)·(1 ; 0 ; 1) = 3.',
    },
    {
      id: 'v-pb-echange',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-mixte', 't-oppose'] },
      enonce: 'Que vaut [$\\vec{u}$, $\\vec{w}$, $\\vec{v}$] ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'echange-calcul', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['echange'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Échanger $\\vec{v}$ et $\\vec{w}$ : −3.',
    },
    {
      id: 'v-pb-oppose',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-mixte', 't-echange'] },
      enonce: 'Que vaut [$\\vec{u}$, $\\vec{v}$, −$\\vec{w}$] ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'oppose-calcul', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['oppose'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un vecteur opposé : −3.',
    },
    {
      id: 'v-pb-circulaire',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-mixte', 't-oppose'] },
      enonce: 'Que vaut [$\\vec{v}$, $\\vec{w}$, $\\vec{u}$] ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'circulaire-calcul', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '-3' }, hypotheses: ['echange'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Permutation circulaire : 3.',
    },

    // ─── Transferts ───
    {
      id: 't-echange',
      enonce: 'La base ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est directe. La base ($\\vec{u}$, $\\vec{w}$, $\\vec{v}$) est :',
      format: { kind: 'choix', choix: ['indirecte', 'directe'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'echange', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un échange : indirecte.',
    },
    {
      id: 't-oppose',
      enonce: 'La base ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est directe. La base ($\\vec{u}$, −$\\vec{v}$, $\\vec{w}$) est :',
      format: { kind: 'choix', choix: ['indirecte', 'directe'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'oppose', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oppose'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un vecteur opposé : l’orientation change.',
    },

    // ─── Sondes ───
    {
      id: 's-echange',
      enonce: 'Une permutation circulaire de trois vecteurs revient à faire :',
      format: { kind: 'choix', choix: ['deux échanges', 'un seul échange'], bonne: 0 },
      sonde: { hypothese: 'echange', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : l’orientation est conservée.',
      retourFaux: 'Deux échanges : les deux changements de signe se compensent.',
    },
    {
      id: 's-oppose',
      enonce: 'Remplacer un des trois vecteurs par son opposé change-t-il l’orientation ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'oppose', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Oui : le produit mixte change de signe.',
    },
  ],
};

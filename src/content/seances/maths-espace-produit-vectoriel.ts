import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Géométrie de l'espace, sous-chapitre « Produit vectoriel » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Coordonnées (yz′ − zy′ ; zx′ − xz′ ; xy′ − yx′) ; orthogonal à →u et →v ;
 * nul si et seulement si colinéaires ; antisymétrie ; ‖→u ∧ →v‖ = ‖→u‖‖→v‖|sin θ|.
 * Erreurs suivies : signe de la deuxième coordonnée ; produit vectoriel pris pour commutatif.
 * Vérifications : src/tutor/espace.test.ts (produits recalculés, orthogonalité, Lagrange ‖u∧v‖² = ‖u‖²‖v‖² − (u·v)²).
 */

const FV: Figure = {
  description: 'Deux vecteurs u et vecteur v issus de O, dessinés dans un plan horizontal vu en perspective, et le vecteur u ∧ vecteur v, vertical : il est orthogonal à vecteur u et à vecteur v, et (vecteur u, vecteur v, vecteur u ∧ vecteur v) est directe.',
  cadre: { x: [-1.6, 2.2], y: [-1.4, 2] },
  orthonorme: true,
  elements: [
    { k: 'polygone', sommets: [[0, 0], [-0.9, -0.8], [0.7, -0.8], [1.6, 0]], ton: 'gris' },
    { k: 'vecteur', de: [0, 0], a: [-0.9, -0.8], nom: '→u', ton: 'principal' },
    { k: 'vecteur', de: [0, 0], a: [1.6, 0], nom: '→v', ton: 'principal' },
    { k: 'vecteur', de: [0, 0], a: [0, 1.6], nom: '→u ∧ →v', ton: 'accent' },
    { k: 'point', en: [0, 0], nom: 'O' },
  ],
};

export const SEANCE_MATHS_ESPACE_PRODUIT_VECTORIEL: Seance = {
  id: 'seance-maths-espace-produit-vectoriel',
  titre: 'Le produit vectoriel',
  subjectId: 'maths',
  objectif: 'Calculer un produit vectoriel en coordonnées et utiliser ses propriétés.',
  chapterId: 'geometrie-espace',
  notions: ['produit-vectoriel'],
  competencyId: 'maths.espace.plan',
  sousChapitre: 'maths/geometrie-espace/produit-vectoriel',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-colineaires': ['v-colineaires'],
    'q-orthogonal': ['v-orthogonal'],
    'q-antisym': ['v-antisym'],
    'q-pb-x': ['v-pb-x'],
    'q-pb-y': ['v-pb-y'],
    'q-pb-vu': ['v-pb-vu'],
    'q-pb-norme': ['v-pb-norme'],
  },
  limite: 'Le calcul complet se pose sur papier : ici on demande une coordonnée à la fois.',

  deroule: [
    { kind: 'explication', id: 'e-produit' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-colineaires' },
    { kind: 'question', id: 'q-orthogonal' },
    { kind: 'question', id: 'q-antisym' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-pb-x' },
    { kind: 'question', id: 'q-pb-y' },
    { kind: 'question', id: 'q-pb-vu' },
    { kind: 'question', id: 'q-pb-norme' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'Deux vecteurs', texte: 'Dans un repère orthonormé direct : $\\vec{u}$(1 ; 2 ; 3) et $\\vec{v}$(0 ; 1 ; −1).' },
    { id: 'c-b', titre: 'Deux autres vecteurs', texte: 'Dans un repère orthonormé direct : $\\vec{u}$(2 ; 0 ; 1) et $\\vec{v}$(1 ; 3 ; −1).' },
  ],

  explications: [
    {
      id: 'e-produit',
      titre: 'Ce qu’est le produit vectoriel',
      approches: [
        {
          titre: 'La définition géométrique',
          texte: '$\\vec{u}$ ∧ $\\vec{v}$ est le vecteur :\n• orthogonal à $\\vec{u}$ et à $\\vec{v}$ ;\n• tel que ($\\vec{u}$, $\\vec{v}$, $\\vec{u}$ ∧ $\\vec{v}$) soit directe ;\n• de norme ‖$\\vec{u}$‖ · ‖$\\vec{v}$‖ · |sin θ|.\n\nIl est nul si et seulement si $\\vec{u}$ et $\\vec{v}$ sont colinéaires.',
          figure: FV,
        },
        {
          titre: 'L’antisymétrie',
          texte: '$\\vec{v}$ ∧ $\\vec{u}$ = −($\\vec{u}$ ∧ $\\vec{v}$) : échanger les vecteurs change le sens du résultat (l’orientation de la base change).\n\nLe produit vectoriel n’est donc pas commutatif.',
        },
      ],
      exemple: { enonce: '$\\vec{i}$ ∧ $\\vec{j}$.', etapes: ['Orthogonal à $\\vec{i}$ et $\\vec{j}$, de norme 1, base directe.', '$\\vec{i}$ ∧ $\\vec{j}$ = $\\vec{k}$, et $\\vec{j}$ ∧ $\\vec{i}$ = −$\\vec{k}$.'] },
    },
    {
      id: 'e-calcul',
      titre: 'Calculer en coordonnées',
      approches: [
        {
          titre: 'La formule',
          texte: 'Pour $\\vec{u}$(x ; y ; z) et $\\vec{v}$(x′ ; y′ ; z′) :\n$\\vec{u}$ ∧ $\\vec{v}$ = (yz′ − zy′ ; zx′ − xz′ ; xy′ − yx′).\n\nPour chaque coordonnée, on cache la ligne correspondante et on fait un « produit en croix ».',
        },
        {
          titre: 'Le contrôle',
          texte: 'Le résultat $\\vec{w}$ doit vérifier $\\vec{w}$·$\\vec{u}$ = 0 et $\\vec{w}$·$\\vec{v}$ = 0. Si un de ces produits scalaires n’est pas nul, il y a une erreur, souvent de signe sur la deuxième coordonnée.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$(1 ; 0 ; 0), $\\vec{v}$(0 ; 1 ; 0).', etapes: ['(0 × 0 − 0 × 1 ; 0 × 0 − 1 × 0 ; 1 × 1 − 0 × 0).', '= (0 ; 0 ; 1) : c’est $\\vec{k}$.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Formule',
          texte: '$\\vec{u}$ ∧ $\\vec{v}$ = (yz′ − zy′ ; zx′ − xz′ ; xy′ − yx′). Contrôle : produit scalaire nul avec $\\vec{u}$ et $\\vec{v}$.',
        },
        {
          titre: 'Propriétés',
          texte: 'Nul ⇔ colinéaires. $\\vec{v}$ ∧ $\\vec{u}$ = −($\\vec{u}$ ∧ $\\vec{v}$). Norme : ‖$\\vec{u}$‖‖$\\vec{v}$‖|sin θ|.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$(1 ; 1 ; 0), $\\vec{v}$(1 ; −1 ; 0).', etapes: ['$\\vec{u}$ ∧ $\\vec{v}$ = (0 ; 0 ; −2).', 'Orthogonal à $\\vec{u}$ et $\\vec{v}$.'] },
    },
    {
      id: 'x-milieu',
      titre: 'La deuxième coordonnée',
      approches: [
        {
          titre: 'Le piège',
          texte: 'La deuxième coordonnée est zx′ − xz′, et non xz′ − zx′. Les coordonnées suivent un cycle : x → y → z → x.\n\nPremière : y et z. Deuxième : z et x. Troisième : x et y.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Avec $\\vec{u}$(1 ; 2 ; 3), $\\vec{v}$(0 ; 1 ; −1) : (−5 ; 1 ; 1) vérifie −5 + 2 + 3 = 0. Avec −1 au milieu, on trouverait −5 − 2 + 3 ≠ 0.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$(1 ; 0 ; 2), $\\vec{v}$(3 ; 1 ; 0).', etapes: ['Deuxième coordonnée : zx′ − xz′ = 2 × 3 − 1 × 0 = 6.'] },
    },
    {
      id: 'x-antisym',
      titre: 'Le produit vectoriel n’est pas commutatif',
      approches: [
        {
          titre: 'L’orientation',
          texte: '($\\vec{u}$, $\\vec{v}$, $\\vec{u}$ ∧ $\\vec{v}$) est directe. Si $\\vec{v}$ ∧ $\\vec{u}$ était égal à $\\vec{u}$ ∧ $\\vec{v}$, la base ($\\vec{v}$, $\\vec{u}$, $\\vec{u}$ ∧ $\\vec{v}$) serait directe aussi, alors qu’un échange change l’orientation.',
        },
        {
          titre: 'Le calcul',
          texte: 'Échanger $\\vec{u}$ et $\\vec{v}$ échange les deux termes de chaque coordonnée : yz′ − zy′ devient y′z − z′y, son opposé.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$ ∧ $\\vec{v}$ = (2 ; −1 ; 3).', etapes: ['$\\vec{v}$ ∧ $\\vec{u}$ = (−2 ; 1 ; −3).'] },
    },
  ],

  hypotheses: [
    { id: 'milieu', erreurId: 'maths.espace.vectoriel-signe-milieu', libelle: 'tu as peut-être calculé la deuxième coordonnée avec le mauvais signe', sondes: ['s-milieu'], explication: 'x-milieu', transferts: ['t-milieu'] },
    { id: 'antisym', erreurId: 'maths.espace.vectoriel-commutatif', libelle: 'tu as peut-être pensé que $\\vec{v}$ ∧ $\\vec{u}$ = $\\vec{u}$ ∧ $\\vec{v}$', sondes: ['s-antisym'], explication: 'x-antisym', transferts: ['t-antisym'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-colineaires', 'v-formule'] },
      enonce: 'Pour $\\vec{u}$(x ; y ; z) et $\\vec{v}$(x′ ; y′ ; z′), la deuxième coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ est :',
      format: { kind: 'choix', choix: ['zx′ − xz′', 'xz′ − zx′', 'yy′', 'xx′ + zz′'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'deuxieme' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : cycle z, x.',
      retourFaux: 'Deuxième coordonnée : zx′ − xz′.',
    },
    {
      id: 'q-colineaires',
      accompagnement: { nouveauxCas: ['v-formule', 'v-colineaires'] },
      enonce: '$\\vec{u}$ ∧ $\\vec{v}$ = $\\vec{0}$ si et seulement si :',
      format: { kind: 'choix', choix: ['$\\vec{u}$ et $\\vec{v}$ sont colinéaires', '$\\vec{u}$ et $\\vec{v}$ sont orthogonaux', '$\\vec{u}$·$\\vec{v}$ = 0', '‖$\\vec{u}$‖ = ‖$\\vec{v}$‖'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'colineaire', contexte: 'propriete' } },
      retourJuste: 'Oui : sin θ = 0.',
      retourFaux: '‖$\\vec{u}$ ∧ $\\vec{v}$‖ = ‖$\\vec{u}$‖‖$\\vec{v}$‖|sin θ| est nul quand $\\vec{u}$ et $\\vec{v}$ sont colinéaires.',
    },
    {
      id: 'q-orthogonal',
      accompagnement: { nouveauxCas: ['v-antisym', 'v-orthogonal'] },
      enonce: 'Le vecteur $\\vec{u}$ ∧ $\\vec{v}$ est :',
      format: { kind: 'choix', choix: ['orthogonal à $\\vec{u}$ et à $\\vec{v}$', 'colinéaire à $\\vec{u}$', 'égal à $\\vec{u}$ + $\\vec{v}$', 'de norme ‖$\\vec{u}$‖ + ‖$\\vec{v}$‖'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'orthogonal', contexte: 'definition' } },
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{u}$ ∧ $\\vec{v}$ est orthogonal à $\\vec{u}$ et à $\\vec{v}$.',
    },
    {
      id: 'q-antisym',
      accompagnement: { nouveauxCas: ['v-orthogonal', 'v-antisym'] },
      enonce: 'Si $\\vec{u}$ ∧ $\\vec{v}$ = (2 ; −1 ; 3), alors $\\vec{v}$ ∧ $\\vec{u}$ = :',
      format: { kind: 'choix', choix: ['(−2 ; 1 ; −3)', '(2 ; −1 ; 3)', '(3 ; −1 ; 2)', '(0 ; 0 ; 0)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'antisym', contexte: 'numerique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['antisym'] }],
      retourJuste: 'Oui : l’opposé.',
      retourFaux: '$\\vec{v}$ ∧ $\\vec{u}$ = −($\\vec{u}$ ∧ $\\vec{v}$).',
    },
    {
      id: 'q-pb-x',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-norme', 'v-pb-x'] },
      enonce: 'Quelle est la première coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ ?',
      format: { kind: 'nombre', attendu: '-5' },
      evaluation: { niveau: 'application', situation: { capacite: 'composante-x', contexte: 'a' } },
      retourJuste: 'Oui : 2 × (−1) − 3 × 1.',
      retourFaux: 'yz′ − zy′ = 2 × (−1) − 3 × 1 = −5.',
    },
    {
      id: 'q-pb-y',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-y'] },
      enonce: 'Quelle est la deuxième coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'composante-y', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : 3 × 0 − 1 × (−1).',
      retourFaux: 'zx′ − xz′ = 3 × 0 − 1 × (−1) = 1.',
    },
    {
      id: 'q-pb-vu',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-vu'] },
      enonce: 'Quelle est la deuxième coordonnée de $\\vec{v}$ ∧ $\\vec{u}$ ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'composante-vu', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['antisym', 'milieu'] }],
      retourJuste: 'Oui : l’opposé de celle de $\\vec{u}$ ∧ $\\vec{v}$.',
      retourFaux: '$\\vec{v}$ ∧ $\\vec{u}$ = −($\\vec{u}$ ∧ $\\vec{v}$) = (5 ; −1 ; −1).',
    },
    {
      id: 'q-pb-norme',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-norme'] },
      enonce: 'Calcule ‖$\\vec{u}$ ∧ $\\vec{v}$‖² (le carré de la norme).',
      format: { kind: 'nombre', attendu: '27' },
      evaluation: { niveau: 'application', situation: { capacite: 'norme', contexte: 'a' } },
      retourJuste: 'Oui : 25 + 1 + 1.',
      retourFaux: '$\\vec{u}$ ∧ $\\vec{v}$ = (−5 ; 1 ; 1), donc ‖$\\vec{u}$ ∧ $\\vec{v}$‖² = 25 + 1 + 1 = 27.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-colineaires', 't-milieu'] },
      enonce: 'Pour $\\vec{u}$(x ; y ; z) et $\\vec{v}$(x′ ; y′ ; z′), la troisième coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ est :',
      format: { kind: 'choix', choix: ['xy′ − yx′', 'yx′ − xy′', 'zz′', 'xx′ + yy′'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'troisieme' } },
      retourJuste: 'Oui : cycle x, y.',
      retourFaux: 'Troisième coordonnée : xy′ − yx′.',
    },
    {
      id: 'v-colineaires',
      accompagnement: { nouveauxCas: ['v-formule', 't-antisym'] },
      enonce: 'Pour $\\vec{u}$(1 ; −2 ; 3) et $\\vec{v}$(−2 ; 4 ; −6), $\\vec{u}$ ∧ $\\vec{v}$ est :',
      format: { kind: 'choix', choix: ['le vecteur nul', 'un vecteur non nul orthogonal à $\\vec{u}$', 'égal à $\\vec{u}$', 'égal à $\\vec{v}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'colineaire', contexte: 'numerique' } },
      retourJuste: 'Oui : $\\vec{v}$ = −2$\\vec{u}$.',
      retourFaux: '$\\vec{v}$ = −2$\\vec{u}$ : les vecteurs sont colinéaires, le produit vectoriel est nul.',
    },
    {
      id: 'v-orthogonal',
      accompagnement: { nouveauxCas: ['v-antisym', 't-milieu'] },
      enonce: 'On note $\\vec{w}$ = $\\vec{u}$ ∧ $\\vec{v}$. Que vaut $\\vec{w}$·$\\vec{v}$ ?',
      format: { kind: 'choix', choix: ['0', '‖$\\vec{v}$‖²', '‖$\\vec{u}$‖ ‖$\\vec{v}$‖', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'orthogonal', contexte: 'scalaire' } },
      retourJuste: 'Oui : $\\vec{w}$ est orthogonal à $\\vec{v}$.',
      retourFaux: '$\\vec{w}$ est orthogonal à $\\vec{v}$ : $\\vec{w}$·$\\vec{v}$ = 0.',
    },
    {
      id: 'v-antisym',
      accompagnement: { nouveauxCas: ['v-orthogonal', 't-antisym'] },
      enonce: 'Pour tous vecteurs $\\vec{u}$ et $\\vec{v}$, $\\vec{v}$ ∧ $\\vec{u}$ = :',
      format: { kind: 'choix', choix: ['−($\\vec{u}$ ∧ $\\vec{v}$)', '$\\vec{u}$ ∧ $\\vec{v}$', '$\\vec{0}$', '$\\vec{u}$·$\\vec{v}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'antisym', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['antisym'] }],
      retourJuste: 'Oui : antisymétrie.',
      retourFaux: 'Le produit vectoriel est antisymétrique : $\\vec{v}$ ∧ $\\vec{u}$ = −($\\vec{u}$ ∧ $\\vec{v}$).',
    },
    {
      id: 'v-pb-x',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-norme', 't-milieu'] },
      enonce: 'Quelle est la première coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'composante-x', contexte: 'b' } },
      retourJuste: 'Oui : 0 × (−1) − 1 × 3.',
      retourFaux: 'yz′ − zy′ = 0 × (−1) − 1 × 3 = −3.',
    },
    {
      id: 'v-pb-y',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-antisym'] },
      enonce: 'Quelle est la deuxième coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'composante-y', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '-3' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : 1 × 1 − 2 × (−1).',
      retourFaux: 'zx′ − xz′ = 1 × 1 − 2 × (−1) = 3.',
    },
    {
      id: 'v-pb-vu',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-milieu'] },
      enonce: 'Quelle est la deuxième coordonnée de $\\vec{v}$ ∧ $\\vec{u}$ ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'composante-vu', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['antisym', 'milieu'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{v}$ ∧ $\\vec{u}$ = −($\\vec{u}$ ∧ $\\vec{v}$) = (3 ; −3 ; −6).',
    },
    {
      id: 'v-pb-norme',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-antisym'] },
      enonce: 'Calcule ‖$\\vec{u}$ ∧ $\\vec{v}$‖² (le carré de la norme).',
      format: { kind: 'nombre', attendu: '54' },
      evaluation: { niveau: 'application', situation: { capacite: 'norme', contexte: 'b' } },
      retourJuste: 'Oui : 9 + 9 + 36.',
      retourFaux: '$\\vec{u}$ ∧ $\\vec{v}$ = (−3 ; 3 ; 6), donc 9 + 9 + 36 = 54.',
    },

    // ─── Transferts ───
    {
      id: 't-milieu',
      enonce: 'Pour $\\vec{u}$(1 ; 0 ; 2) et $\\vec{v}$(3 ; 1 ; 0), la deuxième coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ est :',
      format: { kind: 'choix', choix: ['6', '−6'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'composante-y', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : 2 × 3 − 1 × 0.',
      retourFaux: 'zx′ − xz′ = 2 × 3 − 1 × 0 = 6.',
    },
    {
      id: 't-antisym',
      enonce: 'Si $\\vec{u}$ ∧ $\\vec{v}$ = (3 ; −1 ; 2), alors $\\vec{v}$ ∧ $\\vec{u}$ = :',
      format: { kind: 'choix', choix: ['(−3 ; 1 ; −2)', '(3 ; −1 ; 2)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'antisym', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['antisym'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’opposé : (−3 ; 1 ; −2).',
    },

    // ─── Sondes ───
    {
      id: 's-milieu',
      enonce: 'La deuxième coordonnée de $\\vec{u}$ ∧ $\\vec{v}$ est :',
      format: { kind: 'choix', choix: ['zx′ − xz′', 'xz′ − zx′'], bonne: 0 },
      sonde: { hypothese: 'milieu', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'C’est zx′ − xz′ (cycle z, x).',
    },
    {
      id: 's-antisym',
      enonce: '$\\vec{u}$ ∧ $\\vec{v}$ et $\\vec{v}$ ∧ $\\vec{u}$ sont :',
      format: { kind: 'choix', choix: ['opposés', 'égaux'], bonne: 0 },
      sonde: { hypothese: 'antisym', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Opposés : $\\vec{v}$ ∧ $\\vec{u}$ = −($\\vec{u}$ ∧ $\\vec{v}$).',
    },
  ],
};

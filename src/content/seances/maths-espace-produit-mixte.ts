import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Géométrie de l'espace, sous-chapitre « Produit mixte » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. [→u, →v, →w] = (→u ∧ →v)·→w est un RÉEL ; nul si et seulement si les
 * vecteurs sont coplanaires ; sa valeur absolue est le volume du parallélépipède ; signe = orientation
 * (sous-chapitre précédent) ; recherche d'un paramètre de coplanarité.
 * Erreurs suivies : produit mixte pris pour un vecteur ; produit mixte nul confondu avec l'orthogonalité.
 * Vérifications : src/tutor/espace.test.ts (déterminants recalculés, combinaisons linéaires vérifiées).
 */

const FM: Figure = {
  description: 'Parallélépipède construit sur trois vecteurs u, vecteur v, vecteur w issus de O, dessiné en perspective. Son volume est |[vecteur u, vecteur v, vecteur w]| ; si vecteur w était dans le plan de vecteur u et vecteur v, le parallélépipède serait aplati et son volume nul.',
  cadre: { x: [-0.5, 3], y: [-0.4, 2.4] },
  orthonorme: true,
  elements: [
    { k: 'polygone', sommets: [[0, 0], [1.6, 0], [2.3, 0.6], [0.7, 0.6]], ton: 'gris' },
    { k: 'polygone', sommets: [[0.2, 1.3], [1.8, 1.3], [2.5, 1.9], [0.9, 1.9]], ton: 'gris' },
    { k: 'segment', de: [1.6, 0], a: [1.8, 1.3] },
    { k: 'segment', de: [2.3, 0.6], a: [2.5, 1.9] },
    { k: 'segment', de: [0.7, 0.6], a: [0.9, 1.9], pointille: true },
    { k: 'vecteur', de: [0, 0], a: [1.6, 0], nom: '→u', ton: 'principal' },
    { k: 'vecteur', de: [0, 0], a: [0.7, 0.6], nom: '→v', ton: 'principal' },
    { k: 'vecteur', de: [0, 0], a: [0.2, 1.3], nom: '→w', ton: 'accent' },
    { k: 'point', en: [0, 0], nom: 'O' },
  ],
};

export const SEANCE_MATHS_ESPACE_PRODUIT_MIXTE: Seance = {
  id: 'seance-maths-espace-produit-mixte',
  titre: 'Le produit mixte',
  subjectId: 'maths',
  objectif: 'Calculer un produit mixte et l’utiliser pour tester la coplanarité.',
  objectifs: [
    'Calculer un produit mixte.',
    'L’interpréter : volume, coplanarité, orientation.',
    'Trouver un paramètre de coplanarité.',
  ],
  chapterId: 'geometrie-espace',
  notions: ['produit-vectoriel'],
  competencyId: 'maths.espace.plan',
  sousChapitre: 'maths/geometrie-espace/produit-mixte',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-nature': ['v-nature'],
    'q-coplanaire': ['v-coplanaire'],
    'q-ortho': ['v-ortho'],
    'q-pb-calcul': ['v-pb-calcul'],
    'q-pb-m': ['v-pb-m'],
    'q-pb-base': ['v-pb-base'],
    'q-pb-combinaison': ['v-pb-combinaison'],
  },
  limite: 'Le calcul du produit vectoriel intermédiaire se fait sur papier : seul le résultat est demandé.',

  deroule: [
    { kind: 'explication', id: 'e-mixte' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-nature' },
    { kind: 'question', id: 'q-coplanaire' },
    { kind: 'question', id: 'q-ortho' },
    { kind: 'explication', id: 'e-parametre' },
    { kind: 'question', id: 'q-pb-calcul' },
    { kind: 'question', id: 'q-pb-m' },
    { kind: 'question', id: 'q-pb-base' },
    { kind: 'question', id: 'q-pb-combinaison' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-m', titre: 'Trois vecteurs et un paramètre', texte: 'Dans un repère orthonormé direct : $\\vec{u}$(1 ; 0 ; 1), $\\vec{v}$(0 ; 1 ; 1) et $\\vec{w}$(1 ; 1 ; m), où m est un réel. On a $\\vec{u}$ ∧ $\\vec{v}$ = (−1 ; −1 ; 1).' },
    { id: 'c-n', titre: 'Trois autres vecteurs', texte: 'Dans un repère orthonormé direct : $\\vec{u}$(1 ; 2 ; 0), $\\vec{v}$(0 ; 1 ; 1) et $\\vec{w}$(2 ; m ; 1), où m est un réel. On a $\\vec{u}$ ∧ $\\vec{v}$ = (2 ; −1 ; 1).' },
  ],

  explications: [
    {
      id: 'e-mixte',
      titre: 'Un nombre qui mesure un volume',
      approches: [
        {
          titre: 'Définition et interprétation',
          texte: 'Le produit mixte de $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ est le RÉEL [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = ($\\vec{u}$ ∧ $\\vec{v}$)·$\\vec{w}$ : un produit vectoriel, puis un produit scalaire.\n\nSa valeur absolue est le volume du parallélépipède construit sur les trois vecteurs.\n\n[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 0 si et seulement si les trois vecteurs sont coplanaires (le parallélépipède est aplati). Des vecteurs non nuls deux à deux orthogonaux ne sont jamais coplanaires.\nPositif : base directe ; négatif : base indirecte.',
          figure: FM,
        },
        {
          titre: 'Plus simplement',
          texte: 'Trois vecteurs forment une « boîte ». Le produit mixte donne son volume (avec un signe). Si la boîte est plate, le volume est nul : les vecteurs sont dans un même plan.',
        },
      ],
      exemple: { enonce: '[$\\vec{i}$, $\\vec{j}$, $\\vec{k}$].', etapes: ['$\\vec{i}$ ∧ $\\vec{j}$ = $\\vec{k}$.', '$\\vec{k}$·$\\vec{k}$ = 1.', 'Le produit mixte vaut 1 : le cube unité a pour volume 1, et la base est directe.'] },
    },
    {
      id: 'e-parametre',
      titre: 'Trouver le paramètre de coplanarité',
      approches: [
        {
          titre: 'La méthode, et la vérification',
          texte: '1. Calculer $\\vec{u}$ ∧ $\\vec{v}$ (sans paramètre si possible).\n2. Faire le produit scalaire avec $\\vec{w}$ : on obtient une expression en m.\n3. Résoudre « expression = 0 ».\n\nVérification : pour la valeur trouvée, $\\vec{w}$ doit s’écrire a$\\vec{u}$ + b$\\vec{v}$. On cherche a et b avec deux coordonnées, et on contrôle la troisième.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On calcule le volume de la boîte en fonction de m, et on cherche quand il s’annule.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$ ∧ $\\vec{v}$ = (−1 ; −1 ; 1), $\\vec{w}$(1 ; 1 ; m).', etapes: ['[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = (−1) × 1 + (−1) × 1 + 1 × m = m − 2.', 'Coplanaires quand m − 2 = 0 : m = 2.', 'Pour m = 3, il vaut 1 > 0 : base directe.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Calcul',
          texte: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = ($\\vec{u}$ ∧ $\\vec{v}$)·$\\vec{w}$, un réel. Volume du parallélépipède : |[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$]|.',
        },
        {
          titre: 'Interprétation',
          texte: 'Nul : coplanaires. Positif : base directe. Négatif : base indirecte.',
        },
      ],
      exemple: { enonce: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = m − 2, m = 3.', etapes: ['1 > 0 : base directe.'] },
    },
    {
      id: 'x-vecteur',
      titre: 'Le produit mixte est un nombre',
      approches: [
        {
          titre: 'Deux étapes',
          texte: '$\\vec{u}$ ∧ $\\vec{v}$ est un vecteur ; son produit SCALAIRE avec $\\vec{w}$ est un nombre. Le produit mixte est donc un réel, jamais un vecteur.\n\nIl ne faut pas confondre avec ($\\vec{u}$ ∧ $\\vec{v}$) ∧ $\\vec{w}$, qui est un vecteur, ni avec ($\\vec{u}$·$\\vec{v}$)$\\vec{w}$.',
        },
        {
          titre: 'Le sens',
          texte: 'Un volume est un nombre : c’est ce que mesure |[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$]|.',
        },
      ],
      exemple: { enonce: '[$\\vec{i}$, $\\vec{j}$, $\\vec{k}$].', etapes: ['= $\\vec{k}$·$\\vec{k}$ = 1, un nombre (pas $\\vec{k}$).'] },
    },
    {
      id: 'x-orthogonaux',
      titre: 'Nul ne veut pas dire orthogonal',
      approches: [
        {
          titre: 'Ne pas confondre',
          texte: 'Produit SCALAIRE nul : deux vecteurs orthogonaux.\nProduit MIXTE nul : trois vecteurs coplanaires.\n\nLes vecteurs $\\vec{i}$, $\\vec{j}$, $\\vec{k}$ sont deux à deux orthogonaux, et [$\\vec{i}$, $\\vec{j}$, $\\vec{k}$] = 1 ≠ 0.',
        },
        {
          titre: 'Exemple',
          texte: '$\\vec{i}$, $\\vec{j}$ et $\\vec{i}$ + $\\vec{j}$ sont coplanaires (dans le plan (xOy)) : [$\\vec{i}$, $\\vec{j}$, $\\vec{i}$ + $\\vec{j}$] = $\\vec{k}$·($\\vec{i}$ + $\\vec{j}$) = 0, alors que $\\vec{i}$ et $\\vec{j}$ sont orthogonaux.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$ ⟂ $\\vec{v}$ ⟂ $\\vec{w}$ ⟂ $\\vec{u}$, non nuls.', etapes: ['Ils forment une base.', 'Produit mixte non nul.'] },
    },
  ],

  hypotheses: [
    { id: 'vecteur', erreurId: 'maths.espace.mixte-vecteur', libelle: 'tu as peut-être pris le produit mixte pour un vecteur', sondes: ['s-vecteur'], explication: 'x-vecteur', transferts: ['t-vecteur'] },
    { id: 'orthogonaux', erreurId: 'maths.espace.mixte-orthogonalite', libelle: 'tu as peut-être confondu produit mixte nul et vecteurs orthogonaux', sondes: ['s-orthogonaux'], explication: 'x-orthogonaux', transferts: ['t-orthogonaux'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-nature', 'v-definition'] },
      enonce: 'Le produit mixte [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] est égal à :',
      format: { kind: 'choix', choix: ['($\\vec{u}$ ∧ $\\vec{v}$)·$\\vec{w}$', '($\\vec{u}$·$\\vec{v}$)$\\vec{w}$', '($\\vec{u}$ ∧ $\\vec{v}$) ∧ $\\vec{w}$', '($\\vec{u}$·$\\vec{v}$)($\\vec{v}$·$\\vec{w}$)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vecteur'] }, { si: { choix: 2 }, hypotheses: ['vecteur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '(u·v) est un nombre : multiplier w par lui donne un vecteur, pas le produit mixte.' },
        { si: { choix: 2 }, texte: 'Deux produits vectoriels donnent un vecteur. Le produit mixte finit par un produit SCALAIRE.' },
        { si: { choix: 3 }, texte: 'Il faut un produit vectoriel puis un scalaire : (u ∧ v)·w.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = ($\\vec{u}$ ∧ $\\vec{v}$)·$\\vec{w}$.',
    },
    {
      id: 'q-nature',
      accompagnement: { nouveauxCas: ['v-definition', 'v-nature'] },
      enonce: 'Le produit mixte de trois vecteurs est :',
      format: { kind: 'choix', choix: ['un nombre réel', 'un vecteur', 'une droite', 'un angle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nature', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vecteur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le dernier calcul est un produit scalaire : le résultat est un nombre.' },
        { si: { choix: 2 }, texte: 'C’est un nombre (un volume avec signe), pas une droite.' },
        { si: { choix: 3 }, texte: 'C’est un volume avec signe, pas un angle.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un produit scalaire donne un réel.',
    },
    {
      id: 'q-coplanaire',
      accompagnement: { nouveauxCas: ['v-ortho', 'v-coplanaire'] },
      enonce: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 0 si et seulement si :',
      format: { kind: 'choix', choix: ['$\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont coplanaires', '$\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont deux à deux orthogonaux', '$\\vec{u}$, $\\vec{v}$, $\\vec{w}$ ont la même norme', '($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est directe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'coplanaire', contexte: 'propriete' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['orthogonaux'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux à deux orthogonaux, c’est le contraire : la boîte est un vrai pavé, volume non nul.' },
        { si: { choix: 2 }, texte: 'Les normes ne décident pas : il faut que la boîte soit plate.' },
        { si: { choix: 3 }, texte: 'Directe correspond à un produit mixte POSITIF.' },
      ],
      retourJuste: 'Oui : volume nul.',
      retourFaux: 'Produit mixte nul : parallélépipède aplati, vecteurs coplanaires.',
    },
    {
      id: 'q-ortho',
      accompagnement: { nouveauxCas: ['v-coplanaire', 'v-ortho'] },
      enonce: '$\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont non nuls et deux à deux orthogonaux. Leur produit mixte est :',
      format: { kind: 'choix', choix: ['non nul', 'nul', 'toujours égal à 1', 'un vecteur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ortho', contexte: 'orthogonaux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['orthogonaux'] }, { si: { choix: 3 }, hypotheses: ['vecteur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Trois vecteurs non nuls deux à deux orthogonaux forment un vrai pavé : volume non nul.' },
        { si: { choix: 2 }, texte: 'Il vaut 1 seulement si les vecteurs sont unitaires et la base directe.' },
        { si: { choix: 3 }, texte: 'Le produit mixte est un nombre.' },
      ],
      retourJuste: 'Oui : ils forment une base.',
      retourFaux: 'Deux à deux orthogonaux et non nuls : non coplanaires, donc produit mixte non nul.',
    },
    {
      id: 'q-pb-calcul',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-base', 'v-pb-calcul'] },
      enonce: 'Pour m = 0, que vaut [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'm' } },
      retourJuste: 'Oui : −1 − 1 + 0.',
      retourFaux: '(−1 ; −1 ; 1)·(1 ; 1 ; 0) = −2.',
    },
    {
      id: 'q-pb-m',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-calcul', 'v-pb-m'] },
      enonce: 'Pour quelle valeur de m les vecteurs $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont-ils coplanaires ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametre', contexte: 'm' } },
      retourJuste: 'Oui : m − 2 = 0.',
      retourFaux: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = m − 2, nul pour m = 2.',
    },
    {
      id: 'q-pb-base',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-calcul', 'v-pb-base'] },
      enonce: 'Pour m = 3, ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est :',
      format: { kind: 'choix', choix: ['une base directe', 'une base indirecte', 'pas une base', 'une base orthonormée'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'base', contexte: 'm' } },
      retourJuste: 'Oui : 3 − 2 = 1 > 0.',
      retourFaux: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 3 − 2 = 1 > 0 : base directe.',
    },
    {
      id: 'q-pb-combinaison',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-calcul', 'v-pb-combinaison'] },
      enonce: 'Pour m = 2, on a $\\vec{w}$ = a$\\vec{u}$ + b$\\vec{v}$. Que vaut a + b ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison', contexte: 'm' } },
      retourJuste: 'Oui : $\\vec{w}$ = $\\vec{u}$ + $\\vec{v}$.',
      retourFaux: 'x : a = 1 ; y : b = 1 ; z : 1 + 1 = 2 = m. Donc a + b = 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-nature', 't-vecteur'] },
      enonce: 'Laquelle de ces expressions est aussi égale à [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] ?',
      format: { kind: 'choix', choix: ['$\\vec{u}$·($\\vec{v}$ ∧ $\\vec{w}$)', '($\\vec{u}$ ∧ $\\vec{v}$) ∧ $\\vec{w}$', '($\\vec{u}$·$\\vec{v}$)$\\vec{w}$', '$\\vec{u}$ ∧ $\\vec{v}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'autre-ecriture' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vecteur'] }, { si: { choix: 3 }, hypotheses: ['vecteur'] }],
      retourJuste: 'Oui : [$\\vec{v}$, $\\vec{w}$, $\\vec{u}$] = ($\\vec{v}$ ∧ $\\vec{w}$)·$\\vec{u}$, par permutation circulaire.',
      retourFaux: 'Par permutation circulaire : [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = [$\\vec{v}$, $\\vec{w}$, $\\vec{u}$] = $\\vec{u}$·($\\vec{v}$ ∧ $\\vec{w}$).',
    },
    {
      id: 'v-nature',
      accompagnement: { nouveauxCas: ['v-definition', 't-orthogonaux'] },
      enonce: '[$\\vec{i}$, $\\vec{j}$, $\\vec{k}$] vaut :',
      format: { kind: 'choix', choix: ['1', '$\\vec{k}$', '0', '3'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nature', contexte: 'base-canonique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vecteur'] }, { si: { choix: 2 }, hypotheses: ['orthogonaux'] }],
      retourJuste: 'Oui : $\\vec{k}$·$\\vec{k}$ = 1.',
      retourFaux: '$\\vec{i}$ ∧ $\\vec{j}$ = $\\vec{k}$, puis $\\vec{k}$·$\\vec{k}$ = 1.',
    },
    {
      id: 'v-coplanaire',
      accompagnement: { nouveauxCas: ['v-ortho', 't-vecteur'] },
      enonce: 'Si [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] ≠ 0, alors :',
      format: { kind: 'choix', choix: ['($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est une base de l’espace', '$\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont coplanaires', '$\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont colinéaires', '$\\vec{u}$·$\\vec{v}$ = 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'coplanaire', contexte: 'non-nul' } },
      retourJuste: 'Oui : non coplanaires.',
      retourFaux: 'Produit mixte non nul : les vecteurs ne sont pas coplanaires, ils forment une base.',
    },
    {
      id: 'v-ortho',
      accompagnement: { nouveauxCas: ['v-coplanaire', 't-orthogonaux'] },
      enonce: 'Que vaut [$\\vec{i}$, $\\vec{j}$, $\\vec{i}$ + $\\vec{j}$] ?',
      format: { kind: 'choix', choix: ['0, car les vecteurs sont coplanaires', '1, car $\\vec{i}$ et $\\vec{j}$ sont orthogonaux', '2', '$\\vec{k}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ortho', contexte: 'coplanaires' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['orthogonaux'] }, { si: { choix: 3 }, hypotheses: ['vecteur'] }],
      retourJuste: 'Oui : les trois sont dans le plan (xOy).',
      retourFaux: '$\\vec{k}$·($\\vec{i}$ + $\\vec{j}$) = 0 : coplanaires, même si $\\vec{i}$ ⟂ $\\vec{j}$.',
    },
    {
      id: 'v-pb-calcul',
      contexte: 'c-n',
      accompagnement: { nouveauxCas: ['v-pb-base', 't-vecteur'] },
      enonce: 'Pour m = 0, que vaut [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'n' } },
      retourJuste: 'Oui : 4 − 0 + 1.',
      retourFaux: '(2 ; −1 ; 1)·(2 ; 0 ; 1) = 4 + 0 + 1 = 5.',
    },
    {
      id: 'v-pb-m',
      contexte: 'c-n',
      accompagnement: { nouveauxCas: ['v-pb-calcul', 't-orthogonaux'] },
      enonce: 'Pour quelle valeur de m les vecteurs $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont-ils coplanaires ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametre', contexte: 'n' } },
      retourJuste: 'Oui : 5 − m = 0.',
      retourFaux: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 4 − m + 1 = 5 − m, nul pour m = 5.',
    },
    {
      id: 'v-pb-base',
      contexte: 'c-n',
      accompagnement: { nouveauxCas: ['v-pb-calcul', 't-vecteur'] },
      enonce: 'Pour m = 6, ($\\vec{u}$, $\\vec{v}$, $\\vec{w}$) est :',
      format: { kind: 'choix', choix: ['une base indirecte', 'une base directe', 'pas une base', 'une base orthonormée'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'base', contexte: 'n' } },
      retourJuste: 'Oui : 5 − 6 = −1 < 0.',
      retourFaux: '[$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = −1 < 0 : base indirecte.',
    },
    {
      id: 'v-pb-combinaison',
      contexte: 'c-n',
      accompagnement: { nouveauxCas: ['v-pb-calcul', 't-orthogonaux'] },
      enonce: 'Pour m = 5, on a $\\vec{w}$ = a$\\vec{u}$ + b$\\vec{v}$. Que vaut a + b ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison', contexte: 'n' } },
      retourJuste: 'Oui : $\\vec{w}$ = 2$\\vec{u}$ + $\\vec{v}$.',
      retourFaux: 'x : a = 2 ; z : b = 1 ; y : 4 + 1 = 5 = m. Donc a + b = 3.',
    },

    // ─── Transferts ───
    {
      id: 't-vecteur',
      enonce: 'Le résultat de ($\\vec{u}$ ∧ $\\vec{v}$)·$\\vec{w}$ est :',
      format: { kind: 'choix', choix: ['un nombre réel', 'un vecteur'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vecteur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le dernier produit est scalaire : un réel.',
    },
    {
      id: 't-orthogonaux',
      enonce: '$\\vec{u}$(2 ; 0 ; 0), $\\vec{v}$(0 ; 3 ; 0), $\\vec{w}$(0 ; 0 ; 1) sont deux à deux orthogonaux. Sont-ils coplanaires ?',
      format: { kind: 'choix', choix: ['Non : [$\\vec{u}$, $\\vec{v}$, $\\vec{w}$] = 6', 'Oui : ils sont orthogonaux'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ortho', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['orthogonaux'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{u}$ ∧ $\\vec{v}$ = (0 ; 0 ; 6), puis ·$\\vec{w}$ = 6 ≠ 0 : non coplanaires.',
    },

    // ─── Sondes ───
    {
      id: 's-vecteur',
      enonce: 'Le produit mixte est un :',
      format: { kind: 'choix', choix: ['réel', 'vecteur'], bonne: 0 },
      sonde: { hypothese: 'vecteur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un réel.',
    },
    {
      id: 's-orthogonaux',
      enonce: 'Un produit mixte nul signifie que les trois vecteurs sont :',
      format: { kind: 'choix', choix: ['coplanaires', 'orthogonaux'], bonne: 0 },
      sonde: { hypothese: 'orthogonaux', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Coplanaires.',
    },
  ],
};

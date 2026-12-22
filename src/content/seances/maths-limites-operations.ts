import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Limites et continuité, sous-chapitre « Opérations » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Les règles sur la somme, le produit, le quotient et la composée, la règle
 * des signes avec ±∞, le quotient par une quantité qui tend vers 0, et la reconnaissance des cas où les règles ne
 * concluent pas (formes indéterminées, traitées dans la séance suivante).
 * Erreurs suivies : prendre « a / 0 » pour 0 ; se tromper de signe dans un produit avec l’infini.
 * Vérifications : src/tutor/limites.test.ts.
 */

export const SEANCE_MATHS_LIMITES_OPERATIONS: Seance = {
  id: 'seance-maths-limites-operations',
  titre: 'Opérations sur les limites',
  subjectId: 'maths',
  objectif: 'Calculer la limite d’une somme, d’un produit, d’un quotient ou d’une composée, et reconnaître quand les règles ne permettent pas de conclure.',
  chapterId: 'limites',
  notions: ['limites'],
  competencyId: 'maths.limites.calcul',
  sousChapitre: 'maths/limites/operations',
  review: 'pending',
  variantes: {
    'q-somme': ['v-somme'],
    'q-produit': ['v-produit'],
    'q-quotient': ['v-quotient'],
    'q-fi': ['v-fi'],
    'q-composee': ['v-composee'],
    'q-calcul': ['v-calcul'],
    'q-pb-num': ['v-pb-num'],
    'q-pb-lim': ['v-pb-lim'],
  },
  limite: 'Les formes indéterminées sont seulement reconnues ici ; les techniques pour les lever sont dans la séance suivante.',

  deroule: [
    { kind: 'explication', id: 'e-regles' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'question', id: 'q-produit' },
    { kind: 'question', id: 'q-fi' },
    { kind: 'explication', id: 'e-quotient' },
    { kind: 'question', id: 'q-quotient' },
    { kind: 'question', id: 'q-composee' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-pb-num' },
    { kind: 'question', id: 'q-pb-lim' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-h', titre: 'La fonction h', texte: 'h est définie sur ℝ ∖ {1} par $h(x) = \\frac{2x + 1}{(x − 1)^{2}}$. On étudie h en 1.' },
    { id: 'c-k', titre: 'La fonction k', texte: 'k est définie sur ℝ ∖ {−2} par $k(x) = \\frac{x − 4}{(x + 2)^{2}}$. On étudie k en −2.' },
  ],

  explications: [
    {
      id: 'e-regles',
      titre: 'Somme et produit',
      approches: [
        {
          titre: 'Les règles',
          texte: 'Si les deux limites sont finies, on les ajoute ou on les multiplie.\n\nAvec l’infini : (+∞) + ℓ = +∞ ; (+∞) + (+∞) = +∞ ; un nombre non nul fois ±∞ donne ±∞, avec la RÈGLE DES SIGNES : (−∞) × (−2) = +∞.',
        },
        {
          titre: 'Quand les règles ne concluent pas',
          texte: 'Quatre cas n’ont pas de réponse automatique : (+∞) − (+∞), 0 × ∞, ∞/∞ et 0/0. Ce sont les formes indéterminées : la limite dépend des fonctions, il faut transformer l’écriture.',
        },
      ],
      exemple: { enonce: 'Limite de $(x^{2} + 1)(−3 + \\frac{1}{x})$ quand x → +∞ ?', etapes: ['$x^{2}$ + 1 → +∞ et −3 + 1/x → −3.', '(+∞) × (−3) : signe moins.', 'La limite est −∞.'] },
    },
    {
      id: 'e-quotient',
      titre: 'Quotients et composées',
      approches: [
        {
          titre: 'Diviser par presque 0',
          texte: 'Si le numérateur tend vers ℓ ≠ 0 et le dénominateur vers 0, le quotient tend vers +∞ ou −∞ (jamais vers 0). Le signe se lit sur ℓ et sur le signe du dénominateur.\n\nDiviser par une quantité qui tend vers ±∞ donne 0.',
        },
        {
          titre: 'Composée',
          texte: 'Pour $e^{−1/x}$ quand x → +∞ : −1/x tend vers 0, puis $e^{X}$ tend vers $e^{0}$ = 1 quand X → 0. La limite est 1.\n\nOn calcule la limite de l’intérieur, puis celle de la fonction extérieure en ce point.',
        },
      ],
      exemple: { enonce: 'Limite de 3/x quand x → 0 avec x > 0 ?', etapes: ['Numérateur : 3 > 0.', 'Dénominateur : tend vers 0 en restant positif.', '3 / (petit positif) : +∞.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La démarche',
          texte: 'Calculer la limite de chaque morceau, appliquer la règle, et vérifier qu’on n’est pas dans une forme indéterminée.',
        },
        {
          titre: 'Les signes',
          texte: 'Avec ±∞ et avec un dénominateur qui tend vers 0, la règle des signes décide entre +∞ et −∞. $(x − 1)^{2}$ tend vers 0 en restant POSITIF.',
        },
      ],
      exemple: { enonce: 'h(x) = (2x + 1)/$(x − 1)^{2}$ en 1.', etapes: ['Numérateur → 3.', 'Dénominateur → 0, toujours positif.', 'h(x) → +∞.'] },
    },
    {
      id: 'x-quotient',
      titre: 'Diviser par presque rien',
      approches: [
        {
          titre: 'Des nombres',
          texte: '3/0,1 = 30 ; 3/0,001 = 3000 ; 3/0,000001 = 3000000. Plus le dénominateur est petit, plus le quotient est GRAND : il tend vers l’infini, pas vers 0.',
        },
        {
          titre: 'La règle',
          texte: 'ℓ/0 avec ℓ ≠ 0 donne ±∞. C’est ℓ/(±∞) qui donne 0.',
        },
      ],
      exemple: { enonce: '−5/x quand x → 0 avec x > 0 ?', etapes: ['Numérateur négatif, dénominateur petit positif.', 'Quotient : grand négatif.', 'Limite : −∞.'] },
    },
    {
      id: 'x-signe',
      titre: 'La règle des signes avec l’infini',
      approches: [
        {
          titre: 'Comme pour les nombres',
          texte: '(−1000) × (−2) = 2000 : un grand nombre négatif fois un négatif donne un grand nombre positif. Donc (−∞) × (−2) = +∞.',
        },
        {
          titre: 'Méthode',
          texte: 'On détermine d’abord le SIGNE du résultat (règle des signes), puis on écrit ∞ avec ce signe.',
        },
      ],
      exemple: { enonce: '(−∞) × (−∞) ?', etapes: ['Moins par moins : plus.', '+∞.'] },
    },
  ],

  hypotheses: [
    { id: 'quotient', erreurId: 'maths.limites.quotient-par-zero', libelle: 'tu as peut-être pensé qu’un quotient tend vers 0 quand son dénominateur tend vers 0', sondes: ['s-quotient'], explication: 'x-quotient', transferts: ['t-quotient'] },
    { id: 'signe', erreurId: 'maths.limites.signe-produit-infini', libelle: 'tu as peut-être oublié la règle des signes dans un produit avec l’infini', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-produit', 'v-somme'] },
      enonce: 'f(x) → +∞ et g(x) → 3 quand x → +∞. Quelle est la limite de f(x) + g(x) ?',
      format: { kind: 'choix', choix: ['+∞', '3', 'On ne peut pas conclure', '0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-somme', contexte: 'infini-plus-fini' } },
      retourJuste: 'Oui : ajouter 3 à un très grand nombre donne un très grand nombre.',
      retourFaux: '(+∞) + 3 = +∞ : ce n’est pas une forme indéterminée.',
    },
    {
      id: 'q-produit',
      accompagnement: { nouveauxCas: ['v-fi', 'v-produit'] },
      enonce: 'f(x) → −∞ et g(x) → −2 quand x → +∞. Quelle est la limite de f(x) × g(x) ?',
      format: { kind: 'choix', choix: ['+∞', '−∞', '−2', 'On ne peut pas conclure'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-produit', contexte: 'moins-infini-negatif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : moins par moins donne plus.',
      retourFaux: '(−∞) × (−2) : signe plus. La limite est +∞.',
    },
    {
      id: 'q-fi',
      accompagnement: { nouveauxCas: ['v-quotient', 'v-fi'] },
      enonce: 'Range chaque cas : les règles concluent, ou forme indéterminée.',
      format: {
        kind: 'classement',
        elements: ['(+∞) + (+∞)', '(+∞) − (+∞)', '0 × (+∞)', '3 × (+∞)', '(+∞)/(+∞)', '5/(+∞)'],
        categories: [{ id: 'conclut', label: 'Les règles concluent' }, { id: 'fi', label: 'Forme indéterminée' }],
        attendu: ['conclut', 'fi', 'fi', 'conclut', 'fi', 'conclut'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-fi', contexte: 'liste-1' } },
      retourJuste: 'Oui.',
      retourFaux: 'Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞ (et 0/0). Les autres se concluent : +∞, +∞ et 0.',
    },
    {
      id: 'q-quotient',
      accompagnement: { nouveauxCas: ['v-composee', 'v-quotient'] },
      enonce: 'f(x) → 3 et g(x) → 0 en restant positif quand x → a. Quelle est la limite de f(x)/g(x) ?',
      format: { kind: 'choix', choix: ['+∞', '0', '3', '−∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regle-quotient', contexte: 'positif-sur-zero-plus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : 3 divisé par un nombre positif très petit.',
      retourFaux: '3/0,001 = 3000 : diviser par une quantité qui tend vers 0 donne l’infini. Ici le signe est +, donc +∞.',
    },
    {
      id: 'q-composee',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-composee'] },
      enonce: 'Quelle est la limite de $e^{−1/x}$ quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-composee', contexte: 'exp' } },
      retourJuste: 'Oui : −1/x → 0, puis $e^{0}$ = 1.',
      retourFaux: '−1/x tend vers 0 ; $e^{X}$ tend vers $e^{0}$ = 1 quand X → 0. La limite est 1.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-composee', 'v-calcul'] },
      enonce: 'Quelle est la limite de $(x^{2} + 1)(−3 + \\frac{1}{x})$ quand x → +∞ ?',
      format: { kind: 'choix', choix: ['−∞', '+∞', '−3', 'On ne peut pas conclure'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-produit', contexte: 'polynome' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : (+∞) × (−3) = −∞.',
      retourFaux: '$x^{2}$ + 1 → +∞ et −3 + 1/x → −3 : (+∞) × (−3) = −∞.',
    },
    {
      id: 'q-pb-num',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-num'] },
      enonce: 'Vers quelle valeur tend le numérateur 2x + 1 quand x → 1 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-morceau', contexte: 'h' } },
      retourJuste: 'Oui.',
      retourFaux: '2 × 1 + 1 = 3.',
    },
    {
      id: 'q-pb-lim',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-composee', 't-quotient'] },
      enonce: 'Quelle est la limite de h(x) quand x → 1 ?',
      format: { kind: 'choix', choix: ['+∞', '0', '3', '−∞'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-quotient', contexte: 'h' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : 3 divisé par un carré qui tend vers 0.',
      retourFaux: 'Numérateur → 3 ; $(x − 1)^{2}$ → 0 en restant positif. 3/(petit positif) : +∞.',
    },

    // ─── Variantes ───
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-produit', 't-signe'] },
      enonce: 'f(x) → −∞ et g(x) → −∞ quand x → −∞. Quelle est la limite de f(x) + g(x) ?',
      format: { kind: 'choix', choix: ['−∞', '0', 'On ne peut pas conclure', '+∞'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-somme', contexte: 'moins-infini-deux' } },
      retourJuste: 'Oui.',
      retourFaux: '(−∞) + (−∞) = −∞. Ce n’est pas ∞ − ∞ (les deux « vont du même côté »).',
    },
    {
      id: 'v-produit',
      accompagnement: { nouveauxCas: ['v-fi', 't-quotient'] },
      enonce: 'f(x) → +∞ et g(x) → −1/2 quand x → +∞. Quelle est la limite de f(x) × g(x) ?',
      format: { kind: 'choix', choix: ['−∞', '+∞', '−1/2', 'On ne peut pas conclure'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-produit', contexte: 'plus-infini-negatif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : plus par moins donne moins.',
      retourFaux: '(+∞) × (−1/2) : signe moins, donc −∞.',
    },
    {
      id: 'v-fi',
      accompagnement: { nouveauxCas: ['v-quotient', 't-signe'] },
      enonce: 'Range chaque cas : les règles concluent, ou forme indéterminée.',
      format: {
        kind: 'classement',
        elements: ['0/0', '(−∞) × (−∞)', '(−∞) + (+∞)', '0 × (−∞)', '1/(+∞)', '(+∞)/2'],
        categories: [{ id: 'conclut', label: 'Les règles concluent' }, { id: 'fi', label: 'Forme indéterminée' }],
        attendu: ['fi', 'conclut', 'fi', 'fi', 'conclut', 'conclut'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-fi', contexte: 'liste-2' } },
      retourJuste: 'Oui.',
      retourFaux: '0/0, (−∞) + (+∞) et 0 × (−∞) sont indéterminées. (−∞) × (−∞) = +∞, 1/(+∞) = 0 et (+∞)/2 = +∞.',
    },
    {
      id: 'v-quotient',
      accompagnement: { nouveauxCas: ['v-composee', 't-quotient'] },
      enonce: 'f(x) → −2 et g(x) → 0 en restant positif quand x → a. Quelle est la limite de f(x)/g(x) ?',
      format: { kind: 'choix', choix: ['−∞', '0', '−2', '+∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regle-quotient', contexte: 'negatif-sur-zero-plus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui.',
      retourFaux: '−2 divisé par un petit positif : grand nombre négatif. La limite est −∞.',
    },
    {
      id: 'v-composee',
      accompagnement: { nouveauxCas: ['v-calcul', 't-signe'] },
      enonce: 'Quelle est la limite de $\\sqrt{4 + \\frac{1}{x}}$ quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-composee', contexte: 'racine' } },
      retourJuste: 'Oui : 4 + 1/x → 4, puis $\\sqrt{4}$ = 2.',
      retourFaux: '4 + 1/x tend vers 4 ; la racine carrée tend alors vers $\\sqrt{4}$ = 2.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-composee', 't-quotient'] },
      enonce: 'Quelle est la limite de $x^{3}(2 + e^{x})$ quand x → −∞ ?',
      format: { kind: 'choix', choix: ['−∞', '+∞', '2', 'On ne peut pas conclure'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-produit', contexte: 'exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : (−∞) × 2 = −∞.',
      retourFaux: '$x^{3}$ → −∞ et 2 + $e^{x}$ → 2 + 0 = 2 : (−∞) × 2 = −∞.',
    },
    {
      id: 'v-pb-num',
      contexte: 'c-k',
      accompagnement: { nouveauxCas: ['v-calcul', 't-signe'] },
      enonce: 'Vers quelle valeur tend le numérateur x − 4 quand x → −2 ?',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-morceau', contexte: 'k' } },
      retourJuste: 'Oui.',
      retourFaux: '−2 − 4 = −6.',
    },
    {
      id: 'v-pb-lim',
      contexte: 'c-k',
      accompagnement: { nouveauxCas: ['v-composee', 't-signe'] },
      enonce: 'Quelle est la limite de k(x) quand x → −2 ?',
      format: { kind: 'choix', choix: ['−∞', '0', '−6', '+∞'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-quotient', contexte: 'k' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : −6 divisé par un carré qui tend vers 0.',
      retourFaux: 'Numérateur → −6 ; $(x + 2)^{2}$ → 0 en restant positif. −6/(petit positif) : −∞.',
    },

    // ─── Transferts ───
    {
      id: 't-quotient',
      enonce: 'Quelle est la limite de −5/x quand x → 0 avec x > 0 ?',
      format: { kind: 'choix', choix: ['−∞', '0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regle-quotient', contexte: 'moins-5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui.',
      retourFaux: '−5/0,001 = −5000 : le quotient devient très grand en valeur absolue, négatif. Limite : −∞.',
    },
    {
      id: 't-signe',
      enonce: 'f(x) → −∞ et g(x) → −∞. Quelle est la limite de f(x) × g(x) ?',
      format: { kind: 'choix', choix: ['+∞', '−∞'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-produit', contexte: 'deux-moins-infini' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Moins par moins : plus. (−∞) × (−∞) = +∞.',
    },

    // ─── Sondes ───
    {
      id: 's-quotient',
      enonce: 'Le nombre 3/0,0001 est-il très grand ou très proche de 0 ?',
      format: { kind: 'choix', choix: ['Très grand', 'Très proche de 0'], bonne: 0 },
      sonde: { hypothese: 'quotient', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 30000.',
      retourFaux: '3/0,0001 = 30000 : très grand.',
    },
    {
      id: 's-signe',
      enonce: 'Le nombre (−2) × (−1000) est-il positif ou négatif ?',
      format: { kind: 'choix', choix: ['Positif', 'Négatif'], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 2000.',
      retourFaux: '(−2) × (−1000) = 2000 : positif.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Équations diophantiennes ax + by = c » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. La séance fait choisir les étapes (existence par le PGCD, solution
 * particulière, Gauss), reconnaître la forme générale, puis CALCULER : une solution dans un intervalle, le nombre
 * de solutions dans un intervalle, et un petit problème concret (colis, pièces).
 * La solution générale n'est pas saisie comme expression (plusieurs écritures justes : 2 + 7k, 9 + 7k, 2 − 7k…) :
 * on la fait choisir, puis on fait calculer des nombres qui en dépendent.
 * Vérifications : src/tutor/arithmetique.test.ts (toutes les solutions recomptées par recherche exhaustive).
 */

export const SEANCE_MATHS_ARITH_DIOPHANTIENNES: Seance = {
  id: 'seance-maths-arith-diophantiennes',
  titre: 'Résoudre ax + by = c dans ℤ',
  subjectId: 'maths',
  objectif: 'Savoir si l’équation ax + by = c a des solutions entières, trouver une solution particulière, en déduire toutes les solutions et s’en servir.',
  chapterId: 'arithmetique',
  notions: ['bezout'],
  competencyId: 'maths.arith.bezout',
  sousChapitre: 'maths/arithmetique/equations-diophantiennes',
  review: 'pending',
  variantes: {
    'q-existence': ['v-existence'],
    'q-methode': ['v-methode'],
    'q-particuliere': ['v-particuliere'],
    'q-forme': ['v-forme'],
    'q-encadree': ['v-encadree'],
    'q-compter': ['v-compter'],
    'q-pb-solution': ['v-pb-solution'],
    'q-pb-nombre': ['v-pb-nombre'],
  },
  limite: 'La rédaction complète (soustraction, Gauss, réciproque) se fait sur papier ; la séance vérifie les choix d’étapes et les résultats.',

  deroule: [
    { kind: 'explication', id: 'e-methode' },
    { kind: 'question', id: 'q-existence' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'question', id: 'q-particuliere' },
    { kind: 'explication', id: 'e-gauss' },
    { kind: 'question', id: 'q-forme' },
    { kind: 'question', id: 'q-encadree' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'question', id: 'q-pb-solution' },
    { kind: 'question', id: 'q-pb-nombre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-colis', titre: 'Des colis', texte: 'Un transporteur dispose de colis de 5 kg et de colis de 8 kg. Il veut charger exactement 79 kg.\n\nOn note x le nombre de colis de 5 kg et y le nombre de colis de 8 kg (entiers naturels) : 5x + 8y = 79.' },
    { id: 'c-pieces', titre: 'Des pièces', texte: 'On veut payer exactement 110 F avec des pièces de 10 F et de 25 F.\n\nOn note x le nombre de pièces de 10 F et y le nombre de pièces de 25 F (entiers naturels) : 10x + 25y = 110.' },
  ],

  explications: [
    {
      id: 'e-methode',
      titre: 'Existence et solution particulière',
      approches: [
        {
          titre: 'Y a-t-il des solutions ?',
          texte: 'ax + by = c a des solutions entières si et seulement si PGCD(a ; b) divise c.\n\n6x + 9y = 10 : PGCD = 3 ne divise pas 10, aucune solution (le membre de gauche est toujours multiple de 3).',
        },
        {
          titre: 'Une solution particulière',
          texte: 'On la cherche à vue, ou en remontant l’algorithme d’Euclide.\n\n3x + 5y = 1 : 3 × 2 + 5 × (−1) = 1, donc (2 ; −1) convient.',
        },
      ],
      exemple: { enonce: '8x + 12y = 20 a-t-elle des solutions ?', etapes: ['PGCD(8 ; 12) = 4 et 4 divise 20 : oui.', 'On simplifie par 4 : 2x + 3y = 5, avec par exemple (1 ; 1).'] },
    },
    {
      id: 'e-gauss',
      titre: 'Toutes les solutions',
      approches: [
        {
          titre: 'Soustraire puis Gauss',
          texte: '4x + 7y = 1 et 4 × 2 + 7 × (−1) = 1. En soustrayant : 4(x − 2) = −7(y + 1).\n\n7 divise 4(x − 2) et 7 est premier avec 4 : par Gauss, 7 divise x − 2. Donc x = 2 + 7k, puis y = −1 − 4k.',
        },
        {
          titre: 'Le coefficient de l’AUTRE inconnue',
          texte: 'x avance de 7 (le coefficient de y) et y recule de 4 (le coefficient de x) : 4 × 7k − 7 × 4k = 0.\n\nCela ne marche que si les coefficients sont premiers entre eux : sinon on divise d’abord par le PGCD.',
        },
      ],
      exemple: { enonce: 'Résous 3x + 5y = 1.', etapes: ['Solution particulière (2 ; −1).', '3(x − 2) = −5(y + 1) ; 5 premier avec 3 : 5 divise x − 2.', 'x = 2 + 5k, y = −1 − 3k, k ∈ ℤ.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les étapes',
          texte: '1. PGCD(a ; b) divise c ? Sinon : aucune solution. Si oui, diviser par ce PGCD.\n\n2. Solution particulière (x₀ ; y₀).\n\n3. Soustraire, appliquer Gauss : x = x₀ + bk, y = y₀ − ak (a, b simplifiés).\n\n4. Vérifier.',
        },
        {
          titre: 'Dans un problème',
          texte: 'Les inconnues sont souvent des entiers naturels : on garde les k qui donnent x ≥ 0 et y ≥ 0.',
        },
      ],
      exemple: { enonce: 'Combien de solutions de 3x + 5y = 1 avec 0 ≤ x ≤ 20 ?', etapes: ['x = 2 + 5k : 2, 7, 12, 17.', '4 solutions.'] },
    },
    {
      id: 'x-echange',
      titre: 'Quel coefficient avec x ?',
      approches: [
        {
          titre: 'Ce que dit Gauss',
          texte: '4(x − 2) = −7(y + 1) : c’est 7 qui divise x − 2. Donc x = 2 + 7k, avec le coefficient de y.\n\nÉcrire x = 2 + 4k donnerait 4x + 7y ≠ 1 en général.',
        },
        {
          titre: 'Vérifier en remplaçant',
          texte: 'x = 2 + 7k, y = −1 − 4k : 4(2 + 7k) + 7(−1 − 4k) = 8 + 28k − 7 − 28k = 1. Les k s’annulent.',
        },
      ],
      exemple: { enonce: '5x + 3y = 1 avec (2 ; −3). Forme de x ?', etapes: ['5(x − 2) = −3(y + 3) : 3 divise x − 2.', 'x = 2 + 3k (le coefficient de y).'] },
    },
    {
      id: 'x-pgcd',
      titre: 'Diviser d’abord par le PGCD',
      approches: [
        {
          titre: 'Pourquoi',
          texte: '6x + 10y = 8. Si l’on garde 6 et 10, on obtient x = 3 + 10k : on perd la moitié des solutions, par exemple (8 ; −4).\n\nDiviser par 2 : 3x + 5y = 4, puis x = 3 + 5k.',
        },
        {
          titre: 'La raison',
          texte: 'Gauss exige que les deux coefficients soient premiers entre eux. 6 et 10 ne le sont pas ; 3 et 5, oui.',
        },
      ],
      exemple: { enonce: '4x + 6y = 10.', etapes: ['PGCD 2 : 2x + 3y = 5, avec (1 ; 1).', 'x = 1 + 3k, y = 1 − 2k.'] },
    },
  ],

  hypotheses: [
    { id: 'echange', erreurId: 'maths.arithmetique.diophantienne-coefficients-echanges', libelle: 'tu as peut-être associé à x son propre coefficient au lieu de celui de y', sondes: ['s-echange'], explication: 'x-echange', transferts: ['t-echange'] },
    { id: 'pgcd', erreurId: 'maths.arithmetique.diophantienne-pgcd-non-simplifie', libelle: 'tu as peut-être appliqué Gauss sans diviser d’abord l’équation par le PGCD des coefficients', sondes: ['s-pgcd'], explication: 'x-pgcd', transferts: ['t-pgcd'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-existence',
      accompagnement: { nouveauxCas: ['v-methode', 'v-existence'] },
      enonce: 'L’équation 6x + 9y = 10 a-t-elle des solutions entières ?',
      format: { kind: 'choix', choix: ['Non : PGCD(6 ; 9) = 3 ne divise pas 10', 'Oui : une telle équation en a toujours', 'Oui : 6 et 9 sont non nuls', 'On ne peut pas savoir sans les chercher'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'existence', contexte: '6-9-10' } },
      retourJuste: 'Oui : 6x + 9y est toujours un multiple de 3, et 10 n’en est pas un.',
      retourFaux: 'Il y a des solutions si et seulement si PGCD(6 ; 9) = 3 divise 10. Ce n’est pas le cas : aucune solution.',
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-particuliere', 'v-methode'] },
      enonce: 'On arrive à 5(x − 3) = −7(y + 2). Quel théorème permet d’affirmer que 7 divise x − 3 ?',
      format: { kind: 'choix', choix: ['Le théorème de Gauss', 'Le théorème de Bézout', 'Le petit théorème de Fermat', 'La division euclidienne'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-methode', contexte: 'gauss' } },
      retourJuste: 'Oui : 7 divise 5(x − 3) et 7 est premier avec 5.',
      retourFaux: 'C’est Gauss : 7 divise le produit 5(x − 3) et 7 est premier avec 5, donc 7 divise x − 3. Bézout sert à l’existence.',
    },
    {
      id: 'q-particuliere',
      accompagnement: { nouveauxCas: ['v-forme', 'v-particuliere'] },
      enonce: 'Lequel de ces couples est solution de 3x + 5y = 1 ?',
      format: { kind: 'choix', choix: ['(2 ; −1)', '(1 ; 1)', '(−2 ; 1)', '(2 ; 1)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'solution-particuliere', contexte: '3-5' } },
      retourJuste: 'Oui : 6 − 5 = 1.',
      retourFaux: 'On remplace : 3 × 2 + 5 × (−1) = 1. Les autres donnent 8, −1 et 11.',
    },
    {
      id: 'q-forme',
      accompagnement: { nouveauxCas: ['v-encadree', 'v-forme'] },
      enonce: '4x + 7y = 1 a pour solution particulière (2 ; −1). Après application du théorème de Gauss, x s’écrit (k entier) :',
      format: { kind: 'choix', choix: ['x = 2 + 7k', 'x = 2 + 4k', 'x = 7 + 2k', 'x = 2k'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme-generale', contexte: '4-7' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      retourJuste: 'Oui : 7 divise x − 2.',
      retourFaux: '4(x − 2) = −7(y + 1) : 7 divise x − 2, donc x = 2 + 7k (et y = −1 − 4k).',
    },
    {
      id: 'q-encadree',
      accompagnement: { nouveauxCas: ['v-compter', 'v-encadree'] },
      enonce: 'Les solutions de 4x + 7y = 1 sont les couples (2 + 7k ; −1 − 4k), k ∈ ℤ. Pour la solution telle que 10 ≤ x ≤ 16, que vaut y ?',
      format: { kind: 'nombre', attendu: '-9' },
      evaluation: { niveau: 'application', situation: { capacite: 'solution-encadree', contexte: '4-7' } },
      retourJuste: 'Oui : k = 2, x = 16, y = −9 (64 − 63 = 1).',
      retourFaux: 'x = 2 + 7k entre 10 et 16 : k = 2, x = 16. Alors y = −1 − 8 = −9. Vérification : 64 − 63 = 1.',
    },
    {
      id: 'q-compter',
      accompagnement: { nouveauxCas: ['v-encadree', 't-pgcd'] },
      enonce: 'Combien l’équation 6x + 10y = 8 a-t-elle de solutions entières (x ; y) avec 0 ≤ x ≤ 20 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-solutions', contexte: '6-10' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['pgcd'] }],
      retourJuste: 'Oui : x = 3 + 5k donne 3, 8, 13, 18.',
      retourFaux: 'On divise par 2 : 3x + 5y = 4, solution (3 ; −1), donc x = 3 + 5k. Entre 0 et 20 : 3, 8, 13, 18, soit 4 solutions.',
    },
    {
      id: 'q-pb-solution',
      contexte: 'c-colis',
      accompagnement: { nouveauxCas: ['v-encadree', 'v-pb-solution'] },
      enonce: 'Lequel de ces chargements fait exactement 79 kg ?',
      format: { kind: 'choix', choix: ['11 colis de 5 kg et 3 de 8 kg', '3 colis de 5 kg et 11 de 8 kg', '7 colis de 5 kg et 5 de 8 kg', '15 colis de 5 kg et 1 de 8 kg'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'solution-particuliere', contexte: 'colis' } },
      retourJuste: 'Oui : 55 + 24 = 79.',
      retourFaux: '5 × 11 + 8 × 3 = 55 + 24 = 79. Les autres donnent 103, 75 et 83.',
    },
    {
      id: 'q-pb-nombre',
      contexte: 'c-colis',
      accompagnement: { nouveauxCas: ['v-encadree', 't-pgcd'] },
      enonce: 'De combien de façons peut-on charger exactement 79 kg (x et y entiers naturels) ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-solutions', contexte: 'colis' } },
      retourJuste: 'Oui : (11 ; 3) et (3 ; 8).',
      retourFaux: 'À partir de (11 ; 3) : x = 11 − 8k, y = 3 + 5k. x ≥ 0 et y ≥ 0 donnent k = 0 ou 1 : (11 ; 3) et (3 ; 8). Deux façons.',
    },

    // ─── Variantes ───
    {
      id: 'v-existence',
      accompagnement: { nouveauxCas: ['v-particuliere', 't-pgcd'] },
      enonce: 'L’équation 8x + 12y = 20 a-t-elle des solutions entières ?',
      format: { kind: 'choix', choix: ['Oui : PGCD(8 ; 12) = 4 divise 20', 'Non : 8 et 12 ne sont pas premiers entre eux', 'Non : 20 n’est pas un multiple de 8', 'On ne peut pas savoir sans les chercher'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'existence', contexte: '8-12-20' } },
      retourJuste: 'Oui : par exemple (1 ; 1), car 8 + 12 = 20.',
      retourFaux: 'Il suffit que PGCD(8 ; 12) = 4 divise 20 : c’est le cas. Exemple : (1 ; 1).',
    },
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['v-forme', 't-pgcd'] },
      enonce: 'Face à une équation ax + by = c, quelle est la PREMIÈRE chose à faire ?',
      format: { kind: 'choix', choix: ['Calculer PGCD(a ; b) et regarder s’il divise c', 'Appliquer le théorème de Gauss', 'Écrire x = bk', 'Chercher toutes les solutions positives'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-methode', contexte: 'premiere-etape' } },
      retourJuste: 'Oui : cela dit s’il y a des solutions, et par quoi simplifier.',
      retourFaux: 'On commence par PGCD(a ; b) : s’il ne divise pas c, il n’y a aucune solution ; sinon on divise l’équation par ce PGCD.',
    },
    {
      id: 'v-particuliere',
      accompagnement: { nouveauxCas: ['v-forme', 't-echange'] },
      enonce: 'Lequel de ces couples est solution de 7x + 4y = 1 ?',
      format: { kind: 'choix', choix: ['(−1 ; 2)', '(1 ; −2)', '(2 ; −1)', '(1 ; 1)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'solution-particuliere', contexte: '7-4' } },
      retourJuste: 'Oui : −7 + 8 = 1.',
      retourFaux: '7 × (−1) + 4 × 2 = 1. Les autres donnent −1, 10 et 11.',
    },
    {
      id: 'v-forme',
      accompagnement: { nouveauxCas: ['v-encadree', 't-echange'] },
      enonce: '5x + 3y = 1 a pour solution particulière (2 ; −3). Après application du théorème de Gauss, x s’écrit (k entier) :',
      format: { kind: 'choix', choix: ['x = 2 + 3k', 'x = 2 + 5k', 'x = 3 + 2k', 'x = 3k'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme-generale', contexte: '5-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      retourJuste: 'Oui : 3 divise x − 2.',
      retourFaux: '5(x − 2) = −3(y + 3) : 3 divise x − 2, donc x = 2 + 3k (et y = −3 − 5k).',
    },
    {
      id: 'v-encadree',
      accompagnement: { nouveauxCas: ['v-compter', 't-pgcd'] },
      enonce: 'Les solutions de 5x + 3y = 1 sont les couples (2 + 3k ; −3 − 5k), k ∈ ℤ. Pour la solution telle que 10 ≤ x ≤ 12, que vaut y ?',
      format: { kind: 'nombre', attendu: '-18' },
      evaluation: { niveau: 'application', situation: { capacite: 'solution-encadree', contexte: '5-3' } },
      retourJuste: 'Oui : k = 3, x = 11, y = −18 (55 − 54 = 1).',
      retourFaux: 'x = 2 + 3k entre 10 et 12 : k = 3, x = 11. Alors y = −3 − 15 = −18. Vérification : 55 − 54 = 1.',
    },
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-pb-solution', 't-pgcd'] },
      enonce: 'Combien l’équation 4x + 6y = 10 a-t-elle de solutions entières (x ; y) avec 0 ≤ x ≤ 20 ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-solutions', contexte: '4-6' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['pgcd'] }],
      retourJuste: 'Oui : x = 1 + 3k donne 1, 4, 7, 10, 13, 16, 19.',
      retourFaux: 'On divise par 2 : 2x + 3y = 5, solution (1 ; 1), donc x = 1 + 3k. Entre 0 et 20 : 1, 4, 7, 10, 13, 16, 19, soit 7 solutions.',
    },
    {
      id: 'v-pb-solution',
      contexte: 'c-pieces',
      accompagnement: { nouveauxCas: ['v-encadree', 'v-pb-nombre'] },
      enonce: 'Laquelle de ces façons de payer fait exactement 110 F ?',
      format: { kind: 'choix', choix: ['6 pièces de 10 F et 2 de 25 F', '2 pièces de 10 F et 6 de 25 F', '5 pièces de 10 F et 3 de 25 F', '4 pièces de 10 F et 3 de 25 F'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'solution-particuliere', contexte: 'pieces' } },
      retourJuste: 'Oui : 60 + 50 = 110.',
      retourFaux: '10 × 6 + 25 × 2 = 110. Les autres donnent 170, 125 et 115.',
    },
    {
      id: 'v-pb-nombre',
      contexte: 'c-pieces',
      accompagnement: { nouveauxCas: ['v-encadree', 't-pgcd'] },
      enonce: 'De combien de façons peut-on payer exactement 110 F (x et y entiers naturels) ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-solutions', contexte: 'pieces' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['pgcd'] }],
      retourJuste: 'Oui : (11 ; 0), (6 ; 2) et (1 ; 4).',
      retourFaux: 'On divise par 5 : 2x + 5y = 22, donc x = 6 − 5k, y = 2 + 2k. x ≥ 0 et y ≥ 0 : k = −1, 0, 1, soit (11 ; 0), (6 ; 2), (1 ; 4).',
    },

    // ─── Transferts ───
    {
      id: 't-echange',
      enonce: '3x + 8y = 1 a pour solution particulière (3 ; −1). Après application du théorème de Gauss, x s’écrit (k entier) :',
      format: { kind: 'choix', choix: ['x = 3 + 8k', 'x = 3 + 3k'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme-generale', contexte: '3-8' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      retourJuste: 'Oui : 8 divise x − 3.',
      retourFaux: '3(x − 3) = −8(y + 1) : 8 divise x − 3, donc x = 3 + 8k (et y = −1 − 3k).',
    },
    {
      id: 't-pgcd',
      enonce: 'Combien l’équation 9x + 12y = 3 a-t-elle de solutions entières (x ; y) avec 0 ≤ x ≤ 30 ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-solutions', contexte: '9-12' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['pgcd'] }],
      retourJuste: 'Oui : x = −1 + 4k donne 3, 7, 11, 15, 19, 23, 27.',
      retourFaux: 'On divise par 3 : 3x + 4y = 1, solution (−1 ; 1), donc x = −1 + 4k. Entre 0 et 30 : 3, 7, 11, 15, 19, 23, 27, soit 7 solutions.',
    },

    // ─── Sondes ───
    {
      id: 's-echange',
      enonce: 'De 4(x − 2) = −7(y + 1), le théorème de Gauss permet de déduire :',
      format: { kind: 'choix', choix: ['7 divise x − 2', '4 divise x − 2'], bonne: 0 },
      sonde: { hypothese: 'echange', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '7 divise 4(x − 2) et 7 est premier avec 4 : c’est 7 qui divise x − 2.',
    },
    {
      id: 's-pgcd',
      enonce: 'Pour résoudre 6x + 10y = 8, avant d’appliquer Gauss, on :',
      format: { kind: 'choix', choix: ['divise par PGCD(6 ; 10) = 2 : 3x + 5y = 4', 'garde l’équation telle quelle'], bonne: 0 },
      sonde: { hypothese: 'pgcd', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Gauss demande des coefficients premiers entre eux : on divise d’abord par 2.',
    },
  ],
};

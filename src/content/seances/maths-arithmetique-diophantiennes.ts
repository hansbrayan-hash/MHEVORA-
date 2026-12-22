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
  objectifs: [
    'Savoir si l’équation ax + by = c a des solutions entières (étape 1 : le PGCD).',
    'Trouver une solution particulière, à vue ou par l’algorithme d’Euclide (étape 2).',
    'En déduire toutes les solutions : soustraire, factoriser, appliquer Gauss (étape 3).',
    'S’en servir dans un problème : une solution précise, le nombre de solutions.',
  ],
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

  // Retour du propriétaire (test du 22/12) : le plan en 3 étapes d'abord, puis chaque étape ENSEIGNÉE avant d'être
  // demandée (Gauss n'est plus demandé avant d'être rappelé), avec à chaque geste ce qu'on fait et pourquoi.
  deroule: [
    { kind: 'explication', id: 'e-plan' },
    { kind: 'explication', id: 'e-methode' },
    { kind: 'question', id: 'q-existence' },
    { kind: 'explication', id: 'e-particuliere' },
    { kind: 'question', id: 'q-particuliere' },
    { kind: 'explication', id: 'e-gauss' },
    { kind: 'question', id: 'q-methode' },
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
      id: 'e-plan',
      titre: 'Le plan en 3 étapes',
      approches: [
        {
          titre: 'Les trois étapes',
          texte: 'Résoudre ax + by = c dans ℤ, c’est chercher tous les couples d’entiers (x ; y) qui vérifient l’égalité. On avance toujours dans le même ordre :\n\n1. Vérifier qu’il y a des solutions (avec le PGCD).\n2. Trouver UNE solution, dite particulière.\n3. En déduire TOUTES les solutions.\n\nOn va voir chaque étape, une par une, avec un exemple.',
        },
        {
          titre: 'Avec une image',
          texte: 'Pense à des colis de 4 kg et de 7 kg : combien en prendre pour faire exactement 1 kg de différence, ou 30 kg ?\n\nD’abord on se demande si c’est possible (étape 1). Puis on trouve UNE façon de faire (étape 2). Enfin, à partir de celle-là, on trouve toutes les autres (étape 3).',
        },
      ],
      exemple: { enonce: 'Pour 3x + 5y = 1, que donne chaque étape ?', etapes: ['Étape 1 : PGCD(3 ; 5) = 1, et 1 divise 1 : il y a des solutions.', 'Étape 2 : 3 × 2 + 5 × (−1) = 1, donc (2 ; −1) est une solution.', 'Étape 3 : on en déduira toutes les solutions (on le voit plus loin).'] },
    },
    {
      id: 'e-methode',
      titre: 'Étape 1 : y a-t-il des solutions ?',
      approches: [
        {
          titre: 'La règle',
          texte: 'ax + by = c a des solutions entières si et seulement si PGCD(a ; b) divise c.\n\nPourquoi : ax + by est toujours un multiple du PGCD de a et b. Si c n’en est pas un multiple, l’égalité est impossible.',
        },
        {
          titre: 'Sur un exemple',
          texte: '6x + 9y = 10.\n\n6x + 9y = 3(2x + 3y) : c’est toujours un multiple de 3, quels que soient x et y.\n\nOr 10 n’est pas un multiple de 3. Donc aucune solution.',
        },
      ],
      exemple: { enonce: '8x + 12y = 20 a-t-elle des solutions ?', etapes: ['PGCD(8 ; 12) = 4.', '4 divise 20 : oui, il y a des solutions.', 'On simplifie tout de suite par 4 : 2x + 3y = 5. C’est cette équation qu’on résout ensuite.'] },
    },
    {
      id: 'e-particuliere',
      titre: 'Étape 2 : trouver une solution particulière',
      approches: [
        {
          titre: 'Astuce 1 : chercher à vue',
          texte: 'Quand les nombres sont petits, on essaie x = 0, 1, 2, −1… et on regarde si y tombe juste.\n\n3x + 5y = 1 : avec x = 2, il faut 5y = 1 − 6 = −5, donc y = −1. Le couple (2 ; −1) convient.\n\nOn vérifie toujours : 3 × 2 + 5 × (−1) = 6 − 5 = 1.',
        },
        {
          titre: 'Astuce 2 : remonter l’algorithme d’Euclide',
          texte: 'Quand les nombres sont grands, on ne devine pas : on écrit l’algorithme d’Euclide, puis on le remonte.\n\n17x + 5y = 1 : 17 = 3 × 5 + 2, puis 5 = 2 × 2 + 1.\n\nDonc 1 = 5 − 2 × 2 = 5 − 2 × (17 − 3 × 5) = 7 × 5 − 2 × 17. Solution : (−2 ; 7).',
        },
        {
          titre: 'Si c n’est pas 1',
          texte: 'Pour 3x + 5y = 4 : on trouve d’abord une solution de 3x + 5y = 1, ici (2 ; −1), puis on multiplie par 4 : (8 ; −4).\n\nVérification : 3 × 8 + 5 × (−4) = 24 − 20 = 4.',
        },
      ],
      exemple: { enonce: 'Trouve une solution de 4x + 7y = 1.', etapes: ['On essaie x = 1 : 7y = −3, pas entier.', 'x = 2 : 7y = 1 − 8 = −7, donc y = −1.', 'Vérification : 4 × 2 + 7 × (−1) = 1. Solution (2 ; −1).'] },
    },
    {
      id: 'e-gauss',
      titre: 'Étape 3 : toutes les solutions',
      approches: [
        {
          titre: 'Les gestes, et pourquoi',
          texte: 'Exemple : 4x + 7y = 1, avec la solution particulière (2 ; −1).\n\n1. On écrit les deux égalités l’une sous l’autre : 4x + 7y = 1 et 4 × 2 + 7 × (−1) = 1.\n2. On les soustrait. Pourquoi : le 1 disparaît. On obtient 4(x − 2) + 7(y + 1) = 0, donc 4(x − 2) = −7(y + 1).\n3. On a maintenant un PRODUIT. C’est ce qu’il faut pour utiliser le théorème de Gauss.\n\n4. Rappel de Gauss : si un nombre divise un produit et qu’il est premier avec l’un des facteurs, il divise l’autre. Ici 7 divise 4(x − 2) et 7 est premier avec 4, donc 7 divise x − 2 : x = 2 + 7k.\n\n5. On remplace dans 4(x − 2) = −7(y + 1) : 4 × 7k = −7(y + 1), donc y = −1 − 4k.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On part d’UNE solution qui marche : (2 ; −1).\n\nPour en trouver une autre, on fait avancer x de 7 et reculer y de 4 : 4 × 7 et 7 × 4 se compensent, le total reste 1.\n\nDonc x = 2 + 7k et y = −1 − 4k. Le théorème de Gauss sert à prouver qu’il n’y en a PAS d’autres.',
        },
        {
          titre: 'Le coefficient de l’AUTRE inconnue',
          texte: 'x avance du coefficient de y (7) et y recule du coefficient de x (4).\n\nCela ne marche que si les coefficients sont premiers entre eux : sinon on divise d’abord par le PGCD (étape 1).',
        },
      ],
      exemple: { enonce: 'Résous 3x + 5y = 1.', etapes: ['Solution particulière : (2 ; −1).', 'On soustrait : 3(x − 2) = −5(y + 1).', '5 divise 3(x − 2) et 5 est premier avec 3 : par Gauss, 5 divise x − 2, donc x = 2 + 5k.', 'On remplace : 3 × 5k = −5(y + 1), donc y = −1 − 3k, avec k ∈ ℤ.'] },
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
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « une telle équation en a toujours » : ce n’est pas le cas. 6x + 9y est toujours un multiple de 3, quels que soient x et y entiers. Il ne peut donc jamais valoir un nombre qui n’est pas multiple de 3.' },
        { si: { choix: 2 }, texte: 'Tu as répondu « 6 et 9 sont non nuls » : cela ne suffit pas. Ce qui décide, c’est le PGCD de 6 et 9, et s’il divise le second membre.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « on ne peut pas savoir » : si, on le sait sans chercher les solutions. C’est le rôle de l’étape 1 : regarder si le PGCD des coefficients divise le second membre.' },
      ],
      retourJuste: 'Oui : 6x + 9y est toujours un multiple de 3, et 10 n’en est pas un.',
      retourFaux: 'Il y a des solutions si et seulement si PGCD(6 ; 9) = 3 divise 10. Ce n’est pas le cas : aucune solution.',
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-particuliere', 'v-methode'] },
      enonce: 'On arrive à 5(x − 3) = −7(y + 2). Quel théorème permet d’affirmer que 7 divise x − 3 ?',
      format: { kind: 'choix', choix: ['Le théorème de Gauss', 'Le théorème de Bézout', 'Le petit théorème de Fermat', 'La division euclidienne'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-methode', contexte: 'gauss' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi Bézout : Bézout sert à dire si deux nombres sont premiers entre eux (au + bv = 1). Ici, on veut passer de « 7 divise un produit » à « 7 divise un des facteurs » : c’est exactement ce que fait Gauss.' },
        { si: { choix: 2 }, texte: 'Tu as choisi Fermat : le petit théorème de Fermat parle de puissances (a^(p−1) ≡ 1 [p]). Il n’y a pas de puissance ici, mais un produit dont on veut tirer une divisibilité.' },
        { si: { choix: 3 }, texte: 'Tu as choisi la division euclidienne : elle sert à écrire a = bq + r. Ici, on a un produit, 5(x − 3), divisible par 7, et on veut savoir ce que divise 7.' },
      ],
      retourJuste: 'Oui : 7 divise 5(x − 3) et 7 est premier avec 5.',
      retourFaux: 'C’est Gauss : 7 divise le produit 5(x − 3) et 7 est premier avec 5, donc 7 divise x − 3. Bézout sert à l’existence.',
    },
    {
      id: 'q-particuliere',
      accompagnement: { nouveauxCas: ['v-forme', 'v-particuliere'] },
      enonce: 'Lequel de ces couples est solution de 3x + 5y = 1 ?',
      format: { kind: 'choix', choix: ['(2 ; −1)', '(1 ; 1)', '(−2 ; 1)', '(2 ; 1)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'solution-particuliere', contexte: '3-5' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi (1 ; 1) : remplace pour vérifier. 3 × 1 + 5 × 1 = 8, pas 1. Une solution particulière se vérifie toujours en remplaçant.' },
        { si: { choix: 2 }, texte: 'Tu as choisi (−2 ; 1) : remplace pour vérifier. 3 × (−2) + 5 × 1 = −6 + 5 = −1, pas 1. Attention aux signes.' },
        { si: { choix: 3 }, texte: 'Tu as choisi (2 ; 1) : remplace pour vérifier. 3 × 2 + 5 × 1 = 11, pas 1. Il faut que 5y compense 6 pour arriver à 1.' },
      ],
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
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as écrit x = 2 + 4k : 4 est le coefficient de x lui-même. Or c’est 7 qui divise x − 2, puisque 4(x − 2) = −7(y + 1). x avance donc du coefficient de l’AUTRE inconnue.' },
        { si: { choix: 2 }, texte: 'Tu as écrit x = 7 + 2k : le point de départ doit être la solution particulière, x₀ = 2, et le pas est 7. C’est x = 2 + 7k.' },
        { si: { choix: 3 }, texte: 'Tu as écrit x = 2k : il manque le point de départ. Toutes les solutions partent de la solution particulière (2 ; −1).' },
      ],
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
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 3 colis de 5 kg et 11 de 8 kg : 3 × 5 + 11 × 8 = 15 + 88 = 103 kg. Tu as inversé les deux nombres.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 7 colis de 5 kg et 5 de 8 kg : 7 × 5 + 5 × 8 = 35 + 40 = 75 kg, pas 79.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 15 colis de 5 kg et 1 de 8 kg : 15 × 5 + 8 = 83 kg, pas 79.' },
      ],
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

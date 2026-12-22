import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Décomposition en facteurs premiers » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La séance fait comprendre ce que garantit le théorème (existence et unicité
 * d'une écriture avec des facteurs PREMIERS), puis s'en sert : lire les diviseurs, compter les diviseurs
 * ((α₁ + 1)…(αₖ + 1), formule du cours), calculer un PGCD par les exposants.
 * Les décompositions ne sont pas saisies telles quelles (une expression égale à 360 serait acceptée même avec des
 * facteurs non premiers) : on fait choisir la décomposition, ou donner un exposant ou un nombre.
 * Vérifications : src/tutor/arithmetique.test.ts (décompositions et nombres de diviseurs recalculés).
 */

export const SEANCE_MATHS_ARITH_DECOMPOSITION: Seance = {
  id: 'seance-maths-arith-decomposition',
  titre: 'Décomposer en facteurs premiers',
  subjectId: 'maths',
  objectif: 'Reconnaître la décomposition en facteurs premiers d’un entier et s’en servir pour trouver ses diviseurs, les compter et calculer un PGCD.',
  objectifs: [
    'Reconnaître la décomposition en facteurs premiers.',
    'Trouver et compter les diviseurs d’un entier.',
    'Calculer un PGCD avec les décompositions.',
  ],
  chapterId: 'arithmetique',
  notions: ['pgcd'],
  competencyId: 'maths.arith.bezout',
  sousChapitre: 'maths/arithmetique/decomposition-facteurs-premiers',
  review: 'pending',
  variantes: {
    'q-theoreme': ['v-theoreme'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-diviseur': ['v-diviseur'],
    'q-compter': ['v-compter'],
    'q-pgcd': ['v-pgcd'],
    'q-pb-exposant': ['v-pb-exposant'],
    'q-pb-nombre': ['v-pb-nombre'],
  },
  limite: 'La décomposition se cherche sur papier (divisions successives par 2, 3, 5…) ; la séance vérifie qu’elle est reconnue et utilisée.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-theoreme' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'explication', id: 'e-utiliser' },
    { kind: 'question', id: 'q-diviseur' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'explication', id: 'e-pgcd-dec' },
    { kind: 'question', id: 'q-pgcd' },
    { kind: 'question', id: 'q-pb-exposant' },
    { kind: 'question', id: 'q-pb-nombre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-1260', titre: 'Le nombre 1260', texte: 'On décompose 1260 par divisions successives :\n\n1260 = 2 × 630 = 2 × 2 × 315 = 2 × 2 × 3 × 105 = 2 × 2 × 3 × 3 × 35 = 2 × 2 × 3 × 3 × 5 × 7.' },
    { id: 'c-600', titre: 'Le nombre 600', texte: 'On décompose 600 par divisions successives :\n\n600 = 2 × 300 = 2 × 2 × 150 = 2 × 2 × 2 × 75 = 2 × 2 × 2 × 3 × 25 = 2 × 2 × 2 × 3 × 5 × 5.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Des briques premières',
      approches: [
        {
          titre: 'Le théorème, et comment l’obtenir',
          texte: 'Tout entier n ≥ 2 s’écrit comme un produit de nombres PREMIERS, et cette écriture est unique (à l’ordre près).\n\nPour l’obtenir : on divise par 2 tant qu’on peut, puis par 3, puis par 5, 7…\n360 → 180 → 90 → 45 → 15 → 5 → 1, avec 2, 2, 2, 3, 3, 5.\nDonc 360 = 2³ × 3² × 5.\n\nAttention : 4 × 9 × 10 = 360 est juste, mais 4, 9 et 10 ne sont pas premiers.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme des Lego : chaque nombre se construit avec des briques premières (2, 3, 5, 7…), et il n’y a qu’une seule façon de le faire.',
        },
      ],
      exemple: { enonce: 'Décompose 84.', etapes: ['84 est pair : 84 = 2 × 42.', '42 est pair : 42 = 2 × 21.', '21 = 3 × 7, et 7 est premier.', '84 = 2² × 3 × 7.'] },
    },
    {
      id: 'e-utiliser',
      titre: 'Les diviseurs',
      approches: [
        {
          titre: 'Lire et compter les diviseurs',
          texte: 'Les diviseurs de 2³ × 3² × 5 sont les nombres 2ᵃ × 3ᵇ × 5ᶜ avec a ≤ 3, b ≤ 2, c ≤ 1 : on prend chaque brique au plus autant de fois qu’elle apparaît.\n\nPour les compter : a a 4 choix (0, 1, 2, 3), b en a 3, c en a 2. Donc (3 + 1)(2 + 1)(1 + 1) = 24 diviseurs.\n\nPourquoi « + 1 » : on peut aussi ne pas prendre la brique (exposant 0).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un diviseur se fabrique avec une partie des briques. On ne peut pas utiliser une brique absente (7 ne divise pas 360), ni plus d’exemplaires qu’il n’y en a (2⁴ ne divise pas 360).',
        },
      ],
      exemple: { enonce: 'Nombre de diviseurs de 72.', etapes: ['72 = 2³ × 3².', 'Exposant de 2 : 4 choix (0 à 3). Exposant de 3 : 3 choix (0 à 2).', '4 × 3 = 12 diviseurs.'] },
    },
    {
      id: 'e-pgcd-dec',
      titre: 'Le PGCD avec les décompositions',
      approches: [
        {
          titre: 'Les facteurs communs',
          texte: 'Le PGCD prend chaque facteur premier COMMUN aux deux nombres, avec le plus PETIT exposant.\n\n360 = 2³ × 3² × 5 et 84 = 2² × 3 × 7.\nFacteurs communs : 2 et 3. Plus petits exposants : 2² et 3¹.\nPGCD = 2² × 3 = 12.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On garde les briques que les deux nombres ont en commun, en prenant autant d’exemplaires que celui qui en a le moins.',
        },
      ],
      exemple: { enonce: 'PGCD(72 ; 60).', etapes: ['72 = 2³ × 3² et 60 = 2² × 3 × 5.', 'Communs : 2 (plus petit exposant 2) et 3 (plus petit exposant 1).', 'PGCD = 2² × 3 = 12.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Trois usages',
          texte: '$n = p_1^{α_1} × … × p_k^{α_k}$, avec des pᵢ premiers, de façon unique.\n\nDiviseurs : exposants entre 0 et αᵢ. Nombre de diviseurs : (α₁ + 1)…(αₖ + 1). PGCD : facteurs communs, plus petits exposants.',
        },
        {
          titre: 'Contrôle',
          texte: 'Chaque facteur doit être premier (4, 6, 9, 10, 15 ne le sont pas). Et le produit doit redonner n.',
        },
      ],
      exemple: { enonce: 'Combien de diviseurs a 1260 = 2² × 3² × 5 × 7 ?', etapes: ['(2 + 1)(2 + 1)(1 + 1)(1 + 1) = 36.'] },
    },
    {
      id: 'x-non-premier',
      titre: 'Des facteurs vraiment premiers',
      approches: [
        {
          titre: 'Continuer à décomposer',
          texte: '4 × 9 × 10 = 360, mais 4 = 2², 9 = 3² et 10 = 2 × 5. On continue jusqu’à n’avoir que des nombres premiers : 2³ × 3² × 5.\n\nSans cela, l’écriture n’est pas unique (6 × 60, 8 × 45…).',
        },
        {
          titre: 'Pourquoi c’est important',
          texte: 'La formule du nombre de diviseurs et le calcul du PGCD ne marchent qu’avec des facteurs premiers.',
        },
      ],
      exemple: { enonce: '120 = 8 × 15 : corrige.', etapes: ['8 = 2³ et 15 = 3 × 5.', '120 = 2³ × 3 × 5.'] },
    },
    {
      id: 'x-diviseurs',
      titre: 'Pourquoi « + 1 »',
      approches: [
        {
          titre: 'L’exposant 0 compte',
          texte: 'Pour 2³, l’exposant d’un diviseur peut valoir 0, 1, 2 ou 3 : 4 choix, soit 3 + 1. Les diviseurs de 8 sont 1, 2, 4, 8.\n\nMultiplier les exposants (3 × 2 pour 72) oublie le choix 0.',
        },
        {
          titre: 'On multiplie les choix',
          texte: 'Pour 2³ × 3² : 4 choix pour la puissance de 2 et 3 pour celle de 3, donc 4 × 3 = 12 diviseurs.',
        },
      ],
      exemple: { enonce: 'Diviseurs de 2⁴ × 3.', etapes: ['5 choix pour 2 (0 à 4), 2 choix pour 3 (0 ou 1).', '5 × 2 = 10 diviseurs.'] },
    },
  ],

  hypotheses: [
    { id: 'non-premier', erreurId: 'maths.arithmetique.decomposition-facteurs-non-premiers', libelle: 'tu as peut-être accepté des facteurs qui ne sont pas premiers (4, 9, 10…) dans la décomposition', sondes: ['s-non-premier'], explication: 'x-non-premier', transferts: ['t-non-premier'] },
    { id: 'diviseurs', erreurId: 'maths.arithmetique.nombre-diviseurs-exposants', libelle: 'tu as peut-être multiplié les exposants sans ajouter 1 à chacun', sondes: ['s-diviseurs'], explication: 'x-diviseurs', transferts: ['t-diviseurs'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-theoreme',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-theoreme'] },
      enonce: 'Le théorème de décomposition dit que tout entier n ≥ 2…',
      format: { kind: 'choix', choix: ['s’écrit de façon unique, à l’ordre près, comme un produit de nombres premiers', 's’écrit de plusieurs façons comme un produit de nombres premiers', 'est un nombre premier', 'est un produit de puissances de 2 et de 3'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-theoreme', contexte: 'enonce' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « plusieurs façons » : l’écriture en facteurs PREMIERS est unique. 4 × 9 × 10 n’en est pas une, car ces nombres ne sont pas premiers.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « est premier » : 360 n’est pas premier, mais il se décompose.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « puissances de 2 et de 3 » : il faut tous les premiers. 5 et 7 apparaissent dans 360 et 84.' },
      ],
      retourJuste: 'Oui : existence et unicité.',
      retourFaux: 'Tout n ≥ 2 est un produit de nombres premiers, et cette écriture est unique à l’ordre près.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-diviseur', 'v-reconnaitre'] },
      enonce: 'Laquelle de ces écritures est la décomposition en facteurs premiers de 360 ?',
      format: { kind: 'choix', choix: ['2³ × 3² × 5', '4 × 9 × 10', '2 × 180', '6² × 10'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-decomposition', contexte: '360' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['non-premier'] }, { si: { choix: 3 }, hypotheses: ['non-premier'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 4 × 9 × 10 : le produit fait bien 360, mais 4, 9 et 10 ne sont pas premiers.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 2 × 180 : 180 n’est pas premier, il faut continuer.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 6² × 10 : 6 et 10 ne sont pas premiers.' },
      ],
      retourJuste: 'Oui : 2, 3 et 5 sont premiers.',
      retourFaux: 'Les quatre produits valent 360, mais seule 2³ × 3² × 5 n’utilise que des nombres premiers.',
    },
    {
      id: 'q-diviseur',
      accompagnement: { nouveauxCas: ['v-compter', 'v-diviseur'] },
      enonce: 'Sans calculer, lequel de ces nombres divise 2³ × 3² × 5 ?',
      format: { kind: 'choix', choix: ['2² × 3 × 5', '2⁴', '7', '3³'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-diviseurs', contexte: '360' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 2⁴ : il n’y a que trois 2 dans 2³ × 3² × 5. On ne peut pas en prendre quatre.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 7 : la brique 7 n’apparaît pas dans la décomposition.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 3³ : il n’y a que deux 3 dans la décomposition.' },
      ],
      retourJuste: 'Oui : chaque exposant est au plus celui de 360.',
      retourFaux: 'Un diviseur a les mêmes facteurs premiers avec des exposants plus petits ou égaux : 2² × 3 × 5 convient ; 2⁴ et 3³ dépassent, 7 n’apparaît pas.',
    },
    {
      id: 'q-compter',
      accompagnement: { nouveauxCas: ['v-pgcd', 'v-compter'] },
      enonce: 'Combien 72 = 2³ × 3² a-t-il de diviseurs positifs ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: '72' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['diviseurs'] }],
      retourJuste: 'Oui : (3 + 1)(2 + 1) = 12.',
      retourFaux: '4 choix pour l’exposant de 2 (0 à 3) et 3 pour celui de 3 (0 à 2) : 4 × 3 = 12.',
    },
    {
      id: 'q-pgcd',
      accompagnement: { nouveauxCas: ['v-pb-exposant', 'v-pgcd'] },
      enonce: 'Avec 360 = 2³ × 3² × 5 et 84 = 2² × 3 × 7, calcule PGCD(360 ; 84).',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'pgcd-par-exposants', contexte: '360-84' } },
      retourJuste: 'Oui : 2² × 3 = 12.',
      retourFaux: 'Facteurs communs : 2 et 3. Plus petits exposants : 2² et 3¹. PGCD = 4 × 3 = 12.',
    },
    {
      id: 'q-pb-exposant',
      contexte: 'c-1260',
      accompagnement: { nouveauxCas: ['t-non-premier', 'v-pb-exposant'] },
      enonce: 'Dans la décomposition de 1260 en facteurs premiers, quel est l’exposant de 3 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-exposant', contexte: '1260' } },
      retourJuste: 'Oui : 1260 = 2² × 3² × 5 × 7.',
      retourFaux: 'Le facteur 3 apparaît deux fois : 1260 = 2² × 3² × 5 × 7.',
    },
    {
      id: 'q-pb-nombre',
      contexte: 'c-1260',
      accompagnement: { nouveauxCas: ['v-pgcd', 't-diviseurs'] },
      enonce: 'Combien 1260 a-t-il de diviseurs positifs ?',
      format: { kind: 'nombre', attendu: '36' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: '1260' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['diviseurs'] }],
      retourJuste: 'Oui : 3 × 3 × 2 × 2 = 36.',
      retourFaux: '1260 = 2² × 3² × 5 × 7 : (2 + 1)(2 + 1)(1 + 1)(1 + 1) = 36.',
    },

    // ─── Variantes ───
    {
      id: 'v-theoreme',
      accompagnement: { nouveauxCas: ['v-diviseur', 't-non-premier'] },
      enonce: 'Combien 100 a-t-il de décompositions en facteurs premiers (à l’ordre près) ?',
      format: { kind: 'choix', choix: ['Une seule : 2² × 5²', 'Deux : 2² × 5² et 4 × 25', 'Aucune', 'Une infinité'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'unicite', contexte: '100' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['non-premier'] }],
      retourJuste: 'Oui : c’est l’unicité.',
      retourFaux: 'La décomposition en facteurs premiers est unique : 100 = 2² × 5². 4 × 25 n’en est pas une (4 et 25 ne sont pas premiers).',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-compter', 't-non-premier'] },
      enonce: 'Laquelle de ces écritures est la décomposition en facteurs premiers de 180 ?',
      format: { kind: 'choix', choix: ['2² × 3² × 5', '4 × 45', '2 × 90', '6² × 5'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-decomposition', contexte: '180' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['non-premier'] }, { si: { choix: 3 }, hypotheses: ['non-premier'] }],
      retourJuste: 'Oui.',
      retourFaux: '180 = 2² × 3² × 5 : seuls des nombres premiers. 4, 45, 90 et 6 ne le sont pas.',
    },
    {
      id: 'v-diviseur',
      accompagnement: { nouveauxCas: ['v-pgcd', 't-diviseurs'] },
      enonce: 'Sans calculer, lequel de ces nombres divise 2² × 3³ × 7 ?',
      format: { kind: 'choix', choix: ['2 × 3² × 7', '2³', '5', '3⁴'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-diviseurs', contexte: '756' } },
      retourJuste: 'Oui : exposants 1 ≤ 2, 2 ≤ 3, 1 ≤ 1.',
      retourFaux: '2 × 3² × 7 a des exposants inférieurs ou égaux à ceux de 2² × 3³ × 7. 2³ et 3⁴ dépassent, 5 n’apparaît pas.',
    },
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-pgcd', 't-diviseurs'] },
      enonce: 'Combien 200 = 2³ × 5² a-t-il de diviseurs positifs ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: '200' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['diviseurs'] }],
      retourJuste: 'Oui : (3 + 1)(2 + 1) = 12.',
      retourFaux: '(3 + 1)(2 + 1) = 12 : 4 choix pour la puissance de 2, 3 pour celle de 5.',
    },
    {
      id: 'v-pgcd',
      accompagnement: { nouveauxCas: ['v-pb-exposant', 't-diviseurs'] },
      enonce: 'Avec 360 = 2³ × 3² × 5 et 252 = 2² × 3² × 7, calcule PGCD(360 ; 252).',
      format: { kind: 'nombre', attendu: '36' },
      evaluation: { niveau: 'application', situation: { capacite: 'pgcd-par-exposants', contexte: '360-252' } },
      retourJuste: 'Oui : 2² × 3² = 36.',
      retourFaux: 'Facteurs communs 2 et 3, plus petits exposants 2 et 2 : PGCD = 2² × 3² = 36.',
    },
    {
      id: 'v-pb-exposant',
      contexte: 'c-600',
      accompagnement: { nouveauxCas: ['t-non-premier', 'v-pb-nombre'] },
      enonce: 'Dans la décomposition de 600 en facteurs premiers, quel est l’exposant de 2 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-exposant', contexte: '600' } },
      retourJuste: 'Oui : 600 = 2³ × 3 × 5².',
      retourFaux: 'Le facteur 2 apparaît trois fois : 600 = 2³ × 3 × 5².',
    },
    {
      id: 'v-pb-nombre',
      contexte: 'c-600',
      accompagnement: { nouveauxCas: ['v-pgcd', 't-diviseurs'] },
      enonce: 'Combien 600 a-t-il de diviseurs positifs ?',
      format: { kind: 'nombre', attendu: '24' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: '600' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['diviseurs'] }],
      retourJuste: 'Oui : 4 × 2 × 3 = 24.',
      retourFaux: '600 = 2³ × 3 × 5² : (3 + 1)(1 + 1)(2 + 1) = 24.',
    },

    // ─── Transferts ───
    {
      id: 't-non-premier',
      enonce: 'Un élève écrit : « décomposition de 120 en facteurs premiers : 120 = 8 × 15 ». A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : 8 et 15 ne sont pas premiers ; 120 = 2³ × 3 × 5', 'Oui, car 8 × 15 = 120'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-decomposition', contexte: '120' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['non-premier'] }],
      retourJuste: 'Oui : il faut continuer à décomposer.',
      retourFaux: 'L’égalité est juste, mais 8 = 2³ et 15 = 3 × 5 : la décomposition est 120 = 2³ × 3 × 5.',
    },
    {
      id: 't-diviseurs',
      enonce: 'Combien 48 = 2⁴ × 3 a-t-il de diviseurs positifs ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: '48' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['diviseurs'] }],
      retourJuste: 'Oui : (4 + 1)(1 + 1) = 10.',
      retourFaux: '5 choix pour la puissance de 2 (0 à 4) et 2 pour celle de 3 : 10 diviseurs (1, 2, 3, 4, 6, 8, 12, 16, 24, 48).',
    },

    // ─── Sondes ───
    {
      id: 's-non-premier',
      enonce: 'Dans une décomposition en facteurs premiers, chaque facteur doit être :',
      format: { kind: 'choix', choix: ['un nombre premier', 'n’importe quel entier plus grand que 1'], bonne: 0 },
      sonde: { hypothese: 'non-premier', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Chaque facteur doit être premier : c’est ce qui rend l’écriture unique.',
    },
    {
      id: 's-diviseurs',
      enonce: 'Combien de diviseurs positifs a 2³ = 8 ?',
      format: { kind: 'choix', choix: ['4 : 1, 2, 4 et 8', '3'], bonne: 0 },
      sonde: { hypothese: 'diviseurs', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : exposants 0, 1, 2, 3.',
      retourFaux: '1, 2, 4 et 8 : quatre diviseurs, soit 3 + 1 (l’exposant 0 donne le diviseur 1).',
    },
  ],
};

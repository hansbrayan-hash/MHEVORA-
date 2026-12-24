import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimieAcidesCarboxyliques: Lesson = {
  id: 'chimie-acides-carboxyliques',
  subjectId: 'chimie',
  chapterId: 'acides-carboxyliques',
  notionIds: ['esterification'],
  chapter: 'Les acides carboxyliques et leurs dérivés',
  notion: 'Acides carboxyliques, chlorures d’acyle, anhydrides, esters, amides ; estérification et hydrolyse, rendement, équilibre, saponification',
  title: 'Les acides carboxyliques et leurs dérivés',
  minutes: 50,
  review: 'pending',
  objectives: [
    'nommer un acide carboxylique et ses dérivés',
    'écrire une estérification et une hydrolyse et connaître leurs caractéristiques',
    'calculer le rendement d’une synthèse',
    'utiliser un chlorure d’acyle ou un anhydride pour une synthèse totale',
    'écrire une saponification et expliquer la fabrication d’un savon',
  ],
  blocks: [
    { type: 'section', title: 'Les acides carboxyliques et leurs dérivés' },
    { type: 'definition', term: 'Acide carboxylique', text: 'Composé possédant le groupe carboxyle –COOH. Son nom est « acide » suivi du nom de l’alcane correspondant terminé par « -oïque » : acide éthanoïque CH₃–COOH, acide propanoïque CH₃–CH₂–COOH.' },
    {
      type: 'list', items: [
        'Chlorure d’acyle R–COCl : chlorure d’éthanoyle CH₃–COCl.',
        'Anhydride d’acide R–CO–O–CO–R : anhydride éthanoïque.',
        'Ester R–COO–R′ : éthanoate d’éthyle CH₃–COO–CH₂–CH₃.',
        'Amide R–CO–NH₂ : éthanamide CH₃–CONH₂.',
      ],
    },
    { type: 'note', kind: 'remarque', text: 'Les acides carboxyliques sont des acides faibles : en solution aqueuse, ils réagissent partiellement avec l’eau.' },

    { type: 'section', title: 'Estérification et hydrolyse' },
    { type: 'formula', formula: 'R–COOH + R′–OH ⇌ R–COO–R′ + H₂O', caption: 'Estérification (sens direct) et hydrolyse de l’ester (sens inverse)' },
    { type: 'property', kind: 'propriete', title: 'Caractéristiques', text: 'Ces deux réactions sont lentes, limitées et athermiques : elles conduisent au même état d’équilibre. Pour un mélange équimolaire d’acide et d’alcool primaire, le rendement à l’équilibre est d’environ 67 % (60 % avec un alcool secondaire, 5 % avec un alcool tertiaire).' },
    {
      type: 'list', items: [
        'Un catalyseur (ion H⁺, apporté par l’acide sulfurique) et le chauffage accélèrent la réaction sans changer le rendement.',
        'Mettre un réactif en excès ou éliminer un produit (l’eau ou l’ester au fur et à mesure) améliore le rendement.',
      ],
    },
    { type: 'formula', formula: 'rendement = n(ester obtenu) / n(ester attendu si la réaction était totale)', caption: 'La quantité attendue se calcule avec le réactif limitant' },
    {
      type: 'example', title: 'Calcul de rendement', statement: 'On mélange 0,50 mol d’acide éthanoïque et 0,50 mol d’éthanol. À l’équilibre, on dose 0,17 mol d’acide restant. Calcule le rendement.',
      steps: ['Acide consommé : 0,50 − 0,17 = 0,33 mol, donc 0,33 mol d’ester formé.', 'Si la réaction était totale, on obtiendrait 0,50 mol d’ester.', 'Rendement = 0,33 / 0,50.'],
      result: 'Rendement = 66 %, proche de la valeur attendue pour un alcool primaire.',
    },
    {
      type: 'method', title: 'Calculer un rendement avec un tableau d’avancement', steps: [
        'Écrire l’équation de la réaction ; sous chaque espèce, prévoir une colonne.',
        'Ligne « Départ » : les quantités de matière au début, en mol (0 pour les produits).',
        'Ligne « En cours » : chaque réactif perd x, chaque produit gagne x (x est l’avancement, en mol ; on tient compte des coefficients de l’équation).',
        'Avancement maximal x_max : la valeur de x qui ferait tomber à 0 le premier réactif épuisé, le réactif limitant. C’est ce qu’on obtiendrait si la réaction était totale.',
        'Ligne « Équilibre » : utiliser la mesure de l’énoncé (par exemple l’acide restant) pour trouver la valeur réelle de x.',
        'Rendement = x à l’équilibre / x_max.',
      ],
    },
    {
      type: 'table', table: {
        entetes: ['Quantités (mol)', 'Acide', 'Alcool', 'Ester', 'Eau'],
        lignes: [['Départ', '0,50', '0,50', '0', '0'], ['En cours', '0,50 − x', '0,50 − x', 'x', 'x'], ['Équilibre', '**0,17**', '0,17', '**0,33**', '0,33']],
        legende: 'Exemple ci-dessus : 0,50 − x = 0,17 donne x = 0,33 mol ; x_max = 0,50 mol ; rendement = 0,33 / 0,50 = 66 %.',
      },
    },

    { type: 'section', title: 'Synthèses totales' },
    { type: 'property', kind: 'propriete', title: 'Avec un chlorure d’acyle ou un anhydride', text: 'Remplacer l’acide par un de ses dérivés plus réactifs rend la réaction rapide et totale :', formula: 'R–COCl + R′–OH → R–COO–R′ + HCl\n(R–CO)₂O + R′–OH → R–COO–R′ + R–COOH' },
    { type: 'property', kind: 'propriete', title: 'Synthèse d’un amide', text: 'Un chlorure d’acyle réagit avec l’ammoniac ou une amine :', formula: 'R–COCl + 2 NH₃ → R–CONH₂ + NH₄⁺ + Cl⁻' },

    { type: 'section', title: 'Saponification' },
    { type: 'property', kind: 'propriete', title: 'Hydrolyse basique d’un ester', text: 'Un ester réagit avec une base forte (soude ou potasse) en donnant un ion carboxylate et un alcool. Cette réaction est lente mais totale.', formula: 'R–COO–R′ + HO⁻ → R–COO⁻ + R′–OH' },
    { type: 'text', text: 'Les corps gras (huile de palme, beurre de karité) sont des triglycérides, triesters du glycérol. Leur saponification donne du glycérol et des carboxylates de sodium à longue chaîne : ce sont les savons.' },
    { type: 'note', kind: 'remarque', text: 'L’ion carboxylate d’un savon a une tête hydrophile (–COO⁻) et une longue queue hydrophobe : c’est ce qui lui permet d’entourer et d’enlever les graisses.' },

    {
      type: 'summary', items: [
        'Acide –COOH ; dérivés : chlorure d’acyle, anhydride, ester, amide.',
        'Estérification et hydrolyse : lentes, limitées, athermiques ; 67 % pour un alcool primaire en mélange équimolaire.',
        'Rendement = quantité obtenue / quantité attendue (réactif limitant).',
        'Chlorure d’acyle ou anhydride : estérification rapide et totale.',
        'Saponification : ester + HO⁻ → carboxylate + alcool, totale ; elle produit les savons.',
      ],
    },
  ],
};

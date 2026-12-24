import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonSvtGenetique: Lesson = {
  id: 'svt-genetique',
  subjectId: 'svt',
  chapterId: 'genetique',
  notionIds: ['brassage', 'hybridisme', 'genetique-humaine'],
  chapter: 'Transmission des caractères héréditaires et génétique humaine',
  notion: 'Méiose et fécondation, brassages génétiques, monohybridisme, dihybridisme, arbres généalogiques, maladies géniques et chromosomiques',
  title: 'Transmission des caractères héréditaires',
  minutes: 55,
  review: 'pending',
  objectives: [
    'décrire la méiose et expliquer les brassages inter- et intrachromosomiques',
    'interpréter un croisement en monohybridisme et en dihybridisme',
    'utiliser un échiquier de croisement',
    'analyser un arbre généalogique et déterminer le mode de transmission d’une maladie',
    'évaluer un risque génétique',
  ],
  blocks: [
    { type: 'section', title: 'Méiose, fécondation et brassages' },
    { type: 'definition', term: 'Méiose', text: 'Deux divisions successives qui transforment une cellule diploïde (2n chromosomes) en quatre cellules haploïdes (n chromosomes) : les gamètes. Chez l’humain, 2n = 46 et n = 23.' },
    { type: 'list', items: ['Brassage intrachromosomique : en prophase I, les chromosomes homologues échangent des portions (crossing-over) ; de nouvelles combinaisons d’allèles apparaissent sur un même chromosome.', 'Brassage interchromosomique : en anaphase I, chaque paire d’homologues se sépare au hasard, indépendamment des autres paires. Pour n paires, 2ⁿ combinaisons sont possibles (plus de 8 millions chez l’humain).', 'La fécondation réunit au hasard deux gamètes : elle rétablit la diploïdie et amplifie la diversité.'] },

    { type: 'section', title: 'Monohybridisme' },
    { type: 'definition', term: 'Vocabulaire', text: 'Un gène existe sous plusieurs versions, les allèles. Un individu homozygote a deux allèles identiques, un hétérozygote deux allèles différents. L’allèle dominant s’exprime chez l’hétérozygote ; l’allèle récessif ne s’exprime qu’à l’état homozygote.' },
    {
      type: 'example', title: 'Croisement de deux lignées pures', statement: 'On croise des pois à graines lisses (lignée pure) avec des pois à graines ridées (lignée pure). Toute la F1 est lisse. On croise ensuite les F1 entre eux. Quelles proportions attend-on en F2 ?',
      steps: ['F1 homogène lisse : l’allèle lisse (L) domine l’allèle ridé (r). Les F1 sont hétérozygotes L//r.', 'Chaque F1 produit 50 % de gamètes L et 50 % de gamètes r.', 'Échiquier : L//L, L//r, r//L, r//r (voir le tableau ci-dessous).'],
      result: 'F2 : 3/4 de graines lisses et 1/4 de graines ridées.',
    },
    {
      type: 'method', title: 'Remplir un échiquier de croisement', steps: [
        'Écrire les gamètes possibles de chaque parent. Un hétérozygote L//r donne deux sortes de gamètes : L et r, à parts égales.',
        'Dessiner un tableau : les gamètes du premier parent en haut (une colonne chacun), ceux du second à gauche (une ligne chacun).',
        'Dans chaque case, réunir le gamète de sa ligne et celui de sa colonne : on obtient le génotype d’un descendant.',
        'Traduire chaque génotype en phénotype : dès qu’il y a un allèle dominant, c’est le caractère dominant qui se voit.',
        'Compter les cases : chaque case a la même chance. 3 cases « lisse » sur 4, cela veut dire 3/4 de lisses.',
      ],
    },
    {
      type: 'table', table: {
        entetes: ['Gamètes', 'L', 'r'],
        lignes: [
          ['L', '**L//L lisse**', '**L//r lisse**'],
          ['r', '**r//L lisse**', 'r//r ridé'],
        ],
        legende: 'Échiquier F1 × F1 : en gras, les cases qui contiennent au moins un L (lisses) : 3 sur 4. Une seule case r//r (ridé) : 1 sur 4.',
      },
    },
    { type: 'note', kind: 'astuce', text: 'Le croisement-test (avec un homozygote récessif) révèle le génotype : si la descendance est homogène, l’individu testé est homozygote ; si elle est 1/2 – 1/2, il est hétérozygote.' },
    {
      type: 'table', table: {
        entetes: ['Gamètes', 'L', 'r'],
        lignes: [['r', 'L//r lisse', 'r//r ridé']],
        legende: 'Croisement-test L//r × r//r : le parent r//r ne donne que des gamètes r, donc une seule ligne. 1 case lisse, 1 case ridée : 1/2 – 1/2, l’individu testé était hétérozygote.',
      },
    },

    { type: 'section', title: 'Dihybridisme' },
    { type: 'list', items: ['Deux gènes indépendants (sur des chromosomes différents) : la F2 donne 9/16, 3/16, 3/16, 1/16 ; le croisement-test donne quatre phénotypes en proportions égales (1/4 chacun).', 'Deux gènes liés (sur le même chromosome) : le croisement-test donne deux phénotypes parentaux majoritaires et deux phénotypes recombinés minoritaires, issus des crossing-over.'] },
    { type: 'formula', formula: 'pourcentage de recombinés = (nombre de recombinés / total) × 100', caption: 'Il augmente avec la distance entre les deux gènes sur le chromosome' },

    { type: 'section', title: 'Génétique humaine' },
    {
      type: 'method', title: 'Analyser un arbre généalogique', steps: [
        'Si deux parents sains ont un enfant malade, l’allèle de la maladie est récessif.',
        'Si un enfant malade a toujours au moins un parent malade, l’allèle est probablement dominant.',
        'Si la maladie touche surtout les garçons et se transmet par des mères saines, le gène est probablement porté par le chromosome X.',
        'Écrire les génotypes certains, puis calculer les probabilités demandées.',
      ],
    },
    {
      type: 'example', title: 'Risque de drépanocytose', statement: 'La drépanocytose est une maladie récessive autosomale, fréquente en Afrique centrale. Deux parents sains ont déjà un enfant drépanocytaire. Quel est le risque que leur prochain enfant soit malade ?',
      steps: ['L’enfant malade a le génotype s//s : il a reçu un allèle s de chaque parent.', 'Les parents sains sont donc hétérozygotes A//s.', 'Chaque parent transmet s avec la probabilité 1/2 : 1/2 × 1/2.'],
      result: 'Le risque est de 1/4 à chaque grossesse, quel que soit le nombre d’enfants déjà nés.',
    },
    { type: 'list', items: ['Maladies géniques : dues à la mutation d’un gène (drépanocytose, hémophilie, albinisme).', 'Maladies chromosomiques : dues à une anomalie du nombre ou de la structure des chromosomes, souvent par une mauvaise séparation pendant la méiose (trisomie 21 : trois chromosomes 21).'] },
    { type: 'note', kind: 'remarque', text: 'L’électrophorèse de l’hémoglobine, faite avant le mariage ou à la naissance, permet de connaître son statut (AA, AS ou SS) et d’éclairer les choix des couples. Le conseil génétique informe sans décider à leur place.' },

    {
      type: 'summary', items: [
        'Méiose : 2n → n ; brassages intra- (crossing-over) et interchromosomique ; la fécondation amplifie la diversité.',
        'Monohybridisme : F2 = 3/4 – 1/4 (dominance) ; croisement-test pour connaître le génotype.',
        'Dihybridisme : gènes indépendants 9/3/3/1 ; gènes liés : parentaux majoritaires et recombinés minoritaires.',
        'Deux parents sains avec un enfant malade ⇒ allèle récessif ; risque de 1/4 pour deux hétérozygotes.',
      ],
    },
  ],
};

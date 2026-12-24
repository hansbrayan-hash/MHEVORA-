import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Génétique, sous-chapitre « méiose et fécondation ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les chromosomes vont par paires dans le noyau (classe de seconde) et la mitose.
 */

export const SEANCE_SVT_MEIOSE: Seance = {
  id: 'seance-svt-meiose',
  titre: 'Méiose, fécondation et brassages',
  subjectId: 'svt',
  objectif: 'Décrire la méiose (2n → n, deux divisions), expliquer le brassage intrachromosomique (crossing-over, prophase I) et interchromosomique (anaphase I, 2ⁿ combinaisons), et le rôle de la fécondation.',
  objectifs: [
    'Distinguer cellule diploïde et haploïde.',
    'Décrire le résultat de la méiose.',
    'Situer les deux brassages.',
    'Calculer le nombre de combinaisons 2ⁿ.',
  ],
  chapterId: 'genetique',
  notions: ['brassage'],
  competencyId: 'svt.genetique.brassage',
  sousChapitre: 'svt/genetique/meiose-fecondation',
  review: 'pending',
  variantes: {
    'q-ploidie': ['v-ploidie'],
    'q-resultat': ['v-resultat'],
    'q-brassages': ['v-brassages'],
    'q-combinaisons': ['v-combinaisons'],
  },
  limite: 'Description des grandes étapes ; le détail des phases de la mitose n’est pas repris.',

  deroule: [
    { kind: 'explication', id: 'e-meiose' },
    { kind: 'question', id: 'q-ploidie' },
    { kind: 'question', id: 'q-resultat' },
    { kind: 'explication', id: 'e-brassages' },
    { kind: 'question', id: 'q-brassages' },
    { kind: 'question', id: 'q-combinaisons' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-meiose',
      titre: 'Fabriquer des gamètes : la méiose',
      approches: [
        {
          titre: 'De 2n à n',
          texte: 'Tu sais que les chromosomes vont par PAIRES (les chromosomes HOMOLOGUES, l’un venu du père, l’autre de la mère). Une cellule qui a ses paires complètes est DIPLOÏDE : on note 2n chromosomes. Une cellule qui n’a qu’un chromosome de chaque paire est HAPLOÏDE : n chromosomes.\n\nLa MÉIOSE comprend DEUX divisions successives. Elle transforme une cellule diploïde (2n) en QUATRE cellules haploïdes (n) : les GAMÈTES. Chez l’humain, 2n = 46 et n = 23.',
        },
        {
          titre: 'Pourquoi c’est utile',
          texte: 'À la FÉCONDATION, deux gamètes (n + n) s’unissent : la cellule-œuf retrouve 2n. Sans la méiose, le nombre de chromosomes doublerait à chaque génération.',
        },
      ],
      exemple: { enonce: 'Une espèce a 2n = 8.', etapes: ['Ses gamètes ont n = 4 chromosomes.', 'La cellule-œuf a 4 + 4 = 8.'] },
    },
    {
      id: 'e-brassages',
      titre: 'Deux façons de mélanger les allèles',
      approches: [
        {
          titre: 'Intra- et interchromosomique',
          texte: 'Tu sais que la méiose sépare les paires. Elle mélange aussi l’information génétique :\n• BRASSAGE INTRACHROMOSOMIQUE : en PROPHASE I, deux homologues échangent des portions (CROSSING-OVER) : de nouvelles combinaisons d’allèles apparaissent SUR un même chromosome.\n• BRASSAGE INTERCHROMOSOMIQUE : en ANAPHASE I, chaque paire se sépare AU HASARD, indépendamment des autres.\n\nPour n paires, cela donne 2ⁿ combinaisons de chromosomes possibles dans les gamètes. La fécondation, en réunissant deux gamètes au hasard, amplifie encore cette diversité.',
        },
        {
          titre: 'Calcul',
          texte: 'n = 3 paires : 2³ = 2 × 2 × 2 = 8 combinaisons. Chez l’humain, 2²³ : plus de 8 millions.',
        },
      ],
      exemple: { enonce: 'Combien de gamètes différents (sans crossing-over) pour n = 2 ?', etapes: ['2² = 4.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Méiose : deux divisions, une cellule 2n → quatre gamètes n.\nBrassage intrachromosomique : crossing-over en prophase I.\nBrassage interchromosomique : séparation au hasard des homologues en anaphase I ; 2ⁿ combinaisons.\nFécondation : n + n → 2n, et diversité amplifiée.',
        },
        {
          titre: 'Se vérifier',
          texte: '« Intra » = à l’intérieur d’un chromosome ; « inter » = entre les chromosomes.',
        },
      ],
      exemple: { enonce: 'Chat : 2n = 38.', etapes: ['Gamètes : n = 19.'] },
    },
    {
      id: 'x-brassages',
      titre: 'Ne pas confondre les deux brassages',
      approches: [
        {
          titre: 'Où et quand',
          texte: 'Le crossing-over est un ÉCHANGE de morceaux entre deux homologues : il modifie le contenu d’UN chromosome (intra), en prophase I. La séparation au hasard des paires ne modifie aucun chromosome : elle change la COMBINAISON de chromosomes reçue par chaque gamète (inter), en anaphase I.',
        },
        {
          titre: 'Repère',
          texte: 'Prophase I : intra (crossing-over). Anaphase I : inter (hasard des paires).',
        },
      ],
      exemple: { enonce: 'Un chromosome porte A et b au lieu de A et B.', etapes: ['Combinaison nouvelle sur un chromosome : intra.'] },
    },
    {
      id: 'x-puissance',
      titre: '2ⁿ, ce n’est pas 2 × n',
      approches: [
        {
          titre: 'Chaque paire double le nombre',
          texte: 'Chaque paire a 2 façons de se placer, et elles se combinent : pour 3 paires, 2 × 2 × 2 = 8, et non 2 × 3 = 6. On multiplie 2 par lui-même autant de fois qu’il y a de paires : c’est 2ⁿ.',
        },
        {
          titre: 'Repère',
          texte: 'Une paire de plus : deux fois plus de combinaisons.',
        },
      ],
      exemple: { enonce: 'n = 4.', etapes: ['2⁴ = 16, pas 8.'] },
    },
  ],

  hypotheses: [
    { id: 'intra-inter', erreurId: 'svt.genetique.intra-inter', libelle: 'tu as peut-être confondu brassage intrachromosomique et interchromosomique', sondes: ['s-brassages'], explication: 'x-brassages', transferts: ['t-brassages'] },
    { id: 'deux-fois-n', erreurId: 'svt.genetique.puissance-2n', libelle: 'tu as peut-être calculé 2 × n au lieu de 2ⁿ', sondes: ['s-combinaisons'], explication: 'x-puissance', transferts: ['t-combinaisons'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ploidie',
      accompagnement: { nouveauxCas: ['v-resultat', 'v-ploidie'] },
      enonce: 'Une cellule qui possède un seul chromosome de chaque paire est :',
      format: { kind: 'choix', choix: ['haploïde (n)', 'diploïde (2n)', 'homologue', 'triploïde'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ploidie', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Diploïde : les paires complètes.' },
        { si: { choix: 2 }, texte: 'Homologues désigne les deux chromosomes d’une même paire.' },
        { si: { choix: 3 }, texte: 'Triploïde : trois exemplaires.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un de chaque paire : haploïde.',
    },
    {
      id: 'q-resultat',
      accompagnement: { nouveauxCas: ['v-brassages', 'v-resultat'] },
      enonce: 'Chez le maïs, 2n = 20. Combien de chromosomes possède un gamète de maïs ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-meiose', contexte: 'mais' } },
      pourquoiFaux: [{ si: { valeur: '20' }, texte: 'La méiose divise le nombre par deux : n = 10.' }, { si: { valeur: '40' }, texte: 'Le gamète en a deux fois moins, pas deux fois plus.' }],
      retourJuste: 'Oui.',
      retourFaux: 'n = 20 ÷ 2 = 10.',
    },
    {
      id: 'q-brassages',
      accompagnement: { raisonnement: 'r-crossing', guidage: ['g-intra'], nouveauxCas: ['v-combinaisons', 'v-brassages'] },
      enonce: 'Classe chaque événement selon le brassage qu’il réalise.',
      format: {
        kind: 'classement',
        elements: ['Crossing-over entre homologues', 'Séparation au hasard des paires', 'Prophase I', 'Anaphase I'],
        categories: [{ id: 'intra', label: 'Intrachromosomique' }, { id: 'inter', label: 'Interchromosomique' }],
        attendu: ['intra', 'inter', 'intra', 'inter'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'brassages', contexte: 'evenements' } },
      indice: 'Le crossing-over modifie l’intérieur d’un chromosome.',
      diagnostics: [{ si: { element: 0, categorie: 'inter' }, hypotheses: ['intra-inter'] }, { si: { element: 1, categorie: 'intra' }, hypotheses: ['intra-inter'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'inter' }, texte: 'L’échange se fait à l’intérieur des chromosomes : intra.' },
        { si: { element: 1, categorie: 'intra' }, texte: 'Les chromosomes ne changent pas : c’est leur combinaison qui change (inter).' },
        { si: { element: 2, categorie: 'inter' }, texte: 'Le crossing-over a lieu en prophase I.' },
        { si: { element: 3, categorie: 'intra' }, texte: 'Les homologues se séparent en anaphase I.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Prophase I : crossing-over (intra) ; anaphase I : hasard des paires (inter).',
    },
    {
      id: 'q-combinaisons',
      accompagnement: { nouveauxCas: ['v-ploidie', 'v-combinaisons'] },
      enonce: 'Une espèce possède 2n = 8, donc 4 paires. Sans crossing-over, combien de combinaisons de chromosomes ses gamètes peuvent-ils avoir ?',
      format: { kind: 'nombre', attendu: '16' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaisons', contexte: 'quatre-paires' } },
      indice: 'Chaque paire offre 2 possibilités : 2 × 2 × 2 × 2.',
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['deux-fois-n'] }],
      pourquoiFaux: [{ si: { valeur: '8' }, texte: 'C’est 2⁴ = 16, et non 2 × 4.' }],
      retourJuste: 'Oui : 2⁴ = 16.',
      retourFaux: '2⁴ = 16.',
    },

    // ─── Variantes ───
    {
      id: 'v-ploidie',
      accompagnement: { nouveauxCas: ['v-resultat', 'v-brassages'] },
      enonce: 'Une cellule de peau humaine possède 46 chromosomes. Elle est :',
      format: { kind: 'choix', choix: ['diploïde', 'haploïde', 'un gamète', 'triploïde'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ploidie', contexte: 'peau' } },
      retourJuste: 'Oui : 2n = 46.',
      retourFaux: 'Paires complètes : diploïde.',
    },
    {
      id: 'v-resultat',
      accompagnement: { nouveauxCas: ['v-brassages', 'v-combinaisons'] },
      enonce: 'Combien de cellules une méiose produit-elle à partir d’une cellule ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-meiose', contexte: 'nombre-cellules' } },
      retourJuste: 'Oui : deux divisions successives.',
      retourFaux: 'Deux divisions : 4 cellules.',
    },
    {
      id: 'v-brassages',
      accompagnement: { nouveauxCas: ['v-combinaisons', 'v-ploidie'] },
      enonce: 'Le crossing-over se produit pendant :',
      format: { kind: 'choix', choix: ['la prophase I', 'l’anaphase I', 'la fécondation', 'la mitose'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'brassages', contexte: 'moment' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intra-inter'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Prophase I.',
    },
    {
      id: 'v-combinaisons',
      accompagnement: { nouveauxCas: ['v-ploidie', 'v-resultat'] },
      enonce: 'Pour n = 3 paires, combien de combinaisons de chromosomes dans les gamètes ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaisons', contexte: 'trois-paires' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['deux-fois-n'] }],
      retourJuste: 'Oui : 2³.',
      retourFaux: '2³ = 8.',
    },

    // ─── Transferts ───
    {
      id: 't-brassages',
      enonce: 'Un chromosome de gamète porte l’allèle A (venu du père) et l’allèle b (venu de la mère) sur le même chromosome. Quel brassage explique cette combinaison ?',
      format: { kind: 'choix', choix: ['Intrachromosomique (crossing-over)', 'Interchromosomique', 'La fécondation', 'La mitose'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'brassages', contexte: 'allele-mixte' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intra-inter'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Allèles mélangés sur un même chromosome : crossing-over.',
    },
    {
      id: 't-combinaisons',
      enonce: 'Le pois a 2n = 14. Sans crossing-over, combien de combinaisons de chromosomes ses gamètes peuvent-ils avoir ?',
      format: { kind: 'nombre', attendu: '128' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaisons', contexte: 'pois' } },
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['deux-fois-n'] }],
      retourJuste: 'Oui : n = 7, 2⁷ = 128.',
      retourFaux: 'n = 7 paires : 2⁷ = 128.',
    },

    // ─── Sondes ───
    {
      id: 's-brassages',
      enonce: 'La séparation au hasard des paires de chromosomes réalise le brassage :',
      format: { kind: 'choix', choix: ['interchromosomique', 'intrachromosomique'], bonne: 0 },
      sonde: { hypothese: 'intra-inter', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Interchromosomique.',
    },
    {
      id: 's-combinaisons',
      enonce: 'Pour 5 paires, le nombre de combinaisons est :',
      format: { kind: 'choix', choix: ['2⁵ = 32', '2 × 5 = 10'], bonne: 0 },
      sonde: { hypothese: 'deux-fois-n', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '2⁵ = 32.',
    },

    // ─── Appui ───
    {
      id: 'r-crossing',
      appui: 'raisonnement',
      enonce: 'Le crossing-over modifie-t-il le contenu d’un chromosome ?',
      format: { kind: 'choix', choix: ['Oui : il échange des portions entre homologues', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intra-inter'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Il crée de nouvelles combinaisons d’allèles sur un chromosome.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-intra',
      appui: 'guidage',
      enonce: 'Un brassage qui agit À L’INTÉRIEUR d’un chromosome est dit :',
      format: { kind: 'choix', choix: ['intrachromosomique', 'interchromosomique'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intra-inter'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '« Intra » signifie à l’intérieur.' }],
      retourJuste: 'Exact : le crossing-over est intra.',
      retourFaux: 'Intrachromosomique.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Génétique, sous-chapitre « maladies géniques et chromosomiques ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le gène, ses allèles, et la méiose qui sépare les chromosomes (séances précédentes).
 */

export const SEANCE_SVT_MALADIES: Seance = {
  id: 'seance-svt-maladies',
  titre: 'Maladies géniques et chromosomiques',
  subjectId: 'svt',
  objectif: 'Distinguer une maladie génique (mutation d’un gène) d’une maladie chromosomique (anomalie du nombre ou de la structure des chromosomes), expliquer l’origine méiotique de la trisomie 21 et le rôle du dépistage et du conseil génétique.',
  objectifs: [
    'Définir maladie génique et maladie chromosomique.',
    'Classer des maladies connues.',
    'Expliquer l’origine de la trisomie 21.',
    'Comprendre l’électrophorèse et le conseil génétique.',
  ],
  chapterId: 'genetique',
  notions: ['genetique-humaine'],
  competencyId: 'svt.genetique.risque',
  sousChapitre: 'svt/genetique/maladies-geniques-chromosomiques',
  review: 'pending',
  variantes: {
    'q-definir': ['v-definir'],
    'q-classer': ['v-classer'],
    'q-trisomie': ['v-trisomie'],
    'q-depistage': ['v-depistage'],
  },
  limite: 'Exemples du programme ; pas de détail moléculaire des mutations.',

  deroule: [
    { kind: 'explication', id: 'e-types' },
    { kind: 'question', id: 'q-definir' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-trisomie' },
    { kind: 'question', id: 'q-trisomie' },
    { kind: 'question', id: 'q-depistage' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-types',
      titre: 'Un gène modifié ou un chromosome en trop',
      approches: [
        {
          titre: 'Deux familles de maladies',
          texte: 'Tu sais qu’un gène existe en plusieurs allèles et qu’il est porté par un chromosome. Une maladie héréditaire peut venir :\n\n• d’un GÈNE : une MUTATION change un allèle, qui ne fonctionne plus normalement. Ce sont les maladies GÉNIQUES : drépanocytose, hémophilie, albinisme ;\n• des CHROMOSOMES : une anomalie de leur NOMBRE ou de leur STRUCTURE. Ce sont les maladies CHROMOSOMIQUES : trisomie 21 (trois chromosomes 21 au lieu de deux).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Génique : une « faute » dans un gène. Chromosomique : un chromosome en trop, en moins ou abîmé.',
        },
      ],
      exemple: { enonce: 'Caryotype à 47 chromosomes, trois chromosomes 21.', etapes: ['Anomalie du nombre.', 'Maladie chromosomique.'] },
    },
    {
      id: 'e-trisomie',
      titre: 'D’où vient la trisomie 21 ? Comment dépister ?',
      approches: [
        {
          titre: 'Une erreur de méiose',
          texte: 'Tu sais que la méiose sépare les deux chromosomes de chaque paire. Si, chez un parent, les deux chromosomes 21 NE SE SÉPARENT PAS, un gamète reçoit deux chromosomes 21 (n + 1 = 24). Fécondé par un gamète normal (23), il donne une cellule-œuf à 47 chromosomes, dont trois 21 : c’est la trisomie 21.\n\nPour les maladies géniques comme la drépanocytose, l’ÉLECTROPHORÈSE de l’hémoglobine révèle le statut AA, AS ou SS, avant le mariage ou à la naissance. Le CONSEIL GÉNÉTIQUE informe les couples sans décider à leur place.',
        },
        {
          titre: 'Calcul',
          texte: 'Gamète anormal 24 + gamète normal 23 = 47 chromosomes.',
        },
      ],
      exemple: { enonce: 'Électrophorèse : une seule bande S.', etapes: ['Statut SS.', 'Personne drépanocytaire.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Maladie génique : mutation d’un gène (drépanocytose, hémophilie, albinisme).\nMaladie chromosomique : anomalie du nombre ou de la structure des chromosomes (trisomie 21).\nTrisomie 21 : non-séparation des chromosomes 21 pendant la méiose ; 47 chromosomes.\nÉlectrophorèse : statut AA, AS ou SS ; le conseil génétique informe.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le caryotype est-il normal ? Oui : maladie génique possible ; non : chromosomique.',
        },
      ],
      exemple: { enonce: 'Hémophilie, caryotype normal.', etapes: ['Maladie génique.'] },
    },
    {
      id: 'x-types',
      titre: 'Génique ou chromosomique ?',
      approches: [
        {
          titre: 'Ce qui est touché',
          texte: 'La drépanocytose est due à une mutation du gène de l’hémoglobine : le caryotype est normal (46 chromosomes). Elle est GÉNIQUE, même si elle est grave et héréditaire. La trisomie 21 est un chromosome entier en trop : elle est CHROMOSOMIQUE. Ce n’est pas la gravité qui compte, mais ce qui est touché.',
        },
        {
          titre: 'Repère',
          texte: 'Un allèle : génique. Un chromosome entier : chromosomique.',
        },
      ],
      exemple: { enonce: 'Albinisme.', etapes: ['Caryotype normal : génique.'] },
    },
    {
      id: 'x-origine',
      titre: 'La trisomie naît dans un gamète',
      approches: [
        {
          titre: 'Non-séparation',
          texte: 'La trisomie 21 n’est pas « attrapée » ni transmise comme un allèle récessif : elle vient le plus souvent d’une ERREUR de méiose. Les deux chromosomes 21 restent ensemble et partent dans le même gamète, qui en porte deux. Après fécondation, l’enfant en a trois.',
        },
        {
          titre: 'Repère',
          texte: 'Gamète à 24 + gamète à 23 → 47.',
        },
      ],
      exemple: { enonce: 'Gamète à 22 chromosomes fécondé par un gamète normal.', etapes: ['45 chromosomes : monosomie.'] },
    },
  ],

  hypotheses: [
    { id: 'genique-chromo', erreurId: 'svt.genetique.genique-chromosomique', libelle: 'tu as peut-être confondu maladie génique et maladie chromosomique', sondes: ['s-classer'], explication: 'x-types', transferts: ['t-classer'] },
    { id: 'origine-trisomie', erreurId: 'svt.genetique.origine-trisomie', libelle: 'tu ignores peut-être que la trisomie 21 vient d’une non-séparation des chromosomes pendant la méiose', sondes: ['s-trisomie'], explication: 'x-origine', transferts: ['t-trisomie'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definir',
      accompagnement: { nouveauxCas: ['v-classer', 'v-definir'] },
      enonce: 'Une maladie génique est due à :',
      format: { kind: 'choix', choix: ['la mutation d’un gène', 'un chromosome en trop', 'un microbe', 'une mauvaise alimentation'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir', contexte: 'genique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['genique-chromo'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un chromosome en trop : maladie chromosomique.' },
        { si: { choix: 2 }, texte: 'Une maladie infectieuse n’est pas héréditaire.' },
        { si: { choix: 3 }, texte: 'Une carence n’est pas une maladie génétique.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Mutation d’un gène.',
    },
    {
      id: 'q-classer',
      accompagnement: { raisonnement: 'r-caryotype', guidage: ['g-gene'], nouveauxCas: ['v-trisomie', 'v-classer'] },
      enonce: 'Classe chaque maladie.',
      format: {
        kind: 'classement',
        elements: ['Drépanocytose', 'Trisomie 21', 'Hémophilie', 'Albinisme'],
        categories: [{ id: 'genique', label: 'Génique' }, { id: 'chromo', label: 'Chromosomique' }],
        attendu: ['genique', 'chromo', 'genique', 'genique'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-maladies', contexte: 'quatre' } },
      indice: 'Laquelle correspond à un chromosome entier en trop ?',
      diagnostics: [{ si: { element: 0, categorie: 'chromo' }, hypotheses: ['genique-chromo'] }, { si: { element: 1, categorie: 'genique' }, hypotheses: ['genique-chromo'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'chromo' }, texte: 'Drépanocytose : mutation du gène de l’hémoglobine.' },
        { si: { element: 1, categorie: 'genique' }, texte: 'Trisomie 21 : un chromosome 21 en trop.' },
        { si: { element: 2, categorie: 'chromo' }, texte: 'Hémophilie : mutation d’un gène de la coagulation.' },
        { si: { element: 3, categorie: 'chromo' }, texte: 'Albinisme : mutation d’un gène de la pigmentation.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Seule la trisomie 21 est chromosomique.',
    },
    {
      id: 'q-trisomie',
      accompagnement: { nouveauxCas: ['v-depistage', 'v-trisomie'] },
      enonce: 'Un gamète a reçu deux chromosomes 21 à cause d’une erreur de méiose. Fécondé par un gamète normal, combien de chromosomes aura la cellule-œuf ?',
      format: { kind: 'nombre', attendu: '47' },
      evaluation: { niveau: 'application', situation: { capacite: 'origine-trisomie', contexte: 'calcul' } },
      diagnostics: [{ si: { valeur: '46' }, hypotheses: ['origine-trisomie'] }],
      pourquoiFaux: [{ si: { valeur: '46' }, texte: 'Le gamète anormal en a 24 : 24 + 23 = 47.' }],
      retourJuste: 'Oui.',
      retourFaux: '24 + 23 = 47.',
    },
    {
      id: 'q-depistage',
      accompagnement: { nouveauxCas: ['v-definir', 'v-depistage'] },
      enonce: 'Avant leur mariage, deux fiancés font une électrophorèse de l’hémoglobine : tous deux sont AS. Quel est le rôle du conseil génétique ?',
      format: { kind: 'choix', choix: ['Les informer du risque de 1/4 par enfant, sans décider à leur place', 'Leur interdire de se marier', 'Les soigner', 'Changer leurs gènes'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'depistage', contexte: 'fiances' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le conseil informe ; la décision appartient au couple.' },
        { si: { choix: 2 }, texte: 'Ils sont porteurs sains, pas malades.' },
        { si: { choix: 3 }, texte: 'Le conseil génétique ne modifie pas les gènes.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Informer, sans décider.',
    },

    // ─── Variantes ───
    {
      id: 'v-definir',
      accompagnement: { nouveauxCas: ['v-classer', 'v-trisomie'] },
      enonce: 'Une maladie chromosomique est due à :',
      format: { kind: 'choix', choix: ['une anomalie du nombre ou de la structure des chromosomes', 'la mutation d’un seul allèle', 'un virus', 'le manque de fer'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir', contexte: 'chromosomique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['genique-chromo'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Anomalie des chromosomes.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-trisomie', 'v-depistage'] },
      enonce: 'Le caryotype d’un enfant drépanocytaire montre :',
      format: { kind: 'choix', choix: ['46 chromosomes normaux', '47 chromosomes', '45 chromosomes', 'un chromosome 21 en trop'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-maladies', contexte: 'caryotype' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['genique-chromo'] }, { si: { choix: 3 }, hypotheses: ['genique-chromo'] }],
      retourJuste: 'Oui : maladie génique.',
      retourFaux: 'Caryotype normal : la mutation ne se voit pas.',
    },
    {
      id: 'v-trisomie',
      accompagnement: { nouveauxCas: ['v-depistage', 'v-definir'] },
      enonce: 'Combien de chromosomes possède un gamète issu d’une non-séparation de la paire 21 et qui contient les deux chromosomes 21 ?',
      format: { kind: 'nombre', attendu: '24' },
      evaluation: { niveau: 'application', situation: { capacite: 'origine-trisomie', contexte: 'gamete' } },
      diagnostics: [{ si: { valeur: '23' }, hypotheses: ['origine-trisomie'] }],
      retourJuste: 'Oui : 23 + 1.',
      retourFaux: 'Un chromosome de plus : 24.',
    },
    {
      id: 'v-depistage',
      accompagnement: { nouveauxCas: ['v-definir', 'v-classer'] },
      enonce: 'L’électrophorèse de l’hémoglobine permet de connaître :',
      format: { kind: 'choix', choix: ['le statut AA, AS ou SS', 'le groupe sanguin', 'le nombre de chromosomes', 'le sexe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'depistage', contexte: 'electrophorese' } },
      retourJuste: 'Oui.',
      retourFaux: 'AA, AS ou SS.',
    },

    // ─── Transferts ───
    {
      id: 't-classer',
      enonce: 'Une élève affirme : « La drépanocytose est chromosomique, car elle est grave et héréditaire. » Que répondre ?',
      format: { kind: 'choix', choix: ['Elle est génique : mutation d’un gène, caryotype normal', 'Elle a raison', 'Elle est infectieuse', 'Elle est chromosomique mais non héréditaire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-maladies', contexte: 'affirmation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['genique-chromo'] }, { si: { choix: 3 }, hypotheses: ['genique-chromo'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Génique : seul un gène est touché.',
    },
    {
      id: 't-trisomie',
      enonce: 'Les deux parents d’un enfant trisomique 21 ont des caryotypes normaux. Quelle est l’explication la plus probable ?',
      format: { kind: 'choix', choix: ['Une non-séparation des chromosomes 21 lors de la méiose d’un parent', 'Les deux parents sont porteurs d’un allèle récessif', 'Une infection pendant la grossesse', 'Une mutation du gène de l’hémoglobine'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'origine-trisomie', contexte: 'parents' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['origine-trisomie'] }, { si: { choix: 2 }, hypotheses: ['origine-trisomie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Erreur de méiose dans un gamète.',
    },

    // ─── Sondes ───
    {
      id: 's-classer',
      enonce: 'La drépanocytose est une maladie :',
      format: { kind: 'choix', choix: ['génique', 'chromosomique'], bonne: 0 },
      sonde: { hypothese: 'genique-chromo', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Génique.',
    },
    {
      id: 's-trisomie',
      enonce: 'La trisomie 21 vient le plus souvent :',
      format: { kind: 'choix', choix: ['d’une erreur de méiose', 'd’un allèle récessif des parents'], bonne: 0 },
      sonde: { hypothese: 'origine-trisomie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'D’une erreur de méiose.',
    },

    // ─── Appui ───
    {
      id: 'r-caryotype',
      appui: 'raisonnement',
      enonce: 'Le caryotype d’un enfant trisomique 21 compte :',
      format: { kind: 'choix', choix: ['47 chromosomes', '46 chromosomes'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['genique-chromo'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Il a un chromosome 21 en trop.' }],
      retourJuste: 'Exact : anomalie de nombre, donc chromosomique.',
      retourFaux: '47.',
    },
    {
      id: 'g-gene',
      appui: 'guidage',
      enonce: 'Les autres maladies (drépanocytose, hémophilie, albinisme) ont un caryotype normal. Elles sont donc :',
      format: { kind: 'choix', choix: ['géniques', 'chromosomiques'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['genique-chromo'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Caryotype normal : seul un gène est touché.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Géniques.',
    },
  ],
};

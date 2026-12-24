import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Génétique, sous-chapitre « monohybridisme et dihybridisme ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la méiose sépare les deux allèles d'un gène dans des gamètes différents (séance précédente).
 */

export const SEANCE_SVT_HYBRIDISME: Seance = {
  id: 'seance-svt-hybridisme',
  titre: 'Monohybridisme et dihybridisme',
  subjectId: 'svt',
  objectif: 'Interpréter un croisement de lignées pures (dominance, F1, F2 3/4 – 1/4), utiliser un échiquier et le croisement-test, et distinguer gènes indépendants et gènes liés en dihybridisme.',
  objectifs: [
    'Employer allèle, homozygote, hétérozygote, dominant, récessif.',
    'Prévoir les proportions de la F2.',
    'Interpréter un croisement-test.',
    'Reconnaître des gènes liés ou indépendants.',
  ],
  chapterId: 'genetique',
  notions: ['hybridisme'],
  competencyId: 'svt.genetique.brassage',
  sousChapitre: 'svt/genetique/monohybridisme-dihybridisme',
  review: 'pending',
  variantes: {
    'q-vocabulaire': ['v-vocabulaire'],
    'q-f2': ['v-f2'],
    'q-test': ['v-test'],
    'q-lies': ['v-lies'],
  },
  limite: 'Dominance complète ; deux gènes au plus.',

  deroule: [
    { kind: 'explication', id: 'e-mono' },
    { kind: 'question', id: 'q-vocabulaire' },
    { kind: 'question', id: 'q-f2' },
    { kind: 'explication', id: 'e-di' },
    { kind: 'question', id: 'q-test' },
    { kind: 'question', id: 'q-lies' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-mono',
      titre: 'Un gène, deux allèles',
      approches: [
        {
          titre: 'Vocabulaire et F2',
          texte: 'Tu sais que la méiose sépare les deux allèles d’un gène dans des gamètes différents. Un gène existe en versions appelées ALLÈLES. HOMOZYGOTE : deux allèles identiques (L//L) ; HÉTÉROZYGOTE : deux allèles différents (L//r). L’allèle DOMINANT s’exprime chez l’hétérozygote ; le RÉCESSIF ne s’exprime qu’à l’état homozygote.\n\nPois lisses × pois ridés (lignées pures) : toute la F1 est lisse, donc L domine r, et les F1 sont L//r. Chaque F1 donne 1/2 de gamètes L et 1/2 de gamètes r.\n\nOn les range dans un ÉCHIQUIER : gamètes d’un parent en haut, de l’autre à gauche ; chaque case réunit les deux. 3 cases sur 4 contiennent L : 3/4 lisses.',
          tableau: { entetes: ['Gamètes', 'L', 'r'], lignes: [['L', '**L//L lisse**', '**L//r lisse**'], ['r', '**r//L lisse**', 'r//r ridé']], legende: 'En gras : au moins un L, donc lisse.' },
        },
        {
          titre: 'L’échiquier F1 × F1',
          texte: 'On range les gamètes dans un tableau : ceux d’un parent en haut, ceux de l’autre à gauche. Chaque case réunit le gamète de sa ligne et celui de sa colonne : c’est un descendant possible, et chaque case a la même chance.\n\nTrois cases sur quatre contiennent L, donc sont lisses : F2 = 3/4 lisses et 1/4 ridés.',
          tableau: { entetes: ['Gamètes', 'L', 'r'], lignes: [['L', '**L//L lisse**', '**L//r lisse**'], ['r', '**r//L lisse**', 'r//r ridé']], legende: 'En gras : au moins un L, donc lisse.' },
        },
      ],
      exemple: { enonce: 'Génotype d’un pois ridé.', etapes: ['Le récessif s’exprime seulement homozygote.', 'r//r.'] },
    },
    {
      id: 'e-di',
      titre: 'Croisement-test et deux gènes',
      approches: [
        {
          titre: 'Croisement-test',
          texte: 'Tu sais qu’un individu dominant peut être L//L ou L//r. Pour le savoir, on le croise avec un HOMOZYGOTE RÉCESSIF (r//r) : c’est le CROISEMENT-TEST. Descendance toute dominante : l’individu était homozygote. Descendance 1/2 – 1/2 : il était hétérozygote.\n\nAvec DEUX gènes, le croisement-test d’un double hétérozygote révèle leur position :\n• gènes INDÉPENDANTS (chromosomes différents) : quatre phénotypes à 1/4 chacun ;\n• gènes LIÉS (même chromosome) : deux phénotypes PARENTAUX majoritaires et deux RECOMBINÉS minoritaires, issus des crossing-over.',
        },
        {
          titre: 'En F2',
          texte: 'Deux gènes indépendants donnent en F2 : 9/16, 3/16, 3/16, 1/16.',
        },
      ],
      exemple: { enonce: 'Test-cross : 45 %, 45 %, 5 %, 5 %.', etapes: ['Proportions inégales : gènes liés.', 'Les 5 % sont les recombinés.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'F1 homogène : l’allèle exprimé est dominant.\nF1 × F1 : F2 = 3/4 dominant, 1/4 récessif.\nCroisement-test (× homozygote récessif) : 100 % ⇒ homozygote ; 1/2 – 1/2 ⇒ hétérozygote.\nDeux gènes : 4 × 1/4 ⇒ indépendants ; parentaux majoritaires ⇒ liés.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Écris toujours les gamètes avant de remplir l’échiquier.',
        },
      ],
      exemple: { enonce: 'L//r × r//r.', etapes: ['Gamètes L, r et r.', '1/2 L//r (lisses), 1/2 r//r (ridés).'], tableau: { entetes: ['Gamètes', 'L', 'r'], lignes: [['r', 'L//r lisse', 'r//r ridé']] } },
    },
    {
      id: 'x-f2',
      titre: 'Compter les cases de l’échiquier',
      approches: [
        {
          titre: 'Le dominant suffit',
          texte: 'Dans l’échiquier L//L, L//r, r//L, r//r, chaque case qui contient au moins un L est LISSE, car L domine. Il y en a trois sur quatre : 3/4. Seule r//r est ridée : 1/4. Répondre 1/2 – 1/2 revient à oublier la dominance ou à oublier une case.',
          tableau: { entetes: ['Gamètes', 'L', 'r'], lignes: [['L', '**L//L lisse**', '**L//r lisse**'], ['r', '**r//L lisse**', 'r//r ridé']], legende: 'En gras : au moins un L, donc lisse.' },
        },
        {
          titre: 'Repère',
          texte: 'Hétérozygote × hétérozygote : 3/4 – 1/4.',
        },
      ],
      exemple: { enonce: 'F2 de 400 pois.', etapes: ['300 lisses, 100 ridés.'] },
    },
    {
      id: 'x-lies',
      titre: 'Égales ou inégales ?',
      approches: [
        {
          titre: 'Ce que disent les proportions',
          texte: 'Si deux gènes sont sur des chromosomes différents, leurs allèles se répartissent au hasard (brassage interchromosomique) : quatre types de gamètes en quantités égales, donc quatre phénotypes à 1/4. S’ils sont sur le même chromosome, ils restent ensemble sauf crossing-over : les combinaisons parentales dominent.',
        },
        {
          titre: 'Repère',
          texte: 'Proportions égales : indépendants. Inégales : liés.',
        },
      ],
      exemple: { enonce: 'Test-cross : 25 %, 25 %, 25 %, 25 %.', etapes: ['Gènes indépendants.'] },
    },
  ],

  hypotheses: [
    { id: 'f2-moitie', erreurId: 'svt.genetique.proportions-f2', libelle: 'tu as peut-être oublié la dominance en comptant les cases de l’échiquier', sondes: ['s-f2'], explication: 'x-f2', transferts: ['t-f2'] },
    { id: 'lies-independants', erreurId: 'svt.genetique.genes-lies', libelle: 'tu as peut-être confondu gènes liés et gènes indépendants', sondes: ['s-lies'], explication: 'x-lies', transferts: ['t-lies'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-vocabulaire',
      accompagnement: { nouveauxCas: ['v-f2', 'v-vocabulaire'] },
      enonce: 'Un individu de génotype L//r est :',
      format: { kind: 'choix', choix: ['hétérozygote', 'homozygote dominant', 'homozygote récessif', 'haploïde'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'vocabulaire', contexte: 'genotype' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Homozygote : deux allèles identiques.' },
        { si: { choix: 2 }, texte: 'Il possède un allèle L : il n’est pas r//r.' },
        { si: { choix: 3 }, texte: 'Il a deux allèles : il est diploïde.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Deux allèles différents : hétérozygote.',
    },
    {
      id: 'q-f2',
      accompagnement: { raisonnement: 'r-cases', guidage: ['g-dominant'], nouveauxCas: ['v-test', 'v-f2'] },
      enonce: 'On croise entre eux des pois F1 L//r (L dominant, lisse). Quelle proportion de pois lisses attend-on en F2 ?',
      tableau: { entetes: ['Gamètes', 'L', 'r'], lignes: [['L', '?', '?'], ['r', '?', '?']], legende: 'Remplis l’échiquier dans ta tête : chaque case = gamète de la ligne + gamète de la colonne.' },
      format: { kind: 'choix', choix: ['3/4', '1/2', '1/4', '100 %'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'proportions-f2', contexte: 'pois' } },
      indice: 'Fais l’échiquier : combien de cases contiennent au moins un L ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['f2-moitie'] }, { si: { choix: 2 }, hypotheses: ['f2-moitie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L//r est aussi lisse : 3 cases sur 4.' },
        { si: { choix: 2 }, texte: '1/4, c’est la part des ridés r//r.' },
        { si: { choix: 3 }, texte: 'r//r apparaît en F2 : tout n’est pas lisse.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3/4 lisses.',
    },
    {
      id: 'q-test',
      accompagnement: { nouveauxCas: ['v-lies', 'v-test'] },
      enonce: 'Un cobaye noir (noir dominant) croisé avec un cobaye blanc (récessif) donne 6 noirs et 5 blancs. Le cobaye noir était :',
      format: { kind: 'choix', choix: ['hétérozygote', 'homozygote', 'récessif', 'impossible à savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'croisement-test', contexte: 'cobaye' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un homozygote n’aurait donné que des noirs.' },
        { si: { choix: 2 }, texte: 'Il est noir : il porte l’allèle dominant.' },
        { si: { choix: 3 }, texte: 'Le croisement-test permet justement de savoir.' },
      ],
      retourJuste: 'Oui : environ 1/2 – 1/2.',
      retourFaux: '1/2 – 1/2 : hétérozygote.',
    },
    {
      id: 'q-lies',
      accompagnement: { nouveauxCas: ['v-vocabulaire', 'v-lies'] },
      enonce: 'Croisement-test d’un double hétérozygote : 410, 400, 95 et 95 descendants selon les phénotypes. Les deux gènes sont :',
      format: { kind: 'choix', choix: ['liés', 'indépendants', 'dominants tous les deux', 'récessifs'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'genes-lies', contexte: 'effectifs' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lies-independants'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Indépendants : quatre classes égales, ce qui n’est pas le cas.' },
        { si: { choix: 2 }, texte: 'La question porte sur la position des gènes.' },
        { si: { choix: 3 }, texte: 'La question porte sur la position des gènes.' },
      ],
      retourJuste: 'Oui : deux classes parentales majoritaires.',
      retourFaux: 'Inégales : liés.',
    },

    // ─── Variantes ───
    {
      id: 'v-vocabulaire',
      accompagnement: { nouveauxCas: ['v-f2', 'v-test'] },
      enonce: 'Un allèle qui ne s’exprime qu’à l’état homozygote est :',
      format: { kind: 'choix', choix: ['récessif', 'dominant', 'hétérozygote', 'lié'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'vocabulaire', contexte: 'recessif' } },
      retourJuste: 'Oui.',
      retourFaux: 'Récessif.',
    },
    {
      id: 'v-f2',
      accompagnement: { nouveauxCas: ['v-test', 'v-lies'] },
      enonce: 'F2 de 800 plants issus de F1 hétérozygotes (fleur rouge dominante). Combien de plants à fleurs blanches attend-on ?',
      format: { kind: 'nombre', attendu: '200' },
      evaluation: { niveau: 'application', situation: { capacite: 'proportions-f2', contexte: 'fleurs' } },
      diagnostics: [{ si: { valeur: '400' }, hypotheses: ['f2-moitie'] }],
      retourJuste: 'Oui : 1/4 de 800.',
      retourFaux: '1/4 × 800 = 200.',
    },
    {
      id: 'v-test',
      accompagnement: { nouveauxCas: ['v-lies', 'v-vocabulaire'] },
      enonce: 'Le croisement-test consiste à croiser l’individu étudié avec :',
      format: { kind: 'choix', choix: ['un homozygote récessif', 'un homozygote dominant', 'un hétérozygote', 'un individu de la F1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'croisement-test', contexte: 'definition' } },
      retourJuste: 'Oui : ses gamètes ne masquent rien.',
      retourFaux: 'Un homozygote récessif.',
    },
    {
      id: 'v-lies',
      accompagnement: { nouveauxCas: ['v-vocabulaire', 'v-f2'] },
      enonce: 'Croisement-test d’un double hétérozygote : 250, 248, 251, 251. Les gènes sont :',
      format: { kind: 'choix', choix: ['indépendants', 'liés', 'sur le chromosome X', 'identiques'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'genes-lies', contexte: 'egaux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lies-independants'] }],
      retourJuste: 'Oui : quatre classes égales.',
      retourFaux: 'Égales : indépendants.',
    },

    // ─── Transferts ───
    {
      id: 't-f2',
      enonce: 'Un éleveur croise entre eux des poulets hétérozygotes pour la crête (crête simple récessive). Sur 120 poussins, combien auront une crête simple ?',
      format: { kind: 'nombre', attendu: '30' },
      evaluation: { niveau: 'application', situation: { capacite: 'proportions-f2', contexte: 'poulets' } },
      diagnostics: [{ si: { valeur: '60' }, hypotheses: ['f2-moitie'] }],
      retourJuste: 'Oui : 1/4 de 120.',
      retourFaux: 'Récessif homozygote : 1/4 × 120 = 30.',
    },
    {
      id: 't-lies',
      enonce: 'Chez la drosophile, un croisement-test donne 41 %, 41 %, 9 % et 9 %. Que conclure ?',
      format: { kind: 'choix', choix: ['Gènes liés ; 18 % de recombinés', 'Gènes indépendants', 'Gènes liés sans crossing-over', 'Erreur de comptage'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'genes-lies', contexte: 'drosophile' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lies-independants'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Parentaux majoritaires : liés ; recombinés 9 + 9 = 18 %.',
    },

    // ─── Sondes ───
    {
      id: 's-f2',
      enonce: 'Dans l’échiquier L//r × L//r, combien de cases sur 4 donnent le phénotype dominant ?',
      tableau: { entetes: ['Gamètes', 'L', 'r'], lignes: [['L', 'L//L', 'L//r'], ['r', 'r//L', 'r//r']] },
      format: { kind: 'choix', choix: ['3', '2'], bonne: 0 },
      sonde: { hypothese: 'f2-moitie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '3.',
    },
    {
      id: 's-lies',
      enonce: 'Quatre phénotypes en proportions égales au croisement-test indiquent des gènes :',
      format: { kind: 'choix', choix: ['indépendants', 'liés'], bonne: 0 },
      sonde: { hypothese: 'lies-independants', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Indépendants.',
    },

    // ─── Appui ───
    {
      id: 'r-cases',
      appui: 'raisonnement',
      enonce: 'L’échiquier F1 × F1 donne L//L, L//r, r//L, r//r. Un pois L//r est-il lisse ?',
      format: { kind: 'choix', choix: ['Oui, car L domine', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['f2-moitie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’allèle dominant s’exprime chez l’hétérozygote.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-dominant',
      appui: 'guidage',
      enonce: 'Donc combien de cases sur 4 sont lisses ?',
      format: { kind: 'choix', choix: ['3', '1'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['f2-moitie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L//L, L//r et r//L sont lisses.' }],
      retourJuste: 'Exact : 3/4.',
      retourFaux: '3 cases.',
    },
  ],
};

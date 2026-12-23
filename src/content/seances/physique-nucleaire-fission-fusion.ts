import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Nucléaire, sous-chapitre « fission et fusion ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : lois de Soddy et énergie de liaison (séances précédentes).
 */

export const SEANCE_PHYSIQUE_NUCLEAIRE_FISSION_FUSION: Seance = {
  id: 'seance-physique-nucleaire-fission-fusion',
  titre: 'Fission et fusion',
  subjectId: 'physique',
  objectif: 'Distinguer fission (noyau lourd scindé) et fusion (noyaux légers réunis), compléter leurs équations par conservation de A et Z, et calculer l’énergie libérée E = |Δm| c² à partir de la perte de masse.',
  objectifs: [
    'Distinguer fission et fusion.',
    'Compléter une équation de fission en conservant A et Z.',
    'Savoir que l’énergie libérée vient d’une perte de masse.',
    'Calculer l’énergie libérée E = |Δm| × 931,5 MeV.',
  ],
  chapterId: 'nucleaire',
  notions: ['energie-liaison'],
  competencyId: 'physique.nucleaire.bilan',
  sousChapitre: 'physique/nucleaire/fission-fusion',
  review: 'pending',
  variantes: {
    'q-distinguer': ['v-distinguer'],
    'q-neutrons': ['v-neutrons'],
    'q-energie': ['v-energie'],
    'q-masse': ['v-masse'],
  },
  limite: 'Le fonctionnement détaillé d’un réacteur (modérateur, barres de contrôle) se découvre en lecture.',

  deroule: [
    { kind: 'explication', id: 'e-fission-fusion' },
    { kind: 'question', id: 'q-distinguer' },
    { kind: 'question', id: 'q-neutrons' },
    { kind: 'explication', id: 'e-bilan' },
    { kind: 'question', id: 'q-masse' },
    { kind: 'question', id: 'q-energie' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-fission-fusion',
      titre: 'Casser ou assembler des noyaux',
      approches: [
        {
          titre: 'Deux réactions provoquées',
          texte: 'Tu connais les lois de Soddy (conservation de A et de Z). Deux réactions nucléaires libèrent beaucoup d’énergie.\n\n• FISSION : un noyau LOURD (uranium 235), frappé par un neutron, se casse en deux noyaux plus légers et libère 2 ou 3 neutrons. Ces neutrons provoquent d’autres fissions : réaction en chaîne (centrales).\n\n• FUSION : deux noyaux LÉGERS (isotopes de l’hydrogène) s’assemblent en un noyau plus lourd. C’est l’énergie du Soleil ; elle exige des températures énormes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Fission : un gros noyau → deux moyens.\nFusion : deux petits noyaux → un plus gros.\n\nExemple de fusion : ²₁H + ³₁H → ⁴₂He + ¹₀n.',
        },
      ],
      exemple: { enonce: '¹₀n + ²³⁵₉₂U → ⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + x ¹₀n. Combien de neutrons ?', etapes: ['A : 1 + 235 = 94 + 140 + x, donc x = 2.', 'Z : 92 = 38 + 54 ✔.'] },
    },
    {
      id: 'e-bilan',
      titre: 'D’où vient l’énergie ?',
      approches: [
        {
          titre: 'Une perte de masse',
          texte: 'Tu sais qu’une masse correspond à une énergie (1 u ↔ 931,5 MeV). Dans une fission ou une fusion, la masse des produits est PLUS PETITE que celle des réactifs. Cette masse perdue est transformée en énergie libérée :\nE_libérée = (m_réactifs − m_produits) × c²\nsoit, en MeV : |Δm| (en u) × 931,5.\n\nLe nombre de nucléons est conservé, mais pas la masse.\n\nUne fission d’uranium libère environ 200 MeV ; une fusion D + T environ 17,6 MeV, mais pour beaucoup moins de matière.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Perte de masse 0,2 u → 0,2 × 931,5 ≈ 186 MeV libérés.\n\nPlus de masse perdue = plus d’énergie libérée.',
        },
      ],
      exemple: { enonce: 'Fusion : perte de masse 0,0189 u.', etapes: ['E = 0,0189 × 931,5.', 'E ≈ 17,6 MeV.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Fission : noyau lourd + neutron → deux noyaux moyens + neutrons (réaction en chaîne).\nFusion : noyaux légers → noyau plus lourd (Soleil).\nConservation de A et Z, mais la masse DIMINUE.\nE_libérée = |Δm| × 931,5 MeV.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Si tu trouves que les produits pèsent plus que les réactifs, la réaction ne libère pas d’énergie.',
        },
      ],
      exemple: { enonce: 'Δm = 0,215 u (fission).', etapes: ['E ≈ 200 MeV.'] },
    },
    {
      id: 'x-masse',
      titre: 'La masse n’est pas conservée',
      approches: [
        {
          titre: 'Nucléons conservés, masse non',
          texte: 'Les lois de Soddy conservent A (le NOMBRE de nucléons) et Z. Mais la MASSE totale diminue : les nucléons sont plus fortement liés dans les produits, et la différence de masse est devenue énergie (E = Δm c²).',
        },
        {
          titre: 'Repère',
          texte: 'Compter les nucléons ≠ peser.',
        },
      ],
      exemple: { enonce: 'Fission de U 235.', etapes: ['A conservé : 236 de chaque côté.', 'Masse des produits plus petite d’environ 0,2 u.'] },
    },
    {
      id: 'x-distinguer',
      titre: 'Lourd qui se casse, légers qui s’unissent',
      approches: [
        {
          titre: 'Regarder les réactifs',
          texte: 'Si un seul gros noyau (uranium, plutonium) est cassé par un neutron : FISSION. Si deux petits noyaux (hydrogène, deutérium, tritium) se réunissent : FUSION. Le Soleil fonctionne par fusion ; les centrales actuelles par fission.',
        },
        {
          titre: 'Mot-clé',
          texte: 'Fission = fissure (casser). Fusion = fusionner (réunir).',
        },
      ],
      exemple: { enonce: '²₁H + ²₁H → ³₂He + ¹₀n.', etapes: ['Deux noyaux légers réunis.', 'Fusion.'] },
    },
  ],

  hypotheses: [
    { id: 'masse-conservee', erreurId: 'physique.nucleaire.masse-conservee-reaction', libelle: 'tu penses peut-être que la masse se conserve dans une réaction nucléaire', sondes: ['s-masse'], explication: 'x-masse', transferts: ['t-masse'] },
    { id: 'confusion-fission-fusion', erreurId: 'physique.nucleaire.fission-fusion-confondues', libelle: 'tu as peut-être confondu fission et fusion', sondes: ['s-distinguer'], explication: 'x-distinguer', transferts: ['t-distinguer'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-distinguer',
      accompagnement: { nouveauxCas: ['v-neutrons', 'v-distinguer'] },
      enonce: 'Range chaque réaction : fission ou fusion ?',
      format: {
        kind: 'classement',
        elements: ['¹₀n + ²³⁵₉₂U → ⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + 2 ¹₀n', '²₁H + ³₁H → ⁴₂He + ¹₀n', 'La source d’énergie du Soleil'],
        categories: [{ id: 'fission', label: 'Fission' }, { id: 'fusion', label: 'Fusion' }],
        attendu: ['fission', 'fusion', 'fusion'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'distinguer-reactions', contexte: 'trois-cas' } },
      diagnostics: [{ si: { element: 0, categorie: 'fusion' }, hypotheses: ['confusion-fission-fusion'] }, { si: { element: 1, categorie: 'fission' }, hypotheses: ['confusion-fission-fusion'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'fusion' }, texte: 'Un noyau lourd (uranium) se casse en deux : c’est une fission.' },
        { si: { element: 1, categorie: 'fission' }, texte: 'Deux noyaux légers d’hydrogène se réunissent : fusion.' },
        { si: { element: 2, categorie: 'fission' }, texte: 'Dans le Soleil, des noyaux d’hydrogène fusionnent en hélium.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Fission : un noyau lourd se casse. Fusion : des noyaux légers s’unissent (Soleil).',
    },
    {
      id: 'q-neutrons',
      accompagnement: { nouveauxCas: ['v-masse', 'v-neutrons'] },
      enonce: '¹₀n + ²³⁵₉₂U → ⁹²₃₆Kr + ¹⁴¹₅₆Ba + x ¹₀n. Combien de neutrons x sont libérés ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-fission', contexte: 'krypton' } },
      indice: 'Conservation de A : 1 + 235 = 92 + 141 + x.',
      pourquoiFaux: [
        { si: { valeur: '2' }, texte: 'Tu as peut-être oublié le neutron incident : 1 + 235 = 236 ; 236 − 233 = 3.' },
        { si: { valeur: '0' }, texte: 'Vérifie : 92 + 141 = 233, il manque 3 nucléons pour faire 236.' },
      ],
      retourJuste: 'Oui : 236 = 233 + 3.',
      retourFaux: '1 + 235 = 236 ; 92 + 141 = 233 ; x = 3.',
    },
    {
      id: 'q-masse',
      accompagnement: { nouveauxCas: ['v-energie', 'v-masse'] },
      enonce: 'Dans une fission, la masse totale des produits est :',
      format: { kind: 'choix', choix: ['plus petite que celle des réactifs', 'égale à celle des réactifs', 'plus grande que celle des réactifs', 'nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'perte-masse', contexte: 'fission' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['masse-conservee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le nombre de nucléons est conservé, mais pas la masse : une partie est devenue énergie.' },
        { si: { choix: 2 }, texte: 'Si la masse augmentait, il faudrait fournir de l’énergie au lieu d’en libérer.' },
        { si: { choix: 3 }, texte: 'Les produits sont des noyaux bien réels, avec une masse.' },
      ],
      retourJuste: 'Oui : la masse perdue devient énergie.',
      retourFaux: 'La masse diminue ; cette perte |Δm| est libérée sous forme d’énergie (E = |Δm| c²).',
    },
    {
      id: 'q-energie',
      accompagnement: { raisonnement: 'r-energie', guidage: ['g-produit'], nouveauxCas: ['v-distinguer', 'v-energie'] },
      enonce: 'Dans une fusion deutérium-tritium, la perte de masse vaut 0,0189 u (1 u ↔ 931,5 MeV). Énergie libérée, en MeV, à 0,1 près ?',
      format: { kind: 'nombre', attendu: '17.6', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-liberee', contexte: 'fusion-dt' } },
      indice: 'E = 0,0189 × 931,5.',
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['masse-conservee'] }],
      pourquoiFaux: [
        { si: { valeur: '0' }, texte: 'La masse n’est pas conservée : la perte de 0,0189 u devient énergie.' },
        { si: { valeur: '176' }, texte: 'Vérifie la virgule : 0,0189 × 931,5 ≈ 17,6.' },
      ],
      retourJuste: 'Oui : environ 17,6 MeV.',
      retourFaux: 'E = 0,0189 × 931,5 ≈ 17,6 MeV.',
    },

    // ─── Variantes ───
    {
      id: 'v-distinguer',
      accompagnement: { nouveauxCas: ['v-neutrons', 't-distinguer'] },
      enonce: 'Les centrales nucléaires actuelles produisent de l’électricité grâce à :',
      format: { kind: 'choix', choix: ['la fission de l’uranium', 'la fusion de l’hydrogène', 'la radioactivité α', 'la combustion du charbon'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'distinguer-reactions', contexte: 'centrale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['confusion-fission-fusion'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Les centrales actuelles utilisent la fission de l’uranium 235.',
    },
    {
      id: 'v-neutrons',
      accompagnement: { nouveauxCas: ['v-masse', 'v-energie'] },
      enonce: '¹₀n + ²³⁵₉₂U → ⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + x ¹₀n. Valeur de x ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-fission', contexte: 'strontium' } },
      retourJuste: 'Oui : 236 = 234 + 2.',
      retourFaux: '236 − (94 + 140) = 2.',
    },
    {
      id: 'v-masse',
      accompagnement: { nouveauxCas: ['v-energie', 'v-distinguer'] },
      enonce: 'Dans une fusion, que devient la masse perdue ?',
      format: { kind: 'choix', choix: ['Elle est libérée sous forme d’énergie', 'Elle disparaît sans rien produire', 'Elle se transforme en neutrons supplémentaires', 'Il n’y a pas de masse perdue'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'perte-masse', contexte: 'fusion' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['masse-conservee'] }],
      retourJuste: 'Oui : E = |Δm| c².',
      retourFaux: 'La masse perdue devient énergie : E = |Δm| c².',
    },
    {
      id: 'v-energie',
      accompagnement: { nouveauxCas: ['v-distinguer', 'v-neutrons'] },
      enonce: 'Une fission s’accompagne d’une perte de masse de 0,2 u (1 u ↔ 931,5 MeV). Énergie libérée, en MeV, à 0,1 près ?',
      format: { kind: 'nombre', attendu: '186.3', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-liberee', contexte: 'fission-0.2' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['masse-conservee'] }],
      retourJuste: 'Oui : 0,2 × 931,5 = 186,3 MeV.',
      retourFaux: 'E = 0,2 × 931,5 = 186,3 MeV.',
    },

    // ─── Transferts ───
    {
      id: 't-masse',
      enonce: 'Un élève affirme : « Dans une réaction nucléaire, A et Z sont conservés, donc la masse aussi. » Qu’en penses-tu ?',
      format: { kind: 'choix', choix: ['Faux : le nombre de nucléons est conservé, mais la masse diminue', 'Vrai : rien ne se perd', 'Vrai pour la fission, faux pour la fusion', 'Faux : A n’est pas conservé'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'perte-masse', contexte: 'affirmation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['masse-conservee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'A et Z sont conservés, mais la masse diminue : la différence devient énergie.',
    },
    {
      id: 't-distinguer',
      enonce: 'Le projet ITER cherche à reproduire sur Terre la réaction qui fait briller le Soleil. Il s’agit :',
      format: { kind: 'choix', choix: ['d’une fusion', 'd’une fission', 'd’une radioactivité β⁻', 'd’une combustion'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'distinguer-reactions', contexte: 'iter' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['confusion-fission-fusion'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le Soleil fonctionne par fusion de noyaux légers.',
    },

    // ─── Sondes ───
    {
      id: 's-masse',
      enonce: 'Dans une réaction nucléaire qui libère de l’énergie, la masse totale :',
      format: { kind: 'choix', choix: ['diminue', 'se conserve'], bonne: 0 },
      sonde: { hypothese: 'masse-conservee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle diminue : la masse perdue devient énergie.',
    },
    {
      id: 's-distinguer',
      enonce: 'La fusion, c’est :',
      format: { kind: 'choix', choix: ['deux noyaux légers qui s’unissent', 'un noyau lourd qui se casse'], bonne: 0 },
      sonde: { hypothese: 'confusion-fission-fusion', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Fusion : des noyaux légers s’unissent.',
    },

    // ─── Appui ───
    {
      id: 'r-energie',
      appui: 'raisonnement',
      enonce: 'D’où vient l’énergie libérée par la fusion ?',
      format: { kind: 'choix', choix: ['D’une perte de masse : E = |Δm| c²', 'Des électrons arrachés', 'De la chaleur fournie au départ', 'Des neutrons qui se multiplient'], bonne: 0 },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['masse-conservee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce sont les noyaux qui réagissent, pas les électrons.' },
        { si: { choix: 2 }, texte: 'La chaleur de départ permet aux noyaux de se rapprocher, mais l’énergie libérée est bien plus grande.' },
        { si: { choix: 3 }, texte: 'Le nombre de nucléons est conservé ; c’est la masse qui diminue.' },
      ],
      retourJuste: 'Exact. On convertit donc la perte de masse en énergie.',
      retourFaux: 'L’énergie vient de la masse perdue : E = |Δm| × 931,5 MeV.',
    },
    {
      id: 'g-produit',
      appui: 'guidage',
      enonce: '0,0189 × 931,5 ≈ ? Donne le résultat en MeV, à 0,1 près.',
      format: { kind: 'nombre', attendu: '17.6', tolerance: 0.1 },
      pourquoiFaux: [{ si: { valeur: '176' }, texte: 'Environ 0,02 × 900 = 18 : le résultat est proche de 17,6, pas 176.' }],
      retourJuste: 'Exact : environ 17,6 MeV.',
      retourFaux: '0,0189 × 931,5 ≈ 17,6 MeV.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Alcools, sous-chapitre « déshydratation ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'hydratation d'un alcène (séance « préparation »), dont c'est la réaction inverse.
 */

export const SEANCE_CHIMIE_ALCOOLS_DESHYDRATATION: Seance = {
  id: 'seance-chimie-alcools-deshydratation',
  titre: 'La déshydratation des alcools',
  subjectId: 'chimie',
  objectif: 'Distinguer la déshydratation intramoléculaire (vers 170 °C, alcène) et intermoléculaire (vers 140 °C, étheroxyde), et écrire leurs équations avec l’eau formée.',
  objectifs: [
    'Savoir qu’une déshydratation retire une molécule d’eau.',
    'Associer 170 °C à l’alcène et 140 °C à l’étheroxyde.',
    'Écrire les deux équations à partir de l’éthanol.',
    'Exploiter la stœchiométrie de la déshydratation intermoléculaire.',
  ],
  chapterId: 'alcools',
  notions: ['alcools'],
  competencyId: 'chimie.alcools.oxydation',
  sousChapitre: 'chimie/alcools/deshydratation',
  review: 'pending',
  variantes: {
    'q-alcene': ['v-alcene'],
    'q-temperatures': ['v-temperatures'],
    'q-eau': ['v-eau'],
    'q-ether': ['v-ether'],
  },
  limite: 'Catalyseur : acide sulfurique ou alumine ; la régiosélectivité (règle de Zaïtsev) n’est pas traitée.',

  deroule: [
    { kind: 'explication', id: 'e-deshydratation' },
    { kind: 'question', id: 'q-alcene' },
    { kind: 'question', id: 'q-eau' },
    { kind: 'explication', id: 'e-deux-voies' },
    { kind: 'question', id: 'q-temperatures' },
    { kind: 'question', id: 'q-ether' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-deshydratation',
      titre: 'Retirer de l’eau',
      approches: [
        {
          titre: 'L’inverse de l’hydratation',
          texte: 'Tu as vu que l’hydratation ajoute H₂O à un alcène pour donner un alcool. La DÉSHYDRATATION fait l’inverse : on RETIRE une molécule d’eau à l’alcool, en milieu acide et à chaud.\n\nDéshydratation intramoléculaire (dans une seule molécule), vers 170 °C :\nCH₃–CH₂OH → CH₂=CH₂ + H₂O\nOn obtient un ALCÈNE (ici l’éthène) et de l’eau.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Alcool − H₂O = alcène.\nÉthanol C₂H₆O − H₂O = éthène C₂H₄.',
        },
      ],
      exemple: { enonce: 'Propan-1-ol vers 170 °C.', etapes: ['On retire OH et un H voisin.', 'Propène CH₂=CH–CH₃ + H₂O.'] },
    },
    {
      id: 'e-deux-voies',
      titre: '170 °C ou 140 °C',
      approches: [
        {
          titre: 'Deux produits selon la température',
          texte: 'Tu connais la voie à 170 °C. Vers 140 °C, l’eau est retirée ENTRE DEUX molécules d’alcool : c’est la déshydratation intermoléculaire. On obtient un ÉTHEROXYDE R–O–R :\n2 CH₃–CH₂OH → CH₃–CH₂–O–CH₂–CH₃ + H₂O\n(éthoxyéthane, l’« éther » des pharmacies).\n\nRésumé :\n• ~170 °C → alcène (1 molécule d’alcool) ;\n• ~140 °C → étheroxyde (2 molécules d’alcool).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plus chaud (170) → alcène. Un peu moins chaud (140) → éther.\n\n2 moles d’éthanol donnent 1 mole d’éther et 1 mole d’eau.',
        },
      ],
      exemple: { enonce: 'Méthanol vers 140 °C.', etapes: ['2 CH₃OH → CH₃–O–CH₃ + H₂O.', 'Méthoxyméthane.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Déshydratation : on retire H₂O (milieu acide, chaud).\n~170 °C, intramoléculaire : alcool → alcène + H₂O.\n~140 °C, intermoléculaire : 2 alcools → étheroxyde R–O–R + H₂O.',
        },
        {
          titre: 'Se vérifier',
          texte: 'L’eau est toujours un produit de la déshydratation.',
        },
      ],
      exemple: { enonce: 'Éthanol à 170 °C.', etapes: ['Éthène + eau.'] },
    },
    {
      id: 'x-temperatures',
      titre: '170 alcène, 140 éther',
      approches: [
        {
          titre: 'Ne pas inverser',
          texte: 'À la température la plus haute (~170 °C), chaque molécule d’alcool perd seule une molécule d’eau : on obtient un alcène. À ~140 °C, deux molécules s’unissent par leur oxygène en perdant une molécule d’eau : on obtient un étheroxyde.',
        },
        {
          titre: 'Repère',
          texte: '« 170, c’est 1 molécule ; 140, c’est 2 molécules. »',
        },
      ],
      exemple: { enonce: 'On veut de l’éthène.', etapes: ['Chauffer vers 170 °C.'] },
    },
    {
      id: 'x-eau',
      titre: 'L’eau est un produit',
      approches: [
        {
          titre: 'Déshydrater = enlever l’eau',
          texte: 'Le mot le dit : « dés-hydrat-ation », on enlève l’eau. Une molécule H₂O se forme à partir du OH et d’un H de l’alcool. Ce n’est pas du dihydrogène (celui-ci vient de la réaction avec le sodium), ni du dioxygène.',
        },
        {
          titre: 'Contrôle',
          texte: 'C₂H₆O → C₂H₄ + H₂O : les atomes se conservent.',
        },
      ],
      exemple: { enonce: 'Propan-2-ol, 170 °C.', etapes: ['Propène + H₂O.'] },
    },
  ],

  hypotheses: [
    { id: 'temperatures-inversees', erreurId: 'chimie.alcools.deshydratation-temperatures-inversees', libelle: 'tu as peut-être inversé les températures : 170 °C donne l’alcène, 140 °C l’étheroxyde', sondes: ['s-temperatures'], explication: 'x-temperatures', transferts: ['t-temperatures'] },
    { id: 'eau-oubliee', erreurId: 'chimie.alcools.deshydratation-sans-eau', libelle: 'tu as peut-être oublié que la déshydratation forme de l’eau', sondes: ['s-eau'], explication: 'x-eau', transferts: ['t-eau'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-alcene',
      accompagnement: { nouveauxCas: ['v-eau', 'v-alcene'] },
      enonce: 'On chauffe de l’éthanol vers 170 °C en présence d’acide sulfurique. Quel produit organique obtient-on ?',
      format: { kind: 'choix', choix: ['L’éthène CH₂=CH₂', 'L’éthoxyéthane', 'L’éthanal', 'L’éthane'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'produit-deshydratation', contexte: 'ethanol-170' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperatures-inversees'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’étheroxyde se forme vers 140 °C. À 170 °C, chaque molécule perd seule son eau : alcène.' },
        { si: { choix: 2 }, texte: 'L’éthanal est un produit d’oxydation.' },
        { si: { choix: 3 }, texte: 'L’éthane n’a pas de double liaison ; la déshydratation en crée une.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Vers 170 °C : CH₃–CH₂OH → CH₂=CH₂ + H₂O.',
    },
    {
      id: 'q-eau',
      accompagnement: { nouveauxCas: ['v-temperatures', 'v-eau'] },
      enonce: 'Quel est l’autre produit, toujours présent, d’une déshydratation d’alcool ?',
      format: { kind: 'choix', choix: ['L’eau H₂O', 'Le dihydrogène H₂', 'Le dioxygène O₂', 'Le dioxyde de carbone'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'eau-produite', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-oubliee'] }, { si: { choix: 2 }, hypotheses: ['eau-oubliee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le dihydrogène se dégage avec le sodium. La déshydratation retire de l’EAU.' },
        { si: { choix: 2 }, texte: 'L’oxygène part avec deux H : sous forme d’eau.' },
        { si: { choix: 3 }, texte: 'La chaîne carbonée n’est pas détruite.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Déshydratation = on retire une molécule d’eau.',
    },
    {
      id: 'q-temperatures',
      accompagnement: { raisonnement: 'r-temperatures', guidage: ['g-molecules'], nouveauxCas: ['v-ether', 'v-temperatures'] },
      enonce: 'Range chaque condition selon le produit obtenu à partir de l’éthanol.',
      format: {
        kind: 'classement',
        elements: ['Vers 170 °C', 'Vers 140 °C', 'Une seule molécule perd de l’eau', 'Deux molécules s’unissent en perdant de l’eau'],
        categories: [{ id: 'alcene', label: 'Éthène (alcène)' }, { id: 'ether', label: 'Éthoxyéthane (étheroxyde)' }],
        attendu: ['alcene', 'ether', 'alcene', 'ether'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conditions-deshydratation', contexte: 'quatre-cas' } },
      diagnostics: [{ si: { element: 0, categorie: 'ether' }, hypotheses: ['temperatures-inversees'] }, { si: { element: 1, categorie: 'alcene' }, hypotheses: ['temperatures-inversees'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'ether' }, texte: 'À la température la plus haute, 170 °C, on obtient l’alcène.' },
        { si: { element: 1, categorie: 'alcene' }, texte: 'Vers 140 °C, deux molécules s’unissent : étheroxyde.' },
        { si: { element: 2, categorie: 'ether' }, texte: 'Une seule molécule qui perd de l’eau devient un alcène.' },
        { si: { element: 3, categorie: 'alcene' }, texte: 'Deux molécules unies par un O : c’est un étheroxyde R–O–R.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '170 °C, intramoléculaire : alcène. 140 °C, intermoléculaire : étheroxyde.',
    },
    {
      id: 'q-ether',
      accompagnement: { nouveauxCas: ['v-alcene', 'v-ether'] },
      enonce: 'Vers 140 °C, on déshydrate 2 mol d’éthanol (réaction totale). Quelle quantité d’éthoxyéthane obtient-on, en mol ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-ether', contexte: '2mol' } },
      indice: '2 CH₃–CH₂OH → CH₃–CH₂–O–CH₂–CH₃ + H₂O.',
      pourquoiFaux: [
        { si: { valeur: '2' }, texte: 'Il faut DEUX molécules d’éthanol pour UNE molécule d’éther : 2 / 2 = 1.' },
        { si: { valeur: '4' }, texte: 'On divise par 2, on ne multiplie pas.' },
      ],
      retourJuste: 'Oui : 1 mol.',
      retourFaux: '2 éthanols → 1 éther : 1 mol.',
    },

    // ─── Variantes ───
    {
      id: 'v-alcene',
      accompagnement: { nouveauxCas: ['v-eau', 'v-temperatures'] },
      enonce: 'Le propan-1-ol est chauffé vers 170 °C en milieu acide. Produit organique ?',
      format: { kind: 'choix', choix: ['Le propène', 'Le dipropyléther', 'Le propanal', 'Le propane'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'produit-deshydratation', contexte: 'propanol-170' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperatures-inversees'] }],
      retourJuste: 'Oui.',
      retourFaux: '170 °C : alcène, ici le propène.',
    },
    {
      id: 'v-eau',
      accompagnement: { nouveauxCas: ['v-temperatures', 't-eau'] },
      enonce: 'Compléter : CH₃–CH₂OH → CH₂=CH₂ + …',
      format: { kind: 'choix', choix: ['H₂O', 'H₂', 'O₂', 'rien'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'eau-produite', contexte: 'equation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-oubliee'] }, { si: { choix: 3 }, hypotheses: ['eau-oubliee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'C₂H₆O − C₂H₄ = H₂O.',
    },
    {
      id: 'v-temperatures',
      accompagnement: { nouveauxCas: ['v-ether', 'v-alcene'] },
      enonce: 'Pour préparer de l’éthoxyéthane (éther) à partir d’éthanol, on chauffe en milieu acide vers :',
      format: { kind: 'choix', choix: ['140 °C', '170 °C', '20 °C', '500 °C'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conditions-deshydratation', contexte: 'ether' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperatures-inversees'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Étheroxyde : vers 140 °C.',
    },
    {
      id: 'v-ether',
      accompagnement: { nouveauxCas: ['v-alcene', 'v-eau'] },
      enonce: 'On déshydrate 0,6 mol de méthanol vers 140 °C (réaction totale). Quantité de méthoxyméthane formée, en mol ?',
      format: { kind: 'nombre', attendu: '0.3' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-ether', contexte: 'methanol' } },
      retourJuste: 'Oui.',
      retourFaux: '2 alcools → 1 éther : 0,6 / 2 = 0,3 mol.',
    },

    // ─── Transferts ───
    {
      id: 't-temperatures',
      enonce: 'Dans l’industrie, on veut fabriquer de l’éthène à partir de bioéthanol. Un technicien règle le réacteur à 140 °C. Que va-t-il obtenir surtout ?',
      format: { kind: 'choix', choix: ['De l’éthoxyéthane, pas l’éthène voulu', 'De l’éthène, comme voulu', 'De l’acide éthanoïque', 'Rien du tout'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conditions-deshydratation', contexte: 'industrie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperatures-inversees'] }],
      retourJuste: 'Oui : il faut monter vers 170 °C.',
      retourFaux: '140 °C donne surtout l’étheroxyde ; l’éthène demande ~170 °C.',
    },
    {
      id: 't-eau',
      enonce: 'Dans un montage de déshydratation de l’éthanol, des gouttelettes se condensent dans le tube à dégagement. De quoi s’agit-il surtout ?',
      format: { kind: 'choix', choix: ['D’eau formée par la réaction', 'De dihydrogène liquide', 'De dioxygène', 'De sodium'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'eau-produite', contexte: 'montage' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-oubliee'] }, { si: { choix: 2 }, hypotheses: ['eau-oubliee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La déshydratation produit de l’eau.',
    },

    // ─── Sondes ───
    {
      id: 's-temperatures',
      enonce: 'Vers 170 °C, la déshydratation de l’éthanol donne :',
      format: { kind: 'choix', choix: ['un alcène', 'un étheroxyde'], bonne: 0 },
      sonde: { hypothese: 'temperatures-inversees', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un alcène.',
    },
    {
      id: 's-eau',
      enonce: 'Une déshydratation produit :',
      format: { kind: 'choix', choix: ['de l’eau', 'du dihydrogène'], bonne: 0 },
      sonde: { hypothese: 'eau-oubliee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'De l’eau.',
    },

    // ─── Appui ───
    {
      id: 'r-temperatures',
      appui: 'raisonnement',
      enonce: 'Combien de molécules d’alcool faut-il pour former un étheroxyde R–O–R ?',
      format: { kind: 'choix', choix: ['Deux', 'Une', 'Trois', 'Aucune'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'R–O–R contient deux chaînes R : il faut deux molécules d’alcool.' },
        { si: { choix: 2 }, texte: 'Deux suffisent : R–O–R a deux groupes R.' },
        { si: { choix: 3 }, texte: 'L’étheroxyde est fabriqué à partir de l’alcool.' },
      ],
      retourJuste: 'Exact : c’est la voie intermoléculaire, vers 140 °C. Une seule molécule donne l’alcène, vers 170 °C.',
      retourFaux: 'Deux molécules (140 °C) → étheroxyde ; une seule (170 °C) → alcène.',
    },
    {
      id: 'g-molecules',
      appui: 'guidage',
      enonce: 'Une seule molécule d’éthanol perd une molécule d’eau. Qu’obtient-on ?',
      format: { kind: 'choix', choix: ['Un alcène', 'Un étheroxyde', 'Un aldéhyde'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperatures-inversees'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’étheroxyde demande deux molécules.' },
        { si: { choix: 2 }, texte: 'L’aldéhyde vient d’une oxydation.' },
      ],
      retourJuste: 'Exact : l’éthène, vers 170 °C.',
      retourFaux: 'Un alcène (éthène), à ~170 °C.',
    },
  ],
};

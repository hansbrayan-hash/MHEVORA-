import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides carboxyliques, sous-chapitre « anhydrides d'acide ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le chlorure d'acyle (séance précédente), autre dérivé réactif de l'acide.
 */

export const SEANCE_CHIMIE_ACIDES_ANHYDRIDES: Seance = {
  id: 'seance-chimie-acides-anhydrides',
  titre: 'Les anhydrides d’acide',
  subjectId: 'chimie',
  objectif: 'Reconnaître un anhydride d’acide (R–CO)₂O, obtenu en retirant une molécule d’eau entre deux acides, le nommer et écrire sa réaction totale avec un alcool (ester + acide carboxylique).',
  objectifs: [
    'Savoir qu’un anhydride résulte de deux acides moins une molécule d’eau.',
    'Nommer un anhydride d’acide.',
    'Écrire la réaction d’un anhydride avec un alcool.',
    'Savoir que le sous-produit est un acide carboxylique.',
  ],
  chapterId: 'acides-carboxyliques',
  notions: ['esterification'],
  competencyId: 'chimie.esters.equation',
  sousChapitre: 'chimie/acides-carboxyliques/anhydrides-acide',
  review: 'pending',
  variantes: {
    'q-formation': ['v-formation'],
    'q-nom': ['v-nom'],
    'q-produits': ['v-produits'],
    'q-aspirine': ['v-aspirine'],
  },
  limite: 'Anhydrides symétriques seulement ; les anhydrides mixtes ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-anhydride' },
    { kind: 'question', id: 'q-formation' },
    { kind: 'question', id: 'q-nom' },
    { kind: 'explication', id: 'e-reaction' },
    { kind: 'question', id: 'q-produits' },
    { kind: 'question', id: 'q-aspirine' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-anhydride',
      titre: 'Deux acides moins une eau',
      approches: [
        {
          titre: 'D’où vient le nom',
          texte: 'Tu connais le chlorure d’acyle, dérivé réactif de l’acide. Un autre dérivé réactif est l’ANHYDRIDE D’ACIDE. « Anhydride » signifie « sans eau » : on l’obtient en retirant UNE molécule d’eau entre DEUX molécules d’acide.\n2 R–COOH → (R–CO)₂O + H₂O\nFormule : R–CO–O–CO–R.\n\nNom : « anhydride » + nom de l’acide sans le mot acide.\n(CH₃–CO)₂O : anhydride éthanoïque.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux acides éthanoïques collés par un O, une eau en moins : anhydride éthanoïque (C₄H₆O₃).',
        },
      ],
      exemple: { enonce: 'Deux acides propanoïques.', etapes: ['2 CH₃CH₂COOH → (CH₃CH₂CO)₂O + H₂O.', 'Anhydride propanoïque.'] },
    },
    {
      id: 'e-reaction',
      titre: 'Avec un alcool',
      approches: [
        {
          titre: 'Ester + acide',
          texte: 'Tu sais reconnaître l’anhydride. Comme le chlorure d’acyle, il réagit avec un alcool de façon RAPIDE et TOTALE (moins violente cependant). Une moitié de l’anhydride forme l’ester, l’autre moitié redevient un ACIDE carboxylique :\n(R–CO)₂O + R′–OH → R–COO–R′ + R–COOH\n\nOn l’utilise pour fabriquer l’aspirine : l’acide salicylique (qui porte un –OH) réagit avec l’anhydride éthanoïque.',
        },
        {
          titre: 'Plus simplement',
          texte: '(CH₃CO)₂O + C₂H₅OH → CH₃COOC₂H₅ + CH₃COOH.\nSous-produit : de l’acide éthanoïque, pas de l’eau ni du HCl.',
        },
      ],
      exemple: { enonce: 'Anhydride éthanoïque + méthanol.', etapes: ['Éthanoate de méthyle + acide éthanoïque.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Anhydride : 2 R–COOH − H₂O → (R–CO)₂O, « anhydride …-oïque ».\n(R–CO)₂O + R′–OH → R–COO–R′ + R–COOH : rapide et totale.\nSynthèse de l’aspirine avec l’anhydride éthanoïque.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Sous-produits : acide → H₂O ; chlorure d’acyle → HCl ; anhydride → acide carboxylique.',
        },
      ],
      exemple: { enonce: 'Anhydride éthanoïque + éthanol.', etapes: ['Éthanoate d’éthyle + acide éthanoïque.'] },
    },
    {
      id: 'x-formation',
      titre: 'Une seule eau pour deux acides',
      approches: [
        {
          titre: 'Compter les molécules',
          texte: 'L’anhydride contient DEUX groupes acyle R–CO reliés par un oxygène. Il faut donc deux molécules d’acide, et on retire une seule molécule d’eau (un H d’un acide, un OH de l’autre). Une seule molécule d’acide ne peut pas donner d’anhydride.',
        },
        {
          titre: 'Contrôle',
          texte: '2 C₂H₄O₂ − H₂O = C₄H₆O₃.',
        },
      ],
      exemple: { enonce: 'Combien d’acide éthanoïque pour 1 mol d’anhydride ?', etapes: ['2 mol.'] },
    },
    {
      id: 'x-produits',
      titre: 'L’autre moitié devient un acide',
      approches: [
        {
          titre: 'Ce qui reste',
          texte: 'L’anhydride a deux groupes acyle. Un seul se lie à l’alcool pour former l’ester. L’autre récupère le H de l’alcool et redevient R–COOH, un acide carboxylique. Il ne se forme ni eau, ni HCl (il n’y a pas de chlore).',
        },
        {
          titre: 'Repère',
          texte: 'Anhydride + alcool → ester + acide.',
        },
      ],
      exemple: { enonce: '(CH₃CO)₂O + CH₃OH.', etapes: ['CH₃COOCH₃ + CH₃COOH.'] },
    },
  ],

  hypotheses: [
    { id: 'une-molecule', erreurId: 'chimie.acides-carboxyliques.anhydride-une-molecule', libelle: 'tu penses peut-être qu’un anhydride se forme à partir d’une seule molécule d’acide', sondes: ['s-formation'], explication: 'x-formation', transferts: ['t-formation'] },
    { id: 'sous-produit', erreurId: 'chimie.acides-carboxyliques.anhydride-sous-produit', libelle: 'tu as peut-être écrit de l’eau ou du HCl au lieu de l’acide carboxylique comme sous-produit', sondes: ['s-produits'], explication: 'x-produits', transferts: ['t-produits'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formation',
      accompagnement: { nouveauxCas: ['v-nom', 'v-formation'] },
      enonce: 'Pour former une molécule d’anhydride éthanoïque, combien de molécules d’acide éthanoïque faut-il ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formation-anhydride', contexte: 'ethanoique' } },
      indice: '(R–CO)₂O contient deux groupes R–CO.',
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['une-molecule'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'L’anhydride contient deux groupes acyle : il faut deux acides, moins une eau.' }],
      retourJuste: 'Oui : 2 acides − 1 eau.',
      retourFaux: '2 CH₃COOH → (CH₃CO)₂O + H₂O.',
    },
    {
      id: 'q-nom',
      accompagnement: { nouveauxCas: ['v-produits', 'v-nom'] },
      enonce: 'Quel est le nom de (CH₃–CH₂–CO)₂O ?',
      format: { kind: 'choix', choix: ['Anhydride propanoïque', 'Anhydride éthanoïque', 'Propanoate de propyle', 'Acide propanoïque'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-anhydride', contexte: 'propanoique' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Chaque groupe acyle CH₃–CH₂–CO a 3 carbones : propanoïque.' },
        { si: { choix: 2 }, texte: 'Un ester aurait la forme R–COO–R′, sans deux C=O.' },
        { si: { choix: 3 }, texte: 'L’acide a un groupe –COOH ; ici, deux groupes acyle sont liés par un O.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Groupes acyle à 3 carbones : anhydride propanoïque.',
    },
    {
      id: 'q-produits',
      accompagnement: { raisonnement: 'r-produits', guidage: ['g-moities'], nouveauxCas: ['v-aspirine', 'v-produits'] },
      enonce: 'Quels sont les produits de (CH₃CO)₂O + CH₃–CH₂OH ?',
      format: { kind: 'choix', choix: ['CH₃COOCH₂CH₃ + CH₃COOH', 'CH₃COOCH₂CH₃ + H₂O', 'CH₃COOCH₂CH₃ + HCl', '2 CH₃COOH + C₂H₄'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-anhydride', contexte: 'ethanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sous-produit'] }, { si: { choix: 2 }, hypotheses: ['sous-produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La seconde moitié de l’anhydride redevient un acide, pas de l’eau.' },
        { si: { choix: 2 }, texte: 'Il n’y a pas de chlore dans l’anhydride.' },
        { si: { choix: 3 }, texte: 'L’alcool forme un ester ; il ne se déshydrate pas ici.' },
      ],
      retourJuste: 'Oui : ester + acide éthanoïque.',
      retourFaux: '(CH₃CO)₂O + C₂H₅OH → CH₃COOC₂H₅ + CH₃COOH.',
    },
    {
      id: 'q-aspirine',
      accompagnement: { nouveauxCas: ['v-formation', 'v-aspirine'] },
      enonce: 'Pour synthétiser l’aspirine, on fait réagir l’acide salicylique (qui porte un –OH) avec l’anhydride éthanoïque plutôt qu’avec l’acide éthanoïque. Pourquoi ?',
      format: { kind: 'choix', choix: ['La réaction est rapide et totale', 'L’anhydride est moins cher que tout', 'L’acide éthanoïque ne réagit jamais', 'Pour former de l’eau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interet-anhydride', contexte: 'aspirine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le choix est chimique : rendement et vitesse.' },
        { si: { choix: 2 }, texte: 'L’acide réagit, mais lentement et de façon limitée.' },
        { si: { choix: 3 }, texte: 'Avec l’anhydride, le sous-produit est un acide, pas de l’eau.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'L’anhydride donne une estérification rapide et totale.',
    },

    // ─── Variantes ───
    {
      id: 'v-formation',
      accompagnement: { nouveauxCas: ['v-nom', 'v-produits'] },
      enonce: 'Combien de molécules d’eau sont retirées pour former une molécule d’anhydride ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formation-anhydride', contexte: 'eau' } },
      retourJuste: 'Oui.',
      retourFaux: 'Une seule molécule d’eau, entre deux acides.',
    },
    {
      id: 'v-nom',
      accompagnement: { nouveauxCas: ['v-produits', 'v-aspirine'] },
      enonce: 'Quelle est la formule de l’anhydride éthanoïque ?',
      format: { kind: 'choix', choix: ['(CH₃CO)₂O', 'CH₃COOH', 'CH₃COCl', 'CH₃COOCH₃'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-anhydride', contexte: 'ethanoique' } },
      retourJuste: 'Oui.',
      retourFaux: 'Deux groupes CH₃CO liés par un O : (CH₃CO)₂O.',
    },
    {
      id: 'v-produits',
      accompagnement: { nouveauxCas: ['v-aspirine', 't-produits'] },
      enonce: 'Compléter : (CH₃CO)₂O + CH₃OH → CH₃COOCH₃ + …',
      format: { kind: 'choix', choix: ['CH₃COOH', 'H₂O', 'HCl', 'CH₄'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-anhydride', contexte: 'methanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sous-produit'] }, { si: { choix: 2 }, hypotheses: ['sous-produit'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’autre moitié redevient acide éthanoïque.',
    },
    {
      id: 'v-aspirine',
      accompagnement: { nouveauxCas: ['v-formation', 'v-nom'] },
      enonce: 'Classe ces dérivés de l’acide éthanoïque selon leur réactivité avec un alcool. Lequel donne une réaction LIMITÉE ?',
      format: { kind: 'choix', choix: ['L’acide éthanoïque', 'L’anhydride éthanoïque', 'Le chlorure d’éthanoyle', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interet-anhydride', contexte: 'comparaison' } },
      retourJuste: 'Oui.',
      retourFaux: 'Seul l’acide donne une estérification limitée.',
    },

    // ─── Transferts ───
    {
      id: 't-formation',
      enonce: 'Un technicien veut préparer 0,5 mol d’anhydride éthanoïque par déshydratation de l’acide éthanoïque. Quelle quantité d’acide lui faut-il au minimum, en mol ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'formation-anhydride', contexte: 'preparation' } },
      diagnostics: [{ si: { valeur: '0.5' }, hypotheses: ['une-molecule'] }],
      retourJuste: 'Oui : 2 × 0,5.',
      retourFaux: '2 acides par anhydride : 1 mol.',
    },
    {
      id: 't-produits',
      enonce: 'Après une synthèse d’aspirine avec l’anhydride éthanoïque, le mélange sent fortement le vinaigre. Pourquoi ?',
      format: { kind: 'choix', choix: ['Il s’est formé de l’acide éthanoïque', 'Il s’est formé de l’eau', 'Il s’est dégagé du HCl', 'L’aspirine sent le vinaigre par nature'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-anhydride', contexte: 'odeur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sous-produit'] }, { si: { choix: 2 }, hypotheses: ['sous-produit'] }],
      retourJuste: 'Oui : sous-produit de la réaction.',
      retourFaux: 'L’anhydride libère de l’acide éthanoïque (odeur de vinaigre).',
    },

    // ─── Sondes ───
    {
      id: 's-formation',
      enonce: 'Un anhydride d’acide se forme à partir de :',
      format: { kind: 'choix', choix: ['deux molécules d’acide', 'une seule molécule d’acide'], bonne: 0 },
      sonde: { hypothese: 'une-molecule', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Deux molécules.',
    },
    {
      id: 's-produits',
      enonce: 'Anhydride + alcool donne un ester et :',
      format: { kind: 'choix', choix: ['un acide carboxylique', 'de l’eau'], bonne: 0 },
      sonde: { hypothese: 'sous-produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un acide carboxylique.',
    },

    // ─── Appui ───
    {
      id: 'r-produits',
      appui: 'raisonnement',
      enonce: 'Un anhydride a deux groupes acyle R–CO. Combien d’entre eux se retrouvent dans l’ester formé avec UN alcool ?',
      format: { kind: 'choix', choix: ['Un seul', 'Les deux', 'Aucun'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un ester R–COO–R′ ne contient qu’un groupe acyle.' },
        { si: { choix: 2 }, texte: 'L’ester contient bien un groupe acyle R–CO.' },
      ],
      retourJuste: 'Exact : l’autre devient un acide.',
      retourFaux: 'Un seul ; l’autre redevient R–COOH.',
    },
    {
      id: 'g-moities',
      appui: 'guidage',
      enonce: 'Le second groupe CH₃CO récupère le H de l’alcool. Que devient-il ?',
      format: { kind: 'choix', choix: ['CH₃COOH (acide éthanoïque)', 'H₂O', 'CH₃COCl'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sous-produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le groupe CH₃CO garde son carbone : il ne peut pas devenir de l’eau.' },
        { si: { choix: 2 }, texte: 'Il n’y a pas de chlore.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'CH₃CO + OH… avec le H : CH₃COOH.',
    },
  ],
};

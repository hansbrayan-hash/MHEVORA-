import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides carboxyliques, sous-chapitre « esters et amides ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le chlorure d'acyle et sa réaction avec un alcool (séance précédente).
 */

export const SEANCE_CHIMIE_ACIDES_ESTERS_AMIDES: Seance = {
  id: 'seance-chimie-acides-esters-amides',
  titre: 'Esters et amides',
  subjectId: 'chimie',
  objectif: 'Reconnaître et nommer un ester R–COO–R′ (« …-oate de …-yle », la partie acide en premier) et un amide R–CONH₂, et écrire la synthèse d’un amide à partir d’un chlorure d’acyle et de l’ammoniac.',
  objectifs: [
    'Reconnaître le groupe ester –COO– et le groupe amide –CONH₂.',
    'Nommer un ester en distinguant partie acide et partie alcool.',
    'Nommer un amide simple.',
    'Écrire la synthèse d’un amide par un chlorure d’acyle.',
  ],
  chapterId: 'acides-carboxyliques',
  notions: ['esterification'],
  competencyId: 'chimie.esters.equation',
  sousChapitre: 'chimie/acides-carboxyliques/esters-amides',
  review: 'pending',
  variantes: {
    'q-reconnaitre': ['v-reconnaitre'],
    'q-nom-ester': ['v-nom-ester'],
    'q-amide': ['v-amide'],
    'q-ammoniac': ['v-ammoniac'],
  },
  limite: 'Amides non substitués et N-substitués simples ; les polyamides se voient en lecture.',

  deroule: [
    { kind: 'explication', id: 'e-ester' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-nom-ester' },
    { kind: 'explication', id: 'e-amide' },
    { kind: 'question', id: 'q-amide' },
    { kind: 'question', id: 'q-ammoniac' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-ester',
      titre: 'Nommer un ester',
      approches: [
        {
          titre: 'Partie acide, partie alcool',
          texte: 'Tu as vu qu’un chlorure d’acyle et un alcool donnent un ESTER R–COO–R′. Il a deux parties :\n• R–CO– vient de l’ACIDE : elle donne le premier mot, en « -oate » ;\n• –R′ vient de l’ALCOOL : elle donne le second mot, en « -yle ».\n\nCH₃–COO–CH₂–CH₃ : partie acide CH₃–CO (2 C, éthanoate), partie alcool CH₂–CH₃ (éthyle) → éthanoate d’éthyle.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le carbone lié aux DEUX oxygènes (C=O et –O–) appartient à la partie acide.\nHCOO–CH₃ : méthanoate de méthyle.\nCH₃–COO–CH₃ : éthanoate de méthyle.',
        },
      ],
      exemple: { enonce: 'Nommer CH₃–CH₂–COO–CH₃.', etapes: ['Partie acide CH₃–CH₂–CO : 3 C, propanoate.', 'Partie alcool CH₃ : méthyle.', 'Propanoate de méthyle.'] },
    },
    {
      id: 'e-amide',
      titre: 'Les amides',
      approches: [
        {
          titre: 'Remplacer –OH par –NH₂',
          texte: 'Tu connais l’acide R–COOH. Si le –OH est remplacé par –NH₂, on obtient un AMIDE R–CONH₂. Nom : on remplace « acide …-oïque » par « …-amide ». CH₃–CONH₂ : éthanamide.\n\nSynthèse : un chlorure d’acyle réagit avec l’ammoniac (il en faut DEUX molécules : la seconde capte le HCl formé) :\nR–COCl + 2 NH₃ → R–CONH₂ + NH₄⁺ + Cl⁻',
        },
        {
          titre: 'Plus simplement',
          texte: 'Ester : –COO–. Amide : –CONH₂ (ou –CONH– si un H est remplacé par un groupe carboné).\nCH₃–CH₂–CONH₂ : propanamide.',
        },
      ],
      exemple: { enonce: 'Chlorure d’éthanoyle + ammoniac.', etapes: ['CH₃–COCl + 2 NH₃ → CH₃–CONH₂ + NH₄⁺ + Cl⁻.', 'Éthanamide.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Ester R–COO–R′ : « (partie acide)-oate de (partie alcool)-yle ».\nAmide R–CONH₂ : « …-amide ».\nR–COCl + 2 NH₃ → R–CONH₂ + NH₄⁺ + Cl⁻.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans le nom d’un ester, la partie acide (qui contient le C=O) vient en premier.',
        },
      ],
      exemple: { enonce: 'HCOO–CH₂–CH₃.', etapes: ['Méthanoate d’éthyle.'] },
    },
    {
      id: 'x-ester',
      titre: 'L’acide d’abord, l’alcool ensuite',
      approches: [
        {
          titre: 'Repérer le carbone à deux oxygènes',
          texte: 'Dans R–COO–R′, le carbone qui porte le C=O et le –O– fait partie de la chaîne de l’ACIDE : on compte ses carbones jusqu’à lui pour le nom en « -oate ». La chaîne R′ liée seulement à l’oxygène vient de l’alcool : nom en « -yle ». Inverser les deux donne un autre ester.',
        },
        {
          titre: 'Exemple',
          texte: 'CH₃–COO–CH₂–CH₃ = éthanoate d’éthyle ; CH₃–CH₂–COO–CH₃ = propanoate de méthyle.',
        },
      ],
      exemple: { enonce: 'CH₃–COO–CH₂–CH₂–CH₃.', etapes: ['Acide : 2 C → éthanoate.', 'Alcool : 3 C → propyle.', 'Éthanoate de propyle.'] },
    },
    {
      id: 'x-ammoniac',
      titre: 'Deux molécules d’ammoniac',
      approches: [
        {
          titre: 'La seconde capte HCl',
          texte: 'La première molécule NH₃ remplace le Cl pour former l’amide ; il se libère HCl. Or l’ammoniac est une base : une seconde molécule NH₃ capte ce HCl et devient l’ion ammonium NH₄⁺. D’où le coefficient 2.',
        },
        {
          titre: 'Repère',
          texte: '1 chlorure d’acyle pour 2 NH₃.',
        },
      ],
      exemple: { enonce: '0,1 mol de CH₃COCl.', etapes: ['0,2 mol de NH₃ nécessaires.'] },
    },
  ],

  hypotheses: [
    { id: 'ester-inverse', erreurId: 'chimie.acides-carboxyliques.ester-parties-inversees', libelle: 'tu as peut-être inversé la partie acide et la partie alcool dans le nom de l’ester', sondes: ['s-ester'], explication: 'x-ester', transferts: ['t-ester'] },
    { id: 'un-nh3', erreurId: 'chimie.acides-carboxyliques.amide-un-ammoniac', libelle: 'tu as peut-être oublié qu’il faut deux molécules d’ammoniac par chlorure d’acyle', sondes: ['s-ammoniac'], explication: 'x-ammoniac', transferts: ['t-ammoniac'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-nom-ester', 'v-reconnaitre'] },
      enonce: 'Range chaque composé selon sa famille.',
      format: {
        kind: 'classement',
        elements: ['CH₃–COO–CH₃', 'CH₃–CONH₂', 'CH₃–COOH', 'HCOO–CH₂–CH₃'],
        categories: [{ id: 'ester', label: 'Ester' }, { id: 'amide', label: 'Amide' }, { id: 'acide', label: 'Acide carboxylique' }],
        attendu: ['ester', 'amide', 'acide', 'ester'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-famille', contexte: 'quatre-composes' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'acide' }, texte: 'L’oxygène est lié à un CH₃, pas à un H : –COO– d’un ester.' },
        { si: { element: 1, categorie: 'ester' }, texte: '–CONH₂ contient de l’azote : amide.' },
        { si: { element: 2, categorie: 'ester' }, texte: '–COOH, avec un H au bout : acide.' },
        { si: { element: 3, categorie: 'acide' }, texte: 'HCOO–CH₂CH₃ : le O est lié à un groupe éthyle, c’est un ester.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '–COO–R′ : ester ; –CONH₂ : amide ; –COOH : acide.',
    },
    {
      id: 'q-nom-ester',
      accompagnement: { raisonnement: 'r-ester', guidage: ['g-acide'], nouveauxCas: ['v-amide', 'v-nom-ester'] },
      enonce: 'Quel est le nom de CH₃–CH₂–COO–CH₃ ?',
      format: { kind: 'choix', choix: ['Propanoate de méthyle', 'Éthanoate d’éthyle', 'Méthanoate de propyle', 'Butanoate de méthyle'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-ester', contexte: 'propanoate-methyle' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['ester-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La partie acide CH₃–CH₂–CO a 3 carbones : propanoate.' },
        { si: { choix: 2 }, texte: 'Tu as inversé : la partie acide (avec C=O) donne le « -oate ». Ici 3 C : propanoate ; l’alcool CH₃ : méthyle.' },
        { si: { choix: 3 }, texte: 'Il n’y a que 3 carbones dans la partie acide.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Acide : 3 C → propanoate. Alcool : CH₃ → méthyle.',
    },
    {
      id: 'q-amide',
      accompagnement: { nouveauxCas: ['v-ammoniac', 'v-amide'] },
      enonce: 'Quel est le nom de CH₃–CH₂–CONH₂ ?',
      format: { kind: 'choix', choix: ['Propanamide', 'Éthanamide', 'Propylamine', 'Propanoate d’ammonium'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-amide', contexte: 'propanamide' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le C du CONH₂ compte : 3 carbones.' },
        { si: { choix: 2 }, texte: 'Une amine n’a pas de C=O ; ici il y a –CO–NH₂ : amide.' },
        { si: { choix: 3 }, texte: 'C’est une molécule, pas un sel ionique.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3 carbones, « -amide » : propanamide.',
    },
    {
      id: 'q-ammoniac',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-ammoniac'] },
      enonce: 'Dans R–COCl + x NH₃ → R–CONH₂ + NH₄⁺ + Cl⁻, combien vaut x ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'synthese-amide', contexte: 'equation' } },
      indice: 'Compte les atomes d’azote à droite.',
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['un-nh3'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'À droite, il y a deux azotes (amide et NH₄⁺) : il faut 2 NH₃.' }],
      retourJuste: 'Oui.',
      retourFaux: 'Un NH₃ forme l’amide, l’autre capte HCl : x = 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-nom-ester', 'v-amide'] },
      enonce: 'Le groupe caractéristique d’un amide non substitué est :',
      format: { kind: 'choix', choix: ['–CONH₂', '–COO–', '–NH₂ seul', '–COCl'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-famille', contexte: 'groupe' } },
      retourJuste: 'Oui.',
      retourFaux: 'Amide : –CONH₂.',
    },
    {
      id: 'v-nom-ester',
      accompagnement: { nouveauxCas: ['v-amide', 't-ester'] },
      enonce: 'Quel est le nom de CH₃–COO–CH₂–CH₂–CH₃ ?',
      format: { kind: 'choix', choix: ['Éthanoate de propyle', 'Propanoate d’éthyle', 'Pentanoate', 'Éthanoate d’éthyle'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-ester', contexte: 'ethanoate-propyle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ester-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Acide 2 C : éthanoate ; alcool 3 C : propyle.',
    },
    {
      id: 'v-amide',
      accompagnement: { nouveauxCas: ['v-ammoniac', 'v-reconnaitre'] },
      enonce: 'Quelle est la formule de l’éthanamide ?',
      format: { kind: 'choix', choix: ['CH₃–CONH₂', 'CH₃–CH₂–NH₂', 'CH₃–COONH₄', 'NH₂–CH₂–COOH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-amide', contexte: 'ethanamide' } },
      retourJuste: 'Oui.',
      retourFaux: '2 C dont celui du CONH₂ : CH₃–CONH₂.',
    },
    {
      id: 'v-ammoniac',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-nom-ester'] },
      enonce: 'Quelle quantité d’ammoniac faut-il, en mol, pour transformer 0,3 mol de chlorure d’éthanoyle en éthanamide ?',
      format: { kind: 'nombre', attendu: '0.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'synthese-amide', contexte: 'quantite' } },
      diagnostics: [{ si: { valeur: '0.3' }, hypotheses: ['un-nh3'] }],
      retourJuste: 'Oui.',
      retourFaux: '2 × 0,3 = 0,6 mol.',
    },

    // ─── Transferts ───
    {
      id: 't-ester',
      enonce: 'L’arôme de banane est dû à l’ester CH₃–COO–CH₂–CH₂–CH(CH₃)₂, dont la partie alcool est le groupe 3-méthylbutyle. Son nom est :',
      format: { kind: 'choix', choix: ['Éthanoate de 3-méthylbutyle', '3-méthylbutanoate d’éthyle', 'Hexanoate de méthyle', 'Éthanoate d’éthyle'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-ester', contexte: 'banane' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ester-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Partie acide CH₃–CO : éthanoate ; partie alcool : 3-méthylbutyle.',
    },
    {
      id: 't-ammoniac',
      enonce: 'Un élève fait réagir 0,1 mol de chlorure de propanoyle avec seulement 0,1 mol d’ammoniac. Quelle quantité maximale de propanamide obtient-il, en mol ?',
      format: { kind: 'nombre', attendu: '0.05' },
      evaluation: { niveau: 'application', situation: { capacite: 'synthese-amide', contexte: 'defaut-nh3' } },
      diagnostics: [{ si: { valeur: '0.1' }, hypotheses: ['un-nh3'] }],
      retourJuste: 'Oui : NH₃ limitant, 0,1 / 2.',
      retourFaux: 'Il faut 2 NH₃ par amide : 0,1 / 2 = 0,05 mol.',
    },

    // ─── Sondes ───
    {
      id: 's-ester',
      enonce: 'Dans le nom d’un ester, le premier mot (en « -oate ») vient :',
      format: { kind: 'choix', choix: ['de l’acide', 'de l’alcool'], bonne: 0 },
      sonde: { hypothese: 'ester-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'De l’acide.',
    },
    {
      id: 's-ammoniac',
      enonce: 'Pour un chlorure d’acyle, combien de NH₃ faut-il pour former l’amide ?',
      format: { kind: 'choix', choix: ['2', '1'], bonne: 0 },
      sonde: { hypothese: 'un-nh3', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '2.',
    },

    // ─── Appui ───
    {
      id: 'r-ester',
      appui: 'raisonnement',
      enonce: 'Dans CH₃–CH₂–COO–CH₃, à quelle partie appartient le carbone qui porte le C=O ?',
      format: { kind: 'choix', choix: ['À la partie acide', 'À la partie alcool'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ester-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le C=O vient du groupe –COOH de l’acide.' }],
      retourJuste: 'Exact : CH₃–CH₂–CO est la partie acide.',
      retourFaux: 'Partie acide : elle contient le C=O.',
    },
    {
      id: 'g-acide',
      appui: 'guidage',
      enonce: 'Combien de carbones dans la partie acide CH₃–CH₂–CO ?',
      format: { kind: 'nombre', attendu: '3' },
      pourquoiFaux: [{ si: { valeur: '2' }, texte: 'Compte aussi le C du C=O : 3.' }, { si: { valeur: '1' }, texte: 'CH₃, CH₂ et CO : 3 carbones.' }],
      retourJuste: 'Exact : propanoate de méthyle.',
      retourFaux: '3 carbones : propanoate.',
    },
  ],
};

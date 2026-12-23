import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Amines, sous-chapitre « structure ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'ammoniac NH₃ et la représentation de Lewis (seconde).
 */

export const SEANCE_CHIMIE_AMINES_STRUCTURE: Seance = {
  id: 'seance-chimie-amines-structure',
  titre: 'La structure des amines',
  subjectId: 'chimie',
  objectif: 'Savoir qu’une amine dérive de l’ammoniac NH₃ par remplacement d’atomes H par des groupes carbonés, que son azote porte un doublet non liant, et distinguer une amine d’un amide.',
  objectifs: [
    'Relier une amine à l’ammoniac.',
    'Repérer le doublet non liant de l’azote.',
    'Distinguer une amine (pas de C=O sur l’azote) d’un amide.',
    'Compter les atomes H restant sur l’azote.',
  ],
  chapterId: 'amines',
  notions: ['amines'],
  competencyId: 'chimie.amines.reactivite',
  sousChapitre: 'chimie/amines/structure',
  review: 'pending',
  variantes: {
    'q-reconnaitre': ['v-reconnaitre'],
    'q-doublet': ['v-doublet'],
    'q-amide': ['v-amide'],
    'q-hydrogenes': ['v-hydrogenes'],
  },
  limite: 'Amines aliphatiques ; les amines aromatiques (aniline) sont citées seulement.',

  deroule: [
    { kind: 'explication', id: 'e-ammoniac' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-hydrogenes' },
    { kind: 'explication', id: 'e-doublet' },
    { kind: 'question', id: 'q-doublet' },
    { kind: 'question', id: 'q-amide' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-ammoniac',
      titre: 'De l’ammoniac aux amines',
      approches: [
        {
          titre: 'Remplacer des hydrogènes',
          texte: 'Tu connais l’ammoniac NH₃ : un azote lié à trois hydrogènes. Une AMINE s’obtient en remplaçant un, deux ou trois de ces H par des groupes carbonés (CH₃, C₂H₅…).\nCH₃–NH₂ : un H remplacé (méthanamine).\n(CH₃)₂NH : deux H remplacés.\n(CH₃)₃N : trois H remplacés.\n\nL’azote reste lié à trois atomes au total.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Amine = ammoniac dont certains H sont devenus des chaînes carbonées.\nL’azote fait toujours trois liaisons.',
        },
      ],
      exemple: { enonce: 'CH₃–CH₂–NH–CH₃.', etapes: ['L’azote est lié à deux groupes carbonés et à un H.', 'Deux H de NH₃ ont été remplacés.'] },
    },
    {
      id: 'e-doublet',
      titre: 'Le doublet non liant',
      approches: [
        {
          titre: 'La clé des propriétés',
          texte: 'Tu sais que l’azote fait trois liaisons. Il a 5 électrons de valence : 3 servent aux liaisons, les 2 autres forment un DOUBLET NON LIANT (une paire d’électrons libres).\n\nCe doublet explique tout le comportement des amines : il peut capter un ion H⁺ (caractère basique) ou attaquer un atome pauvre en électrons (caractère nucléophile).\n\nAttention : dans un AMIDE R–CO–NH₂, l’azote est lié à un C=O ; ce n’est pas une amine.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Azote : 3 liaisons + 1 paire libre.\nAmine : N lié à des C sans C=O. Amide : N lié à un C=O.',
        },
      ],
      exemple: { enonce: 'Lewis de CH₃–NH₂.', etapes: ['N lié à C, H, H.', 'Plus un doublet non liant sur N.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Amine : NH₃ dont 1, 2 ou 3 H sont remplacés par des groupes carbonés.\nAzote : 3 liaisons + 1 doublet non liant (basicité, nucléophilie).\nAmide R–CO–N : ce n’est pas une amine.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Regarde si un C=O touche l’azote : oui → amide ; non → amine.',
        },
      ],
      exemple: { enonce: 'CH₃–CO–NH₂.', etapes: ['C=O sur N : amide.'] },
    },
    {
      id: 'x-amide',
      titre: 'Amine ou amide ?',
      approches: [
        {
          titre: 'Le C=O fait la différence',
          texte: 'Les deux contiennent de l’azote. Dans une amine, l’azote est lié uniquement à des carbones « simples » et à des H. Dans un amide, l’azote est lié au carbone d’un groupe C=O. Ce C=O change les propriétés : un amide n’est pratiquement pas basique.',
        },
        {
          titre: 'Repère',
          texte: '–CO–NH₂ : amide. –CH₂–NH₂ : amine.',
        },
      ],
      exemple: { enonce: 'CH₃–CH₂–NH₂ et CH₃–CO–NH₂.', etapes: ['Éthanamine (amine).', 'Éthanamide (amide).'] },
    },
    {
      id: 'x-doublet',
      titre: 'Où est le doublet ?',
      approches: [
        {
          titre: 'Sur l’azote',
          texte: 'L’azote possède 5 électrons de valence. Trois forment les liaisons (avec C ou H). Les deux restants forment un doublet non liant porté par l’AZOTE. Les carbones et hydrogènes de la chaîne n’en ont pas.',
        },
        {
          titre: 'Repère',
          texte: 'N : 5 électrons = 3 liaisons + 1 doublet.',
        },
      ],
      exemple: { enonce: '(CH₃)₃N.', etapes: ['3 liaisons N–C.', '1 doublet sur N.'] },
    },
  ],

  hypotheses: [
    { id: 'amide-amine', erreurId: 'chimie.amines.amide-confondu-amine', libelle: 'tu as peut-être confondu un amide (C=O sur l’azote) avec une amine', sondes: ['s-amide'], explication: 'x-amide', transferts: ['t-amide'] },
    { id: 'sans-doublet', erreurId: 'chimie.amines.doublet-ignore', libelle: 'tu as peut-être oublié que l’azote porte un doublet non liant', sondes: ['s-doublet'], explication: 'x-doublet', transferts: ['t-doublet'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-hydrogenes', 'v-reconnaitre'] },
      enonce: 'Lequel de ces composés est une amine ?',
      format: { kind: 'choix', choix: ['CH₃–CH₂–NH₂', 'CH₃–CH₂–OH', 'CH₃–COOH', 'CH₃–CH₂–Cl'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-amine', contexte: 'quatre-composes' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '–OH : c’est un alcool.' },
        { si: { choix: 2 }, texte: '–COOH : c’est un acide carboxylique.' },
        { si: { choix: 3 }, texte: '–Cl : c’est un chloroalcane.' },
      ],
      retourJuste: 'Oui : un azote lié à un groupe carboné.',
      retourFaux: 'L’amine contient un azote : CH₃–CH₂–NH₂.',
    },
    {
      id: 'q-hydrogenes',
      accompagnement: { nouveauxCas: ['v-doublet', 'v-hydrogenes'] },
      enonce: 'Dans (CH₃)₂NH, combien d’atomes d’hydrogène sont encore liés à l’azote ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-h-azote', contexte: 'dimethylamine' } },
      indice: 'L’azote fait 3 liaisons ; deux sont prises par les CH₃.',
      pourquoiFaux: [
        { si: { valeur: '2' }, texte: 'Deux liaisons vont aux CH₃ ; il n’en reste qu’une pour un H.' },
        { si: { valeur: '0' }, texte: 'Le « H » écrit après N est lié à l’azote : 1.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3 liaisons − 2 CH₃ = 1 H sur l’azote.',
    },
    {
      id: 'q-doublet',
      accompagnement: { raisonnement: 'r-doublet', guidage: ['g-electrons'], nouveauxCas: ['v-amide', 'v-doublet'] },
      enonce: 'Quelle particularité de l’atome d’azote explique les propriétés des amines ?',
      format: { kind: 'choix', choix: ['Un doublet d’électrons non liant', 'Une charge positive permanente', 'Une double liaison N=C', 'L’absence d’électrons libres'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'doublet', contexte: 'propriete' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['sans-doublet'] }, { si: { choix: 1 }, hypotheses: ['sans-doublet'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une amine est neutre ; c’est son doublet libre qui peut capter un H⁺.' },
        { si: { choix: 2 }, texte: 'Dans une amine, l’azote fait des liaisons simples.' },
        { si: { choix: 3 }, texte: 'Au contraire : 5 électrons de valence, 3 liaisons, il reste un doublet.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'L’azote porte un doublet non liant.',
    },
    {
      id: 'q-amide',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-amide'] },
      enonce: 'Range chaque composé selon sa famille.',
      format: {
        kind: 'classement',
        elements: ['CH₃–NH₂', 'CH₃–CO–NH₂', '(CH₃)₃N', 'CH₃–CO–NH–CH₃'],
        categories: [{ id: 'amine', label: 'Amine' }, { id: 'amide', label: 'Amide' }],
        attendu: ['amine', 'amide', 'amine', 'amide'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'amine-amide', contexte: 'quatre-composes' } },
      diagnostics: [{ si: { element: 1, categorie: 'amine' }, hypotheses: ['amide-amine'] }, { si: { element: 3, categorie: 'amine' }, hypotheses: ['amide-amine'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'amide' }, texte: 'Pas de C=O sur l’azote : amine.' },
        { si: { element: 1, categorie: 'amine' }, texte: 'Le N est lié à un C=O : c’est un amide.' },
        { si: { element: 2, categorie: 'amide' }, texte: 'Trois CH₃ sur l’azote, pas de C=O : amine.' },
        { si: { element: 3, categorie: 'amine' }, texte: 'Le N est lié à un C=O : amide (N-substitué).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'C=O sur N : amide ; sinon : amine.',
    },

    // ─── Variantes ───
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-hydrogenes', 'v-doublet'] },
      enonce: 'Une amine dérive de :',
      format: { kind: 'choix', choix: ['l’ammoniac NH₃', 'l’eau H₂O', 'le méthane CH₄', 'l’acide chlorhydrique'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-amine', contexte: 'origine' } },
      retourJuste: 'Oui.',
      retourFaux: 'Amine : NH₃ dont des H sont remplacés.',
    },
    {
      id: 'v-hydrogenes',
      accompagnement: { nouveauxCas: ['v-doublet', 'v-amide'] },
      enonce: 'Combien d’hydrogènes sont liés à l’azote dans la triméthylamine (CH₃)₃N ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-h-azote', contexte: 'trimethylamine' } },
      retourJuste: 'Oui.',
      retourFaux: 'Les trois liaisons vont aux CH₃ : 0 H.',
    },
    {
      id: 'v-doublet',
      accompagnement: { nouveauxCas: ['v-amide', 't-doublet'] },
      enonce: 'Combien de doublets non liants porte l’azote d’une amine ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'doublet', contexte: 'nombre' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['sans-doublet'] }],
      retourJuste: 'Oui.',
      retourFaux: '5 électrons − 3 liaisons = 2 électrons : 1 doublet.',
    },
    {
      id: 'v-amide',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-hydrogenes'] },
      enonce: 'CH₃–CH₂–CO–NH₂ est :',
      format: { kind: 'choix', choix: ['un amide', 'une amine', 'un acide', 'un ester'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'amine-amide', contexte: 'propanamide' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amide-amine'] }],
      retourJuste: 'Oui : le propanamide.',
      retourFaux: 'C=O lié à N : amide.',
    },

    // ─── Transferts ───
    {
      id: 't-amide',
      enonce: 'Le paracétamol contient le groupe –NH–CO–CH₃. Un élève dit que c’est une amine, donc une base comme l’ammoniac. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non, c’est un amide : le N est lié à un C=O', 'Oui, il y a un azote donc c’est une amine', 'Oui, tout composé azoté est basique', 'Non, c’est un ester'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'amine-amide', contexte: 'paracetamol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amide-amine'] }, { si: { choix: 2 }, hypotheses: ['amide-amine'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le N est lié à un C=O : groupe amide.',
    },
    {
      id: 't-doublet',
      enonce: 'Le poisson sent mauvais à cause d’amines volatiles. On l’arrose de citron (acide) pour réduire l’odeur. Quel élément de l’amine réagit avec l’acide ?',
      format: { kind: 'choix', choix: ['Le doublet non liant de l’azote', 'Les hydrogènes de la chaîne', 'Les liaisons C–C', 'Rien, le citron masque seulement'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'doublet', contexte: 'poisson' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['sans-doublet'] }, { si: { choix: 1 }, hypotheses: ['sans-doublet'] }],
      retourJuste: 'Oui : il capte un H⁺, l’amine devient un ion non volatil.',
      retourFaux: 'Le doublet de l’azote capte un H⁺ de l’acide.',
    },

    // ─── Sondes ───
    {
      id: 's-amide',
      enonce: 'CH₃–CO–NH₂ est-il une amine ?',
      format: { kind: 'choix', choix: ['Non, un amide', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'amide-amine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : c’est un amide.',
      retourFaux: 'Non : un amide.',
    },
    {
      id: 's-doublet',
      enonce: 'L’azote d’une amine porte-t-il un doublet non liant ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'sans-doublet', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Oui, un doublet.',
    },

    // ─── Appui ───
    {
      id: 'r-doublet',
      appui: 'raisonnement',
      enonce: 'L’azote a 5 électrons de valence et fait 3 liaisons. Combien d’électrons restent non liés ?',
      format: { kind: 'nombre', attendu: '2' },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['sans-doublet'] }],
      pourquoiFaux: [{ si: { valeur: '0' }, texte: '5 − 3 = 2 électrons restent : un doublet.' }, { si: { valeur: '3' }, texte: 'Chaque liaison utilise un électron de l’azote : 5 − 3 = 2.' }],
      retourJuste: 'Exact : 2 électrons, un doublet non liant.',
      retourFaux: '5 − 3 = 2 : un doublet.',
    },
    {
      id: 'g-electrons',
      appui: 'guidage',
      enonce: 'Ce doublet peut capter un ion H⁺. Cela donne à l’amine un caractère :',
      format: { kind: 'choix', choix: ['basique', 'acide', 'oxydant'], bonne: 0 },
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Capter un H⁺, c’est être une base.' }, { si: { choix: 2 }, texte: 'Il ne s’agit pas d’un transfert d’électrons.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Capter H⁺ : basique.',
    },
  ],
};

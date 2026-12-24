import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides α-aminés, sous-chapitre « formule générale ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le groupe carboxyle (acides carboxyliques) et le groupe amine (amines).
 */

export const SEANCE_CHIMIE_AA_FORMULE: Seance = {
  id: 'seance-chimie-aa-formule',
  titre: 'La formule des acides α-aminés',
  subjectId: 'chimie',
  objectif: 'Reconnaître un acide α-aminé R–CH(NH₂)–COOH : un groupe carboxyle et un groupe amine portés par le MÊME carbone (le carbone α), et nommer les plus simples (glycine, alanine).',
  objectifs: [
    'Reconnaître les deux groupes d’un acide aminé.',
    'Repérer le carbone α.',
    'Distinguer un acide α-aminé d’un autre acide aminé.',
    'Connaître la glycine et l’alanine.',
  ],
  chapterId: 'acides-amines',
  notions: ['acides-amines'],
  competencyId: 'chimie.amines.peptide',
  sousChapitre: 'chimie/acides-amines/formule-generale',
  review: 'pending',
  variantes: {
    'q-groupes': ['v-groupes'],
    'q-alpha': ['v-alpha'],
    'q-glycine': ['v-glycine'],
    'q-reconnaitre': ['v-reconnaitre'],
  },
  limite: 'Les 20 acides aminés naturels ne sont pas à mémoriser ; on retient glycine et alanine.',

  deroule: [
    { kind: 'explication', id: 'e-formule' },
    { kind: 'question', id: 'q-groupes' },
    { kind: 'question', id: 'q-alpha' },
    { kind: 'explication', id: 'e-exemples' },
    { kind: 'question', id: 'q-glycine' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-formule',
      titre: 'Deux groupes sur le même carbone',
      approches: [
        {
          titre: 'Acide et amine réunis',
          texte: 'Tu connais le groupe carboxyle –COOH (acides) et le groupe amine –NH₂ (amines). Un ACIDE α-AMINÉ possède les DEUX, portés par le MÊME atome de carbone, appelé carbone α (alpha) :\nR–CH(NH₂)–COOH\n\nLe carbone α est celui qui est directement lié au –COOH. Il porte aussi un H et un groupe R (chaîne latérale), différent selon l’acide aminé.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Au centre : le carbone α.\nAutour : –COOH, –NH₂, –H et –R.',
        },
      ],
      exemple: { enonce: 'CH₃–CH(NH₂)–COOH.', etapes: ['Le carbone lié au COOH porte NH₂ : c’est le carbone α.', 'R = CH₃ : c’est l’alanine.'] },
    },
    {
      id: 'e-exemples',
      titre: 'Glycine et alanine',
      approches: [
        {
          titre: 'Les deux plus simples',
          texte: 'Tu sais repérer le carbone α. Selon le groupe R :\n• R = H : GLYCINE, H₂N–CH₂–COOH (nom systématique : acide 2-aminoéthanoïque) ;\n• R = CH₃ : ALANINE, CH₃–CH(NH₂)–COOH (acide 2-aminopropanoïque).\n\nLe « 2- » indique que NH₂ est sur le carbone 2, voisin du carbone 1 du COOH : c’est bien le carbone α. Un NH₂ placé plus loin (carbone 3, 4…) ne donne PAS un acide α-aminé.',
        },
        {
          titre: 'Plus simplement',
          texte: 'α-aminé = NH₂ sur le carbone 2 (juste à côté du COOH).\nH₂N–CH₂–CH₂–COOH : NH₂ sur le carbone 3 → acide β-aminé, pas α.',
        },
      ],
      exemple: { enonce: 'Acide 2-aminobutanoïque.', etapes: ['CH₃–CH₂–CH(NH₂)–COOH.', 'R = C₂H₅ ; acide α-aminé.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Acide α-aminé : R–CH(NH₂)–COOH ; NH₂ et COOH sur le même carbone α (carbone 2).\nGlycine : R = H. Alanine : R = CH₃.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Compte depuis le COOH (carbone 1) : NH₂ doit être sur le carbone 2.',
        },
      ],
      exemple: { enonce: 'H₂N–CH₂–COOH.', etapes: ['Glycine.'] },
    },
    {
      id: 'x-alpha',
      titre: 'Le carbone α est voisin du COOH',
      approches: [
        {
          titre: 'Compter depuis le COOH',
          texte: 'Le carbone du COOH est le carbone 1. Le carbone α est le carbone 2, celui qui est directement lié au COOH. Pour un acide α-aminé, le NH₂ doit être sur ce carbone 2. Si NH₂ est sur le carbone 3, l’acide est dit β-aminé ; ce n’est pas un acide α-aminé.',
        },
        {
          titre: 'Repère',
          texte: 'α = premier voisin du COOH.',
        },
      ],
      exemple: { enonce: 'H₂N–CH₂–CH₂–COOH.', etapes: ['NH₂ sur le carbone 3.', 'Pas α-aminé.'] },
    },
    {
      id: 'x-groupes',
      titre: 'Un acide ET une amine',
      approches: [
        {
          titre: 'Deux groupes obligatoires',
          texte: 'Un acide aminé doit avoir un groupe carboxyle –COOH (partie « acide ») ET un groupe amine –NH₂ (partie « aminé »). Une molécule avec seulement –COOH est un acide carboxylique ; avec seulement –NH₂, une amine ; avec –CONH₂, un amide.',
        },
        {
          titre: 'Repère',
          texte: 'Le nom le dit : « acide » + « aminé ».',
        },
      ],
      exemple: { enonce: 'CH₃–CH₂–COOH.', etapes: ['Pas de NH₂ : simple acide carboxylique.'] },
    },
  ],

  hypotheses: [
    { id: 'pas-alpha', erreurId: 'chimie.acides-amines.carbone-alpha-mal-repere', libelle: 'tu as peut-être accepté un NH₂ qui n’est pas sur le carbone voisin du COOH', sondes: ['s-alpha'], explication: 'x-alpha', transferts: ['t-alpha'] },
    { id: 'un-groupe', erreurId: 'chimie.acides-amines.groupe-manquant', libelle: 'tu as peut-être oublié qu’un acide aminé doit porter à la fois –COOH et –NH₂', sondes: ['s-groupes'], explication: 'x-groupes', transferts: ['t-groupes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-groupes',
      accompagnement: { nouveauxCas: ['v-alpha', 'v-groupes'] },
      enonce: 'Quels groupes caractéristiques possède un acide α-aminé ?',
      format: { kind: 'choix', choix: ['–COOH et –NH₂', '–COOH seulement', '–NH₂ seulement', '–CONH₂ et –OH'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'groupes', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['un-groupe'] }, { si: { choix: 2 }, hypotheses: ['un-groupe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut aussi le groupe amine –NH₂ (« aminé »).' },
        { si: { choix: 2 }, texte: 'Il faut aussi le groupe carboxyle –COOH (« acide »).' },
        { si: { choix: 3 }, texte: '–CONH₂ est un groupe amide.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Acide α-aminé : –COOH et –NH₂.',
    },
    {
      id: 'q-alpha',
      accompagnement: { raisonnement: 'r-alpha', guidage: ['g-numero'], nouveauxCas: ['v-glycine', 'v-alpha'] },
      enonce: 'Lequel est un acide α-aminé ?',
      format: { kind: 'choix', choix: ['CH₃–CH(NH₂)–COOH', 'H₂N–CH₂–CH₂–COOH', 'CH₃–CH₂–NH₂', 'CH₃–CH(OH)–COOH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'carbone-alpha', contexte: 'quatre-molecules' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-alpha'] }, { si: { choix: 2 }, hypotheses: ['un-groupe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le NH₂ est sur le carbone 3, pas sur le carbone voisin du COOH : acide β-aminé.' },
        { si: { choix: 2 }, texte: 'Pas de groupe –COOH : c’est une simple amine.' },
        { si: { choix: 3 }, texte: '–OH et non –NH₂ : c’est un acide-alcool (acide lactique).' },
      ],
      retourJuste: 'Oui : l’alanine.',
      retourFaux: 'NH₂ sur le carbone voisin du COOH : CH₃–CH(NH₂)–COOH.',
    },
    {
      id: 'q-glycine',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-glycine'] },
      enonce: 'Quelle est la formule de la glycine (R = H) ?',
      format: { kind: 'choix', choix: ['H₂N–CH₂–COOH', 'CH₃–CH(NH₂)–COOH', 'H₂N–COOH', 'CH₃–NH₂'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'glycine-alanine', contexte: 'glycine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'R = CH₃, c’est l’alanine.' },
        { si: { choix: 2 }, texte: 'Il manque le carbone α : NH₂ et COOH doivent être sur un carbone tétragonal.' },
        { si: { choix: 3 }, texte: 'Pas de COOH : c’est la méthanamine.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'R = H : H₂N–CH₂–COOH.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-groupes', 'v-reconnaitre'] },
      enonce: 'Range chaque molécule.',
      format: {
        kind: 'classement',
        elements: ['H₂N–CH₂–COOH', 'CH₃–CH₂–COOH', 'H₂N–CH₂–CH₂–COOH', 'CH₃–CH(NH₂)–COOH'],
        categories: [{ id: 'alpha', label: 'Acide α-aminé' }, { id: 'non', label: 'Pas un acide α-aminé' }],
        attendu: ['alpha', 'non', 'non', 'alpha'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'carbone-alpha', contexte: 'classement' } },
      diagnostics: [{ si: { element: 2, categorie: 'alpha' }, hypotheses: ['pas-alpha'] }, { si: { element: 1, categorie: 'alpha' }, hypotheses: ['un-groupe'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'non' }, texte: 'Glycine : NH₂ sur le carbone voisin du COOH, c’est un acide α-aminé.' },
        { si: { element: 1, categorie: 'alpha' }, texte: 'Pas de NH₂ : acide carboxylique simple.' },
        { si: { element: 2, categorie: 'alpha' }, texte: 'NH₂ sur le carbone 3 : acide β-aminé.' },
        { si: { element: 3, categorie: 'non' }, texte: 'Alanine : NH₂ sur le carbone α, acide α-aminé.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'NH₂ et COOH sur le même carbone : α-aminé.',
    },

    // ─── Variantes ───
    {
      id: 'v-groupes',
      accompagnement: { nouveauxCas: ['v-alpha', 'v-glycine'] },
      enonce: 'Dans R–CH(NH₂)–COOH, combien de groupes différents sont liés au carbone α ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'groupes', contexte: 'carbone-alpha' } },
      retourJuste: 'Oui : R, H, NH₂, COOH.',
      retourFaux: 'R, H, NH₂ et COOH : 4.',
    },
    {
      id: 'v-alpha',
      accompagnement: { nouveauxCas: ['v-glycine', 't-alpha'] },
      enonce: 'Dans un acide α-aminé, le groupe NH₂ est porté par le carbone numéro :',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'carbone-alpha', contexte: 'numero' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['pas-alpha'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Carbone 1 = COOH ; NH₂ sur le carbone 2.',
    },
    {
      id: 'v-glycine',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-groupes'] },
      enonce: 'L’alanine a pour groupe R :',
      format: { kind: 'choix', choix: ['–CH₃', '–H', '–C₂H₅', '–OH'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'glycine-alanine', contexte: 'alanine' } },
      retourJuste: 'Oui.',
      retourFaux: 'Alanine : R = CH₃.',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-groupes', 'v-alpha'] },
      enonce: 'L’acide 2-aminobutanoïque est-il un acide α-aminé ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'carbone-alpha', contexte: 'nom' } },
      retourJuste: 'Oui : NH₂ sur le carbone 2.',
      retourFaux: '« 2-amino » : NH₂ sur le carbone α.',
    },

    // ─── Transferts ───
    {
      id: 't-alpha',
      enonce: 'Le GABA, un messager du cerveau, a pour formule H₂N–CH₂–CH₂–CH₂–COOH. Est-ce un acide α-aminé ?',
      format: { kind: 'choix', choix: ['Non : NH₂ est loin du COOH', 'Oui : il a NH₂ et COOH', 'Oui : toute molécule à 4 carbones', 'Non : il n’a pas de COOH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'carbone-alpha', contexte: 'gaba' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-alpha'] }],
      retourJuste: 'Oui : c’est un acide γ-aminé.',
      retourFaux: 'NH₂ sur le carbone 4 : pas α-aminé.',
    },
    {
      id: 't-groupes',
      enonce: 'L’acide lactique du lait caillé a pour formule CH₃–CH(OH)–COOH. Est-ce un acide aminé ?',
      format: { kind: 'choix', choix: ['Non : il n’a pas de groupe –NH₂', 'Oui : il a un groupe –COOH', 'Oui : il ressemble à l’alanine', 'Non : il n’a pas de COOH'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'groupes', contexte: 'acide-lactique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['un-groupe'] }, { si: { choix: 2 }, hypotheses: ['un-groupe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sans –NH₂, ce n’est pas un acide aminé.',
    },

    // ─── Sondes ───
    {
      id: 's-alpha',
      enonce: 'Dans un acide α-aminé, NH₂ est sur le carbone :',
      format: { kind: 'choix', choix: ['directement lié au COOH', 'n’importe où dans la chaîne'], bonne: 0 },
      sonde: { hypothese: 'pas-alpha', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Directement lié au COOH.',
    },
    {
      id: 's-groupes',
      enonce: 'Un acide aminé doit avoir :',
      format: { kind: 'choix', choix: ['–COOH et –NH₂', 'un seul des deux'], bonne: 0 },
      sonde: { hypothese: 'un-groupe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Les deux.',
    },

    // ─── Appui ───
    {
      id: 'r-alpha',
      appui: 'raisonnement',
      enonce: 'Le carbone α d’un acide aminé est :',
      format: { kind: 'choix', choix: ['le carbone directement lié au groupe COOH', 'le carbone du groupe COOH', 'le dernier carbone de la chaîne', 'n’importe quel carbone'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['pas-alpha'] }, { si: { choix: 3 }, hypotheses: ['pas-alpha'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le carbone du COOH est le carbone 1 ; α est son voisin.' },
        { si: { choix: 2 }, texte: 'α est juste à côté du COOH, pas au bout.' },
        { si: { choix: 3 }, texte: 'α désigne un carbone précis : le voisin du COOH.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'Le voisin direct du COOH.',
    },
    {
      id: 'g-numero',
      appui: 'guidage',
      enonce: 'Dans H₂N–CH₂–CH₂–COOH, on numérote depuis le COOH (carbone 1). Sur quel carbone est NH₂ ?',
      format: { kind: 'nombre', attendu: '3' },
      pourquoiFaux: [{ si: { valeur: '2' }, texte: 'COOH = 1, CH₂ voisin = 2, CH₂ suivant (avec NH₂) = 3.' }],
      retourJuste: 'Exact : ce n’est donc pas un acide α-aminé.',
      retourFaux: 'Carbone 3 : pas α.',
    },
  ],
};

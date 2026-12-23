import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Amines, sous-chapitre « caractère basique et nucléophile ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le doublet non liant de l'azote (séance « structure ») et le chlorure d'acyle.
 */

export const SEANCE_CHIMIE_AMINES_BASIQUE: Seance = {
  id: 'seance-chimie-amines-basique',
  titre: 'Les amines : bases et nucléophiles',
  subjectId: 'chimie',
  objectif: 'Écrire la réaction d’une amine avec l’eau (base faible, couple R–NH₃⁺/R–NH₂, pKa ≈ 10–11) et utiliser son caractère nucléophile : alkylation d’Hofmann et acylation (impossible pour une amine tertiaire).',
  objectifs: [
    'Écrire la réaction d’une amine avec l’eau.',
    'Donner le couple acide-base d’une amine.',
    'Écrire l’acylation d’une amine par un chlorure d’acyle.',
    'Savoir qu’une amine tertiaire ne peut pas être acylée.',
  ],
  chapterId: 'amines',
  notions: ['amines'],
  competencyId: 'chimie.amines.reactivite',
  sousChapitre: 'chimie/amines/caractere-basique-nucleophile',
  review: 'pending',
  variantes: {
    'q-eau': ['v-eau'],
    'q-couple': ['v-couple'],
    'q-acylation': ['v-acylation'],
    'q-tertiaire': ['v-tertiaire'],
  },
  limite: 'Alkylation d’Hofmann présentée qualitativement ; les mécanismes ne sont pas exigés.',

  deroule: [
    { kind: 'explication', id: 'e-base' },
    { kind: 'question', id: 'q-eau' },
    { kind: 'question', id: 'q-couple' },
    { kind: 'explication', id: 'e-nucleophile' },
    { kind: 'question', id: 'q-acylation' },
    { kind: 'question', id: 'q-tertiaire' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-base',
      titre: 'Une base faible',
      approches: [
        {
          titre: 'Le doublet capte un H⁺',
          texte: 'Tu sais que l’azote d’une amine porte un doublet non liant. Ce doublet peut capter un ion H⁺ : l’amine est une BASE. Dans l’eau, la réaction est partielle, c’est une base FAIBLE :\nR–NH₂ + H₂O ⇌ R–NH₃⁺ + HO⁻\n\nLa solution devient basique (pH > 7). Le couple acide-base est R–NH₃⁺ / R–NH₂ (ion alkylammonium / amine), de pKa voisin de 10 à 11, un peu plus que NH₄⁺/NH₃ (9,2).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Amine + eau → ion ammonium + HO⁻ (partiellement).\nAvec un acide : R–NH₂ + H₃O⁺ → R–NH₃⁺ + H₂O (totale).',
        },
      ],
      exemple: { enonce: 'Méthanamine dans l’eau.', etapes: ['CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + HO⁻.', 'Couple CH₃NH₃⁺ / CH₃NH₂.'] },
    },
    {
      id: 'e-nucleophile',
      titre: 'Une espèce nucléophile',
      approches: [
        {
          titre: 'Le doublet attaque un carbone',
          texte: 'Tu sais que le doublet capte un H⁺. Il peut aussi attaquer un atome de CARBONE pauvre en électrons : l’amine est NUCLÉOPHILE.\n• Avec un halogénoalcane (Hofmann) : R–NH₂ + R′–I → R–NH₂⁺–R′ + I⁻ ; on passe d’une amine primaire à secondaire, puis tertiaire, puis à un ion ammonium quaternaire.\n• Avec un chlorure d’acyle (acylation) : R–COCl + 2 R′–NH₂ → R–CO–NH–R′ + R′–NH₃⁺ + Cl⁻.',
        },
        {
          titre: 'Pourquoi le tertiaire ne s’acyle pas',
          texte: 'Pour former l’amide –CO–NH–, l’azote doit perdre un H. Une amine tertiaire n’a plus de H sur son azote : elle ne peut pas être acylée.\n\nLa 2ᵉ molécule d’amine capte le HCl formé (comme le 2ᵉ NH₃ pour un amide).',
        },
      ],
      exemple: { enonce: 'Chlorure d’éthanoyle + méthanamine.', etapes: ['CH₃COCl + 2 CH₃NH₂ → CH₃CONHCH₃ + CH₃NH₃⁺ + Cl⁻.', 'N-méthyléthanamide.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Base faible : R–NH₂ + H₂O ⇌ R–NH₃⁺ + HO⁻ ; couple R–NH₃⁺/R–NH₂, pKa ≈ 10–11.\nNucléophile : alkylation (Hofmann), acylation → amide.\nAmine tertiaire : pas d’acylation (pas de H sur N).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans le couple, l’acide est la forme qui a UN H DE PLUS : R–NH₃⁺.',
        },
      ],
      exemple: { enonce: 'Éthanamine.', etapes: ['Couple C₂H₅NH₃⁺ / C₂H₅NH₂.'] },
    },
    {
      id: 'x-couple',
      titre: 'L’acide a un H de plus',
      approches: [
        {
          titre: 'Acide conjugué de l’amine',
          texte: 'Une base capte un H⁺ ; elle devient alors son acide conjugué. L’amine R–NH₂ (base) devient R–NH₃⁺ (acide). Le couple s’écrit acide / base : R–NH₃⁺ / R–NH₂. Ce n’est ni R–NH⁻ (qui aurait PERDU un H), ni HO⁻.',
        },
        {
          titre: 'Repère',
          texte: 'Comme NH₄⁺ / NH₃.',
        },
      ],
      exemple: { enonce: 'Diméthylamine (CH₃)₂NH.', etapes: ['Acide conjugué : (CH₃)₂NH₂⁺.'] },
    },
    {
      id: 'x-tertiaire',
      titre: 'Il faut un H sur l’azote',
      approches: [
        {
          titre: 'Former –CO–NH– ou –CO–N<',
          texte: 'Dans l’acylation, l’azote se lie au C=O et perd un H (qui part avec Cl sous forme de HCl, capté par une autre amine). Une amine primaire ou secondaire a au moins un H sur N : elle réagit. Une amine tertiaire n’en a aucun : pas d’amide possible.',
        },
        {
          titre: 'Repère',
          texte: 'Primaire, secondaire : acylation oui. Tertiaire : non.',
        },
      ],
      exemple: { enonce: '(CH₃)₃N + CH₃COCl.', etapes: ['Pas d’amide formé.'] },
    },
  ],

  hypotheses: [
    { id: 'couple-inverse', erreurId: 'chimie.amines.couple-mal-ecrit', libelle: 'tu as peut-être mal écrit l’acide conjugué de l’amine', sondes: ['s-couple'], explication: 'x-couple', transferts: ['t-couple'] },
    { id: 'tertiaire-acyle', erreurId: 'chimie.amines.tertiaire-acylable', libelle: 'tu penses peut-être qu’une amine tertiaire peut être acylée', sondes: ['s-tertiaire'], explication: 'x-tertiaire', transferts: ['t-tertiaire'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-eau',
      accompagnement: { nouveauxCas: ['v-couple', 'v-eau'] },
      enonce: 'On dissout de l’éthanamine dans l’eau. Quelle équation décrit la réaction ?',
      format: { kind: 'choix', choix: ['C₂H₅NH₂ + H₂O ⇌ C₂H₅NH₃⁺ + HO⁻', 'C₂H₅NH₂ + H₂O → C₂H₅NH⁻ + H₃O⁺', 'C₂H₅NH₂ → C₂H₅ + NH₂', 'Aucune réaction'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reaction-eau', contexte: 'ethanamine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’amine est une base : elle capte un H⁺ (et ne le cède pas). La solution devient basique.' },
        { si: { choix: 2 }, texte: 'Les liaisons ne se cassent pas ; il s’agit d’un transfert de H⁺.' },
        { si: { choix: 3 }, texte: 'Le doublet de l’azote capte un H⁺ de l’eau : il y a réaction (partielle).' },
      ],
      retourJuste: 'Oui : base faible.',
      retourFaux: 'R–NH₂ + H₂O ⇌ R–NH₃⁺ + HO⁻.',
    },
    {
      id: 'q-couple',
      accompagnement: { nouveauxCas: ['v-acylation', 'v-couple'] },
      enonce: 'Quel est le couple acide/base associé à la méthanamine ?',
      format: { kind: 'choix', choix: ['CH₃NH₃⁺ / CH₃NH₂', 'CH₃NH₂ / CH₃NH⁻', 'CH₃NH₂ / CH₃NH₃⁺', 'H₃O⁺ / CH₃NH₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'couple', contexte: 'methanamine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['couple-inverse'] }, { si: { choix: 2 }, hypotheses: ['couple-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Dans l’eau, l’amine joue le rôle de base : son acide conjugué a un H de plus, CH₃NH₃⁺.' },
        { si: { choix: 2 }, texte: 'Un couple s’écrit acide / base : la forme avec un H de plus en premier.' },
        { si: { choix: 3 }, texte: 'H₃O⁺ et CH₃NH₂ ne sont pas conjugués : ils ne diffèrent pas d’un seul H⁺.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Acide conjugué : CH₃NH₃⁺ ; couple CH₃NH₃⁺ / CH₃NH₂.',
    },
    {
      id: 'q-acylation',
      accompagnement: { nouveauxCas: ['v-tertiaire', 'v-acylation'] },
      enonce: 'Quel est le produit organique principal de CH₃COCl + 2 CH₃NH₂ ?',
      format: { kind: 'choix', choix: ['Le N-méthyléthanamide CH₃–CO–NH–CH₃', 'L’éthanoate de méthyle', 'La diméthylamine', 'L’éthanamide CH₃–CO–NH₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'acylation', contexte: 'methanamine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un ester se forme avec un alcool ; ici, c’est une amine.' },
        { si: { choix: 2 }, texte: 'Le chlorure d’acyle donne un amide, pas une autre amine.' },
        { si: { choix: 3 }, texte: 'L’azote garde son groupe CH₃ : amide N-substitué.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Le N de la méthanamine se lie au C=O : N-méthyléthanamide.',
    },
    {
      id: 'q-tertiaire',
      accompagnement: { raisonnement: 'r-tertiaire', guidage: ['g-hydrogene'], nouveauxCas: ['v-eau', 'v-tertiaire'] },
      enonce: 'Laquelle de ces amines NE peut PAS être acylée par le chlorure d’éthanoyle ?',
      format: { kind: 'choix', choix: ['(CH₃)₃N', 'CH₃NH₂', '(CH₃)₂NH', 'C₂H₅NH₂'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire-acylation', contexte: 'quatre-amines' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['tertiaire-acyle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La méthanamine a deux H sur N : elle peut être acylée.' },
        { si: { choix: 2 }, texte: 'La diméthylamine a encore un H sur N : elle s’acyle. Seule la tertiaire ne le peut pas.' },
        { si: { choix: 3 }, texte: 'Amine primaire : acylation possible.' },
      ],
      retourJuste: 'Oui : pas de H sur l’azote.',
      retourFaux: 'La triméthylamine, tertiaire, n’a pas de H sur N.',
    },

    // ─── Variantes ───
    {
      id: 'v-eau',
      accompagnement: { nouveauxCas: ['v-couple', 'v-acylation'] },
      enonce: 'Une solution aqueuse de méthanamine a un pH :',
      format: { kind: 'choix', choix: ['supérieur à 7', 'inférieur à 7', 'égal à 7', 'égal à 0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reaction-eau', contexte: 'ph' } },
      retourJuste: 'Oui : des HO⁻ sont formés.',
      retourFaux: 'Base : pH > 7.',
    },
    {
      id: 'v-couple',
      accompagnement: { nouveauxCas: ['v-acylation', 't-couple'] },
      enonce: 'Quel est l’acide conjugué de la diméthylamine (CH₃)₂NH ?',
      format: { kind: 'choix', choix: ['(CH₃)₂NH₂⁺', '(CH₃)₂N⁻', '(CH₃)₃N', 'CH₃NH₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'couple', contexte: 'dimethylamine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['couple-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un H⁺ de plus : (CH₃)₂NH₂⁺.',
    },
    {
      id: 'v-acylation',
      accompagnement: { nouveauxCas: ['v-tertiaire', 'v-eau'] },
      enonce: 'Combien de molécules d’amine faut-il pour une molécule de chlorure d’acyle ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'acylation', contexte: 'coefficient' } },
      retourJuste: 'Oui : la seconde capte HCl.',
      retourFaux: '2 : l’une forme l’amide, l’autre capte HCl.',
    },
    {
      id: 'v-tertiaire',
      accompagnement: { nouveauxCas: ['v-eau', 'v-couple'] },
      enonce: 'La triéthylamine (C₂H₅)₃N réagit-elle avec le chlorure d’éthanoyle pour former un amide ?',
      format: { kind: 'choix', choix: ['Non, elle n’a pas de H sur l’azote', 'Oui, comme toutes les amines', 'Oui, elle donne un ester', 'Oui, elle donne un amide primaire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire-acylation', contexte: 'triethylamine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tertiaire-acyle'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Amine tertiaire : pas d’amide.',
    },

    // ─── Transferts ───
    {
      id: 't-couple',
      enonce: 'Dans un comprimé, un médicament à fonction amine R–NH₂ est vendu sous forme de « chlorhydrate », plus soluble. Quelle espèce contient ce sel ?',
      format: { kind: 'choix', choix: ['L’ion R–NH₃⁺ (avec Cl⁻)', 'L’ion R–NH⁻', 'La molécule R–NH₂ seule', 'L’ion HO⁻'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'couple', contexte: 'chlorhydrate' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['couple-inverse'] }],
      retourJuste: 'Oui : l’amine a capté un H⁺ de HCl.',
      retourFaux: 'R–NH₂ + HCl → R–NH₃⁺ + Cl⁻.',
    },
    {
      id: 't-tertiaire',
      enonce: 'Pour distinguer une amine secondaire d’une amine tertiaire, un chimiste ajoute un chlorure d’acyle. Laquelle donnera un amide ?',
      format: { kind: 'choix', choix: ['Seulement la secondaire', 'Seulement la tertiaire', 'Les deux', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire-acylation', contexte: 'distinguer' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['tertiaire-acyle'] }, { si: { choix: 1 }, hypotheses: ['tertiaire-acyle'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La secondaire a un H sur N ; la tertiaire n’en a pas.',
    },

    // ─── Sondes ───
    {
      id: 's-couple',
      enonce: 'L’acide conjugué de R–NH₂ est :',
      format: { kind: 'choix', choix: ['R–NH₃⁺', 'R–NH⁻'], bonne: 0 },
      sonde: { hypothese: 'couple-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'R–NH₃⁺.',
    },
    {
      id: 's-tertiaire',
      enonce: 'Une amine tertiaire peut-elle être acylée ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'tertiaire-acyle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle ne le peut pas.',
      retourFaux: 'Non.',
    },

    // ─── Appui ───
    {
      id: 'r-tertiaire',
      appui: 'raisonnement',
      enonce: 'Pour former un amide, l’azote de l’amine doit perdre :',
      format: { kind: 'choix', choix: ['un atome H', 'un groupe CH₃', 'son doublet', 'rien'], bonne: 0 },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['tertiaire-acyle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les liaisons N–C restent ; c’est un H qui part (avec Cl).' },
        { si: { choix: 2 }, texte: 'Le doublet sert à former la liaison avec le C=O.' },
        { si: { choix: 3 }, texte: 'L’azote fait déjà 3 liaisons ; pour en former une avec C=O, il doit perdre un H.' },
      ],
      retourJuste: 'Exact : il faut un H sur N.',
      retourFaux: 'Un H, qui part avec le Cl.',
    },
    {
      id: 'g-hydrogene',
      appui: 'guidage',
      enonce: 'Combien d’atomes H porte l’azote de (CH₃)₃N ?',
      format: { kind: 'nombre', attendu: '0' },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['tertiaire-acyle'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'Les trois liaisons de l’azote vont aux CH₃ : aucun H.' }, { si: { valeur: '9' }, texte: 'Les 9 H sont sur les carbones, pas sur l’azote.' }],
      retourJuste: 'Exact : pas d’acylation possible.',
      retourFaux: '0 H sur N.',
    },
  ],
};

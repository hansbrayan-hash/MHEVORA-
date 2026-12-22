import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimieAmines: Lesson = {
  id: 'chimie-amines',
  subjectId: 'chimie',
  chapterId: 'amines',
  notionIds: ['amines'],
  chapter: 'Les amines',
  notion: 'Structure, classes et nomenclature des amines, caractère basique, caractère nucléophile, réaction d’Hofmann, acylation',
  title: 'Les amines',
  minutes: 40,
  review: 'pending',
  objectives: [
    'reconnaître et nommer une amine, déterminer sa classe',
    'expliquer le caractère basique d’une amine par le doublet libre de l’azote',
    'écrire la réaction d’une amine avec l’eau ou avec un acide',
    'expliquer le caractère nucléophile : réaction d’Hofmann et acylation',
  ],
  blocks: [
    { type: 'section', title: 'Structure et nomenclature' },
    { type: 'definition', term: 'Amine', text: 'Composé dérivant de l’ammoniac NH₃ par remplacement d’un ou plusieurs atomes d’hydrogène par des groupes carbonés. L’atome d’azote possède un doublet d’électrons non liant, responsable des propriétés des amines.' },
    {
      type: 'list', items: [
        'Amine primaire R–NH₂ : l’azote est lié à un seul atome de carbone. Exemple : éthanamine CH₃–CH₂–NH₂.',
        'Amine secondaire R–NH–R′ : deux atomes de carbone. Exemple : N-méthyléthanamine CH₃–NH–CH₂–CH₃.',
        'Amine tertiaire : trois atomes de carbone. Exemple : N,N-diméthylméthanamine (CH₃)₃N.',
      ],
    },
    { type: 'note', kind: 'astuce', text: 'Pour nommer une amine secondaire ou tertiaire, on choisit la chaîne carbonée la plus longue liée à l’azote ; les autres groupes sont précédés de « N- ».' },

    { type: 'section', title: 'Caractère basique' },
    { type: 'property', kind: 'propriete', title: 'Base faible', text: 'Grâce à son doublet libre, l’azote peut capter un proton H⁺. En solution aqueuse, une amine est une base faible :', formula: 'R–NH₂ + H₂O ⇌ R–NH₃⁺ + HO⁻' },
    { type: 'text', text: 'Le couple acide-base correspondant est R–NH₃⁺ / R–NH₂, de pKa voisin de 10 à 11 pour les amines aliphatiques. Les amines réagissent avec les acides pour former des sels d’ammonium, par exemple R–NH₂ + H₃O⁺ → R–NH₃⁺ + H₂O.' },
    { type: 'note', kind: 'remarque', text: 'Les amines aliphatiques sont des bases un peu plus fortes que l’ammoniac (pKa de NH₄⁺/NH₃ ≈ 9,2). Les amines de petite masse ont une odeur forte, rappelant le poisson.' },

    { type: 'section', title: 'Caractère nucléophile' },
    { type: 'definition', term: 'Nucléophile', text: 'Une espèce nucléophile possède un doublet libre qui peut attaquer un atome pauvre en électrons (porteur d’une charge partielle positive) pour former une nouvelle liaison.' },
    { type: 'property', kind: 'propriete', title: 'Réaction d’Hofmann (alkylation)', text: 'Une amine réagit avec un halogénoalcane : l’azote attaque le carbone lié à l’halogène. Une amine primaire donne une amine secondaire, puis tertiaire, puis un ion ammonium quaternaire.', formula: 'R–NH₂ + R′–I → R–NH₂⁺–R′ + I⁻' },
    { type: 'property', kind: 'propriete', title: 'Acylation', text: 'Une amine primaire ou secondaire réagit avec un chlorure d’acyle ou un anhydride d’acide pour donner un amide substitué. La réaction est rapide et totale.', formula: 'R–COCl + 2 R′–NH₂ → R–CO–NH–R′ + R′–NH₃⁺ + Cl⁻' },
    {
      type: 'example', title: 'Synthèse d’un amide', statement: 'Écris la réaction entre le chlorure d’éthanoyle et la méthanamine, et nomme l’amide obtenu.',
      steps: ['L’azote de CH₃–NH₂ attaque le carbone du groupe –COCl.', 'Une deuxième molécule d’amine capte le H⁺ libéré.'],
      result: 'CH₃–COCl + 2 CH₃–NH₂ → CH₃–CO–NH–CH₃ + CH₃–NH₃⁺ + Cl⁻ ; l’amide est le N-méthyléthanamide.',
    },
    { type: 'note', kind: 'attention', text: 'Une amine tertiaire ne peut pas être acylée : son azote ne porte plus d’atome d’hydrogène.' },

    {
      type: 'summary', items: [
        'Amine : dérivé de NH₃ ; classe selon le nombre d’atomes de carbone liés à l’azote.',
        'Doublet libre de l’azote ⇒ base faible (couple R–NH₃⁺/R–NH₂) et nucléophile.',
        'Hofmann : alkylation par un halogénoalcane, jusqu’à l’ion ammonium quaternaire.',
        'Acylation : amine + chlorure d’acyle → amide, rapide et totale.',
      ],
    },
  ],
};

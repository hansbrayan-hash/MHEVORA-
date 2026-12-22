import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimieAcidesAmines: Lesson = {
  id: 'chimie-acides-amines',
  subjectId: 'chimie',
  chapterId: 'acides-amines',
  notionIds: ['acides-amines'],
  chapter: 'Les acides α-aminés',
  notion: 'Formule générale, chiralité (D/L), caractère amphotère, zwitterion, point isoélectrique, liaison peptidique, synthèse d’un dipeptide',
  title: 'Les acides α-aminés',
  minutes: 40,
  review: 'pending',
  objectives: [
    'écrire la formule générale d’un acide α-aminé',
    'représenter les configurations D et L en projection de Fischer',
    'expliquer le caractère amphotère et la forme zwitterion',
    'calculer un point isoélectrique',
    'écrire la synthèse d’un dipeptide et repérer la liaison peptidique',
  ],
  blocks: [
    { type: 'section', title: 'Structure' },
    { type: 'definition', term: 'Acide α-aminé', text: 'Molécule qui porte un groupe carboxyle –COOH et un groupe amine –NH₂ sur le même atome de carbone (le carbone α). Formule générale : R–CH(NH₂)–COOH.' },
    { type: 'list', items: ['Glycine (R = H) : H₂N–CH₂–COOH.', 'Alanine (R = CH₃) : CH₃–CH(NH₂)–COOH.', 'Les protéines des êtres vivants sont construites à partir d’une vingtaine d’acides α-aminés.'] },

    { type: 'section', title: 'Chiralité' },
    { type: 'property', kind: 'propriete', title: 'Carbone asymétrique', text: 'Sauf pour la glycine, le carbone α porte quatre groupes différents (H, NH₂, COOH, R) : il est asymétrique et la molécule est chirale.' },
    { type: 'definition', term: 'Configurations D et L', text: 'En projection de Fischer, on place le groupe –COOH en haut et la chaîne R en bas. Si le groupe –NH₂ est à gauche, c’est l’énantiomère L ; à droite, l’énantiomère D. Les acides aminés naturels sont de la série L.' },

    { type: 'section', title: 'Caractère amphotère' },
    { type: 'text', text: 'Le groupe –COOH est acide, le groupe –NH₂ est basique. En solution aqueuse, un transfert de proton interne donne un ion dipolaire, le zwitterion (ou amphion) : R–CH(NH₃⁺)–COO⁻.' },
    { type: 'property', kind: 'propriete', title: 'Deux couples acide-base', text: 'Le zwitterion est à la fois l’acide d’un couple et la base d’un autre : c’est un ampholyte.', formula: 'cation R–CH(NH₃⁺)–COOH / zwitterion : pKa₁ ≈ 2\nzwitterion / anion R–CH(NH₂)–COO⁻ : pKa₂ ≈ 9 à 10' },
    { type: 'list', items: ['pH < pKa₁ : le cation prédomine.', 'pKa₁ < pH < pKa₂ : le zwitterion prédomine.', 'pH > pKa₂ : l’anion prédomine.'] },
    { type: 'definition', term: 'Point isoélectrique', text: 'C’est le pH pour lequel la charge électrique moyenne de l’acide aminé est nulle : pHᵢ = (pKa₁ + pKa₂)/2.' },
    {
      type: 'example', title: 'Alanine', statement: 'Pour l’alanine, pKa₁ = 2,3 et pKa₂ = 9,7. Calcule son point isoélectrique et donne la forme prédominante à pH = 12.',
      steps: ['pHᵢ = (2,3 + 9,7)/2 = 6,0.', 'À pH = 12, le pH est supérieur à pKa₂.'],
      result: 'pHᵢ = 6,0 ; à pH 12, la forme anionique CH₃–CH(NH₂)–COO⁻ prédomine.',
    },

    { type: 'section', title: 'Liaison peptidique' },
    { type: 'definition', term: 'Liaison peptidique', text: 'Liaison amide –CO–NH– formée entre le groupe carboxyle d’un acide aminé et le groupe amine d’un autre, avec élimination d’une molécule d’eau. Deux acides aminés liés forment un dipeptide.' },
    {
      type: 'example', title: 'Synthèse du dipeptide Gly-Ala', statement: 'Comment obtenir uniquement le dipeptide Gly-Ala, où la glycine apporte son groupe –COOH et l’alanine son groupe –NH₂ ?',
      steps: [
        'Sans précaution, on obtiendrait un mélange de quatre dipeptides : Gly-Gly, Ala-Ala, Gly-Ala et Ala-Gly.',
        'On bloque (protège) le groupe –NH₂ de la glycine et le groupe –COOH de l’alanine.',
        'On active le groupe –COOH libre de la glycine pour le rendre plus réactif.',
        'On fait réagir, puis on retire les groupes protecteurs.',
      ],
      result: 'H₂N–CH₂–CO–NH–CH(CH₃)–COOH : le dipeptide Gly-Ala seul.',
    },

    {
      type: 'summary', items: [
        'R–CH(NH₂)–COOH ; carbone α asymétrique sauf pour la glycine.',
        'Fischer : –NH₂ à gauche = L (série naturelle), à droite = D.',
        'Zwitterion R–CH(NH₃⁺)–COO⁻ ; ampholyte avec pKa₁ ≈ 2 et pKa₂ ≈ 9 à 10.',
        'pHᵢ = (pKa₁ + pKa₂)/2.',
        'Liaison peptidique –CO–NH– ; protéger et activer pour obtenir un seul dipeptide.',
      ],
    },
  ],
};

import type { Lesson } from '../types';

export const lessonDosageAcideBase: Lesson = {
  id: 'pct-dosage-acide-base',
  subjectId: 'chimie',
  chapterId: 'acide-base',
  notionIds: ['dosage', 'ph'],
  chapter: 'Réactions acido-basiques',
  notion: 'Dosage d’un acide fort par une base forte',
  title: 'Le dosage acido-basique',
  minutes: 25,
  review: 'pending',
  objectives: [
    'expliquer le principe d’un dosage',
    'définir et repérer l’équivalence',
    'calculer une concentration inconnue',
    'réaliser un dosage dans MHÉVORA LAB',
  ],
  blocks: [
    { type: 'section', title: 'Pourquoi doser ?' },
    { type: 'text', text: 'Doser une solution, c’est déterminer sa concentration inconnue. On fait réagir un volume précis de cette solution (solution titrée) avec une solution de concentration connue (solution titrante), versée progressivement à la burette.' },
    { type: 'definition', term: 'Solution titrée', text: 'La solution dont on cherche la concentration. On en prélève un volume précis Va à la pipette jaugée, que l’on place dans un bécher.' },
    { type: 'definition', term: 'Solution titrante', text: 'La solution de concentration connue Cb, placée dans la burette graduée et versée progressivement.' },

    { type: 'section', title: 'La réaction support' },
    { type: 'formula', formula: 'H₃O⁺ + HO⁻ → 2 H₂O', caption: 'Réaction rapide, totale et unique : elle convient à un dosage.' },
    {
      type: 'lab',
      simulationId: 'pct-dosage-acide-fort-base-forte',
      purpose: 'notion',
      title: 'Observe un dosage pas à pas',
      description: 'Regarde la démonstration, puis refais la manipulation avec des indices.',
      modes: ['demo', 'guided'],
    },

    { type: 'section', title: 'L’équivalence' },
    { type: 'keypoint', title: 'Définition', text: 'À l’équivalence, les réactifs ont été mélangés dans les proportions stœchiométriques : la quantité d’ions H₃O⁺ initialement présents est égale à la quantité d’ions HO⁻ versés.' },
    { type: 'formula', formula: 'Ca · Va = Cb · VE', caption: 'd’où Ca = Cb · VE / Va', legend: [['Ca', 'concentration de l’acide (mol/L)'], ['Va', 'volume d’acide dosé'], ['Cb', 'concentration de la base (mol/L)'], ['VE', 'volume de base versé à l’équivalence']] },
    { type: 'text', text: 'Pour un dosage acide fort – base forte à 25 °C, le pH à l’équivalence vaut 7. On repère l’équivalence grâce au saut de pH, ou grâce à un indicateur coloré dont la zone de virage contient 7, comme le bleu de bromothymol (BBT).' },
    { type: 'figure', figure: 'ph-dosage', caption: 'Courbe pH = f(Vb) calculée pour Va = 20,0 mL d’acide à 0,075 mol/L et une base à 0,10 mol/L. Le saut de pH est centré sur VE = 15,0 mL, où pH = 7.' },
    { type: 'note', kind: 'remarque', text: 'Les volumes Va et VE s’expriment dans la même unité : il n’est pas nécessaire de les convertir en litres pour calculer Ca.' },

    { type: 'section', title: 'Exploiter un dosage' },
    {
      type: 'example', title: 'Calculer la concentration d’un acide',
      statement: 'On dose Va = 20,0 mL d’acide chlorhydrique par une solution de soude à Cb = 0,10 mol/L. L’équivalence est obtenue pour VE = 15,0 mL. Calcule la concentration Ca de l’acide.',
      steps: [
        'À l’équivalence : Ca · Va = Cb · VE.',
        'Donc Ca = Cb · VE / Va = 0,10 × 15,0 / 20,0.',
        'Ca = 0,075 mol/L.',
      ],
      result: 'Ca = 0,075 mol/L',
    },
    { type: 'keypoint', title: 'Méthode', text: 'Verse rapidement au début, puis goutte à goutte quand la couleur locale persiste. Arrête-toi à la première goutte qui fait virer durablement la couleur.' },
    { type: 'note', kind: 'attention', text: 'Pour lire le volume à la burette, place ton œil à hauteur du bas du ménisque : sinon, l’erreur de parallaxe fausse la lecture.' },
    {
      type: 'lab',
      simulationId: 'pct-dosage-acide-fort-base-forte',
      purpose: 'exercice',
      title: 'Exercice pratique : réalise le dosage seul',
      description: 'Choisis le matériel, réalise le montage et le titrage, puis calcule Ca. Tu es évalué à la fin.',
      modes: ['practice'],
    },

    { type: 'summary', items: [
      'Doser, c’est déterminer une concentration inconnue grâce à une réaction totale et rapide.',
      'À l’équivalence : Ca · Va = Cb · VE.',
      'Acide fort – base forte à 25 °C : pH = 7 à l’équivalence.',
      'L’équivalence se repère par le saut de pH ou par un indicateur coloré (BBT).',
    ] },
  ],
};

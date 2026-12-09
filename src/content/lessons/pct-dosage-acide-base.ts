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
  blocks: [
    { type: 'heading', text: 'Pourquoi doser ?' },
    { type: 'text', text: 'Doser une solution, c’est déterminer sa concentration inconnue. On fait réagir un volume précis de cette solution (solution titrée) avec une solution de concentration connue (solution titrante), versée progressivement à la burette.' },
    { type: 'heading', text: 'La réaction support' },
    { type: 'formula', formula: 'H₃O⁺ + HO⁻ → 2 H₂O', caption: 'Réaction rapide, totale et unique : elle convient à un dosage.' },
    {
      type: 'lab',
      simulationId: 'pct-dosage-acide-fort-base-forte',
      purpose: 'notion',
      title: 'Observe un dosage pas à pas',
      description: 'Regarde la démonstration, puis refais la manipulation avec des indices.',
      modes: ['demo', 'guided'],
    },
    { type: 'heading', text: 'L’équivalence' },
    { type: 'keypoint', title: 'Définition', text: 'À l’équivalence, les réactifs ont été mélangés dans les proportions stœchiométriques : la quantité d’ions H₃O⁺ initialement présents est égale à la quantité d’ions HO⁻ versés.' },
    { type: 'formula', formula: 'Ca · Va = Cb · VE', caption: 'd’où Ca = Cb · VE / Va' },
    { type: 'text', text: 'Pour un dosage acide fort – base forte à 25 °C, le pH à l’équivalence vaut 7. On repère l’équivalence grâce au saut de pH, ou grâce à un indicateur coloré dont la zone de virage contient 7, comme le bleu de bromothymol (BBT).' },
    { type: 'keypoint', title: 'Méthode', text: 'Verse rapidement au début, puis goutte à goutte quand la couleur locale persiste. Arrête-toi à la première goutte qui fait virer durablement la couleur.' },
    {
      type: 'lab',
      simulationId: 'pct-dosage-acide-fort-base-forte',
      purpose: 'exercice',
      title: 'Exercice pratique : réalise le dosage seul',
      description: 'Choisis le matériel, réalise le montage et le titrage, puis calcule Ca. Tu es évalué à la fin.',
      modes: ['practice'],
    },
  ],
};

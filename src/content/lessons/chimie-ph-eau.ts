import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimiePhEau: Lesson = {
  id: 'chimie-ph-eau',
  subjectId: 'chimie',
  chapterId: 'ph-eau',
  notionIds: ['autoprotolyse'],
  chapter: 'Autoprotolyse de l’eau et pH des solutions aqueuses',
  notion: 'Autoprotolyse de l’eau, produit ionique Ke, définition du pH, solutions acides, basiques et neutres, pH des acides forts et des bases fortes',
  title: 'Autoprotolyse de l’eau et pH',
  minutes: 35,
  review: 'pending',
  objectives: [
    'écrire l’équation d’autoprotolyse de l’eau et utiliser Ke',
    'calculer un pH à partir de [H₃O⁺] et inversement',
    'reconnaître une solution acide, neutre ou basique',
    'calculer le pH d’une solution d’acide fort ou de base forte',
  ],
  blocks: [
    { type: 'section', title: 'Autoprotolyse de l’eau' },
    { type: 'text', text: 'L’eau pure conduit très faiblement le courant : elle contient quelques ions issus d’une réaction entre deux molécules d’eau, l’une jouant le rôle d’acide, l’autre de base.' },
    { type: 'formula', formula: '2 H₂O ⇌ H₃O⁺ + HO⁻' },
    { type: 'property', kind: 'propriete', title: 'Produit ionique de l’eau', text: 'Dans toute solution aqueuse, à 25 °C :', formula: 'Ke = [H₃O⁺]·[HO⁻] = 1,0 × 10⁻¹⁴      pKe = 14' },
    { type: 'note', kind: 'remarque', text: 'Ke augmente avec la température : à 60 °C, pKe ≈ 13. Le pH de l’eau pure y est alors d’environ 6,5, et elle reste neutre.' },

    { type: 'section', title: 'Le pH' },
    { type: 'formula', formula: 'pH = −log [H₃O⁺]      [H₃O⁺] = 10^(−pH)', caption: 'Concentrations en mol·L⁻¹' },
    { type: 'list', items: ['Solution neutre : [H₃O⁺] = [HO⁻], pH = 7 à 25 °C.', 'Solution acide : [H₃O⁺] > [HO⁻], pH < 7.', 'Solution basique : [H₃O⁺] < [HO⁻], pH > 7.'] },
    { type: 'note', kind: 'attention', text: 'Un pH-mètre donne le pH à 0,1 près au mieux : une concentration déduite d’un pH n’a donc que deux chiffres significatifs.' },

    { type: 'section', title: 'Acides forts et bases fortes' },
    { type: 'definition', term: 'Acide fort', text: 'Acide qui réagit totalement avec l’eau. Exemple : le chlorure d’hydrogène HCl + H₂O → H₃O⁺ + Cl⁻ (acide chlorhydrique).' },
    { type: 'definition', term: 'Base forte', text: 'Base qui réagit totalement avec l’eau ou se dissocie totalement. Exemples : la soude NaOH → Na⁺ + HO⁻, l’ion éthanolate.' },
    { type: 'formula', formula: 'acide fort : pH = −log C      base forte : pH = 14 + log C', caption: 'Valables pour 10⁻⁶ ≤ C ≤ 10⁻¹ mol·L⁻¹, à 25 °C' },
    {
      type: 'example', title: 'Calculs de pH', statement: 'Calcule le pH : a) d’une solution d’acide chlorhydrique à 1,0 × 10⁻² mol·L⁻¹ ; b) de la même solution diluée 10 fois ; c) d’une solution de soude à 5,0 × 10⁻³ mol·L⁻¹.',
      steps: ['a) pH = −log(10⁻²) = 2,0.', 'b) C devient 10⁻³ mol·L⁻¹ : pH = 3,0.', 'c) pH = 14 + log(5,0 × 10⁻³) = 14 − 2,3.'],
      result: 'pH = 2,0 ; 3,0 ; 11,7.',
    },
    { type: 'note', kind: 'astuce', text: 'Diluer 10 fois un acide fort augmente son pH d’une unité ; diluer 10 fois une base forte le diminue d’une unité. Le pH se rapproche de 7 sans jamais le dépasser.' },
    { type: 'property', kind: 'propriete', title: 'Mélange acide fort et base forte', text: 'La réaction H₃O⁺ + HO⁻ → 2 H₂O est totale. On cherche le réactif en excès : son excès, divisé par le volume total, donne le pH.' },

    {
      type: 'summary', items: [
        '2 H₂O ⇌ H₃O⁺ + HO⁻ ; Ke = [H₃O⁺][HO⁻] = 10⁻¹⁴ à 25 °C.',
        'pH = −log[H₃O⁺] ; neutre à pH 7 (25 °C).',
        'Acide fort : pH = −log C ; base forte : pH = 14 + log C.',
        'Mélange : la réaction H₃O⁺ + HO⁻ est totale, on calcule l’excès.',
      ],
    },
  ],
};

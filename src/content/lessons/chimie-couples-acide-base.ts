import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimieCouplesAcideBase: Lesson = {
  id: 'chimie-couples-acide-base',
  subjectId: 'chimie',
  chapterId: 'couples-acide-base',
  notionIds: ['acide-faible'],
  chapter: 'Couples acide-base et équilibre de dissociation',
  notion: 'Acides et bases faibles, constante d’acidité Ka, pKa, coefficient de dissociation, domaines de prédominance, solutions tampons',
  title: 'Couples acide-base et équilibre de dissociation',
  minutes: 45,
  review: 'pending',
  objectives: [
    'écrire la réaction d’un acide faible ou d’une base faible avec l’eau',
    'exprimer Ka et utiliser la relation pH = pKa + log([A⁻]/[AH])',
    'calculer un coefficient de dissociation',
    'tracer un diagramme de prédominance et comparer la force de deux acides',
    'préparer et caractériser une solution tampon',
  ],
  blocks: [
    { type: 'section', title: 'Acides et bases faibles' },
    { type: 'definition', term: 'Couple acide-base', text: 'Selon Brønsted, un acide est une espèce capable de céder un proton H⁺, une base une espèce capable d’en capter un. Un acide AH et sa base conjuguée A⁻ forment un couple AH/A⁻.' },
    { type: 'definition', term: 'Acide faible', text: 'Acide dont la réaction avec l’eau est limitée : AH + H₂O ⇌ A⁻ + H₃O⁺. Pour une concentration C, on a donc pH > −log C. Exemple : l’acide éthanoïque.' },
    { type: 'property', kind: 'propriete', title: 'Constante d’acidité', text: 'À l’équilibre, à température donnée :', formula: 'Ka = [A⁻]·[H₃O⁺] / [AH]      pKa = −log Ka\npH = pKa + log([A⁻]/[AH])' },
    { type: 'property', kind: 'propriete', title: 'Force des acides', text: 'Plus le pKa est petit, plus l’acide est fort (et plus sa base conjuguée est faible). Les couples de l’eau ont pour pKa 0 (H₃O⁺/H₂O) et 14 (H₂O/HO⁻) à 25 °C.' },

    { type: 'section', title: 'Coefficient de dissociation' },
    { type: 'definition', term: 'Coefficient de dissociation', text: 'Pour un acide faible de concentration C, α = [A⁻]/C est la fraction des molécules qui ont réagi avec l’eau. Il augmente quand on dilue la solution.' },
    {
      type: 'example', title: 'Acide éthanoïque', statement: 'Une solution d’acide éthanoïque à C = 0,10 mol·L⁻¹ a un pH de 2,9. Calcule α et vérifie que pKa ≈ 4,8.',
      steps: ['[H₃O⁺] = [A⁻] = 10^(−2,9) ≈ 1,3 × 10⁻³ mol·L⁻¹.', 'α = 1,3 × 10⁻³ / 0,10 ≈ 1,3 %.', '[AH] ≈ 0,10 − 0,0013 ≈ 0,099 mol·L⁻¹.', 'Ka = (1,3 × 10⁻³)² / 0,099 ≈ 1,6 × 10⁻⁵.'],
      result: 'α ≈ 1,3 % (l’acide est très peu dissocié) et pKa = −log(1,6 × 10⁻⁵) ≈ 4,8.',
    },

    { type: 'section', title: 'Domaines de prédominance' },
    { type: 'list', items: ['pH < pKa : l’acide AH prédomine.', 'pH = pKa : [AH] = [A⁻].', 'pH > pKa : la base A⁻ prédomine.'] },
    { type: 'note', kind: 'astuce', text: 'Sur un axe gradué en pH, on place le pKa : l’acide est à gauche, la base à droite. Un indicateur coloré change de teinte autour de son propre pKa (sa zone de virage).' },
    { type: 'property', kind: 'propriete', title: 'Réaction entre deux couples', text: 'L’acide d’un couple de pKa₁ réagit avec la base d’un couple de pKa₂ selon une réaction de constante K = 10^(pKa₂ − pKa₁). Elle est considérée comme totale si K > 10⁴.' },

    { type: 'section', title: 'Solutions tampons' },
    { type: 'definition', term: 'Solution tampon', text: 'Solution dont le pH varie peu par addition modérée d’un acide, d’une base, ou par dilution. On l’obtient en mélangeant un acide faible et sa base conjuguée en quantités voisines : son pH est proche du pKa.' },
    {
      type: 'example', title: 'Préparer un tampon', statement: 'On mélange 0,050 mol d’acide éthanoïque et 0,050 mol d’éthanoate de sodium dans 1 L d’eau. Quel est le pH ?',
      steps: ['[A⁻] = [AH], donc log([A⁻]/[AH]) = 0.', 'pH = pKa.'],
      result: 'pH ≈ 4,8 ; ce pH reste presque constant si l’on ajoute un peu d’acide ou de base.',
    },
    { type: 'note', kind: 'remarque', text: 'Le sang est tamponné vers pH = 7,4, notamment par le couple CO₂,H₂O/HCO₃⁻.' },

    {
      type: 'summary', items: [
        'Couple AH/A⁻ ; un acide faible réagit partiellement avec l’eau.',
        'Ka = [A⁻][H₃O⁺]/[AH] ; pH = pKa + log([A⁻]/[AH]).',
        'Plus le pKa est petit, plus l’acide est fort.',
        'α = [A⁻]/C, augmente avec la dilution.',
        'Tampon : acide faible + base conjuguée en quantités voisines, pH ≈ pKa.',
      ],
    },
  ],
};

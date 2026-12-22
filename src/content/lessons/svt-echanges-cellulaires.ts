import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonSvtEchangesCellulaires: Lesson = {
  id: 'svt-echanges-cellulaires',
  subjectId: 'svt',
  chapterId: 'echanges-cellulaires',
  notionIds: ['echanges-membranaires', 'atp'],
  chapter: 'Échanges cellulaires et renouvellement de l’ATP',
  notion: 'Osmose, plasmolyse, turgescence, diffusion, transport actif, respiration cellulaire, fermentations, ATP',
  title: 'Échanges cellulaires et renouvellement de l’ATP',
  minutes: 45,
  review: 'pending',
  objectives: [
    'expliquer l’osmose et interpréter la plasmolyse et la turgescence',
    'distinguer diffusion simple, diffusion facilitée et transport actif',
    'décrire les étapes de la respiration cellulaire et leur bilan',
    'comparer respiration et fermentation',
    'expliquer le rôle de l’ATP dans la cellule',
  ],
  blocks: [
    { type: 'section', title: 'Les échanges d’eau : l’osmose' },
    { type: 'definition', term: 'Osmose', text: 'Passage de l’eau à travers une membrane semi-perméable, du milieu le moins concentré en solutés (hypotonique) vers le milieu le plus concentré (hypertonique), jusqu’à l’égalité des concentrations (milieux isotoniques).' },
    { type: 'list', items: ['Dans un milieu hypertonique, la cellule végétale perd de l’eau : sa vacuole se rétracte et la membrane se décolle de la paroi. C’est la plasmolyse.', 'Dans un milieu hypotonique, elle se gorge d’eau : la vacuole gonfle et presse la paroi. C’est la turgescence.', 'Une cellule animale, sans paroi, peut éclater en milieu très hypotonique (hémolyse pour les globules rouges).'] },
    {
      type: 'example', title: 'Épiderme d’oignon', statement: 'Des cellules d’épiderme d’oignon rouge sont placées dans une solution de saccharose concentrée, puis dans de l’eau distillée. Qu’observe-t-on au microscope ?',
      steps: ['Solution concentrée : milieu hypertonique, l’eau sort des vacuoles ; elles rétrécissent et la membrane se décolle de la paroi.', 'Eau distillée : milieu hypotonique, l’eau entre ; les vacuoles regonflent.'],
      result: 'Plasmolyse puis déplasmolyse (retour à la turgescence) : le phénomène est réversible.',
    },

    { type: 'section', title: 'Les échanges de solutés' },
    { type: 'list', items: ['Diffusion simple : les petites molécules (O₂, CO₂) traversent la membrane dans le sens de leur gradient de concentration, sans énergie.', 'Diffusion facilitée : des protéines transporteuses ou des canaux laissent passer certaines molécules (glucose, ions) dans le sens du gradient, sans énergie.', 'Transport actif : des protéines (pompes) déplacent des substances contre leur gradient de concentration, en consommant de l’ATP. Exemple : la pompe Na⁺/K⁺.'] },
    { type: 'note', kind: 'remarque', text: 'La pompe sodium-potassium fait sortir 3 Na⁺ et entrer 2 K⁺ par molécule d’ATP utilisée : elle maintient les différences de concentration indispensables au fonctionnement des neurones.' },

    { type: 'section', title: 'L’ATP, monnaie énergétique' },
    { type: 'definition', term: 'ATP', text: 'Adénosine triphosphate. Son hydrolyse libère de l’énergie utilisable par la cellule (contraction musculaire, transport actif, synthèses) : ATP + H₂O → ADP + Pi + énergie. La cellule en contient peu : elle doit la régénérer en permanence.' },

    { type: 'section', title: 'Respiration et fermentations' },
    { type: 'property', kind: 'propriete', title: 'Respiration cellulaire (en présence de dioxygène)', text: 'Le glucose est oxydé complètement en trois étapes : la glycolyse dans le cytoplasme (glucose → 2 pyruvates), le cycle de Krebs dans la matrice de la mitochondrie, puis la chaîne respiratoire dans la membrane interne de la mitochondrie, qui consomme le dioxygène.', formula: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O\nenviron 36 à 38 ATP par glucose' },
    { type: 'property', kind: 'propriete', title: 'Fermentations (sans dioxygène)', text: 'Après la glycolyse, le pyruvate est transformé dans le cytoplasme sans être complètement oxydé. Le rendement est faible : 2 ATP par glucose.', formula: 'alcoolique : C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂\nlactique : C₆H₁₂O₆ → 2 CH₃–CHOH–COOH' },
    {
      type: 'example', title: 'Comparer les rendements', statement: 'Combien de fois la respiration est-elle plus rentable que la fermentation, pour une même quantité de glucose ?',
      steps: ['Respiration : environ 36 ATP par glucose.', 'Fermentation : 2 ATP par glucose.', '36 / 2 = 18.'],
      result: 'La respiration fournit environ 18 fois plus d’ATP.',
    },
    { type: 'note', kind: 'remarque', text: 'La fermentation alcoolique des levures sert à fabriquer le vin de palme, la bière et le pain ; la fermentation lactique se produit dans un muscle très sollicité et dans la fabrication du yaourt.' },

    {
      type: 'summary', items: [
        'Osmose : l’eau va du milieu hypotonique vers le milieu hypertonique ; plasmolyse et turgescence.',
        'Diffusion (sans énergie, selon le gradient) ; transport actif (avec ATP, contre le gradient).',
        'ATP → ADP + Pi + énergie ; l’ATP doit être régénéré en continu.',
        'Respiration : glycolyse, Krebs, chaîne respiratoire ; environ 36 ATP par glucose.',
        'Fermentation : sans O₂, 2 ATP par glucose.',
      ],
    },
  ],
};

import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimieAlcools: Lesson = {
  id: 'chimie-alcools',
  subjectId: 'chimie',
  chapterId: 'alcools',
  notionIds: ['alcools'],
  chapter: 'Les alcools',
  notion: 'Nomenclature, classes d’alcools, préparation, réaction avec le sodium, déshydratation, oxydation ménagée',
  title: 'Les alcools',
  minutes: 45,
  review: 'pending',
  objectives: [
    'nommer un alcool et déterminer sa classe',
    'écrire la préparation d’un alcool par hydratation d’un alcène',
    'écrire la réaction d’un alcool avec le sodium et sa déshydratation',
    'prévoir les produits de l’oxydation ménagée selon la classe de l’alcool',
    'identifier aldéhydes et cétones par des tests caractéristiques',
  ],
  blocks: [
    { type: 'section', title: 'Structure et nomenclature' },
    { type: 'definition', term: 'Alcool', text: 'Composé organique dont le groupe hydroxyle –OH est porté par un carbone tétragonal (lié à quatre atomes). Formule générale des alcools saturés : CₙH₂ₙ₊₁OH.' },
    { type: 'text', text: 'Le nom dérive de l’alcane de même chaîne principale en remplaçant le « e » final par « ol », précédé de l’indice de position du carbone fonctionnel (le plus petit possible). Exemples : éthanol CH₃–CH₂OH ; propan-2-ol CH₃–CH(OH)–CH₃ ; 2-méthylpropan-2-ol (CH₃)₃C–OH.' },
    {
      type: 'list', items: [
        'Alcool primaire : le carbone fonctionnel est lié à un seul atome de carbone (ou à aucun pour le méthanol).',
        'Alcool secondaire : il est lié à deux atomes de carbone.',
        'Alcool tertiaire : il est lié à trois atomes de carbone.',
      ],
    },

    { type: 'section', title: 'Préparation et propriétés' },
    { type: 'property', kind: 'propriete', title: 'Hydratation d’un alcène', text: 'En présence d’acide sulfurique, un alcène fixe une molécule d’eau. Si l’alcène est dissymétrique, le groupe –OH se fixe surtout sur le carbone le plus substitué (règle de Markovnikov).', formula: 'CH₂=CH₂ + H₂O → CH₃–CH₂OH' },
    { type: 'note', kind: 'remarque', text: 'L’éthanol est aussi obtenu par fermentation alcoolique des sucres (vin de palme, bière de maïs) sous l’action de levures.' },
    { type: 'property', kind: 'propriete', title: 'Action du sodium', text: 'Le sodium réagit avec un alcool en libérant du dihydrogène et en formant un alcoolate :', formula: '2 CH₃–CH₂OH + 2 Na → 2 (CH₃–CH₂O⁻ + Na⁺) + H₂' },
    { type: 'property', kind: 'propriete', title: 'Déshydratation', text: 'Vers 170 °C en milieu acide, la déshydratation intramoléculaire donne un alcène ; vers 140 °C, la déshydratation intermoléculaire donne un étheroxyde.', formula: 'CH₃–CH₂OH → CH₂=CH₂ + H₂O\n2 CH₃–CH₂OH → CH₃–CH₂–O–CH₂–CH₃ + H₂O' },

    { type: 'section', title: 'Oxydation ménagée' },
    { type: 'text', text: 'L’oxydation ménagée modifie le groupe fonctionnel sans casser la chaîne carbonée. Oxydants usuels : ion permanganate MnO₄⁻ (violet) ou ion dichromate Cr₂O₇²⁻ (orange) en milieu acide.' },
    {
      type: 'list', items: [
        'Alcool primaire → aldéhyde R–CHO, puis acide carboxylique R–COOH si l’oxydant est en excès.',
        'Alcool secondaire → cétone R–CO–R′.',
        'Alcool tertiaire : pas d’oxydation ménagée.',
      ],
    },
    {
      type: 'example', title: 'Oxydation de l’éthanol', statement: 'Écris l’équation de l’oxydation de l’éthanol en éthanal par l’ion dichromate en milieu acide.',
      steps: ['Demi-équation de l’alcool : CH₃–CH₂OH → CH₃–CHO + 2 H⁺ + 2 e⁻ (à multiplier par 3).', 'Demi-équation de l’oxydant : Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O.', 'On additionne et on simplifie les H⁺.'],
      result: '3 CH₃–CH₂OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃–CHO + 2 Cr³⁺ + 7 H₂O.',
    },
    {
      type: 'method', title: 'Identifier le produit', steps: [
        'La 2,4-DNPH donne un précipité jaune-orangé avec les aldéhydes et les cétones (groupe carbonyle).',
        'La liqueur de Fehling (précipité rouge brique à chaud) et le réactif de Tollens (miroir d’argent) ne réagissent qu’avec les aldéhydes.',
        'Le réactif de Schiff rosit en présence d’un aldéhyde.',
      ],
    },

    {
      type: 'summary', items: [
        'Groupe –OH sur un carbone tétragonal ; nom en « -ol ».',
        'Classe : nombre d’atomes de carbone liés au carbone fonctionnel.',
        'Primaire → aldéhyde → acide ; secondaire → cétone ; tertiaire : pas d’oxydation ménagée.',
        'DNPH : carbonyle ; Fehling, Tollens, Schiff : aldéhyde seulement.',
      ],
    },
  ],
};

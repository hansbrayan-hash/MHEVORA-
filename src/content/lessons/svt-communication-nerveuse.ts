import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonSvtCommunicationNerveuse: Lesson = {
  id: 'svt-communication-nerveuse',
  subjectId: 'svt',
  chapterId: 'neurophysiologie',
  notionIds: ['message-nerveux'],
  chapter: 'Communication nerveuse',
  notion: 'Neurone, potentiel de repos, potentiel d’action, propagation du message nerveux, synapse, neurotransmetteurs, substances psychoactives',
  title: 'La communication nerveuse',
  minutes: 45,
  review: 'pending',
  objectives: [
    'décrire la structure d’un neurone',
    'expliquer le potentiel de repos et le potentiel d’action',
    'expliquer la propagation et le codage du message nerveux',
    'décrire la transmission synaptique',
    'expliquer les effets des drogues sur les synapses',
  ],
  blocks: [
    { type: 'section', title: 'Le neurone' },
    { type: 'definition', term: 'Neurone', text: 'Cellule nerveuse formée d’un corps cellulaire (avec le noyau), de dendrites qui reçoivent les messages, et d’un axone qui les conduit jusqu’aux terminaisons. Beaucoup d’axones sont entourés d’une gaine de myéline interrompue par les nœuds de Ranvier.' },

    { type: 'section', title: 'Le message nerveux' },
    { type: 'definition', term: 'Potentiel de repos', text: 'Au repos, l’intérieur de la fibre est négatif par rapport à l’extérieur : environ −70 mV. Cette polarisation est due à la répartition inégale des ions (plus de K⁺ à l’intérieur, plus de Na⁺ à l’extérieur), entretenue par la pompe Na⁺/K⁺.' },
    { type: 'definition', term: 'Potentiel d’action', text: 'Si une stimulation atteint le seuil, la membrane s’inverse brièvement (jusqu’à environ +30 mV) : c’est la dépolarisation, due à l’entrée de Na⁺. Puis la sortie de K⁺ provoque la repolarisation, suivie d’une courte hyperpolarisation. L’ensemble dure environ 1 à 2 ms.' },
    { type: 'list', items: ['Loi du tout ou rien : sous le seuil, pas de potentiel d’action ; au-dessus, il a toujours la même amplitude.', 'Codage : l’intensité de la stimulation est codée par la fréquence des potentiels d’action, pas par leur amplitude.', 'Période réfractaire : juste après un potentiel d’action, la fibre ne peut pas en produire un nouveau ; le message se propage donc dans un seul sens.'] },
    { type: 'property', kind: 'propriete', title: 'Propagation', text: 'Dans une fibre sans myéline, le potentiel d’action se propage de proche en proche (quelques m/s). Dans une fibre myélinisée, il saute d’un nœud de Ranvier au suivant (conduction saltatoire), beaucoup plus vite (jusqu’à environ 100 m/s).' },
    {
      type: 'example', title: 'Mesurer une vitesse de conduction', statement: 'Deux électrodes réceptrices sont placées sur un nerf à 3,0 cm l’une de l’autre. Le potentiel d’action atteint la seconde 0,60 ms après la première. Calcule la vitesse de conduction.',
      steps: ['v = d / Δt = 0,030 m / 0,60 × 10⁻³ s.'],
      result: 'v = 50 m/s : la fibre est probablement myélinisée.',
    },

    { type: 'section', title: 'La synapse' },
    { type: 'text', text: 'Une synapse chimique relie un neurone présynaptique à une autre cellule (neurone, muscle). Les deux sont séparés par la fente synaptique.' },
    {
      type: 'method', title: 'Étapes de la transmission synaptique', steps: [
        'Le potentiel d’action arrive à la terminaison présynaptique et provoque l’entrée d’ions Ca²⁺.',
        'Les vésicules libèrent le neurotransmetteur (acétylcholine, dopamine…) dans la fente par exocytose.',
        'Le neurotransmetteur se fixe sur des récepteurs spécifiques de la membrane postsynaptique et ouvre des canaux ioniques.',
        'Il naît un potentiel postsynaptique, excitateur ou inhibiteur.',
        'Le neurotransmetteur est ensuite dégradé par une enzyme ou recapté, ce qui arrête le message.',
      ],
    },
    { type: 'note', kind: 'remarque', text: 'Un neurone reçoit des milliers de synapses. Il additionne les potentiels postsynaptiques (sommation) et ne produit un potentiel d’action que si le seuil est atteint : il intègre les messages.' },

    { type: 'section', title: 'Les substances psychoactives' },
    { type: 'list', items: ['La nicotine imite l’acétylcholine en se fixant sur ses récepteurs.', 'La cocaïne bloque la recapture de la dopamine, qui reste plus longtemps dans la fente.', 'L’héroïne et la morphine imitent les endorphines.', 'L’alcool et le cannabis perturbent aussi la transmission dans plusieurs circuits.'] },
    { type: 'note', kind: 'attention', text: 'Beaucoup de drogues stimulent le circuit de la récompense, qui libère de la dopamine. Le cerveau s’adapte (tolérance), puis la personne ne peut plus s’en passer (dépendance). Le détournement de médicaments comme le tramadol est aussi une forme de consommation de drogue, dangereuse pour la santé.' },

    {
      type: 'summary', items: [
        'Repos : −70 mV ; potentiel d’action : entrée de Na⁺ puis sortie de K⁺.',
        'Tout ou rien ; l’intensité est codée par la fréquence.',
        'Conduction saltatoire dans les fibres myélinisées, beaucoup plus rapide.',
        'Synapse : Ca²⁺, exocytose du neurotransmetteur, récepteurs, potentiel postsynaptique, élimination.',
        'Les drogues agissent sur les synapses et entraînent tolérance et dépendance.',
      ],
    },
  ],
};

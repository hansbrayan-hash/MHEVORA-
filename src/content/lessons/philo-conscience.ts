import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhiloConscience: Lesson = {
  id: 'philo-conscience',
  subjectId: 'philosophie',
  chapterId: 'conscience',
  notionIds: ['conscience'],
  chapter: 'Conscience et inconscient',
  notion: 'Définitions de la conscience, portée et limites de la conscience, hypothèse de l’inconscient, apports et critiques de la psychanalyse',
  title: 'Conscience et inconscient',
  minutes: 45,
  review: 'pending',
  objectives: [
    'définir la conscience dans ses différents sens',
    'montrer ce que la conscience apporte à l’homme',
    'présenter l’hypothèse freudienne de l’inconscient',
    'discuter les apports et les limites de la psychanalyse',
  ],
  blocks: [
    { type: 'section', title: 'Qu’est-ce que la conscience ?' },
    { type: 'list', items: ['Conscience psychologique (ou spontanée) : connaissance immédiate que l’on a de soi, de ses états et du monde.', 'Conscience réfléchie : retour de la pensée sur elle-même ; je sais que je pense.', 'Conscience morale : capacité de juger le bien et le mal de ses actes.'] },

    { type: 'section', title: 'La portée de la conscience' },
    { type: 'definition', term: 'Descartes : le cogito', text: 'Dans le Discours de la méthode (1637), Descartes doute de tout ce qui peut l’être. Il découvre une vérité qui résiste au doute : « Je pense, donc je suis ». La conscience est la première certitude ; l’homme est d’abord une chose qui pense.' },
    { type: 'list', items: ['La conscience fait la dignité de l’homme : selon Pascal, l’homme n’est qu’un « roseau pensant », mais il sait qu’il meurt, ce que l’univers ignore.', 'Elle fonde la responsabilité : on n’est jugé coupable que de ce que l’on a fait en connaissance de cause.', 'Elle permet la liberté : se connaître, c’est pouvoir se maîtriser.'] },

    { type: 'section', title: 'Les limites de la conscience : l’inconscient' },
    { type: 'definition', term: 'Inconscient psychique', text: 'Pour Sigmund Freud, fondateur de la psychanalyse, une partie de notre vie psychique échappe à la conscience : des désirs refoulés, souvent liés à l’enfance, continuent d’agir sur nous sans que nous le sachions.' },
    { type: 'list', items: ['Le ça : réservoir des pulsions, qui cherche le plaisir.', 'Le surmoi : les interdits intériorisés (parents, société).', 'Le moi : il tente de concilier les exigences du ça, du surmoi et de la réalité.'] },
    { type: 'text', text: 'L’inconscient se manifeste par les rêves, les lapsus, les actes manqués et certains symptômes névrotiques. D’où la célèbre formule de Freud : le moi « n’est pas maître dans sa propre maison ».' },

    { type: 'section', title: 'Débat : apports et critiques de la psychanalyse' },
    { type: 'list', items: ['Apports : elle explique des comportements que la raison consciente ne comprend pas, et propose une thérapie par la parole.', 'Critique d’Alain : l’inconscient risque d’être un « autre moi » commode, une excuse pour fuir sa responsabilité.', 'Critique de Sartre : ce que l’on attribue à l’inconscient relève souvent de la « mauvaise foi », une manière de se mentir pour ne pas assumer sa liberté.', 'Critique épistémologique (Karl Popper) : une théorie qui peut tout expliquer et qu’aucune expérience ne peut réfuter n’est pas scientifique.'] },
    {
      type: 'example', title: 'Un sujet type', statement: 'Sujet : « L’hypothèse de l’inconscient supprime-t-elle la responsabilité ? » Propose un plan.',
      steps: ['I. Oui en apparence : si des forces inconscientes me déterminent, je ne suis pas l’auteur de tous mes actes (Freud).', 'II. Mais l’inconscient peut devenir une excuse : je reste responsable de ce que je fais de moi (Alain, Sartre).', 'III. Connaître son inconscient, par l’analyse ou la réflexion, accroît en réalité la maîtrise de soi : la psychanalyse vise à rendre le sujet plus libre.'],
      result: 'La problématique oppose déterminisme psychique et liberté ; la troisième partie dépasse l’opposition.',
    },

    {
      type: 'summary', items: [
        'Conscience psychologique, réfléchie, morale.',
        'Descartes : « Je pense, donc je suis » ; la conscience fonde dignité, responsabilité, liberté.',
        'Freud : inconscient, refoulement ; ça, moi, surmoi ; rêves, lapsus, actes manqués.',
        'Critiques : Alain, Sartre (mauvaise foi), Popper (non réfutabilité).',
      ],
    },
  ],
};

import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhiloPolitiqueLiberte: Lesson = {
  id: 'philo-politique-liberte',
  subjectId: 'philosophie',
  chapterId: 'politique',
  notionIds: ['etat', 'liberte'],
  chapter: 'Politique et liberté',
  notion: 'État, droit, justice, pouvoir, origine et légitimité de l’État, liberté individuelle, déterminisme',
  title: 'Politique et liberté',
  minutes: 50,
  review: 'pending',
  objectives: [
    'définir l’État, le droit, la justice et le pouvoir',
    'présenter les théories du contrat social',
    'distinguer pouvoir légitime et simple force',
    'discuter le rapport entre liberté individuelle, loi et déterminisme',
  ],
  blocks: [
    { type: 'section', title: 'Notions de base' },
    { type: 'list', items: ['État : organisation politique d’une société sur un territoire, disposant d’un pouvoir souverain et d’institutions. Pour Max Weber, il revendique le monopole de la violence physique légitime.', 'Droit : ensemble des règles qui organisent la vie en société, assorties de sanctions. On distingue le droit positif (les lois en vigueur) et le droit naturel (les droits que tout homme possède du seul fait d’être homme).', 'Justice : à la fois une institution (les tribunaux) et un idéal (donner à chacun ce qui lui est dû, garantir l’égalité devant la loi).', 'Pouvoir : capacité d’imposer sa volonté ; il est légitime quand il est reconnu comme juste par ceux qui y obéissent.'] },

    { type: 'section', title: 'Pourquoi l’État ? Le contrat social' },
    { type: 'list', items: ['Hobbes, Léviathan (1651) : à l’état de nature, chacun craint pour sa vie ; c’est la guerre de tous contre tous (« l’homme est un loup pour l’homme »). Les hommes confient tout leur pouvoir à un souverain absolu en échange de la sécurité.', 'Locke : l’État doit protéger les droits naturels (vie, liberté, propriété). S’il les viole, le peuple peut lui résister.', 'Rousseau, Du contrat social (1762) : chacun s’unit à tous et n’obéit qu’à la volonté générale, c’est-à-dire à la loi qu’il s’est lui-même donnée comme citoyen.'] },
    { type: 'property', kind: 'propriete', title: 'Limiter le pouvoir', text: 'Pour Montesquieu (De l’esprit des lois, 1748), il faut que « le pouvoir arrête le pouvoir » : la séparation des pouvoirs législatif, exécutif et judiciaire protège les citoyens contre l’abus de pouvoir. C’est un fondement de l’État de droit.' },
    { type: 'note', kind: 'remarque', text: 'À l’opposé, Marx voit dans l’État un instrument de domination d’une classe sur une autre, et les anarchistes refusent toute autorité imposée.' },

    { type: 'section', title: 'La liberté' },
    { type: 'list', items: ['Liberté au sens courant : faire ce que l’on veut, sans contrainte. Mais celui qui suit tous ses désirs en est-il vraiment maître ?', 'Libre arbitre : pouvoir de choisir entre plusieurs possibles. Pour Sartre, l’homme est « condamné à être libre » : il est toujours responsable de ce qu’il fait de lui.', 'Déterminisme : pour Spinoza, les hommes se croient libres parce qu’ils sont conscients de leurs désirs mais ignorent les causes qui les déterminent. La vraie liberté consiste à comprendre ces causes.', 'Liberté politique : selon Rousseau, « l’obéissance à la loi qu’on s’est prescrite est liberté ».'] },
    {
      type: 'example', title: 'Un sujet type', statement: 'Sujet : « L’État est-il l’ennemi de la liberté ? » Propose un plan.',
      steps: ['I. L’État contraint : lois, impôts, police ; il peut devenir oppressif (critiques de Marx et des anarchistes).', 'II. Mais sans État, la liberté de chacun est menacée par la force des autres (Hobbes) ; la loi protège le faible.', 'III. Un État de droit, fondé sur la volonté générale (Rousseau) et limité par la séparation des pouvoirs (Montesquieu), est la condition de la liberté politique.'],
      result: 'La réponse dépend de la nature de l’État : il menace la liberté s’il est arbitraire, il la garantit s’il est un État de droit.',
    },

    {
      type: 'summary', items: [
        'État (Weber : monopole de la violence légitime), droit positif et droit naturel, justice, pouvoir légitime.',
        'Contrat social : Hobbes (sécurité), Locke (droits naturels), Rousseau (volonté générale).',
        'Montesquieu : séparation des pouvoirs, base de l’État de droit.',
        'Liberté : libre arbitre (Sartre), déterminisme (Spinoza), liberté politique (Rousseau).',
      ],
    },
  ],
};

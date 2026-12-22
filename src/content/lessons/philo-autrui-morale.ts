import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhiloAutruiMorale: Lesson = {
  id: 'philo-autrui-morale',
  subjectId: 'philosophie',
  chapterId: 'liberte',
  notionIds: ['autrui', 'morale'],
  chapter: 'Autrui et morale',
  notion: 'Autrui, reconnaissance, conflit et respect ; doctrines morales de l’intérêt, du sentiment et du devoir',
  title: 'Autrui et morale',
  minutes: 45,
  review: 'pending',
  objectives: [
    'définir autrui et expliquer le rôle d’autrui dans la conscience de soi',
    'présenter les rapports à autrui : conflit, reconnaissance, respect',
    'distinguer les morales de l’intérêt, du sentiment et du devoir',
    'mobiliser ces doctrines pour discuter un problème éthique',
  ],
  blocks: [
    { type: 'section', title: 'Qui est autrui ?' },
    { type: 'definition', term: 'Autrui', text: 'L’autre homme, à la fois semblable à moi (un sujet conscient, libre) et différent de moi (je n’ai pas accès à sa conscience de l’intérieur).' },
    { type: 'list', items: ['Hegel : la conscience de soi n’existe qu’en étant reconnue par une autre conscience. Dans la dialectique du maître et de l’esclave, chacun lutte d’abord pour être reconnu.', 'Sartre : le regard d’autrui me révèle à moi-même (la honte naît sous ce regard) mais peut aussi me figer : « L’enfer, c’est les autres » (Huis clos), quand on ne vit que par le jugement des autres.', 'Levinas : le visage d’autrui, dans sa fragilité, m’oblige et m’interdit la violence.'] },
    { type: 'note', kind: 'remarque', text: 'L’Ubuntu africain va dans le même sens : je deviens pleinement humain par mes relations avec les autres.' },

    { type: 'section', title: 'La morale de l’intérêt' },
    { type: 'text', text: 'Pour Épicure, le bonheur est l’absence de troubles du corps et de l’âme, obtenue par une recherche raisonnée des plaisirs. L’utilitarisme de Jeremy Bentham et de John Stuart Mill juge une action bonne si elle produit le plus grand bonheur pour le plus grand nombre.' },
    { type: 'note', kind: 'attention', text: 'Limite : au nom de l’intérêt général, on pourrait sacrifier un innocent. L’intérêt ne suffit pas à fonder le respect de chaque personne.' },

    { type: 'section', title: 'La morale du sentiment' },
    { type: 'text', text: 'Pour Rousseau, la conscience morale est un sentiment naturel et inné qui nous fait aimer le bien et ressentir de la pitié devant la souffrance d’autrui. Dans l’Émile, il en fait un « instinct divin ». Pour Hume, ce sont aussi les sentiments, comme la sympathie, qui fondent nos jugements moraux.' },
    { type: 'note', kind: 'attention', text: 'Limite : les sentiments varient selon les personnes et les situations ; ils ne donnent pas toujours une règle claire et universelle.' },

    { type: 'section', title: 'La morale du devoir' },
    { type: 'property', kind: 'loi', title: 'Kant : l’impératif catégorique', text: 'Une action n’a de valeur morale que si elle est faite par devoir, par respect de la loi morale que la raison se donne, et non par intérêt ou inclination. La loi morale s’exprime ainsi : « Agis uniquement d’après la maxime grâce à laquelle tu peux vouloir en même temps qu’elle devienne une loi universelle. » Et encore : traite toujours l’humanité, en toi et en autrui, comme une fin et jamais simplement comme un moyen.' },
    { type: 'note', kind: 'attention', text: 'Limite : une morale du devoir pur peut sembler rigide, par exemple quand Kant refuse le mensonge même pour sauver un innocent.' },
    {
      type: 'example', title: 'Appliquer les trois doctrines', statement: 'Un élève trouve un téléphone dans la cour et le rend à son propriétaire. Comment chaque morale juge-t-elle son geste ?',
      steps: ['Intérêt : le geste est bon s’il produit plus de bonheur (le propriétaire est soulagé, la confiance règne dans l’école).', 'Sentiment : il est bon s’il vient de la sympathie pour celui qui a perdu son bien.', 'Devoir (Kant) : il n’a une valeur morale que s’il est accompli parce que c’est un devoir, et non pour une récompense.'],
      result: 'Le même acte reçoit trois justifications différentes : la question est de savoir ce qui fonde vraiment la valeur morale.',
    },

    {
      type: 'summary', items: [
        'Autrui : semblable et différent ; la conscience de soi passe par sa reconnaissance (Hegel).',
        'Regard d’autrui (Sartre) ; visage d’autrui (Levinas) ; Ubuntu.',
        'Intérêt : Épicure, utilitarisme (Bentham, Mill) ; sentiment : Rousseau, Hume ; devoir : Kant.',
        'Impératif catégorique : agir selon une maxime universalisable, respecter la personne comme fin.',
      ],
    },
  ],
};

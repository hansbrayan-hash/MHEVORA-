import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhiloMethodologie: Lesson = {
  id: 'philo-methodologie',
  subjectId: 'philosophie',
  chapterId: 'methodologie',
  notionIds: ['dissertation', 'commentaire'],
  chapter: 'Méthodologie de la dissertation et de l’étude de texte',
  notion: 'Analyse du sujet, problématique, plan dialectique, introduction, développement, conclusion, citations ; étude de texte',
  title: 'Méthodologie : dissertation et étude de texte',
  minutes: 50,
  review: 'pending',
  objectives: [
    'analyser un sujet et définir ses termes',
    'formuler une problématique',
    'construire un plan dialectique',
    'rédiger une introduction et une conclusion',
    'mener une étude de texte : thème, thèse, problème, argumentation, intérêt',
  ],
  blocks: [
    { type: 'section', title: 'Analyser le sujet' },
    { type: 'method', title: 'Au brouillon', steps: ['Lire le sujet plusieurs fois et souligner les mots importants.', 'Définir chaque terme, en cherchant plusieurs sens possibles.', 'Repérer la forme de la question (« peut-on », « faut-il », « est-ce que ») et ce qu’elle présuppose.', 'Chercher la tension : deux réponses qui semblent toutes deux défendables.'] },
    { type: 'definition', term: 'Problématique', text: 'Formulation du problème posé par le sujet, sous forme d’une ou de quelques questions qui montrent pourquoi la réponse n’est pas évidente. Elle guide tout le devoir.' },
    {
      type: 'example', title: 'De la question au problème', statement: 'Sujet : « Peut-on être libre sans obéir aux lois ? » Formule une problématique.',
      steps: ['Être libre, au sens courant : faire ce que l’on veut, sans contrainte. Obéir aux lois : se soumettre à des règles imposées par la société.', 'Tension : les lois semblent limiter la liberté, mais sans lois le plus fort impose sa volonté aux autres.', 'Le problème porte donc sur le rapport entre liberté et contrainte.'],
      result: 'Problématique : la loi est-elle un obstacle à la liberté, ou bien la condition qui la rend possible ?',
    },

    { type: 'section', title: 'Construire le plan' },
    { type: 'list', items: ['Thèse : on défend une première réponse au problème, avec des arguments et des exemples.', 'Antithèse : on montre les limites de cette réponse et on défend la position opposée.', 'Synthèse ou dépassement : on propose une réponse plus juste, qui tient compte des deux premières parties sans les juxtaposer.'] },
    { type: 'note', kind: 'astuce', text: 'Chaque partie contient deux ou trois arguments. Un argument = une idée + une explication + un exemple ou une référence d’auteur expliquée. Des transitions relient les parties.' },
    { type: 'note', kind: 'attention', text: 'Une citation n’est pas une preuve : il faut l’expliquer et montrer en quoi elle sert ton raisonnement. Mieux vaut une citation exacte bien exploitée que trois citations approximatives.' },

    { type: 'section', title: 'Introduction et conclusion' },
    { type: 'method', title: 'Introduction (un paragraphe)', steps: ['Amener le sujet : partir d’un constat, d’un exemple ou d’une opinion courante.', 'Poser le sujet : citer le sujet exactement.', 'Formuler la problématique.', 'Annoncer le plan, brièvement, sans donner les conclusions.'] },
    { type: 'method', title: 'Conclusion (un paragraphe)', steps: ['Faire le bilan du parcours.', 'Répondre clairement à la question posée.', 'Ouvrir éventuellement sur une question voisine.'] },

    { type: 'section', title: 'L’étude de texte' },
    {
      type: 'method', title: 'Lire un texte philosophique', steps: [
        'Thème : de quoi parle le texte ?',
        'Thèse : que soutient l’auteur à propos de ce thème ? Formule-la en une phrase.',
        'Problème : à quelle question le texte répond-il ?',
        'Structure : découpe le texte en mouvements et dégage l’idée de chacun.',
        'Explication : analyse les concepts, les exemples et les liens logiques.',
        'Intérêt philosophique : discute la thèse, avec ses apports et ses limites, puis donne ton point de vue argumenté.',
      ],
    },
    { type: 'note', kind: 'remarque', text: 'Expliquer un texte, ce n’est ni le résumer ni le paraphraser : c’est montrer comment l’auteur construit sa pensée et pourquoi elle est discutable.' },

    {
      type: 'summary', items: [
        'Définir les termes et trouver la tension du sujet.',
        'Problématique : la question qui montre que la réponse n’est pas évidente.',
        'Plan dialectique : thèse, antithèse, synthèse ; arguments expliqués et illustrés.',
        'Introduction : amener, poser, problématiser, annoncer ; conclusion : bilan, réponse, ouverture.',
        'Étude de texte : thème, thèse, problème, structure, explication, intérêt.',
      ],
    },
  ],
};

import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhiloAfricaine: Lesson = {
  id: 'philo-africaine',
  subjectId: 'philosophie',
  chapterId: 'philosophie-africaine',
  notionIds: ['philo-africaine'],
  chapter: 'Philosophie africaine',
  notion: 'Évolution historique, débat sur l’existence d’une philosophie africaine, grands courants, vivre-ensemble et gouvernance',
  title: 'La philosophie africaine',
  minutes: 45,
  review: 'pending',
  objectives: [
    'retracer les grandes étapes du débat sur la philosophie africaine',
    'distinguer l’ethnophilosophie et sa critique',
    'présenter les principaux courants et quelques auteurs',
    'mobiliser la pensée africaine pour réfléchir au vivre-ensemble et à la gouvernance',
  ],
  blocks: [
    { type: 'section', title: 'Une question de départ' },
    { type: 'text', text: 'Existe-t-il une philosophie africaine ? Longtemps, une partie de la pensée européenne a refusé aux peuples africains la capacité de penser rationnellement. La philosophie africaine du XXᵉ siècle s’est construite en réponse à ce préjugé, puis en débattant de ce que doit être la philosophie en Afrique.' },

    { type: 'section', title: 'L’ethnophilosophie' },
    { type: 'definition', term: 'Ethnophilosophie', text: 'Courant qui cherche la philosophie d’un peuple dans ses traditions collectives : langues, mythes, proverbes, rites. Le missionnaire belge Placide Tempels, dans La Philosophie bantoue (1945), décrit une pensée centrée sur la « force vitale ». Le Rwandais Alexis Kagame étudie la philosophie contenue dans la langue kinyarwanda.' },
    { type: 'note', kind: 'remarque', text: 'Mérite reconnu : affirmer que les Africains ont une pensée cohérente. Limite : cette pensée est présentée comme collective, anonyme et figée.' },

    { type: 'section', title: 'La critique de l’ethnophilosophie' },
    { type: 'list', items: ['Paulin Hountondji (Bénin), Sur la « philosophie africaine » (1976) : l’ethnophilosophie confond vision du monde et philosophie. La philosophie est un discours critique, écrit, signé par des individus et ouvert au débat.', 'Marcien Towa (Cameroun), Essai sur la problématique philosophique dans l’Afrique actuelle (1971) : il faut une philosophie critique de la tradition elle-même, capable de s’approprier le « secret » de la puissance de l’Europe, c’est-à-dire la science et la pensée rationnelle.', 'Fabien Eboussi Boulaga (Cameroun), La Crise du Muntu (1977) : analyse de la condition de l’Africain dominé et appel à une pensée de la libération.'] },

    { type: 'section', title: 'Les grands courants' },
    { type: 'text', text: 'Le philosophe kényan Henry Odera Oruka a proposé de distinguer plusieurs courants :' },
    { type: 'list', items: ['l’ethnophilosophie ;', 'la sagesse philosophique (sage philosophy) : la pensée de sages individuels, interrogés sur leurs idées personnelles ;', 'la philosophie nationaliste-idéologique : la pensée politique des pères des indépendances (le consciencisme de Kwame Nkrumah, l’ujamaa de Julius Nyerere) ;', 'la philosophie professionnelle : celle des philosophes de formation universitaire.'] },
    { type: 'note', kind: 'astuce', text: 'Ebénézer Njoh-Mouelle (Cameroun), dans De la médiocrité à l’excellence (1970), appelle l’Africain à refuser la médiocrité et à se développer par l’effort et la créativité : un auteur utile pour les sujets sur le développement.' },

    { type: 'section', title: 'Vivre-ensemble et gouvernance' },
    { type: 'list', items: ['L’Ubuntu, idée d’Afrique australe souvent résumée par « je suis parce que nous sommes » : l’humanité de chacun se réalise dans la relation aux autres.', 'La palabre : délibération collective où chacun peut parler, pour rechercher le consensus et réconcilier plutôt que punir.', 'Ces ressources nourrissent la réflexion sur la démocratie, la paix sociale et la gestion des conflits dans les sociétés africaines contemporaines.'] },
    {
      type: 'example', title: 'Exploiter le cours dans une dissertation', statement: 'Sujet : « L’Afrique a-t-elle besoin de la philosophie pour se développer ? » Quels auteurs de ce chapitre peux-tu mobiliser ?',
      steps: ['Pour une philosophie critique, moteur du développement : Towa (s’approprier la pensée rationnelle) et Njoh-Mouelle (sortir de la médiocrité).', 'Pour nuancer : Hountondji rappelle que la philosophie ne produit pas seule le développement ; il faut aussi la science et des institutions.', 'Pour ouvrir : l’Ubuntu et la palabre montrent que les traditions offrent des ressources pour le vivre-ensemble.'],
      result: 'Le cours fournit des arguments et des références précises pour construire chaque partie.',
    },

    {
      type: 'summary', items: [
        'Débat né en réaction aux préjugés niant la pensée africaine.',
        'Ethnophilosophie : Tempels, Kagame ; pensée collective tirée des traditions.',
        'Critique : Hountondji, Towa, Eboussi Boulaga ; la philosophie est critique, individuelle, écrite.',
        'Courants selon Odera Oruka : ethnophilosophie, sagesse philosophique, idéologie nationaliste, philosophie professionnelle.',
        'Ubuntu et palabre : ressources pour le vivre-ensemble et la gouvernance.',
      ],
    },
  ],
};

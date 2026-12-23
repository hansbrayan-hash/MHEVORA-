import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Cinématique et lois de Newton, sous-chapitre « Référentiels ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'expérience du passager assis dans un bus (immobile ou en mouvement selon l'observateur).
 */

export const SEANCE_PHYSIQUE_NEWTON_REFERENTIELS: Seance = {
  id: 'seance-physique-newton-referentiels',
  titre: 'Choisir un référentiel',
  subjectId: 'physique',
  objectif: 'Comprendre qu’un mouvement dépend du référentiel, choisir le référentiel adapté (terrestre, géocentrique, héliocentrique) et savoir ce qu’est un référentiel galiléen.',
  objectifs: [
    'Savoir qu’un mouvement se décrit toujours par rapport à un référentiel.',
    'Savoir que la trajectoire dépend du référentiel.',
    'Choisir entre référentiel terrestre, géocentrique et héliocentrique.',
    'Savoir ce qu’est un référentiel galiléen.',
  ],
  chapterId: 'newton',
  notions: ['referentiels'],
  competencyId: 'physique.newton.pfd',
  sousChapitre: 'physique/newton/referentiels',
  review: 'pending',
  variantes: {
    'q-relatif': ['v-relatif'],
    'q-trajectoire': ['v-trajectoire'],
    'q-choisir': ['v-choisir'],
    'q-galileen': ['v-galileen'],
  },
  limite: 'La séance travaille le choix et le sens des référentiels ; les calculs de mouvement viennent avec les lois de Newton.',

  deroule: [
    { kind: 'explication', id: 'e-relatif' },
    { kind: 'question', id: 'q-relatif' },
    { kind: 'question', id: 'q-trajectoire' },
    { kind: 'explication', id: 'e-trois' },
    { kind: 'question', id: 'q-choisir' },
    { kind: 'question', id: 'q-galileen' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-relatif',
      titre: 'Immobile… par rapport à quoi ?',
      approches: [
        {
          titre: 'L’exemple du bus',
          texte: 'Tu es assis dans un bus qui roule. Pour ton voisin de siège, tu ne bouges pas. Pour une personne sur le trottoir, tu avances à 50 km/h. Qui a raison ? Les deux.\n\nUn mouvement se décrit toujours PAR RAPPORT à un objet de référence. Cet objet, avec une horloge pour mesurer le temps, s’appelle un référentiel.\n\nDire « il bouge » sans préciser le référentiel n’a pas de sens.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Avant de décrire un mouvement, on dit d’abord : « par rapport à quoi ? ».\n\nMême la trajectoire change : un point de la roue d’un vélo fait un cercle pour le cycliste, mais une courbe en arches pour un passant.',
        },
      ],
      exemple: { enonce: 'Un passager marche vers l’avant dans un train qui roule. Est-il en mouvement ?', etapes: ['Par rapport au train : oui, il avance lentement (il marche).', 'Par rapport au quai : oui, très vite (le train plus sa marche).', 'La réponse dépend du référentiel choisi.'] },
    },
    {
      id: 'e-trois',
      titre: 'Trois référentiels à connaître',
      approches: [
        {
          titre: 'Selon ce qu’on étudie',
          texte: 'Tu as vu qu’il faut choisir un référentiel. En Terminale, on en utilise trois :\n• terrestre : le sol, le laboratoire. Pour une bille qui roule, une voiture, une chute.\n• géocentrique : le centre de la Terre et trois étoiles lointaines. Pour la Lune et les satellites.\n• héliocentrique : le centre du Soleil et trois étoiles lointaines. Pour les planètes.\n\nUn référentiel est galiléen si le principe d’inertie y est vrai. Le référentiel terrestre l’est presque, pour des expériences courtes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On prend comme référence ce qui est « au centre » du mouvement : le sol pour les objets du quotidien, la Terre pour ce qui tourne autour d’elle, le Soleil pour ce qui tourne autour de lui.',
        },
      ],
      exemple: { enonce: 'Quel référentiel pour étudier la Terre qui tourne autour du Soleil ?', etapes: ['La Terre tourne autour du Soleil.', 'On prend le Soleil comme référence : référentiel héliocentrique.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le réflexe',
          texte: 'Toujours préciser le référentiel avant de décrire un mouvement : immobilité, vitesse et trajectoire en dépendent.\n\nTerrestre (objets du quotidien), géocentrique (satellites, Lune), héliocentrique (planètes).\n\nLes lois de Newton s’appliquent dans un référentiel galiléen.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Demande-toi : autour de quoi tourne l’objet ? C’est souvent la bonne référence.',
        },
      ],
      exemple: { enonce: 'Un satellite GPS.', etapes: ['Il tourne autour de la Terre.', 'Référentiel géocentrique.'] },
    },
    {
      id: 'x-absolu',
      titre: 'Le mouvement n’est pas absolu',
      approches: [
        {
          titre: 'Deux observateurs, deux réponses justes',
          texte: 'Un passager assis dans un train est immobile par rapport au train, et en mouvement par rapport au quai. Les deux sont vrais en même temps : le mouvement dépend toujours du référentiel.',
        },
        {
          titre: 'Repère',
          texte: 'Remplace « il bouge » par « il bouge par rapport à… ». Sans référentiel, la phrase est incomplète.',
        },
      ],
      exemple: { enonce: 'Le conducteur d’une voiture.', etapes: ['Immobile par rapport à son siège.', 'En mouvement par rapport à la route.'] },
    },
    {
      id: 'x-satellite',
      titre: 'Les satellites : référentiel géocentrique',
      approches: [
        {
          titre: 'Pourquoi pas le sol ?',
          texte: 'Le sol tourne avec la Terre (un tour par jour). Pour un satellite qui fait le tour de la Terre, on prend le centre de la Terre et des étoiles lointaines, qui ne tournent pas avec elle : c’est le référentiel géocentrique.',
        },
        {
          titre: 'Repère',
          texte: 'Tourne autour de la Terre → géocentrique. Tourne autour du Soleil → héliocentrique.',
        },
      ],
      exemple: { enonce: 'La Lune.', etapes: ['Elle tourne autour de la Terre.', 'Référentiel géocentrique.'] },
    },
  ],

  hypotheses: [
    { id: 'absolu', erreurId: 'physique.newton.mouvement-absolu', libelle: 'tu considères peut-être le mouvement comme absolu, sans préciser par rapport à quoi', sondes: ['s-absolu'], explication: 'x-absolu', transferts: ['t-relatif'] },
    { id: 'satellite-terrestre', erreurId: 'physique.newton.satellite-referentiel-terrestre', libelle: 'tu as peut-être choisi le référentiel terrestre pour un objet qui tourne autour de la Terre', sondes: ['s-satellite'], explication: 'x-satellite', transferts: ['t-choisir'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-relatif',
      accompagnement: { nouveauxCas: ['v-trajectoire', 'v-relatif'] },
      enonce: 'Une passagère est assise dans un train qui roule. Laquelle de ces phrases est juste ?',
      format: { kind: 'choix', choix: ['Elle est immobile par rapport au train et en mouvement par rapport au quai', 'Elle est immobile, tout simplement', 'Elle est en mouvement, tout simplement', 'Elle est immobile par rapport au quai'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mouvement-relatif', contexte: 'train' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['absolu'] }, { si: { choix: 2 }, hypotheses: ['absolu'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '« Immobile » tout court ne veut rien dire : immobile par rapport à quoi ? Pour le quai, elle avance avec le train.' },
        { si: { choix: 2 }, texte: 'Pour son voisin dans le train, elle ne bouge pas. Il faut préciser le référentiel.' },
        { si: { choix: 3 }, texte: 'Le train roule : par rapport au quai, elle avance avec lui.' },
      ],
      retourJuste: 'Oui : le mouvement dépend du référentiel.',
      retourFaux: 'Par rapport au train, elle est immobile ; par rapport au quai, elle avance. Le mouvement se décrit toujours par rapport à un référentiel.',
    },
    {
      id: 'q-trajectoire',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-trajectoire'] },
      enonce: 'Un point de la valve d’une roue de vélo : le cycliste voit un cercle, un passant voit une courbe en arches. Que peut-on conclure ?',
      format: { kind: 'choix', choix: ['La trajectoire dépend du référentiel', 'Le cycliste se trompe', 'Le passant se trompe', 'La roue est déformée'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'trajectoire-relative', contexte: 'velo' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Pour le cycliste, la valve tourne autour du moyeu : c’est bien un cercle dans son référentiel.' },
        { si: { choix: 2 }, texte: 'Pour le passant, la roue tourne ET avance : la valve trace des arches. C’est juste aussi.' },
        { si: { choix: 3 }, texte: 'La roue est ronde ; ce qui change, c’est l’observateur.' },
      ],
      retourJuste: 'Oui : chacun a raison dans son référentiel.',
      retourFaux: 'Les deux ont raison : la trajectoire dépend du référentiel.',
    },
    {
      id: 'q-choisir',
      accompagnement: { nouveauxCas: ['v-galileen', 'v-choisir'] },
      enonce: 'Range chaque étude dans le référentiel adapté.',
      format: {
        kind: 'classement',
        elements: ['Une bille qui roule sur une table', 'Un satellite autour de la Terre', 'Mars autour du Soleil', 'Une voiture qui freine'],
        categories: [{ id: 'terrestre', label: 'Terrestre' }, { id: 'geo', label: 'Géocentrique' }, { id: 'helio', label: 'Héliocentrique' }],
        attendu: ['terrestre', 'geo', 'helio', 'terrestre'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-referentiel', contexte: 'quatre-cas' } },
      diagnostics: [{ si: { element: 1, categorie: 'terrestre' }, hypotheses: ['satellite-terrestre'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'terrestre' }, texte: 'Le sol tourne avec la Terre. Pour un satellite qui tourne autour d’elle, on prend le centre de la Terre : géocentrique.' },
        { si: { element: 2, categorie: 'geo' }, texte: 'Mars tourne autour du Soleil, pas de la Terre : héliocentrique.' },
        { si: { element: 0, categorie: 'geo' }, texte: 'Une bille sur une table : le laboratoire suffit, référentiel terrestre.' },
      ],
      retourJuste: 'Oui : sol pour le quotidien, Terre pour les satellites, Soleil pour les planètes.',
      retourFaux: 'Bille et voiture : terrestre. Satellite : géocentrique. Mars : héliocentrique.',
    },
    {
      id: 'q-galileen',
      accompagnement: { raisonnement: 'r-galileen', guidage: ['g-inertie'], nouveauxCas: ['v-relatif', 'v-galileen'] },
      enonce: 'Qu’est-ce qu’un référentiel galiléen ?',
      format: { kind: 'choix', choix: ['Un référentiel où un objet sans force (ou à forces compensées) reste immobile ou va tout droit à vitesse constante', 'Un référentiel lié au Soleil', 'Un référentiel où rien ne bouge', 'Un référentiel lié à l’objet étudié'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-galileen', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’héliocentrique est galiléen, mais il n’est pas le seul : le géocentrique et, presque, le terrestre le sont aussi.' },
        { si: { choix: 2 }, texte: 'Dans un référentiel galiléen, des objets peuvent bouger ; ce qui compte, c’est que le principe d’inertie y soit vrai.' },
        { si: { choix: 3 }, texte: 'Lié à l’objet, l’objet serait toujours immobile : on ne pourrait pas étudier son mouvement.' },
      ],
      retourJuste: 'Oui : c’est un référentiel où le principe d’inertie est vérifié.',
      retourFaux: 'Galiléen : le principe d’inertie y est vrai (sans force, repos ou mouvement rectiligne uniforme).',
    },

    // ─── Variantes ───
    {
      id: 'v-relatif',
      accompagnement: { nouveauxCas: ['v-trajectoire', 't-relatif'] },
      enonce: 'Deux voitures roulent côte à côte sur l’autoroute, à la même vitesse. Pour le conducteur de l’une, l’autre voiture est :',
      format: { kind: 'choix', choix: ['immobile', 'à 130 km/h', 'à 260 km/h', 'en train de reculer'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mouvement-relatif', contexte: 'autoroute' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['absolu'] }],
      retourJuste: 'Oui : dans le référentiel de sa voiture, l’autre ne bouge pas.',
      retourFaux: 'Même vitesse, côte à côte : dans le référentiel d’une voiture, l’autre est immobile.',
    },
    {
      id: 'v-trajectoire',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-galileen'] },
      enonce: 'Dans un train qui roule tout droit, un passager lâche une bille. Il la voit tomber verticalement. Une personne sur le quai voit plutôt :',
      format: { kind: 'choix', choix: ['une courbe qui avance avec le train', 'une chute verticale aussi', 'la bille immobile', 'la bille qui part vers l’arrière du train'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'trajectoire-relative', contexte: 'train-bille' } },
      retourJuste: 'Oui : pour le quai, la bille tombe ET avance avec le train.',
      retourFaux: 'Pour le quai, la bille a aussi la vitesse du train : elle décrit une courbe vers l’avant.',
    },
    {
      id: 'v-choisir',
      accompagnement: { nouveauxCas: ['v-galileen', 't-choisir'] },
      enonce: 'Range chaque étude dans le référentiel adapté.',
      format: {
        kind: 'classement',
        elements: ['La Lune autour de la Terre', 'Un ballon lancé dans la cour', 'Jupiter autour du Soleil'],
        categories: [{ id: 'terrestre', label: 'Terrestre' }, { id: 'geo', label: 'Géocentrique' }, { id: 'helio', label: 'Héliocentrique' }],
        attendu: ['geo', 'terrestre', 'helio'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-referentiel', contexte: 'trois-cas' } },
      diagnostics: [{ si: { element: 0, categorie: 'terrestre' }, hypotheses: ['satellite-terrestre'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Lune : géocentrique. Ballon : terrestre. Jupiter : héliocentrique.',
    },
    {
      id: 'v-galileen',
      accompagnement: { nouveauxCas: ['v-relatif', 'v-choisir'] },
      enonce: 'Pour une expérience de quelques secondes au laboratoire, peut-on considérer le référentiel terrestre comme galiléen ?',
      format: { kind: 'choix', choix: ['Oui, avec une très bonne approximation', 'Non, jamais', 'Seulement la nuit', 'Seulement au pôle Nord'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-galileen', contexte: 'laboratoire' } },
      retourJuste: 'Oui : la rotation de la Terre est trop lente pour se faire sentir en quelques secondes.',
      retourFaux: 'Pour une expérience courte, la rotation de la Terre est négligeable : le référentiel terrestre est considéré comme galiléen.',
    },

    // ─── Transferts ───
    {
      id: 't-relatif',
      enonce: 'Sur un tapis roulant d’aéroport, une personne reste debout sans marcher. Par rapport au sol de l’aéroport, elle est :',
      format: { kind: 'choix', choix: ['en mouvement', 'immobile', 'en train de reculer', 'on ne peut pas savoir, même en connaissant le tapis'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mouvement-relatif', contexte: 'tapis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['absolu'] }],
      retourJuste: 'Oui : immobile par rapport au tapis, mais en mouvement par rapport au sol.',
      retourFaux: 'Elle est immobile par rapport au tapis, mais le tapis avance : par rapport au sol, elle se déplace.',
    },
    {
      id: 't-choisir',
      enonce: 'On étudie la Station spatiale internationale, qui fait le tour de la Terre en 90 minutes. Quel référentiel choisir ?',
      format: { kind: 'choix', choix: ['Géocentrique', 'Terrestre', 'Héliocentrique', 'Celui de la station'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-referentiel', contexte: 'station' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['satellite-terrestre'] }],
      retourJuste: 'Oui : elle tourne autour de la Terre.',
      retourFaux: 'La station tourne autour de la Terre : référentiel géocentrique.',
    },

    // ─── Sondes ───
    {
      id: 's-absolu',
      enonce: 'Peut-on dire qu’un objet est « immobile » sans préciser par rapport à quoi ?',
      format: { kind: 'choix', choix: ['Non, il faut préciser le référentiel', 'Oui, c’est clair'], bonne: 0 },
      sonde: { hypothese: 'absolu', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : immobile par rapport à quelque chose.',
      retourFaux: 'Il faut toujours dire par rapport à quoi : le mouvement dépend du référentiel.',
    },
    {
      id: 's-satellite',
      enonce: 'Un objet qui tourne autour de la Terre s’étudie dans le référentiel :',
      format: { kind: 'choix', choix: ['géocentrique', 'terrestre'], bonne: 0 },
      sonde: { hypothese: 'satellite-terrestre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Géocentrique : centre de la Terre et étoiles lointaines.',
    },

    // ─── Appui ───
    {
      id: 'r-galileen',
      appui: 'raisonnement',
      enonce: 'Le mot « galiléen » est lié au principe d’inertie. Que dit ce principe ?',
      format: { kind: 'choix', choix: ['Sans force (ou forces compensées), un objet reste immobile ou va tout droit à vitesse constante', 'Sans force, un objet s’arrête', 'Une force est nécessaire pour avancer', 'Tout objet finit par tomber'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un objet s’arrête à cause des frottements, qui sont une force. Sans aucune force, il continue.' },
        { si: { choix: 2 }, texte: 'Un palet sur une glace parfaite glisse sans qu’on le pousse : pas besoin de force pour continuer.' },
        { si: { choix: 3 }, texte: 'Il tombe à cause du poids, qui est une force.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est utile : un référentiel galiléen est justement un référentiel où ce principe est vrai.',
      retourFaux: 'Principe d’inertie : sans force (ou forces compensées), repos ou mouvement rectiligne uniforme.',
    },
    {
      id: 'g-inertie',
      appui: 'guidage',
      enonce: 'Dans un référentiel galiléen, un palet sur une glace parfaitement lisse, lancé à 2 m/s, va :',
      format: { kind: 'choix', choix: ['continuer tout droit à 2 m/s', 's’arrêter peu à peu', 'accélérer', 'tourner en rond'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans frottement, rien ne le freine.' },
        { si: { choix: 2 }, texte: 'Rien ne le pousse : sa vitesse ne peut pas augmenter.' },
        { si: { choix: 3 }, texte: 'Pour tourner, il faudrait une force.' },
      ],
      retourJuste: 'Exact : c’est le principe d’inertie. Un référentiel où il est vrai est galiléen.',
      retourFaux: 'Sans force, il continue tout droit à 2 m/s : c’est le principe d’inertie, vrai dans un référentiel galiléen.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Nucléaire, sous-chapitre « radioprotection ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : les rayonnements α, β, γ et la demi-vie (séances précédentes).
 */

export const SEANCE_PHYSIQUE_NUCLEAIRE_RADIOPROTECTION: Seance = {
  id: 'seance-physique-nucleaire-radioprotection',
  titre: 'La radioprotection',
  subjectId: 'physique',
  objectif: 'Connaître le pouvoir de pénétration des rayonnements α, β, γ, choisir l’écran adapté (papier, aluminium, plomb ou béton) et appliquer les trois règles : distance, durée, écran.',
  objectifs: [
    'Classer α, β, γ selon leur pouvoir de pénétration.',
    'Choisir un écran adapté à chaque rayonnement.',
    'Appliquer les trois règles de radioprotection : distance, durée, écran.',
    'Savoir qu’une source à vie longue reste dangereuse longtemps.',
  ],
  chapterId: 'nucleaire',
  notions: ['energie-liaison'],
  competencyId: 'physique.nucleaire.bilan',
  sousChapitre: 'physique/nucleaire/radioprotection',
  review: 'pending',
  variantes: {
    'q-ecrans': ['v-ecrans'],
    'q-penetration': ['v-penetration'],
    'q-regles': ['v-regles'],
    'q-duree': ['v-duree'],
  },
  limite: 'Les unités de dose (gray, sievert) sont seulement citées ; aucun calcul de dose.',

  deroule: [
    { kind: 'explication', id: 'e-rayonnements' },
    { kind: 'question', id: 'q-penetration' },
    { kind: 'question', id: 'q-ecrans' },
    { kind: 'explication', id: 'e-regles' },
    { kind: 'question', id: 'q-regles' },
    { kind: 'question', id: 'q-duree' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-rayonnements',
      titre: 'Qui traverse quoi ?',
      approches: [
        {
          titre: 'Pouvoir de pénétration',
          texte: 'Tu connais les rayonnements α, β et γ. Ils ne traversent pas la matière de la même façon :\n• α (noyaux d’hélium, lourds et chargés) : arrêtés par une feuille de PAPIER ou quelques cm d’air ; très dangereux s’ils sont inhalés ou avalés ;\n• β (électrons ou positons) : arrêtés par quelques mm d’ALUMINIUM ;\n• γ (photons) : les plus pénétrants ; il faut du PLOMB ou du BÉTON épais pour les atténuer.\n\nCes rayonnements ionisants peuvent abîmer les cellules et l’ADN.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Du moins pénétrant au plus pénétrant : α < β < γ.\nÉcrans : papier (α), aluminium (β), plomb ou béton (γ).',
        },
      ],
      exemple: { enonce: 'Une source émet des γ. Quel écran ?', etapes: ['γ est très pénétrant.', 'Plomb ou béton épais.'] },
    },
    {
      id: 'e-regles',
      titre: 'Les trois règles',
      approches: [
        {
          titre: 'Distance, durée, écran',
          texte: 'Tu sais quel écran arrête quel rayonnement. Pour se protéger d’une source :\n1. DISTANCE : s’éloigner (l’exposition diminue très vite avec la distance) ;\n2. DURÉE : limiter le temps passé près de la source ;\n3. ÉCRAN : interposer un matériau adapté.\n\nLes travailleurs exposés portent un dosimètre. La dose reçue s’exprime en sieverts (Sv).\n\nUne source radioactive de longue demi-vie reste active longtemps : les déchets à vie longue doivent être stockés pendant des siècles.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Loin, peu longtemps, derrière un écran.\n\nUn manipulateur radio sort de la salle (distance + écran) pendant la radiographie.',
        },
      ],
      exemple: { enonce: 'Un technicien doit réparer une machine près d’une source γ.', etapes: ['Travailler vite (durée).', 'Rester le plus loin possible (distance).', 'Se placer derrière du plomb (écran).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Pénétration : α < β < γ.\nÉcrans : papier (α), aluminium (β), plomb ou béton (γ).\nRègles : distance, durée, écran.\nDemi-vie longue → danger durable.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un écran qui arrête γ arrête aussi α et β ; l’inverse est faux.',
        },
      ],
      exemple: { enonce: 'Feuille de papier devant une source β.', etapes: ['Insuffisant : il faut de l’aluminium.'] },
    },
    {
      id: 'x-penetration',
      titre: 'γ est le plus pénétrant',
      approches: [
        {
          titre: 'Pas de charge, pas de masse',
          texte: 'α est lourd et très chargé : il perd vite son énergie et s’arrête dans une feuille de papier. γ est un photon, sans charge ni masse : il interagit peu et traverse beaucoup de matière. Le plus pénétrant est donc γ, le moins pénétrant α.',
        },
        {
          titre: 'Repère',
          texte: 'Ordre alphabétique grec = ordre de pénétration : α, β, γ.',
        },
      ],
      exemple: { enonce: 'Mur de 1 cm d’aluminium.', etapes: ['Arrête α et β.', 'γ passe en grande partie.'] },
    },
    {
      id: 'x-duree',
      titre: 'Une demi-vie longue, un danger long',
      approches: [
        {
          titre: 'L’activité baisse lentement',
          texte: 'L’activité est divisée par 2 à chaque demi-vie. Une source de demi-vie très longue (des milliers d’années) garde une activité presque inchangée à l’échelle d’une vie humaine. Elle ne devient pas inoffensive au bout de quelques jours.',
        },
        {
          titre: 'Contrôle',
          texte: 'Il faut environ 10 demi-vies pour que l’activité soit divisée par 1000.',
        },
      ],
      exemple: { enonce: 'Plutonium 239 : t½ ≈ 24 000 ans.', etapes: ['Danger pendant des centaines de milliers d’années.'] },
    },
  ],

  hypotheses: [
    { id: 'alpha-penetrant', erreurId: 'physique.nucleaire.alpha-plus-penetrant', libelle: 'tu penses peut-être que α est le rayonnement le plus pénétrant', sondes: ['s-penetration'], explication: 'x-penetration', transferts: ['t-ecrans'] },
    { id: 'danger-bref', erreurId: 'physique.nucleaire.source-vie-longue-danger-bref', libelle: 'tu penses peut-être qu’une source radioactive devient vite inoffensive, quelle que soit sa demi-vie', sondes: ['s-duree'], explication: 'x-duree', transferts: ['t-duree'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-penetration',
      accompagnement: { nouveauxCas: ['v-ecrans', 'v-penetration'] },
      enonce: 'Quel rayonnement est le plus pénétrant ?',
      format: { kind: 'choix', choix: ['γ', 'α', 'β', 'Ils se valent'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'penetration', contexte: 'le-plus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alpha-penetrant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'α est lourd et chargé : une feuille de papier suffit à l’arrêter. C’est le MOINS pénétrant.' },
        { si: { choix: 2 }, texte: 'β est arrêté par quelques mm d’aluminium ; γ va bien plus loin.' },
        { si: { choix: 3 }, texte: 'Leurs pouvoirs de pénétration sont très différents : α < β < γ.' },
      ],
      retourJuste: 'Oui : γ, sans charge ni masse.',
      retourFaux: 'Ordre de pénétration : α < β < γ. Le plus pénétrant est γ.',
    },
    {
      id: 'q-ecrans',
      accompagnement: { nouveauxCas: ['v-regles', 'v-ecrans'] },
      enonce: 'Associe à chaque rayonnement l’écran le plus léger qui suffit à l’arrêter (ou à l’atténuer fortement).',
      format: {
        kind: 'classement',
        elements: ['α', 'β', 'γ'],
        categories: [{ id: 'papier', label: 'Feuille de papier' }, { id: 'alu', label: 'Quelques mm d’aluminium' }, { id: 'plomb', label: 'Plomb ou béton épais' }],
        attendu: ['papier', 'alu', 'plomb'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-ecran', contexte: 'trois-ecrans' } },
      diagnostics: [{ si: { element: 0, categorie: 'plomb' }, hypotheses: ['alpha-penetrant'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'plomb' }, texte: 'α est arrêté par une simple feuille de papier ; le plomb serait excessif.' },
        { si: { element: 1, categorie: 'papier' }, texte: 'β traverse le papier ; il faut quelques mm d’aluminium.' },
        { si: { element: 2, categorie: 'alu' }, texte: 'γ traverse l’aluminium ; il faut du plomb ou du béton.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'α : papier ; β : aluminium ; γ : plomb ou béton.',
    },
    {
      id: 'q-regles',
      accompagnement: { raisonnement: 'r-regles', guidage: ['g-distance'], nouveauxCas: ['v-duree', 'v-regles'] },
      enonce: 'Range chaque geste selon la règle de radioprotection qu’il applique.',
      format: {
        kind: 'classement',
        elements: ['Utiliser une longue pince pour saisir la source', 'Travailler le plus vite possible près de la source', 'Placer une plaque de plomb entre soi et la source'],
        categories: [{ id: 'distance', label: 'Distance' }, { id: 'duree', label: 'Durée' }, { id: 'ecran', label: 'Écran' }],
        attendu: ['distance', 'duree', 'ecran'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regles-protection', contexte: 'gestes' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'ecran' }, texte: 'La pince éloigne les mains de la source : c’est la distance.' },
        { si: { element: 1, categorie: 'distance' }, texte: 'Aller vite réduit le temps d’exposition : c’est la durée.' },
        { si: { element: 2, categorie: 'distance' }, texte: 'Le plomb s’interpose entre soi et la source : c’est un écran.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Pince : distance. Rapidité : durée. Plomb : écran.',
    },
    {
      id: 'q-duree',
      accompagnement: { nouveauxCas: ['v-penetration', 'v-duree'] },
      enonce: 'Un déchet contient du plutonium 239 (demi-vie environ 24 000 ans). Au bout de 100 ans, son activité :',
      format: { kind: 'choix', choix: ['est presque la même qu’au départ', 'est nulle', 'est divisée par 2', 'est divisée par 100'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'duree-danger', contexte: 'plutonium' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['danger-bref'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '100 ans, c’est minuscule devant 24 000 ans : l’activité a à peine baissé.' },
        { si: { choix: 2 }, texte: 'Il faudrait 24 000 ans pour diviser l’activité par 2.' },
        { si: { choix: 3 }, texte: 'L’activité ne baisse pas proportionnellement au temps ; ici elle a très peu changé.' },
      ],
      retourJuste: 'Oui : d’où le stockage des déchets sur de très longues durées.',
      retourFaux: '100 ans ≪ 24 000 ans : l’activité est presque inchangée. Le danger dure.',
    },

    // ─── Variantes ───
    {
      id: 'v-penetration',
      accompagnement: { nouveauxCas: ['v-ecrans', 'v-regles'] },
      enonce: 'Quel rayonnement est arrêté par quelques centimètres d’air ou une feuille de papier ?',
      format: { kind: 'choix', choix: ['α', 'γ', 'β', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'penetration', contexte: 'le-moins' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alpha-penetrant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'α, le moins pénétrant.',
    },
    {
      id: 'v-ecrans',
      accompagnement: { nouveauxCas: ['v-regles', 'v-duree'] },
      enonce: 'Une source émet uniquement des β⁻. Quel écran suffit ?',
      format: { kind: 'choix', choix: ['Quelques mm d’aluminium', 'Une feuille de papier', 'Rien, ils sont inoffensifs', 'Un mur de béton de 2 m obligatoirement'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-ecran', contexte: 'beta' } },
      retourJuste: 'Oui.',
      retourFaux: 'Les β sont arrêtés par quelques mm d’aluminium.',
    },
    {
      id: 'v-regles',
      accompagnement: { nouveauxCas: ['v-duree', 'v-penetration'] },
      enonce: 'Pendant une radiographie, le manipulateur sort de la salle. Quelles règles applique-t-il ?',
      format: { kind: 'choix', choix: ['Distance et écran (le mur)', 'Durée uniquement', 'Aucune', 'Il diminue l’activité de la source'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regles-protection', contexte: 'radiographie' } },
      retourJuste: 'Oui.',
      retourFaux: 'Il s’éloigne (distance) et se met derrière un mur (écran).',
    },
    {
      id: 'v-duree',
      accompagnement: { nouveauxCas: ['v-penetration', 't-duree'] },
      enonce: 'Un traceur médical a une demi-vie de 6 h. Après 60 h (10 demi-vies), son activité est divisée par environ :',
      format: { kind: 'nombre', attendu: '1024' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'duree-danger', contexte: 'traceur' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['danger-bref'] }],
      retourJuste: 'Oui : 2¹⁰ = 1024.',
      retourFaux: '10 demi-vies : divisée par 2¹⁰ = 1024.',
    },

    // ─── Transferts ───
    {
      id: 't-ecrans',
      enonce: 'Dans un laboratoire, un élève veut se protéger d’une source γ avec une feuille de papier. Est-ce suffisant ?',
      format: { kind: 'choix', choix: ['Non, il faut du plomb ou du béton', 'Oui, le papier arrête tout', 'Oui, car γ est peu pénétrant', 'Non, il faut de l’eau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-ecran', contexte: 'labo' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['alpha-penetrant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'γ est le plus pénétrant : le papier ne suffit pas, il faut du plomb ou du béton.',
    },
    {
      id: 't-duree',
      enonce: 'Pourquoi stocke-t-on certains déchets nucléaires pendant des milliers d’années ?',
      format: { kind: 'choix', choix: ['Parce qu’ils contiennent des noyaux de très longue demi-vie', 'Parce qu’ils explosent après quelques années', 'Parce que la radioactivité augmente avec le temps', 'Pour qu’ils deviennent de l’uranium'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'duree-danger', contexte: 'dechets' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['danger-bref'] }],
      retourJuste: 'Oui : leur activité diminue très lentement.',
      retourFaux: 'Demi-vie très longue : l’activité diminue très lentement, le danger dure.',
    },

    // ─── Sondes ───
    {
      id: 's-penetration',
      enonce: 'Le rayonnement le moins pénétrant est :',
      format: { kind: 'choix', choix: ['α', 'γ'], bonne: 0 },
      sonde: { hypothese: 'alpha-penetrant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'α : arrêté par une feuille de papier.',
    },
    {
      id: 's-duree',
      enonce: 'Une source de demi-vie 10 000 ans, au bout de 10 ans, est-elle devenue inoffensive ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'danger-bref', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : son activité a à peine changé.',
      retourFaux: 'Non : 10 ans est minuscule devant 10 000 ans.',
    },

    // ─── Appui ───
    {
      id: 'r-regles',
      appui: 'raisonnement',
      enonce: 'Quelles sont les trois règles de radioprotection ?',
      format: { kind: 'choix', choix: ['Distance, durée, écran', 'Chaleur, lumière, bruit', 'Vitesse, masse, charge', 'Papier, aluminium, eau'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ces grandeurs n’ont pas de lien avec l’exposition aux rayonnements.' },
        { si: { choix: 2 }, texte: 'Ce sont des propriétés des particules, pas des règles de protection.' },
        { si: { choix: 3 }, texte: 'Ce sont des exemples d’écrans : seulement l’une des trois règles.' },
      ],
      retourJuste: 'Exact. Chaque geste de protection applique l’une d’elles.',
      retourFaux: 'S’éloigner (distance), limiter le temps (durée), s’abriter (écran).',
    },
    {
      id: 'g-distance',
      appui: 'guidage',
      enonce: 'Une longue pince permet de tenir la source loin des mains. Quelle règle applique-t-elle ?',
      format: { kind: 'choix', choix: ['Distance', 'Durée', 'Écran'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La pince ne change pas le temps passé ; elle éloigne la main.' },
        { si: { choix: 2 }, texte: 'La pince ne s’interpose pas : elle augmente l’écart entre la main et la source.' },
      ],
      retourJuste: 'Exact : la distance.',
      retourFaux: 'La pince éloigne la main : c’est la distance.',
    },
  ],
};

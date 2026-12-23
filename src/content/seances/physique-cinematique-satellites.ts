import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Applications des lois de Newton, sous-chapitre « satellites et planètes ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la loi de gravitation (chapitre Champs) et a = v²/R (repère de Frenet).
 */

export const SEANCE_PHYSIQUE_CINEMATIQUE_SATELLITES: Seance = {
  id: 'seance-physique-cinematique-satellites',
  titre: 'Satellites et planètes',
  subjectId: 'physique',
  objectif: 'Établir la vitesse d’un satellite en orbite circulaire, utiliser la troisième loi de Kepler et connaître le satellite géostationnaire.',
  objectifs: [
    'Savoir que la vitesse d’un satellite ne dépend pas de sa masse : v = √(G M / r).',
    'Savoir qu’un satellite plus éloigné va moins vite.',
    'Utiliser la 3e loi de Kepler : T² / r³ = constante.',
    'Connaître les caractéristiques d’un satellite géostationnaire.',
  ],
  chapterId: 'cinematique',
  notions: ['kepler'],
  competencyId: 'physique.cinematique.trajectoire',
  sousChapitre: 'physique/cinematique/satellites-planetes',
  review: 'pending',
  variantes: {
    'q-masse': ['v-masse'],
    'q-loin': ['v-loin'],
    'q-kepler': ['v-kepler'],
    'q-geostationnaire': ['v-geostationnaire'],
  },
  limite: 'Orbites circulaires seulement ; les calculs numériques complets (avec G et M) se font sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-vitesse' },
    { kind: 'question', id: 'q-masse' },
    { kind: 'question', id: 'q-loin' },
    { kind: 'explication', id: 'e-kepler' },
    { kind: 'question', id: 'q-kepler' },
    { kind: 'question', id: 'q-geostationnaire' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-vitesse',
      titre: 'La vitesse d’un satellite',
      approches: [
        {
          titre: 'Gravitation + mouvement circulaire',
          texte: 'Tu connais deux choses :\n• la Terre (masse M) attire un satellite (masse m) à la distance r de son centre : F = G m M / r² ;\n• sur un cercle à vitesse constante, l’accélération est a = v² / r, vers le centre.\n\nAvec ΣF = m a : G m M / r² = m v² / r. La masse m du satellite se simplifie :\nv = √(G M / r)\n\nDonc la vitesse ne dépend PAS de la masse du satellite, seulement de r. Et plus r est grand, plus v est petite.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un petit satellite et une grosse station sur la même orbite vont exactement à la même vitesse.\n\nPlus haut = plus lent.',
        },
      ],
      exemple: { enonce: 'Deux satellites, de 100 kg et de 2000 kg, sur la même orbite. Vitesses ?', etapes: ['v = √(G M / r) : pas de m dans la formule.', 'Même r, donc même vitesse.'] },
    },
    {
      id: 'e-kepler',
      titre: 'La troisième loi de Kepler',
      approches: [
        {
          titre: 'Période et rayon',
          texte: 'Tu as la vitesse. La période T (durée d’un tour) vaut T = 2π r / v. En remplaçant v, on obtient la 3e loi de Kepler :\nT² / r³ = 4π² / (G M) = constante\n(pour tous les satellites d’un même astre).\n\nDonc si r est multiplié par 4, r³ est multiplié par 64, T² aussi, et T est multiplié par √64 = 8.\n\nSatellite géostationnaire : il reste au-dessus du même point de la Terre. Il tourne dans le plan de l’équateur, dans le même sens que la Terre, en un jour (environ 24 h), à environ 36 000 km d’altitude.',
        },
        {
          titre: 'Plus simplement',
          texte: 'T² et r³ sont proportionnels. Plus loin = tour plus long, et même beaucoup plus long.\n\nGéostationnaire = un tour par jour, au-dessus de l’équateur.',
        },
      ],
      exemple: { enonce: 'Un satellite A a r et T = 2 h. Un satellite B a 4r. Période de B ?', etapes: ['r × 4, donc r³ × 64, donc T² × 64.', 'T × √64 = T × 8.', 'T(B) = 2 × 8 = 16 h.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les relations',
          texte: 'v = √(G M / r) : indépendante de la masse du satellite ; diminue quand r augmente.\n\nT = 2π r / v et T² / r³ = 4π² / (G M) (3e loi de Kepler).\n\nGéostationnaire : plan équatorial, même sens que la Terre, T ≈ 24 h.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Si r double, T est multipliée par 2√2 ≈ 2,8 (et non par 2).',
        },
      ],
      exemple: { enonce: 'r × 9.', etapes: ['r³ × 729, T² × 729.', 'T × 27.'] },
    },
    {
      id: 'x-masse',
      titre: 'La masse du satellite se simplifie',
      approches: [
        {
          titre: 'm des deux côtés',
          texte: 'G m M / r² = m v² / r : m est des deux côtés et disparaît. La vitesse dépend de la masse M de la TERRE (l’astre attracteur), pas de celle du satellite.',
        },
        {
          titre: 'Comme la chute libre',
          texte: 'C’est la même raison que pour la chute libre : tous les objets tombent pareil. Un satellite, c’est un objet qui « tombe » autour de la Terre.',
        },
      ],
      exemple: { enonce: 'Satellite de 1 t contre satellite de 10 t, même orbite.', etapes: ['Même vitesse.'] },
    },
    {
      id: 'x-kepler',
      titre: 'T² et r³, pas T et r',
      approches: [
        {
          titre: 'Les puissances comptent',
          texte: 'La 3e loi lie T² et r³. Si r est multiplié par 4, T n’est PAS multiplié par 4 : r³ × 64, donc T² × 64, donc T × 8.',
        },
        {
          titre: 'Méthode',
          texte: 'Multiplie r³, puis prends la racine pour T.',
        },
      ],
      exemple: { enonce: 'r × 4, T = 1 h au départ.', etapes: ['T² × 64.', 'T = 8 h.'] },
    },
  ],

  hypotheses: [
    { id: 'masse-satellite', erreurId: 'physique.cinematique.vitesse-satellite-masse', libelle: 'tu penses peut-être que la vitesse d’un satellite dépend de sa propre masse', sondes: ['s-masse'], explication: 'x-masse', transferts: ['t-masse'] },
    { id: 'kepler-lineaire', erreurId: 'physique.cinematique.kepler-proportionnalite', libelle: 'tu as peut-être pris la période proportionnelle au rayon, en oubliant T² et r³', sondes: ['s-kepler'], explication: 'x-kepler', transferts: ['t-kepler'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-masse',
      accompagnement: { nouveauxCas: ['v-loin', 'v-masse'] },
      enonce: 'Un petit satellite de 100 kg et une station de 400 tonnes tournent sur la même orbite circulaire. Comparer leurs vitesses.',
      format: { kind: 'choix', choix: ['Elles sont égales', 'La station va plus vite', 'Le petit satellite va plus vite', 'On ne peut pas comparer'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vitesse-independante-masse', contexte: 'station' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['masse-satellite'] }, { si: { choix: 2 }, hypotheses: ['masse-satellite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Dans v = √(G M / r), la masse du satellite n’apparaît pas : elle s’est simplifiée.' },
        { si: { choix: 2 }, texte: 'Plus léger ne veut pas dire plus rapide : la masse du satellite ne compte pas.' },
        { si: { choix: 3 }, texte: 'On peut : même r, donc même v.' },
      ],
      retourJuste: 'Oui : v = √(G M / r), même r donc même v.',
      retourFaux: 'v = √(G M / r) ne dépend que de r (et de la masse de la Terre) : même orbite, même vitesse.',
    },
    {
      id: 'q-loin',
      accompagnement: { nouveauxCas: ['v-kepler', 'v-loin'] },
      enonce: 'Un satellite A tourne à 400 km d’altitude, un satellite B à 20 000 km. Lequel va le plus vite ?',
      format: { kind: 'choix', choix: ['A, le plus proche', 'B, le plus éloigné', 'Ils vont à la même vitesse', 'Cela dépend de leur masse'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vitesse-distance', contexte: 'deux-orbites' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'r est au dénominateur dans v = √(G M / r) : plus loin, plus lent.' },
        { si: { choix: 2 }, texte: 'Ils ne sont pas sur la même orbite : r différent, v différente.' },
        { si: { choix: 3 }, texte: 'La masse du satellite ne compte pas ; seul r compte.' },
      ],
      retourJuste: 'Oui : plus proche, plus rapide.',
      retourFaux: 'v = √(G M / r) : plus r est petit, plus v est grande. A va plus vite.',
    },
    {
      id: 'q-kepler',
      accompagnement: { raisonnement: 'r-kepler', guidage: ['g-cube', 'g-racine'], nouveauxCas: ['v-geostationnaire', 'v-kepler'] },
      enonce: 'Un satellite a une période de 2 h. Un autre satellite de la même planète est sur une orbite de rayon 4 fois plus grand. Quelle est sa période, en h ?',
      format: { kind: 'nombre', attendu: '16' },
      evaluation: { niveau: 'application', situation: { capacite: 'kepler', contexte: 'rayon-x4' } },
      indice: 'T² / r³ = constante : si r est multiplié par 4, r³ est multiplié par 4³ = 64.',
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['kepler-lineaire'] }],
      pourquoiFaux: [
        { si: { valeur: '8' }, texte: 'Tu as multiplié T par 4, comme r. Or ce sont T² et r³ qui sont proportionnels.' },
        { si: { valeur: '128' }, texte: '128 = 2 × 64 : tu as multiplié T (et non T²) par 64. T² × 64 donne T × 8.' },
      ],
      retourJuste: 'Oui : r³ × 64, T² × 64, T × 8 : 2 × 8 = 16 h.',
      retourFaux: 'r × 4 → r³ × 64 → T² × 64 → T × 8. Donc T = 2 × 8 = 16 h.',
    },
    {
      id: 'q-geostationnaire',
      accompagnement: { nouveauxCas: ['v-masse', 'v-geostationnaire'] },
      enonce: 'Un satellite géostationnaire reste toujours au-dessus du même point de la Terre. Lesquelles de ses caractéristiques sont justes ?',
      format: { kind: 'choix', choix: ['Plan de l’équateur, même sens que la Terre, un tour en un jour environ', 'N’importe quel plan, un tour en un jour', 'Plan de l’équateur, un tour par heure', 'Il est immobile dans l’espace'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'geostationnaire', contexte: 'caracteristiques' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Hors du plan de l’équateur, il oscillerait au nord et au sud : il ne resterait pas au-dessus du même point.' },
        { si: { choix: 2 }, texte: 'Pour suivre la Terre, il doit faire un tour pendant que la Terre en fait un : un jour, pas une heure.' },
        { si: { choix: 3 }, texte: 'Il est immobile par rapport au SOL, mais il tourne autour de la Terre (référentiel géocentrique).' },
      ],
      retourJuste: 'Oui : il tourne avec la Terre, au-dessus de l’équateur.',
      retourFaux: 'Géostationnaire : plan de l’équateur, même sens que la rotation terrestre, période d’environ 24 h.',
    },

    // ─── Variantes ───
    {
      id: 'v-masse',
      accompagnement: { nouveauxCas: ['v-loin', 't-masse'] },
      enonce: 'On double la masse d’un satellite, sans changer son orbite. Sa vitesse :',
      format: { kind: 'choix', choix: ['ne change pas', 'double', 'est divisée par 2', 'est multipliée par √2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vitesse-independante-masse', contexte: 'masse-double' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['masse-satellite'] }, { si: { choix: 2 }, hypotheses: ['masse-satellite'] }],
      retourJuste: 'Oui : la masse du satellite n’intervient pas.',
      retourFaux: 'v = √(G M / r) : la masse du satellite n’y est pas.',
    },
    {
      id: 'v-loin',
      accompagnement: { nouveauxCas: ['v-kepler', 'v-geostationnaire'] },
      enonce: 'Dans le système solaire, quelle planète va le plus vite sur son orbite : Mercure (la plus proche du Soleil) ou Neptune (la plus lointaine) ?',
      format: { kind: 'choix', choix: ['Mercure', 'Neptune', 'Elles vont à la même vitesse', 'Cela dépend de leur masse'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vitesse-distance', contexte: 'planetes' } },
      retourJuste: 'Oui : la plus proche du Soleil va le plus vite.',
      retourFaux: 'v = √(G M / r) avec M la masse du Soleil : plus proche, plus rapide. Mercure.',
    },
    {
      id: 'v-kepler',
      accompagnement: { nouveauxCas: ['v-geostationnaire', 't-kepler'] },
      enonce: 'Un satellite A a une période de 3 h. Le satellite B, de la même planète, a une orbite de rayon 9 fois plus grand. Période de B, en h ?',
      format: { kind: 'nombre', attendu: '81' },
      evaluation: { niveau: 'application', situation: { capacite: 'kepler', contexte: 'rayon-x9' } },
      indice: '9³ = 729 et √729 = 27.',
      diagnostics: [{ si: { valeur: '27' }, hypotheses: ['kepler-lineaire'] }],
      retourJuste: 'Oui : T × 27 = 81 h.',
      retourFaux: 'r × 9 → r³ × 729 → T × 27 : 3 × 27 = 81 h.',
    },
    {
      id: 'v-geostationnaire',
      accompagnement: { nouveauxCas: ['v-masse', 'v-loin'] },
      enonce: 'Pourquoi une antenne de télévision peut-elle rester fixe, pointée vers un satellite géostationnaire ?',
      format: { kind: 'choix', choix: ['Parce que le satellite tourne avec la Terre et reste au-dessus du même point', 'Parce que le satellite est immobile dans l’espace', 'Parce que le signal se courbe vers l’antenne', 'Parce que le satellite est très proche'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'geostationnaire', contexte: 'antenne' } },
      retourJuste: 'Oui : il est immobile par rapport au sol.',
      retourFaux: 'Il fait un tour par jour, dans le sens de la Terre : vu du sol, il ne bouge pas.',
    },

    // ─── Transferts ───
    {
      id: 't-masse',
      enonce: 'Un astronaute lâche un outil à côté de la station spatiale. L’outil, beaucoup plus léger que la station, va :',
      format: { kind: 'choix', choix: ['rester à côté de la station, sur la même orbite', 'tomber vers la Terre', 'partir vers l’espace', 'tourner plus vite et la dépasser'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vitesse-independante-masse', contexte: 'outil' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['masse-satellite'] }, { si: { choix: 3 }, hypotheses: ['masse-satellite'] }],
      retourJuste: 'Oui : même orbite, même vitesse, quelle que soit la masse.',
      retourFaux: 'L’outil a la même vitesse et la même orbite : la masse ne compte pas. Il reste à côté.',
    },
    {
      id: 't-kepler',
      enonce: 'On fait passer un satellite d’une orbite de rayon r à une orbite de rayon 4r. Par combien est multipliée sa période ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'kepler', contexte: 'changement-orbite' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['kepler-lineaire'] }],
      retourJuste: 'Oui : √(4³) = √64 = 8.',
      retourFaux: 'T² / r³ constant : r × 4 → T × √64 = T × 8.',
    },

    // ─── Sondes ───
    {
      id: 's-masse',
      enonce: 'La vitesse d’un satellite en orbite circulaire dépend-elle de sa masse ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'masse-satellite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle se simplifie.',
      retourFaux: 'Non : la masse du satellite se simplifie, v = √(G M / r).',
    },
    {
      id: 's-kepler',
      enonce: 'La 3e loi de Kepler dit que, pour un même astre, ce qui est constant est :',
      format: { kind: 'choix', choix: ['T² / r³', 'T / r'], bonne: 0 },
      sonde: { hypothese: 'kepler-lineaire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'C’est T² / r³ qui est constant.',
    },

    // ─── Appui ───
    {
      id: 'r-kepler',
      appui: 'raisonnement',
      enonce: 'Quelle relation utiliser pour comparer les périodes de deux satellites d’une même planète ?',
      format: { kind: 'choix', choix: ['T² / r³ = constante', 'T / r = constante', 'T × r = constante', 'T = constante'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['kepler-lineaire'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un satellite plus éloigné va aussi moins vite : sa période grandit plus vite que r. C’est T² et r³.' },
        { si: { choix: 2 }, texte: 'Plus loin, le tour est plus long, pas plus court : T augmente avec r.' },
        { si: { choix: 3 }, texte: 'Les satellites proches font un tour en 1 h 30, la Lune en un mois : T dépend de r.' },
      ],
      retourJuste: 'Exact. Pourquoi : T = 2πr / v et v = √(G M / r), ce qui donne T² / r³ = 4π² / (G M).',
      retourFaux: 'La 3e loi de Kepler : T² / r³ = constante pour tous les satellites d’un même astre.',
    },
    {
      id: 'g-cube',
      appui: 'guidage',
      enonce: 'r est multiplié par 4. Par combien est multiplié r³ ?',
      format: { kind: 'nombre', attendu: '64' },
      pourquoiFaux: [{ si: { valeur: '12' }, texte: '4³ = 4 × 4 × 4, pas 4 × 3.' }],
      retourJuste: 'Exact : 4³ = 64. Donc T² est aussi multiplié par 64.',
      retourFaux: '4³ = 4 × 4 × 4 = 64. Donc T² est multiplié par 64.',
    },
    {
      id: 'g-racine',
      appui: 'guidage',
      enonce: 'T² est multiplié par 64. Par combien est multiplié T ?',
      format: { kind: 'nombre', attendu: '8' },
      pourquoiFaux: [{ si: { valeur: '32' }, texte: 'On prend la racine carrée, on ne divise pas par 2 : 8 × 8 = 64.' }],
      retourJuste: 'Exact : T × 8. Donc la période vaut 2 × 8 = 16 h.',
      retourFaux: '√64 = 8 : T × 8, donc 2 × 8 = 16 h.',
    },
  ],
};

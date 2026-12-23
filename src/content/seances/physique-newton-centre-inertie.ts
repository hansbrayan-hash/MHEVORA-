import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Cinématique et lois de Newton, sous-chapitre « théorème du centre d'inertie ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la 2e loi ΣF = m a (séance précédente). Transition : la méthode complète, étape par étape.
 */

export const SEANCE_PHYSIQUE_NEWTON_CENTRE_INERTIE: Seance = {
  id: 'seance-physique-newton-centre-inertie',
  titre: 'Le théorème du centre d’inertie',
  subjectId: 'physique',
  objectif: 'Appliquer la méthode du théorème du centre d’inertie : système, référentiel, bilan des forces extérieures, ΣFext = m aG, projection.',
  objectifs: [
    'Connaître les étapes de la méthode, dans l’ordre.',
    'Faire le bilan des forces EXTÉRIEURES au système.',
    'Projeter ΣFext = m aG sur un axe pour calculer une accélération.',
  ],
  chapterId: 'newton',
  notions: ['pfd'],
  competencyId: 'physique.newton.pfd',
  sousChapitre: 'physique/newton/theoreme-centre-inertie',
  review: 'pending',
  variantes: {
    'q-ordre': ['v-ordre'],
    'q-bilan': ['v-bilan'],
    'q-vertical': ['v-vertical'],
    'q-equilibre': ['v-equilibre'],
  },
  limite: 'Les situations utilisent un seul axe de projection ; les plans inclinés à deux axes se traitent sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-methode' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'question', id: 'q-bilan' },
    { kind: 'explication', id: 'e-projeter' },
    { kind: 'question', id: 'q-vertical' },
    { kind: 'question', id: 'q-equilibre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-methode',
      titre: 'Une méthode en cinq étapes',
      approches: [
        {
          titre: 'De ΣF = m a à la méthode',
          texte: 'Tu connais ΣF = m a. Pour un objet réel, on l’applique à un point particulier : son centre d’inertie G (le centre de gravité, pour un objet homogène). C’est le théorème du centre d’inertie :\nΣFext = m × aG\n\nLa méthode, toujours dans le même ordre :\n1. Choisir le système (l’objet étudié).\n2. Choisir un référentiel galiléen.\n3. Faire le bilan des forces EXTÉRIEURES (celles que l’extérieur exerce SUR le système).\n4. Écrire ΣFext = m aG.\n5. Projeter sur un axe et calculer.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Qui ? (le système) Par rapport à quoi ? (le référentiel) Quelles forces SUR lui ? (le bilan) Puis la loi, puis le calcul.\n\nAttention : une force exercée PAR le système sur un autre objet ne compte pas.',
        },
      ],
      exemple: { enonce: 'Un livre posé sur une table : forces extérieures ?', etapes: ['Système : le livre. Référentiel : terrestre.', 'Forces SUR le livre : son poids P (la Terre l’attire) et la réaction R de la table.', 'La force du livre sur la table s’exerce sur la table : on ne la compte pas.'] },
    },
    {
      id: 'e-projeter',
      titre: 'Projeter sur un axe',
      approches: [
        {
          titre: 'Choisir le sens positif',
          texte: 'Tu as maintenant la liste des forces. On choisit un axe, avec un sens positif (souvent le sens du mouvement). Chaque force compte en + si elle va dans ce sens, en − sinon.\n\nExemple : on soulève un seau de 2 kg avec une corde. Tension T = 26 N vers le haut, poids P = m g = 2 × 10 = 20 N vers le bas. Axe vers le haut :\nT − P = m a, donc 26 − 20 = 2a, soit a = 3 m/s².',
        },
        {
          titre: 'Plus simplement',
          texte: 'Dans le sens choisi : je garde. À l’opposé : je retire. Puis je divise par la masse.',
        },
      ],
      exemple: { enonce: 'Un objet de 1 kg est tiré vers le haut avec T = 10 N (g = 10 N/kg).', etapes: ['P = 1 × 10 = 10 N vers le bas.', 'T − P = 10 − 10 = 0 = m a.', 'a = 0 : il monte (ou reste) à vitesse constante.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Système → référentiel galiléen → bilan des forces extérieures → ΣFext = m aG → projection.\n\nSi aG = 0 : les forces se compensent (repos ou mouvement rectiligne uniforme).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Chaque force de ton bilan doit pouvoir se dire « … exercée PAR quelque chose SUR le système ».',
        },
      ],
      exemple: { enonce: 'Une lampe suspendue immobile, masse 0,5 kg (g = 10 N/kg).', etapes: ['aG = 0, donc T − P = 0.', 'T = P = 5 N.'] },
    },
    {
      id: 'x-exterieur',
      titre: 'Seulement les forces SUR le système',
      approches: [
        {
          titre: 'Par qui ? Sur qui ?',
          texte: 'Pour chaque force, dis : « exercée par … sur … ». Le bilan ne garde que les forces exercées SUR le système. La force du livre sur la table s’exerce sur la table : elle n’agit pas sur le mouvement du livre.',
        },
        {
          titre: 'Repère',
          texte: 'Les paires de la 3e loi s’appliquent à deux objets différents : une seule des deux est dans le bilan de chaque objet.',
        },
      ],
      exemple: { enonce: 'Une personne tire un traîneau.', etapes: ['Système : le traîneau.', 'Dans le bilan : la traction de la corde SUR le traîneau ; pas la force du traîneau sur la corde.'] },
    },
    {
      id: 'x-poids',
      titre: 'Ne pas oublier le poids',
      approches: [
        {
          titre: 'Tout objet a un poids',
          texte: 'Quand on soulève un objet, la corde tire vers le haut, mais le poids tire toujours vers le bas. ΣF = T − P, pas T seul. Avec T = 26 N et P = 20 N : a = (26 − 20)/2 = 3 m/s², et non 26/2 = 13.',
        },
        {
          titre: 'Contrôle',
          texte: 'Si T = P, l’objet ne doit pas accélérer. Ton calcul doit donner a = 0.',
        },
      ],
      exemple: { enonce: 'm = 4 kg, T = 50 N vers le haut, g = 10 N/kg.', etapes: ['P = 40 N.', 'a = (50 − 40) / 4 = 2,5 m/s².'] },
    },
  ],

  hypotheses: [
    { id: 'force-sur-autre', erreurId: 'physique.newton.bilan-force-sur-autre-objet', libelle: 'tu as peut-être mis dans le bilan une force exercée par le système sur un autre objet', sondes: ['s-exterieur'], explication: 'x-exterieur', transferts: ['t-bilan'] },
    { id: 'oubli-poids', erreurId: 'physique.newton.bilan-oubli-poids', libelle: 'tu as peut-être oublié le poids dans la somme des forces', sondes: ['s-poids'], explication: 'x-poids', transferts: ['t-vertical'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ordre',
      accompagnement: { nouveauxCas: ['v-bilan', 'v-ordre'] },
      enonce: 'Remets les étapes de la méthode dans l’ordre.',
      format: { kind: 'ordre', etapes: ['Choisir le système', 'Choisir un référentiel galiléen', 'Faire le bilan des forces extérieures', 'Écrire ΣFext = m aG', 'Projeter sur un axe et calculer'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ordre-methode', contexte: 'tci' } },
      retourJuste: 'Oui : qui, par rapport à quoi, quelles forces, la loi, le calcul.',
      retourFaux: 'Système → référentiel galiléen → bilan des forces extérieures → ΣFext = m aG → projection.',
    },
    {
      id: 'q-bilan',
      accompagnement: { nouveauxCas: ['v-vertical', 'v-bilan'] },
      enonce: 'Système : un livre posé sur une table. Range chaque force : dans le bilan du livre, ou non ?',
      format: {
        kind: 'classement',
        elements: ['Le poids du livre (la Terre attire le livre)', 'La réaction de la table sur le livre', 'La force du livre sur la table', 'Le poids de la table'],
        categories: [{ id: 'oui', label: 'Dans le bilan' }, { id: 'non', label: 'Pas dans le bilan' }],
        attendu: ['oui', 'oui', 'non', 'non'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'bilan-forces', contexte: 'livre' } },
      diagnostics: [{ si: { element: 2, categorie: 'oui' }, hypotheses: ['force-sur-autre'] }],
      pourquoiFaux: [
        { si: { element: 2, categorie: 'oui' }, texte: 'Cette force s’exerce SUR la table, pas sur le livre : elle n’agit pas sur le mouvement du livre.' },
        { si: { element: 3, categorie: 'oui' }, texte: 'Le poids de la table s’exerce sur la table.' },
        { si: { element: 1, categorie: 'non' }, texte: 'La table pousse le livre vers le haut : c’est une force SUR le livre.' },
      ],
      retourJuste: 'Oui : seulement les forces exercées SUR le livre.',
      retourFaux: 'Sur le livre : son poids et la réaction de la table. Les deux autres s’exercent sur la table.',
    },
    {
      id: 'q-vertical',
      accompagnement: { raisonnement: 'r-vertical', guidage: ['g-poids'], nouveauxCas: ['v-equilibre', 'v-vertical'] },
      enonce: 'On soulève un seau de 2 kg avec une corde qui tire vers le haut avec T = 26 N (g = 10 N/kg). Quelle est l’accélération du seau, en m/s² ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'projeter-tci', contexte: 'seau' } },
      indice: 'Deux forces : la tension vers le haut et le poids P = m g vers le bas.',
      diagnostics: [{ si: { valeur: '13' }, hypotheses: ['oubli-poids'] }],
      pourquoiFaux: [
        { si: { valeur: '13' }, texte: 'Tu n’as gardé que la tension. Le poids (20 N) tire vers le bas : ΣF = 26 − 20.' },
        { si: { valeur: '23' }, texte: 'Tu as ajouté le poids. Il est vers le bas, la tension vers le haut : on soustrait.' },
      ],
      retourJuste: 'Oui : (26 − 20) / 2 = 3 m/s², vers le haut.',
      retourFaux: 'P = 2 × 10 = 20 N. Axe vers le haut : T − P = m a, donc a = (26 − 20) / 2 = 3 m/s².',
    },
    {
      id: 'q-equilibre',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-equilibre'] },
      enonce: 'Une lampe de 0,5 kg est suspendue immobile à un fil (g = 10 N/kg). Quelle est la tension du fil, en N ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'equilibre', contexte: 'lampe' } },
      indice: 'Immobile : aG = 0, donc les forces se compensent.',
      pourquoiFaux: [{ si: { valeur: '0.5' }, texte: '0,5 est la masse en kg. La tension compense le poids : T = P = m g.' }],
      retourJuste: 'Oui : T = P = 0,5 × 10 = 5 N.',
      retourFaux: 'Immobile : T − P = 0, donc T = P = m g = 0,5 × 10 = 5 N.',
    },

    // ─── Variantes ───
    {
      id: 'v-ordre',
      accompagnement: { nouveauxCas: ['v-bilan', 'v-equilibre'] },
      enonce: 'Remets dans l’ordre la résolution du problème « un skieur descend une piste ».',
      format: { kind: 'ordre', etapes: ['Système : le skieur', 'Référentiel terrestre, supposé galiléen', 'Forces : poids, réaction de la piste, frottements', 'ΣFext = m aG', 'Projection sur l’axe de la pente'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ordre-methode', contexte: 'skieur' } },
      retourJuste: 'Oui.',
      retourFaux: 'Système, référentiel, bilan, loi, projection : toujours dans cet ordre.',
    },
    {
      id: 'v-bilan',
      accompagnement: { nouveauxCas: ['v-vertical', 't-bilan'] },
      enonce: 'Système : un ballon posé sur le sol. Range chaque force : dans le bilan du ballon, ou non ?',
      format: {
        kind: 'classement',
        elements: ['La réaction du sol sur le ballon', 'La force du ballon sur le sol', 'Le poids du ballon'],
        categories: [{ id: 'oui', label: 'Dans le bilan' }, { id: 'non', label: 'Pas dans le bilan' }],
        attendu: ['oui', 'non', 'oui'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'bilan-forces', contexte: 'ballon' } },
      diagnostics: [{ si: { element: 1, categorie: 'oui' }, hypotheses: ['force-sur-autre'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sur le ballon : réaction du sol et poids. La force du ballon sur le sol s’exerce sur le sol.',
    },
    {
      id: 'v-vertical',
      accompagnement: { nouveauxCas: ['v-equilibre', 't-vertical'] },
      enonce: 'Un ascenseur de 500 kg est tiré vers le haut par un câble avec T = 6000 N (g = 10 N/kg). Son accélération, en m/s² ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'projeter-tci', contexte: 'ascenseur' } },
      diagnostics: [{ si: { valeur: '12' }, hypotheses: ['oubli-poids'] }],
      retourJuste: 'Oui : (6000 − 5000) / 500 = 2 m/s².',
      retourFaux: 'P = 5000 N. a = (T − P) / m = 1000 / 500 = 2 m/s².',
    },
    {
      id: 'v-equilibre',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-bilan'] },
      enonce: 'Un tableau de 3 kg est accroché immobile à un clou par un fil vertical (g = 10 N/kg). Tension du fil, en N ?',
      format: { kind: 'nombre', attendu: '30' },
      evaluation: { niveau: 'application', situation: { capacite: 'equilibre', contexte: 'tableau' } },
      retourJuste: 'Oui : T = P = 30 N.',
      retourFaux: 'Immobile : T = P = 3 × 10 = 30 N.',
    },

    // ─── Transferts ───
    {
      id: 't-bilan',
      enonce: 'Système : une voiture remorquée par une dépanneuse. Laquelle de ces forces fait partie du bilan de la voiture ?',
      format: { kind: 'choix', choix: ['La force du câble sur la voiture', 'La force de la voiture sur le câble', 'Le poids de la dépanneuse', 'La force de la dépanneuse sur la route'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'bilan-forces', contexte: 'remorquage' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['force-sur-autre'] }],
      retourJuste: 'Oui : c’est une force SUR la voiture.',
      retourFaux: 'Seule la force du câble SUR la voiture compte. Les autres s’exercent sur d’autres objets.',
    },
    {
      id: 't-vertical',
      enonce: 'Une grue soulève une charge de 100 kg avec un câble qui tire à 1200 N vers le haut (g = 10 N/kg). Accélération, en m/s² ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'projeter-tci', contexte: 'grue' } },
      diagnostics: [{ si: { valeur: '12' }, hypotheses: ['oubli-poids'] }],
      retourJuste: 'Oui : (1200 − 1000) / 100 = 2 m/s².',
      retourFaux: 'P = 1000 N. a = (1200 − 1000) / 100 = 2 m/s².',
    },

    // ─── Sondes ───
    {
      id: 's-exterieur',
      enonce: 'Le bilan des forces d’un système contient les forces exercées :',
      format: { kind: 'choix', choix: ['par l’extérieur SUR le système', 'par le système sur les autres objets'], bonne: 0 },
      sonde: { hypothese: 'force-sur-autre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Seulement les forces SUR le système.',
    },
    {
      id: 's-poids',
      enonce: 'Un objet soulevé par une corde subit :',
      format: { kind: 'choix', choix: ['la tension de la corde ET son poids', 'seulement la tension de la corde'], bonne: 0 },
      sonde: { hypothese: 'oubli-poids', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : le poids est toujours là.',
      retourFaux: 'Le poids agit toujours, même quand on soulève l’objet.',
    },

    // ─── Appui ───
    {
      id: 'r-vertical',
      appui: 'raisonnement',
      enonce: 'Quelles forces s’exercent sur le seau soulevé ?',
      format: { kind: 'choix', choix: ['La tension T vers le haut et le poids P vers le bas', 'Seulement la tension T', 'Seulement le poids P', 'La tension et la force du seau sur la corde'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-poids'] }, { si: { choix: 3 }, hypotheses: ['force-sur-autre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La Terre attire toujours le seau : son poids agit aussi.' },
        { si: { choix: 2 }, texte: 'La corde tire le seau vers le haut : la tension agit aussi.' },
        { si: { choix: 3 }, texte: 'La force du seau sur la corde s’exerce sur la corde, pas sur le seau.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est la première étape : la loi utilise la SOMME de ces forces.',
      retourFaux: 'Sur le seau : la tension T (vers le haut) et le poids P (vers le bas). La loi utilise leur somme.',
    },
    {
      id: 'g-poids',
      appui: 'guidage',
      enonce: 'Le seau a une masse de 2 kg et g = 10 N/kg. Combien vaut son poids P, en N ?',
      format: { kind: 'nombre', attendu: '20' },
      pourquoiFaux: [{ si: { valeur: '2' }, texte: '2 est la masse. Le poids est P = m × g.' }],
      retourJuste: 'Exact : P = 20 N. Donc ΣF = 26 − 20 = 6 N et a = 6 / 2 = 3 m/s².',
      retourFaux: 'P = 2 × 10 = 20 N. Donc ΣF = 26 − 20 = 6 N, et a = 6 / 2 = 3 m/s².',
    },
  ],
};

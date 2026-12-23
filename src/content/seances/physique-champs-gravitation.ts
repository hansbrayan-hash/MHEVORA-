import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Interactions fondamentales et champs, sous-chapitre « Champ de gravitation ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le poids P = m g (classe de seconde). Transition : d'où vient g ? de l'attraction de la Terre.
 */

export const SEANCE_PHYSIQUE_CHAMPS_GRAVITATION: Seance = {
  id: 'seance-physique-champs-gravitation',
  titre: 'La gravitation et le champ de gravitation',
  subjectId: 'physique',
  objectif: 'Comprendre la loi de la gravitation universelle, relier le poids au champ de gravitation et calculer ce champ en altitude.',
  objectifs: [
    'Connaître la loi de la gravitation universelle F = G m M / d².',
    'Savoir comment la force change quand la distance change.',
    'Relier le poids P = m g au champ de gravitation.',
    'Calculer le champ de gravitation à une altitude h (distance R + h).',
  ],
  chapterId: 'champs',
  notions: ['gravitation'],
  competencyId: 'physique.champs.particule',
  sousChapitre: 'physique/champs/champ-gravitation',
  review: 'pending',
  variantes: {
    'q-poids': ['v-poids'],
    'q-distance': ['v-distance'],
    'q-sens': ['v-sens'],
    'q-altitude': ['v-altitude'],
  },
  limite: 'Les calculs avec puissances de 10 se font sur papier ; la séance vérifie les relations et les ordres de grandeur.',

  deroule: [
    { kind: 'explication', id: 'e-loi' },
    { kind: 'question', id: 'q-poids' },
    { kind: 'question', id: 'q-distance' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-altitude' },
    { kind: 'question', id: 'q-altitude' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-loi',
      titre: 'D’où vient le poids ?',
      approches: [
        {
          titre: 'Ce que tu connais déjà',
          texte: 'Tu sais calculer un poids : P = m × g, avec g ≈ 9,8 N/kg sur Terre. Mais pourquoi un objet a-t-il un poids ? Parce que la Terre l’attire.\n\nNewton a montré que DEUX masses s’attirent toujours. Pour deux corps de masses m et M dont les centres sont à la distance d :\nF = G × m × M / d²   avec G = 6,67 × 10⁻¹¹ N·m²·kg⁻².\n\nLe d² est la clé : si la distance double, d² est multiplié par 4, donc la force est divisée par 4.',
        },
        {
          titre: 'Plus simplement : le champ',
          texte: 'Une masse M « modifie » l’espace autour d’elle : en chaque point, elle crée un champ de gravitation g, dirigé VERS son centre.\n\nUn objet de masse m placé là subit la force F = m × g. À la surface de la Terre, ce champ vaut 9,8 N/kg : c’est le g de ton poids.',
        },
      ],
      exemple: { enonce: 'Deux corps s’attirent avec F = 8 N. On triple leur distance. Nouvelle force ?', etapes: ['La distance est multipliée par 3, donc d² est multiplié par 3² = 9.', 'F est divisée par 9 : 8 / 9 ≈ 0,89 N.'] },
    },
    {
      id: 'e-altitude',
      titre: 'Le champ en altitude',
      approches: [
        {
          titre: 'On compte depuis le CENTRE',
          texte: 'Tu as vu que la force dépend de la distance entre les CENTRES. Pour un satellite à l’altitude h au-dessus d’une planète de rayon R, cette distance est d = R + h (le rayon, plus l’altitude).\n\nLe champ vaut donc g(h) = G × M / (R + h)².\nÀ la surface (h = 0) : g₀ = G × M / R².\n\nEn divisant l’un par l’autre : g(h) = g₀ × R² / (R + h)².',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plus on monte, plus on s’éloigne du centre, plus le champ diminue.\n\nÀ h = R (on est à 2R du centre), la distance est doublée : le champ est divisé par 4.',
        },
      ],
      exemple: { enonce: 'g₀ = 9,8 N/kg. Que vaut g à l’altitude h = R ?', etapes: ['d = R + R = 2R.', '(2R)² = 4R², donc g = g₀ × R² / (4R²) = g₀ / 4.', 'g = 9,8 / 4 = 2,45 N/kg.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: 'F = G m M / d² (d entre les centres).\n\nChamp créé par M : g = G M / d², dirigé vers le centre de M ; force sur m : F = m g.\n\nEn altitude : d = R + h, donc g(h) = g₀ R² / (R + h)².',
        },
        {
          titre: 'Se vérifier',
          texte: 'Distance × 2 → champ ÷ 4. Distance × 3 → champ ÷ 9. Le champ ne devient jamais nul : il diminue sans s’arrêter.',
        },
      ],
      exemple: { enonce: 'Le champ à 3R du centre.', etapes: ['Distance multipliée par 3.', 'g = g₀ / 9 ≈ 1,1 N/kg.'] },
    },
    {
      id: 'x-carre',
      titre: 'La force varie comme 1/d²',
      approches: [
        {
          titre: 'Le carré compte',
          texte: 'Dans F = G m M / d², la distance est AU CARRÉ. Si d est multipliée par 2, d² est multipliée par 2² = 4 : la force est divisée par 4, pas par 2.',
        },
        {
          titre: 'Tableau',
          texte: 'd × 2 → F ÷ 4 ; d × 3 → F ÷ 9 ; d × 10 → F ÷ 100.',
        },
      ],
      exemple: { enonce: 'F = 12 N ; on double d.', etapes: ['d² est multipliée par 4.', 'F = 12 / 4 = 3 N.'] },
    },
    {
      id: 'x-centre',
      titre: 'La distance part du centre de l’astre',
      approches: [
        {
          titre: 'R + h, pas h',
          texte: 'L’altitude h se mesure depuis le sol. Mais la loi utilise la distance au CENTRE de la planète : d = R + h.\n\nPrendre d = h reviendrait à placer le centre de la Terre à la surface.',
        },
        {
          titre: 'Contrôle',
          texte: 'Avec h = 0 (au sol), d doit valoir R, pas 0 : c’est bien R + h.',
        },
      ],
      exemple: { enonce: 'R = 6400 km, h = 600 km.', etapes: ['d = 6400 + 600 = 7000 km.'] },
    },
  ],

  hypotheses: [
    { id: 'inverse-lineaire', erreurId: 'physique.champs.gravitation-inverse-distance', libelle: 'tu as peut-être divisé la force par 2 quand la distance double, en oubliant le carré de d', sondes: ['s-carre'], explication: 'x-carre', transferts: ['t-distance'] },
    { id: 'distance-sol', erreurId: 'physique.champs.altitude-sans-rayon', libelle: 'tu as peut-être pris l’altitude h comme distance, au lieu de la distance au centre R + h', sondes: ['s-centre'], explication: 'x-centre', transferts: ['t-altitude'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-poids',
      accompagnement: { nouveauxCas: ['v-distance', 'v-poids'] },
      enonce: 'Une élève a une masse de 60 kg. Avec g = 9,8 N/kg, quel est son poids, en N ?',
      format: { kind: 'nombre', attendu: '588' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-poids', contexte: 'terre' } },
      pourquoiFaux: [{ si: { valeur: '60' }, texte: '60 est la masse, en kg. Le poids est une force : P = m × g, en newtons.' }],
      retourJuste: 'Oui : P = 60 × 9,8 = 588 N.',
      retourFaux: 'P = m × g = 60 × 9,8 = 588 N.',
    },
    {
      id: 'q-distance',
      accompagnement: { raisonnement: 'r-distance', guidage: ['g-carre'], nouveauxCas: ['v-sens', 'v-distance'] },
      enonce: 'Deux astres s’attirent avec une force F. On double la distance entre leurs centres. Que devient la force ?',
      format: { kind: 'choix', choix: ['Elle est divisée par 4', 'Elle est divisée par 2', 'Elle est multipliée par 4', 'Elle ne change pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-distance', contexte: 'astres' } },
      indice: 'Dans F = G m M / d², la distance est au carré.',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse-lineaire'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le carré : d est multipliée par 2, donc d² par 4.' },
        { si: { choix: 2 }, texte: 'd est au dénominateur : plus les astres s’éloignent, plus la force diminue.' },
        { si: { choix: 3 }, texte: 'La force dépend de d : elle diminue quand la distance augmente.' },
      ],
      retourJuste: 'Oui : d² est multipliée par 4, donc F est divisée par 4.',
      retourFaux: 'd × 2 donne d² × 4. Comme d² est au dénominateur, F est divisée par 4.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-altitude', 'v-sens'] },
      enonce: 'En un point au-dessus de la Terre, comment est dirigé le champ de gravitation terrestre ?',
      format: { kind: 'choix', choix: ['Vers le centre de la Terre', 'Vers le haut', 'Vers le nord', 'Il n’a pas de direction'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'direction-champ', contexte: 'terre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La gravitation ATTIRE : le champ pointe vers la masse qui le crée, donc vers le centre de la Terre.' },
        { si: { choix: 2 }, texte: 'Le nord concerne le champ magnétique (la boussole), pas la gravitation.' },
        { si: { choix: 3 }, texte: 'Un champ de gravitation est un vecteur : il a une direction et un sens.' },
      ],
      retourJuste: 'Oui : le champ pointe vers le centre de l’astre qui attire.',
      retourFaux: 'La Terre attire : son champ de gravitation est dirigé vers son centre.',
    },
    {
      id: 'q-altitude',
      accompagnement: { nouveauxCas: ['v-poids', 'v-altitude'] },
      enonce: 'À la surface d’une planète, g₀ = 9,8 N/kg. Que vaut le champ à l’altitude h = R (R : rayon de la planète), en N/kg, à 0,01 près ?',
      format: { kind: 'nombre', attendu: '2.45', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'champ-altitude', contexte: 'h-egal-r' } },
      indice: 'À l’altitude h = R, on est à la distance R + R = 2R du centre.',
      diagnostics: [{ si: { valeur: '4.9' }, hypotheses: ['inverse-lineaire'] }],
      pourquoiFaux: [{ si: { valeur: '4.9' }, texte: 'Tu as divisé par 2. La distance double, mais le champ dépend de la distance AU CARRÉ : on divise par 4.' }],
      retourJuste: 'Oui : distance doublée, champ divisé par 4 : 9,8 / 4 = 2,45 N/kg.',
      retourFaux: 'd = R + R = 2R, donc (2R)² = 4R² : g = 9,8 / 4 = 2,45 N/kg.',
    },

    // ─── Variantes ───
    {
      id: 'v-poids',
      accompagnement: { nouveauxCas: ['v-distance', 't-altitude'] },
      enonce: 'Sur la Lune, g = 1,6 N/kg. Quel est le poids d’un astronaute de 80 kg, en N ?',
      format: { kind: 'nombre', attendu: '128' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-poids', contexte: 'lune' } },
      retourJuste: 'Oui : 80 × 1,6 = 128 N. Sa masse, elle, reste 80 kg.',
      retourFaux: 'P = m × g = 80 × 1,6 = 128 N.',
    },
    {
      id: 'v-distance',
      accompagnement: { nouveauxCas: ['v-sens', 't-distance'] },
      enonce: 'La force entre deux corps vaut 18 N. On triple la distance entre leurs centres. Quelle est la nouvelle force, en N ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-distance', contexte: 'triple' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['inverse-lineaire'] }],
      retourJuste: 'Oui : d² est multipliée par 9, 18 / 9 = 2 N.',
      retourFaux: 'd × 3 donne d² × 9 : F = 18 / 9 = 2 N.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-altitude', 'v-poids'] },
      enonce: 'La Lune crée elle aussi un champ de gravitation. Pour un vaisseau près de la Lune, ce champ est dirigé :',
      format: { kind: 'choix', choix: ['vers le centre de la Lune', 'vers le centre de la Terre', 'à l’opposé de la Lune', 'vers le Soleil'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'direction-champ', contexte: 'lune' } },
      retourJuste: 'Oui : chaque astre crée un champ dirigé vers son propre centre.',
      retourFaux: 'Le champ créé par la Lune pointe vers le centre de la Lune.',
    },
    {
      id: 'v-altitude',
      accompagnement: { nouveauxCas: ['v-poids', 't-altitude'] },
      enonce: 'g₀ = 9,8 N/kg à la surface. Que vaut le champ à l’altitude h = 2R, en N/kg (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '1.09', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'champ-altitude', contexte: 'h-egal-2r' } },
      indice: 'Distance au centre : R + 2R = 3R.',
      diagnostics: [{ si: { valeur: '2.45' }, hypotheses: ['distance-sol'] }],
      retourJuste: 'Oui : distance 3R, champ divisé par 9 : 9,8 / 9 ≈ 1,09 N/kg.',
      retourFaux: 'd = R + 2R = 3R : g = 9,8 / 9 ≈ 1,09 N/kg.',
    },

    // ─── Transferts ───
    {
      id: 't-distance',
      enonce: 'Un satellite passe d’une orbite à la distance d du centre de la Terre à une orbite à la distance 2d. Par combien la force d’attraction est-elle divisée ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-distance', contexte: 'satellite' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['inverse-lineaire'] }],
      retourJuste: 'Oui : par 2² = 4.',
      retourFaux: 'La distance double : d² est multipliée par 4, la force divisée par 4.',
    },
    {
      id: 't-altitude',
      enonce: 'Une planète a un rayon R = 3000 km. Un satellite est à l’altitude h = 1000 km. Quelle distance d (en km) faut-il utiliser dans g = G M / d² ?',
      format: { kind: 'nombre', attendu: '4000' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-au-centre', contexte: 'satellite' } },
      diagnostics: [{ si: { valeur: '1000' }, hypotheses: ['distance-sol'] }],
      retourJuste: 'Oui : d = R + h = 3000 + 1000 = 4000 km.',
      retourFaux: 'La distance part du centre : d = R + h = 4000 km.',
    },

    // ─── Sondes ───
    {
      id: 's-carre',
      enonce: 'Si la distance est multipliée par 2, la quantité d² est multipliée par :',
      format: { kind: 'choix', choix: ['4', '2'], bonne: 0 },
      sonde: { hypothese: 'inverse-lineaire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : (2d)² = 4d².',
      retourFaux: '(2d)² = 2² × d² = 4d².',
    },
    {
      id: 's-centre',
      enonce: 'Pour un satellite à l’altitude h, la distance dans la loi de la gravitation est :',
      format: { kind: 'choix', choix: ['R + h (jusqu’au centre)', 'h (jusqu’au sol)'], bonne: 0 },
      sonde: { hypothese: 'distance-sol', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : on mesure depuis le centre de l’astre.',
      retourFaux: 'La loi utilise la distance entre les centres : d = R + h.',
    },

    // ─── Appui ───
    {
      id: 'r-distance',
      appui: 'raisonnement',
      enonce: 'Dans F = G m M / d², où se trouve la distance d ?',
      format: { kind: 'choix', choix: ['Au dénominateur, et au carré', 'Au numérateur', 'Au dénominateur, sans carré', 'Elle n’apparaît pas'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['inverse-lineaire'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Si d était au numérateur, la force augmenterait en s’éloignant : ce n’est pas ce qu’on observe.' },
        { si: { choix: 2 }, texte: 'Regarde bien la formule : c’est d², la distance multipliée par elle-même.' },
        { si: { choix: 3 }, texte: 'La force dépend de la distance : elle est dans la formule, sous la barre de fraction.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est important : si d change, c’est d² qui compte, et il est en bas, donc la force diminue.',
      retourFaux: 'd est en bas de la fraction, et au carré : F = G m M / d². La force diminue quand d augmente.',
    },
    {
      id: 'g-carre',
      appui: 'guidage',
      enonce: 'La distance double : d devient 2d. Que devient d² ?',
      format: { kind: 'choix', choix: ['4d²', '2d²', 'd²', 'd⁴'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '(2d)² = 2d × 2d = 4d² : le 2 est aussi au carré.' },
        { si: { choix: 2 }, texte: 'd a changé : il faut remplacer d par 2d.' },
        { si: { choix: 3 }, texte: 'On élève 2d au carré, on ne met pas d à la puissance 4.' },
      ],
      retourJuste: 'Exact : (2d)² = 4d². Le dénominateur est 4 fois plus grand, donc F est divisée par 4.',
      retourFaux: '(2d)² = 2d × 2d = 4d². Le dénominateur est 4 fois plus grand : F est divisée par 4.',
    },
  ],
};

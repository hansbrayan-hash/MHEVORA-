import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Cinématique et lois de Newton, sous-chapitre « théorème de l'énergie cinétique ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'énergie cinétique Ec = ½ m v² et le travail d'une force (classe de première).
 */

export const SEANCE_PHYSIQUE_NEWTON_ENERGIE_CINETIQUE: Seance = {
  id: 'seance-physique-newton-energie-cinetique',
  titre: 'Le théorème de l’énergie cinétique',
  subjectId: 'physique',
  objectif: 'Calculer une énergie cinétique et le travail d’une force, puis utiliser ΔEc = ΣW pour trouver une vitesse.',
  objectifs: [
    'Calculer Ec = ½ m v².',
    'Calculer le travail d’une force et connaître son signe.',
    'Énoncer le théorème : ΔEc = somme des travaux des forces.',
    'Trouver une vitesse avec ce théorème (chute, freinage).',
  ],
  chapterId: 'newton',
  notions: ['energie-cinetique'],
  competencyId: 'physique.newton.tec',
  sousChapitre: 'physique/newton/theoreme-energie-cinetique',
  review: 'pending',
  variantes: {
    'q-ec': ['v-ec'],
    'q-signe': ['v-signe'],
    'q-chute': ['v-chute'],
    'q-reaction': ['v-reaction'],
  },
  limite: 'Les forces sont constantes et les déplacements rectilignes ; g = 10 N/kg pour des calculs simples.',

  deroule: [
    { kind: 'explication', id: 'e-energie' },
    { kind: 'question', id: 'q-ec' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'question', id: 'q-reaction' },
    { kind: 'explication', id: 'e-theoreme' },
    { kind: 'question', id: 'q-chute' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-energie',
      titre: 'Énergie cinétique et travail',
      approches: [
        {
          titre: 'Ce que tu connais déjà',
          texte: 'Un objet qui bouge a une énergie de mouvement : l’énergie cinétique.\nEc = ½ × m × v²   (m en kg, v en m/s, Ec en joules).\n\nUne force qui agit pendant un déplacement donne ou prend de l’énergie : c’est son travail.\nW = F × d × cos α   (α : angle entre la force et le déplacement).\n• Force dans le sens du mouvement (α = 0°) : W > 0, elle donne de l’énergie (moteur).\n• Force opposée (α = 180°) : W < 0, elle en prend (frottements).\n• Force perpendiculaire (α = 90°) : W = 0 (la réaction d’un sol horizontal).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Ec : la vitesse compte au carré. Deux fois plus vite, quatre fois plus d’énergie.\n\nTravail : aide → positif ; freine → négatif ; perpendiculaire → zéro.',
        },
      ],
      exemple: { enonce: 'Ec d’une balle de 2 kg lancée à 3 m/s ?', etapes: ['v² = 3² = 9.', 'Ec = ½ × 2 × 9 = 9 J.'] },
    },
    {
      id: 'e-theoreme',
      titre: 'Le théorème : ΔEc = ΣW',
      approches: [
        {
          titre: 'L’énergie gagnée vient des travaux',
          texte: 'Tu sais calculer Ec et W. Le théorème les relie : entre deux instants, la variation d’énergie cinétique est égale à la somme des travaux des forces.\nEc(fin) − Ec(début) = ΣW\n\nExemple : une pierre de masse m tombe d’une hauteur h, sans vitesse au départ, sans frottement. Seul le poids travaille : W = m g h.\n½ m v² − 0 = m g h, donc v² = 2 g h.\nAvec h = 5 m et g = 10 : v² = 100, v = 10 m/s.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Énergie à la fin = énergie au début + ce que les forces ont donné (ou − ce qu’elles ont pris).\n\nAstuce : la masse se simplifie souvent dans les chutes.',
        },
      ],
      exemple: { enonce: 'Chute libre de h = 20 m, départ arrêté (g = 10 N/kg). Vitesse à l’arrivée ?', etapes: ['½ m v² = m g h, donc v² = 2 g h.', 'v² = 2 × 10 × 20 = 400.', 'v = √400 = 20 m/s.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: 'Ec = ½ m v².\nW = F d cos α : moteur > 0, résistant < 0, perpendiculaire = 0.\nΔEc = ΣW.\nChute sans frottement depuis l’arrêt : v = √(2 g h).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Une énergie cinétique n’est jamais négative. Si tu trouves v² < 0, un signe de travail est faux.',
        },
      ],
      exemple: { enonce: 'Freinage : 9 J d’Ec au départ, la voiture s’arrête.', etapes: ['ΔEc = 0 − 9 = −9 J.', 'Les frottements ont fait un travail de −9 J.'] },
    },
    {
      id: 'x-ec',
      titre: 'Le ½ et le carré',
      approches: [
        {
          titre: 'Ec = ½ m v²',
          texte: 'Deux pièges : oublier le ½ (on trouve le double), ou oublier le carré de v. Avec m = 2 kg et v = 3 m/s : ½ × 2 × 3² = 9 J. Sans le ½ : 18 ; sans le carré : 3.',
        },
        {
          titre: 'Méthode',
          texte: 'Calcule d’abord v², puis multiplie par m, puis divise par 2.',
        },
      ],
      exemple: { enonce: 'm = 4 kg, v = 5 m/s.', etapes: ['v² = 25.', 'Ec = ½ × 4 × 25 = 50 J.'] },
    },
    {
      id: 'x-signe',
      titre: 'Le signe du travail',
      approches: [
        {
          titre: 'Aide ou freine ?',
          texte: 'Une force qui s’oppose au mouvement (frottement, poids quand on monte) a un travail NÉGATIF : cos 180° = −1. Elle retire de l’énergie cinétique.',
        },
        {
          titre: 'Repère',
          texte: 'Demande-toi : cette force aide-t-elle le mouvement ? Oui : W > 0. Non : W < 0. Ni l’un ni l’autre (perpendiculaire) : W = 0.',
        },
      ],
      exemple: { enonce: 'Frottement de 5 N sur 10 m.', etapes: ['Il freine : α = 180°.', 'W = 5 × 10 × (−1) = −50 J.'] },
    },
  ],

  hypotheses: [
    { id: 'formule-ec', erreurId: 'physique.newton.ec-sans-demi-ou-carre', libelle: 'tu as peut-être oublié le ½ ou le carré de la vitesse dans Ec = ½ m v²', sondes: ['s-ec'], explication: 'x-ec', transferts: ['t-ec'] },
    { id: 'signe-travail', erreurId: 'physique.newton.travail-resistant-positif', libelle: 'tu as peut-être donné un travail positif à une force qui freine le mouvement', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ec',
      accompagnement: { nouveauxCas: ['v-signe', 'v-ec'] },
      enonce: 'Un chariot de 4 kg roule à 3 m/s. Quelle est son énergie cinétique, en J ?',
      format: { kind: 'nombre', attendu: '18' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ec', contexte: 'chariot' } },
      diagnostics: [{ si: { valeur: '36' }, hypotheses: ['formule-ec'] }, { si: { valeur: '6' }, hypotheses: ['formule-ec'] }],
      pourquoiFaux: [
        { si: { valeur: '36' }, texte: 'Tu as oublié le ½ : m v² = 36, mais Ec = ½ m v² = 18 J.' },
        { si: { valeur: '6' }, texte: 'Tu as oublié de mettre v au carré : v² = 9, pas 3.' },
      ],
      retourJuste: 'Oui : ½ × 4 × 9 = 18 J.',
      retourFaux: 'Ec = ½ m v² = ½ × 4 × 3² = ½ × 4 × 9 = 18 J.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-reaction', 'v-signe'] },
      enonce: 'Une luge glisse sur 20 m ; les frottements valent 15 N et s’opposent au mouvement. Quel est le travail des frottements, en J ?',
      format: { kind: 'nombre', attendu: '-300' },
      evaluation: { niveau: 'application', situation: { capacite: 'signe-travail', contexte: 'luge' } },
      indice: 'W = F × d × cos α ; la force est opposée au déplacement : α = 180°, cos 180° = −1.',
      diagnostics: [{ si: { valeur: '300' }, hypotheses: ['signe-travail'] }],
      pourquoiFaux: [{ si: { valeur: '300' }, texte: 'La bonne valeur, mais le mauvais signe : les frottements freinent, leur travail est négatif.' }],
      retourJuste: 'Oui : 15 × 20 × (−1) = −300 J.',
      retourFaux: 'W = 15 × 20 × cos 180° = −300 J : les frottements retirent de l’énergie.',
    },
    {
      id: 'q-reaction',
      accompagnement: { nouveauxCas: ['v-chute', 'v-reaction'] },
      enonce: 'Une valise roule sur un sol horizontal. Quel est le travail de la réaction du sol, perpendiculaire au déplacement ?',
      format: { kind: 'choix', choix: ['Zéro', 'Positif', 'Négatif', 'Égal au travail du poids'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'travail-perpendiculaire', contexte: 'valise' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une force perpendiculaire au déplacement ne l’aide pas : cos 90° = 0.' },
        { si: { choix: 2 }, texte: 'Elle ne freine pas non plus : elle est perpendiculaire, cos 90° = 0.' },
        { si: { choix: 3 }, texte: 'Il ne s’agit pas de comparer : la réaction est perpendiculaire au déplacement, donc son travail est nul (cos 90° = 0).' },
      ],
      retourJuste: 'Oui : cos 90° = 0, le travail est nul.',
      retourFaux: 'La réaction est perpendiculaire au déplacement : W = R × d × cos 90° = 0.',
    },
    {
      id: 'q-chute',
      accompagnement: { raisonnement: 'r-chute', guidage: ['g-v2', 'g-racine'], nouveauxCas: ['v-ec', 'v-chute'] },
      enonce: 'Une pierre tombe d’une hauteur h = 5 m, sans vitesse au départ et sans frottement (g = 10 N/kg). Quelle est sa vitesse en arrivant au sol, en m/s ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'appliquer-tec', contexte: 'chute-5m' } },
      indice: 'ΔEc = W(poids) : ½ m v² − 0 = m g h. La masse se simplifie.',
      pourquoiFaux: [
        { si: { valeur: '100' }, texte: '100, c’est v² (en m²/s²). Il reste à prendre la racine carrée.' },
        { si: { valeur: '50' }, texte: 'Tu as calculé g × h. Le théorème donne v² = 2 g h, puis v = √(2 g h).' },
      ],
      retourJuste: 'Oui : v² = 2 × 10 × 5 = 100, v = 10 m/s.',
      retourFaux: '½ m v² = m g h donne v² = 2 g h = 100, donc v = √100 = 10 m/s.',
    },

    // ─── Variantes ───
    {
      id: 'v-ec',
      accompagnement: { nouveauxCas: ['v-signe', 't-ec'] },
      enonce: 'Un cycliste et son vélo (80 kg en tout) roulent à 5 m/s. Énergie cinétique, en J ?',
      format: { kind: 'nombre', attendu: '1000' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ec', contexte: 'cycliste' } },
      diagnostics: [{ si: { valeur: '2000' }, hypotheses: ['formule-ec'] }, { si: { valeur: '200' }, hypotheses: ['formule-ec'] }],
      retourJuste: 'Oui : ½ × 80 × 25 = 1000 J.',
      retourFaux: 'Ec = ½ × 80 × 5² = ½ × 80 × 25 = 1000 J.',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-reaction', 't-signe'] },
      enonce: 'On monte un sac de 2 kg d’une hauteur de 3 m (g = 10 N/kg). Quel est le travail du poids pendant la montée, en J ?',
      format: { kind: 'nombre', attendu: '-60' },
      evaluation: { niveau: 'application', situation: { capacite: 'signe-travail', contexte: 'montee' } },
      diagnostics: [{ si: { valeur: '60' }, hypotheses: ['signe-travail'] }],
      retourJuste: 'Oui : le poids s’oppose à la montée, W = −m g h = −60 J.',
      retourFaux: 'Le poids est vers le bas, le déplacement vers le haut : W = −2 × 10 × 3 = −60 J.',
    },
    {
      id: 'v-reaction',
      accompagnement: { nouveauxCas: ['v-chute', 'v-ec'] },
      enonce: 'Une voiture roule sur une route horizontale. Quel est le travail de son poids ?',
      format: { kind: 'choix', choix: ['Zéro', 'Positif', 'Négatif', 'Il dépend de la vitesse'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'travail-perpendiculaire', contexte: 'voiture' } },
      retourJuste: 'Oui : le poids est perpendiculaire au déplacement horizontal.',
      retourFaux: 'Poids vertical, déplacement horizontal : cos 90° = 0, travail nul.',
    },
    {
      id: 'v-chute',
      accompagnement: { nouveauxCas: ['v-ec', 'v-signe'] },
      enonce: 'Un objet tombe de h = 20 m, depuis l’arrêt, sans frottement (g = 10 N/kg). Vitesse à l’arrivée, en m/s ?',
      format: { kind: 'nombre', attendu: '20' },
      evaluation: { niveau: 'application', situation: { capacite: 'appliquer-tec', contexte: 'chute-20m' } },
      retourJuste: 'Oui : v² = 400, v = 20 m/s.',
      retourFaux: 'v² = 2 g h = 2 × 10 × 20 = 400, v = 20 m/s.',
    },

    // ─── Transferts ───
    {
      id: 't-ec',
      enonce: 'Un ballon de 0,5 kg est frappé à 20 m/s. Son énergie cinétique, en J ?',
      format: { kind: 'nombre', attendu: '100' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ec', contexte: 'ballon' } },
      diagnostics: [{ si: { valeur: '200' }, hypotheses: ['formule-ec'] }, { si: { valeur: '5' }, hypotheses: ['formule-ec'] }],
      retourJuste: 'Oui : ½ × 0,5 × 400 = 100 J.',
      retourFaux: 'Ec = ½ × 0,5 × 20² = ½ × 0,5 × 400 = 100 J.',
    },
    {
      id: 't-signe',
      enonce: 'Une voiture freine sur 25 m avec une force de freinage de 4000 N. Travail de cette force, en J ?',
      format: { kind: 'nombre', attendu: '-100000' },
      evaluation: { niveau: 'application', situation: { capacite: 'signe-travail', contexte: 'freinage' } },
      diagnostics: [{ si: { valeur: '100000' }, hypotheses: ['signe-travail'] }],
      retourJuste: 'Oui : −4000 × 25 = −100 000 J.',
      retourFaux: 'La force freine : W = 4000 × 25 × (−1) = −100 000 J.',
    },

    // ─── Sondes ───
    {
      id: 's-ec',
      enonce: 'Dans Ec = ½ m v², si la vitesse double, l’énergie cinétique est :',
      format: { kind: 'choix', choix: ['multipliée par 4', 'multipliée par 2'], bonne: 0 },
      sonde: { hypothese: 'formule-ec', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : v est au carré.',
      retourFaux: 'v est au carré : (2v)² = 4v².',
    },
    {
      id: 's-signe',
      enonce: 'Le travail d’une force qui freine le mouvement est :',
      format: { kind: 'choix', choix: ['négatif', 'positif'], bonne: 0 },
      sonde: { hypothese: 'signe-travail', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle retire de l’énergie.',
      retourFaux: 'Négatif : cos 180° = −1, la force retire de l’énergie.',
    },

    // ─── Appui ───
    {
      id: 'r-chute',
      appui: 'raisonnement',
      enonce: 'Pendant la chute, quelle(s) force(s) travaille(nt), et que vaut Ec au départ ?',
      format: { kind: 'choix', choix: ['Seul le poids travaille ; Ec(départ) = 0', 'Le poids et les frottements ; Ec(départ) = 0', 'Aucune force ; Ec(départ) = m g h', 'Le poids ; Ec(départ) = m g h'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’énoncé dit « sans frottement » : seul le poids reste.' },
        { si: { choix: 2 }, texte: 'Le poids travaille pendant toute la chute ; et sans vitesse, Ec = 0 au départ.' },
        { si: { choix: 3 }, texte: 'Sans vitesse au départ, Ec = ½ m × 0² = 0.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est le point de départ : ΔEc = ½ m v² − 0, et ΣW = m g h.',
      retourFaux: 'Seul le poids travaille (W = m g h) et Ec(départ) = 0, puisque la pierre part arrêtée.',
    },
    {
      id: 'g-v2',
      appui: 'guidage',
      enonce: '½ m v² = m g h, donc v² = 2 g h. Avec g = 10 et h = 5, combien vaut v² ?',
      format: { kind: 'nombre', attendu: '100' },
      pourquoiFaux: [{ si: { valeur: '50' }, texte: 'Il y a un facteur 2 : v² = 2 × g × h = 2 × 10 × 5.' }],
      retourJuste: 'Exact : v² = 100. Il reste à trouver v.',
      retourFaux: 'v² = 2 × 10 × 5 = 100. Il reste à trouver v.',
    },
    {
      id: 'g-racine',
      appui: 'guidage',
      enonce: 'v² = 100. Combien vaut v, en m/s ?',
      format: { kind: 'nombre', attendu: '10' },
      pourquoiFaux: [{ si: { valeur: '50' }, texte: 'On ne divise pas par 2 : on cherche le nombre qui, multiplié par lui-même, donne 100.' }],
      retourJuste: 'Exact : v = √100 = 10 m/s.',
      retourFaux: '10 × 10 = 100, donc v = 10 m/s.',
    },
  ],
};

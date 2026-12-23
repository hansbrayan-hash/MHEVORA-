import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Applications des lois de Newton, sous-chapitre « chute libre, projectile dans le champ de pesanteur ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le théorème du centre d'inertie (ΣF = m a). Transition : seul le poids agit, donc a = g.
 */

export const SEANCE_PHYSIQUE_CINEMATIQUE_CHUTE: Seance = {
  id: 'seance-physique-cinematique-chute',
  titre: 'Chute libre et mouvement d’un projectile',
  subjectId: 'physique',
  objectif: 'Montrer qu’en chute libre l’accélération vaut g quelle que soit la masse, et exploiter les équations horaires d’une chute et d’un projectile.',
  objectifs: [
    'Savoir qu’en chute libre, a = g, quelle que soit la masse.',
    'Savoir que g agit même au sommet de la trajectoire.',
    'Calculer une durée de chute avec z = ½ g t².',
    'Savoir que la vitesse horizontale d’un projectile reste constante.',
  ],
  chapterId: 'cinematique',
  notions: ['projectile'],
  competencyId: 'physique.cinematique.equations',
  sousChapitre: 'physique/cinematique/chute-libre-projectile-champ-pesanteur',
  review: 'pending',
  variantes: {
    'q-masse': ['v-masse'],
    'q-sommet': ['v-sommet'],
    'q-duree': ['v-duree'],
    'q-horizontal': ['v-horizontal'],
  },
  limite: 'On prend g = 10 m/s² et on néglige l’air ; l’équation de la trajectoire se démontre sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-chute' },
    { kind: 'question', id: 'q-masse' },
    { kind: 'question', id: 'q-sommet' },
    { kind: 'question', id: 'q-duree' },
    { kind: 'explication', id: 'e-projectile' },
    { kind: 'question', id: 'q-horizontal' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-chute',
      titre: 'En chute libre, a = g',
      approches: [
        {
          titre: 'Ce que dit ΣF = m a',
          texte: 'Tu sais appliquer ΣF = m a. Un objet en chute libre ne subit que son poids (on néglige l’air) : P = m g.\n\nDonc m a = m g, et la masse se simplifie : a = g.\n\nConséquences :\n• tous les objets tombent avec la MÊME accélération, lourds ou légers ;\n• g ≈ 10 m/s², vers le bas, à chaque instant, même au sommet d’un lancer.\n\nPour un objet lâché sans vitesse, la hauteur de chute après t secondes est : h = ½ g t².',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une bille et une boule de pétanque lâchées ensemble arrivent ensemble (sans air).\n\nAprès 1 s : h = ½ × 10 × 1² = 5 m. Après 2 s : h = ½ × 10 × 4 = 20 m.',
        },
      ],
      exemple: { enonce: 'On lâche une pierre d’un pont de 45 m. Durée de chute (g = 10 m/s²) ?', etapes: ['h = ½ g t², donc 45 = 5 t².', 't² = 9.', 't = 3 s.'] },
    },
    {
      id: 'e-projectile',
      titre: 'Le projectile : deux mouvements à la fois',
      approches: [
        {
          titre: 'Séparer horizontal et vertical',
          texte: 'Tu as vu que l’accélération est g, verticale. Il n’y a donc AUCUNE accélération horizontale.\n\nPour une balle lancée avec une vitesse horizontale v₀ :\n• horizontalement : vitesse constante, x = v₀ × t ;\n• verticalement : chute libre, z = h − ½ g t².\n\nLe mélange des deux donne une trajectoire en forme de parabole.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La balle avance à vitesse constante et, en même temps, tombe comme si on l’avait lâchée.\n\nUne balle lancée horizontalement et une balle lâchée de la même hauteur touchent le sol en même temps.',
        },
      ],
      exemple: { enonce: 'Balle lancée horizontalement à 4 m/s ; elle tombe pendant 2 s. Distance horizontale ?', etapes: ['Horizontalement, la vitesse reste 4 m/s.', 'x = v₀ × t = 4 × 2 = 8 m.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les équations',
          texte: 'Chute libre : a = g vers le bas, pour toute masse, à tout instant.\n\nLâché sans vitesse : h = ½ g t².\n\nProjectile : x = v₀ t (uniforme), z = h − ½ g t² (chute) ; trajectoire parabolique.',
        },
        {
          titre: 'Se vérifier',
          texte: 'La durée de chute ne dépend que de la hauteur (et de g), pas de la masse ni de la vitesse horizontale.',
        },
      ],
      exemple: { enonce: 'Hauteur 5 m.', etapes: ['5 = 5 t², t = 1 s.'] },
    },
    {
      id: 'x-masse',
      titre: 'La masse ne change pas la chute',
      approches: [
        {
          titre: 'La masse se simplifie',
          texte: 'Un objet deux fois plus lourd a un poids deux fois plus grand, mais il est aussi deux fois plus difficile à accélérer. Au total : a = P / m = m g / m = g, la même pour tous.\n\nDans la vie courante, c’est l’AIR qui freine la plume, pas sa faible masse.',
        },
        {
          titre: 'Expérience',
          texte: 'Dans un tube vidé de son air, une plume et une bille tombent exactement ensemble.',
        },
      ],
      exemple: { enonce: 'Balles de 1 kg et de 5 kg lâchées de 20 m, sans air.', etapes: ['a = g pour les deux.', 'Elles arrivent en même temps, après 2 s.'] },
    },
    {
      id: 'x-sommet',
      titre: 'Au sommet, l’accélération n’est pas nulle',
      approches: [
        {
          titre: 'Vitesse nulle ≠ accélération nulle',
          texte: 'Au sommet d’un lancer vertical, la vitesse est nulle un instant. Mais le poids agit toujours : a = g vers le bas. C’est justement cette accélération qui fait redescendre la balle.',
        },
        {
          titre: 'Repère',
          texte: 'Si l’accélération était nulle au sommet, la balle resterait suspendue en l’air.',
        },
      ],
      exemple: { enonce: 'Balle lancée vers le haut, au sommet.', etapes: ['v = 0.', 'a = g = 10 m/s², vers le bas.'] },
    },
  ],

  hypotheses: [
    { id: 'lourd-plus-vite', erreurId: 'physique.cinematique.chute-depend-masse', libelle: 'tu penses peut-être qu’un objet plus lourd tombe plus vite, en l’absence d’air', sondes: ['s-masse'], explication: 'x-masse', transferts: ['t-masse'] },
    { id: 'sommet-nul', erreurId: 'physique.cinematique.acceleration-nulle-sommet', libelle: 'tu as peut-être confondu vitesse nulle et accélération nulle au sommet de la trajectoire', sondes: ['s-sommet'], explication: 'x-sommet', transferts: ['t-sommet'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-masse',
      accompagnement: { nouveauxCas: ['v-sommet', 'v-masse'] },
      enonce: 'On lâche en même temps, de la même hauteur et sans air, une bille de 10 g et une boule de 1 kg. Laquelle touche le sol en premier ?',
      format: { kind: 'choix', choix: ['Elles arrivent en même temps', 'La boule de 1 kg', 'La bille de 10 g', 'Cela dépend de la hauteur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-masse', contexte: 'bille-boule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lourd-plus-vite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Plus lourde, la boule a un poids plus grand, mais elle est aussi plus dure à accélérer : a = m g / m = g pour les deux.' },
        { si: { choix: 2 }, texte: 'Sans air, rien ne freine la bille plus que la boule : même accélération g.' },
        { si: { choix: 3 }, texte: 'La hauteur change la durée, mais elle est la même pour les deux objets.' },
      ],
      retourJuste: 'Oui : a = g pour les deux, la masse se simplifie.',
      retourFaux: 'Sans air, a = g pour tout objet : elles arrivent ensemble.',
    },
    {
      id: 'q-sommet',
      accompagnement: { nouveauxCas: ['v-duree', 'v-sommet'] },
      enonce: 'Une balle est lancée verticalement vers le haut. Au sommet de sa trajectoire, que vaut son accélération (g = 10 m/s²) ?',
      format: { kind: 'choix', choix: ['10 m/s², vers le bas', 'Zéro, puisque la balle s’arrête', '10 m/s², vers le haut', 'Elle change de sens à cet instant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acceleration-sommet', contexte: 'lancer-vertical' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sommet-nul'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est la VITESSE qui est nulle au sommet. Le poids agit toujours : a = g vers le bas.' },
        { si: { choix: 2 }, texte: 'Le poids est toujours vers le bas : l’accélération aussi.' },
        { si: { choix: 3 }, texte: 'C’est la vitesse qui change de sens. L’accélération reste g vers le bas tout le long.' },
      ],
      retourJuste: 'Oui : seul le poids agit, a = g vers le bas, même au sommet.',
      retourFaux: 'Au sommet, v = 0 mais le poids agit toujours : a = 10 m/s² vers le bas.',
    },
    {
      id: 'q-duree',
      accompagnement: { raisonnement: 'r-duree', guidage: ['g-t2', 'g-t'], nouveauxCas: ['v-horizontal', 'v-duree'] },
      enonce: 'On lâche une pierre sans vitesse du haut d’un mur de 20 m (g = 10 m/s², sans air). Combien de temps dure la chute, en s ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'duree-chute', contexte: '20m' } },
      indice: 'h = ½ g t², donc 20 = 5 t².',
      pourquoiFaux: [
        { si: { valeur: '4' }, texte: '4, c’est t². Il reste à prendre la racine : t = √4.' },
        { si: { valeur: '200' }, texte: 'Tu as multiplié la hauteur par g. On cherche t dans h = ½ g t².' },
      ],
      retourJuste: 'Oui : 20 = 5 t², t² = 4, t = 2 s.',
      retourFaux: 'h = ½ g t² : 20 = 5 t², donc t² = 4 et t = 2 s.',
    },
    {
      id: 'q-horizontal',
      accompagnement: { nouveauxCas: ['v-masse', 'v-horizontal'] },
      enonce: 'Une balle roule hors d’une table à 3 m/s, horizontalement. Elle met 0,5 s pour toucher le sol. À quelle distance horizontale du bord tombe-t-elle, en m ?',
      format: { kind: 'nombre', attendu: '1.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'portee-horizontale', contexte: 'table' } },
      indice: 'Horizontalement, aucune force : la vitesse reste 3 m/s.',
      retourJuste: 'Oui : x = 3 × 0,5 = 1,5 m.',
      retourFaux: 'La vitesse horizontale reste 3 m/s : x = v₀ × t = 3 × 0,5 = 1,5 m.',
    },

    // ─── Variantes ───
    {
      id: 'v-masse',
      accompagnement: { nouveauxCas: ['v-sommet', 't-masse'] },
      enonce: 'Dans un tube où l’on a fait le vide, on lâche une plume et une bille en même temps. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['Elles tombent exactement ensemble', 'La bille arrive bien avant', 'La plume flotte', 'La plume arrive avant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-masse', contexte: 'tube-vide' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lourd-plus-vite'] }],
      retourJuste: 'Oui : sans air, a = g pour les deux.',
      retourFaux: 'Sans air, rien ne freine la plume : même accélération g, elles tombent ensemble.',
    },
    {
      id: 'v-sommet',
      accompagnement: { nouveauxCas: ['v-duree', 't-sommet'] },
      enonce: 'Un ballon lancé en l’air redescend. Pendant toute la montée et toute la descente, son accélération est :',
      format: { kind: 'choix', choix: ['toujours g, vers le bas', 'vers le haut à la montée, vers le bas à la descente', 'nulle au sommet seulement', 'de plus en plus grande'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acceleration-sommet', contexte: 'ballon' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['sommet-nul'] }],
      retourJuste: 'Oui : seul le poids agit, toujours vers le bas.',
      retourFaux: 'Seul le poids agit, du début à la fin : a = g vers le bas.',
    },
    {
      id: 'v-duree',
      accompagnement: { nouveauxCas: ['v-horizontal', 'v-masse'] },
      enonce: 'Une pierre est lâchée d’un pont de 45 m (g = 10 m/s²). Durée de chute, en s ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'duree-chute', contexte: '45m' } },
      retourJuste: 'Oui : 45 = 5 t², t² = 9, t = 3 s.',
      retourFaux: '45 = 5 t², t² = 9, t = 3 s.',
    },
    {
      id: 'v-horizontal',
      accompagnement: { nouveauxCas: ['v-masse', 'v-duree'] },
      enonce: 'Un colis est lâché d’un avion volant horizontalement à 50 m/s ; il tombe pendant 4 s. Quelle distance horizontale parcourt-il pendant sa chute (sans air), en m ?',
      format: { kind: 'nombre', attendu: '200' },
      evaluation: { niveau: 'application', situation: { capacite: 'portee-horizontale', contexte: 'avion' } },
      retourJuste: 'Oui : 50 × 4 = 200 m.',
      retourFaux: 'Il garde la vitesse horizontale de l’avion : x = 50 × 4 = 200 m.',
    },

    // ─── Transferts ───
    {
      id: 't-masse',
      enonce: 'Sur la Lune (pas d’air), un astronaute lâche un marteau et une plume. Lequel arrive au sol en premier ?',
      format: { kind: 'choix', choix: ['Ils arrivent ensemble', 'Le marteau', 'La plume', 'Aucun : ils flottent'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-masse', contexte: 'lune' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lourd-plus-vite'] }],
      retourJuste: 'Oui : même accélération, celle de la pesanteur lunaire.',
      retourFaux: 'Sans air, la masse ne compte pas : ils arrivent ensemble.',
    },
    {
      id: 't-sommet',
      enonce: 'Une balle lancée en oblique passe par le sommet de sa parabole. À cet instant, son accélération vaut (g = 10 m/s²) :',
      format: { kind: 'choix', choix: ['10 m/s² vers le bas', '0', '10 m/s² horizontale', 'elle dépend de la vitesse'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acceleration-sommet', contexte: 'parabole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sommet-nul'] }],
      retourJuste: 'Oui : g, vers le bas, partout sur la trajectoire.',
      retourFaux: 'Seul le poids agit : a = g vers le bas, au sommet comme ailleurs.',
    },

    // ─── Sondes ───
    {
      id: 's-masse',
      enonce: 'En chute libre, l’accélération d’un objet dépend-elle de sa masse ?',
      format: { kind: 'choix', choix: ['Non : a = g pour tous', 'Oui : plus lourd, plus rapide'], bonne: 0 },
      sonde: { hypothese: 'lourd-plus-vite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : la masse se simplifie.',
      retourFaux: 'Non : m a = m g, donc a = g.',
    },
    {
      id: 's-sommet',
      enonce: 'Au sommet d’un lancer vertical, laquelle est nulle ?',
      format: { kind: 'choix', choix: ['la vitesse', 'l’accélération'], bonne: 0 },
      sonde: { hypothese: 'sommet-nul', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : la vitesse, un instant ; l’accélération reste g.',
      retourFaux: 'La vitesse est nulle ; l’accélération reste g vers le bas.',
    },

    // ─── Appui ───
    {
      id: 'r-duree',
      appui: 'raisonnement',
      enonce: 'Quelle relation relie la hauteur de chute h et la durée t, pour un objet lâché sans vitesse ?',
      format: { kind: 'choix', choix: ['h = ½ g t²', 'h = g t', 'h = g / t', 'h = ½ g t'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'g t, c’est la vitesse après t secondes, pas la hauteur.' },
        { si: { choix: 2 }, texte: 'La hauteur augmente avec le temps : t n’est pas au dénominateur.' },
        { si: { choix: 3 }, texte: 'Le temps est au carré : en chute libre, la distance grandit de plus en plus vite.' },
      ],
      retourJuste: 'Exact. Pourquoi : a = g constante ; en intégrant deux fois depuis le repos, on obtient h = ½ g t².',
      retourFaux: 'h = ½ g t² (accélération constante g, départ au repos).',
    },
    {
      id: 'g-t2',
      appui: 'guidage',
      enonce: '20 = ½ × 10 × t², c’est-à-dire 20 = 5 t². Combien vaut t² ?',
      format: { kind: 'nombre', attendu: '4' },
      pourquoiFaux: [{ si: { valeur: '100' }, texte: 'On divise 20 par 5, on ne multiplie pas.' }],
      retourJuste: 'Exact : t² = 4. Il reste la racine.',
      retourFaux: 't² = 20 / 5 = 4. Il reste la racine.',
    },
    {
      id: 'g-t',
      appui: 'guidage',
      enonce: 't² = 4. Combien vaut t, en s ?',
      format: { kind: 'nombre', attendu: '2' },
      pourquoiFaux: [{ si: { valeur: '16' }, texte: '16, c’est 4². On cherche le nombre qui, au carré, donne 4.' }],
      retourJuste: 'Exact : t = 2 s.',
      retourFaux: '2 × 2 = 4, donc t = 2 s.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Interactions fondamentales et champs, sous-chapitre « champ magnétique (loi de Laplace, force de
 * Lorentz) ». CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'aimant et la boussole ; puis F = q E (séance précédente) pour contraster avec Lorentz.
 */

export const SEANCE_PHYSIQUE_CHAMPS_MAGNETIQUE: Seance = {
  id: 'seance-physique-champs-magnetique',
  titre: 'Le champ magnétique : forces de Laplace et de Lorentz',
  subjectId: 'physique',
  objectif: 'Calculer la force de Laplace sur un conducteur et la force de Lorentz sur une particule, et comprendre que la force de Lorentz ne change pas la valeur de la vitesse.',
  objectifs: [
    'Savoir qu’un champ magnétique B se mesure en tesla (T).',
    'Calculer la force de Laplace F = I L B |sin α|.',
    'Calculer la force de Lorentz F = |q| v B |sin α|.',
    'Savoir que la force de Lorentz change la direction de la vitesse, pas sa valeur.',
  ],
  chapterId: 'champs',
  notions: ['champ-magnetique'],
  competencyId: 'physique.champs.particule',
  sousChapitre: 'physique/champs/champ-magnetique',
  review: 'pending',
  variantes: {
    'q-unites': ['v-unites'],
    'q-laplace': ['v-laplace'],
    'q-parallele': ['v-parallele'],
    'q-lorentz': ['v-lorentz'],
    'q-vitesse': ['v-vitesse'],
  },
  limite: 'Le sens des forces (règle de la main droite, produit vectoriel) se travaille sur papier ; la séance évalue les intensités et le rôle de l’angle.',

  deroule: [
    { kind: 'explication', id: 'e-laplace' },
    { kind: 'question', id: 'q-unites' },
    { kind: 'question', id: 'q-laplace' },
    { kind: 'question', id: 'q-parallele' },
    { kind: 'explication', id: 'e-lorentz' },
    { kind: 'question', id: 'q-lorentz' },
    { kind: 'question', id: 'q-vitesse' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-laplace',
      titre: 'Un courant dans un champ magnétique',
      approches: [
        {
          titre: 'De l’aimant à la force de Laplace',
          texte: 'Tu connais l’aimant et la boussole : un aimant crée autour de lui un champ magnétique B, qui oriente l’aiguille. B se mesure en tesla (T).\n\nUn fil parcouru par un courant I, placé dans ce champ, est poussé : c’est la force de Laplace. Pour une longueur L de fil :\nF = I × L × B × |sin α|\nα est l’angle entre le fil et B.\n\nSi le fil est perpendiculaire à B : sin 90° = 1, la force est maximale. S’il est parallèle à B : sin 0° = 0, il n’y a aucune force.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plus de courant, plus de longueur, plus de champ : plus de force.\n\nL’angle compte : fil en travers du champ → force maximale ; fil le long du champ → force nulle.\n\nToujours L en mètres.',
        },
      ],
      exemple: { enonce: 'Tige de 10 cm, I = 5 A, B = 0,02 T, perpendiculaire au champ.', etapes: ['L = 10 cm = 0,10 m ; sin 90° = 1.', 'F = 5 × 0,10 × 0,02 × 1 = 0,01 N.'] },
    },
    {
      id: 'e-lorentz',
      titre: 'Une particule chargée dans un champ magnétique',
      approches: [
        {
          titre: 'La force de Lorentz',
          texte: 'Un courant, c’est des charges qui bougent. Donc une seule particule chargée, de charge q et de vitesse v, est aussi poussée par B :\nF = |q| × v × B × |sin α|  (α : angle entre v et B).\n\nDifférence avec le champ électrique (F = q E) : ici, la force n’existe que si la particule BOUGE, et elle est toujours PERPENDICULAIRE à la vitesse.\n\nConséquence : elle ne fait pas accélérer ni ralentir la particule. Elle change seulement la DIRECTION de sa vitesse : la particule tourne.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La force de Lorentz est comme une ficelle qui fait tourner une pierre : la pierre change de direction, mais va toujours aussi vite.',
        },
      ],
      exemple: { enonce: 'Électron (|q| = 1,6 × 10⁻¹⁹ C), v = 2 × 10⁶ m/s, B = 0,5 T, v perpendiculaire à B.', etapes: ['F = 1,6 × 10⁻¹⁹ × 2 × 10⁶ × 0,5 × 1.', '1,6 × 2 × 0,5 = 1,6 et 10⁻¹⁹ × 10⁶ = 10⁻¹³.', 'F = 1,6 × 10⁻¹³ N.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les deux forces',
          texte: 'Laplace (fil) : F = I L B |sin α|.\nLorentz (particule) : F = |q| v B |sin α|.\n\nα = 90° : force maximale ; α = 0° : force nulle.\n\nLa force de Lorentz est perpendiculaire à la vitesse : elle courbe la trajectoire sans changer la valeur de la vitesse.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Unités : I en A, L en m, B en T, v en m/s, q en C, F en N.',
        },
      ],
      exemple: { enonce: 'Un fil parallèle aux lignes de champ.', etapes: ['α = 0°, sin 0° = 0.', 'F = 0 : le fil n’est pas poussé.'] },
    },
    {
      id: 'x-angle',
      titre: 'Le rôle de l’angle',
      approches: [
        {
          titre: 'sin α dans la formule',
          texte: 'F = I L B |sin α|. Si le fil est parallèle à B, α = 0° et sin 0° = 0 : la force est NULLE, même avec un fort courant.\n\nOublier sin α, c’est croire que le fil est toujours perpendiculaire au champ.',
        },
        {
          titre: 'Repère',
          texte: 'En travers du champ : force maximale. Le long du champ : aucune force.',
        },
      ],
      exemple: { enonce: 'I = 3 A, L = 0,2 m, B = 0,1 T, fil parallèle à B.', etapes: ['sin 0° = 0.', 'F = 0 N.'] },
    },
    {
      id: 'x-vitesse',
      titre: 'Lorentz ne change pas la valeur de la vitesse',
      approches: [
        {
          titre: 'Force perpendiculaire',
          texte: 'Une force fait accélérer seulement si elle a une composante dans le sens du mouvement. La force de Lorentz est toujours perpendiculaire à la vitesse : elle ne pousse ni en avant, ni en arrière. La valeur de la vitesse reste constante ; seule la direction change.',
        },
        {
          titre: 'Image',
          texte: 'Une voiture qui tourne à vitesse constante dans un rond-point : la direction change, le compteur ne bouge pas.',
        },
      ],
      exemple: { enonce: 'Un proton entre à 10⁶ m/s dans un champ B uniforme, perpendiculaire.', etapes: ['Il décrit un cercle.', 'Sa vitesse reste 10⁶ m/s tout le long.'] },
    },
  ],

  hypotheses: [
    { id: 'angle-oublie', erreurId: 'physique.champs.laplace-sans-angle', libelle: 'tu as peut-être oublié le facteur sin α, qui annule la force quand le fil ou la vitesse est parallèle au champ', sondes: ['s-angle'], explication: 'x-angle', transferts: ['t-parallele'] },
    { id: 'lorentz-accelere', erreurId: 'physique.champs.lorentz-change-vitesse', libelle: 'tu penses peut-être que la force de Lorentz fait varier la valeur de la vitesse, alors qu’elle ne change que sa direction', sondes: ['s-vitesse'], explication: 'x-vitesse', transferts: ['t-vitesse'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-unites',
      accompagnement: { nouveauxCas: ['v-laplace', 'v-unites'] },
      enonce: 'Associe chaque grandeur à son unité.',
      format: {
        kind: 'classement',
        elements: ['le champ magnétique B', 'l’intensité du courant I', 'la force de Laplace F', 'la charge q'],
        categories: [{ id: 'T', label: 'tesla (T)' }, { id: 'A', label: 'ampère (A)' }, { id: 'N', label: 'newton (N)' }, { id: 'C', label: 'coulomb (C)' }],
        attendu: ['T', 'A', 'N', 'C'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'unites-magnetisme', contexte: 'grandeurs' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'N' }, texte: 'B est un champ, pas une force : il se mesure en tesla.' },
        { si: { element: 2, categorie: 'T' }, texte: 'Toute force se mesure en newtons, la force de Laplace aussi.' },
        { si: { element: 3, categorie: 'A' }, texte: 'L’ampère mesure un courant (des charges par seconde) ; une charge se mesure en coulombs.' },
      ],
      retourJuste: 'Oui : B en T, I en A, F en N, q en C.',
      retourFaux: 'B en tesla, I en ampères, F en newtons, q en coulombs.',
    },
    {
      id: 'q-laplace',
      accompagnement: { nouveauxCas: ['v-parallele', 'v-laplace'] },
      enonce: 'Une tige de 20 cm, parcourue par I = 5 A, est perpendiculaire à un champ B = 0,1 T. Calcule la force de Laplace, en N.',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-laplace', contexte: 'tige' } },
      indice: 'F = I × L × B × sin 90°, avec L en mètres (20 cm = 0,20 m) et sin 90° = 1.',
      pourquoiFaux: [{ si: { valeur: '10' }, texte: 'Tu as pris L = 20 (des centimètres). Dans la formule, L est en mètres : 0,20 m.' }],
      retourJuste: 'Oui : 5 × 0,20 × 0,1 × 1 = 0,1 N.',
      retourFaux: 'F = I L B sin 90° = 5 × 0,20 × 0,1 × 1 = 0,1 N.',
    },
    {
      id: 'q-parallele',
      accompagnement: { raisonnement: 'r-parallele', guidage: ['g-sinus'], nouveauxCas: ['v-lorentz', 'v-parallele'] },
      enonce: 'La même tige (I = 5 A, L = 0,20 m, B = 0,1 T) est maintenant placée PARALLÈLE au champ. Quelle est la force de Laplace, en N ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-angle', contexte: 'tige-parallele' } },
      diagnostics: [{ si: { valeur: '0.1' }, hypotheses: ['angle-oublie'] }],
      pourquoiFaux: [{ si: { valeur: '0.1' }, texte: 'Tu as gardé la force maximale. Quand le fil est parallèle à B, α = 0° et sin 0° = 0.' }],
      retourJuste: 'Oui : sin 0° = 0, donc aucune force.',
      retourFaux: 'Fil parallèle au champ : α = 0°, sin 0° = 0, donc F = 0 N.',
    },
    {
      id: 'q-lorentz',
      accompagnement: { nouveauxCas: ['v-vitesse', 'v-lorentz'] },
      enonce: 'Un électron (|q| = 1,6 × 10⁻¹⁹ C) entre à v = 2 × 10⁶ m/s, perpendiculairement à un champ B = 0,5 T. F = ? × 10⁻¹³ N. Donne le nombre.',
      format: { kind: 'nombre', attendu: '1.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-lorentz', contexte: 'electron' } },
      indice: 'F = |q| × v × B : multiplie 1,6 × 2 × 0,5, puis les puissances de 10.',
      retourJuste: 'Oui : 1,6 × 2 × 0,5 = 1,6 et 10⁻¹⁹ × 10⁶ = 10⁻¹³.',
      retourFaux: 'F = 1,6 × 10⁻¹⁹ × 2 × 10⁶ × 0,5 = 1,6 × 10⁻¹³ N.',
    },
    {
      id: 'q-vitesse',
      accompagnement: { nouveauxCas: ['v-unites', 'v-vitesse'] },
      enonce: 'Un proton se déplace dans un champ magnétique uniforme et ne subit que la force de Lorentz. Que devient la valeur de sa vitesse ?',
      format: { kind: 'choix', choix: ['Elle reste constante ; seule la direction change', 'Elle augmente', 'Elle diminue jusqu’à zéro', 'Elle augmente puis diminue'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-lorentz', contexte: 'proton' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lorentz-accelere'] }, { si: { choix: 2 }, hypotheses: ['lorentz-accelere'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Pour accélérer, il faudrait une force dans le sens du mouvement. La force de Lorentz est perpendiculaire à la vitesse.' },
        { si: { choix: 2 }, texte: 'Pour freiner, il faudrait une force opposée au mouvement. Or Lorentz est toujours perpendiculaire à v.' },
        { si: { choix: 3 }, texte: 'Aucune phase d’accélération : la force reste perpendiculaire à la vitesse tout le temps.' },
      ],
      retourJuste: 'Oui : la force est perpendiculaire à v ; la particule tourne à vitesse constante.',
      retourFaux: 'La force de Lorentz est toujours perpendiculaire à la vitesse : la valeur de la vitesse ne change pas, seule sa direction change.',
    },

    // ─── Variantes ───
    {
      id: 'v-unites',
      accompagnement: { nouveauxCas: ['v-laplace', 'v-vitesse'] },
      enonce: 'Associe chaque grandeur à son unité.',
      format: {
        kind: 'classement',
        elements: ['la vitesse v', 'la longueur L du fil', 'la force de Lorentz F'],
        categories: [{ id: 'ms', label: 'm/s' }, { id: 'm', label: 'mètre (m)' }, { id: 'N', label: 'newton (N)' }],
        attendu: ['ms', 'm', 'N'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'unites-magnetisme', contexte: 'lorentz' } },
      retourJuste: 'Oui : v en m/s, L en m, F en N.',
      retourFaux: 'v en m/s, L en mètres, F en newtons.',
    },
    {
      id: 'v-laplace',
      accompagnement: { nouveauxCas: ['v-parallele', 'v-lorentz'] },
      enonce: 'Un fil de 50 cm, parcouru par I = 2 A, est perpendiculaire à B = 0,04 T. Calcule la force de Laplace, en N.',
      format: { kind: 'nombre', attendu: '0.04' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-laplace', contexte: 'fil' } },
      retourJuste: 'Oui : 2 × 0,50 × 0,04 = 0,04 N.',
      retourFaux: 'F = 2 × 0,50 × 0,04 × 1 = 0,04 N.',
    },
    {
      id: 'v-parallele',
      accompagnement: { nouveauxCas: ['v-lorentz', 't-parallele'] },
      enonce: 'Un électron se déplace exactement dans la direction des lignes de champ B. Quelle force de Lorentz subit-il, en N ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-angle', contexte: 'electron-parallele' } },
      retourJuste: 'Oui : v parallèle à B, sin 0° = 0.',
      retourFaux: 'v parallèle à B : α = 0°, sin 0° = 0, donc aucune force.',
    },
    {
      id: 'v-lorentz',
      accompagnement: { nouveauxCas: ['v-vitesse', 'v-laplace'] },
      enonce: 'Un proton (q = 1,6 × 10⁻¹⁹ C) entre à v = 5 × 10⁵ m/s, perpendiculairement à B = 0,2 T. F = ? × 10⁻¹⁴ N. Donne le nombre.',
      format: { kind: 'nombre', attendu: '1.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-lorentz', contexte: 'proton' } },
      retourJuste: 'Oui : 1,6 × 5 × 0,2 = 1,6 et 10⁻¹⁹ × 10⁵ = 10⁻¹⁴.',
      retourFaux: 'F = 1,6 × 10⁻¹⁹ × 5 × 10⁵ × 0,2 = 1,6 × 10⁻¹⁴ N.',
    },
    {
      id: 'v-vitesse',
      accompagnement: { nouveauxCas: ['v-unites', 't-vitesse'] },
      enonce: 'Pourquoi la force de Lorentz ne change-t-elle pas la valeur de la vitesse ?',
      format: { kind: 'choix', choix: ['Parce qu’elle est toujours perpendiculaire à la vitesse', 'Parce qu’elle est trop faible', 'Parce qu’elle est parallèle à la vitesse', 'Parce que la charge est trop petite'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-lorentz', contexte: 'justification' } },
      retourJuste: 'Oui : perpendiculaire, elle ne pousse ni en avant ni en arrière.',
      retourFaux: 'Elle est toujours perpendiculaire à v : elle ne fait que courber la trajectoire.',
    },

    // ─── Transferts ───
    {
      id: 't-parallele',
      enonce: 'Dans un moteur, une portion de fil est alignée avec le champ B (I = 4 A, L = 0,1 m, B = 0,5 T). Quelle force de Laplace subit cette portion, en N ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-angle', contexte: 'moteur' } },
      diagnostics: [{ si: { valeur: '0.2' }, hypotheses: ['angle-oublie'] }],
      retourJuste: 'Oui : alignée avec B, sin 0° = 0.',
      retourFaux: 'Portion parallèle à B : sin 0° = 0, donc F = 0 N.',
    },
    {
      id: 't-vitesse',
      enonce: 'Un électron décrit un cercle dans un champ magnétique uniforme, à 3 × 10⁶ m/s au départ. Quelle est sa vitesse après un demi-tour, en 10⁶ m/s ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-lorentz', contexte: 'cercle' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['lorentz-accelere'] }],
      retourJuste: 'Oui : toujours 3 × 10⁶ m/s.',
      retourFaux: 'La force de Lorentz ne change pas la valeur de la vitesse : toujours 3 × 10⁶ m/s.',
    },

    // ─── Sondes ───
    {
      id: 's-angle',
      enonce: 'Un fil parallèle au champ B, parcouru par un courant, subit une force de Laplace :',
      format: { kind: 'choix', choix: ['nulle', 'maximale'], bonne: 0 },
      sonde: { hypothese: 'angle-oublie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : sin 0° = 0.',
      retourFaux: 'Parallèle au champ : sin 0° = 0, force nulle.',
    },
    {
      id: 's-vitesse',
      enonce: 'La force de Lorentz est, par rapport à la vitesse :',
      format: { kind: 'choix', choix: ['toujours perpendiculaire', 'dans le même sens'], bonne: 0 },
      sonde: { hypothese: 'lorentz-accelere', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle courbe sans accélérer.',
      retourFaux: 'Elle est toujours perpendiculaire à la vitesse : elle courbe la trajectoire sans accélérer.',
    },

    // ─── Appui ───
    {
      id: 'r-parallele',
      appui: 'raisonnement',
      enonce: 'Le fil est parallèle au champ. Quel est l’angle α entre le fil et B ?',
      format: { kind: 'choix', choix: ['0°', '90°', '45°', '180° ou 90°, au choix'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle-oublie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '90°, c’est quand le fil traverse le champ (perpendiculaire). Parallèle veut dire même direction : 0°.' },
        { si: { choix: 2 }, texte: 'Parallèle : le fil et le champ ont la même direction, l’angle entre eux est nul.' },
        { si: { choix: 3 }, texte: 'Parallèle et perpendiculaire sont des cas opposés : 0° et 90°.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est utile : F = I L B |sin α| ; il suffit de connaître sin 0°.',
      retourFaux: 'Parallèle = même direction : α = 0°. Il reste à calculer sin 0°.',
    },
    {
      id: 'g-sinus',
      appui: 'guidage',
      enonce: 'Combien vaut sin 0° ?',
      format: { kind: 'nombre', attendu: '0' },
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'C’est sin 90° qui vaut 1. sin 0° = 0.' }],
      retourJuste: 'Exact : sin 0° = 0. Donc F = 5 × 0,20 × 0,1 × 0 = 0 N.',
      retourFaux: 'sin 0° = 0 (et sin 90° = 1). Donc F = 5 × 0,20 × 0,1 × 0 = 0 N.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Ondes, sous-chapitre « diffraction ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la longueur d'onde λ = v / f (séance précédente).
 */

export const SEANCE_PHYSIQUE_ONDES_DIFFRACTION: Seance = {
  id: 'seance-physique-ondes-diffraction',
  titre: 'La diffraction',
  subjectId: 'physique',
  objectif: 'Savoir qu’une onde est diffractée par une ouverture ou un obstacle de taille comparable ou inférieure à λ, que la longueur d’onde ne change pas, et utiliser θ = λ / a.',
  objectifs: [
    'Décrire la diffraction d’une onde par une ouverture.',
    'Savoir quand la diffraction est marquée (a ≤ λ environ).',
    'Savoir que la diffraction ne change ni la fréquence ni la longueur d’onde.',
    'Utiliser l’écart angulaire θ = λ / a.',
  ],
  chapterId: 'ondes',
  notions: ['ondes'],
  competencyId: 'physique.ondes.interferences',
  sousChapitre: 'physique/ondes/diffraction',
  review: 'pending',
  variantes: {
    'q-condition': ['v-condition'],
    'q-conserve': ['v-conserve'],
    'q-angle': ['v-angle'],
    'q-taille': ['v-taille'],
  },
  limite: 'Diffraction par une fente ; les petits angles sont exprimés en radians.',

  deroule: [
    { kind: 'explication', id: 'e-diffraction' },
    { kind: 'question', id: 'q-condition' },
    { kind: 'question', id: 'q-conserve' },
    { kind: 'explication', id: 'e-angle' },
    { kind: 'question', id: 'q-angle' },
    { kind: 'question', id: 'q-taille' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-diffraction',
      titre: 'L’onde contourne les obstacles',
      approches: [
        {
          titre: 'Quand l’ouverture est petite',
          texte: 'Tu connais la longueur d’onde λ. Quand une onde passe par une ouverture de largeur a, elle s’étale derrière : c’est la diffraction.\n\nLa diffraction est nette quand a est du même ordre que λ, ou plus petite. Si a est beaucoup plus grande que λ, l’onde passe presque sans s’étaler.\n\nLa diffraction ne change ni la fréquence, ni la vitesse, ni donc la longueur d’onde : seule la direction de propagation s’élargit.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Tu entends quelqu’un parler derrière une porte entrouverte : le son (λ ≈ 1 m) contourne l’ouverture. La lumière (λ ≈ 0,5 µm) ne le fait que par des fentes très fines.',
        },
      ],
      exemple: { enonce: 'Vagues de λ = 2 m arrivant sur l’entrée d’un port large de 1,5 m.', etapes: ['a est inférieure à λ.', 'Diffraction très marquée : les vagues s’étalent dans tout le port.'] },
    },
    {
      id: 'e-angle',
      titre: 'L’écart angulaire',
      approches: [
        {
          titre: 'θ = λ / a',
          texte: 'Tu as vu que la diffraction dépend de a et de λ. Pour une fente, l’onde s’étale dans un cône dont le demi-angle (en radians) vaut :\nθ = λ / a\n\nPlus la fente est fine, plus θ est grand : la tache est plus large. Plus λ est grande, plus θ est grand.\n\nSur un écran à la distance D, la largeur de la tache centrale vaut environ L = 2 D θ = 2 λ D / a.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Laser : λ = 600 nm = 6 × 10⁻⁷ m, fente a = 0,1 mm = 10⁻⁴ m.\nθ = 6 × 10⁻⁷ / 10⁻⁴ = 6 × 10⁻³ rad.',
        },
      ],
      exemple: { enonce: 'λ = 500 nm, a = 50 µm. θ ?', etapes: ['λ = 5 × 10⁻⁷ m, a = 5 × 10⁻⁵ m.', 'θ = 10⁻² rad.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Diffraction : l’onde s’étale après une ouverture ou un obstacle.\nMarquée si a ≤ λ (environ).\nλ, f et v ne changent pas.\nθ = λ / a ; tache centrale L ≈ 2 λ D / a.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Fente plus fine → tache plus large (a est au dénominateur).',
        },
      ],
      exemple: { enonce: 'On divise a par 2.', etapes: ['θ double.'] },
    },
    {
      id: 'x-conserve',
      titre: 'La longueur d’onde ne change pas',
      approches: [
        {
          titre: 'Même fréquence, même milieu',
          texte: 'La fréquence est imposée par la source, et la vitesse par le milieu. Après la fente, ni l’une ni l’autre ne changent : λ = v / f reste la même. Seule la DIRECTION de propagation s’élargit.',
        },
        {
          titre: 'Repère',
          texte: 'Une lumière rouge diffractée reste rouge.',
        },
      ],
      exemple: { enonce: 'Vagues de λ = 2 m après l’entrée d’un port.', etapes: ['λ reste 2 m.'] },
    },
    {
      id: 'x-taille',
      titre: 'Plus c’est fin, plus ça s’étale',
      approches: [
        {
          titre: 'a au dénominateur',
          texte: 'θ = λ / a : quand la fente est plus fine (a plus petit), l’angle augmente et la tache s’élargit. C’est contre-intuitif : une ouverture plus étroite donne une tache plus LARGE.',
        },
        {
          titre: 'Exemple',
          texte: 'Fente de 0,2 mm puis de 0,1 mm : la tache centrale double de largeur.',
        },
      ],
      exemple: { enonce: 'a passe de 0,2 mm à 0,05 mm.', etapes: ['a ÷ 4.', 'θ × 4.'] },
    },
  ],

  hypotheses: [
    { id: 'lambda-change', erreurId: 'physique.ondes.diffraction-change-lambda', libelle: 'tu penses peut-être que la diffraction modifie la longueur d’onde', sondes: ['s-conserve'], explication: 'x-conserve', transferts: ['t-conserve'] },
    { id: 'fente-fine', erreurId: 'physique.ondes.fente-fine-tache-etroite', libelle: 'tu penses peut-être qu’une fente plus fine donne une tache plus étroite', sondes: ['s-taille'], explication: 'x-taille', transferts: ['t-taille'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-condition',
      accompagnement: { nouveauxCas: ['v-conserve', 'v-condition'] },
      enonce: 'Des vagues de longueur d’onde λ = 2 m arrivent sur des ouvertures. Dans quel cas la diffraction est-elle la plus marquée ?',
      format: { kind: 'choix', choix: ['Ouverture de 1,5 m', 'Ouverture de 20 m', 'Ouverture de 100 m', 'Elle est la même dans tous les cas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'condition-diffraction', contexte: 'port' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '20 m est dix fois plus grand que λ : l’onde passe presque sans s’étaler.' },
        { si: { choix: 2 }, texte: '100 m est très grand devant λ : diffraction quasi invisible.' },
        { si: { choix: 3 }, texte: 'La diffraction dépend du rapport λ / a : elle change avec l’ouverture.' },
      ],
      retourJuste: 'Oui : a du même ordre que λ (ou plus petit).',
      retourFaux: 'La diffraction est marquée quand a ≤ λ environ : ici 1,5 m.',
    },
    {
      id: 'q-conserve',
      accompagnement: { nouveauxCas: ['v-angle', 'v-conserve'] },
      enonce: 'Après avoir traversé l’ouverture et s’être étalées, les vagues de λ = 2 m ont une longueur d’onde de, en m :',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conservation-lambda', contexte: 'vagues' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['lambda-change'] }, { si: { valeur: '4' }, hypotheses: ['lambda-change'] }],
      pourquoiFaux: [
        { si: { valeur: '1' }, texte: 'Même source (même f), même milieu (même v) : λ = v / f ne change pas.' },
        { si: { valeur: '4' }, texte: 'La diffraction élargit la direction, pas la longueur d’onde.' },
      ],
      retourJuste: 'Oui : toujours 2 m.',
      retourFaux: 'La diffraction ne change ni f ni v : λ reste 2 m.',
    },
    {
      id: 'q-angle',
      accompagnement: { raisonnement: 'r-angle', guidage: ['g-conversion'], nouveauxCas: ['v-taille', 'v-angle'] },
      enonce: 'Un laser (λ = 600 nm) éclaire une fente de largeur a = 0,1 mm. L’écart angulaire vaut θ = ? × 10⁻³ rad. Donne le nombre.',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'ecart-angulaire', contexte: 'laser-600' } },
      indice: 'θ = λ / a avec λ = 6 × 10⁻⁷ m et a = 10⁻⁴ m.',
      pourquoiFaux: [{ si: { valeur: '6000' }, texte: 'Les puissances : 10⁻⁷ / 10⁻⁴ = 10⁻³. Vérifie les conversions nm → m et mm → m.' }],
      retourJuste: 'Oui : 6 × 10⁻⁷ / 10⁻⁴ = 6 × 10⁻³ rad.',
      retourFaux: 'λ = 6 × 10⁻⁷ m ; a = 10⁻⁴ m ; θ = λ / a = 6 × 10⁻³ rad.',
    },
    {
      id: 'q-taille',
      accompagnement: { nouveauxCas: ['v-condition', 'v-taille'] },
      enonce: 'On remplace la fente de 0,1 mm par une fente de 0,05 mm (même laser). La tache centrale sur l’écran :',
      format: { kind: 'choix', choix: ['devient deux fois plus large', 'devient deux fois plus étroite', 'ne change pas', 'disparaît'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-largeur-fente', contexte: 'fente-div2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['fente-fine'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'θ = λ / a : a est au dénominateur. Une fente plus fine donne un angle plus grand, une tache plus large.' },
        { si: { choix: 2 }, texte: 'La largeur de la fente change θ, donc la tache.' },
        { si: { choix: 3 }, texte: 'Une fente plus fine diffracte au contraire davantage.' },
      ],
      retourJuste: 'Oui : a ÷ 2 → θ × 2.',
      retourFaux: 'θ = λ / a : a divisée par 2 → θ et la tache multipliés par 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-condition',
      accompagnement: { nouveauxCas: ['v-conserve', 'v-angle'] },
      enonce: 'Pourquoi entend-on une conversation derrière une porte entrouverte, sans voir les personnes ?',
      format: { kind: 'choix', choix: ['Le son (λ ≈ 1 m) est diffracté par l’ouverture, pas la lumière (λ très petite)', 'Le son va plus vite que la lumière', 'La lumière ne traverse pas l’air', 'Le son est réfléchi par le plafond uniquement'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'condition-diffraction', contexte: 'porte' } },
      retourJuste: 'Oui : λ du son comparable à l’ouverture.',
      retourFaux: 'λ du son ≈ largeur de la porte : forte diffraction. λ de la lumière ≈ 0,5 µm : pas de diffraction visible.',
    },
    {
      id: 'v-conserve',
      accompagnement: { nouveauxCas: ['v-angle', 't-conserve'] },
      enonce: 'Une lumière verte est diffractée par une fente fine. Après la fente, sa couleur (donc sa fréquence) est :',
      format: { kind: 'choix', choix: ['toujours verte', 'rouge', 'bleue', 'blanche'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conservation-lambda', contexte: 'lumiere-verte' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lambda-change'] }, { si: { choix: 2 }, hypotheses: ['lambda-change'] }],
      retourJuste: 'Oui : la fréquence ne change pas.',
      retourFaux: 'La diffraction ne change pas la fréquence : la lumière reste verte.',
    },
    {
      id: 'v-angle',
      accompagnement: { nouveauxCas: ['v-taille', 'v-condition'] },
      enonce: 'λ = 500 nm, fente a = 50 µm. Écart angulaire θ = ? × 10⁻² rad. Donne le nombre.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'ecart-angulaire', contexte: 'laser-500' } },
      retourJuste: 'Oui : 5 × 10⁻⁷ / 5 × 10⁻⁵ = 10⁻².',
      retourFaux: 'θ = 5 × 10⁻⁷ / (5 × 10⁻⁵) = 10⁻² rad.',
    },
    {
      id: 'v-taille',
      accompagnement: { nouveauxCas: ['v-condition', 't-taille'] },
      enonce: 'On divise par 4 la largeur d’une fente éclairée par un laser. L’écart angulaire est multiplié par :',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-largeur-fente', contexte: 'fente-div4' } },
      diagnostics: [{ si: { valeur: '0.25' }, hypotheses: ['fente-fine'] }],
      retourJuste: 'Oui : θ = λ / a.',
      retourFaux: 'a ÷ 4 → θ × 4.',
    },

    // ─── Transferts ───
    {
      id: 't-conserve',
      enonce: 'Un son de 680 Hz (λ = 0,5 m) passe par une fenêtre ouverte et se diffracte. Dans la pièce voisine, sa fréquence vaut, en Hz :',
      format: { kind: 'nombre', attendu: '680' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conservation-lambda', contexte: 'fenetre' } },
      diagnostics: [{ si: { valeur: '340' }, hypotheses: ['lambda-change'] }],
      retourJuste: 'Oui : la fréquence ne change pas.',
      retourFaux: 'La diffraction ne modifie pas la fréquence : toujours 680 Hz.',
    },
    {
      id: 't-taille',
      enonce: 'Pour obtenir une tache de diffraction plus large sur l’écran, avec le même laser, il faut une fente :',
      format: { kind: 'choix', choix: ['plus fine', 'plus large', 'de même largeur mais plus haute', 'sans importance'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-largeur-fente', contexte: 'choix-fente' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['fente-fine'] }],
      retourJuste: 'Oui.',
      retourFaux: 'θ = λ / a : il faut diminuer a, donc une fente plus fine.',
    },

    // ─── Sondes ───
    {
      id: 's-conserve',
      enonce: 'La diffraction modifie-t-elle la longueur d’onde ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'lambda-change', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle ne la modifie pas.',
      retourFaux: 'Non : λ reste la même.',
    },
    {
      id: 's-taille',
      enonce: 'Une fente plus fine donne une tache de diffraction :',
      format: { kind: 'choix', choix: ['plus large', 'plus étroite'], bonne: 0 },
      sonde: { hypothese: 'fente-fine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Plus large : θ = λ / a.',
    },

    // ─── Appui ───
    {
      id: 'r-angle',
      appui: 'raisonnement',
      enonce: 'Avant d’utiliser θ = λ / a, que faut-il faire avec λ = 600 nm et a = 0,1 mm ?',
      format: { kind: 'choix', choix: ['Les convertir tous les deux en mètres', 'Rien, on divise 600 par 0,1', 'Convertir seulement λ', 'Les convertir en centimètres'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '600 / 0,1 mélangerait des nm et des mm : le résultat serait faux.' },
        { si: { choix: 2 }, texte: 'Les deux doivent être dans la même unité.' },
        { si: { choix: 3 }, texte: 'Possible en théorie, mais l’usage est le mètre (unité SI).' },
      ],
      retourJuste: 'Exact. Pourquoi : θ est un rapport de deux longueurs, qui doivent être dans la même unité.',
      retourFaux: 'On convertit en mètres : λ = 6 × 10⁻⁷ m, a = 10⁻⁴ m.',
    },
    {
      id: 'g-conversion',
      appui: 'guidage',
      enonce: 'λ = 6 × 10⁻⁷ m et a = 10⁻⁴ m. θ = λ / a = 6 × 10^? Donne l’exposant.',
      format: { kind: 'nombre', attendu: '-3' },
      pourquoiFaux: [{ si: { valeur: '-11' }, texte: 'Pour une division, on soustrait les exposants : −7 − (−4) = −3.' }],
      retourJuste: 'Exact : θ = 6 × 10⁻³ rad.',
      retourFaux: '−7 − (−4) = −3 : θ = 6 × 10⁻³ rad.',
    },
  ],
};

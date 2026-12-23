import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Ondes, sous-chapitre « ondes stationnaires ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : λ = v / f et les interférences (séances précédentes).
 */

export const SEANCE_PHYSIQUE_ONDES_STATIONNAIRES: Seance = {
  id: 'seance-physique-ondes-stationnaires',
  titre: 'Les ondes stationnaires',
  subjectId: 'physique',
  objectif: 'Reconnaître nœuds et ventres, savoir que deux nœuds consécutifs sont séparés de λ/2, et utiliser ℓ = n λ/2, soit fₙ = n v / (2ℓ).',
  objectifs: [
    'Savoir qu’une onde stationnaire résulte d’une onde et de son onde réfléchie.',
    'Reconnaître nœuds (immobiles) et ventres (amplitude maximale).',
    'Savoir que deux nœuds consécutifs sont séparés de λ/2.',
    'Calculer les fréquences propres fₙ = n v / (2ℓ).',
  ],
  chapterId: 'ondes',
  notions: ['ondes'],
  competencyId: 'physique.ondes.interferences',
  sousChapitre: 'physique/ondes/ondes-stationnaires',
  review: 'pending',
  variantes: {
    'q-noeuds': ['v-noeuds'],
    'q-distance': ['v-distance'],
    'q-fondamental': ['v-fondamental'],
    'q-harmonique': ['v-harmonique'],
  },
  limite: 'Corde fixée aux deux extrémités ; les tuyaux sonores se traitent de la même façon sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-stationnaire' },
    { kind: 'question', id: 'q-noeuds' },
    { kind: 'question', id: 'q-distance' },
    { kind: 'explication', id: 'e-frequences' },
    { kind: 'question', id: 'q-fondamental' },
    { kind: 'question', id: 'q-harmonique' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-stationnaire',
      titre: 'Une onde qui ne semble plus avancer',
      approches: [
        {
          titre: 'Onde aller + onde retour',
          texte: 'Tu as vu les interférences de deux ondes. Sur une corde fixée aux deux bouts, l’onde se réfléchit aux extrémités. L’onde aller et l’onde retour interfèrent : on obtient une onde stationnaire, qui semble « vibrer sur place ».\n\n• les NŒUDS sont des points immobiles (les extrémités fixées en sont) ;\n• les VENTRES sont des points d’amplitude maximale.\n\nDeux nœuds consécutifs (ou deux ventres consécutifs) sont séparés de λ/2. Un nœud et le ventre voisin : λ/4.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La corde forme des « fuseaux ». Chaque fuseau mesure λ/2.\n\nCorde de 1,2 m avec 3 fuseaux : chaque fuseau = 0,4 m, donc λ = 0,8 m.',
        },
      ],
      exemple: { enonce: 'λ = 60 cm. Distance entre deux nœuds consécutifs ?', etapes: ['Deux nœuds consécutifs : λ/2.', '60 / 2 = 30 cm.'] },
    },
    {
      id: 'e-frequences',
      titre: 'Seules certaines fréquences marchent',
      approches: [
        {
          titre: 'Un nombre entier de fuseaux',
          texte: 'Tu sais qu’un fuseau mesure λ/2. Comme les deux bouts sont des nœuds, la corde de longueur ℓ doit contenir un nombre ENTIER n de fuseaux :\nℓ = n × λ/2\n\nAvec λ = v / f, on obtient les fréquences propres :\nfₙ = n × v / (2ℓ)\n\nn = 1 : le mode fondamental (1 fuseau), f₁ = v / (2ℓ). Les autres sont les harmoniques : fₙ = n × f₁.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Corde de 0,5 m, v = 100 m/s : f₁ = 100 / (2 × 0,5) = 100 Hz. Puis 200 Hz, 300 Hz…\n\nC’est ce qui donne sa note à une guitare.',
        },
      ],
      exemple: { enonce: 'f₁ = 110 Hz. Fréquence du 3ᵉ harmonique ?', etapes: ['fₙ = n × f₁.', 'f₃ = 3 × 110 = 330 Hz.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Onde stationnaire = onde incidente + onde réfléchie.\nNœuds immobiles, ventres d’amplitude maximale.\nNœud–nœud : λ/2 ; nœud–ventre : λ/4.\nℓ = n λ/2 ; fₙ = n v / (2ℓ) = n f₁.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le nombre de fuseaux est égal à n.',
        },
      ],
      exemple: { enonce: '4 fuseaux.', etapes: ['n = 4.', 'f = 4 f₁.'] },
    },
    {
      id: 'x-distance',
      titre: 'λ/2 entre deux nœuds',
      approches: [
        {
          titre: 'Un fuseau = une demi-longueur d’onde',
          texte: 'Deux nœuds consécutifs délimitent un fuseau, qui mesure λ/2 et non λ. Pour retrouver λ à partir de la longueur d’un fuseau, on la multiplie par 2.',
        },
        {
          titre: 'Repère',
          texte: 'Une longueur d’onde complète contient deux fuseaux.',
        },
      ],
      exemple: { enonce: 'Fuseau de 25 cm.', etapes: ['λ = 50 cm.'] },
    },
    {
      id: 'x-fondamental',
      titre: 'f₁ = v / (2ℓ)',
      approches: [
        {
          titre: 'Le facteur 2',
          texte: 'Pour le fondamental, la corde contient UN fuseau : ℓ = λ/2, donc λ = 2ℓ et f₁ = v / λ = v / (2ℓ). Oublier le 2 donne une fréquence deux fois trop grande.',
        },
        {
          titre: 'Contrôle',
          texte: 'Corde de 0,5 m : λ₁ = 1 m (et pas 0,5 m).',
        },
      ],
      exemple: { enonce: 'ℓ = 0,8 m, v = 160 m/s.', etapes: ['f₁ = 160 / 1,6 = 100 Hz.'] },
    },
  ],

  hypotheses: [
    { id: 'noeuds-lambda', erreurId: 'physique.ondes.noeuds-separes-lambda', libelle: 'tu as peut-être pris λ comme distance entre deux nœuds consécutifs, au lieu de λ/2', sondes: ['s-distance'], explication: 'x-distance', transferts: ['t-distance'] },
    { id: 'oubli-2', erreurId: 'physique.ondes.fondamental-sans-facteur-2', libelle: 'tu as peut-être calculé f₁ = v / ℓ en oubliant le facteur 2', sondes: ['s-fondamental'], explication: 'x-fondamental', transferts: ['t-fondamental'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-noeuds',
      accompagnement: { nouveauxCas: ['v-distance', 'v-noeuds'] },
      enonce: 'Range chaque description : nœud ou ventre ?',
      format: {
        kind: 'classement',
        elements: ['Point qui reste immobile', 'Point d’amplitude maximale', 'Extrémité fixée de la corde'],
        categories: [{ id: 'noeud', label: 'Nœud' }, { id: 'ventre', label: 'Ventre' }],
        attendu: ['noeud', 'ventre', 'noeud'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'noeuds-ventres', contexte: 'definitions' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'ventre' }, texte: 'Un ventre vibre au maximum ; un point immobile est un nœud.' },
        { si: { element: 1, categorie: 'noeud' }, texte: 'Un nœud ne bouge pas ; l’amplitude maximale, c’est un ventre.' },
        { si: { element: 2, categorie: 'ventre' }, texte: 'Une extrémité fixée ne peut pas bouger : c’est un nœud.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Nœuds : immobiles (dont les extrémités fixées). Ventres : amplitude maximale.',
    },
    {
      id: 'q-distance',
      accompagnement: { nouveauxCas: ['v-fondamental', 'v-distance'] },
      enonce: 'Une corde vibre avec λ = 60 cm. Quelle distance sépare deux nœuds consécutifs, en cm ?',
      format: { kind: 'nombre', attendu: '30' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-noeuds', contexte: 'lambda-60' } },
      diagnostics: [{ si: { valeur: '60' }, hypotheses: ['noeuds-lambda'] }],
      pourquoiFaux: [
        { si: { valeur: '60' }, texte: 'Un fuseau (entre deux nœuds) mesure λ/2, pas λ.' },
        { si: { valeur: '15' }, texte: '15 cm = λ/4 : c’est la distance nœud–ventre.' },
      ],
      retourJuste: 'Oui : λ/2 = 30 cm.',
      retourFaux: 'Deux nœuds consécutifs : λ/2 = 30 cm.',
    },
    {
      id: 'q-fondamental',
      accompagnement: { raisonnement: 'r-fondamental', guidage: ['g-lambda'], nouveauxCas: ['v-harmonique', 'v-fondamental'] },
      enonce: 'Une corde de 0,5 m, fixée aux deux bouts, transporte des ondes à 100 m/s. Quelle est la fréquence de son mode fondamental, en Hz ?',
      format: { kind: 'nombre', attendu: '100' },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-fondamentale', contexte: '0.5m-100' } },
      indice: 'f₁ = v / (2ℓ).',
      diagnostics: [{ si: { valeur: '200' }, hypotheses: ['oubli-2'] }],
      pourquoiFaux: [
        { si: { valeur: '200' }, texte: 'Tu as calculé v / ℓ. Le fondamental a un seul fuseau : λ = 2ℓ, donc f₁ = v / (2ℓ).' },
        { si: { valeur: '50' }, texte: 'Tu as divisé par 4ℓ au lieu de 2ℓ : f₁ = v / (2ℓ) = 100 / 1.' },
      ],
      retourJuste: 'Oui : 100 / (2 × 0,5) = 100 Hz.',
      retourFaux: 'f₁ = v / (2ℓ) = 100 / 1 = 100 Hz.',
    },
    {
      id: 'q-harmonique',
      accompagnement: { nouveauxCas: ['v-noeuds', 'v-harmonique'] },
      enonce: 'La corde a un fondamental à 100 Hz. Elle vibre maintenant avec 3 fuseaux. Quelle est la fréquence, en Hz ?',
      format: { kind: 'nombre', attendu: '300' },
      evaluation: { niveau: 'application', situation: { capacite: 'harmoniques', contexte: '3-fuseaux' } },
      indice: 'fₙ = n × f₁, avec n le nombre de fuseaux.',
      pourquoiFaux: [{ si: { valeur: '33.3' }, texte: 'Plus de fuseaux veut dire une fréquence plus GRANDE : on multiplie par n.' }],
      retourJuste: 'Oui : 3 × 100 = 300 Hz.',
      retourFaux: 'f₃ = 3 × f₁ = 300 Hz.',
    },

    // ─── Variantes ───
    {
      id: 'v-noeuds',
      accompagnement: { nouveauxCas: ['v-distance', 'v-fondamental'] },
      enonce: 'Combien de nœuds compte une corde fixée aux deux bouts qui vibre avec 2 fuseaux (extrémités comprises) ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'noeuds-ventres', contexte: '2-fuseaux' } },
      retourJuste: 'Oui : deux extrémités et un au milieu.',
      retourFaux: 'n fuseaux → n + 1 nœuds : 2 + 1 = 3.',
    },
    {
      id: 'v-distance',
      accompagnement: { nouveauxCas: ['v-fondamental', 't-distance'] },
      enonce: 'Sur une corde, deux nœuds consécutifs sont à 25 cm l’un de l’autre. Quelle est la longueur d’onde, en cm ?',
      format: { kind: 'nombre', attendu: '50' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-noeuds', contexte: 'fuseau-25' } },
      diagnostics: [{ si: { valeur: '25' }, hypotheses: ['noeuds-lambda'] }],
      retourJuste: 'Oui : λ = 2 × 25 = 50 cm.',
      retourFaux: 'Fuseau = λ/2, donc λ = 2 × 25 = 50 cm.',
    },
    {
      id: 'v-fondamental',
      accompagnement: { nouveauxCas: ['v-harmonique', 'v-noeuds'] },
      enonce: 'Corde de 0,8 m, ondes à 160 m/s. Fréquence fondamentale, en Hz ?',
      format: { kind: 'nombre', attendu: '100' },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-fondamentale', contexte: '0.8m-160' } },
      diagnostics: [{ si: { valeur: '200' }, hypotheses: ['oubli-2'] }],
      retourJuste: 'Oui : 160 / 1,6 = 100 Hz.',
      retourFaux: 'f₁ = 160 / (2 × 0,8) = 100 Hz.',
    },
    {
      id: 'v-harmonique',
      accompagnement: { nouveauxCas: ['v-noeuds', 'v-distance'] },
      enonce: 'Une corde de guitare a f₁ = 110 Hz. Fréquence du 4ᵉ harmonique, en Hz ?',
      format: { kind: 'nombre', attendu: '440' },
      evaluation: { niveau: 'application', situation: { capacite: 'harmoniques', contexte: 'guitare' } },
      retourJuste: 'Oui : 4 × 110 = 440 Hz.',
      retourFaux: 'f₄ = 4 × 110 = 440 Hz.',
    },

    // ─── Transferts ───
    {
      id: 't-distance',
      enonce: 'Dans l’expérience de Melde, on compte 4 fuseaux sur une corde de 1,2 m. Longueur d’onde, en m ?',
      format: { kind: 'nombre', attendu: '0.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'distance-noeuds', contexte: 'melde' } },
      diagnostics: [{ si: { valeur: '0.3' }, hypotheses: ['noeuds-lambda'] }],
      retourJuste: 'Oui : fuseau = 0,3 m, λ = 0,6 m.',
      retourFaux: 'Un fuseau = 1,2 / 4 = 0,3 m = λ/2, donc λ = 0,6 m.',
    },
    {
      id: 't-fondamental',
      enonce: 'Une corde de violon de 0,33 m transporte des ondes à 264 m/s. Fréquence fondamentale, en Hz ?',
      format: { kind: 'nombre', attendu: '400' },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-fondamentale', contexte: 'violon' } },
      diagnostics: [{ si: { valeur: '800' }, hypotheses: ['oubli-2'] }],
      retourJuste: 'Oui : 264 / 0,66 = 400 Hz.',
      retourFaux: 'f₁ = 264 / (2 × 0,33) = 400 Hz.',
    },

    // ─── Sondes ───
    {
      id: 's-distance',
      enonce: 'Deux nœuds consécutifs sont séparés de :',
      format: { kind: 'choix', choix: ['λ/2', 'λ'], bonne: 0 },
      sonde: { hypothese: 'noeuds-lambda', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'λ/2 : un fuseau.',
    },
    {
      id: 's-fondamental',
      enonce: 'Pour le mode fondamental d’une corde de longueur ℓ, λ vaut :',
      format: { kind: 'choix', choix: ['2ℓ', 'ℓ'], bonne: 0 },
      sonde: { hypothese: 'oubli-2', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : un fuseau = λ/2 = ℓ.',
      retourFaux: 'Un seul fuseau : ℓ = λ/2, donc λ = 2ℓ.',
    },

    // ─── Appui ───
    {
      id: 'r-fondamental',
      appui: 'raisonnement',
      enonce: 'Dans le mode fondamental, la corde de longueur ℓ forme un seul fuseau. Que vaut λ ?',
      format: { kind: 'choix', choix: ['λ = 2ℓ', 'λ = ℓ', 'λ = ℓ / 2', 'λ = 4ℓ'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-2'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un fuseau mesure λ/2. Si un fuseau fait toute la corde, ℓ = λ/2.' },
        { si: { choix: 2 }, texte: 'ℓ / 2 correspondrait à 4 fuseaux sur une longueur d’onde : non.' },
        { si: { choix: 3 }, texte: '4ℓ serait vrai pour un nœud et un ventre aux extrémités, pas pour deux nœuds.' },
      ],
      retourJuste: 'Exact. Pourquoi : ℓ = λ/2, donc λ = 2ℓ et f₁ = v / (2ℓ).',
      retourFaux: 'Un fuseau = λ/2 = ℓ, donc λ = 2ℓ.',
    },
    {
      id: 'g-lambda',
      appui: 'guidage',
      enonce: 'ℓ = 0,5 m, donc λ = 2ℓ = 1 m. Avec v = 100 m/s, combien vaut f₁ = v / λ, en Hz ?',
      format: { kind: 'nombre', attendu: '100' },
      pourquoiFaux: [{ si: { valeur: '0.01' }, texte: 'f = v / λ = 100 / 1, pas λ / v.' }],
      retourJuste: 'Exact : 100 Hz.',
      retourFaux: 'f₁ = 100 / 1 = 100 Hz.',
    },
  ],
};

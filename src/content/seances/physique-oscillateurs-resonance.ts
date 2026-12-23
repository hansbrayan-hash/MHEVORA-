import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Oscillateurs mécaniques, sous-chapitre « amortissement, résonance mécanique ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la conservation de l'énergie mécanique sans frottement (séance précédente).
 */

export const SEANCE_PHYSIQUE_OSCILLATEURS_RESONANCE: Seance = {
  id: 'seance-physique-oscillateurs-resonance',
  titre: 'Amortissement et résonance',
  subjectId: 'physique',
  objectif: 'Distinguer les régimes pseudo-périodique et apériodique, savoir qu’un oscillateur forcé oscille à la fréquence de l’excitateur, et reconnaître la résonance (f ≈ f₀).',
  objectifs: [
    'Savoir que les frottements font diminuer l’amplitude.',
    'Distinguer régime pseudo-périodique et apériodique.',
    'Savoir qu’en oscillations forcées, le résonateur oscille à la fréquence de l’excitateur.',
    'Reconnaître la résonance : amplitude maximale pour f ≈ f₀.',
  ],
  chapterId: 'oscillateurs',
  notions: ['resonance-mecanique'],
  competencyId: 'physique.oscillateurs.periode',
  sousChapitre: 'physique/oscillateurs/amortissement-resonance-mecanique',
  review: 'pending',
  variantes: {
    'q-regimes': ['v-regimes'],
    'q-frequence-forcee': ['v-frequence-forcee'],
    'q-resonance': ['v-resonance'],
    'q-aigue': ['v-aigue'],
  },
  limite: 'Étude qualitative et calculs simples de fréquence ; les équations des oscillations amorties ne sont pas résolues ici.',

  deroule: [
    { kind: 'explication', id: 'e-amorti' },
    { kind: 'question', id: 'q-regimes' },
    { kind: 'explication', id: 'e-force' },
    { kind: 'question', id: 'q-frequence-forcee' },
    { kind: 'question', id: 'q-resonance' },
    { kind: 'question', id: 'q-aigue' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-amorti',
      titre: 'Quand il y a des frottements',
      approches: [
        {
          titre: 'L’énergie se perd',
          texte: 'Tu as vu que, sans frottement, Em se conserve et l’amplitude reste la même. Avec des frottements, Em diminue (elle part en chaleur) : l’amplitude décroît. On parle d’oscillations amorties.\n\nDeux régimes :\n• pseudo-périodique (frottements faibles) : le système oscille encore, avec une amplitude qui diminue ; la pseudo-période est proche de T₀ ;\n• apériodique (frottements forts) : le système revient à l’équilibre SANS osciller.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un peu de frottement : ça oscille de moins en moins. Beaucoup de frottement : ça revient doucement au milieu, sans osciller.\n\nExemple : les amortisseurs d’une voiture sont réglés pour éviter que la voiture rebondisse longtemps.',
        },
      ],
      exemple: { enonce: 'Un pendule oscille dans l’air, puis dans du miel épais.', etapes: ['Dans l’air : frottements faibles, oscillations qui diminuent lentement (pseudo-périodique).', 'Dans le miel : il revient lentement sans osciller (apériodique).'] },
    },
    {
      id: 'e-force',
      titre: 'Oscillations forcées et résonance',
      approches: [
        {
          titre: 'Excitateur et résonateur',
          texte: 'Tu connais la fréquence propre f₀ = 1/T₀ d’un oscillateur (sa fréquence « naturelle »). Si un excitateur (un moteur, une main) le secoue à une fréquence f, l’oscillateur (le résonateur) finit par osciller à la fréquence f de l’EXCITATEUR, pas à f₀.\n\nMais l’amplitude dépend de f : elle est maximale quand f est proche de f₀. C’est la RÉSONANCE.\n\nPlus l’amortissement est faible, plus la résonance est aiguë (pic haut et étroit). Elle peut être destructrice : pont secoué par le vent, verre brisé par un son.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pousser une balançoire au bon rythme (son rythme naturel) la fait monter très haut : c’est la résonance.\n\nFréquence propre : f₀ = 1 / T₀. Exemple : T₀ = 0,5 s donne f₀ = 2 Hz.',
        },
      ],
      exemple: { enonce: 'Un ressort a T₀ = 0,25 s. À quelle fréquence le secouer pour la résonance ?', etapes: ['f₀ = 1 / T₀ = 1 / 0,25 = 4 Hz.', 'Résonance pour f ≈ 4 Hz.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Frottements : amplitude qui diminue. Faibles → pseudo-périodique ; forts → apériodique (pas d’oscillation).\n\nOscillations forcées : le résonateur oscille à la fréquence f de l’excitateur.\n\nRésonance : amplitude maximale pour f ≈ f₀ = 1/T₀ ; d’autant plus aiguë que l’amortissement est faible.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Quelle fréquence ? Celle de l’excitateur. Quelle amplitude ? Maximale près de f₀.',
        },
      ],
      exemple: { enonce: 'Excitateur à 3 Hz, f₀ = 5 Hz.', etapes: ['Le résonateur oscille à 3 Hz.', 'Pas de résonance : l’amplitude reste modérée.'] },
    },
    {
      id: 'x-frequence',
      titre: 'C’est l’excitateur qui impose sa fréquence',
      approches: [
        {
          titre: 'Après le régime transitoire',
          texte: 'Au début, le mouvement est un mélange. Puis le résonateur suit le rythme de l’excitateur : il oscille à la fréquence f imposée, même si sa fréquence propre f₀ est différente. f₀ ne décide que de l’AMPLITUDE (grande si f ≈ f₀).',
        },
        {
          titre: 'Image',
          texte: 'Si tu secoues un ressort à 3 coups par seconde, il bouge à 3 coups par seconde, quel que soit son rythme naturel.',
        },
      ],
      exemple: { enonce: 'f₀ = 2 Hz, excitateur à 7 Hz.', etapes: ['Oscillations forcées à 7 Hz.'] },
    },
    {
      id: 'x-aigue',
      titre: 'Faible amortissement, résonance aiguë',
      approches: [
        {
          titre: 'Moins on freine, plus le pic est haut',
          texte: 'Les frottements limitent l’amplitude. Quand ils sont faibles, l’amplitude à la résonance devient très grande et le pic est étroit (résonance aiguë). Quand ils sont forts, le pic est bas et large (résonance floue), voire absent.',
        },
        {
          titre: 'Application',
          texte: 'Pour éviter une résonance dangereuse, on AJOUTE de l’amortissement (amortisseurs, câbles amortis sur les ponts).',
        },
      ],
      exemple: { enonce: 'On ajoute un amortisseur.', etapes: ['Résonance moins aiguë.', 'Amplitude maximale plus faible.'] },
    },
  ],

  hypotheses: [
    { id: 'frequence-propre', erreurId: 'physique.oscillateurs.forcee-frequence-propre', libelle: 'tu penses peut-être qu’un oscillateur forcé garde sa propre fréquence f₀', sondes: ['s-frequence'], explication: 'x-frequence', transferts: ['t-frequence'] },
    { id: 'amortissement-aigu', erreurId: 'physique.oscillateurs.amortissement-resonance-aigue', libelle: 'tu as peut-être inversé l’effet de l’amortissement sur l’acuité de la résonance', sondes: ['s-aigue'], explication: 'x-aigue', transferts: ['t-aigue'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-regimes',
      accompagnement: { nouveauxCas: ['v-frequence-forcee', 'v-regimes'] },
      enonce: 'Range chaque observation dans le bon régime.',
      format: {
        kind: 'classement',
        elements: ['Un pendule dans l’air oscille avec une amplitude qui diminue lentement', 'Un pendule dans de l’huile très épaisse revient à l’équilibre sans osciller', 'Une voiture aux amortisseurs neufs ne rebondit pas après un trou'],
        categories: [{ id: 'pseudo', label: 'Pseudo-périodique' }, { id: 'aperiodique', label: 'Apériodique' }],
        attendu: ['pseudo', 'aperiodique', 'aperiodique'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regimes-amortis', contexte: 'observations' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'aperiodique' }, texte: 'Le pendule oscille encore : c’est pseudo-périodique (frottements faibles).' },
        { si: { element: 1, categorie: 'pseudo' }, texte: 'Pas d’oscillation du tout : c’est le régime apériodique (frottements forts).' },
        { si: { element: 2, categorie: 'pseudo' }, texte: 'Elle ne rebondit pas : elle revient sans osciller, c’est apériodique.' },
      ],
      retourJuste: 'Oui : oscille encore → pseudo-périodique ; plus d’oscillation → apériodique.',
      retourFaux: 'Pseudo-périodique : oscillations qui diminuent. Apériodique : retour à l’équilibre sans osciller.',
    },
    {
      id: 'q-frequence-forcee',
      accompagnement: { nouveauxCas: ['v-resonance', 'v-frequence-forcee'] },
      enonce: 'Un ressort a une fréquence propre f₀ = 2 Hz. Un moteur le secoue à f = 5 Hz. Après le régime transitoire, à quelle fréquence oscille-t-il, en Hz ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'frequence-forcee', contexte: 'moteur-5Hz' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['frequence-propre'] }],
      pourquoiFaux: [
        { si: { valeur: '2' }, texte: 'En oscillations forcées, c’est l’excitateur qui impose sa fréquence. f₀ ne joue que sur l’amplitude.' },
        { si: { valeur: '7' }, texte: 'Les fréquences ne s’ajoutent pas : le ressort suit le moteur.' },
      ],
      retourJuste: 'Oui : il oscille à 5 Hz, la fréquence du moteur.',
      retourFaux: 'Le résonateur oscille à la fréquence de l’excitateur : 5 Hz.',
    },
    {
      id: 'q-resonance',
      accompagnement: { raisonnement: 'r-resonance', guidage: ['g-f0'], nouveauxCas: ['v-aigue', 'v-resonance'] },
      enonce: 'Un oscillateur a une période propre T₀ = 0,25 s. À quelle fréquence faut-il l’exciter pour obtenir la résonance, en Hz ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-resonance', contexte: 'T0-0.25' } },
      indice: 'Résonance pour f ≈ f₀, et f₀ = 1 / T₀.',
      pourquoiFaux: [{ si: { valeur: '0.25' }, texte: '0,25 s est la période. La fréquence est son inverse : f₀ = 1 / 0,25.' }],
      retourJuste: 'Oui : f₀ = 1 / 0,25 = 4 Hz.',
      retourFaux: 'Résonance pour f ≈ f₀ = 1 / T₀ = 1 / 0,25 = 4 Hz.',
    },
    {
      id: 'q-aigue',
      accompagnement: { nouveauxCas: ['v-regimes', 'v-aigue'] },
      enonce: 'On diminue les frottements d’un oscillateur forcé. Comment devient la résonance ?',
      format: { kind: 'choix', choix: ['Plus aiguë : amplitude maximale plus grande', 'Plus floue : amplitude maximale plus faible', 'Elle disparaît', 'Elle ne change pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acuite-resonance', contexte: 'moins-frottements' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amortissement-aigu'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est l’inverse : les frottements limitent l’amplitude. Moins de frottements, pic plus haut.' },
        { si: { choix: 2 }, texte: 'Avec moins de frottements, la résonance est encore plus marquée.' },
        { si: { choix: 3 }, texte: 'L’amortissement change la hauteur et la largeur du pic.' },
      ],
      retourJuste: 'Oui : faible amortissement, résonance aiguë.',
      retourFaux: 'Moins de frottements : le pic est plus haut et plus étroit, la résonance plus aiguë.',
    },

    // ─── Variantes ───
    {
      id: 'v-regimes',
      accompagnement: { nouveauxCas: ['v-frequence-forcee', 'v-aigue'] },
      enonce: 'Une porte avec un ferme-porte se referme doucement, sans claquer ni osciller. C’est le régime :',
      format: { kind: 'choix', choix: ['apériodique', 'pseudo-périodique', 'périodique', 'forcé'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regimes-amortis', contexte: 'porte' } },
      retourJuste: 'Oui : retour sans oscillation.',
      retourFaux: 'Retour à l’équilibre sans osciller : régime apériodique.',
    },
    {
      id: 'v-frequence-forcee',
      accompagnement: { nouveauxCas: ['v-resonance', 't-frequence'] },
      enonce: 'Un haut-parleur fait vibrer une membrane (f₀ = 300 Hz) à 440 Hz. La membrane vibre à :',
      format: { kind: 'choix', choix: ['440 Hz', '300 Hz', '740 Hz', '140 Hz'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'frequence-forcee', contexte: 'membrane' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['frequence-propre'] }],
      retourJuste: 'Oui : la fréquence de l’excitateur.',
      retourFaux: 'Oscillations forcées : la membrane suit l’excitateur, 440 Hz.',
    },
    {
      id: 'v-resonance',
      accompagnement: { nouveauxCas: ['v-aigue', 'v-regimes'] },
      enonce: 'Un pendule a une période propre de 2 s. Fréquence de résonance, en Hz ?',
      format: { kind: 'nombre', attendu: '0.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-resonance', contexte: 'T0-2' } },
      retourJuste: 'Oui : 1 / 2 = 0,5 Hz.',
      retourFaux: 'f₀ = 1 / T₀ = 1 / 2 = 0,5 Hz.',
    },
    {
      id: 'v-aigue',
      accompagnement: { nouveauxCas: ['v-regimes', 't-aigue'] },
      enonce: 'Pour qu’une résonance soit très aiguë, il faut un amortissement :',
      format: { kind: 'choix', choix: ['faible', 'fort', 'nul obligatoirement', 'sans importance'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acuite-resonance', contexte: 'condition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amortissement-aigu'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Résonance aiguë : amortissement faible.',
    },

    // ─── Transferts ───
    {
      id: 't-frequence',
      enonce: 'Une machine à laver tourne à 15 tours par seconde et fait vibrer le sol (fréquence propre du sol : 20 Hz). Le sol vibre à, en Hz :',
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'frequence-forcee', contexte: 'machine' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['frequence-propre'] }],
      retourJuste: 'Oui : 15 Hz, la fréquence de la machine.',
      retourFaux: 'La machine est l’excitateur : le sol vibre à 15 Hz.',
    },
    {
      id: 't-aigue',
      enonce: 'Des ingénieurs ajoutent des amortisseurs sur un pont qui oscillait fort au passage des piétons. Quel est l’effet sur la résonance ?',
      format: { kind: 'choix', choix: ['Elle devient moins aiguë : les oscillations restent faibles', 'Elle devient plus aiguë', 'La fréquence propre du pont double', 'Aucun effet'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acuite-resonance', contexte: 'pont' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amortissement-aigu'] }],
      retourJuste: 'Oui : plus d’amortissement, résonance plus floue.',
      retourFaux: 'Ajouter de l’amortissement rend la résonance moins aiguë : l’amplitude maximale baisse.',
    },

    // ─── Sondes ───
    {
      id: 's-frequence',
      enonce: 'En oscillations forcées, le résonateur oscille à la fréquence :',
      format: { kind: 'choix', choix: ['de l’excitateur', 'propre f₀'], bonne: 0 },
      sonde: { hypothese: 'frequence-propre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À la fréquence de l’excitateur.',
    },
    {
      id: 's-aigue',
      enonce: 'Plus l’amortissement est faible, plus la résonance est :',
      format: { kind: 'choix', choix: ['aiguë', 'floue'], bonne: 0 },
      sonde: { hypothese: 'amortissement-aigu', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Aiguë : moins on freine, plus le pic est haut.',
    },

    // ─── Appui ───
    {
      id: 'r-resonance',
      appui: 'raisonnement',
      enonce: 'Quand l’amplitude d’un oscillateur forcé est-elle maximale ?',
      format: { kind: 'choix', choix: ['Quand la fréquence de l’excitateur est proche de f₀', 'Quand la fréquence de l’excitateur est la plus grande possible', 'Quand elle est la plus faible possible', 'Toujours, quelle que soit la fréquence'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Secouer très vite une balançoire ne la fait pas monter : il faut son rythme naturel.' },
        { si: { choix: 2 }, texte: 'Pousser trop lentement ne marche pas mieux : il faut le rythme propre.' },
        { si: { choix: 3 }, texte: 'L’amplitude dépend fortement de la fréquence : c’est tout l’intérêt de la résonance.' },
      ],
      retourJuste: 'Exact. Pourquoi : à ce rythme, chaque poussée arrive au bon moment et ajoute de l’énergie.',
      retourFaux: 'Résonance : amplitude maximale pour f ≈ f₀, le rythme naturel de l’oscillateur.',
    },
    {
      id: 'g-f0',
      appui: 'guidage',
      enonce: 'T₀ = 0,25 s. Combien vaut f₀ = 1 / T₀, en Hz ?',
      format: { kind: 'nombre', attendu: '4' },
      pourquoiFaux: [{ si: { valeur: '0.25' }, texte: 'C’est la période. On prend l’inverse : 1 / 0,25 = 4.' }],
      retourJuste: 'Exact : 4 Hz. On excite donc à environ 4 Hz.',
      retourFaux: '1 / 0,25 = 4 Hz. On excite donc à environ 4 Hz.',
    },
  ],
};

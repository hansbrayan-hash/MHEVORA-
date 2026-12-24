import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Neurophysiologie, sous-chapitre « effets des substances psychoactives ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : récepteurs, recapture et élimination du neurotransmetteur (séance précédente).
 */

export const SEANCE_SVT_PSYCHOACTIFS: Seance = {
  id: 'seance-svt-psychoactifs',
  titre: 'Effets des substances psychoactives',
  subjectId: 'svt',
  objectif: 'Expliquer comment une drogue agit sur une synapse (imiter un neurotransmetteur, bloquer sa recapture), relier ces effets au circuit de la récompense, et distinguer tolérance et dépendance.',
  objectifs: [
    'Reconnaître une drogue qui imite un neurotransmetteur.',
    'Reconnaître une drogue qui bloque la recapture.',
    'Relier drogue et circuit de la récompense.',
    'Distinguer tolérance et dépendance.',
  ],
  chapterId: 'neurophysiologie',
  notions: ['message-nerveux'],
  competencyId: 'svt.nerf.synapse',
  sousChapitre: 'svt/neurophysiologie/effets-substances-psychoactives',
  review: 'pending',
  variantes: {
    'q-imiter': ['v-imiter'],
    'q-recapture': ['v-recapture'],
    'q-recompense': ['v-recompense'],
    'q-tolerance': ['v-tolerance'],
  },
  limite: 'Mécanismes principaux ; aucune information sur les doses ou l’usage.',

  deroule: [
    { kind: 'explication', id: 'e-mecanismes' },
    { kind: 'question', id: 'q-imiter' },
    { kind: 'question', id: 'q-recapture' },
    { kind: 'explication', id: 'e-dependance' },
    { kind: 'question', id: 'q-recompense' },
    { kind: 'question', id: 'q-tolerance' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-mecanismes',
      titre: 'Comment une drogue trompe la synapse',
      approches: [
        {
          titre: 'Deux mécanismes principaux',
          texte: 'Tu sais qu’un neurotransmetteur se fixe sur des récepteurs spécifiques, puis est éliminé. Une substance PSYCHOACTIVE modifie cette transmission :\n• elle IMITE un neurotransmetteur et se fixe sur ses récepteurs : la NICOTINE imite l’acétylcholine ; l’HÉROÏNE et la MORPHINE imitent les endorphines ;\n• elle BLOQUE la RECAPTURE : la COCAÏNE empêche la dopamine d’être recaptée, elle reste plus longtemps dans la fente.\n\nL’alcool et le cannabis perturbent aussi plusieurs circuits.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Fausse clé dans la serrure, ou porte de sortie bloquée.',
        },
      ],
      exemple: { enonce: 'Cocaïne dans une synapse à dopamine.', etapes: ['La recapture est bloquée.', 'La dopamine stimule plus longtemps.'] },
    },
    {
      id: 'e-dependance',
      titre: 'Récompense, tolérance, dépendance',
      approches: [
        {
          titre: 'Le cerveau s’adapte',
          texte: 'Tu sais que la cocaïne augmente la dopamine dans la fente. La dopamine est le neurotransmetteur du CIRCUIT DE LA RÉCOMPENSE, qui donne une sensation de plaisir. Beaucoup de drogues le stimulent.\n\nAvec des prises répétées, le cerveau s’adapte (par exemple en réduisant ses récepteurs) : il faut une dose plus forte pour le même effet, c’est la TOLÉRANCE. Puis la personne ne peut plus s’en passer, et l’arrêt provoque un malaise : c’est la DÉPENDANCE. Le détournement de médicaments comme le tramadol en est aussi une forme.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Tolérance : il en faut plus. Dépendance : on ne peut plus s’en passer.',
        },
      ],
      exemple: { enonce: 'Un fumeur qui passe de 5 à 15 cigarettes par jour.', etapes: ['Effet moindre à dose égale.', 'Tolérance.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Imiter un neurotransmetteur : nicotine (acétylcholine), héroïne et morphine (endorphines).\nBloquer la recapture : cocaïne (dopamine).\nCircuit de la récompense : dopamine, plaisir.\nTolérance : besoin d’une dose plus forte ; dépendance : impossibilité de s’en passer.',
        },
        {
          titre: 'Se vérifier',
          texte: 'La drogue se fixe-t-elle sur un récepteur, ou empêche-t-elle l’élimination ?',
        },
      ],
      exemple: { enonce: 'Morphine.', etapes: ['Imite les endorphines.'] },
    },
    {
      id: 'x-recapture',
      titre: 'Bloquer la recapture n’est pas imiter',
      approches: [
        {
          titre: 'Deux actions différentes',
          texte: 'Une drogue qui IMITE se fixe elle-même sur les récepteurs à la place du neurotransmetteur. Une drogue qui BLOQUE LA RECAPTURE ne touche pas les récepteurs : elle empêche le neurotransmetteur naturel d’être récupéré, donc il s’accumule et stimule plus longtemps. La cocaïne agit ainsi sur la dopamine.',
        },
        {
          titre: 'Repère',
          texte: 'Nicotine : imite. Cocaïne : bloque la recapture.',
        },
      ],
      exemple: { enonce: 'Plus de dopamine naturelle dans la fente.', etapes: ['Recapture bloquée.'] },
    },
    {
      id: 'x-tolerance',
      titre: 'Tolérance ou dépendance ?',
      approches: [
        {
          titre: 'Deux étapes',
          texte: 'La TOLÉRANCE, c’est la diminution de l’effet : il faut augmenter la dose pour ressentir la même chose. La DÉPENDANCE, c’est le besoin : la personne ne peut plus arrêter sans malaise. La tolérance précède souvent la dépendance, mais ce ne sont pas les mêmes choses.',
        },
        {
          titre: 'Repère',
          texte: '« Il m’en faut plus » : tolérance. « Je ne peux pas arrêter » : dépendance.',
        },
      ],
      exemple: { enonce: 'Malaise, tremblements à l’arrêt.', etapes: ['Signe de dépendance.'] },
    },
  ],

  hypotheses: [
    { id: 'recapture-imiter', erreurId: 'svt.nerf.mode-action-drogue', libelle: 'tu as peut-être confondu une drogue qui imite un neurotransmetteur et une drogue qui bloque sa recapture', sondes: ['s-recapture'], explication: 'x-recapture', transferts: ['t-recapture'] },
    { id: 'tolerance-dependance', erreurId: 'svt.nerf.tolerance-dependance', libelle: 'tu as peut-être confondu tolérance et dépendance', sondes: ['s-tolerance'], explication: 'x-tolerance', transferts: ['t-tolerance'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-imiter',
      accompagnement: { nouveauxCas: ['v-recapture', 'v-imiter'] },
      enonce: 'La nicotine se fixe sur les récepteurs de l’acétylcholine. Elle agit en :',
      format: { kind: 'choix', choix: ['imitant l’acétylcholine', 'bloquant la recapture', 'détruisant les récepteurs', 'bloquant l’entrée de Ca²⁺'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'imiter', contexte: 'nicotine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recapture-imiter'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Elle se fixe elle-même sur les récepteurs : elle imite.' },
        { si: { choix: 2 }, texte: 'Elle les active, elle ne les détruit pas.' },
        { si: { choix: 3 }, texte: 'Elle agit côté postsynaptique, sur les récepteurs.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Elle imite l’acétylcholine.',
    },
    {
      id: 'q-recapture',
      accompagnement: { raisonnement: 'r-fente', guidage: ['g-cocaine'], nouveauxCas: ['v-recompense', 'v-recapture'] },
      enonce: 'Classe chaque substance selon son mode d’action.',
      format: {
        kind: 'classement',
        elements: ['Nicotine', 'Cocaïne', 'Morphine', 'Héroïne'],
        categories: [{ id: 'imite', label: 'Imite un neurotransmetteur' }, { id: 'recapture', label: 'Bloque la recapture' }],
        attendu: ['imite', 'recapture', 'imite', 'imite'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mode-action', contexte: 'classer' } },
      indice: 'Laquelle laisse la dopamine plus longtemps dans la fente ?',
      diagnostics: [{ si: { element: 1, categorie: 'imite' }, hypotheses: ['recapture-imiter'] }, { si: { element: 0, categorie: 'recapture' }, hypotheses: ['recapture-imiter'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'imite' }, texte: 'La cocaïne empêche la recapture de la dopamine.' },
        { si: { element: 0, categorie: 'recapture' }, texte: 'La nicotine se fixe sur les récepteurs à acétylcholine.' },
        { si: { element: 2, categorie: 'recapture' }, texte: 'La morphine imite les endorphines.' },
        { si: { element: 3, categorie: 'recapture' }, texte: 'L’héroïne imite les endorphines.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Seule la cocaïne bloque la recapture.',
    },
    {
      id: 'q-recompense',
      accompagnement: { nouveauxCas: ['v-tolerance', 'v-recompense'] },
      enonce: 'Le neurotransmetteur principal du circuit de la récompense est :',
      format: { kind: 'choix', choix: ['la dopamine', 'l’acétylcholine', 'le calcium', 'l’ATP'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'recompense', contexte: 'neurotransmetteur' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’acétylcholine agit notamment à la jonction nerf-muscle.' },
        { si: { choix: 2 }, texte: 'Le Ca²⁺ est un ion, pas un neurotransmetteur.' },
        { si: { choix: 3 }, texte: 'L’ATP est la monnaie énergétique.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La dopamine.',
    },
    {
      id: 'q-tolerance',
      accompagnement: { nouveauxCas: ['v-imiter', 'v-tolerance'] },
      enonce: 'Une personne doit prendre une dose de plus en plus forte d’une substance pour ressentir le même effet. C’est :',
      format: { kind: 'choix', choix: ['la tolérance', 'la dépendance', 'la sommation', 'l’exocytose'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'tolerance', contexte: 'dose' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tolerance-dependance'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La dépendance, c’est ne plus pouvoir s’en passer.' },
        { si: { choix: 2 }, texte: 'La sommation additionne des potentiels postsynaptiques.' },
        { si: { choix: 3 }, texte: 'L’exocytose libère le neurotransmetteur.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Besoin d’une dose plus forte : tolérance.',
    },

    // ─── Variantes ───
    {
      id: 'v-imiter',
      accompagnement: { nouveauxCas: ['v-recapture', 'v-recompense'] },
      enonce: 'L’héroïne et la morphine imitent :',
      format: { kind: 'choix', choix: ['les endorphines', 'la dopamine', 'l’acétylcholine', 'l’insuline'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'imiter', contexte: 'opiaces' } },
      retourJuste: 'Oui.',
      retourFaux: 'Les endorphines.',
    },
    {
      id: 'v-recapture',
      accompagnement: { nouveauxCas: ['v-recompense', 'v-tolerance'] },
      enonce: 'Avec la cocaïne, la quantité de dopamine dans la fente synaptique :',
      format: { kind: 'choix', choix: ['augmente', 'diminue', 'reste la même', 'devient nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mode-action', contexte: 'dopamine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recapture-imiter'] }],
      retourJuste: 'Oui : elle n’est plus recaptée.',
      retourFaux: 'Elle augmente.',
    },
    {
      id: 'v-recompense',
      accompagnement: { nouveauxCas: ['v-tolerance', 'v-imiter'] },
      enonce: 'Pourquoi beaucoup de drogues procurent-elles du plaisir ?',
      format: { kind: 'choix', choix: ['Elles stimulent le circuit de la récompense', 'Elles nourrissent les neurones', 'Elles bloquent tous les neurones', 'Elles augmentent la myéline'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'recompense', contexte: 'plaisir' } },
      retourJuste: 'Oui.',
      retourFaux: 'Circuit de la récompense.',
    },
    {
      id: 'v-tolerance',
      accompagnement: { nouveauxCas: ['v-imiter', 'v-recapture'] },
      enonce: 'Un ancien consommateur ressent malaise et irritabilité dès qu’il arrête. C’est un signe de :',
      format: { kind: 'choix', choix: ['dépendance', 'tolérance', 'sommation', 'guérison'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'tolerance', contexte: 'arret' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tolerance-dependance'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Dépendance.',
    },

    // ─── Transferts ───
    {
      id: 't-recapture',
      enonce: 'Un médicament antidépresseur empêche la recapture de la sérotonine. Il agit comme :',
      format: { kind: 'choix', choix: ['la cocaïne, mais sur la sérotonine', 'la nicotine', 'la morphine', 'un récepteur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mode-action', contexte: 'antidepresseur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recapture-imiter'] }, { si: { choix: 2 }, hypotheses: ['recapture-imiter'] }],
      retourJuste: 'Oui : même mécanisme, autre neurotransmetteur.',
      retourFaux: 'Blocage de la recapture, comme la cocaïne.',
    },
    {
      id: 't-tolerance',
      enonce: 'Un jeune qui détourne du tramadol dit : « Au début un comprimé suffisait, maintenant il m’en faut trois. » Ce qu’il décrit est :',
      format: { kind: 'choix', choix: ['la tolérance', 'la dépendance seulement', 'un effet sans lien avec le cerveau', 'une sommation'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'tolerance', contexte: 'tramadol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tolerance-dependance'] }],
      retourJuste: 'Oui, signe d’alerte vers la dépendance.',
      retourFaux: 'Il en faut plus : tolérance.',
    },

    // ─── Sondes ───
    {
      id: 's-recapture',
      enonce: 'La cocaïne :',
      format: { kind: 'choix', choix: ['bloque la recapture de la dopamine', 'imite la dopamine'], bonne: 0 },
      sonde: { hypothese: 'recapture-imiter', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle bloque la recapture.',
    },
    {
      id: 's-tolerance',
      enonce: '« Il me faut une dose plus forte pour le même effet » décrit :',
      format: { kind: 'choix', choix: ['la tolérance', 'la dépendance'], bonne: 0 },
      sonde: { hypothese: 'tolerance-dependance', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La tolérance.',
    },

    // ─── Appui ───
    {
      id: 'r-fente',
      appui: 'raisonnement',
      enonce: 'Si la dopamine n’est plus recaptée, elle reste dans la fente :',
      format: { kind: 'choix', choix: ['plus longtemps', 'moins longtemps'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recapture-imiter'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La recapture la retirait de la fente.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Plus longtemps.',
    },
    {
      id: 'g-cocaine',
      appui: 'guidage',
      enonce: 'La substance qui produit cet effet sur la dopamine est :',
      format: { kind: 'choix', choix: ['la cocaïne', 'la nicotine'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recapture-imiter'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La nicotine se fixe sur les récepteurs à acétylcholine.' }],
      retourJuste: 'Exact : les autres imitent un neurotransmetteur.',
      retourFaux: 'La cocaïne.',
    },
  ],
};

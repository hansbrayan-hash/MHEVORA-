import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Neurophysiologie, sous-chapitre « neurone et synapse ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la cellule (noyau, membrane) et la pompe Na⁺/K⁺ (échanges cellulaires).
 */

export const SEANCE_SVT_NEURONE: Seance = {
  id: 'seance-svt-neurone',
  titre: 'Neurone et synapse',
  subjectId: 'svt',
  objectif: 'Décrire la structure d’un neurone (corps cellulaire, dendrites, axone, myéline, nœuds de Ranvier, terminaisons), le sens de circulation du message et l’organisation d’une synapse chimique.',
  objectifs: [
    'Nommer les parties d’un neurone.',
    'Donner le sens du message dans le neurone.',
    'Décrire une synapse.',
    'Situer la myéline et les nœuds de Ranvier.',
  ],
  chapterId: 'neurophysiologie',
  notions: ['message-nerveux'],
  competencyId: 'svt.nerf.synapse',
  sousChapitre: 'svt/neurophysiologie/neurone-synapse',
  review: 'pending',
  variantes: {
    'q-parties': ['v-parties'],
    'q-sens': ['v-sens'],
    'q-synapse': ['v-synapse'],
    'q-myeline': ['v-myeline'],
  },
  limite: 'Description structurale ; le fonctionnement électrique est vu dans la séance suivante.',

  deroule: [
    { kind: 'explication', id: 'e-neurone' },
    { kind: 'question', id: 'q-parties' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-synapse' },
    { kind: 'question', id: 'q-synapse' },
    { kind: 'question', id: 'q-myeline' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-neurone',
      titre: 'Le neurone, une cellule qui conduit',
      approches: [
        {
          titre: 'Ses parties',
          texte: 'Tu connais la cellule et son noyau. Le NEURONE est une cellule nerveuse spécialisée :\n• le CORPS CELLULAIRE contient le noyau ;\n• les DENDRITES, courtes et ramifiées, REÇOIVENT les messages ;\n• l’AXONE, long prolongement, CONDUIT le message jusqu’aux TERMINAISONS.\n\nLe message va donc : dendrites → corps cellulaire → axone → terminaisons. Beaucoup d’axones sont entourés d’une GAINE DE MYÉLINE, isolante, interrompue par les NŒUDS DE RANVIER.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Dendrites = antennes ; axone = câble ; myéline = gaine isolante du câble.',
        },
      ],
      exemple: { enonce: 'Un neurone moteur de la moelle épinière.', etapes: ['Corps cellulaire dans la moelle.', 'Axone jusqu’au muscle de la jambe.'] },
    },
    {
      id: 'e-synapse',
      titre: 'La synapse : le point de contact',
      approches: [
        {
          titre: 'Deux cellules séparées',
          texte: 'Tu sais que l’axone se termine par des terminaisons. Une SYNAPSE chimique relie la terminaison d’un neurone PRÉSYNAPTIQUE à une autre cellule (neurone, muscle), dite POSTSYNAPTIQUE. Les deux membranes ne se touchent pas : elles sont séparées par la FENTE SYNAPTIQUE.\n\nLa terminaison présynaptique contient des VÉSICULES remplies de NEUROTRANSMETTEUR ; la membrane postsynaptique porte des RÉCEPTEURS.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un petit fossé (la fente) que le message franchit grâce à une substance chimique.',
        },
      ],
      exemple: { enonce: 'Jonction neurone-muscle.', etapes: ['Neurone : présynaptique.', 'Fibre musculaire : postsynaptique.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Neurone : dendrites (reçoivent), corps cellulaire (noyau), axone (conduit), terminaisons.\nSens : dendrites → corps → axone → terminaisons.\nMyéline isolante, interrompue par les nœuds de Ranvier.\nSynapse : élément présynaptique (vésicules), fente synaptique, élément postsynaptique (récepteurs).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Vésicules : avant la fente ; récepteurs : après.',
        },
      ],
      exemple: { enonce: 'Où est le noyau ?', etapes: ['Dans le corps cellulaire.'] },
    },
    {
      id: 'x-sens',
      titre: 'Le message entre par les dendrites',
      approches: [
        {
          titre: 'Un sens unique',
          texte: 'Les dendrites reçoivent les messages des autres neurones ; le corps cellulaire les rassemble ; l’axone les emmène vers les terminaisons, qui les transmettent à la cellule suivante. Le message ne part donc pas de l’axone vers les dendrites.',
        },
        {
          titre: 'Repère',
          texte: 'Dendrite → corps → axone → terminaison.',
        },
      ],
      exemple: { enonce: 'Message reçu sur une dendrite.', etapes: ['Il sortira par les terminaisons de l’axone.'] },
    },
    {
      id: 'x-synapse',
      titre: 'Avant et après la fente',
      approches: [
        {
          titre: 'Qui contient quoi',
          texte: 'Le neurone PRÉ-synaptique est AVANT la fente : c’est lui qui libère le neurotransmetteur, stocké dans ses vésicules. La cellule POST-synaptique est APRÈS : elle porte les récepteurs qui captent ce neurotransmetteur. Les deux membranes restent séparées par la fente.',
        },
        {
          titre: 'Repère',
          texte: 'Pré = avant (vésicules) ; post = après (récepteurs).',
        },
      ],
      exemple: { enonce: 'Où se trouvent les récepteurs à acétylcholine d’un muscle ?', etapes: ['Sur la membrane postsynaptique, côté muscle.'] },
    },
  ],

  hypotheses: [
    { id: 'sens-inverse', erreurId: 'svt.nerf.sens-neurone', libelle: 'tu as peut-être inversé le sens du message dans le neurone (axone vers dendrites)', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
    { id: 'pre-post', erreurId: 'svt.nerf.pre-post', libelle: 'tu as peut-être inversé élément présynaptique et élément postsynaptique', sondes: ['s-synapse'], explication: 'x-synapse', transferts: ['t-synapse'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-parties',
      accompagnement: { nouveauxCas: ['v-sens', 'v-parties'] },
      enonce: 'Associe chaque partie du neurone à son rôle.',
      format: {
        kind: 'classement',
        elements: ['Dendrites', 'Corps cellulaire', 'Axone', 'Gaine de myéline'],
        categories: [{ id: 'recoit', label: 'Reçoit le message' }, { id: 'noyau', label: 'Contient le noyau' }, { id: 'conduit', label: 'Conduit le message au loin' }, { id: 'isole', label: 'Isole l’axone' }],
        attendu: ['recoit', 'noyau', 'conduit', 'isole'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'parties-neurone', contexte: 'roles' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'conduit' }, texte: 'Les dendrites, courtes, reçoivent.' },
        { si: { element: 2, categorie: 'recoit' }, texte: 'L’axone emmène le message vers les terminaisons.' },
        { si: { element: 1, categorie: 'conduit' }, texte: 'Le corps cellulaire contient le noyau.' },
        { si: { element: 3, categorie: 'conduit' }, texte: 'La myéline entoure l’axone et l’isole.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Dendrites reçoivent, corps contient le noyau, axone conduit, myéline isole.',
    },
    {
      id: 'q-sens',
      accompagnement: { raisonnement: 'r-recoit', guidage: ['g-sort'], nouveauxCas: ['v-synapse', 'v-sens'] },
      enonce: 'Range les étapes du trajet du message dans un neurone.',
      format: { kind: 'ordre', etapes: ['Dendrites', 'Corps cellulaire', 'Axone', 'Terminaisons'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-message', contexte: 'trajet' } },
      indice: 'Commence par la partie qui reçoit.',
      retourJuste: 'Oui.',
      retourFaux: 'Dendrites, corps, axone, terminaisons.',
    },
    {
      id: 'q-synapse',
      accompagnement: { nouveauxCas: ['v-myeline', 'v-synapse'] },
      enonce: 'Dans une synapse, les vésicules de neurotransmetteur se trouvent :',
      format: { kind: 'choix', choix: ['dans la terminaison présynaptique', 'dans la cellule postsynaptique', 'dans la fente', 'dans le noyau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'synapse', contexte: 'vesicules' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pre-post'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La cellule postsynaptique porte les récepteurs.' },
        { si: { choix: 2 }, texte: 'La fente reçoit le neurotransmetteur une fois libéré.' },
        { si: { choix: 3 }, texte: 'Elles sont dans les terminaisons de l’axone.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Avant la fente : présynaptique.',
    },
    {
      id: 'q-myeline',
      accompagnement: { nouveauxCas: ['v-parties', 'v-myeline'] },
      enonce: 'Les nœuds de Ranvier sont :',
      format: { kind: 'choix', choix: ['des interruptions de la gaine de myéline', 'des noyaux de neurones', 'des vésicules', 'des dendrites'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'myeline', contexte: 'noeuds' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le noyau est dans le corps cellulaire.' },
        { si: { choix: 2 }, texte: 'Les vésicules sont dans les terminaisons.' },
        { si: { choix: 3 }, texte: 'Ils sont sur l’axone.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Interruptions de la myéline.',
    },

    // ─── Variantes ───
    {
      id: 'v-parties',
      accompagnement: { nouveauxCas: ['v-sens', 'v-synapse'] },
      enonce: 'La partie du neurone qui contient le noyau est :',
      format: { kind: 'choix', choix: ['le corps cellulaire', 'l’axone', 'la dendrite', 'la myéline'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'parties-neurone', contexte: 'noyau' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le corps cellulaire.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-synapse', 'v-myeline'] },
      enonce: 'Le message nerveux quitte le neurone par :',
      format: { kind: 'choix', choix: ['les terminaisons de l’axone', 'les dendrites', 'le noyau', 'les nœuds de Ranvier'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-message', contexte: 'sortie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Par les terminaisons.',
    },
    {
      id: 'v-synapse',
      accompagnement: { nouveauxCas: ['v-myeline', 'v-parties'] },
      enonce: 'Les récepteurs du neurotransmetteur sont situés :',
      format: { kind: 'choix', choix: ['sur la membrane postsynaptique', 'dans les vésicules', 'sur la myéline', 'dans le noyau présynaptique'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'synapse', contexte: 'recepteurs' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pre-post'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sur la membrane postsynaptique.',
    },
    {
      id: 'v-myeline',
      accompagnement: { nouveauxCas: ['v-parties', 'v-sens'] },
      enonce: 'La gaine de myéline entoure :',
      format: { kind: 'choix', choix: ['l’axone', 'le noyau', 'les dendrites seulement', 'la fente synaptique'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'myeline', contexte: 'position' } },
      retourJuste: 'Oui.',
      retourFaux: 'L’axone.',
    },

    // ─── Transferts ───
    {
      id: 't-sens',
      enonce: 'Un neurone A est relié à un neurone B : les terminaisons de A touchent presque les dendrites de B. Dans quel sens passe le message ?',
      format: { kind: 'choix', choix: ['De A vers B', 'De B vers A', 'Dans les deux sens', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-message', contexte: 'deux-neurones' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }, { si: { choix: 2 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Des terminaisons de A vers les dendrites de B.',
    },
    {
      id: 't-synapse',
      enonce: 'À la jonction nerf-muscle, quel élément est postsynaptique ?',
      format: { kind: 'choix', choix: ['La fibre musculaire', 'La terminaison du neurone', 'La fente', 'Les vésicules'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'synapse', contexte: 'muscle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pre-post'] }, { si: { choix: 3 }, hypotheses: ['pre-post'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le muscle reçoit : postsynaptique.',
    },

    // ─── Sondes ───
    {
      id: 's-sens',
      enonce: 'Le message nerveux entre dans le neurone par :',
      format: { kind: 'choix', choix: ['les dendrites', 'l’axone'], bonne: 0 },
      sonde: { hypothese: 'sens-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Les dendrites.',
    },
    {
      id: 's-synapse',
      enonce: 'L’élément qui libère le neurotransmetteur est :',
      format: { kind: 'choix', choix: ['présynaptique', 'postsynaptique'], bonne: 0 },
      sonde: { hypothese: 'pre-post', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Présynaptique.',
    },

    // ─── Appui ───
    {
      id: 'r-recoit',
      appui: 'raisonnement',
      enonce: 'Quelle partie du neurone reçoit les messages ?',
      format: { kind: 'choix', choix: ['Les dendrites', 'Les terminaisons'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Les terminaisons transmettent à la cellule suivante.' }],
      retourJuste: 'Exact : le trajet commence là.',
      retourFaux: 'Les dendrites.',
    },
    {
      id: 'g-sort',
      appui: 'guidage',
      enonce: 'Après le corps cellulaire, le message emprunte :',
      format: { kind: 'choix', choix: ['l’axone', 'les dendrites'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Les dendrites sont l’entrée, pas la sortie.' }],
      retourJuste: 'Exact, jusqu’aux terminaisons.',
      retourFaux: 'L’axone.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Neurophysiologie, sous-chapitre « transmission synaptique ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la structure de la synapse et le potentiel d'action (séances précédentes).
 */

export const SEANCE_SVT_TRANSMISSION_SYNAPTIQUE: Seance = {
  id: 'seance-svt-transmission-synaptique',
  titre: 'La transmission synaptique',
  subjectId: 'svt',
  objectif: 'Ordonner les étapes de la transmission synaptique (entrée de Ca²⁺, exocytose, fixation sur les récepteurs, potentiel postsynaptique, élimination du neurotransmetteur) et expliquer l’intégration par sommation.',
  objectifs: [
    'Ordonner les étapes de la transmission.',
    'Expliquer le rôle du Ca²⁺ et des récepteurs.',
    'Expliquer l’arrêt du message.',
    'Comprendre la sommation.',
  ],
  chapterId: 'neurophysiologie',
  notions: ['message-nerveux'],
  competencyId: 'svt.nerf.synapse',
  sousChapitre: 'svt/neurophysiologie/transmission-synaptique',
  review: 'pending',
  variantes: {
    'q-etapes': ['v-etapes'],
    'q-recepteurs': ['v-recepteurs'],
    'q-arret': ['v-arret'],
    'q-sommation': ['v-sommation'],
  },
  limite: 'Synapses chimiques ; les synapses électriques ne sont pas traitées.',

  deroule: [
    { kind: 'explication', id: 'e-etapes' },
    { kind: 'question', id: 'q-etapes' },
    { kind: 'question', id: 'q-recepteurs' },
    { kind: 'explication', id: 'e-integration' },
    { kind: 'question', id: 'q-arret' },
    { kind: 'question', id: 'q-sommation' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-etapes',
      titre: 'Franchir la fente synaptique',
      approches: [
        {
          titre: 'Cinq étapes',
          texte: 'Tu sais qu’une synapse sépare deux cellules par une fente. Le message électrique ne la saute pas : il devient CHIMIQUE.\n\n1. Le potentiel d’action arrive à la terminaison et fait ENTRER des ions Ca²⁺.\n2. Les vésicules libèrent le NEUROTRANSMETTEUR (acétylcholine, dopamine…) dans la fente : c’est l’EXOCYTOSE.\n3. Le neurotransmetteur se FIXE sur des RÉCEPTEURS spécifiques de la membrane postsynaptique, qui ouvrent des canaux ioniques.\n\n4. Il naît un POTENTIEL POSTSYNAPTIQUE, excitateur ou inhibiteur.\n5. Le neurotransmetteur est DÉGRADÉ par une enzyme ou RECAPTÉ : le message s’arrête.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Électrique → chimique (dans la fente) → électrique.',
        },
      ],
      exemple: { enonce: 'Jonction nerf-muscle.', etapes: ['Acétylcholine libérée.', 'Fixée sur le muscle : il se contracte.'] },
    },
    {
      id: 'e-integration',
      titre: 'Arrêter et additionner',
      approches: [
        {
          titre: 'Élimination et sommation',
          texte: 'Tu sais que le neurotransmetteur ouvre des canaux. S’il restait dans la fente, la stimulation continuerait sans fin : c’est pourquoi il est DÉGRADÉ (l’acétylcholinestérase détruit l’acétylcholine) ou RECAPTÉ par la terminaison.\n\nUn neurone reçoit des milliers de synapses. Il ADDITIONNE les potentiels postsynaptiques excitateurs (+) et inhibiteurs (−) : c’est la SOMMATION. Il ne produit un potentiel d’action que si le total atteint le SEUIL : il INTÈGRE les messages.',
        },
        {
          titre: 'Calcul simple',
          texte: 'Trois excitations de +6 mV et une inhibition de −5 mV : +18 − 5 = +13 mV. Partant de −70 mV, on arrive à −57 mV.',
        },
      ],
      exemple: { enonce: 'Seuil à −55 mV, potentiel atteint −57 mV.', etapes: ['Seuil non atteint.', 'Pas de potentiel d’action.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Ca²⁺ entre → exocytose du neurotransmetteur → fixation sur les récepteurs → potentiel postsynaptique → dégradation ou recapture.\nLes récepteurs sont spécifiques d’un neurotransmetteur.\nSommation des potentiels excitateurs et inhibiteurs ; potentiel d’action si le seuil est atteint.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Sans élimination du neurotransmetteur, la stimulation ne s’arrête pas.',
        },
      ],
      exemple: { enonce: 'Enzyme de dégradation bloquée.', etapes: ['Stimulation prolongée.'] },
    },
    {
      id: 'x-arret',
      titre: 'Pourquoi le message s’arrête',
      approches: [
        {
          titre: 'Le neurotransmetteur doit disparaître',
          texte: 'Tant que le neurotransmetteur reste fixé sur ses récepteurs, la cellule postsynaptique est stimulée. Le message s’arrête parce que le neurotransmetteur est détruit par une enzyme ou recapté. Si on bloque cette élimination, la stimulation est PROLONGÉE, et non supprimée.',
        },
        {
          titre: 'Repère',
          texte: 'Élimination bloquée ⇒ effet plus long.',
        },
      ],
      exemple: { enonce: 'Insecticide qui bloque l’acétylcholinestérase.', etapes: ['Muscles contractés en permanence.'] },
    },
    {
      id: 'x-sommation',
      titre: 'Additionner avant de décider',
      approches: [
        {
          titre: 'Un seul potentiel postsynaptique ne suffit pas toujours',
          texte: 'Un potentiel postsynaptique est petit (quelques mV) et peut être excitateur ou inhibiteur. Le neurone fait la SOMME de tous ceux qu’il reçoit : les inhibiteurs se soustraient. Il ne déclenche un potentiel d’action que si cette somme lui fait atteindre le seuil.',
        },
        {
          titre: 'Repère',
          texte: 'Excitateurs + , inhibiteurs − , puis comparer au seuil.',
        },
      ],
      exemple: { enonce: '+10 mV et −10 mV.', etapes: ['Somme nulle : pas de potentiel d’action.'] },
    },
  ],

  hypotheses: [
    { id: 'blocage-arrete', erreurId: 'svt.nerf.elimination-neurotransmetteur', libelle: 'tu penses peut-être que bloquer la dégradation du neurotransmetteur arrête le message au lieu de le prolonger', sondes: ['s-arret'], explication: 'x-arret', transferts: ['t-arret'] },
    { id: 'sans-sommation', erreurId: 'svt.nerf.sommation', libelle: 'tu as peut-être oublié de soustraire les potentiels inhibiteurs ou de comparer la somme au seuil', sondes: ['s-sommation'], explication: 'x-sommation', transferts: ['t-sommation'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-etapes',
      accompagnement: { nouveauxCas: ['v-recepteurs', 'v-etapes'] },
      enonce: 'Range les étapes de la transmission synaptique.',
      format: { kind: 'ordre', etapes: ['Arrivée du potentiel d’action et entrée de Ca²⁺', 'Exocytose du neurotransmetteur', 'Fixation sur les récepteurs postsynaptiques', 'Naissance d’un potentiel postsynaptique', 'Dégradation ou recapture du neurotransmetteur'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'etapes', contexte: 'ordre' } },
      retourJuste: 'Oui.',
      retourFaux: 'Ca²⁺, exocytose, fixation, potentiel postsynaptique, élimination.',
    },
    {
      id: 'q-recepteurs',
      accompagnement: { nouveauxCas: ['v-arret', 'v-recepteurs'] },
      enonce: 'Que se passe-t-il si l’on bloque les récepteurs postsynaptiques à acétylcholine d’un muscle ?',
      format: { kind: 'choix', choix: ['Le muscle ne se contracte plus', 'Le muscle se contracte plus fort', 'Le neurone ne libère plus rien', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'recepteurs', contexte: 'curare' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans fixation, pas de potentiel postsynaptique.' },
        { si: { choix: 2 }, texte: 'Le neurone libère toujours l’acétylcholine ; elle ne peut juste plus se fixer.' },
        { si: { choix: 3 }, texte: 'La fixation est indispensable.' },
      ],
      retourJuste: 'Oui : c’est l’effet du curare.',
      retourFaux: 'Pas de fixation : pas de contraction.',
    },
    {
      id: 'q-arret',
      accompagnement: { raisonnement: 'r-reste', guidage: ['g-prolonge'], nouveauxCas: ['v-sommation', 'v-arret'] },
      enonce: 'Un produit bloque l’acétylcholinestérase, l’enzyme qui détruit l’acétylcholine. Conséquence sur le muscle ?',
      format: { kind: 'choix', choix: ['Contraction prolongée', 'Paralysie flasque immédiate', 'Aucun effet', 'Plus de libération d’acétylcholine'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'arret', contexte: 'enzyme' } },
      indice: 'L’acétylcholine reste-t-elle plus longtemps sur ses récepteurs ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-arrete'] }, { si: { choix: 2 }, hypotheses: ['blocage-arrete'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’acétylcholine n’est plus détruite : elle stimule plus longtemps.' },
        { si: { choix: 2 }, texte: 'L’élimination est indispensable à l’arrêt du message.' },
        { si: { choix: 3 }, texte: 'La libération n’est pas touchée.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Neurotransmetteur non détruit : stimulation prolongée.',
    },
    {
      id: 'q-sommation',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-sommation'] },
      enonce: 'Un neurone au repos à −70 mV reçoit en même temps +8 mV, +8 mV, +6 mV et −4 mV. Son seuil est −55 mV. Quel potentiel (en mV) atteint-il ?',
      format: { kind: 'nombre', attendu: '-52' },
      evaluation: { niveau: 'application', situation: { capacite: 'sommation', contexte: 'calcul' } },
      indice: 'Somme : 8 + 8 + 6 − 4, à ajouter à −70.',
      diagnostics: [{ si: { valeur: '-44' }, hypotheses: ['sans-sommation'] }],
      pourquoiFaux: [{ si: { valeur: '-44' }, texte: 'Le −4 mV est inhibiteur : il se soustrait.' }],
      retourJuste: 'Oui : −52 > −55, un potentiel d’action naît.',
      retourFaux: '−70 + 18 = −52 mV.',
    },

    // ─── Variantes ───
    {
      id: 'v-etapes',
      accompagnement: { nouveauxCas: ['v-recepteurs', 'v-arret'] },
      enonce: 'Quel ion déclenche la libération du neurotransmetteur ?',
      format: { kind: 'choix', choix: ['Ca²⁺', 'Na⁺', 'K⁺', 'Cl⁻'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'etapes', contexte: 'calcium' } },
      retourJuste: 'Oui.',
      retourFaux: 'Ca²⁺.',
    },
    {
      id: 'v-recepteurs',
      accompagnement: { nouveauxCas: ['v-arret', 'v-sommation'] },
      enonce: 'Un récepteur à dopamine peut-il fixer l’acétylcholine ?',
      format: { kind: 'choix', choix: ['Non, les récepteurs sont spécifiques', 'Oui, tous les récepteurs sont identiques', 'Oui, après dégradation', 'Seulement la nuit'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'recepteurs', contexte: 'specificite' } },
      retourJuste: 'Oui.',
      retourFaux: 'Spécifiques.',
    },
    {
      id: 'v-arret',
      accompagnement: { nouveauxCas: ['v-sommation', 'v-etapes'] },
      enonce: 'Un médicament bloque la recapture d’un neurotransmetteur. Celui-ci reste dans la fente :',
      format: { kind: 'choix', choix: ['plus longtemps, effet renforcé', 'moins longtemps', 'le même temps', 'il disparaît aussitôt'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'arret', contexte: 'recapture' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-arrete'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Plus longtemps.',
    },
    {
      id: 'v-sommation',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-recepteurs'] },
      enonce: 'Repos −70 mV, seuil −55 mV. Le neurone reçoit +5, +5 et −6 mV. Atteint-il le seuil ?',
      format: { kind: 'choix', choix: ['Non (−66 mV)', 'Oui (−54 mV)', 'Oui (−60 mV)', 'Impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sommation', contexte: 'seuil' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-sommation'] }],
      retourJuste: 'Oui.',
      retourFaux: '+5 + 5 − 6 = +4 : −66 mV.',
    },

    // ─── Transferts ───
    {
      id: 't-arret',
      enonce: 'Certains insecticides organophosphorés inhibent l’acétylcholinestérase. Un agriculteur intoxiqué présente des crampes et contractions musculaires. Pourquoi ?',
      format: { kind: 'choix', choix: ['L’acétylcholine s’accumule et stimule les muscles sans arrêt', 'L’acétylcholine n’est plus libérée', 'Les récepteurs sont détruits', 'Le Ca²⁺ ne peut plus entrer'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'arret', contexte: 'insecticide' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-arrete'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Pas de dégradation : stimulation continue.',
    },
    {
      id: 't-sommation',
      enonce: 'Un neurone moteur reçoit à la fois des messages excitateurs (+12 mV au total) et inhibiteurs (−9 mV au total). Repos −70 mV, seuil −55 mV. Le muscle commandé se contracte-t-il ?',
      format: { kind: 'choix', choix: ['Non : −67 mV, seuil non atteint', 'Oui : −58 mV', 'Oui : −49 mV', 'Oui, toujours'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sommation', contexte: 'motoneurone' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-sommation'] }, { si: { choix: 3 }, hypotheses: ['sans-sommation'] }],
      retourJuste: 'Oui.',
      retourFaux: '+12 − 9 = +3 : −67 mV.',
    },

    // ─── Sondes ───
    {
      id: 's-arret',
      enonce: 'Si le neurotransmetteur n’est plus éliminé, son effet est :',
      format: { kind: 'choix', choix: ['prolongé', 'supprimé'], bonne: 0 },
      sonde: { hypothese: 'blocage-arrete', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Prolongé.',
    },
    {
      id: 's-sommation',
      enonce: 'Un potentiel postsynaptique inhibiteur, dans la sommation :',
      format: { kind: 'choix', choix: ['se soustrait', 's’ajoute'], bonne: 0 },
      sonde: { hypothese: 'sans-sommation', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il se soustrait.',
    },

    // ─── Appui ───
    {
      id: 'r-reste',
      appui: 'raisonnement',
      enonce: 'Si l’enzyme est bloquée, l’acétylcholine reste-t-elle fixée plus longtemps ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-arrete'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'C’est l’enzyme qui la faisait disparaître.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-prolonge',
      appui: 'guidage',
      enonce: 'Une acétylcholine qui reste fixée sur le muscle le fait :',
      format: { kind: 'choix', choix: ['se contracter plus longtemps', 's’arrêter'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-arrete'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Sa fixation déclenche la contraction.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Se contracter plus longtemps.',
    },
  ],
};

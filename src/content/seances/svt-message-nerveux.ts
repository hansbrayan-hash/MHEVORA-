import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Neurophysiologie, sous-chapitre « genèse et propagation du message nerveux ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la pompe Na⁺/K⁺ (échanges cellulaires) et la structure du neurone (séance précédente).
 */

export const SEANCE_SVT_MESSAGE_NERVEUX: Seance = {
  id: 'seance-svt-message-nerveux',
  titre: 'Genèse et propagation du message nerveux',
  subjectId: 'svt',
  objectif: 'Expliquer le potentiel de repos (−70 mV) et le potentiel d’action (entrée de Na⁺ puis sortie de K⁺), la loi du tout ou rien, le codage en fréquence, et calculer une vitesse de conduction (conduction saltatoire).',
  objectifs: [
    'Expliquer le potentiel de repos.',
    'Décrire les phases du potentiel d’action.',
    'Appliquer la loi du tout ou rien et le codage en fréquence.',
    'Calculer une vitesse de conduction.',
  ],
  chapterId: 'neurophysiologie',
  notions: ['message-nerveux'],
  competencyId: 'svt.nerf.synapse',
  sousChapitre: 'svt/neurophysiologie/genese-propagation-message-nerveux',
  review: 'pending',
  variantes: {
    'q-repos': ['v-repos'],
    'q-phases': ['v-phases'],
    'q-codage': ['v-codage'],
    'q-vitesse': ['v-vitesse'],
  },
  limite: 'Valeurs indicatives (−70 mV, +30 mV) ; les canaux ioniques sont décrits sans détail moléculaire.',

  deroule: [
    { kind: 'explication', id: 'e-potentiels' },
    { kind: 'question', id: 'q-repos' },
    { kind: 'question', id: 'q-phases' },
    { kind: 'explication', id: 'e-codage' },
    { kind: 'question', id: 'q-codage' },
    { kind: 'question', id: 'q-vitesse' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-potentiels',
      titre: 'Repos et potentiel d’action',
      approches: [
        {
          titre: 'Une membrane chargée',
          texte: 'Tu sais que la pompe Na⁺/K⁺ garde beaucoup de K⁺ dedans et de Na⁺ dehors. Cette répartition rend l’intérieur de la fibre NÉGATIF : environ −70 mV. C’est le POTENTIEL DE REPOS.\n\nSi une stimulation atteint le SEUIL, la membrane s’inverse brièvement :\n• DÉPOLARISATION jusqu’à environ +30 mV, due à l’ENTRÉE de Na⁺ ;\n• REPOLARISATION, due à la SORTIE de K⁺ ;\n• courte HYPERPOLARISATION, puis retour au repos.\nL’ensemble, en environ 1 ms, est le POTENTIEL D’ACTION.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Na⁺ entre : ça monte. K⁺ sort : ça redescend.',
        },
      ],
      exemple: { enonce: 'Enregistrement : −70 mV, puis pic à +30 mV.', etapes: ['Phase montante : entrée de Na⁺.', 'Phase descendante : sortie de K⁺.'] },
    },
    {
      id: 'e-codage',
      titre: 'Tout ou rien, fréquence et vitesse',
      approches: [
        {
          titre: 'Règles du message',
          texte: 'Tu sais qu’il faut atteindre le seuil. LOI DU TOUT OU RIEN : sous le seuil, aucun potentiel d’action ; au-dessus, il a TOUJOURS la même amplitude. Une stimulation plus forte ne donne donc pas un potentiel plus grand, mais PLUS de potentiels par seconde : l’intensité est codée par la FRÉQUENCE.\n\nPropagation : sans myéline, de proche en proche (quelques m/s) ; avec myéline, le potentiel SAUTE d’un nœud de Ranvier à l’autre (conduction SALTATOIRE), jusqu’à environ 100 m/s.',
        },
        {
          titre: 'Calculer une vitesse',
          texte: 'v = d ÷ Δt, avec d en mètres et Δt en secondes. Exemple : 0,030 m en 0,60 ms = 0,00060 s ; v = 0,030 ÷ 0,00060 = 50 m/s.',
        },
      ],
      exemple: { enonce: 'Stimulation deux fois plus forte, au-dessus du seuil.', etapes: ['Même amplitude.', 'Fréquence plus élevée.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Repos : −70 mV (plus de K⁺ dedans, de Na⁺ dehors).\nPotentiel d’action : entrée de Na⁺ (dépolarisation), sortie de K⁺ (repolarisation).\nTout ou rien ; intensité codée par la fréquence.\nFibre myélinisée : conduction saltatoire, plus rapide ; v = d ÷ Δt.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Convertis toujours les ms en s et les cm en m.',
        },
      ],
      exemple: { enonce: '10 cm en 2 ms.', etapes: ['0,10 ÷ 0,002 = 50 m/s.'] },
    },
    {
      id: 'x-amplitude',
      titre: 'Plus fort ne veut pas dire plus grand',
      approches: [
        {
          titre: 'La fréquence code l’intensité',
          texte: 'Une fois le seuil atteint, le potentiel d’action se déclenche entièrement, avec toujours la même amplitude : c’est le tout ou rien. Ce qui change avec une stimulation plus intense, c’est le NOMBRE de potentiels d’action par seconde.',
        },
        {
          titre: 'Repère',
          texte: 'Intensité → fréquence, jamais amplitude.',
        },
      ],
      exemple: { enonce: 'Brûlure légère, puis forte.', etapes: ['Mêmes pics, plus serrés pour la forte.'] },
    },
    {
      id: 'x-ions',
      titre: 'Quel ion fait quoi',
      approches: [
        {
          titre: 'Chaque ion suit son gradient',
          texte: 'Le Na⁺ est plus concentré dehors : quand ses canaux s’ouvrent, il ENTRE et rend l’intérieur positif (dépolarisation). Le K⁺ est plus concentré dedans : quand ses canaux s’ouvrent, il SORT et rend l’intérieur à nouveau négatif (repolarisation).',
        },
        {
          titre: 'Repère',
          texte: 'Na⁺ entre (montée), K⁺ sort (descente).',
        },
      ],
      exemple: { enonce: 'On bloque les canaux à Na⁺.', etapes: ['Plus de dépolarisation : pas de potentiel d’action.'] },
    },
  ],

  hypotheses: [
    { id: 'amplitude-intensite', erreurId: 'svt.nerf.codage-frequence', libelle: 'tu penses peut-être qu’une stimulation plus forte donne un potentiel d’action plus grand', sondes: ['s-codage'], explication: 'x-amplitude', transferts: ['t-codage'] },
    { id: 'ions-inverses', erreurId: 'svt.nerf.ions-potentiel', libelle: 'tu as peut-être inversé les rôles du Na⁺ et du K⁺ dans le potentiel d’action', sondes: ['s-phases'], explication: 'x-ions', transferts: ['t-phases'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-repos',
      accompagnement: { nouveauxCas: ['v-phases', 'v-repos'] },
      enonce: 'Au repos, l’intérieur d’une fibre nerveuse est, par rapport à l’extérieur :',
      format: { kind: 'choix', choix: ['négatif (environ −70 mV)', 'positif (environ +70 mV)', 'neutre (0 mV)', 'positif (+30 mV)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'potentiel-repos', contexte: 'valeur' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’intérieur est négatif au repos.' },
        { si: { choix: 2 }, texte: 'La membrane est polarisée.' },
        { si: { choix: 3 }, texte: '+30 mV, c’est le sommet du potentiel d’action.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Environ −70 mV.',
    },
    {
      id: 'q-phases',
      accompagnement: { raisonnement: 'r-gradient', guidage: ['g-na'], nouveauxCas: ['v-codage', 'v-phases'] },
      enonce: 'Associe chaque phase du potentiel d’action à sa cause.',
      format: {
        kind: 'classement',
        elements: ['Dépolarisation', 'Repolarisation'],
        categories: [{ id: 'na', label: 'Entrée de Na⁺' }, { id: 'k', label: 'Sortie de K⁺' }],
        attendu: ['na', 'k'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'phases-pa', contexte: 'ions' } },
      indice: 'Le Na⁺ est plus concentré dehors : en entrant, il rend l’intérieur positif.',
      diagnostics: [{ si: { element: 0, categorie: 'k' }, hypotheses: ['ions-inverses'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'k' }, texte: 'La montée vient de l’entrée des charges positives Na⁺.' },
        { si: { element: 1, categorie: 'na' }, texte: 'Le retour au négatif vient de la sortie de K⁺.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Na⁺ entre (montée), K⁺ sort (descente).',
    },
    {
      id: 'q-codage',
      accompagnement: { nouveauxCas: ['v-vitesse', 'v-codage'] },
      enonce: 'On augmente l’intensité d’une stimulation déjà supérieure au seuil. Qu’observe-t-on sur la fibre ?',
      format: { kind: 'choix', choix: ['Plus de potentiels d’action par seconde, de même amplitude', 'Des potentiels d’action plus grands', 'Aucun changement', 'Un potentiel de repos plus négatif'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'codage', contexte: 'intensite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amplitude-intensite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tout ou rien : l’amplitude ne change pas.' },
        { si: { choix: 2 }, texte: 'La fréquence augmente.' },
        { si: { choix: 3 }, texte: 'Le repos n’est pas modifié par la stimulation.' },
      ],
      retourJuste: 'Oui : codage en fréquence.',
      retourFaux: 'Même amplitude, fréquence plus élevée.',
    },
    {
      id: 'q-vitesse',
      accompagnement: { nouveauxCas: ['v-repos', 'v-vitesse'] },
      enonce: 'Deux électrodes sont à 6 cm l’une de l’autre sur un nerf. Le potentiel d’action met 1,2 ms pour aller de l’une à l’autre. Calcule la vitesse en m/s.',
      format: { kind: 'nombre', attendu: '50' },
      evaluation: { niveau: 'application', situation: { capacite: 'vitesse', contexte: 'electrodes' } },
      indice: '6 cm = 0,06 m et 1,2 ms = 0,0012 s.',
      pourquoiFaux: [{ si: { valeur: '5' }, texte: 'Convertis bien : 0,06 ÷ 0,0012 = 50.' }, { si: { valeur: '0.05' }, texte: 'Les millisecondes doivent être converties en secondes.' }],
      retourJuste: 'Oui : fibre probablement myélinisée.',
      retourFaux: '0,06 ÷ 0,0012 = 50 m/s.',
    },

    // ─── Variantes ───
    {
      id: 'v-repos',
      accompagnement: { nouveauxCas: ['v-phases', 'v-codage'] },
      enonce: 'Quel mécanisme entretient le potentiel de repos ?',
      format: { kind: 'choix', choix: ['La pompe Na⁺/K⁺', 'La myéline', 'Le neurotransmetteur', 'Le noyau'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'potentiel-repos', contexte: 'pompe' } },
      retourJuste: 'Oui.',
      retourFaux: 'La pompe Na⁺/K⁺.',
    },
    {
      id: 'v-phases',
      accompagnement: { nouveauxCas: ['v-codage', 'v-vitesse'] },
      enonce: 'Un poison bloque les canaux à Na⁺. Que devient le potentiel d’action ?',
      format: { kind: 'choix', choix: ['Il ne se produit plus', 'Il est plus grand', 'Il dure plus longtemps', 'Rien ne change'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'phases-pa', contexte: 'poison' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['ions-inverses'] }],
      retourJuste: 'Oui : plus de dépolarisation.',
      retourFaux: 'Sans entrée de Na⁺, pas de dépolarisation.',
    },
    {
      id: 'v-codage',
      accompagnement: { nouveauxCas: ['v-vitesse', 'v-repos'] },
      enonce: 'Une stimulation inférieure au seuil provoque :',
      format: { kind: 'choix', choix: ['aucun potentiel d’action', 'un petit potentiel d’action', 'un grand potentiel d’action', 'une hyperpolarisation durable'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'codage', contexte: 'seuil' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amplitude-intensite'] }],
      retourJuste: 'Oui : tout ou rien.',
      retourFaux: 'Sous le seuil : rien.',
    },
    {
      id: 'v-vitesse',
      accompagnement: { nouveauxCas: ['v-repos', 'v-phases'] },
      enonce: 'Une fibre conduit à 2 m/s. Combien de millisecondes met le message pour parcourir 4 cm ?',
      format: { kind: 'nombre', attendu: '20' },
      evaluation: { niveau: 'application', situation: { capacite: 'vitesse', contexte: 'duree' } },
      retourJuste: 'Oui : 0,04 ÷ 2 = 0,02 s.',
      retourFaux: 't = d ÷ v = 0,04 ÷ 2 = 0,02 s = 20 ms.',
    },

    // ─── Transferts ───
    {
      id: 't-codage',
      enonce: 'Au toucher, une piqûre forte et une piqûre légère produisent des potentiels d’action de même hauteur dans le nerf. Comment le cerveau sait-il que l’une est plus forte ?',
      format: { kind: 'choix', choix: ['Par la fréquence plus élevée des potentiels', 'Par leur amplitude', 'Il ne peut pas le savoir', 'Par la couleur du message'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'codage', contexte: 'piqure' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['amplitude-intensite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Codage en fréquence.',
    },
    {
      id: 't-phases',
      enonce: 'Le venin du poisson-globe bloque l’entrée de Na⁺ dans les fibres nerveuses. Quelle conséquence ?',
      format: { kind: 'choix', choix: ['Paralysie : plus de dépolarisation, plus de message', 'Messages plus rapides', 'Repolarisation bloquée seulement', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'phases-pa', contexte: 'venin' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['ions-inverses'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sans Na⁺, pas de potentiel d’action.',
    },

    // ─── Sondes ───
    {
      id: 's-codage',
      enonce: 'Plus la stimulation est forte (au-dessus du seuil), plus le potentiel d’action est :',
      format: { kind: 'choix', choix: ['fréquent, de même hauteur', 'haut'], bonne: 0 },
      sonde: { hypothese: 'amplitude-intensite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Fréquent, pas plus haut.',
    },
    {
      id: 's-phases',
      enonce: 'La dépolarisation est due :',
      format: { kind: 'choix', choix: ['à l’entrée de Na⁺', 'à la sortie de K⁺'], bonne: 0 },
      sonde: { hypothese: 'ions-inverses', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À l’entrée de Na⁺.',
    },

    // ─── Appui ───
    {
      id: 'r-gradient',
      appui: 'raisonnement',
      enonce: 'Le Na⁺ est plus concentré à l’extérieur. Quand ses canaux s’ouvrent, il :',
      format: { kind: 'choix', choix: ['entre dans la fibre', 'sort de la fibre'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ions-inverses'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Un ion suit son gradient : du plus concentré au moins concentré.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Il entre.',
    },
    {
      id: 'g-na',
      appui: 'guidage',
      enonce: 'Des charges positives qui entrent rendent l’intérieur :',
      format: { kind: 'choix', choix: ['positif : dépolarisation', 'plus négatif'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ions-inverses'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Ajouter du positif fait monter le potentiel.' }],
      retourJuste: 'Exact : Na⁺ → dépolarisation ; K⁺ qui sort → repolarisation.',
      retourFaux: 'Positif.',
    },
  ],
};

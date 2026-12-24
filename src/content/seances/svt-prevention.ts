import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Géologie, sous-chapitre « prévention des catastrophes ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : risque = aléa + enjeux vulnérables (séance précédente).
 */

export const SEANCE_SVT_PREVENTION: Seance = {
  id: 'seance-svt-prevention',
  titre: 'Prévention des catastrophes',
  subjectId: 'svt',
  objectif: 'Classer des mesures selon les trois niveaux d’action (connaître, prévenir, protéger et secourir) et distinguer les mesures qui réduisent l’aléa de celles qui réduisent la vulnérabilité, sur des situations camerounaises.',
  objectifs: [
    'Citer les trois niveaux d’action.',
    'Classer des mesures de prévention.',
    'Distinguer réduction de l’aléa et de la vulnérabilité.',
    'Proposer des mesures pour un cas concret.',
  ],
  chapterId: 'geologie',
  notions: ['risques-naturels'],
  competencyId: 'svt.risques.prevention',
  sousChapitre: 'svt/geologie/prevention-catastrophes',
  review: 'pending',
  variantes: {
    'q-niveaux': ['v-niveaux'],
    'q-classer': ['v-classer'],
    'q-alea-vuln': ['v-alea-vuln'],
    'q-cas': ['v-cas'],
  },
  limite: 'Mesures générales ; les plans officiels de secours ne sont pas détaillés.',

  deroule: [
    { kind: 'explication', id: 'e-niveaux' },
    { kind: 'question', id: 'q-niveaux' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-agir' },
    { kind: 'question', id: 'q-alea-vuln' },
    { kind: 'question', id: 'q-cas' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-niveaux',
      titre: 'Trois niveaux d’action',
      approches: [
        {
          titre: 'Connaître, prévenir, protéger',
          texte: 'Tu sais que le risque naît d’un aléa et d’enjeux vulnérables. On agit à trois niveaux :\n• CONNAÎTRE : cartographier les zones à risque, surveiller les volcans, les lacs et la météo ;\n• PRÉVENIR : interdire de construire sur les pentes instables et dans les lits des cours d’eau, reboiser, curer les drains, ne pas jeter de déchets dans les caniveaux ;\n\n• PROTÉGER ET SECOURIR : alerter les populations, prévoir des plans d’évacuation, former aux premiers secours.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Savoir où est le danger, l’éviter, puis bien réagir s’il arrive.',
        },
      ],
      exemple: { enonce: 'Sismographes sur le mont Cameroun.', etapes: ['Surveillance.', 'Niveau « connaître ».'] },
    },
    {
      id: 'e-agir',
      titre: 'Agir sur l’aléa ou sur la vulnérabilité',
      approches: [
        {
          titre: 'Deux leviers',
          texte: 'Tu sais classer les mesures par niveau. On peut aussi se demander sur quoi elles agissent :\n• certaines RÉDUISENT L’ALÉA : reboiser et drainer une pente rendent le glissement moins probable ; dégazer le lac Nyos empêche l’accumulation de CO₂ ;\n\n• d’autres RÉDUISENT LA VULNÉRABILITÉ : ne plus construire en zone dangereuse, alerter, évacuer, former la population. L’aléa reste possible, mais il fait moins de dégâts.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Rendre le phénomène moins probable, ou rendre les gens moins exposés.',
        },
      ],
      exemple: { enonce: 'Volcan : on ne peut pas empêcher l’éruption.', etapes: ['On agit sur la vulnérabilité : surveillance, évacuation.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Connaître : cartographier, surveiller.\nPrévenir : réglementer la construction, reboiser, drainer, curer les drains.\nProtéger et secourir : alerter, évacuer, former.\nRéduire l’aléa (reboisement, drainage, dégazage) ou la vulnérabilité (urbanisme, alerte, évacuation).',
        },
        {
          titre: 'Se vérifier',
          texte: 'La mesure change-t-elle le phénomène, ou l’exposition des personnes ?',
        },
      ],
      exemple: { enonce: 'Exercice d’évacuation dans une école.', etapes: ['Protéger et secourir ; réduit la vulnérabilité.'] },
    },
    {
      id: 'x-alea-vuln',
      titre: 'Changer le phénomène ou l’exposition',
      approches: [
        {
          titre: 'La question à se poser',
          texte: 'Une mesure RÉDUIT L’ALÉA si elle rend le phénomène naturel lui-même moins probable ou moins fort (des racines qui retiennent le sol, un drain qui évacue l’eau, un dégazage). Elle RÉDUIT LA VULNÉRABILITÉ si le phénomène reste le même mais touche moins de personnes ou de biens (évacuer, ne pas construire, alerter).',
        },
        {
          titre: 'Repère',
          texte: 'Le phénomène change : aléa. Les gens sont moins exposés : vulnérabilité.',
        },
      ],
      exemple: { enonce: 'Plan d’évacuation.', etapes: ['L’aléa ne change pas : vulnérabilité.'] },
    },
    {
      id: 'x-niveaux',
      titre: 'Prévenir avant, secourir après',
      approches: [
        {
          titre: 'Le moment de l’action',
          texte: 'Prévenir agit AVANT, pour que la catastrophe ait moins de chances d’arriver ou de faire des dégâts (réglementer, reboiser, curer). Protéger et secourir concerne le moment de l’ALERTE et de la crise (évacuer, soigner). Connaître sert de base aux deux : sans carte des zones dangereuses, on ne sait ni où interdire ni qui évacuer.',
        },
        {
          titre: 'Repère',
          texte: 'Carte et surveillance → règles et travaux → alerte et secours.',
        },
      ],
      exemple: { enonce: 'Curage des caniveaux avant la saison des pluies.', etapes: ['Prévenir.'] },
    },
  ],

  hypotheses: [
    { id: 'alea-vulnerabilite', erreurId: 'svt.risques.levier', libelle: 'tu as peut-être confondu une mesure qui réduit l’aléa et une mesure qui réduit la vulnérabilité', sondes: ['s-alea-vuln'], explication: 'x-alea-vuln', transferts: ['t-alea-vuln'] },
    { id: 'niveaux-melanges', erreurId: 'svt.risques.niveaux', libelle: 'tu as peut-être mélangé les niveaux connaître, prévenir et protéger-secourir', sondes: ['s-classer'], explication: 'x-niveaux', transferts: ['t-classer'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-niveaux',
      accompagnement: { nouveauxCas: ['v-classer', 'v-niveaux'] },
      enonce: 'Range les trois niveaux d’action dans l’ordre logique.',
      format: { kind: 'ordre', etapes: ['Connaître (cartographier, surveiller)', 'Prévenir (réglementer, aménager)', 'Protéger et secourir (alerter, évacuer)'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'niveaux', contexte: 'ordre' } },
      retourJuste: 'Oui.',
      retourFaux: 'Connaître, prévenir, protéger-secourir.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-alea-vuln', 'v-classer'] },
      enonce: 'Classe chaque mesure.',
      format: {
        kind: 'classement',
        elements: ['Surveiller l’activité du mont Cameroun', 'Interdire de construire dans le lit d’une rivière', 'Organiser un plan d’évacuation', 'Cartographier les pentes instables'],
        categories: [{ id: 'connaitre', label: 'Connaître' }, { id: 'prevenir', label: 'Prévenir' }, { id: 'proteger', label: 'Protéger et secourir' }],
        attendu: ['connaitre', 'prevenir', 'proteger', 'connaitre'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-mesures', contexte: 'quatre' } },
      diagnostics: [{ si: { element: 2, categorie: 'prevenir' }, hypotheses: ['niveaux-melanges'] }, { si: { element: 1, categorie: 'proteger' }, hypotheses: ['niveaux-melanges'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'prevenir' }, texte: 'Surveiller sert à connaître le danger.' },
        { si: { element: 1, categorie: 'proteger' }, texte: 'Réglementer la construction agit avant : prévenir.' },
        { si: { element: 2, categorie: 'prevenir' }, texte: 'Évacuer, c’est protéger au moment de l’alerte.' },
        { si: { element: 3, categorie: 'prevenir' }, texte: 'Cartographier, c’est connaître.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Surveiller et cartographier : connaître ; interdire : prévenir ; évacuer : protéger.',
    },
    {
      id: 'q-alea-vuln',
      accompagnement: { raisonnement: 'r-phenomene', guidage: ['g-racines'], nouveauxCas: ['v-cas', 'v-alea-vuln'] },
      enonce: 'Reboiser une colline au-dessus d’un quartier :',
      format: { kind: 'choix', choix: ['réduit l’aléa (glissement moins probable)', 'réduit seulement la vulnérabilité', 'n’a aucun effet', 'augmente le risque'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'alea-vulnerabilite', contexte: 'reboisement' } },
      indice: 'Les racines changent-elles le comportement du sol ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alea-vulnerabilite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les racines retiennent le sol : le phénomène lui-même devient moins probable.' },
        { si: { choix: 2 }, texte: 'Les arbres stabilisent la pente.' },
        { si: { choix: 3 }, texte: 'C’est l’inverse.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Racines → sol retenu : l’aléa diminue.',
    },
    {
      id: 'q-cas',
      accompagnement: { nouveauxCas: ['v-niveaux', 'v-cas'] },
      enonce: 'Un quartier est construit au pied d’une colline déboisée, sur un sol argileux ; des fissures apparaissent à chaque saison des pluies. Quelle série de mesures est la plus complète ?',
      format: { kind: 'choix', choix: ['Reboiser, drainer, surveiller les fissures, ne plus construire, prévoir l’évacuation', 'Construire davantage pour tasser le sol', 'Attendre la saison sèche', 'Arroser la colline'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'cas', contexte: 'quartier-colline' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Plus de constructions augmentent la charge et les enjeux.' },
        { si: { choix: 2 }, texte: 'Le danger revient chaque saison des pluies.' },
        { si: { choix: 3 }, texte: 'Plus d’eau aggrave le glissement.' },
      ],
      retourJuste: 'Oui : aléa et vulnérabilité réduits.',
      retourFaux: 'Agir sur l’aléa et sur la vulnérabilité.',
    },

    // ─── Variantes ───
    {
      id: 'v-niveaux',
      accompagnement: { nouveauxCas: ['v-classer', 'v-alea-vuln'] },
      enonce: 'Former les élèves aux gestes de premiers secours relève du niveau :',
      format: { kind: 'choix', choix: ['protéger et secourir', 'connaître', 'prévenir l’aléa', 'aucun'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'niveaux', contexte: 'secours' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['niveaux-melanges'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Protéger et secourir.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-alea-vuln', 'v-cas'] },
      enonce: 'Curer les drains avant la saison des pluies est une mesure de :',
      format: { kind: 'choix', choix: ['prévention', 'connaissance', 'secours', 'aucune utilité'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-mesures', contexte: 'drains' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['niveaux-melanges'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Prévention.',
    },
    {
      id: 'v-alea-vuln',
      accompagnement: { nouveauxCas: ['v-cas', 'v-niveaux'] },
      enonce: 'Un système d’alerte par SMS avant une crue :',
      format: { kind: 'choix', choix: ['réduit la vulnérabilité', 'réduit l’aléa', 'empêche la crue', 'augmente l’aléa'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'alea-vulnerabilite', contexte: 'alerte' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alea-vulnerabilite'] }, { si: { choix: 2 }, hypotheses: ['alea-vulnerabilite'] }],
      retourJuste: 'Oui : la crue a lieu, mais les gens se mettent à l’abri.',
      retourFaux: 'La crue reste la même : vulnérabilité.',
    },
    {
      id: 'v-cas',
      accompagnement: { nouveauxCas: ['v-niveaux', 'v-classer'] },
      enonce: 'Contre les inondations d’un quartier de Yaoundé, quelle mesure proposer en premier ?',
      format: { kind: 'choix', choix: ['Ne plus jeter les déchets dans les caniveaux et les curer', 'Construire dans les marécages', 'Bétonner tous les jardins', 'Couper les arbres'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'cas', contexte: 'yaounde' } },
      retourJuste: 'Oui.',
      retourFaux: 'Garder les drains dégagés.',
    },

    // ─── Transferts ───
    {
      id: 't-alea-vuln',
      enonce: 'Au mont Cameroun, on ne peut pas empêcher une éruption. Sur quoi faut-il surtout agir ?',
      format: { kind: 'choix', choix: ['La vulnérabilité : surveillance, alerte, évacuation, urbanisme', 'L’aléa : boucher le cratère', 'Rien n’est possible', 'L’aléa : arroser la lave'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'alea-vulnerabilite', contexte: 'volcan' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alea-vulnerabilite'] }, { si: { choix: 3 }, hypotheses: ['alea-vulnerabilite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Aléa incontrôlable : réduire la vulnérabilité.',
    },
    {
      id: 't-classer',
      enonce: 'Une commune installe des pluviomètres et publie une carte des quartiers inondables. À quel niveau d’action cela correspond-il ?',
      format: { kind: 'choix', choix: ['Connaître', 'Secourir', 'Évacuer', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-mesures', contexte: 'commune' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['niveaux-melanges'] }, { si: { choix: 2 }, hypotheses: ['niveaux-melanges'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Surveiller et cartographier : connaître.',
    },

    // ─── Sondes ───
    {
      id: 's-alea-vuln',
      enonce: 'Évacuer la population avant une crue réduit :',
      format: { kind: 'choix', choix: ['la vulnérabilité', 'l’aléa'], bonne: 0 },
      sonde: { hypothese: 'alea-vulnerabilite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La vulnérabilité.',
    },
    {
      id: 's-classer',
      enonce: 'Cartographier les zones à risque, c’est :',
      format: { kind: 'choix', choix: ['connaître', 'secourir'], bonne: 0 },
      sonde: { hypothese: 'niveaux-melanges', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Connaître.',
    },

    // ─── Appui ───
    {
      id: 'r-phenomene',
      appui: 'raisonnement',
      enonce: 'Le reboisement change-t-il la probabilité du glissement lui-même ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alea-vulnerabilite'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Les racines retiennent le sol et l’eau s’infiltre mieux.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-racines',
      appui: 'guidage',
      enonce: 'Une mesure qui change le phénomène naturel lui-même réduit :',
      format: { kind: 'choix', choix: ['l’aléa', 'la vulnérabilité'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alea-vulnerabilite'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La vulnérabilité concerne l’exposition des personnes.' }],
      retourJuste: 'Exact.',
      retourFaux: 'L’aléa.',
    },
  ],
};

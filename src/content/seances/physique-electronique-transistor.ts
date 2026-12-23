import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Électronique, sous-chapitre « transistor en commutation ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'interrupteur et le capteur en pont diviseur (séance précédente).
 */

export const SEANCE_PHYSIQUE_ELECTRONIQUE_TRANSISTOR: Seance = {
  id: 'seance-physique-electronique-transistor',
  titre: 'Le transistor en commutation',
  subjectId: 'physique',
  objectif: 'Savoir qu’un transistor NPN se comporte comme un interrupteur commandé par le courant de base : bloqué si I_B = 0, saturé si I_B est suffisant, et l’utiliser dans un détecteur.',
  objectifs: [
    'Connaître les trois bornes d’un transistor NPN.',
    'Savoir qu’un petit courant de base commande un grand courant de collecteur.',
    'Distinguer l’état bloqué et l’état saturé.',
    'Expliquer le fonctionnement d’un détecteur (obscurité, température).',
  ],
  chapterId: 'electronique',
  notions: ['capteurs'],
  competencyId: 'physique.electronique.montage',
  sousChapitre: 'physique/electronique/transistor-commutation',
  review: 'pending',
  variantes: {
    'q-bornes': ['v-bornes'],
    'q-etats': ['v-etats'],
    'q-gain': ['v-gain'],
    'q-detecteur': ['v-detecteur'],
  },
  limite: 'Fonctionnement en tout-ou-rien ; le transistor en amplification n’est pas au programme ici.',

  deroule: [
    { kind: 'explication', id: 'e-transistor' },
    { kind: 'question', id: 'q-bornes' },
    { kind: 'question', id: 'q-etats' },
    { kind: 'question', id: 'q-gain' },
    { kind: 'explication', id: 'e-detecteur' },
    { kind: 'question', id: 'q-detecteur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-transistor',
      titre: 'Un interrupteur commandé',
      approches: [
        {
          titre: 'Trois bornes, deux états',
          texte: 'Tu connais l’interrupteur, qu’on ouvre ou ferme à la main. Un transistor NPN est un interrupteur que l’on commande… avec un petit courant.\n\nIl a trois bornes : la base B, le collecteur C, l’émetteur E. Un faible courant de base I_B commande un courant de collecteur I_C beaucoup plus intense (I_C ≈ β × I_B, β : quelques centaines).\n\nEn commutation :\n• I_B = 0 : transistor BLOQUÉ, I_C = 0 (interrupteur ouvert entre C et E) ;\n• I_B assez grand : transistor SATURÉ, U_CE ≈ 0 (interrupteur fermé).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un tout petit courant dans la base « ouvre la porte » à un gros courant entre collecteur et émetteur.\n\nExemple : avec β = 100, I_B = 1 mA permet jusqu’à I_C = 100 mA.',
        },
      ],
      exemple: { enonce: 'β = 200, I_B = 0,5 mA (sans saturation). Courant de collecteur ?', etapes: ['I_C = β × I_B.', 'I_C = 200 × 0,5 = 100 mA.'] },
    },
    {
      id: 'e-detecteur',
      titre: 'Un détecteur d’obscurité',
      approches: [
        {
          titre: 'Capteur + transistor + lampe',
          texte: 'Tu as vu le pont diviseur avec une photorésistance. On relie le point milieu du pont à la base du transistor, et on met une lampe (ou une DEL) dans le circuit du collecteur.\n\nSi le montage est fait pour que la tension de base augmente dans le noir :\n• le jour, la tension de base est faible : I_B ≈ 0, transistor bloqué, lampe éteinte ;\n• la nuit, la tension de base augmente : I_B suffisant, transistor saturé, lampe allumée.\n\nLe capteur commande, le transistor agit comme un interrupteur, la lampe est l’actionneur.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le capteur « décide », le transistor « obéit », la lampe « agit ».',
        },
      ],
      exemple: { enonce: 'Il fait nuit dans le détecteur d’obscurité.', etapes: ['La tension de base augmente.', 'Le transistor se sature.', 'La lampe s’allume.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'NPN : base, collecteur, émetteur.\nI_C ≈ β I_B (petit courant de base, grand courant de collecteur).\nBloqué : I_B = 0, I_C = 0. Saturé : U_CE ≈ 0, interrupteur fermé.\nDétecteur : capteur → base ; actionneur → collecteur.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le courant qui commande (base) est petit ; le courant commandé (collecteur) est grand.',
        },
      ],
      exemple: { enonce: 'I_B = 0.', etapes: ['Transistor bloqué, lampe éteinte.'] },
    },
    {
      id: 'x-etats',
      titre: 'Bloqué ou saturé',
      approches: [
        {
          titre: 'Sans courant de base, rien ne passe',
          texte: 'Bloqué : aucun courant de base, aucun courant de collecteur. Le transistor est un interrupteur OUVERT : la lampe du collecteur est éteinte. Saturé : il est un interrupteur FERMÉ, U_CE ≈ 0 : la lampe est allumée.',
        },
        {
          titre: 'Image',
          texte: 'La base est la poignée : pas de main sur la poignée, la porte reste fermée.',
        },
      ],
      exemple: { enonce: 'I_B = 0.', etapes: ['I_C = 0.', 'Lampe éteinte.'] },
    },
    {
      id: 'x-gain',
      titre: 'Le petit commande le grand',
      approches: [
        {
          titre: 'I_C = β × I_B',
          texte: 'Le courant de collecteur est β fois plus grand que le courant de base. On MULTIPLIE par β : avec β = 100 et I_B = 1 mA, I_C = 100 mA (et non 0,01 mA).',
        },
        {
          titre: 'Repère',
          texte: 'C’est tout l’intérêt : un capteur faible peut commander un moteur ou une lampe.',
        },
      ],
      exemple: { enonce: 'β = 150, I_B = 2 mA.', etapes: ['I_C = 300 mA.'] },
    },
  ],

  hypotheses: [
    { id: 'bloque-passe', erreurId: 'physique.electronique.transistor-bloque-conduit', libelle: 'tu as peut-être confondu l’état bloqué (interrupteur ouvert) et l’état saturé (interrupteur fermé)', sondes: ['s-etats'], explication: 'x-etats', transferts: ['t-etats'] },
    { id: 'gain-divise', erreurId: 'physique.electronique.gain-divise', libelle: 'tu as peut-être divisé par β au lieu de multiplier, comme si le courant de collecteur était le plus petit', sondes: ['s-gain'], explication: 'x-gain', transferts: ['t-gain'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-bornes',
      accompagnement: { nouveauxCas: ['v-etats', 'v-bornes'] },
      enonce: 'Quelles sont les trois bornes d’un transistor NPN ?',
      format: { kind: 'choix', choix: ['Base, collecteur, émetteur', 'Anode, cathode, grille', 'Entrée +, entrée −, sortie', 'Phase, neutre, terre'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes-transistor', contexte: 'npn' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Anode et cathode sont les bornes d’une diode.' },
        { si: { choix: 2 }, texte: 'Ce sont les bornes d’un amplificateur opérationnel.' },
        { si: { choix: 3 }, texte: 'Ce sont les fils d’une prise électrique.' },
      ],
      retourJuste: 'Oui : B, C, E.',
      retourFaux: 'Transistor NPN : base (B), collecteur (C), émetteur (E).',
    },
    {
      id: 'q-etats',
      accompagnement: { nouveauxCas: ['v-gain', 'v-etats'] },
      enonce: 'Range chaque situation selon l’état du transistor.',
      format: {
        kind: 'classement',
        elements: ['Courant de base nul', 'Courant de base suffisant, U_CE ≈ 0', 'La lampe du collecteur est éteinte', 'La lampe du collecteur est allumée'],
        categories: [{ id: 'bloque', label: 'Bloqué (interrupteur ouvert)' }, { id: 'sature', label: 'Saturé (interrupteur fermé)' }],
        attendu: ['bloque', 'sature', 'bloque', 'sature'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etats-transistor', contexte: 'classement' } },
      diagnostics: [{ si: { element: 0, categorie: 'sature' }, hypotheses: ['bloque-passe'] }, { si: { element: 2, categorie: 'sature' }, hypotheses: ['bloque-passe'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'sature' }, texte: 'Sans courant de base, le transistor ne conduit pas : il est bloqué.' },
        { si: { element: 2, categorie: 'sature' }, texte: 'Lampe éteinte : aucun courant de collecteur, le transistor est bloqué.' },
        { si: { element: 1, categorie: 'bloque' }, texte: 'U_CE ≈ 0 : le transistor est comme un fil, il est saturé.' },
      ],
      retourJuste: 'Oui : I_B = 0 → bloqué ; I_B suffisant → saturé.',
      retourFaux: 'Bloqué : I_B = 0, lampe éteinte. Saturé : I_B suffisant, U_CE ≈ 0, lampe allumée.',
    },
    {
      id: 'q-gain',
      accompagnement: { nouveauxCas: ['v-detecteur', 'v-gain'] },
      enonce: 'Un transistor de coefficient β = 100 reçoit un courant de base I_B = 1 mA (sans être saturé). Quel est le courant de collecteur, en mA ?',
      format: { kind: 'nombre', attendu: '100' },
      evaluation: { niveau: 'application', situation: { capacite: 'gain-courant', contexte: 'beta100' } },
      indice: 'I_C = β × I_B.',
      diagnostics: [{ si: { valeur: '0.01' }, hypotheses: ['gain-divise'] }],
      pourquoiFaux: [{ si: { valeur: '0.01' }, texte: 'Tu as divisé par β. Le courant de collecteur est le GRAND courant : on multiplie.' }],
      retourJuste: 'Oui : 100 × 1 = 100 mA.',
      retourFaux: 'I_C = β I_B = 100 × 1 mA = 100 mA.',
    },
    {
      id: 'q-detecteur',
      accompagnement: { raisonnement: 'r-detecteur', guidage: ['g-base'], nouveauxCas: ['v-bornes', 'v-detecteur'] },
      enonce: 'Dans un détecteur d’obscurité, la tension de base augmente quand il fait noir. Le soir venu, que se passe-t-il ?',
      format: { kind: 'choix', choix: ['Le transistor se sature et la lampe s’allume', 'Le transistor se bloque et la lampe s’allume', 'Le transistor se bloque et la lampe s’éteint', 'Rien ne change'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'detecteur', contexte: 'obscurite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bloque-passe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un transistor bloqué est un interrupteur ouvert : la lampe ne peut pas s’allumer.' },
        { si: { choix: 2 }, texte: 'La tension de base augmente, donc I_B augmente : le transistor conduit.' },
        { si: { choix: 3 }, texte: 'La photorésistance change avec la lumière, donc la tension de base aussi.' },
      ],
      retourJuste: 'Oui : I_B suffisant → saturé → lampe allumée.',
      retourFaux: 'Nuit → tension de base ↑ → I_B suffisant → transistor saturé → lampe allumée.',
    },

    // ─── Variantes ───
    {
      id: 'v-bornes',
      accompagnement: { nouveauxCas: ['v-etats', 'v-gain'] },
      enonce: 'Par quelle borne arrive le petit courant de commande d’un transistor NPN ?',
      format: { kind: 'choix', choix: ['La base', 'Le collecteur', 'L’émetteur', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes-transistor', contexte: 'commande' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le courant de commande I_B entre par la base.',
    },
    {
      id: 'v-etats',
      accompagnement: { nouveauxCas: ['v-gain', 't-etats'] },
      enonce: 'Un transistor saturé se comporte, entre collecteur et émetteur, comme :',
      format: { kind: 'choix', choix: ['un interrupteur fermé', 'un interrupteur ouvert', 'un condensateur', 'une pile'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etats-transistor', contexte: 'sature' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bloque-passe'] }],
      retourJuste: 'Oui : U_CE ≈ 0.',
      retourFaux: 'Saturé : U_CE ≈ 0, comme un interrupteur fermé.',
    },
    {
      id: 'v-gain',
      accompagnement: { nouveauxCas: ['v-detecteur', 't-gain'] },
      enonce: 'β = 200, I_B = 0,5 mA (sans saturation). Courant de collecteur, en mA ?',
      format: { kind: 'nombre', attendu: '100' },
      evaluation: { niveau: 'application', situation: { capacite: 'gain-courant', contexte: 'beta200' } },
      diagnostics: [{ si: { valeur: '0.0025' }, hypotheses: ['gain-divise'] }],
      retourJuste: 'Oui : 200 × 0,5 = 100 mA.',
      retourFaux: 'I_C = 200 × 0,5 = 100 mA.',
    },
    {
      id: 'v-detecteur',
      accompagnement: { nouveauxCas: ['v-bornes', 'v-etats'] },
      enonce: 'Dans un détecteur d’incendie, une CTN est montée pour que la tension de base augmente avec la température. Si la pièce chauffe beaucoup, l’alarme du collecteur :',
      format: { kind: 'choix', choix: ['se déclenche (transistor saturé)', 'reste éteinte (transistor bloqué)', 'se déclenche alors que le transistor est bloqué', 'ne dépend pas de la température'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'detecteur', contexte: 'incendie' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['bloque-passe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Chaleur → tension de base ↑ → transistor saturé → alarme déclenchée.',
    },

    // ─── Transferts ───
    {
      id: 't-etats',
      enonce: 'Un moteur est branché sur le collecteur d’un transistor. On constate qu’il ne tourne pas. Quel est l’état le plus probable du transistor ?',
      format: { kind: 'choix', choix: ['Bloqué', 'Saturé', 'Détruit obligatoirement', 'Amplificateur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etats-transistor', contexte: 'moteur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bloque-passe'] }],
      retourJuste: 'Oui : aucun courant de collecteur.',
      retourFaux: 'Moteur arrêté : pas de courant de collecteur, le transistor est bloqué.',
    },
    {
      id: 't-gain',
      enonce: 'Un capteur ne peut fournir que 0,2 mA. On veut alimenter une lampe qui demande 50 mA. Quel coefficient β minimum faut-il au transistor ?',
      format: { kind: 'nombre', attendu: '250' },
      evaluation: { niveau: 'application', situation: { capacite: 'gain-courant', contexte: 'beta-min' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['gain-divise'] }],
      retourJuste: 'Oui : 50 / 0,2 = 250.',
      retourFaux: 'I_C = β I_B, donc β = I_C / I_B = 50 / 0,2 = 250.',
    },

    // ─── Sondes ───
    {
      id: 's-etats',
      enonce: 'Si le courant de base est nul, le transistor est :',
      format: { kind: 'choix', choix: ['bloqué', 'saturé'], bonne: 0 },
      sonde: { hypothese: 'bloque-passe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Bloqué : interrupteur ouvert.',
    },
    {
      id: 's-gain',
      enonce: 'Le courant de collecteur est-il plus grand ou plus petit que le courant de base ?',
      format: { kind: 'choix', choix: ['Plus grand', 'Plus petit'], bonne: 0 },
      sonde: { hypothese: 'gain-divise', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : β fois plus grand.',
      retourFaux: 'Plus grand : I_C = β I_B.',
    },

    // ─── Appui ───
    {
      id: 'r-detecteur',
      appui: 'raisonnement',
      enonce: 'Que se passe-t-il pour le courant de base quand la tension de base augmente suffisamment ?',
      format: { kind: 'choix', choix: ['Il devient suffisant pour saturer le transistor', 'Il devient nul', 'Il ne change pas', 'Il change de sens'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bloque-passe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une tension de base plus grande pousse plus de courant dans la base, pas moins.' },
        { si: { choix: 2 }, texte: 'Le courant de base dépend de la tension de base : il change.' },
        { si: { choix: 3 }, texte: 'Le courant entre toujours par la base dans un NPN ; il augmente simplement.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est la clé : I_B suffisant → transistor saturé → l’actionneur fonctionne.',
      retourFaux: 'Tension de base ↑ → I_B ↑ → transistor saturé.',
    },
    {
      id: 'g-base',
      appui: 'guidage',
      enonce: 'Le transistor est saturé. Entre collecteur et émetteur, il se comporte comme un interrupteur :',
      format: { kind: 'choix', choix: ['fermé : la lampe s’allume', 'ouvert : la lampe s’éteint'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bloque-passe'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Saturé : U_CE ≈ 0, le courant passe. C’est l’état bloqué qui est ouvert.' }],
      retourJuste: 'Exact : saturé = fermé, la lampe s’allume.',
      retourFaux: 'Saturé = interrupteur fermé : la lampe s’allume.',
    },
  ],
};

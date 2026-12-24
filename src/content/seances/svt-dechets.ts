import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Biotechnologies, sous-chapitre « recyclage et valorisation des déchets ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : respiration (avec O₂) et fermentation (sans O₂) des micro-organismes (échanges cellulaires).
 */

export const SEANCE_SVT_DECHETS: Seance = {
  id: 'seance-svt-dechets',
  titre: 'Valorisation des déchets',
  subjectId: 'svt',
  objectif: 'Définir une biotechnologie, classer les déchets (biodégradables, non biodégradables, dangereux), distinguer compostage (avec O₂ → compost) et méthanisation (sans O₂ → biogaz riche en méthane + digestat), et définir un biocarburant.',
  objectifs: [
    'Définir une biotechnologie.',
    'Classer les déchets.',
    'Distinguer compostage et méthanisation.',
    'Définir bioéthanol et biodiesel.',
  ],
  chapterId: 'biotechnologies',
  notions: ['biotech'],
  competencyId: 'svt.biotech.procede',
  sousChapitre: 'svt/biotechnologies/recyclage-dechets',
  review: 'pending',
  variantes: {
    'q-classer': ['v-classer'],
    'q-procedes': ['v-procedes'],
    'q-choisir': ['v-choisir'],
    'q-biocarburant': ['v-biocarburant'],
  },
  limite: 'Procédés décrits qualitativement ; pas de dimensionnement de digesteur.',

  deroule: [
    { kind: 'explication', id: 'e-dechets' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-procedes' },
    { kind: 'explication', id: 'e-energie' },
    { kind: 'question', id: 'q-choisir' },
    { kind: 'question', id: 'q-biocarburant' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-dechets',
      titre: 'Des déchets qui deviennent des ressources',
      approches: [
        {
          titre: 'Biotechnologie et tri',
          texte: 'Tu sais que les micro-organismes respirent (avec O₂) ou fermentent (sans O₂). Une BIOTECHNOLOGIE utilise des êtres vivants, souvent des MICRO-ORGANISMES (bactéries, levures, moisissures), pour produire un bien ou un service.\n\nOn trie les déchets :\n• BIODÉGRADABLES : décomposés par les micro-organismes (épluchures, restes de repas, déjections, résidus de récolte) ;\n• NON BIODÉGRADABLES : plastiques, métaux, verre, à réutiliser ou recycler ;\n• DANGEREUX : piles, produits chimiques, déchets médicaux, à collecter à part.',
        },
        {
          titre: 'Compostage',
          texte: 'Le COMPOSTAGE décompose les déchets organiques EN PRÉSENCE de dioxygène (aérobie), grâce aux bactéries, champignons et petits animaux du sol. Il produit le COMPOST, un engrais naturel. On mélange humide et sec, on garde le tas humide et on le RETOURNE pour l’aérer.',
        },
      ],
      exemple: { enonce: 'Épluchures de plantain.', etapes: ['Biodégradables.', 'Vers le compost.'] },
    },
    {
      id: 'e-energie',
      titre: 'Biogaz et biocarburants',
      approches: [
        {
          titre: 'Méthanisation',
          texte: 'Tu sais que le compostage a besoin d’air. La MÉTHANISATION décompose les déchets organiques SANS dioxygène (anaérobie), dans une cuve fermée appelée DIGESTEUR. Les bactéries produisent du BIOGAZ, riche en MÉTHANE (CH₄), utilisable pour la cuisson, l’éclairage ou l’électricité. Le résidu, le DIGESTAT, est un bon engrais.\n\nUn BIOCARBURANT est un carburant d’origine biologique : le BIOÉTHANOL vient de la fermentation de sucres (canne à sucre, manioc), le BIODIESEL d’huiles végétales. Leur production ne doit pas concurrencer les cultures alimentaires.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Avec air : compost. Sans air : biogaz + engrais.',
        },
      ],
      exemple: { enonce: 'Ferme porcine qui manque d’énergie pour cuisiner.', etapes: ['Lisier dans un digesteur.', 'Biogaz pour cuisiner, digestat pour les champs.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Biotechnologie : utiliser le vivant (micro-organismes) pour produire.\nDéchets biodégradables, non biodégradables, dangereux.\nCompostage (avec O₂) → compost. Méthanisation (sans O₂, digesteur) → biogaz (CH₄) + digestat.\nBiocarburants : bioéthanol (fermentation de sucres), biodiesel (huiles).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le procédé se fait-il à l’air libre ou en cuve fermée ?',
        },
      ],
      exemple: { enonce: 'Tas de feuilles retourné chaque semaine.', etapes: ['Compostage (aérobie).'] },
    },
    {
      id: 'x-procedes',
      titre: 'Avec ou sans dioxygène',
      approches: [
        {
          titre: 'La différence clé',
          texte: 'Le compostage a BESOIN d’air : on retourne le tas pour l’aérer, et il produit du compost, pas de gaz utilisable. La méthanisation se fait dans un digesteur FERMÉ, sans air : les bactéries produisent alors du méthane. Retourner un digesteur ou fermer hermétiquement un compost empêcherait chaque procédé de fonctionner.',
        },
        {
          titre: 'Repère',
          texte: 'Aérobie : compost. Anaérobie : biogaz.',
        },
      ],
      exemple: { enonce: 'Cuve fermée remplie de bouses de vache.', etapes: ['Anaérobie : biogaz.'] },
    },
    {
      id: 'x-classer',
      titre: 'Ce que les micro-organismes savent décomposer',
      approches: [
        {
          titre: 'Biodégradable ou non',
          texte: 'Un déchet est biodégradable si les micro-organismes peuvent le décomposer en quelques semaines ou mois : matière d’origine végétale ou animale. Un sachet plastique, une canette ou une bouteille en verre restent des siècles : ils ne vont pas au compost mais doivent être réutilisés ou recyclés. Les piles, elles, sont dangereuses.',
        },
        {
          titre: 'Repère',
          texte: 'Vient du vivant : biodégradable. Plastique, métal, verre : non.',
        },
      ],
      exemple: { enonce: 'Sachet plastique dans le compost.', etapes: ['Ne se décompose pas : à retirer.'] },
    },
  ],

  hypotheses: [
    { id: 'aerobie-anaerobie', erreurId: 'svt.biotech.compost-biogaz', libelle: 'tu as peut-être confondu compostage (avec dioxygène) et méthanisation (sans dioxygène)', sondes: ['s-procedes'], explication: 'x-procedes', transferts: ['t-procedes'] },
    { id: 'tri', erreurId: 'svt.biotech.tri-dechets', libelle: 'tu as peut-être classé un déchet non biodégradable parmi les biodégradables', sondes: ['s-classer'], explication: 'x-classer', transferts: ['t-classer'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-procedes', 'v-classer'] },
      enonce: 'Classe chaque déchet.',
      format: {
        kind: 'classement',
        elements: ['Épluchures de manioc', 'Sachet plastique', 'Pile usagée', 'Bouse de vache'],
        categories: [{ id: 'bio', label: 'Biodégradable' }, { id: 'nonbio', label: 'Non biodégradable' }, { id: 'danger', label: 'Dangereux' }],
        attendu: ['bio', 'nonbio', 'danger', 'bio'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'classer', contexte: 'quatre' } },
      diagnostics: [{ si: { element: 1, categorie: 'bio' }, hypotheses: ['tri'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'bio' }, texte: 'Le plastique ne se décompose pas avant des siècles.' },
        { si: { element: 2, categorie: 'nonbio' }, texte: 'Une pile contient des substances toxiques : dangereuse.' },
        { si: { element: 0, categorie: 'nonbio' }, texte: 'D’origine végétale : biodégradable.' },
        { si: { element: 3, categorie: 'nonbio' }, texte: 'Les déjections animales sont biodégradables.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Épluchures et bouse : biodégradables ; sachet : non ; pile : dangereuse.',
    },
    {
      id: 'q-procedes',
      accompagnement: { raisonnement: 'r-air', guidage: ['g-methane'], nouveauxCas: ['v-choisir', 'v-procedes'] },
      enonce: 'Associe chaque caractéristique à son procédé.',
      format: {
        kind: 'classement',
        elements: ['En présence de dioxygène', 'Cuve fermée (digesteur)', 'Produit du biogaz riche en méthane', 'On retourne le tas pour l’aérer'],
        categories: [{ id: 'compost', label: 'Compostage' }, { id: 'metha', label: 'Méthanisation' }],
        attendu: ['compost', 'metha', 'metha', 'compost'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'procedes', contexte: 'caracteristiques' } },
      indice: 'Le méthane est produit par des bactéries privées d’air.',
      diagnostics: [{ si: { element: 2, categorie: 'compost' }, hypotheses: ['aerobie-anaerobie'] }, { si: { element: 0, categorie: 'metha' }, hypotheses: ['aerobie-anaerobie'] }],
      pourquoiFaux: [
        { si: { element: 2, categorie: 'compost' }, texte: 'Le biogaz vient de la décomposition sans air.' },
        { si: { element: 0, categorie: 'metha' }, texte: 'La méthanisation se fait sans dioxygène.' },
        { si: { element: 1, categorie: 'compost' }, texte: 'Le compost a besoin d’air : pas de cuve fermée.' },
        { si: { element: 3, categorie: 'metha' }, texte: 'Aérer le contenu empêcherait la méthanisation.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Avec air : compostage ; cuve fermée et méthane : méthanisation.',
    },
    {
      id: 'q-choisir',
      accompagnement: { nouveauxCas: ['v-biocarburant', 'v-choisir'] },
      enonce: 'Un éleveur produit beaucoup de lisier et manque de gaz pour cuisiner. Quel procédé lui recommander ?',
      format: { kind: 'choix', choix: ['Un digesteur à biogaz', 'Un tas de compost', 'Brûler le lisier', 'Le jeter dans la rivière'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir', contexte: 'lisier' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aerobie-anaerobie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le compost ne fournit pas de gaz pour cuisiner.' },
        { si: { choix: 2 }, texte: 'Brûler du lisier humide pollue et rapporte peu.' },
        { si: { choix: 3 }, texte: 'Cela pollue les eaux.' },
      ],
      retourJuste: 'Oui : énergie et engrais.',
      retourFaux: 'Digesteur : biogaz + digestat.',
    },
    {
      id: 'q-biocarburant',
      accompagnement: { nouveauxCas: ['v-classer', 'v-biocarburant'] },
      enonce: 'Le bioéthanol est obtenu par :',
      format: { kind: 'choix', choix: ['fermentation de sucres (canne à sucre, manioc)', 'extraction du pétrole', 'compostage', 'pression d’huile de palme'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'biocarburant', contexte: 'bioethanol' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le pétrole est fossile, pas biologique.' },
        { si: { choix: 2 }, texte: 'Le compost produit un engrais.' },
        { si: { choix: 3 }, texte: 'Les huiles donnent du biodiesel.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Fermentation de sucres.',
    },

    // ─── Variantes ───
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-procedes', 'v-choisir'] },
      enonce: 'Une biotechnologie utilise :',
      format: { kind: 'choix', choix: ['des êtres vivants, souvent des micro-organismes', 'uniquement des machines', 'du pétrole', 'des métaux'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'classer', contexte: 'definition' } },
      retourJuste: 'Oui.',
      retourFaux: 'Des êtres vivants.',
    },
    {
      id: 'v-procedes',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-biocarburant'] },
      enonce: 'Le gaz principal du biogaz est :',
      format: { kind: 'choix', choix: ['le méthane (CH₄)', 'le dioxygène', 'l’azote', 'l’hélium'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'procedes', contexte: 'methane' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le méthane.',
    },
    {
      id: 'v-choisir',
      accompagnement: { nouveauxCas: ['v-biocarburant', 'v-classer'] },
      enonce: 'Une famille veut un engrais pour son potager à partir de ses épluchures, sans investir dans une cuve. Que lui conseiller ?',
      format: { kind: 'choix', choix: ['Un compost aéré', 'Un digesteur fermé', 'Brûler les épluchures', 'Les mettre dans un sac plastique fermé'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir', contexte: 'potager' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aerobie-anaerobie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le compost, simple et aérobie.',
    },
    {
      id: 'v-biocarburant',
      accompagnement: { nouveauxCas: ['v-classer', 'v-procedes'] },
      enonce: 'Pourquoi la production de biocarburants doit-elle être surveillée ?',
      format: { kind: 'choix', choix: ['Elle ne doit pas prendre la place des cultures alimentaires', 'Elle pollue plus que le pétrole', 'Elle est interdite', 'Elle détruit les déchets'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'biocarburant', contexte: 'concurrence' } },
      retourJuste: 'Oui.',
      retourFaux: 'Concurrence avec l’alimentation.',
    },

    // ─── Transferts ───
    {
      id: 't-procedes',
      enonce: 'Un élève veut produire du gaz de cuisson en entassant des déchets à l’air libre et en les retournant chaque jour. Que lui dire ?',
      format: { kind: 'choix', choix: ['Il obtiendra du compost, pas de biogaz : il faut une cuve fermée sans air', 'Il obtiendra beaucoup de méthane', 'Il faut ajouter du plastique', 'Il faut tout brûler'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'procedes', contexte: 'eleve' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aerobie-anaerobie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Avec air : compost ; le biogaz exige l’absence d’air.',
    },
    {
      id: 't-classer',
      enonce: 'Dans la poubelle à compost d’une cantine, on trouve des restes de riz, des canettes et des feuilles de bananier. Que faut-il retirer ?',
      format: { kind: 'choix', choix: ['Les canettes', 'Les restes de riz', 'Les feuilles de bananier', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'classer', contexte: 'cantine' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['tri'] }],
      retourJuste: 'Oui : métal non biodégradable, à recycler.',
      retourFaux: 'Les canettes.',
    },

    // ─── Sondes ───
    {
      id: 's-procedes',
      enonce: 'La méthanisation se fait :',
      format: { kind: 'choix', choix: ['sans dioxygène', 'avec dioxygène'], bonne: 0 },
      sonde: { hypothese: 'aerobie-anaerobie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Sans dioxygène.',
    },
    {
      id: 's-classer',
      enonce: 'Un sachet plastique est :',
      format: { kind: 'choix', choix: ['non biodégradable', 'biodégradable'], bonne: 0 },
      sonde: { hypothese: 'tri', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non biodégradable.',
    },

    // ─── Appui ───
    {
      id: 'r-air',
      appui: 'raisonnement',
      enonce: 'Pourquoi retourne-t-on un tas de compost ?',
      format: { kind: 'choix', choix: ['Pour l’aérer : le compostage a besoin de dioxygène', 'Pour l’empêcher de respirer'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aerobie-anaerobie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Les décomposeurs du compost respirent.' }],
      retourJuste: 'Exact : compostage aérobie.',
      retourFaux: 'Pour l’aérer.',
    },
    {
      id: 'g-methane',
      appui: 'guidage',
      enonce: 'Le méthane est donc produit dans :',
      format: { kind: 'choix', choix: ['une cuve fermée, sans air', 'un tas aéré'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aerobie-anaerobie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Avec air, on obtient du compost.' }],
      retourJuste: 'Exact : le digesteur.',
      retourFaux: 'Une cuve fermée.',
    },
  ],
};

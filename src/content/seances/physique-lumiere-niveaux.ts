import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — La lumière, sous-chapitre « niveaux d'énergie de l'atome d'hydrogène ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'énergie du photon E = h ν = h c / λ (séance précédente).
 */

export const SEANCE_PHYSIQUE_LUMIERE_NIVEAUX: Seance = {
  id: 'seance-physique-lumiere-niveaux',
  titre: 'Les niveaux d’énergie de l’atome d’hydrogène',
  subjectId: 'physique',
  objectif: 'Utiliser Eₙ = −13,6 / n² (eV), calculer l’énergie d’un photon émis ou absorbé lors d’une transition ΔE = E_haut − E_bas, et relier ΔE à la longueur d’onde.',
  objectifs: [
    'Savoir que l’énergie de l’atome est quantifiée : Eₙ = −13,6 / n² eV.',
    'Distinguer émission (descente) et absorption (montée).',
    'Calculer l’énergie d’un photon de transition ΔE = E_haut − E_bas.',
    'Calculer l’énergie d’ionisation depuis l’état fondamental.',
  ],
  chapterId: 'lumiere',
  notions: ['niveaux-energie'],
  competencyId: 'physique.lumiere.photon',
  sousChapitre: 'physique/lumiere/niveaux-energie-atome-hydrogene',
  review: 'pending',
  variantes: {
    'q-niveau': ['v-niveau'],
    'q-sens': ['v-sens'],
    'q-transition': ['v-transition'],
    'q-ionisation': ['v-ionisation'],
  },
  limite: 'Atome d’hydrogène seulement ; le calcul de λ à partir de ΔE en joules se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-niveaux' },
    { kind: 'question', id: 'q-niveau' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-transition' },
    { kind: 'question', id: 'q-transition' },
    { kind: 'question', id: 'q-ionisation' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-niveaux',
      titre: 'Des « marches » d’énergie',
      approches: [
        {
          titre: 'L’énergie est quantifiée',
          texte: 'Tu sais qu’un photon porte E = h ν. Dans un atome, l’électron ne peut avoir que certaines énergies : ce sont des niveaux, comme les marches d’un escalier. Pour l’hydrogène :\nEₙ = −13,6 / n²  (en eV), n = 1, 2, 3…\n\n• n = 1 : état fondamental, E₁ = −13,6 eV (le plus bas, le plus stable) ;\n• n = 2 : E₂ = −13,6 / 4 = −3,4 eV ;\n• quand n devient très grand, Eₙ tend vers 0 : l’électron est libéré (ionisation).\n\nLes énergies sont négatives : 0 correspond à l’électron libre.',
        },
        {
          titre: 'Plus simplement',
          texte: 'E₃ = −13,6 / 9 ≈ −1,51 eV.\n\nPour MONTER d’une marche, l’atome absorbe un photon ; pour DESCENDRE, il en émet un.',
        },
      ],
      exemple: { enonce: 'Énergie du niveau n = 4 ?', etapes: ['n² = 16.', 'E₄ = −13,6 / 16 = −0,85 eV.'] },
    },
    {
      id: 'e-transition',
      titre: 'Le photon d’une transition',
      approches: [
        {
          titre: 'ΔE = h ν',
          texte: 'Tu connais les niveaux. Quand l’électron passe d’un niveau à un autre, l’énergie du photon est l’écart entre les deux :\nE_photon = E_haut − E_bas  (toujours positive)\n\nExemple : de n = 3 à n = 2 (émission) : E = −1,51 − (−3,4) = 1,89 eV. Ce photon a λ ≈ 656 nm : la raie rouge de l’hydrogène.\n\nÉnergie d’ionisation depuis le fondamental : il faut amener l’électron de −13,6 eV à 0, donc 13,6 eV.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On soustrait le niveau du bas au niveau du haut. Attention aux signes moins : −1,51 − (−3,4) = −1,51 + 3,4 = 1,89.',
        },
      ],
      exemple: { enonce: 'Transition de n = 2 à n = 1.', etapes: ['E = −3,4 − (−13,6) = 10,2 eV.', 'Photon ultraviolet, émis.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Eₙ = −13,6 / n² (eV). E₁ = −13,6 eV (fondamental).\nMonter : absorption. Descendre : émission.\nE_photon = E_haut − E_bas = h ν = h c / λ.\nIonisation depuis n = 1 : 13,6 eV.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un spectre de raies : chaque raie correspond à une transition précise. Il n’y a pas d’énergie « entre deux marches ».',
        },
      ],
      exemple: { enonce: 'Photon de 1,89 eV.', etapes: ['Transition 3 → 2 (ou absorption 2 → 3).'] },
    },
    {
      id: 'x-signes',
      titre: 'Attention aux signes moins',
      approches: [
        {
          titre: 'Soustraire un négatif',
          texte: 'E_haut − E_bas avec des énergies négatives : −1,51 − (−3,4) = −1,51 + 3,4 = 1,89 eV. Si on écrit −1,51 − 3,4, on obtient −4,91, ce qui est impossible pour l’énergie d’un photon (toujours positive).',
        },
        {
          titre: 'Contrôle',
          texte: 'L’énergie du photon est l’écart entre deux marches : un nombre positif, plus petit que 13,6 eV.',
        },
      ],
      exemple: { enonce: '4 → 2.', etapes: ['−0,85 − (−3,4) = 2,55 eV.'] },
    },
    {
      id: 'x-sens',
      titre: 'Monter ou descendre',
      approches: [
        {
          titre: 'Absorption et émission',
          texte: 'Pour monter (vers un n plus grand, une énergie plus haute), l’atome doit RECEVOIR de l’énergie : il absorbe un photon. Pour descendre, il LIBÈRE de l’énergie : il émet un photon.',
        },
        {
          titre: 'Image',
          texte: 'Monter un escalier demande de l’énergie ; en descendant, on en libère.',
        },
      ],
      exemple: { enonce: 'n = 1 → n = 3.', etapes: ['Montée : absorption.'] },
    },
  ],

  hypotheses: [
    { id: 'signes', erreurId: 'physique.lumiere.transition-erreur-signe', libelle: 'tu as peut-être mal soustrait deux énergies négatives', sondes: ['s-signes'], explication: 'x-signes', transferts: ['t-transition'] },
    { id: 'sens-transition', erreurId: 'physique.lumiere.emission-absorption-inversees', libelle: 'tu as peut-être confondu émission (descente) et absorption (montée)', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-niveau',
      accompagnement: { nouveauxCas: ['v-sens', 'v-niveau'] },
      enonce: 'Avec Eₙ = −13,6 / n² (en eV), quelle est l’énergie du niveau n = 2, en eV ?',
      format: { kind: 'nombre', attendu: '-3.4' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-niveau', contexte: 'n2' } },
      indice: 'n² = 4.',
      pourquoiFaux: [
        { si: { valeur: '-6.8' }, texte: 'Tu as divisé par n = 2. Il faut diviser par n² = 4.' },
        { si: { valeur: '3.4' }, texte: 'La valeur est juste, mais les niveaux d’énergie sont négatifs : −3,4 eV.' },
      ],
      retourJuste: 'Oui : −13,6 / 4 = −3,4 eV.',
      retourFaux: 'E₂ = −13,6 / 2² = −13,6 / 4 = −3,4 eV.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-transition', 'v-sens'] },
      enonce: 'Range chaque transition de l’électron selon ce qui se passe.',
      format: {
        kind: 'classement',
        elements: ['De n = 3 à n = 2', 'De n = 1 à n = 3', 'De n = 2 à n = 1'],
        categories: [{ id: 'emission', label: 'Émission d’un photon' }, { id: 'absorption', label: 'Absorption d’un photon' }],
        attendu: ['emission', 'absorption', 'emission'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-transition', contexte: 'trois-transitions' } },
      diagnostics: [{ si: { element: 1, categorie: 'emission' }, hypotheses: ['sens-transition'] }, { si: { element: 0, categorie: 'absorption' }, hypotheses: ['sens-transition'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'emission' }, texte: 'De 1 à 3, l’électron monte : il doit recevoir de l’énergie, il absorbe un photon.' },
        { si: { element: 0, categorie: 'absorption' }, texte: 'De 3 à 2, il descend : il libère de l’énergie, il émet un photon.' },
        { si: { element: 2, categorie: 'absorption' }, texte: 'De 2 à 1, il descend vers le fondamental : émission.' },
      ],
      retourJuste: 'Oui : descente → émission ; montée → absorption.',
      retourFaux: 'Descendre (n diminue) : émission. Monter (n augmente) : absorption.',
    },
    {
      id: 'q-transition',
      accompagnement: { raisonnement: 'r-transition', guidage: ['g-soustraction'], nouveauxCas: ['v-ionisation', 'v-transition'] },
      enonce: 'E₃ = −1,51 eV et E₂ = −3,4 eV. Quelle est l’énergie du photon émis lors de la transition de n = 3 à n = 2, en eV ?',
      format: { kind: 'nombre', attendu: '1.89' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-transition', contexte: '3-2' } },
      indice: 'E_photon = E_haut − E_bas = −1,51 − (−3,4).',
      diagnostics: [{ si: { valeur: '-4.91' }, hypotheses: ['signes'] }, { si: { valeur: '4.91' }, hypotheses: ['signes'] }],
      pourquoiFaux: [
        { si: { valeur: '-4.91' }, texte: 'Soustraire −3,4, c’est AJOUTER 3,4 : −1,51 + 3,4 = 1,89.' },
        { si: { valeur: '-1.89' }, texte: 'L’énergie d’un photon est positive : E_haut − E_bas = 1,89 eV.' },
      ],
      retourJuste: 'Oui : −1,51 + 3,4 = 1,89 eV (la raie rouge, 656 nm).',
      retourFaux: 'E = −1,51 − (−3,4) = −1,51 + 3,4 = 1,89 eV.',
    },
    {
      id: 'q-ionisation',
      accompagnement: { nouveauxCas: ['v-niveau', 'v-ionisation'] },
      enonce: 'Quelle énergie minimale faut-il fournir pour ioniser un atome d’hydrogène pris dans son état fondamental, en eV ?',
      format: { kind: 'nombre', attendu: '13.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'ionisation', contexte: 'fondamental' } },
      indice: 'Il faut amener l’électron de E₁ = −13,6 eV jusqu’à 0.',
      pourquoiFaux: [
        { si: { valeur: '-13.6' }, texte: 'L’énergie à FOURNIR est positive : 0 − (−13,6) = 13,6 eV.' },
        { si: { valeur: '10.2' }, texte: '10,2 eV fait passer de n = 1 à n = 2 seulement, pas jusqu’à l’ionisation.' },
      ],
      retourJuste: 'Oui : 0 − (−13,6) = 13,6 eV.',
      retourFaux: 'Ioniser = amener E de −13,6 eV à 0 : il faut 13,6 eV.',
    },

    // ─── Variantes ───
    {
      id: 'v-niveau',
      accompagnement: { nouveauxCas: ['v-sens', 'v-transition'] },
      enonce: 'Énergie du niveau n = 4 de l’hydrogène, en eV ?',
      format: { kind: 'nombre', attendu: '-0.85' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-niveau', contexte: 'n4' } },
      retourJuste: 'Oui : −13,6 / 16 = −0,85 eV.',
      retourFaux: 'E₄ = −13,6 / 16 = −0,85 eV.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-transition', 't-sens'] },
      enonce: 'Un atome d’hydrogène passe de n = 2 à n = 4. Il a :',
      format: { kind: 'choix', choix: ['absorbé un photon', 'émis un photon', 'perdu un électron', 'gagné un proton'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-transition', contexte: '2-4' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-transition'] }],
      retourJuste: 'Oui : montée = absorption.',
      retourFaux: 'De 2 à 4, l’électron monte : il a absorbé un photon.',
    },
    {
      id: 'v-transition',
      accompagnement: { nouveauxCas: ['v-ionisation', 'v-niveau'] },
      enonce: 'E₂ = −3,4 eV, E₁ = −13,6 eV. Énergie du photon émis de n = 2 à n = 1, en eV ?',
      format: { kind: 'nombre', attendu: '10.2' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-transition', contexte: '2-1' } },
      diagnostics: [{ si: { valeur: '-17' }, hypotheses: ['signes'] }, { si: { valeur: '17' }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : −3,4 + 13,6 = 10,2 eV.',
      retourFaux: 'E = −3,4 − (−13,6) = 10,2 eV.',
    },
    {
      id: 'v-ionisation',
      accompagnement: { nouveauxCas: ['v-niveau', 'v-sens'] },
      enonce: 'Un atome d’hydrogène est dans le niveau n = 2 (E₂ = −3,4 eV). Énergie minimale pour l’ioniser, en eV ?',
      format: { kind: 'nombre', attendu: '3.4' },
      evaluation: { niveau: 'application', situation: { capacite: 'ionisation', contexte: 'depuis-n2' } },
      retourJuste: 'Oui : 0 − (−3,4) = 3,4 eV.',
      retourFaux: 'De −3,4 eV à 0 : il faut 3,4 eV.',
    },

    // ─── Transferts ───
    {
      id: 't-transition',
      enonce: 'Dans une lampe à hydrogène, un électron passe de n = 4 (−0,85 eV) à n = 2 (−3,4 eV). Énergie du photon émis, en eV ?',
      format: { kind: 'nombre', attendu: '2.55' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-transition', contexte: 'lampe' } },
      diagnostics: [{ si: { valeur: '-4.25' }, hypotheses: ['signes'] }, { si: { valeur: '4.25' }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : −0,85 + 3,4 = 2,55 eV (raie bleu-vert).',
      retourFaux: 'E = −0,85 − (−3,4) = 2,55 eV.',
    },
    {
      id: 't-sens',
      enonce: 'Le spectre d’une étoile montre des raies sombres : de la lumière a été retirée à certaines longueurs d’onde par les atomes de son atmosphère. Ces atomes ont :',
      format: { kind: 'choix', choix: ['absorbé des photons (électrons qui montent)', 'émis des photons (électrons qui descendent)', 'été détruits', 'gagné des neutrons'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-transition', contexte: 'etoile' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-transition'] }],
      retourJuste: 'Oui : raies sombres = spectre d’absorption.',
      retourFaux: 'Lumière retirée : les atomes ont absorbé des photons, leurs électrons sont montés.',
    },

    // ─── Sondes ───
    {
      id: 's-signes',
      enonce: 'Combien vaut −1,51 − (−3,4) ?',
      format: { kind: 'choix', choix: ['1,89', '−4,91'], bonne: 0 },
      sonde: { hypothese: 'signes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Soustraire un négatif, c’est ajouter : −1,51 + 3,4 = 1,89.',
    },
    {
      id: 's-sens',
      enonce: 'Quand l’électron passe à un niveau plus élevé, l’atome :',
      format: { kind: 'choix', choix: ['absorbe un photon', 'émet un photon'], bonne: 0 },
      sonde: { hypothese: 'sens-transition', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il absorbe un photon : il faut de l’énergie pour monter.',
    },

    // ─── Appui ───
    {
      id: 'r-transition',
      appui: 'raisonnement',
      enonce: 'Comment calcule-t-on l’énergie du photon d’une transition ?',
      format: { kind: 'choix', choix: ['E_haut − E_bas', 'E_haut + E_bas', 'E_bas − E_haut', 'E_haut × E_bas'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'On veut l’ÉCART entre les deux marches : une différence, pas une somme.' },
        { si: { choix: 2 }, texte: 'E_bas − E_haut est négatif ; l’énergie d’un photon est positive.' },
        { si: { choix: 3 }, texte: 'Un produit d’énergies donnerait des eV², pas une énergie.' },
      ],
      retourJuste: 'Exact. Pourquoi : le photon emporte (ou apporte) exactement l’écart entre les deux niveaux.',
      retourFaux: 'E_photon = E_haut − E_bas, l’écart entre les deux niveaux.',
    },
    {
      id: 'g-soustraction',
      appui: 'guidage',
      enonce: 'Soustraire −3,4 revient à ajouter 3,4. Combien vaut −1,51 + 3,4 ?',
      format: { kind: 'nombre', attendu: '1.89' },
      pourquoiFaux: [{ si: { valeur: '-4.91' }, texte: 'On ajoute 3,4 à −1,51 : on part de −1,51 et on monte de 3,4.' }],
      retourJuste: 'Exact : 1,89 eV.',
      retourFaux: '−1,51 + 3,4 = 1,89 eV.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Interactions fondamentales et champs, sous-chapitre « champ électrostatique (condensateur plan) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le champ de gravitation (F = m g). Transition : même idée, avec la charge à la place de la masse.
 */

export const SEANCE_PHYSIQUE_CHAMPS_ELECTROSTATIQUE: Seance = {
  id: 'seance-physique-champs-electrostatique',
  titre: 'Le champ électrostatique et le condensateur plan',
  subjectId: 'physique',
  objectif: 'Relier la force électrique au champ (F = q E), trouver son sens selon le signe de la charge et calculer le champ uniforme d’un condensateur plan (E = U / d).',
  objectifs: [
    'Écrire la force électrique F = q × E.',
    'Trouver le sens de la force selon le signe de la charge.',
    'Connaître le champ d’un condensateur plan : uniforme, de + vers −.',
    'Calculer E = U / d, avec d en mètres.',
  ],
  chapterId: 'champs',
  notions: ['champ-electrique'],
  competencyId: 'physique.champs.particule',
  sousChapitre: 'physique/champs/champ-electrostatique',
  review: 'pending',
  variantes: {
    'q-sens-force': ['v-sens-force'],
    'q-sens-champ': ['v-sens-champ'],
    'q-calcul-e': ['v-calcul-e'],
    'q-force': ['v-force'],
  },
  limite: 'Les calculs avec puissances de 10 se font sur papier ; la séance demande les résultats sous une forme simple.',

  deroule: [
    { kind: 'explication', id: 'e-force' },
    { kind: 'question', id: 'q-sens-force' },
    { kind: 'explication', id: 'e-condensateur' },
    { kind: 'question', id: 'q-sens-champ' },
    { kind: 'question', id: 'q-calcul-e' },
    { kind: 'question', id: 'q-force' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-force',
      titre: 'La force électrique : F = q × E',
      approches: [
        {
          titre: 'Comme la gravitation',
          texte: 'Tu as vu qu’une masse crée un champ de gravitation g, et qu’une masse m y subit F = m × g.\n\nC’est la même idée pour l’électricité : des charges créent un champ électrique E (en V/m). Une charge q placée dans ce champ subit la force :\nF = q × E\n\nDifférence importante : une masse est toujours positive, mais une charge peut être positive ou négative.\n• q > 0 (proton) : la force a le MÊME sens que E.\n• q < 0 (électron) : la force a le sens OPPOSÉ à E.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Positif : il suit le champ.\nNégatif : il va contre le champ.\n\nL’intensité, elle, vaut toujours |q| × E.',
        },
      ],
      exemple: { enonce: 'Le champ E est dirigé vers la droite. Dans quel sens est poussé un électron ?', etapes: ['L’électron a une charge négative.', 'La force est opposée à E : vers la gauche.'] },
    },
    {
      id: 'e-condensateur',
      titre: 'Le condensateur plan',
      approches: [
        {
          titre: 'Deux plaques, un champ uniforme',
          texte: 'Un condensateur plan, ce sont deux plaques métalliques parallèles (les armatures), séparées d’une distance d, avec une tension U entre elles.\n\nEntre les plaques, le champ E est UNIFORME : même direction, même sens, même valeur partout. Il est perpendiculaire aux plaques et va de la plaque + vers la plaque −.\n\nSa valeur : E = U / d   (U en volts, d en MÈTRES, E en V/m).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le champ « descend » du + vers le −.\n\nAttention aux unités : d est souvent donné en cm ; on le convertit en m avant de diviser (4 cm = 0,04 m).',
        },
      ],
      exemple: { enonce: 'U = 200 V et d = 4 cm. Calcule E.', etapes: ['d = 4 cm = 0,04 m.', 'E = U / d = 200 / 0,04 = 5000 V/m.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trois idées',
          texte: 'F = q × E ; q > 0 : même sens que E ; q < 0 : sens opposé.\n\nCondensateur plan : champ uniforme, perpendiculaire aux plaques, de + vers −, E = U / d (d en m).\n\nPour un électron ou un proton, le poids est négligeable devant la force électrique.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un électron est attiré par la plaque + (charges opposées s’attirent) : c’est bien le sens opposé au champ.',
        },
      ],
      exemple: { enonce: 'Un proton entre deux plaques.', etapes: ['q > 0 : force dans le sens de E.', 'Il est poussé vers la plaque −.'] },
    },
    {
      id: 'x-signe',
      titre: 'Le signe de la charge décide du sens',
      approches: [
        {
          titre: 'F = q × E avec q négatif',
          texte: 'Si q est négatif, q × E est un vecteur de sens opposé à E. Un électron va donc CONTRE le champ, vers la plaque positive.',
        },
        {
          titre: 'Avec les plaques',
          texte: 'Les charges opposées s’attirent : un électron (−) est attiré par la plaque +. Or le champ va de + vers − : l’électron remonte le champ.',
        },
      ],
      exemple: { enonce: 'E vers le bas, électron.', etapes: ['q < 0 : force opposée à E.', 'Force vers le haut.'] },
    },
    {
      id: 'x-unite-d',
      titre: 'La distance en mètres',
      approches: [
        {
          titre: 'E en V/m',
          texte: 'E = U / d donne des V/m seulement si d est en mètres. Avec d = 4 cm, il faut écrire 0,04 m : E = 200 / 0,04 = 5000 V/m, et non 200 / 4 = 50.',
        },
        {
          titre: 'Ordre de grandeur',
          texte: 'Des plaques proches donnent un champ fort : quelques centimètres et quelques centaines de volts font des milliers de V/m.',
        },
      ],
      exemple: { enonce: 'U = 100 V, d = 2 cm.', etapes: ['d = 0,02 m.', 'E = 100 / 0,02 = 5000 V/m.'] },
    },
  ],

  hypotheses: [
    { id: 'signe-charge', erreurId: 'physique.champs.force-electrique-signe', libelle: 'tu as peut-être donné à la force le sens du champ sans tenir compte du signe négatif de la charge', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-sens'] },
    { id: 'd-en-cm', erreurId: 'physique.champs.condensateur-d-en-cm', libelle: 'tu as peut-être divisé par la distance en centimètres au lieu de la convertir en mètres', sondes: ['s-unite'], explication: 'x-unite-d', transferts: ['t-calcul-e'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-sens-force',
      accompagnement: { nouveauxCas: ['v-sens-champ', 'v-sens-force'] },
      enonce: 'Dans une région, le champ électrique E est dirigé vers le bas. Un électron y est placé. Dans quel sens est la force électrique qu’il subit ?',
      format: { kind: 'choix', choix: ['Vers le haut', 'Vers le bas', 'Vers la droite', 'Il ne subit aucune force'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-force', contexte: 'electron' } },
      indice: 'Un électron a une charge négative : q < 0.',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe-charge'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce serait vrai pour une charge positive. L’électron est négatif : F = q × E est de sens opposé à E.' },
        { si: { choix: 2 }, texte: 'La force électrique est parallèle au champ : vers le haut ou vers le bas, pas sur le côté.' },
        { si: { choix: 3 }, texte: 'Toute charge placée dans un champ électrique subit F = q × E.' },
      ],
      retourJuste: 'Oui : q < 0, donc la force est opposée au champ.',
      retourFaux: 'F = q × E avec q < 0 : la force est opposée au champ. E vers le bas, donc force vers le haut.',
    },
    {
      id: 'q-sens-champ',
      accompagnement: { nouveauxCas: ['v-calcul-e', 'v-sens-champ'] },
      enonce: 'Dans un condensateur plan, la plaque A est reliée au + et la plaque B au −. Comment est le champ entre les plaques ?',
      format: { kind: 'choix', choix: ['Uniforme, perpendiculaire aux plaques, de A vers B', 'Uniforme, de B vers A', 'Plus fort près de A, plus faible près de B', 'Parallèle aux plaques'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'champ-condensateur', contexte: 'sens' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le champ va de la plaque + vers la plaque − : ici de A vers B.' },
        { si: { choix: 2 }, texte: 'Entre les plaques, le champ est uniforme : la même valeur partout.' },
        { si: { choix: 3 }, texte: 'Le champ est perpendiculaire aux plaques, pas parallèle.' },
      ],
      retourJuste: 'Oui : uniforme, perpendiculaire, du + vers le −.',
      retourFaux: 'Champ uniforme, perpendiculaire aux plaques, dirigé de la plaque + (A) vers la plaque − (B).',
    },
    {
      id: 'q-calcul-e',
      accompagnement: { raisonnement: 'r-calcul-e', guidage: ['g-metres'], nouveauxCas: ['v-force', 'v-calcul-e'] },
      enonce: 'Un condensateur plan a ses plaques à d = 4 cm l’une de l’autre, sous une tension U = 200 V. Calcule E, en V/m.',
      format: { kind: 'nombre', attendu: '5000' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-e', contexte: '200V-4cm' } },
      indice: 'E = U / d, avec d en mètres : 4 cm = 0,04 m.',
      diagnostics: [{ si: { valeur: '50' }, hypotheses: ['d-en-cm'] }],
      pourquoiFaux: [
        { si: { valeur: '50' }, texte: 'Tu as divisé par 4 (des centimètres). Pour obtenir des V/m, d doit être en mètres : 0,04 m.' },
        { si: { valeur: '800' }, texte: 'Tu as multiplié U par d. Le champ est E = U / d : on divise.' },
      ],
      retourJuste: 'Oui : E = 200 / 0,04 = 5000 V/m.',
      retourFaux: 'd = 0,04 m, donc E = U / d = 200 / 0,04 = 5000 V/m.',
    },
    {
      id: 'q-force',
      accompagnement: { nouveauxCas: ['v-sens-force', 'v-force'] },
      enonce: 'Une petite bille porte une charge q = 2 × 10⁻⁶ C. Elle est dans un champ E = 3000 V/m. La force vaut F = ? × 10⁻³ N. Donne le nombre.',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-force', contexte: 'bille' } },
      indice: 'F = q × E = 2 × 10⁻⁶ × 3000. Et 3000 = 3 × 10³.',
      pourquoiFaux: [{ si: { valeur: '1500' }, texte: 'Tu as divisé E par q. La force est un produit : F = q × E.' }],
      retourJuste: 'Oui : 2 × 10⁻⁶ × 3 × 10³ = 6 × 10⁻³ N.',
      retourFaux: 'F = q × E = 2 × 10⁻⁶ × 3 × 10³ = 6 × 10⁻³ N.',
    },

    // ─── Variantes ───
    {
      id: 'v-sens-force',
      accompagnement: { nouveauxCas: ['v-calcul-e', 't-sens'] },
      enonce: 'Le champ E est dirigé vers la droite. Un proton (charge positive) y est placé. Sens de la force ?',
      format: { kind: 'choix', choix: ['Vers la droite', 'Vers la gauche', 'Vers le haut', 'Aucune force'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-force', contexte: 'proton' } },
      retourJuste: 'Oui : q > 0, la force suit le champ.',
      retourFaux: 'Le proton est positif : F = q × E a le sens de E, vers la droite.',
    },
    {
      id: 'v-sens-champ',
      accompagnement: { nouveauxCas: ['v-calcul-e', 'v-force'] },
      enonce: 'La plaque du haut est au −, celle du bas au +. Dans quel sens est le champ entre elles ?',
      format: { kind: 'choix', choix: ['Vers le haut', 'Vers le bas', 'Vers la droite', 'Il est nul'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'champ-condensateur', contexte: 'haut-bas' } },
      retourJuste: 'Oui : du + (en bas) vers le − (en haut).',
      retourFaux: 'Le champ va du + vers le − : du bas vers le haut.',
    },
    {
      id: 'v-calcul-e',
      accompagnement: { nouveauxCas: ['v-force', 't-calcul-e'] },
      enonce: 'Plaques à d = 2 cm, tension U = 100 V. Calcule E, en V/m.',
      format: { kind: 'nombre', attendu: '5000' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-e', contexte: '100V-2cm' } },
      diagnostics: [{ si: { valeur: '50' }, hypotheses: ['d-en-cm'] }],
      retourJuste: 'Oui : 100 / 0,02 = 5000 V/m.',
      retourFaux: 'd = 0,02 m : E = 100 / 0,02 = 5000 V/m.',
    },
    {
      id: 'v-force',
      accompagnement: { nouveauxCas: ['v-sens-force', 'v-calcul-e'] },
      enonce: 'Une goutte d’huile porte une charge q = 4 × 10⁻¹⁹ C, dans un champ E = 2 × 10⁴ V/m. F = ? × 10⁻¹⁵ N. Donne le nombre.',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-force', contexte: 'goutte' } },
      retourJuste: 'Oui : 4 × 2 = 8 et 10⁻¹⁹ × 10⁴ = 10⁻¹⁵.',
      retourFaux: 'F = q × E = 4 × 10⁻¹⁹ × 2 × 10⁴ = 8 × 10⁻¹⁵ N.',
    },

    // ─── Transferts ───
    {
      id: 't-sens',
      enonce: 'Dans un tube, des électrons traversent un condensateur dont la plaque du haut est au +. Vers quelle plaque sont-ils déviés ?',
      format: { kind: 'choix', choix: ['Vers la plaque du haut (+)', 'Vers la plaque du bas (−)', 'Ils ne sont pas déviés', 'Vers l’arrière'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-force', contexte: 'tube' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe-charge'] }],
      retourJuste: 'Oui : négatifs, ils vont contre le champ, vers la plaque +.',
      retourFaux: 'Le champ va du haut (+) vers le bas (−). Les électrons, négatifs, vont en sens opposé : vers le haut.',
    },
    {
      id: 't-calcul-e',
      enonce: 'Des plaques distantes de 5 cm sont sous une tension de 1000 V. Calcule E, en V/m.',
      format: { kind: 'nombre', attendu: '20000' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-e', contexte: '1000V-5cm' } },
      diagnostics: [{ si: { valeur: '200' }, hypotheses: ['d-en-cm'] }],
      retourJuste: 'Oui : 1000 / 0,05 = 20 000 V/m.',
      retourFaux: 'd = 0,05 m : E = 1000 / 0,05 = 20 000 V/m.',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'Pour une charge négative, la force F = q × E est :',
      format: { kind: 'choix', choix: ['de sens opposé à E', 'de même sens que E'], bonne: 0 },
      sonde: { hypothese: 'signe-charge', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : q négatif inverse le sens.',
      retourFaux: 'Multiplier par un nombre négatif inverse le sens : F est opposée à E.',
    },
    {
      id: 's-unite',
      enonce: 'Dans E = U / d, pour obtenir des V/m, la distance d doit être en :',
      format: { kind: 'choix', choix: ['mètres', 'centimètres'], bonne: 0 },
      sonde: { hypothese: 'd-en-cm', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : V/m, donc d en m.',
      retourFaux: 'L’unité V/m impose d en mètres.',
    },

    // ─── Appui ───
    {
      id: 'r-calcul-e',
      appui: 'raisonnement',
      enonce: 'On veut E en V/m avec d = 4 cm. Quelle est la première chose à faire ?',
      format: { kind: 'choix', choix: ['Convertir d en mètres', 'Diviser 200 par 4', 'Multiplier 200 par 4', 'Convertir U en kilovolts'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['d-en-cm'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec des centimètres, on obtiendrait des V/cm, pas des V/m.' },
        { si: { choix: 2 }, texte: 'La formule est E = U / d : on divise par d.' },
        { si: { choix: 3 }, texte: 'U est déjà dans la bonne unité : le volt.' },
      ],
      retourJuste: 'Exact. Pourquoi : l’unité V/m demande des mètres. On convertit d’abord, on divise ensuite.',
      retourFaux: 'V/m veut dire « volts par mètre » : il faut d’abord écrire d en mètres.',
    },
    {
      id: 'g-metres',
      appui: 'guidage',
      enonce: '4 cm, combien de mètres ? (1 m = 100 cm)',
      format: { kind: 'nombre', attendu: '0.04' },
      pourquoiFaux: [{ si: { valeur: '400' }, texte: 'Le mètre est plus grand que le centimètre : le nombre doit diminuer. On divise par 100.' }],
      retourJuste: 'Exact : 0,04 m. Donc E = 200 / 0,04 = 5000 V/m.',
      retourFaux: '4 ÷ 100 = 0,04 m. Donc E = 200 / 0,04 = 5000 V/m.',
    },
  ],
};

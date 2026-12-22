import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Systèmes de numération (binaire, décimal) » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Gabarit : choisir la méthode, mener la conversion soi-même, reprendre une
 * étape intermédiaire (lecture des restes). Réutilise l'exemple du cours (45 = 101101₂) comme point de départ.
 * Les réponses en base 2 s'écrivent avec des 0 et des 1 (ex. 101101) ; elles sont comparées exactement.
 * Vérifications : src/tutor/arithmetique.test.ts (conversions recalculées par Number.toString(b) et parseInt).
 */

export const SEANCE_MATHS_ARITH_NUMERATION: Seance = {
  id: 'seance-maths-arith-numeration',
  titre: 'Écrire un entier en base 2 (et en base b)',
  subjectId: 'maths',
  objectif: 'Passer de la base 10 à la base 2 et inversement, comprendre la valeur de chaque chiffre selon sa position, et lire correctement les restes des divisions successives.',
  objectifs: [
    'Comprendre la valeur de chaque chiffre selon sa position (les poids).',
    'Passer de la base 2 à la base 10.',
    'Passer de la base 10 à la base 2 par divisions successives.',
  ],
  chapterId: 'arithmetique',
  notions: ['pgcd'],
  competencyId: 'maths.arith.congruence',
  sousChapitre: 'maths/arithmetique/systemes-numeration',
  review: 'pending',
  variantes: {
    'q-poids': ['v-poids'],
    'q-methode': ['v-methode'],
    'q-vers-decimal': ['v-vers-decimal'],
    'q-etape': ['v-etape'],
    'q-vers-binaire': ['v-vers-binaire'],
    'q-base-5': ['v-base-3'],
  },
  limite: 'Les conversions se vérifient ici sur le résultat et sur l’étape de lecture des restes. Le tableau complet des divisions se pose sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-poids' },
    { kind: 'question', id: 'q-poids' },
    { kind: 'question', id: 'q-vers-decimal' },
    { kind: 'explication', id: 'e-vers-binaire' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'question', id: 'q-etape' },
    { kind: 'question', id: 'q-vers-binaire' },
    { kind: 'question', id: 'q-base-5' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-poids',
      titre: 'Chaque position a un poids',
      approches: [
        {
          titre: 'Comme en base 10',
          texte: 'En base 10, 357 = 3 × 100 + 5 × 10 + 7 × 1 : les poids sont 1, 10, 100…\n\nEn base 2, il n’y a que les chiffres 0 et 1, et les poids sont les puissances de 2 : 1, 2, 4, 8, 16, 32… en partant de la DROITE.\n\nPour passer en base 10, on additionne les poids des chiffres 1 :\n1101₂ = 1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = 13.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Écris les poids au-dessus des chiffres, de droite à gauche : 1, 2, 4, 8… Puis additionne les poids là où il y a un 1.',
        },
      ],
      exemple: { enonce: 'Écris 101101₂ en base 10.', etapes: ['On écrit les poids de droite à gauche : 1, 2, 4, 8, 16, 32.', 'Les chiffres 1 sont aux poids 32, 8, 4 et 1.', '32 + 8 + 4 + 1 = 45.'] },
    },
    {
      id: 'e-vers-binaire',
      titre: 'De la base 10 à la base 2',
      approches: [
        {
          titre: 'Divisions successives',
          texte: 'On divise par 2, puis on divise le quotient par 2, et ainsi de suite jusqu’à un quotient nul.\n\nLe PREMIER reste obtenu est le chiffre des unités (tout à droite). On lit donc les restes du dernier au premier.\n\nPourquoi : chaque division par 2 « enlève » le poids le plus faible ; son reste dit s’il y avait un 1 à cette position.',
        },
        {
          titre: 'Plus simplement : retirer les puissances de 2',
          texte: '45 : la plus grande puissance de 2 qui ne dépasse pas 45 est 32. Il reste 13 ; on retire 8, il reste 5 ; on retire 4, il reste 1 ; on retire 1.\n\n45 = 32 + 8 + 4 + 1 : des 1 aux poids 32, 8, 4, 1 et des 0 ailleurs : 101101₂.',
        },
      ],
      exemple: { enonce: 'Écris 6 en base 2 par divisions successives.', etapes: ['6 = 2 × 3 + 0 : premier reste 0 (chiffre de droite).', '3 = 2 × 1 + 1 : reste 1.', '1 = 2 × 0 + 1 : reste 1, et le quotient est nul : on s’arrête.', 'On lit les restes du dernier au premier : 110₂. Vérification : 4 + 2 = 6.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les deux sens',
          texte: 'Base 2 → base 10 : on additionne les poids des chiffres 1 (poids 1 à droite).\n\nBase 10 → base 2 : divisions successives, restes lus du dernier au premier. Même méthode en base b, avec les puissances de b.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Après une conversion, refais le chemin inverse : 101101₂ doit redonner 45.',
        },
      ],
      exemple: { enonce: 'Vérifie que 110₂ = 6.', etapes: ['1 × 4 + 1 × 2 + 0 × 1 = 6.'] },
    },
    {
      id: 'x-restes',
      titre: 'Dans quel ordre lire les restes',
      approches: [
        {
          titre: 'Le premier reste est à droite',
          texte: 'La première division par 2 dit si le nombre est pair ou impair : c’est le chiffre des UNITÉS.\n\nLes restes se lisent donc du dernier (chiffre de gauche) au premier (chiffre de droite).',
        },
        {
          titre: 'Contrôle par la parité',
          texte: '26 est pair : son écriture en base 2 se termine par 0. Si ta réponse finit par 1, l’ordre est inversé.',
        },
      ],
      exemple: { enonce: 'Restes successifs de 26 : 0, 1, 0, 1, 1.', etapes: ['Du dernier au premier : 1, 1, 0, 1, 0.', '26 = 11010₂ (16 + 8 + 2).'] },
    },
    {
      id: 'x-poids',
      titre: 'Le poids du chiffre de droite',
      approches: [
        {
          titre: 'On commence à 2⁰',
          texte: 'Le chiffre le plus à droite vaut 1 × 2⁰ = 1, pas 2. Si on commence à 2¹, toutes les valeurs sont doublées.\n\n1101₂ vaut 13, pas 26.',
        },
        {
          titre: 'Comparer avec la base 10',
          texte: 'En base 10, le chiffre des unités a le poids 10⁰ = 1. En base 2 aussi : 2⁰ = 1. Un nombre de n chiffres commence au poids 2ⁿ⁻¹.',
        },
      ],
      exemple: { enonce: 'Poids du chiffre de gauche de 10000₂.', etapes: ['5 chiffres : poids 2⁴ à gauche.', '2⁴ = 16, donc 10000₂ = 16.'] },
    },
  ],

  hypotheses: [
    { id: 'ordre-restes', erreurId: 'maths.arithmetique.binaire-restes-inverses', libelle: 'tu as peut-être lu les restes des divisions dans l’ordre où tu les as obtenus, alors que le premier reste est le chiffre de droite', sondes: ['s-restes'], explication: 'x-restes', transferts: ['t-restes'] },
    { id: 'poids', erreurId: 'maths.arithmetique.numeration-poids-decales', libelle: 'tu as peut-être commencé les poids à 2 (ou à la mauvaise puissance) au lieu de 1 pour le chiffre de droite', sondes: ['s-poids'], explication: 'x-poids', transferts: ['t-poids'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-poids',
      accompagnement: { nouveauxCas: ['v-methode', 'v-poids'] },
      enonce: 'Dans l’écriture 1101₂, quelle est la valeur (le poids) du chiffre le plus à gauche ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'poids-position', contexte: '1101' } },
      diagnostics: [{ si: { valeur: '16' }, hypotheses: ['poids'] }],
      retourJuste: 'Oui : 4 chiffres, donc 2³ = 8 à gauche.',
      retourFaux: 'De droite à gauche, les poids sont 1, 2, 4, 8. Le chiffre de gauche (4ᵉ position) vaut 2³ = 8.',
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-vers-decimal', 'v-methode'] },
      enonce: 'Pour écrire 45 en base 2, quelle méthode convient ?',
      format: {
        kind: 'choix',
        choix: ['Diviser par 2 plusieurs fois et lire les restes du dernier au premier', 'Écrire chaque chiffre en binaire : 4 → 100 et 5 → 101', 'Diviser 45 par 10 et lire les restes', 'Multiplier 45 par 2 jusqu’à dépasser 1000'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'vers-binaire' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi de convertir chaque chiffre : 4 → 100 et 5 → 101 donnerait 100101₂ = 37, pas 45. Les chiffres de 45 n’ont pas de sens en base 2.' },
        { si: { choix: 2 }, texte: 'Tu as choisi de diviser par 10 : on retrouverait les chiffres en base 10. Pour la base 2, on divise par 2.' },
        { si: { choix: 3 }, texte: 'Tu as choisi de multiplier par 2 : ça ne fait pas apparaître les chiffres. Ce sont les restes des divisions par 2 qui les donnent.' },
      ],
      retourJuste: 'Oui : divisions successives par 2.',
      retourFaux: 'On divise par 2, puis le quotient par 2, … et on lit les restes du dernier au premier. Écrire « 4 » et « 5 » séparément donnerait 100101, qui vaut 37.',
    },
    {
      id: 'q-vers-decimal',
      accompagnement: { nouveauxCas: ['v-etape', 'v-vers-decimal'] },
      enonce: 'Écris 110011₂ en base 10.',
      format: { kind: 'nombre', attendu: '51' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-decimal', contexte: '110011' } },
      aide: 'Poids de droite à gauche : 1, 2, 4, 8, 16, 32.',
      diagnostics: [{ si: { valeur: '102' }, hypotheses: ['poids'] }],
      retourJuste: 'Oui : 32 + 16 + 2 + 1 = 51.',
      retourFaux: 'Les chiffres 1 sont aux poids 32, 16, 2 et 1 : 32 + 16 + 2 + 1 = 51.',
    },
    {
      id: 'q-etape',
      accompagnement: { nouveauxCas: ['t-poids', 'v-etape'] },
      enonce: 'On divise 26 par 2 successivement : 26 → 13 → 6 → 3 → 1 → 0. Les restes obtenus, dans l’ordre, sont 0, 1, 0, 1, 1. Quelle est l’écriture de 26 en base 2 ?',
      format: { kind: 'choix', choix: ['11010', '01011', '10110', '11001'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-restes', contexte: '26' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-restes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as lu les restes dans l’ordre où ils sont venus : le premier reste est le chiffre de DROITE. Il faut les lire du dernier au premier.' },
        { si: { choix: 2 }, texte: 'Vérifie : 10110₂ = 16 + 4 + 2 = 22, pas 26.' },
        { si: { choix: 3 }, texte: 'Vérifie : 11001₂ = 16 + 8 + 1 = 25, pas 26.' },
      ],
      retourJuste: 'Oui : restes lus du dernier au premier. 16 + 8 + 2 = 26.',
      retourFaux: 'Le premier reste (0) est le chiffre des unités, à droite. On lit 1, 1, 0, 1, 0 : 11010₂ = 16 + 8 + 2 = 26.',
    },
    {
      id: 'q-vers-binaire',
      accompagnement: { nouveauxCas: ['v-base-3', 'v-vers-binaire'] },
      enonce: 'Écris 38 en base 2 (avec des 0 et des 1).',
      format: { kind: 'nombre', attendu: '100110' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-binaire', contexte: '38' } },
      diagnostics: [{ si: { valeur: '11001' }, hypotheses: ['ordre-restes'] }],
      retourJuste: 'Oui : 38 = 32 + 4 + 2.',
      retourFaux: 'Restes de 38 : 0, 1, 1, 0, 0, 1. Lus du dernier au premier : 100110. Contrôle : 32 + 4 + 2 = 38.',
    },
    {
      id: 'q-base-5',
      accompagnement: { nouveauxCas: ['t-restes', 'v-base-3'] },
      enonce: 'Le même principe vaut en base 5 (poids 1, 5, 25…). Écris 243₅ en base 10.',
      format: { kind: 'nombre', attendu: '73' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-decimal', contexte: 'base-5' } },
      diagnostics: [{ si: { valeur: '365' }, hypotheses: ['poids'] }],
      retourJuste: 'Oui : 2 × 25 + 4 × 5 + 3 = 73.',
      retourFaux: 'Poids 25, 5, 1 de gauche à droite : 2 × 25 + 4 × 5 + 3 × 1 = 50 + 20 + 3 = 73.',
    },

    // ─── Variantes ───
    {
      id: 'v-poids',
      accompagnement: { nouveauxCas: ['v-vers-decimal', 't-poids'] },
      enonce: 'Que vaut 10000₂ en base 10 ?',
      format: { kind: 'nombre', attendu: '16' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'poids-position', contexte: '10000' } },
      diagnostics: [{ si: { valeur: '32' }, hypotheses: ['poids'] }],
      retourJuste: 'Oui : 5 chiffres, le 1 est au poids 2⁴ = 16.',
      retourFaux: 'Le 1 est en 5ᵉ position en partant de la droite : poids 2⁴ = 16.',
    },
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['v-etape', 't-restes'] },
      enonce: 'Pour écrire 1011₂ en base 10, quelle méthode convient ?',
      format: {
        kind: 'choix',
        choix: ['Additionner les poids (1, 2, 4, 8…) des chiffres égaux à 1', 'Lire les chiffres de droite à gauche', 'Diviser 1011 par 2 plusieurs fois', 'Garder 1011 : c’est déjà un nombre décimal'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'vers-decimal' } },
      retourJuste: 'Oui : 8 + 2 + 1 = 11.',
      retourFaux: 'On additionne les poids des chiffres 1 : 1011₂ = 8 + 2 + 1 = 11.',
    },
    {
      id: 'v-vers-decimal',
      accompagnement: { nouveauxCas: ['v-vers-binaire', 't-poids'] },
      enonce: 'Écris 101101₂ en base 10.',
      format: { kind: 'nombre', attendu: '45' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-decimal', contexte: '101101' } },
      diagnostics: [{ si: { valeur: '90' }, hypotheses: ['poids'] }],
      retourJuste: 'Oui : 32 + 8 + 4 + 1 = 45.',
      retourFaux: 'Poids des chiffres 1 : 32, 8, 4 et 1. Total : 45.',
    },
    {
      id: 'v-etape',
      accompagnement: { nouveauxCas: ['v-vers-binaire', 't-restes'] },
      enonce: 'On divise 22 par 2 successivement. Les restes obtenus, dans l’ordre, sont 0, 1, 1, 0, 1. Quelle est l’écriture de 22 en base 2 ?',
      format: { kind: 'choix', choix: ['10110', '01101', '11010', '10011'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-restes', contexte: '22' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-restes'] }],
      retourJuste: 'Oui : 16 + 4 + 2 = 22.',
      retourFaux: 'On lit les restes du dernier au premier : 1, 0, 1, 1, 0. 10110₂ = 16 + 4 + 2 = 22.',
    },
    {
      id: 'v-vers-binaire',
      accompagnement: { nouveauxCas: ['v-base-3', 't-restes'] },
      enonce: 'Écris 52 en base 2 (avec des 0 et des 1).',
      format: { kind: 'nombre', attendu: '110100' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-binaire', contexte: '52' } },
      diagnostics: [{ si: { valeur: '1011' }, hypotheses: ['ordre-restes'] }],
      retourJuste: 'Oui : 52 = 32 + 16 + 4.',
      retourFaux: 'Restes de 52 : 0, 0, 1, 0, 1, 1. Du dernier au premier : 110100. Contrôle : 32 + 16 + 4 = 52.',
    },
    {
      id: 'v-base-3',
      accompagnement: { nouveauxCas: ['t-restes', 'v-vers-decimal'] },
      enonce: 'En base 3, les poids sont 1, 3, 9, 27… Écris 2101₃ en base 10.',
      format: { kind: 'nombre', attendu: '64' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-decimal', contexte: 'base-3' } },
      diagnostics: [{ si: { valeur: '192' }, hypotheses: ['poids'] }],
      retourJuste: 'Oui : 2 × 27 + 1 × 9 + 0 × 3 + 1 = 64.',
      retourFaux: 'Poids 27, 9, 3, 1 : 2 × 27 + 1 × 9 + 0 + 1 = 54 + 9 + 1 = 64.',
    },

    // ─── Transferts ───
    {
      id: 't-restes',
      enonce: 'Écris 13 en base 2 (avec des 0 et des 1).',
      format: { kind: 'nombre', attendu: '1101' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-binaire', contexte: '13' } },
      diagnostics: [{ si: { valeur: '1011' }, hypotheses: ['ordre-restes'] }],
      retourJuste: 'Oui : 13 = 8 + 4 + 1.',
      retourFaux: 'Restes de 13 : 1, 0, 1, 1. Du dernier au premier : 1101. Contrôle : 8 + 4 + 1 = 13.',
    },
    {
      id: 't-poids',
      enonce: 'Écris 1110₂ en base 10.',
      format: { kind: 'nombre', attendu: '14' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-decimal', contexte: '1110' } },
      diagnostics: [{ si: { valeur: '28' }, hypotheses: ['poids'] }],
      retourJuste: 'Oui : 8 + 4 + 2 = 14.',
      retourFaux: 'Le chiffre de droite (0) a le poids 1 ; les 1 sont aux poids 8, 4 et 2 : 14.',
    },

    // ─── Sondes ───
    {
      id: 's-restes',
      enonce: 'Dans les divisions successives par 2, le PREMIER reste obtenu donne :',
      format: { kind: 'choix', choix: ['le chiffre des unités (le plus à droite)', 'le chiffre le plus à gauche'], bonne: 0 },
      sonde: { hypothese: 'ordre-restes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il dit si le nombre est pair ou impair.',
      retourFaux: 'Le premier reste dit si le nombre est pair (0) ou impair (1) : c’est le chiffre des unités, à droite.',
    },
    {
      id: 's-poids',
      enonce: 'En base 2, le chiffre le plus à droite a pour poids :',
      format: { kind: 'choix', choix: ['1 (c’est 2⁰)', '2 (c’est 2¹)'], bonne: 0 },
      sonde: { hypothese: 'poids', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : comme le chiffre des unités en base 10.',
      retourFaux: 'Le chiffre de droite a le poids 2⁰ = 1, comme les unités en base 10.',
    },
  ],
};

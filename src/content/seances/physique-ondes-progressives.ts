import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Ondes, sous-chapitre « ondes progressives ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la vitesse v = d / t et la période / fréquence T = 1 / f (oscillateurs).
 */

export const SEANCE_PHYSIQUE_ONDES_PROGRESSIVES: Seance = {
  id: 'seance-physique-ondes-progressives',
  titre: 'Les ondes progressives',
  subjectId: 'physique',
  objectif: 'Savoir qu’une onde transporte de l’énergie sans transport de matière, calculer un retard τ = d / v et une longueur d’onde λ = v T = v / f.',
  objectifs: [
    'Savoir qu’une onde transporte de l’énergie, pas de matière.',
    'Distinguer onde transversale et onde longitudinale.',
    'Calculer le retard τ = d / v.',
    'Calculer la longueur d’onde λ = v × T = v / f.',
  ],
  chapterId: 'ondes',
  notions: ['ondes'],
  competencyId: 'physique.ondes.interferences',
  sousChapitre: 'physique/ondes/ondes-progressives',
  review: 'pending',
  variantes: {
    'q-matiere': ['v-matiere'],
    'q-retard': ['v-retard'],
    'q-lambda': ['v-lambda'],
    'q-type': ['v-type'],
  },
  limite: 'Ondes dans un milieu homogène ; la comparaison de l’état de deux points (en phase, en opposition) se travaille sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-onde' },
    { kind: 'question', id: 'q-matiere' },
    { kind: 'question', id: 'q-type' },
    { kind: 'question', id: 'q-retard' },
    { kind: 'explication', id: 'e-lambda' },
    { kind: 'question', id: 'q-lambda' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-onde',
      titre: 'Une perturbation qui avance',
      approches: [
        {
          titre: 'Énergie, pas matière',
          texte: 'Tu connais la vitesse v = d / t. Une onde progressive est une perturbation qui se propage dans un milieu : une vague, une secousse le long d’une corde, un son dans l’air.\n\nPoint essentiel : l’onde transporte de l’ÉNERGIE, mais PAS de matière. Un bouchon sur l’eau monte et descend sur place quand la vague passe ; il n’avance pas avec elle.\n\n• transversale : le milieu bouge perpendiculairement à la propagation (corde) ;\n• longitudinale : le milieu bouge dans la direction de la propagation (son, ressort compressé).\n\nRetard : un point à la distance d de la source est touché après τ = d / v.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La « ola » dans un stade : chaque spectateur se lève et se rassoit sur place, mais la vague fait le tour du stade.\n\nSon à 340 m/s, distance 680 m : τ = 680 / 340 = 2 s.',
        },
      ],
      exemple: { enonce: 'Un éclair tombe à 1020 m. Le son va à 340 m/s. Retard du tonnerre ?', etapes: ['τ = d / v.', 'τ = 1020 / 340 = 3 s.'] },
    },
    {
      id: 'e-lambda',
      titre: 'La longueur d’onde',
      approches: [
        {
          titre: 'Une périodicité dans l’espace',
          texte: 'Tu connais la période T (et la fréquence f = 1 / T) d’une oscillation. Si la source vibre de façon périodique, l’onde se répète aussi dans l’espace : la longueur d’onde λ est la distance parcourue par l’onde pendant une période.\nλ = v × T = v / f   (λ en m, v en m/s, f en Hz).\n\nDeux points séparés de λ (ou d’un nombre entier de λ) vibrent en phase.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Son : v = 340 m/s, f = 170 Hz. λ = 340 / 170 = 2 m.\n\nPlus la fréquence est grande, plus λ est petite.',
        },
      ],
      exemple: { enonce: 'Vague : v = 2 m/s, période T = 3 s. Longueur d’onde ?', etapes: ['λ = v × T.', 'λ = 2 × 3 = 6 m.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Une onde transporte de l’énergie, sans transport de matière.\nTransversale (corde) ou longitudinale (son).\nRetard : τ = d / v.\nλ = v T = v / f.',
        },
        {
          titre: 'Se vérifier',
          texte: 'λ en mètres : (m/s) × s = m, ou (m/s) / Hz = m.',
        },
      ],
      exemple: { enonce: 'f double, v inchangée.', etapes: ['λ est divisée par 2.'] },
    },
    {
      id: 'x-matiere',
      titre: 'L’onde ne transporte pas la matière',
      approches: [
        {
          titre: 'Le bouchon reste sur place',
          texte: 'Quand une vague passe, l’eau monte et descend localement, puis revient à sa place. Seule la perturbation (et l’énergie) avance. Un bouchon posé sur l’eau oscille sur place, il n’est pas emporté par l’onde.',
        },
        {
          titre: 'Exemple du son',
          texte: 'Le son ne transporte pas l’air de la bouche jusqu’à l’oreille : les molécules vibrent autour de leur position.',
        },
      ],
      exemple: { enonce: 'Une corde secouée.', etapes: ['Chaque point monte et descend.', 'Aucun point ne voyage le long de la corde.'] },
    },
    {
      id: 'x-lambda',
      titre: 'λ = v / f, pas v × f',
      approches: [
        {
          titre: 'Diviser par la fréquence',
          texte: 'λ = v × T, et T = 1 / f, donc λ = v / f. Avec v = 340 m/s et f = 170 Hz : λ = 2 m, pas 57 800 m. Une fréquence plus grande donne une longueur d’onde plus courte.',
        },
        {
          titre: 'Contrôle',
          texte: 'Un son audible a une longueur d’onde de quelques centimètres à quelques mètres.',
        },
      ],
      exemple: { enonce: 'v = 1500 m/s (eau), f = 500 Hz.', etapes: ['λ = 3 m.'] },
    },
  ],

  hypotheses: [
    { id: 'matiere-transportee', erreurId: 'physique.ondes.transport-matiere', libelle: 'tu penses peut-être qu’une onde emporte la matière avec elle', sondes: ['s-matiere'], explication: 'x-matiere', transferts: ['t-matiere'] },
    { id: 'lambda-produit', erreurId: 'physique.ondes.lambda-v-fois-f', libelle: 'tu as peut-être multiplié la vitesse par la fréquence au lieu de diviser', sondes: ['s-lambda'], explication: 'x-lambda', transferts: ['t-lambda'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-matiere',
      accompagnement: { nouveauxCas: ['v-type', 'v-matiere'] },
      enonce: 'Un bouchon flotte sur un lac. Une vague passe. Que fait le bouchon ?',
      format: { kind: 'choix', choix: ['Il monte et descend sur place', 'Il est emporté par la vague', 'Il coule', 'Il reste parfaitement immobile'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'energie-sans-matiere', contexte: 'bouchon' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['matiere-transportee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’onde transporte de l’énergie, pas de matière : l’eau (et le bouchon) oscille sur place.' },
        { si: { choix: 2 }, texte: 'L’onde ne change pas la flottaison : le bouchon oscille.' },
        { si: { choix: 3 }, texte: 'L’onde transporte de l’énergie : elle met le bouchon en mouvement, de haut en bas.' },
      ],
      retourJuste: 'Oui : énergie transportée, pas la matière.',
      retourFaux: 'Le bouchon oscille sur place : l’onde transporte de l’énergie, pas de matière.',
    },
    {
      id: 'q-type',
      accompagnement: { nouveauxCas: ['v-retard', 'v-type'] },
      enonce: 'Range chaque onde selon son type.',
      format: {
        kind: 'classement',
        elements: ['Une secousse le long d’une corde tendue', 'Le son dans l’air', 'Une compression le long d’un ressort'],
        categories: [{ id: 'trans', label: 'Transversale' }, { id: 'long', label: 'Longitudinale' }],
        attendu: ['trans', 'long', 'long'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'type-onde', contexte: 'trois-ondes' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'long' }, texte: 'La corde monte et descend, perpendiculairement à la propagation : transversale.' },
        { si: { element: 1, categorie: 'trans' }, texte: 'L’air est comprimé et dilaté dans le sens de la propagation : longitudinale.' },
        { si: { element: 2, categorie: 'trans' }, texte: 'Les spires bougent dans le sens de la propagation : longitudinale.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Corde : transversale. Son et ressort compressé : longitudinales.',
    },
    {
      id: 'q-retard',
      accompagnement: { nouveauxCas: ['v-lambda', 'v-retard'] },
      enonce: 'Un éclair tombe à 1020 m de toi. Le son se propage à 340 m/s. Au bout de combien de temps entends-tu le tonnerre, en s ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'retard', contexte: 'tonnerre' } },
      indice: 'τ = d / v.',
      pourquoiFaux: [{ si: { valeur: '346800' }, texte: 'Tu as multiplié d par v. Le retard est τ = d / v.' }],
      retourJuste: 'Oui : 1020 / 340 = 3 s.',
      retourFaux: 'τ = d / v = 1020 / 340 = 3 s.',
    },
    {
      id: 'q-lambda',
      accompagnement: { raisonnement: 'r-lambda', guidage: ['g-periode'], nouveauxCas: ['v-matiere', 'v-lambda'] },
      enonce: 'Un son de fréquence 170 Hz se propage dans l’air à 340 m/s. Quelle est sa longueur d’onde, en m ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur-onde', contexte: 'son-170' } },
      indice: 'λ = v / f.',
      diagnostics: [{ si: { valeur: '57800' }, hypotheses: ['lambda-produit'] }],
      pourquoiFaux: [
        { si: { valeur: '57800' }, texte: 'Tu as multiplié v par f. λ = v × T = v / f.' },
        { si: { valeur: '0.5' }, texte: 'Tu as calculé f / v. C’est v divisé par f.' },
      ],
      retourJuste: 'Oui : 340 / 170 = 2 m.',
      retourFaux: 'λ = v / f = 340 / 170 = 2 m.',
    },

    // ─── Variantes ───
    {
      id: 'v-matiere',
      accompagnement: { nouveauxCas: ['v-type', 't-matiere'] },
      enonce: 'Quand tu parles à un ami, qu’est-ce qui va de ta bouche à son oreille ?',
      format: { kind: 'choix', choix: ['Une vibration (de l’énergie)', 'L’air de ta bouche', 'Des particules de son', 'Rien du tout'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'energie-sans-matiere', contexte: 'parole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['matiere-transportee'] }],
      retourJuste: 'Oui : l’air vibre sur place, la vibration avance.',
      retourFaux: 'Les molécules d’air vibrent sur place ; c’est la vibration (l’énergie) qui se propage.',
    },
    {
      id: 'v-type',
      accompagnement: { nouveauxCas: ['v-retard', 'v-lambda'] },
      enonce: 'Une vague à la surface de l’eau fait monter et descendre un bouchon pendant qu’elle avance horizontalement. Pour ce mouvement du bouchon, l’onde est plutôt :',
      format: { kind: 'choix', choix: ['transversale', 'longitudinale', 'immobile', 'électromagnétique'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'type-onde', contexte: 'vague' } },
      retourJuste: 'Oui : mouvement perpendiculaire à la propagation.',
      retourFaux: 'Le bouchon bouge verticalement, l’onde avance horizontalement : transversale.',
    },
    {
      id: 'v-retard',
      accompagnement: { nouveauxCas: ['v-lambda', 'v-matiere'] },
      enonce: 'Une onde se propage le long d’une corde à 5 m/s. Combien de temps met-elle pour parcourir 12 m, en s ?',
      format: { kind: 'nombre', attendu: '2.4' },
      evaluation: { niveau: 'application', situation: { capacite: 'retard', contexte: 'corde' } },
      retourJuste: 'Oui : 12 / 5 = 2,4 s.',
      retourFaux: 'τ = 12 / 5 = 2,4 s.',
    },
    {
      id: 'v-lambda',
      accompagnement: { nouveauxCas: ['v-matiere', 't-lambda'] },
      enonce: 'Une vague se propage à 2 m/s avec une période de 3 s. Longueur d’onde, en m ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur-onde', contexte: 'vague' } },
      retourJuste: 'Oui : 2 × 3 = 6 m.',
      retourFaux: 'λ = v × T = 2 × 3 = 6 m.',
    },

    // ─── Transferts ───
    {
      id: 't-matiere',
      enonce: 'Dans un stade, des supporters font la « ola ». Après le passage de la vague, chaque supporter :',
      format: { kind: 'choix', choix: ['est revenu à sa place', 'a changé de siège', 'est parti avec la vague', 'est resté debout'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'energie-sans-matiere', contexte: 'ola' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['matiere-transportee'] }, { si: { choix: 2 }, hypotheses: ['matiere-transportee'] }],
      retourJuste: 'Oui : la vague avance, les personnes restent à leur place.',
      retourFaux: 'Chaque supporter se lève et se rassoit sur place : la vague avance sans déplacer les gens.',
    },
    {
      id: 't-lambda',
      enonce: 'Un sonar émet dans l’eau (v = 1500 m/s) un son de 500 Hz. Longueur d’onde, en m ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur-onde', contexte: 'sonar' } },
      diagnostics: [{ si: { valeur: '750000' }, hypotheses: ['lambda-produit'] }],
      retourJuste: 'Oui : 1500 / 500 = 3 m.',
      retourFaux: 'λ = v / f = 1500 / 500 = 3 m.',
    },

    // ─── Sondes ───
    {
      id: 's-matiere',
      enonce: 'Une onde transporte :',
      format: { kind: 'choix', choix: ['de l’énergie, sans matière', 'de la matière'], bonne: 0 },
      sonde: { hypothese: 'matiere-transportee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'De l’énergie, sans transport de matière.',
    },
    {
      id: 's-lambda',
      enonce: 'La longueur d’onde vaut :',
      format: { kind: 'choix', choix: ['λ = v / f', 'λ = v × f'], bonne: 0 },
      sonde: { hypothese: 'lambda-produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'λ = v / f (= v × T).',
    },

    // ─── Appui ───
    {
      id: 'r-lambda',
      appui: 'raisonnement',
      enonce: 'La longueur d’onde est la distance parcourue par l’onde pendant une période T. Quelle relation en découle ?',
      format: { kind: 'choix', choix: ['λ = v × T', 'λ = v / T', 'λ = T / v', 'λ = v + T'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lambda-produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Distance = vitesse × durée : on multiplie v par T.' },
        { si: { choix: 2 }, texte: 'T / v donne des s²/m, pas des mètres.' },
        { si: { choix: 3 }, texte: 'On n’additionne pas une vitesse et une durée.' },
      ],
      retourJuste: 'Exact. Pourquoi : distance = vitesse × temps. Et comme T = 1/f, λ = v / f.',
      retourFaux: 'Distance = vitesse × durée : λ = v × T = v / f.',
    },
    {
      id: 'g-periode',
      appui: 'guidage',
      enonce: 'f = 170 Hz. La période T = 1 / f vaut 1/170 s. Combien vaut λ = v × T = 340 × (1/170), en m ?',
      format: { kind: 'nombre', attendu: '2' },
      pourquoiFaux: [{ si: { valeur: '57800' }, texte: '340 × (1/170) = 340 / 170 : on divise.' }],
      retourJuste: 'Exact : 2 m.',
      retourFaux: '340 × (1/170) = 340 / 170 = 2 m.',
    },
  ],
};

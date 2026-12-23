import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Applications des lois de Newton, sous-chapitre « particules chargées dans un champ E ou B ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : F = q E, force de Lorentz (chapitre Champs), projectile (séance précédente).
 */

export const SEANCE_PHYSIQUE_CINEMATIQUE_PARTICULES: Seance = {
  id: 'seance-physique-cinematique-particules',
  titre: 'Particules chargées dans un champ électrique ou magnétique',
  subjectId: 'physique',
  objectif: 'Prévoir la trajectoire d’une particule chargée dans un champ E ou B uniforme, calculer l’énergie gagnée sous une tension U et le rayon d’une trajectoire circulaire.',
  objectifs: [
    'Prévoir la trajectoire : droite, parabole ou cercle.',
    'Calculer l’énergie cinétique gagnée sous une tension U : ΔEc = |q| U.',
    'Utiliser le rayon R = m v / (|q| B) d’une trajectoire circulaire.',
  ],
  chapterId: 'cinematique',
  notions: ['particule-chargee'],
  competencyId: 'physique.cinematique.trajectoire',
  sousChapitre: 'physique/cinematique/particules-chargees-champ-e-b',
  review: 'pending',
  variantes: {
    'q-trajectoires': ['v-trajectoires'],
    'q-energie': ['v-energie'],
    'q-rayon-effet': ['v-rayon-effet'],
    'q-rayon': ['v-rayon'],
  },
  limite: 'Le poids des particules est négligé devant les forces électriques et magnétiques ; les calculs donnent la mantisse devant une puissance de 10 imposée.',

  deroule: [
    { kind: 'explication', id: 'e-champ-e' },
    { kind: 'question', id: 'q-trajectoires' },
    { kind: 'question', id: 'q-energie' },
    { kind: 'explication', id: 'e-champ-b' },
    { kind: 'question', id: 'q-rayon-effet' },
    { kind: 'question', id: 'q-rayon' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-champ-e',
      titre: 'Dans un champ électrique uniforme',
      approches: [
        {
          titre: 'Comme un projectile',
          texte: 'Tu connais F = q E, et tu viens d’étudier le projectile (accélération constante g). Dans un champ E uniforme, la force q E est constante, donc l’accélération a = q E / m aussi (le poids est négligeable).\n\nC’est la même situation que le projectile, avec q E / m à la place de g :\n• particule lâchée sans vitesse, ou lancée parallèlement à E : trajectoire DROITE (accélérée ou freinée) ;\n• particule entrée perpendiculairement à E : trajectoire en PARABOLE.\n\nÉnergie : entre deux plaques sous la tension U, la particule gagne ΔEc = |q| × U.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Champ E : comme la pesanteur, mais électrique. Droite ou parabole.\n\nUn électron accéléré sous 100 V gagne 1,6 × 10⁻¹⁹ × 100 = 1,6 × 10⁻¹⁷ J.',
        },
      ],
      exemple: { enonce: 'Un proton (q = 1,6 × 10⁻¹⁹ C) est accéléré depuis le repos sous U = 1000 V. Énergie gagnée ?', etapes: ['ΔEc = |q| U.', '= 1,6 × 10⁻¹⁹ × 10³ = 1,6 × 10⁻¹⁶ J.'] },
    },
    {
      id: 'e-champ-b',
      titre: 'Dans un champ magnétique uniforme',
      approches: [
        {
          titre: 'Un cercle',
          texte: 'Tu as vu que la force de Lorentz est perpendiculaire à la vitesse : elle ne change pas la valeur de v, seulement sa direction. Si la particule entre perpendiculairement à B uniforme, elle décrit un CERCLE, à vitesse constante.\n\nEn égalant |q| v B et m v²/R (accélération du mouvement circulaire), on trouve le rayon :\nR = m v / (|q| B)\n\nPlus la particule est lourde ou rapide, plus le cercle est grand ; plus le champ est fort, plus le cercle est petit.',
        },
        {
          titre: 'Plus simplement',
          texte: 'R = m v / (|q| B) : m et v en haut agrandissent le cercle ; q et B en bas le rétrécissent.\n\nB deux fois plus fort : rayon deux fois plus petit.',
        },
      ],
      exemple: { enonce: 'Une particule : m = 1,6 × 10⁻²⁷ kg, v = 10⁶ m/s, |q| = 1,6 × 10⁻¹⁹ C, B = 0,1 T. Rayon ?', etapes: ['m v = 1,6 × 10⁻²¹.', '|q| B = 1,6 × 10⁻²⁰.', 'R = 1,6 × 10⁻²¹ / 1,6 × 10⁻²⁰ = 0,1 m.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trajectoires',
          texte: 'Champ E uniforme : a = qE/m constante ; droite (v parallèle à E ou nulle) ou parabole (v perpendiculaire à E). ΔEc = |q| U.\n\nChamp B uniforme, v perpendiculaire à B : cercle à vitesse constante, R = m v / (|q| B).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans B seul, la vitesse ne change jamais de valeur ; dans E, elle peut augmenter ou diminuer.',
        },
      ],
      exemple: { enonce: 'Électron lancé perpendiculairement à B.', etapes: ['Force de Lorentz perpendiculaire à v.', 'Cercle à vitesse constante.'] },
    },
    {
      id: 'x-rayon',
      titre: 'B en bas de la fraction',
      approches: [
        {
          titre: 'Champ plus fort, cercle plus petit',
          texte: 'Dans R = m v / (|q| B), B est au dénominateur. Si B double, le rayon est divisé par 2. Un champ plus fort courbe davantage la trajectoire.',
        },
        {
          titre: 'Image',
          texte: 'Une ficelle plus tendue (force plus grande) fait tourner une pierre sur un cercle plus serré.',
        },
      ],
      exemple: { enonce: 'R = 10 cm pour B = 0,2 T ; on passe à B = 0,4 T.', etapes: ['B double.', 'R = 5 cm.'] },
    },
    {
      id: 'x-forme',
      titre: 'Parabole ou cercle ?',
      approches: [
        {
          titre: 'Selon le champ',
          texte: 'Champ E uniforme : force CONSTANTE (même direction tout le temps), comme le poids : parabole. Champ B : force qui TOURNE avec la vitesse, toujours perpendiculaire : cercle.',
        },
        {
          titre: 'Repère',
          texte: 'E → comme une balle lancée. B → comme une pierre au bout d’une ficelle.',
        },
      ],
      exemple: { enonce: 'Électron entré perpendiculairement entre deux plaques chargées.', etapes: ['Champ E uniforme.', 'Parabole.'] },
    },
  ],

  hypotheses: [
    { id: 'forme-trajectoire', erreurId: 'physique.cinematique.particule-parabole-cercle', libelle: 'tu as peut-être confondu la parabole (champ électrique) et le cercle (champ magnétique)', sondes: ['s-forme'], explication: 'x-forme', transferts: ['t-trajectoire'] },
    { id: 'rayon-b', erreurId: 'physique.cinematique.rayon-proportionnel-champ', libelle: 'tu as peut-être cru que le rayon augmente avec B, alors que B est au dénominateur', sondes: ['s-rayon'], explication: 'x-rayon', transferts: ['t-rayon'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-trajectoires',
      accompagnement: { nouveauxCas: ['v-energie', 'v-trajectoires'] },
      enonce: 'Range chaque situation selon la forme de la trajectoire.',
      format: {
        kind: 'classement',
        elements: ['Électron entré perpendiculairement à un champ E uniforme', 'Proton entré perpendiculairement à un champ B uniforme', 'Électron lâché sans vitesse dans un champ E uniforme'],
        categories: [{ id: 'droite', label: 'Droite' }, { id: 'parabole', label: 'Parabole' }, { id: 'cercle', label: 'Cercle' }],
        attendu: ['parabole', 'cercle', 'droite'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme-trajectoire', contexte: 'trois-cas' } },
      diagnostics: [{ si: { element: 0, categorie: 'cercle' }, hypotheses: ['forme-trajectoire'] }, { si: { element: 1, categorie: 'parabole' }, hypotheses: ['forme-trajectoire'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'cercle' }, texte: 'Dans E uniforme, la force est constante, comme le poids d’une balle lancée : c’est une parabole.' },
        { si: { element: 1, categorie: 'parabole' }, texte: 'La force de Lorentz tourne avec la vitesse, toujours perpendiculaire : c’est un cercle.' },
        { si: { element: 2, categorie: 'parabole' }, texte: 'Sans vitesse au départ, la particule part dans la direction de la force et y reste : une droite.' },
      ],
      retourJuste: 'Oui : E → parabole ou droite ; B → cercle.',
      retourFaux: 'E et vitesse perpendiculaires : parabole. B et vitesse perpendiculaires : cercle. Départ au repos dans E : droite.',
    },
    {
      id: 'q-energie',
      accompagnement: { nouveauxCas: ['v-rayon-effet', 'v-energie'] },
      enonce: 'Un électron (|q| = 1,6 × 10⁻¹⁹ C) est accéléré depuis le repos sous une tension U = 500 V. Il gagne ΔEc = ? × 10⁻¹⁷ J. Donne le nombre.',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-acceleration', contexte: 'electron-500V' } },
      indice: 'ΔEc = |q| × U = 1,6 × 10⁻¹⁹ × 500. Et 500 = 5 × 10².',
      retourJuste: 'Oui : 1,6 × 5 = 8 et 10⁻¹⁹ × 10² = 10⁻¹⁷.',
      retourFaux: 'ΔEc = |q| U = 1,6 × 10⁻¹⁹ × 5 × 10² = 8 × 10⁻¹⁷ J.',
    },
    {
      id: 'q-rayon-effet',
      accompagnement: { nouveauxCas: ['v-rayon', 'v-rayon-effet'] },
      enonce: 'Un proton décrit un cercle de rayon R dans un champ B. On double la valeur de B (même vitesse). Que devient le rayon ?',
      format: { kind: 'choix', choix: ['Il est divisé par 2', 'Il est multiplié par 2', 'Il ne change pas', 'Il est divisé par 4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-sur-rayon', contexte: 'b-double' } },
      indice: 'R = m v / (|q| B) : où se trouve B ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['rayon-b'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'B est au dénominateur : un champ plus fort courbe davantage, le cercle rétrécit.' },
        { si: { choix: 2 }, texte: 'R dépend de B : R = m v / (|q| B).' },
        { si: { choix: 3 }, texte: 'B n’est pas au carré : le rayon est divisé par 2, pas par 4.' },
      ],
      retourJuste: 'Oui : B double, R est divisé par 2.',
      retourFaux: 'R = m v / (|q| B) : B en bas, donc B × 2 donne R ÷ 2.',
    },
    {
      id: 'q-rayon',
      accompagnement: { raisonnement: 'r-rayon', guidage: ['g-mv', 'g-qb'], nouveauxCas: ['v-trajectoires', 'v-rayon'] },
      enonce: 'Une particule (m = 1,6 × 10⁻²⁷ kg, |q| = 1,6 × 10⁻¹⁹ C) entre à v = 10⁶ m/s perpendiculairement à B = 0,1 T. Quel est le rayon de son cercle, en m ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-rayon', contexte: 'proton' } },
      indice: 'R = m v / (|q| B). Calcule le haut, puis le bas.',
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['rayon-b'] }],
      pourquoiFaux: [{ si: { valeur: '10' }, texte: 'Tu as multiplié par B au lieu de diviser. R = m v / (|q| B).' }],
      retourJuste: 'Oui : 1,6 × 10⁻²¹ / 1,6 × 10⁻²⁰ = 0,1 m.',
      retourFaux: 'm v = 1,6 × 10⁻²¹ ; |q| B = 1,6 × 10⁻²⁰. R = 1,6 × 10⁻²¹ / 1,6 × 10⁻²⁰ = 0,1 m.',
    },

    // ─── Variantes ───
    {
      id: 'v-trajectoires',
      accompagnement: { nouveauxCas: ['v-energie', 't-trajectoire'] },
      enonce: 'Range chaque situation selon la forme de la trajectoire.',
      format: {
        kind: 'classement',
        elements: ['Ion entré perpendiculairement à B uniforme (spectrographe)', 'Proton lancé parallèlement à E uniforme', 'Faisceau d’électrons entre les plaques de déviation d’un oscilloscope'],
        categories: [{ id: 'droite', label: 'Droite' }, { id: 'parabole', label: 'Parabole' }, { id: 'cercle', label: 'Cercle' }],
        attendu: ['cercle', 'droite', 'parabole'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme-trajectoire', contexte: 'appareils' } },
      diagnostics: [{ si: { element: 0, categorie: 'parabole' }, hypotheses: ['forme-trajectoire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Spectrographe (B) : cercle. Proton parallèle à E : droite. Plaques de déviation (E perpendiculaire) : parabole.',
    },
    {
      id: 'v-energie',
      accompagnement: { nouveauxCas: ['v-rayon-effet', 'v-rayon'] },
      enonce: 'Un proton (q = 1,6 × 10⁻¹⁹ C) est accéléré depuis le repos sous U = 2000 V. ΔEc = ? × 10⁻¹⁶ J. Donne le nombre.',
      format: { kind: 'nombre', attendu: '3.2' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-acceleration', contexte: 'proton-2000V' } },
      retourJuste: 'Oui : 1,6 × 2 = 3,2 et 10⁻¹⁹ × 10³ = 10⁻¹⁶.',
      retourFaux: 'ΔEc = 1,6 × 10⁻¹⁹ × 2 × 10³ = 3,2 × 10⁻¹⁶ J.',
    },
    {
      id: 'v-rayon-effet',
      accompagnement: { nouveauxCas: ['v-rayon', 'v-trajectoires'] },
      enonce: 'Même champ B, mais la particule va deux fois plus vite. Que devient le rayon de son cercle ?',
      format: { kind: 'choix', choix: ['Il est multiplié par 2', 'Il est divisé par 2', 'Il ne change pas', 'Il est multiplié par 4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-sur-rayon', contexte: 'v-double' } },
      retourJuste: 'Oui : v est au numérateur.',
      retourFaux: 'R = m v / (|q| B) : v en haut, donc v × 2 donne R × 2.',
    },
    {
      id: 'v-rayon',
      accompagnement: { nouveauxCas: ['v-trajectoires', 't-rayon'] },
      enonce: 'Une particule (m = 3,2 × 10⁻²⁷ kg, |q| = 1,6 × 10⁻¹⁹ C) entre à v = 10⁶ m/s perpendiculairement à B = 0,2 T. Rayon, en m ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-rayon', contexte: 'particule-lourde' } },
      retourJuste: 'Oui : 3,2 × 10⁻²¹ / 3,2 × 10⁻²⁰ = 0,1 m.',
      retourFaux: 'm v = 3,2 × 10⁻²¹ ; |q| B = 3,2 × 10⁻²⁰. R = 0,1 m.',
    },

    // ─── Transferts ───
    {
      id: 't-trajectoire',
      enonce: 'Dans un cyclotron, des protons tournent entre deux « D » dans un champ magnétique uniforme. Quelle est la forme de leur trajectoire dans un « D » ?',
      format: { kind: 'choix', choix: ['Un demi-cercle', 'Une parabole', 'Une droite', 'Une spirale qui accélère'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme-trajectoire', contexte: 'cyclotron' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['forme-trajectoire'] }],
      retourJuste: 'Oui : dans B uniforme, un arc de cercle.',
      retourFaux: 'Champ magnétique uniforme : la trajectoire est un arc de cercle (un demi-cercle par « D »).',
    },
    {
      id: 't-rayon',
      enonce: 'Dans un spectrographe, on triple le champ B. Par combien est divisé le rayon de la trajectoire d’un ion donné ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-sur-rayon', contexte: 'spectrographe' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['rayon-b'] }],
      retourJuste: 'Oui : B × 3, R ÷ 3.',
      retourFaux: 'R = m v / (|q| B) : R est divisé par 3.',
    },

    // ─── Sondes ───
    {
      id: 's-forme',
      enonce: 'Une particule entre perpendiculairement à un champ MAGNÉTIQUE uniforme. Sa trajectoire est :',
      format: { kind: 'choix', choix: ['un cercle', 'une parabole'], bonne: 0 },
      sonde: { hypothese: 'forme-trajectoire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Champ magnétique : cercle. La parabole, c’est pour le champ électrique.',
    },
    {
      id: 's-rayon',
      enonce: 'Dans R = m v / (|q| B), si B augmente, R :',
      format: { kind: 'choix', choix: ['diminue', 'augmente'], bonne: 0 },
      sonde: { hypothese: 'rayon-b', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : B est en bas.',
      retourFaux: 'B est au dénominateur : R diminue.',
    },

    // ─── Appui ───
    {
      id: 'r-rayon',
      appui: 'raisonnement',
      enonce: 'Quelle formule donne le rayon du cercle ?',
      format: { kind: 'choix', choix: ['R = m v / (|q| B)', 'R = |q| B / (m v)', 'R = m v |q| B', 'R = m / (v |q| B)'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['rayon-b'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est l’inverse : une particule plus rapide fait un plus GRAND cercle, donc v est en haut.' },
        { si: { choix: 2 }, texte: 'Un champ plus fort courbe plus : B doit être en bas.' },
        { si: { choix: 3 }, texte: 'Une particule plus rapide fait un plus grand cercle : v doit être en haut, avec m.' },
      ],
      retourJuste: 'Exact. Pourquoi : |q| v B = m v²/R, d’où R = m v / (|q| B).',
      retourFaux: 'R = m v / (|q| B) : vient de |q| v B = m v²/R.',
    },
    {
      id: 'g-mv',
      appui: 'guidage',
      enonce: 'm v = 1,6 × 10⁻²⁷ × 10⁶ = 1,6 × 10^? Donne l’exposant.',
      format: { kind: 'nombre', attendu: '-21' },
      pourquoiFaux: [{ si: { valeur: '-162' }, texte: 'On additionne les exposants : −27 + 6.' }],
      retourJuste: 'Exact : m v = 1,6 × 10⁻²¹.',
      retourFaux: '10⁻²⁷ × 10⁶ = 10⁻²⁷⁺⁶ = 10⁻²¹. Donc m v = 1,6 × 10⁻²¹.',
    },
    {
      id: 'g-qb',
      appui: 'guidage',
      enonce: '|q| B = 1,6 × 10⁻¹⁹ × 0,1 = 1,6 × 10^? Donne l’exposant.',
      format: { kind: 'nombre', attendu: '-20' },
      pourquoiFaux: [{ si: { valeur: '-18' }, texte: '0,1 = 10⁻¹ : on ajoute −1 à l’exposant, −19 − 1 = −20.' }],
      retourJuste: 'Exact : 1,6 × 10⁻²⁰. Donc R = 1,6 × 10⁻²¹ / 1,6 × 10⁻²⁰ = 10⁻¹ = 0,1 m.',
      retourFaux: '0,1 = 10⁻¹, donc |q| B = 1,6 × 10⁻²⁰. R = 10⁻²¹ / 10⁻²⁰ = 10⁻¹ = 0,1 m.',
    },
  ],
};

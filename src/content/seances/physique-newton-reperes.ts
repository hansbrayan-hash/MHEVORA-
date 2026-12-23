import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Cinématique et lois de Newton, sous-chapitre « repères (cartésien, Frenet) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le repère (O, i, j) et la dérivée (mathématiques). Transition : la vitesse est une dérivée.
 */

export const SEANCE_PHYSIQUE_NEWTON_REPERES: Seance = {
  id: 'seance-physique-newton-reperes',
  titre: 'Repère cartésien et repère de Frenet',
  subjectId: 'physique',
  objectif: 'Obtenir la vitesse et l’accélération en dérivant la position dans un repère cartésien, puis utiliser le repère de Frenet pour un mouvement courbe.',
  objectifs: [
    'Repérer un point par ses coordonnées x(t), y(t).',
    'Obtenir la vitesse en dérivant la position, et l’accélération en dérivant la vitesse.',
    'Connaître le repère de Frenet (tangente T, normale N).',
    'Savoir que dans un mouvement circulaire uniforme, l’accélération vaut v²/R et pointe vers le centre.',
  ],
  chapterId: 'newton',
  notions: ['referentiels'],
  competencyId: 'physique.newton.pfd',
  sousChapitre: 'physique/newton/reperes-cartesien-frenet',
  review: 'pending',
  variantes: {
    'q-vitesse': ['v-vitesse'],
    'q-acceleration': ['v-acceleration'],
    'q-centre': ['v-centre'],
    'q-normale': ['v-normale'],
  },
  limite: 'Les coordonnées sont des polynômes simples ; les dérivées plus longues se font sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-cartesien' },
    { kind: 'question', id: 'q-vitesse' },
    { kind: 'question', id: 'q-acceleration' },
    { kind: 'explication', id: 'e-frenet' },
    { kind: 'question', id: 'q-centre' },
    { kind: 'question', id: 'q-normale' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-cartesien',
      titre: 'La vitesse est une dérivée',
      approches: [
        {
          titre: 'Du repère des maths à la vitesse',
          texte: 'Tu connais le repère (O, i, j) des mathématiques. En physique, un point mobile M y a des coordonnées qui changent avec le temps : x(t) et y(t).\n\nTu sais aussi qu’une vitesse mesure « combien la position change, par seconde ». C’est exactement une dérivée :\nvx = dx/dt   (la dérivée de x par rapport au temps)\n\nEt l’accélération mesure combien la vitesse change : ax = dvx/dt.\n\nDonc : position → (on dérive) → vitesse → (on dérive) → accélération.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Exemple : x(t) = 3t² + 2.\nOn dérive : vx(t) = 6t (la constante 2 disparaît).\nOn dérive encore : ax = 6.\n\nÀ t = 2 s : vx = 6 × 2 = 12 m/s.',
        },
      ],
      exemple: { enonce: 'x(t) = 5t + 1 (en m). Vitesse et accélération ?', etapes: ['On dérive : vx = 5 m/s (constante).', 'On dérive encore : ax = 0.', 'Vitesse constante, pas d’accélération : mouvement uniforme.'] },
    },
    {
      id: 'e-frenet',
      titre: 'Le repère de Frenet, pour les virages',
      approches: [
        {
          titre: 'Un repère qui suit le mobile',
          texte: 'Pour un mouvement courbe (un virage, un cercle), on utilise un repère attaché au point mobile : le repère de Frenet.\n• T : tangent à la trajectoire, dans le sens du mouvement ;\n• N : perpendiculaire, tourné vers l’intérieur du virage (vers le centre).\n\nL’accélération s’y écrit : a = (dv/dt) T + (v²/R) N.\n\nDans un mouvement circulaire UNIFORME (v constante), dv/dt = 0 : il reste a = v²/R, dirigée vers le centre.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Même à vitesse constante, tourner, c’est accélérer : la direction de la vitesse change.\n\nCette accélération pointe vers le centre du cercle et vaut v²/R.',
        },
      ],
      exemple: { enonce: 'Une voiture prend un virage de rayon R = 50 m à v = 10 m/s constante. Accélération ?', etapes: ['Uniforme : dv/dt = 0.', 'a = v²/R = 10² / 50 = 100 / 50 = 2 m/s².', 'Elle est dirigée vers le centre du virage.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les deux repères',
          texte: 'Cartésien : v = dérivée de la position ; a = dérivée de la vitesse.\n\nFrenet : a = (dv/dt) T + (v²/R) N.\n\nCirculaire uniforme : a = v²/R, vers le centre, jamais nulle.',
        },
        {
          titre: 'Se vérifier',
          texte: 'v²/R est en (m/s)² / m = m/s² : c’est bien une accélération.',
        },
      ],
      exemple: { enonce: 'x(t) = 2t³.', etapes: ['vx = 6t².', 'ax = 12t.'] },
    },
    {
      id: 'x-derivee',
      titre: 'La vitesse n’est pas la position',
      approches: [
        {
          titre: 'Dériver avant de remplacer',
          texte: 'Pour la vitesse à t = 2 s, on DÉRIVE d’abord x(t), puis on remplace t par 2.\n\nAvec x(t) = 3t² + 2 : x(2) = 14 m est une position ; v(2) = 6 × 2 = 12 m/s est la vitesse.',
        },
        {
          titre: 'Repère des unités',
          texte: 'Une position est en m ; une vitesse en m/s. Si tu as remplacé t dans x(t), tu as une position.',
        },
      ],
      exemple: { enonce: 'x(t) = t² + 4 ; vitesse à t = 3 s ?', etapes: ['v(t) = 2t.', 'v(3) = 6 m/s.'] },
    },
    {
      id: 'x-uniforme',
      titre: 'Tourner à vitesse constante, c’est accélérer',
      approches: [
        {
          titre: 'La direction change',
          texte: 'L’accélération mesure le changement du VECTEUR vitesse : sa valeur ou sa direction. Dans un virage à vitesse constante, la direction change sans arrêt : l’accélération n’est pas nulle. Elle vaut v²/R et pointe vers le centre.',
        },
        {
          titre: 'Ressenti',
          texte: 'Dans un bus qui tourne, tu es poussé vers l’extérieur : c’est le signe que le bus, lui, accélère vers l’intérieur.',
        },
      ],
      exemple: { enonce: 'v = 20 m/s, R = 100 m.', etapes: ['a = 400 / 100 = 4 m/s², vers le centre.'] },
    },
  ],

  hypotheses: [
    { id: 'position-vitesse', erreurId: 'physique.newton.vitesse-sans-deriver', libelle: 'tu as peut-être calculé la position x(t) au lieu de dériver pour avoir la vitesse', sondes: ['s-derivee'], explication: 'x-derivee', transferts: ['t-vitesse'] },
    { id: 'uniforme-nulle', erreurId: 'physique.newton.circulaire-uniforme-sans-acceleration', libelle: 'tu penses peut-être qu’à vitesse constante l’accélération est nulle, même dans un virage', sondes: ['s-uniforme'], explication: 'x-uniforme', transferts: ['t-centre'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-vitesse',
      accompagnement: { nouveauxCas: ['v-acceleration', 'v-vitesse'] },
      enonce: 'Un point se déplace sur un axe avec x(t) = 3t² + 2 (x en m, t en s). Quelle est sa vitesse à t = 2 s, en m/s ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-position', contexte: '3t2+2' } },
      indice: 'v(t) est la dérivée de x(t). La dérivée de 3t² est 6t ; celle de 2 est 0.',
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['position-vitesse'] }],
      pourquoiFaux: [{ si: { valeur: '14' }, texte: '14 m est la POSITION à t = 2 s (x(2)). La vitesse s’obtient en dérivant x(t) d’abord.' }],
      retourJuste: 'Oui : v(t) = 6t, donc v(2) = 12 m/s.',
      retourFaux: 'v(t) = dx/dt = 6t, donc v(2) = 6 × 2 = 12 m/s.',
    },
    {
      id: 'q-acceleration',
      accompagnement: { nouveauxCas: ['v-centre', 'v-acceleration'] },
      enonce: 'Toujours x(t) = 3t² + 2. Quelle est l’accélération, en m/s² ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-vitesse', contexte: '3t2+2' } },
      indice: 'On dérive la vitesse v(t) = 6t.',
      pourquoiFaux: [{ si: { valeur: '12' }, texte: '12 m/s est la vitesse à t = 2 s. L’accélération est la dérivée de v(t) = 6t.' }],
      retourJuste: 'Oui : a = dv/dt = 6 m/s², constante.',
      retourFaux: 'v(t) = 6t, donc a = dv/dt = 6 m/s².',
    },
    {
      id: 'q-centre',
      accompagnement: { nouveauxCas: ['v-normale', 'v-centre'] },
      enonce: 'Un manège tourne à vitesse constante. Pour un enfant assis dessus, que peut-on dire de son accélération ?',
      format: { kind: 'choix', choix: ['Elle n’est pas nulle : elle est dirigée vers le centre du manège', 'Elle est nulle, car la vitesse est constante', 'Elle est dirigée vers l’extérieur', 'Elle est dans le sens du mouvement'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acceleration-normale', contexte: 'manege' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['uniforme-nulle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La VALEUR de la vitesse est constante, mais sa DIRECTION change sans arrêt : il y a une accélération.' },
        { si: { choix: 2 }, texte: 'L’impression d’être poussé vers l’extérieur vient de l’inertie ; l’accélération, elle, pointe vers le centre.' },
        { si: { choix: 3 }, texte: 'Une accélération dans le sens du mouvement ferait aller plus vite. Ici la vitesse est constante.' },
      ],
      retourJuste: 'Oui : a = v²/R, dirigée vers le centre.',
      retourFaux: 'À vitesse constante sur un cercle, l’accélération vaut v²/R et pointe vers le centre.',
    },
    {
      id: 'q-normale',
      accompagnement: { raisonnement: 'r-normale', guidage: ['g-carre'], nouveauxCas: ['v-vitesse', 'v-normale'] },
      enonce: 'Une voiture prend un virage de rayon R = 50 m à la vitesse constante v = 10 m/s. Calcule son accélération, en m/s².',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-acceleration-normale', contexte: 'virage' } },
      indice: 'Mouvement circulaire uniforme : a = v² / R.',
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['uniforme-nulle'] }],
      pourquoiFaux: [
        { si: { valeur: '0.2' }, texte: 'Tu as calculé v / R. La formule met la vitesse au carré : v² / R.' },
        { si: { valeur: '0' }, texte: 'La vitesse est constante, mais la voiture tourne : l’accélération vaut v²/R, pas 0.' },
      ],
      retourJuste: 'Oui : a = 10² / 50 = 100 / 50 = 2 m/s².',
      retourFaux: 'a = v² / R = 100 / 50 = 2 m/s², vers le centre du virage.',
    },

    // ─── Variantes ───
    {
      id: 'v-vitesse',
      accompagnement: { nouveauxCas: ['v-acceleration', 't-vitesse'] },
      enonce: 'x(t) = 2t² + 5t (x en m, t en s). Quelle est la vitesse à t = 1 s, en m/s ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-position', contexte: '2t2+5t' } },
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['position-vitesse'] }],
      retourJuste: 'Oui : v(t) = 4t + 5, v(1) = 9 m/s.',
      retourFaux: 'v(t) = 4t + 5, donc v(1) = 9 m/s.',
    },
    {
      id: 'v-acceleration',
      accompagnement: { nouveauxCas: ['v-centre', 'v-vitesse'] },
      enonce: 'La vitesse d’un mobile est v(t) = 4t + 5 (en m/s). Quelle est son accélération, en m/s² ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-vitesse', contexte: '4t+5' } },
      retourJuste: 'Oui : a = 4 m/s².',
      retourFaux: 'a = dv/dt = 4 m/s².',
    },
    {
      id: 'v-centre',
      accompagnement: { nouveauxCas: ['v-normale', 'v-vitesse'] },
      enonce: 'Dans le repère de Frenet, vers où pointe le vecteur N ?',
      format: { kind: 'choix', choix: ['Vers l’intérieur de la courbe (le centre)', 'Dans le sens du mouvement', 'Vers l’extérieur de la courbe', 'Vers le haut'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acceleration-normale', contexte: 'definition-n' } },
      retourJuste: 'Oui : N pointe vers le centre de courbure.',
      retourFaux: 'T est tangent (sens du mouvement) ; N est perpendiculaire, vers l’intérieur de la courbe.',
    },
    {
      id: 'v-normale',
      accompagnement: { nouveauxCas: ['v-vitesse', 't-centre'] },
      enonce: 'Un satellite tourne sur un cercle de rayon R = 8 × 10⁶ m à v = 8 × 10³ m/s constante. Calcule son accélération, en m/s².',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-acceleration-normale', contexte: 'satellite' } },
      indice: 'v² = 64 × 10⁶.',
      retourJuste: 'Oui : 64 × 10⁶ / (8 × 10⁶) = 8 m/s².',
      retourFaux: 'a = v² / R = 64 × 10⁶ / (8 × 10⁶) = 8 m/s².',
    },

    // ─── Transferts ───
    {
      id: 't-vitesse',
      enonce: 'Une balle a pour altitude z(t) = −5t² + 20t (en m). Quelle est sa vitesse verticale à t = 1 s, en m/s ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-position', contexte: 'balle' } },
      diagnostics: [{ si: { valeur: '15' }, hypotheses: ['position-vitesse'] }],
      retourJuste: 'Oui : v(t) = −10t + 20, v(1) = 10 m/s.',
      retourFaux: 'v(t) = dz/dt = −10t + 20, donc v(1) = 10 m/s.',
    },
    {
      id: 't-centre',
      enonce: 'Un cycliste roule sur une piste circulaire à 10 m/s constants, rayon 20 m. Son accélération vaut, en m/s² :',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-acceleration-normale', contexte: 'piste' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['uniforme-nulle'] }],
      retourJuste: 'Oui : 100 / 20 = 5 m/s².',
      retourFaux: 'a = v² / R = 100 / 20 = 5 m/s², vers le centre (pas 0 : il tourne).',
    },

    // ─── Sondes ───
    {
      id: 's-derivee',
      enonce: 'Pour obtenir la vitesse à partir de x(t), on :',
      format: { kind: 'choix', choix: ['dérive x(t), puis on remplace t', 'remplace t dans x(t)'], bonne: 0 },
      sonde: { hypothese: 'position-vitesse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : v = dx/dt.',
      retourFaux: 'v = dx/dt : on dérive d’abord.',
    },
    {
      id: 's-uniforme',
      enonce: 'Un objet tourne sur un cercle à vitesse constante. Son accélération est :',
      format: { kind: 'choix', choix: ['non nulle, vers le centre', 'nulle'], bonne: 0 },
      sonde: { hypothese: 'uniforme-nulle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : v²/R vers le centre.',
      retourFaux: 'La direction de la vitesse change : a = v²/R vers le centre.',
    },

    // ─── Appui ───
    {
      id: 'r-normale',
      appui: 'raisonnement',
      enonce: 'La voiture va à vitesse constante dans le virage. Dans a = (dv/dt) T + (v²/R) N, quel terme reste ?',
      format: { kind: 'choix', choix: ['(v²/R) N, car dv/dt = 0', '(dv/dt) T', 'Aucun : a = 0', 'Les deux, égaux'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['uniforme-nulle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'v constante veut dire dv/dt = 0 : c’est ce terme qui disparaît.' },
        { si: { choix: 2 }, texte: 'Seul le terme tangentiel s’annule. Le terme v²/R reste car la voiture tourne.' },
        { si: { choix: 3 }, texte: 'dv/dt = 0 et v²/R ≠ 0 : ils ne sont pas égaux.' },
      ],
      retourJuste: 'Exact. Pourquoi : la valeur de v ne change pas (dv/dt = 0), mais sa direction change : il reste a = v²/R.',
      retourFaux: 'v constante : dv/dt = 0. Il reste a = v²/R, dirigée vers le centre.',
    },
    {
      id: 'g-carre',
      appui: 'guidage',
      enonce: 'v = 10 m/s. Combien vaut v² ?',
      format: { kind: 'nombre', attendu: '100' },
      pourquoiFaux: [{ si: { valeur: '20' }, texte: 'v² = v × v = 10 × 10, pas 10 × 2.' }],
      retourJuste: 'Exact : 100. Donc a = 100 / 50 = 2 m/s².',
      retourFaux: 'v² = 10 × 10 = 100. Donc a = 100 / 50 = 2 m/s².',
    },
  ],
};

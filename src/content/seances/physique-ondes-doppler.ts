import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Ondes, sous-chapitre « effet Doppler, applications ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : λ = v / f et la propagation d'une onde (séance « ondes progressives »).
 */

export const SEANCE_PHYSIQUE_ONDES_DOPPLER: Seance = {
  id: 'seance-physique-ondes-doppler',
  titre: 'L’effet Doppler',
  subjectId: 'physique',
  objectif: 'Savoir que la fréquence perçue augmente quand la source s’approche et diminue quand elle s’éloigne, utiliser f′ = f v / (v ∓ vₛ) et connaître des applications.',
  objectifs: [
    'Décrire l’effet Doppler : son plus aigu à l’approche, plus grave à l’éloignement.',
    'Choisir le bon signe dans f′ = f v / (v − vₛ) ou f v / (v + vₛ).',
    'Calculer une fréquence perçue.',
    'Connaître des applications (radar, échographie, astronomie).',
  ],
  chapterId: 'ondes',
  notions: ['doppler'],
  competencyId: 'physique.ondes.interferences',
  sousChapitre: 'physique/ondes/effet-doppler-applications',
  review: 'pending',
  variantes: {
    'q-sens': ['v-sens'],
    'q-approche': ['v-approche'],
    'q-eloigne': ['v-eloigne'],
    'q-applications': ['v-applications'],
  },
  limite: 'Source en mouvement, récepteur immobile, vitesses colinéaires ; le cas du récepteur mobile se traite sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-doppler' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-formule' },
    { kind: 'question', id: 'q-approche' },
    { kind: 'question', id: 'q-eloigne' },
    { kind: 'question', id: 'q-applications' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-doppler',
      titre: 'La sirène qui change de note',
      approches: [
        {
          titre: 'Les crêtes se resserrent',
          texte: 'Tu connais λ = v / f. Quand une ambulance s’approche, chaque nouvelle crête est émise un peu plus près de toi : les crêtes se resserrent, λ perçue diminue, donc la fréquence perçue AUGMENTE (son plus aigu).\n\nQuand elle s’éloigne, les crêtes s’écartent : la fréquence perçue DIMINUE (son plus grave).\n\nC’est l’effet Doppler. La fréquence ÉMISE, elle, ne change pas : c’est la fréquence PERÇUE qui change.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Approche → plus aigu. Éloignement → plus grave.\n\nLe « iiiiooouuu » d’une voiture de course qui passe devant toi, c’est l’effet Doppler.',
        },
      ],
      exemple: { enonce: 'Un train siffle en s’éloignant de la gare.', etapes: ['Il s’éloigne : les crêtes s’écartent.', 'Le son perçu sur le quai est plus grave que le son émis.'] },
    },
    {
      id: 'e-formule',
      titre: 'Calculer la fréquence perçue',
      approches: [
        {
          titre: 'Le signe selon le sens',
          texte: 'Tu as vu que la fréquence perçue augmente à l’approche. Pour une source de vitesse vₛ et une onde de vitesse v (récepteur immobile) :\n• source qui s’APPROCHE : f′ = f × v / (v − vₛ)  (dénominateur plus petit → f′ > f) ;\n• source qui s’ÉLOIGNE : f′ = f × v / (v + vₛ)  (dénominateur plus grand → f′ < f).\n\nApplications : radar de vitesse, échographie Doppler (vitesse du sang), astronomie (une galaxie qui s’éloigne a une lumière décalée vers le rouge).',
        },
        {
          titre: 'Plus simplement',
          texte: 'f = 680 Hz, v = 340 m/s, vₛ = 20 m/s qui s’approche :\nf′ = 680 × 340 / 320 = 722,5 Hz.\nQui s’éloigne : f′ = 680 × 340 / 360 ≈ 642 Hz.',
        },
      ],
      exemple: { enonce: 'f = 900 Hz, v = 340 m/s, la source s’approche à 40 m/s.', etapes: ['f′ = 900 × 340 / (340 − 40).', 'f′ = 306 000 / 300 = 1020 Hz.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Approche : f′ > f (plus aigu), f′ = f v / (v − vₛ).\nÉloignement : f′ < f (plus grave), f′ = f v / (v + vₛ).\nLa fréquence émise ne change pas.\nApplications : radar, échographie, décalage vers le rouge.',
        },
        {
          titre: 'Se vérifier',
          texte: 'À l’approche, ton résultat doit être plus grand que f. Sinon, le signe est inversé.',
        },
      ],
      exemple: { enonce: 'Source à l’arrêt (vₛ = 0).', etapes: ['f′ = f : pas d’effet Doppler.'] },
    },
    {
      id: 'x-sens',
      titre: 'Approche = plus aigu',
      approches: [
        {
          titre: 'Les crêtes arrivent plus souvent',
          texte: 'Quand la source vient vers toi, elle « rattrape » ses propres ondes : les crêtes arrivent plus souvent à ton oreille. Plus de crêtes par seconde = fréquence plus grande = son plus AIGU. À l’éloignement, c’est l’inverse : plus grave.',
        },
        {
          titre: 'Repère',
          texte: 'Retiens la sirène : « iii » quand elle arrive, « ooo » quand elle repart.',
        },
      ],
      exemple: { enonce: 'Une moto arrive vers toi.', etapes: ['Son plus aigu que le son émis.'] },
    },
    {
      id: 'x-signe',
      titre: 'Le bon signe au dénominateur',
      approches: [
        {
          titre: 'Contrôler le résultat',
          texte: 'Source qui s’approche : on veut f′ > f, donc un dénominateur plus PETIT que v : v − vₛ. Source qui s’éloigne : on veut f′ < f, donc v + vₛ. Si ton résultat va dans le mauvais sens, tu as inversé le signe.',
        },
        {
          titre: 'Méthode',
          texte: 'D’abord prévoir (plus aigu ou plus grave), ensuite choisir le signe.',
        },
      ],
      exemple: { enonce: 'f = 680 Hz, approche à 20 m/s.', etapes: ['On attend f′ > 680.', 'f′ = 680 × 340 / 320 = 722,5 Hz : cohérent.'] },
    },
  ],

  hypotheses: [
    { id: 'sens-inverse', erreurId: 'physique.ondes.doppler-sens-inverse', libelle: 'tu penses peut-être que le son devient plus grave quand la source s’approche', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
    { id: 'signe-formule', erreurId: 'physique.ondes.doppler-signe-formule', libelle: 'tu as peut-être utilisé v + vₛ pour une source qui s’approche, ou v − vₛ pour une source qui s’éloigne', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-approche'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-approche', 'v-sens'] },
      enonce: 'Range chaque situation selon le son perçu par un piéton immobile.',
      format: {
        kind: 'classement',
        elements: ['Une ambulance s’approche', 'Une ambulance s’éloigne', 'Une moto arrive vers le piéton'],
        categories: [{ id: 'aigu', label: 'Plus aigu que le son émis' }, { id: 'grave', label: 'Plus grave que le son émis' }],
        attendu: ['aigu', 'grave', 'aigu'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-doppler', contexte: 'vehicules' } },
      diagnostics: [{ si: { element: 0, categorie: 'grave' }, hypotheses: ['sens-inverse'] }, { si: { element: 1, categorie: 'aigu' }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'grave' }, texte: 'À l’approche, les crêtes se resserrent : la fréquence perçue augmente, le son est plus aigu.' },
        { si: { element: 1, categorie: 'aigu' }, texte: 'À l’éloignement, les crêtes s’écartent : fréquence plus faible, son plus grave.' },
        { si: { element: 2, categorie: 'grave' }, texte: 'Elle arrive vers lui : c’est une approche, donc plus aigu.' },
      ],
      retourJuste: 'Oui : approche → aigu ; éloignement → grave.',
      retourFaux: 'Approche : crêtes resserrées, plus aigu. Éloignement : crêtes écartées, plus grave.',
    },
    {
      id: 'q-approche',
      accompagnement: { raisonnement: 'r-approche', guidage: ['g-denominateur'], nouveauxCas: ['v-eloigne', 'v-approche'] },
      enonce: 'Une sirène émet à 900 Hz et s’approche à 40 m/s d’un piéton immobile (son : 340 m/s). Quelle fréquence perçoit-il, en Hz ?',
      format: { kind: 'nombre', attendu: '1020' },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-approche', contexte: '900Hz-40' } },
      indice: 'Approche : f′ = f × v / (v − vₛ).',
      diagnostics: [{ si: { valeur: '805' }, hypotheses: ['signe-formule'] }],
      pourquoiFaux: [
        { si: { valeur: '805' }, texte: 'Tu as utilisé v + vₛ : le résultat est plus petit que 900 Hz, alors que la source s’approche (son plus aigu attendu).' },
        { si: { valeur: '900' }, texte: 'C’est la fréquence émise ; la fréquence perçue change car la source bouge.' },
      ],
      retourJuste: 'Oui : 900 × 340 / 300 = 1020 Hz.',
      retourFaux: 'f′ = 900 × 340 / (340 − 40) = 306 000 / 300 = 1020 Hz.',
    },
    {
      id: 'q-eloigne',
      accompagnement: { nouveauxCas: ['v-applications', 'v-eloigne'] },
      enonce: 'La même sirène (900 Hz) s’éloigne maintenant à 40 m/s (son : 340 m/s). Fréquence perçue, en Hz, à 1 près ?',
      format: { kind: 'nombre', attendu: '805', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-eloignement', contexte: '900Hz-40' } },
      indice: 'Éloignement : f′ = f × v / (v + vₛ).',
      diagnostics: [{ si: { valeur: '1020' }, hypotheses: ['signe-formule'] }],
      pourquoiFaux: [{ si: { valeur: '1020' }, texte: 'C’est la valeur à l’approche. À l’éloignement, on divise par v + vₛ = 380.' }],
      retourJuste: 'Oui : 900 × 340 / 380 ≈ 805 Hz.',
      retourFaux: 'f′ = 900 × 340 / 380 ≈ 805 Hz, plus grave que 900 Hz.',
    },
    {
      id: 'q-applications',
      accompagnement: { nouveauxCas: ['v-sens', 'v-applications'] },
      enonce: 'Laquelle de ces techniques utilise l’effet Doppler ?',
      format: { kind: 'choix', choix: ['Le radar qui mesure la vitesse des voitures', 'La loupe', 'Le thermomètre', 'La balance'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'applications-doppler', contexte: 'radar' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La loupe utilise la réfraction de la lumière, pas un décalage de fréquence.' },
        { si: { choix: 2 }, texte: 'Le thermomètre mesure une température.' },
        { si: { choix: 3 }, texte: 'La balance mesure une masse.' },
      ],
      retourJuste: 'Oui : le décalage de fréquence de l’onde réfléchie donne la vitesse.',
      retourFaux: 'Le radar mesure le décalage Doppler de l’onde réfléchie par la voiture : il en déduit sa vitesse.',
    },

    // ─── Variantes ───
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-approche', 't-sens'] },
      enonce: 'Un train siffle en s’éloignant du quai. Sur le quai, le son perçu est :',
      format: { kind: 'choix', choix: ['plus grave que le son émis', 'plus aigu que le son émis', 'identique', 'inaudible'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-doppler', contexte: 'train' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Éloignement : fréquence perçue plus faible, son plus grave.',
    },
    {
      id: 'v-approche',
      accompagnement: { nouveauxCas: ['v-eloigne', 'v-applications'] },
      enonce: 'Une source émet à 680 Hz et s’approche à 20 m/s (son : 340 m/s). Fréquence perçue, en Hz ?',
      format: { kind: 'nombre', attendu: '722.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-approche', contexte: '680Hz-20' } },
      diagnostics: [{ si: { valeur: '642.2' }, hypotheses: ['signe-formule'] }],
      retourJuste: 'Oui : 680 × 340 / 320 = 722,5 Hz.',
      retourFaux: 'f′ = 680 × 340 / (340 − 20) = 722,5 Hz.',
    },
    {
      id: 'v-eloigne',
      accompagnement: { nouveauxCas: ['v-applications', 'v-sens'] },
      enonce: 'Une source de 720 Hz s’éloigne à 20 m/s (son : 340 m/s). Fréquence perçue, en Hz ?',
      format: { kind: 'nombre', attendu: '680' },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-eloignement', contexte: '720Hz-20' } },
      diagnostics: [{ si: { valeur: '765' }, hypotheses: ['signe-formule'] }],
      retourJuste: 'Oui : 720 × 340 / 360 = 680 Hz.',
      retourFaux: 'f′ = 720 × 340 / (340 + 20) = 680 Hz.',
    },
    {
      id: 'v-applications',
      accompagnement: { nouveauxCas: ['v-sens', 'v-approche'] },
      enonce: 'Les astronomes observent que la lumière des galaxies lointaines est décalée vers le rouge (fréquence plus faible). Ils en concluent que ces galaxies :',
      format: { kind: 'choix', choix: ['s’éloignent de nous', 's’approchent de nous', 'sont immobiles', 'sont plus chaudes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'applications-doppler', contexte: 'galaxies' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui : fréquence plus faible → éloignement.',
      retourFaux: 'Fréquence perçue plus faible (vers le rouge) : la source s’éloigne.',
    },

    // ─── Transferts ───
    {
      id: 't-sens',
      enonce: 'Une voiture de course passe à toute vitesse devant un spectateur. Le son du moteur, au moment où elle passe :',
      format: { kind: 'choix', choix: ['passe brusquement de l’aigu au grave', 'passe brusquement du grave à l’aigu', 'reste identique', 'devient silencieux'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-doppler', contexte: 'course' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui : aigu à l’approche, grave à l’éloignement.',
      retourFaux: 'Elle s’approche (aigu) puis s’éloigne (grave) : le son passe de l’aigu au grave.',
    },
    {
      id: 't-approche',
      enonce: 'Un drone émet un bip de 1000 Hz et fonce vers toi à 34 m/s (son : 340 m/s). Fréquence perçue, en Hz, à 1 près ?',
      format: { kind: 'nombre', attendu: '1111', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-approche', contexte: 'drone' } },
      diagnostics: [{ si: { valeur: '909' }, hypotheses: ['signe-formule'] }],
      retourJuste: 'Oui : 1000 × 340 / 306 ≈ 1111 Hz.',
      retourFaux: 'f′ = 1000 × 340 / (340 − 34) ≈ 1111 Hz.',
    },

    // ─── Sondes ───
    {
      id: 's-sens',
      enonce: 'Quand une source sonore s’approche, le son perçu est :',
      format: { kind: 'choix', choix: ['plus aigu', 'plus grave'], bonne: 0 },
      sonde: { hypothese: 'sens-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Plus aigu : les crêtes se resserrent.',
    },
    {
      id: 's-signe',
      enonce: 'Pour une source qui s’approche, le dénominateur de f′ = f v / (…) est :',
      format: { kind: 'choix', choix: ['v − vₛ', 'v + vₛ'], bonne: 0 },
      sonde: { hypothese: 'signe-formule', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : plus petit, donc f′ plus grand.',
      retourFaux: 'v − vₛ : dénominateur plus petit, f′ plus grand.',
    },

    // ─── Appui ───
    {
      id: 'r-approche',
      appui: 'raisonnement',
      enonce: 'La source s’approche. La fréquence perçue doit-elle être plus grande ou plus petite que 900 Hz ?',
      format: { kind: 'choix', choix: ['Plus grande : on divise par v − vₛ', 'Plus petite : on divise par v + vₛ', 'Égale : 900 Hz', 'Nulle'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Approche : les crêtes se resserrent, la fréquence perçue augmente.' },
        { si: { choix: 2 }, texte: 'La source bouge : la fréquence perçue change.' },
        { si: { choix: 3 }, texte: 'Le son est toujours entendu ; seule sa hauteur change.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est utile : prévoir le sens permet de choisir le bon signe.',
      retourFaux: 'Approche : f′ > f, donc on divise par le plus petit dénominateur, v − vₛ.',
    },
    {
      id: 'g-denominateur',
      appui: 'guidage',
      enonce: 'v = 340 m/s et vₛ = 40 m/s. Combien vaut v − vₛ, en m/s ?',
      format: { kind: 'nombre', attendu: '300' },
      pourquoiFaux: [{ si: { valeur: '380' }, texte: '380 = v + vₛ, pour une source qui s’éloigne. Ici, elle s’approche.' }],
      retourJuste: 'Exact : 300. Donc f′ = 900 × 340 / 300 = 1020 Hz.',
      retourFaux: '340 − 40 = 300. Donc f′ = 900 × 340 / 300 = 1020 Hz.',
    },
  ],
};

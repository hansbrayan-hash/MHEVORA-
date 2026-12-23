import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Cinématique et lois de Newton, sous-chapitre « trois lois de Newton ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les forces vues en seconde (poids, réaction, frottement) et la somme des forces.
 */

export const SEANCE_PHYSIQUE_NEWTON_TROIS_LOIS: Seance = {
  id: 'seance-physique-newton-trois-lois',
  titre: 'Les trois lois de Newton',
  subjectId: 'physique',
  objectif: 'Énoncer et utiliser le principe d’inertie, la relation ΣF = m a et le principe des actions réciproques.',
  objectifs: [
    'Énoncer le principe d’inertie (1re loi).',
    'Utiliser ΣF = m × a (2e loi).',
    'Énoncer le principe des actions réciproques (3e loi).',
    'Reconnaître quelle loi explique une situation.',
  ],
  chapterId: 'newton',
  notions: ['pfd'],
  competencyId: 'physique.newton.pfd',
  sousChapitre: 'physique/newton/trois-lois-newton',
  review: 'pending',
  variantes: {
    'q-inertie': ['v-inertie'],
    'q-pfd': ['v-pfd'],
    'q-reciproque': ['v-reciproque'],
    'q-quelle-loi': ['v-quelle-loi'],
  },
  limite: 'Les forces sont colinéaires dans cette séance ; les projections sur deux axes viennent avec le théorème du centre d’inertie.',

  deroule: [
    { kind: 'explication', id: 'e-lois' },
    { kind: 'question', id: 'q-inertie' },
    { kind: 'question', id: 'q-pfd' },
    { kind: 'explication', id: 'e-reciproque' },
    { kind: 'question', id: 'q-reciproque' },
    { kind: 'question', id: 'q-quelle-loi' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-lois',
      titre: 'Les deux premières lois',
      approches: [
        {
          titre: 'Forces et mouvement',
          texte: 'Tu connais les forces : le poids, la réaction d’un support, les frottements. Les lois de Newton disent ce que ces forces font au mouvement (dans un référentiel galiléen).\n\n1re loi (principe d’inertie) : si la somme des forces est nulle, l’objet reste immobile ou va tout droit à vitesse constante. Une force n’est PAS nécessaire pour continuer à avancer : elle sert à CHANGER le mouvement.\n\n2e loi : ΣF = m × a. Plus la force totale est grande, plus l’accélération est grande ; plus la masse est grande, plus l’objet résiste.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Sans force : rien ne change.\nAvec une force : la vitesse change, et a = ΣF / m.\n\nExemple : 6 N sur 2 kg donnent a = 6 / 2 = 3 m/s².',
        },
      ],
      exemple: { enonce: 'Un chariot de 4 kg est poussé par une force totale de 10 N. Son accélération ?', etapes: ['ΣF = m × a, donc a = ΣF / m.', 'a = 10 / 4 = 2,5 m/s².'] },
    },
    {
      id: 'e-reciproque',
      titre: 'La 3e loi : actions réciproques',
      approches: [
        {
          titre: 'Toujours par paires',
          texte: 'Tu as vu ce qu’une force fait à UN objet. La 3e loi parle de DEUX objets.\n\nSi A exerce une force sur B, alors B exerce sur A une force de même intensité, de même direction, de sens opposé.\n\nCes deux forces s’appliquent à deux objets DIFFÉRENTS : elles ne s’annulent donc pas entre elles.\n\nExemple : un camion et une voiture se heurtent. La force du camion sur la voiture a EXACTEMENT la même intensité que celle de la voiture sur le camion. La voiture est plus abîmée parce qu’elle est plus légère (2e loi), pas parce qu’elle reçoit plus de force.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Quand tu pousses un mur, le mur te pousse autant. Quand une fusée pousse ses gaz vers le bas, les gaz poussent la fusée vers le haut.',
        },
      ],
      exemple: { enonce: 'La Terre attire une pomme avec 2 N. Avec quelle force la pomme attire-t-elle la Terre ?', etapes: ['3e loi : même intensité, sens opposé.', 'La pomme attire la Terre avec 2 N.', 'La Terre bouge à peine, car sa masse est énorme (a = F / m).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trois lois',
          texte: '1re : ΣF = 0 ⇔ repos ou mouvement rectiligne uniforme.\n2e : ΣF = m a.\n3e : A sur B et B sur A : même intensité, sens opposés, sur deux objets différents.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Pour avancer à vitesse constante, il faut seulement que les forces se compensent (moteur = frottements), pas une force en plus.',
        },
      ],
      exemple: { enonce: 'Une voiture roule à 90 km/h constants sur une route droite.', etapes: ['Vitesse constante, ligne droite : 1re loi.', 'La force du moteur compense exactement les frottements : ΣF = 0.'] },
    },
    {
      id: 'x-inertie',
      titre: 'Pas besoin de force pour continuer',
      approches: [
        {
          titre: 'Ce qui arrête les objets',
          texte: 'Dans la vie courante, un objet lancé finit par s’arrêter : ce sont les FROTTEMENTS, une force, qui le freinent. Sans aucun frottement, il continuerait tout droit à la même vitesse. Une force change le mouvement ; elle n’est pas nécessaire pour le maintenir.',
        },
        {
          titre: 'Exemple',
          texte: 'Un palet sur une glace très lisse glisse longtemps ; une sonde spatiale loin de tout continue sans moteur pendant des années.',
        },
      ],
      exemple: { enonce: 'Palet lancé à 3 m/s sur une glace sans frottement.', etapes: ['ΣF = 0 (poids et réaction se compensent).', 'Il continue à 3 m/s, tout droit.'] },
    },
    {
      id: 'x-reciproque',
      titre: 'Les deux forces sont égales',
      approches: [
        {
          titre: 'Même intensité, effets différents',
          texte: 'Dans une collision camion-voiture, chacun pousse l’autre avec la MÊME intensité (3e loi). Les effets diffèrent parce que les masses diffèrent : a = F / m est plus grande pour la voiture, plus légère.',
        },
        {
          titre: 'Repère',
          texte: 'Ne confonds pas force et effet : forces égales, accélérations différentes.',
        },
      ],
      exemple: { enonce: 'Un adulte (80 kg) et un enfant (20 kg) se poussent sur des patins.', etapes: ['Forces de même intensité.', 'L’enfant, 4 fois plus léger, a une accélération 4 fois plus grande.'] },
    },
  ],

  hypotheses: [
    { id: 'force-pour-avancer', erreurId: 'physique.newton.force-necessaire-mouvement', libelle: 'tu penses peut-être qu’une force est nécessaire pour qu’un objet continue d’avancer', sondes: ['s-inertie'], explication: 'x-inertie', transferts: ['t-inertie'] },
    { id: 'reciproque-inegale', erreurId: 'physique.newton.actions-reciproques-inegales', libelle: 'tu penses peut-être que l’objet le plus gros exerce une force plus grande sur l’autre', sondes: ['s-reciproque'], explication: 'x-reciproque', transferts: ['t-reciproque'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-inertie',
      accompagnement: { nouveauxCas: ['v-pfd', 'v-inertie'] },
      enonce: 'Un palet glisse sur une glace parfaitement lisse (aucun frottement), après avoir été lancé. Que fait-il ?',
      format: { kind: 'choix', choix: ['Il continue tout droit à vitesse constante', 'Il ralentit puis s’arrête', 'Il accélère', 'Il s’arrête dès qu’on ne le pousse plus'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'principe-inertie', contexte: 'palet' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['force-pour-avancer'] }, { si: { choix: 3 }, hypotheses: ['force-pour-avancer'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce qui ralentit un objet, ce sont les frottements. Ici il n’y en a pas : rien ne le freine.' },
        { si: { choix: 2 }, texte: 'Pour accélérer, il faudrait une force qui le pousse. Après le lancer, plus rien ne le pousse.' },
        { si: { choix: 3 }, texte: 'Pas besoin de pousser pour continuer : une force change le mouvement, elle n’est pas nécessaire pour le garder.' },
      ],
      retourJuste: 'Oui : forces compensées, mouvement rectiligne uniforme (1re loi).',
      retourFaux: 'Poids et réaction se compensent, pas de frottement : ΣF = 0, donc mouvement rectiligne uniforme.',
    },
    {
      id: 'q-pfd',
      accompagnement: { raisonnement: 'r-pfd', guidage: ['g-somme'], nouveauxCas: ['v-reciproque', 'v-pfd'] },
      enonce: 'Une caisse de 5 kg est tirée par une force de 30 N vers la droite ; les frottements valent 10 N vers la gauche. Quelle est son accélération, en m/s² ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'appliquer-pfd', contexte: 'caisse' } },
      indice: 'Calcule d’abord la somme des forces (attention au sens), puis a = ΣF / m.',
      pourquoiFaux: [
        { si: { valeur: '6' }, texte: 'Tu as oublié les frottements : la somme des forces vaut 30 − 10 = 20 N, pas 30 N.' },
        { si: { valeur: '8' }, texte: 'Tu as ajouté les frottements. Ils sont de sens opposé : on les retire.' },
      ],
      retourJuste: 'Oui : ΣF = 30 − 10 = 20 N, a = 20 / 5 = 4 m/s².',
      retourFaux: 'ΣF = 30 − 10 = 20 N (sens opposés). a = ΣF / m = 20 / 5 = 4 m/s².',
    },
    {
      id: 'q-reciproque',
      accompagnement: { nouveauxCas: ['v-quelle-loi', 'v-reciproque'] },
      enonce: 'Un camion de 10 tonnes heurte une voiture de 1 tonne. Comparer la force du camion sur la voiture et celle de la voiture sur le camion.',
      format: { kind: 'choix', choix: ['Elles ont la même intensité', 'Celle du camion est 10 fois plus grande', 'Celle de la voiture est plus grande', 'La voiture n’exerce aucune force'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'actions-reciproques', contexte: 'collision' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reciproque-inegale'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La 3e loi dit : même intensité. Le camion abîme plus la voiture parce qu’elle est plus légère (a = F/m), pas parce qu’il pousse plus fort.' },
        { si: { choix: 2 }, texte: 'Les deux forces sont égales en intensité, quelle que soit la masse.' },
        { si: { choix: 3 }, texte: 'Si A agit sur B, B agit toujours sur A.' },
      ],
      retourJuste: 'Oui : même intensité, sens opposés (3e loi).',
      retourFaux: '3e loi : la force du camion sur la voiture et celle de la voiture sur le camion ont la même intensité.',
    },
    {
      id: 'q-quelle-loi',
      accompagnement: { nouveauxCas: ['v-inertie', 'v-quelle-loi'] },
      enonce: 'Range chaque situation selon la loi de Newton qui l’explique le mieux.',
      format: {
        kind: 'classement',
        elements: ['Au freinage brusque, le passager est projeté vers l’avant', 'Une fusée monte en éjectant des gaz vers le bas', 'Avec le même moteur, une voiture vide accélère plus qu’une voiture chargée'],
        categories: [{ id: 'l1', label: '1re loi (inertie)' }, { id: 'l2', label: '2e loi (ΣF = m a)' }, { id: 'l3', label: '3e loi (réciproques)' }],
        attendu: ['l1', 'l3', 'l2'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-loi', contexte: 'quotidien' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'l2' }, texte: 'Le passager continue sur sa lancée quand la voiture freine : c’est l’inertie (1re loi).' },
        { si: { element: 1, categorie: 'l1' }, texte: 'La fusée pousse les gaz, les gaz poussent la fusée : actions réciproques (3e loi).' },
        { si: { element: 2, categorie: 'l3' }, texte: 'Même force, masse différente, accélération différente : a = F / m (2e loi).' },
      ],
      retourJuste: 'Oui : inertie, actions réciproques, ΣF = m a.',
      retourFaux: 'Passager projeté : 1re loi. Fusée : 3e loi. Voiture chargée : 2e loi (a = F / m).',
    },

    // ─── Variantes ───
    {
      id: 'v-inertie',
      accompagnement: { nouveauxCas: ['v-pfd', 't-inertie'] },
      enonce: 'Une voiture roule à 90 km/h constants sur une route droite. Que vaut la somme des forces qui s’exercent sur elle ?',
      format: { kind: 'choix', choix: ['Zéro : les forces se compensent', 'Elle est dirigée vers l’avant', 'Elle est dirigée vers l’arrière', 'Elle est égale au poids'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'principe-inertie', contexte: 'voiture' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['force-pour-avancer'] }],
      retourJuste: 'Oui : vitesse constante en ligne droite → ΣF = 0.',
      retourFaux: 'Mouvement rectiligne uniforme : ΣF = 0. Le moteur compense juste les frottements.',
    },
    {
      id: 'v-pfd',
      accompagnement: { nouveauxCas: ['v-reciproque', 'v-quelle-loi'] },
      enonce: 'Un skieur de 60 kg subit une force totale de 120 N dans le sens de la pente. Quelle est son accélération, en m/s² ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'appliquer-pfd', contexte: 'skieur' } },
      retourJuste: 'Oui : 120 / 60 = 2 m/s².',
      retourFaux: 'a = ΣF / m = 120 / 60 = 2 m/s².',
    },
    {
      id: 'v-reciproque',
      accompagnement: { nouveauxCas: ['v-quelle-loi', 't-reciproque'] },
      enonce: 'La Terre attire une pomme avec une force de 2 N. Avec quelle force la pomme attire-t-elle la Terre, en N ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'actions-reciproques', contexte: 'pomme' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['reciproque-inegale'] }],
      retourJuste: 'Oui : 2 N, de sens opposé.',
      retourFaux: '3e loi : la pomme attire la Terre avec la même intensité, 2 N.',
    },
    {
      id: 'v-quelle-loi',
      accompagnement: { nouveauxCas: ['v-inertie', 'v-pfd'] },
      enonce: 'Range chaque situation selon la loi de Newton qui l’explique le mieux.',
      format: {
        kind: 'classement',
        elements: ['Un nageur pousse le mur et part dans l’autre sens', 'Une nappe tirée d’un coup sec laisse la vaisselle en place', 'Plus on pousse fort un chariot, plus il accélère'],
        categories: [{ id: 'l1', label: '1re loi (inertie)' }, { id: 'l2', label: '2e loi (ΣF = m a)' }, { id: 'l3', label: '3e loi (réciproques)' }],
        attendu: ['l3', 'l1', 'l2'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-loi', contexte: 'experiences' } },
      retourJuste: 'Oui.',
      retourFaux: 'Nageur : 3e loi. Nappe : 1re loi (la vaisselle garde son état). Chariot : 2e loi.',
    },

    // ─── Transferts ───
    {
      id: 't-inertie',
      enonce: 'Une sonde spatiale, très loin de tout astre, coupe ses moteurs. Que devient son mouvement ?',
      format: { kind: 'choix', choix: ['Elle continue tout droit à la même vitesse', 'Elle ralentit et s’arrête', 'Elle tombe', 'Elle fait demi-tour'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'principe-inertie', contexte: 'sonde' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['force-pour-avancer'] }],
      retourJuste: 'Oui : aucune force, mouvement rectiligne uniforme.',
      retourFaux: 'Sans force, la sonde garde sa vitesse : elle continue tout droit.',
    },
    {
      id: 't-reciproque',
      enonce: 'Un adulte de 80 kg et un enfant de 20 kg, sur des patins, se poussent. L’adulte pousse l’enfant avec 40 N. Avec quelle force l’enfant pousse-t-il l’adulte, en N ?',
      format: { kind: 'nombre', attendu: '40' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'actions-reciproques', contexte: 'patins' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['reciproque-inegale'] }],
      retourJuste: 'Oui : 40 N. L’enfant recule plus vite parce qu’il est plus léger.',
      retourFaux: '3e loi : 40 N aussi. Les effets diffèrent à cause des masses, pas des forces.',
    },

    // ─── Sondes ───
    {
      id: 's-inertie',
      enonce: 'Faut-il une force pour qu’un objet continue d’avancer à vitesse constante, sans frottement ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'force-pour-avancer', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : sans frottement, il continue seul.',
      retourFaux: 'Non : une force sert à changer le mouvement, pas à le maintenir.',
    },
    {
      id: 's-reciproque',
      enonce: 'Si A exerce une force de 50 N sur B, B exerce sur A une force de :',
      format: { kind: 'choix', choix: ['50 N, sens opposé', 'moins de 50 N si B est plus léger'], bonne: 0 },
      sonde: { hypothese: 'reciproque-inegale', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : même intensité.',
      retourFaux: 'Toujours 50 N, en sens opposé, quelles que soient les masses.',
    },

    // ─── Appui ───
    {
      id: 'r-pfd',
      appui: 'raisonnement',
      enonce: 'Pour appliquer ΣF = m a à la caisse, que faut-il calculer en premier ?',
      format: { kind: 'choix', choix: ['La somme des forces, en tenant compte de leur sens', 'Seulement la force de traction', 'La somme 30 + 10', 'Le poids de la caisse'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La loi parle de la SOMME de toutes les forces : les frottements comptent aussi.' },
        { si: { choix: 2 }, texte: 'Les frottements sont dans l’autre sens : on les retire au lieu de les ajouter.' },
        { si: { choix: 3 }, texte: 'Le poids est vertical, compensé par la réaction ; ici le mouvement est horizontal.' },
      ],
      retourJuste: 'Exact. Pourquoi : c’est la force TOTALE qui donne l’accélération.',
      retourFaux: 'On commence par ΣF, la somme de toutes les forces, avec leur sens.',
    },
    {
      id: 'g-somme',
      appui: 'guidage',
      enonce: '30 N vers la droite et 10 N vers la gauche. Quelle est la somme des forces, en N, vers la droite ?',
      format: { kind: 'nombre', attendu: '20' },
      pourquoiFaux: [{ si: { valeur: '40' }, texte: 'Les deux forces sont de sens opposés : l’une retient, l’autre tire. On soustrait.' }],
      retourJuste: 'Exact : 20 N. Puis a = 20 / 5 = 4 m/s².',
      retourFaux: '30 − 10 = 20 N vers la droite. Puis a = 20 / 5 = 4 m/s².',
    },
  ],
};

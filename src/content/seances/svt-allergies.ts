import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Immunologie, sous-chapitre « allergies ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : anticorps, cellules mémoire et réponse secondaire (séance précédente).
 * Le cours ne détaille que la définition ; le mécanisme en deux temps (sensibilisation, réaction) suit le schéma
 * général de la mémoire immunitaire, sans nommer de molécules hors programme.
 */

export const SEANCE_SVT_ALLERGIES: Seance = {
  id: 'seance-svt-allergies',
  titre: 'Les allergies',
  subjectId: 'svt',
  objectif: 'Définir une allergie (réaction excessive contre un allergène habituellement inoffensif), expliquer pourquoi elle n’apparaît qu’à partir d’un deuxième contact (sensibilisation puis réaction) et citer des moyens de prévention.',
  objectifs: [
    'Définir allergie et allergène.',
    'Expliquer le rôle du premier contact.',
    'Reconnaître des symptômes allergiques.',
    'Proposer une prévention simple.',
  ],
  chapterId: 'immunologie',
  notions: ['dysfonctionnements'],
  competencyId: 'svt.immunite.reponse',
  sousChapitre: 'svt/immunologie/allergies',
  review: 'pending',
  variantes: {
    'q-definir': ['v-definir'],
    'q-premier': ['v-premier'],
    'q-symptomes': ['v-symptomes'],
    'q-prevenir': ['v-prevenir'],
  },
  limite: 'Description générale ; les molécules impliquées (IgE, histamine) ne sont pas détaillées.',

  deroule: [
    { kind: 'explication', id: 'e-allergie' },
    { kind: 'question', id: 'q-definir' },
    { kind: 'question', id: 'q-premier' },
    { kind: 'explication', id: 'e-vivre' },
    { kind: 'question', id: 'q-symptomes' },
    { kind: 'question', id: 'q-prevenir' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-allergie',
      titre: 'Une réponse trop forte contre un faux danger',
      approches: [
        {
          titre: 'Définition et deux temps',
          texte: 'Tu sais qu’après un premier contact il reste des cellules mémoire, qui réagissent plus fort au second. Une ALLERGIE est une réaction immunitaire EXCESSIVE contre une substance habituellement INOFFENSIVE, appelée ALLERGÈNE : pollen, acariens, poils d’animaux, certains aliments (arachide), piqûre d’insecte.\n\nAu PREMIER contact, il n’y a pas de symptôme : l’organisme se SENSIBILISE (il prépare une réponse spécifique). C’est lors des contacts SUIVANTS que la réaction allergique se déclenche, rapide et disproportionnée.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le système immunitaire prend le pollen pour un ennemi et sur-réagit à partir de la deuxième rencontre.',
        },
      ],
      exemple: { enonce: 'Un enfant mange de l’arachide pour la première fois sans problème, puis fait une réaction la fois suivante.', etapes: ['Premier contact : sensibilisation.', 'Deuxième : réaction allergique.'] },
    },
    {
      id: 'e-vivre',
      titre: 'Symptômes et prévention',
      approches: [
        {
          titre: 'Reconnaître et éviter',
          texte: 'Tu sais que la réaction survient après sensibilisation. Les symptômes sont ceux d’une inflammation exagérée : éternuements et nez qui coule (rhume des foins), yeux qui piquent, plaques rouges qui grattent, gêne respiratoire (asthme). Rarement, une réaction généralisée grave (choc) exige une prise en charge d’urgence.\n\nPrévenir, c’est d’abord ÉVITER l’allergène identifié (aérer, laver la literie contre les acariens, lire les étiquettes). Un médecin peut prescrire des médicaments qui calment la réaction.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On ne « guérit » pas l’allergène : on l’évite et on calme la réaction.',
        },
      ],
      exemple: { enonce: 'Allergie aux acariens.', etapes: ['Laver la literie à chaud, aérer la chambre.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Allergie : réaction immunitaire excessive contre un allergène habituellement inoffensif.\nPremier contact : sensibilisation, sans symptôme ; contacts suivants : réaction.\nSymptômes : éternuements, rougeurs, démangeaisons, asthme ; rarement choc grave.\nPrévention : éviter l’allergène ; traitement médical prescrit.',
        },
        {
          titre: 'Se vérifier',
          texte: 'La substance est-elle dangereuse en elle-même ? Non : c’est la réaction qui pose problème.',
        },
      ],
      exemple: { enonce: 'Pollen.', etapes: ['Inoffensif pour la plupart des gens ; allergène pour certains.'] },
    },
    {
      id: 'x-premier',
      titre: 'Pourquoi pas dès la première fois',
      approches: [
        {
          titre: 'La sensibilisation',
          texte: 'Comme pour toute réponse adaptative, le premier contact sert à préparer une réponse spécifique et à former une mémoire. Chez la personne allergique, cette mémoire déclenche ensuite une réaction exagérée. C’est pourquoi le premier contact passe souvent inaperçu, et les suivants provoquent les symptômes.',
        },
        {
          titre: 'Repère',
          texte: 'Premier contact : silence. Suivants : réaction.',
        },
      ],
      exemple: { enonce: 'Première piqûre de guêpe sans réaction.', etapes: ['La seconde peut déclencher une allergie.'] },
    },
    {
      id: 'x-allergene',
      titre: 'L’allergène n’est pas un microbe',
      approches: [
        {
          titre: 'Inoffensif en lui-même',
          texte: 'Un allergène (pollen, acarien, arachide) ne provoque pas d’infection et ne se multiplie pas dans le corps. Il est sans danger pour la plupart des gens. Le problème vient de la réaction excessive du système immunitaire de la personne allergique, pas d’une attaque de l’allergène.',
        },
        {
          titre: 'Repère',
          texte: 'Allergie : le système immunitaire exagère ; infection : un microbe attaque.',
        },
      ],
      exemple: { enonce: 'Poil de chat.', etapes: ['Inoffensif, sauf pour une personne allergique.'] },
    },
  ],

  hypotheses: [
    { id: 'premier-contact', erreurId: 'svt.immunite.sensibilisation', libelle: 'tu penses peut-être qu’une allergie se déclenche dès le premier contact avec l’allergène', sondes: ['s-premier'], explication: 'x-premier', transferts: ['t-premier'] },
    { id: 'allergene-danger', erreurId: 'svt.immunite.allergene', libelle: 'tu penses peut-être que l’allergène est une substance dangereuse ou un microbe', sondes: ['s-definir'], explication: 'x-allergene', transferts: ['t-definir'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definir',
      accompagnement: { nouveauxCas: ['v-premier', 'v-definir'] },
      enonce: 'Une allergie est :',
      format: { kind: 'choix', choix: ['une réaction immunitaire excessive contre une substance habituellement inoffensive', 'une infection par un microbe', 'une absence de système immunitaire', 'une attaque du soi'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir', contexte: 'allergie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['allergene-danger'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’allergène n’est pas un microbe.' },
        { si: { choix: 2 }, texte: 'Au contraire, le système immunitaire réagit trop.' },
        { si: { choix: 3 }, texte: 'Attaquer le soi : maladie auto-immune.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Réaction excessive contre un allergène inoffensif.',
    },
    {
      id: 'q-premier',
      accompagnement: { raisonnement: 'r-memoire', guidage: ['g-sensibilisation'], nouveauxCas: ['v-symptomes', 'v-premier'] },
      enonce: 'Une personne allergique au pollen n’avait eu aucun symptôme lors de sa toute première exposition. Pourquoi ?',
      format: { kind: 'choix', choix: ['Le premier contact sensibilise sans provoquer de symptôme', 'Le pollen n’était pas encore mûr', 'Elle n’était pas allergique ce jour-là par hasard', 'Le premier contact provoque toujours la réaction la plus forte'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sensibilisation', contexte: 'pollen' } },
      indice: 'Pense à la réponse primaire et à la réponse secondaire.',
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['premier-contact'] }, { si: { choix: 2 }, hypotheses: ['premier-contact'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le pollen n’est pas en cause : c’est la réponse qui se prépare.' },
        { si: { choix: 2 }, texte: 'Ce n’est pas le hasard : c’est la sensibilisation.' },
        { si: { choix: 3 }, texte: 'C’est l’inverse : la réaction vient aux contacts suivants.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Premier contact : sensibilisation.',
    },
    {
      id: 'q-symptomes',
      accompagnement: { nouveauxCas: ['v-prevenir', 'v-symptomes'] },
      enonce: 'Lequel de ces signes évoque un rhume des foins (allergie au pollen) ?',
      format: { kind: 'choix', choix: ['Éternuements et nez qui coule à chaque saison des pollens', 'Fièvre à 40 °C pendant une semaine', 'Jambe cassée', 'Perte de cheveux'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'symptomes', contexte: 'rhume-des-foins' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une forte fièvre évoque plutôt une infection.' },
        { si: { choix: 2 }, texte: 'Un traumatisme n’est pas une allergie.' },
        { si: { choix: 3 }, texte: 'Ce n’est pas un signe allergique.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Éternuements saisonniers.',
    },
    {
      id: 'q-prevenir',
      accompagnement: { nouveauxCas: ['v-definir', 'v-prevenir'] },
      enonce: 'Quelle est la première mesure de prévention pour un élève allergique à l’arachide ?',
      format: { kind: 'choix', choix: ['Éviter l’arachide et lire les étiquettes', 'En manger un peu chaque jour sans avis médical', 'Prendre des antibiotiques', 'Se faire vacciner contre l’arachide'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'prevention', contexte: 'arachide' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans avis médical, c’est dangereux.' },
        { si: { choix: 2 }, texte: 'Les antibiotiques agissent sur les bactéries, pas sur une allergie.' },
        { si: { choix: 3 }, texte: 'Il n’existe pas de vaccin contre un aliment.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Éviter l’allergène.',
    },

    // ─── Variantes ───
    {
      id: 'v-definir',
      accompagnement: { nouveauxCas: ['v-premier', 'v-symptomes'] },
      enonce: 'Une substance qui déclenche une allergie s’appelle :',
      format: { kind: 'choix', choix: ['un allergène', 'un anticorps', 'un vaccin', 'une hormone'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir', contexte: 'allergene' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un allergène.',
    },
    {
      id: 'v-premier',
      accompagnement: { nouveauxCas: ['v-symptomes', 'v-prevenir'] },
      enonce: 'La réaction allergique se déclenche :',
      format: { kind: 'choix', choix: ['lors d’un contact après la sensibilisation', 'uniquement au premier contact', 'sans aucun contact', 'seulement chez l’enfant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sensibilisation', contexte: 'moment' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['premier-contact'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Après la sensibilisation.',
    },
    {
      id: 'v-symptomes',
      accompagnement: { nouveauxCas: ['v-prevenir', 'v-definir'] },
      enonce: 'Des plaques rouges qui grattent apparaissent après avoir touché un chat. Il s’agit probablement :',
      format: { kind: 'choix', choix: ['d’une réaction allergique', 'd’une fracture', 'd’une maladie génétique', 'd’une carence'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'symptomes', contexte: 'chat' } },
      retourJuste: 'Oui.',
      retourFaux: 'Réaction allergique.',
    },
    {
      id: 'v-prevenir',
      accompagnement: { nouveauxCas: ['v-definir', 'v-premier'] },
      enonce: 'Pour un enfant allergique aux acariens, que conseiller ?',
      format: { kind: 'choix', choix: ['Laver la literie à chaud et aérer la chambre', 'Dormir sur un tapis épais', 'Garder la fenêtre toujours fermée sans ménage', 'Ajouter des peluches'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'prevention', contexte: 'acariens' } },
      retourJuste: 'Oui.',
      retourFaux: 'Réduire les acariens.',
    },

    // ─── Transferts ───
    {
      id: 't-premier',
      enonce: 'Un apiculteur n’avait jamais réagi aux piqûres d’abeille. Après plusieurs années, une piqûre lui provoque un gonflement important. Comment l’expliquer ?',
      format: { kind: 'choix', choix: ['Il s’est sensibilisé : les contacts suivants déclenchent une réaction excessive', 'Les abeilles sont devenues plus venimeuses', 'C’est une infection', 'Une allergie apparaît toujours au premier contact'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sensibilisation', contexte: 'apiculteur' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['premier-contact'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sensibilisation, puis réaction.',
    },
    {
      id: 't-definir',
      enonce: 'Un camarade dit : « Le pollen est dangereux, c’est pour ça qu’on éternue. » Que répondre ?',
      format: { kind: 'choix', choix: ['Le pollen est inoffensif ; c’est la réaction excessive de l’organisme allergique qui pose problème', 'Il a raison, le pollen est un microbe', 'Le pollen attaque tout le monde', 'Le pollen détruit les lymphocytes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir', contexte: 'camarade' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['allergene-danger'] }, { si: { choix: 2 }, hypotheses: ['allergene-danger'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Allergène inoffensif, réaction excessive.',
    },

    // ─── Sondes ───
    {
      id: 's-premier',
      enonce: 'Au tout premier contact avec un allergène, il y a généralement :',
      format: { kind: 'choix', choix: ['une sensibilisation sans symptôme', 'une forte réaction'], bonne: 0 },
      sonde: { hypothese: 'premier-contact', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une sensibilisation.',
    },
    {
      id: 's-definir',
      enonce: 'Un allergène est, pour la plupart des gens :',
      format: { kind: 'choix', choix: ['inoffensif', 'dangereux'], bonne: 0 },
      sonde: { hypothese: 'allergene-danger', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Inoffensif.',
    },

    // ─── Appui ───
    {
      id: 'r-memoire',
      appui: 'raisonnement',
      enonce: 'Dans la réponse adaptative, à quoi sert surtout le premier contact avec un antigène ?',
      format: { kind: 'choix', choix: ['À préparer une réponse et une mémoire', 'À tout éliminer immédiatement'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['premier-contact'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La réponse primaire est lente ; elle forme une mémoire.' }],
      retourJuste: 'Exact.',
      retourFaux: 'À préparer une mémoire.',
    },
    {
      id: 'g-sensibilisation',
      appui: 'guidage',
      enonce: 'Chez l’allergique, cette préparation s’appelle :',
      format: { kind: 'choix', choix: ['la sensibilisation', 'la vaccination'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['premier-contact'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Personne n’a injecté de vaccin.' }],
      retourJuste: 'Exact : la réaction viendra au contact suivant.',
      retourFaux: 'La sensibilisation.',
    },
  ],
};

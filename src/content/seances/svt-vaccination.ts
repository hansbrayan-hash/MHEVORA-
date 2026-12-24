import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Immunologie, sous-chapitre « vaccination et sérothérapie ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : cellules mémoire et réponse secondaire (immunité adaptative).
 */

export const SEANCE_SVT_VACCINATION: Seance = {
  id: 'seance-svt-vaccination',
  titre: 'Vaccination et sérothérapie',
  subjectId: 'svt',
  objectif: 'Distinguer la vaccination (antigène inoffensif, l’organisme fabrique sa mémoire : protection lente, durable, préventive) de la sérothérapie (anticorps déjà fabriqués : protection immédiate, courte, curative), et expliquer les rappels.',
  objectifs: [
    'Dire ce que contient un vaccin et un sérum.',
    'Comparer délai et durée de protection.',
    'Choisir entre vaccin et sérum.',
    'Expliquer le rôle des rappels.',
  ],
  chapterId: 'immunologie',
  notions: ['dysfonctionnements'],
  competencyId: 'svt.immunite.reponse',
  sousChapitre: 'svt/immunologie/vaccination-serotherapie',
  review: 'pending',
  variantes: {
    'q-contenu': ['v-contenu'],
    'q-comparer': ['v-comparer'],
    'q-choisir': ['v-choisir'],
    'q-rappel': ['v-rappel'],
  },
  limite: 'Principes généraux ; les types de vaccins ne sont pas détaillés.',

  deroule: [
    { kind: 'explication', id: 'e-deux' },
    { kind: 'question', id: 'q-contenu' },
    { kind: 'question', id: 'q-comparer' },
    { kind: 'explication', id: 'e-choisir' },
    { kind: 'question', id: 'q-choisir' },
    { kind: 'question', id: 'q-rappel' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-deux',
      titre: 'Deux façons d’aider l’immunité',
      approches: [
        {
          titre: 'Vaccin et sérum',
          texte: 'Tu sais qu’après un premier contact avec un antigène il reste des cellules mémoire. La VACCINATION utilise ce principe : on injecte un ANTIGÈNE rendu INOFFENSIF (microbe tué, atténué, ou fragment). L’organisme fabrique LUI-MÊME ses anticorps et ses cellules mémoire. La protection met quelques semaines à s’installer, mais elle DURE : c’est une action PRÉVENTIVE.\n\nLa SÉROTHÉRAPIE injecte des ANTICORPS DÉJÀ FABRIQUÉS (sérum antivenimeux, antitétanique). La protection est IMMÉDIATE, mais COURTE, car ces anticorps sont éliminés et aucune mémoire n’est formée : c’est une action CURATIVE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Vaccin : on apprend à se défendre. Sérum : on emprunte des armes toutes prêtes.',
        },
      ],
      exemple: { enonce: 'Vaccin contre la rougeole à 9 mois.', etapes: ['Antigène inoffensif.', 'Mémoire durable.'] },
    },
    {
      id: 'e-choisir',
      titre: 'Choisir et rappeler',
      approches: [
        {
          titre: 'Selon l’urgence',
          texte: 'Tu sais que le vaccin est lent et le sérum immédiat. Face à un DANGER IMMÉDIAT (morsure de serpent, plaie souillée chez une personne non vaccinée contre le tétanos), il faut le SÉRUM. Pour PRÉVENIR une maladie avant tout contact, on utilise le VACCIN.\n\nLes RAPPELS : une nouvelle injection du vaccin provoque une réponse secondaire, plus forte, qui augmente le nombre de cellules mémoire et prolonge la protection.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Urgence : sérum. Prévention : vaccin. Rappel : on rafraîchit la mémoire.',
        },
      ],
      exemple: { enonce: 'Morsure de vipère.', etapes: ['Danger immédiat.', 'Sérum antivenimeux.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Vaccin : antigène inoffensif ; l’organisme fabrique anticorps et mémoire ; protection lente, durable, préventive.\nSérum : anticorps déjà fabriqués ; protection immédiate, courte, curative, sans mémoire.\nRappel : réponse secondaire, mémoire renforcée.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Qui fabrique les anticorps ? Le patient : vaccin. Un autre organisme : sérum.',
        },
      ],
      exemple: { enonce: 'Sérum antitétanique.', etapes: ['Protection immédiate de quelques semaines.'] },
    },
    {
      id: 'x-comparer',
      titre: 'Lent et durable, ou immédiat et court',
      approches: [
        {
          titre: 'La mémoire fait la différence',
          texte: 'Le vaccin déclenche une réponse primaire : il faut du temps (semaines) pour produire anticorps et cellules mémoire, mais cette mémoire reste des années. Le sérum apporte des anticorps tout faits qui agissent tout de suite, mais ils disparaissent en quelques semaines, sans former de mémoire.',
        },
        {
          titre: 'Repère',
          texte: 'Vaccin : lent, durable. Sérum : immédiat, court.',
        },
      ],
      exemple: { enonce: 'Six mois après un sérum.', etapes: ['Plus de protection.'] },
    },
    {
      id: 'x-choisir',
      titre: 'Un vaccin est trop lent en urgence',
      approches: [
        {
          titre: 'Le temps compte',
          texte: 'Après une morsure de serpent, le venin agit en minutes ou en heures. Un vaccin mettrait des semaines à produire une protection : trop tard. Il faut donc des anticorps immédiatement disponibles, c’est-à-dire un sérum. Le vaccin sert, lui, AVANT l’exposition.',
        },
        {
          titre: 'Repère',
          texte: 'Après l’exposition : sérum. Avant : vaccin.',
        },
      ],
      exemple: { enonce: 'Voyage prévu dans 2 mois en zone de fièvre jaune.', etapes: ['Le temps permet le vaccin.'] },
    },
  ],

  hypotheses: [
    { id: 'delais-inverses', erreurId: 'svt.immunite.vaccin-serum', libelle: 'tu as peut-être inversé les délais et durées de protection du vaccin et du sérum', sondes: ['s-comparer'], explication: 'x-comparer', transferts: ['t-comparer'] },
    { id: 'vaccin-urgence', erreurId: 'svt.immunite.choix-serum', libelle: 'tu penses peut-être qu’un vaccin convient en situation d’urgence', sondes: ['s-choisir'], explication: 'x-choisir', transferts: ['t-choisir'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-contenu',
      accompagnement: { nouveauxCas: ['v-comparer', 'v-contenu'] },
      enonce: 'Classe chaque caractéristique.',
      format: {
        kind: 'classement',
        elements: ['Contient un antigène rendu inoffensif', 'Contient des anticorps déjà fabriqués', 'L’organisme fabrique sa propre mémoire', 'Aucune mémoire n’est formée'],
        categories: [{ id: 'vaccin', label: 'Vaccin' }, { id: 'serum', label: 'Sérum' }],
        attendu: ['vaccin', 'serum', 'vaccin', 'serum'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'contenu', contexte: 'classer' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'serum' }, texte: 'Le vaccin apporte l’antigène.' },
        { si: { element: 1, categorie: 'vaccin' }, texte: 'Le sérum apporte des anticorps tout faits.' },
        { si: { element: 2, categorie: 'serum' }, texte: 'Le sérum ne forme pas de mémoire.' },
        { si: { element: 3, categorie: 'vaccin' }, texte: 'Le vaccin crée justement une mémoire.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Vaccin : antigène et mémoire ; sérum : anticorps, sans mémoire.',
    },
    {
      id: 'q-comparer',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-comparer'] },
      enonce: 'La protection apportée par un sérum est :',
      format: { kind: 'choix', choix: ['immédiate mais de courte durée', 'lente mais durable', 'lente et courte', 'immédiate et définitive'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer', contexte: 'serum' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['delais-inverses'] }, { si: { choix: 3 }, hypotheses: ['delais-inverses'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Lente et durable, c’est le vaccin.' },
        { si: { choix: 2 }, texte: 'Les anticorps apportés agissent tout de suite.' },
        { si: { choix: 3 }, texte: 'Sans mémoire, la protection disparaît.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Immédiate et courte.',
    },
    {
      id: 'q-choisir',
      accompagnement: { raisonnement: 'r-temps', guidage: ['g-serum'], nouveauxCas: ['v-rappel', 'v-choisir'] },
      enonce: 'Un cultivateur est mordu par un serpent venimeux. Quel traitement en urgence ?',
      format: { kind: 'choix', choix: ['Un sérum antivenimeux', 'Un vaccin', 'Un antibiotique', 'Attendre'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir', contexte: 'serpent' } },
      indice: 'Le venin agit vite : combien de temps faut-il à un vaccin pour protéger ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vaccin-urgence'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le vaccin mettrait des semaines : trop tard.' },
        { si: { choix: 2 }, texte: 'Le venin n’est pas une bactérie.' },
        { si: { choix: 3 }, texte: 'C’est une urgence.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Urgence : sérum.',
    },
    {
      id: 'q-rappel',
      accompagnement: { nouveauxCas: ['v-contenu', 'v-rappel'] },
      enonce: 'À quoi servent les rappels de vaccin ?',
      format: { kind: 'choix', choix: ['À provoquer une réponse secondaire qui renforce la mémoire', 'À apporter des anticorps tout faits', 'À soigner une maladie déjà déclarée', 'À rien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'rappel', contexte: 'role' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ça, c’est un sérum.' },
        { si: { choix: 2 }, texte: 'Le vaccin est préventif.' },
        { si: { choix: 3 }, texte: 'Ils prolongent la protection.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Réponse secondaire : mémoire renforcée.',
    },

    // ─── Variantes ───
    {
      id: 'v-contenu',
      accompagnement: { nouveauxCas: ['v-comparer', 'v-choisir'] },
      enonce: 'Un vaccin contient :',
      format: { kind: 'choix', choix: ['un antigène rendu inoffensif', 'des anticorps', 'des globules rouges', 'des antibiotiques'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'contenu', contexte: 'vaccin' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un antigène inoffensif.',
    },
    {
      id: 'v-comparer',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-rappel'] },
      enonce: 'La protection apportée par un vaccin est :',
      format: { kind: 'choix', choix: ['lente à s’installer mais durable', 'immédiate mais courte', 'immédiate et définitive', 'inexistante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer', contexte: 'vaccin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['delais-inverses'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Lente et durable.',
    },
    {
      id: 'v-choisir',
      accompagnement: { nouveauxCas: ['v-rappel', 'v-contenu'] },
      enonce: 'Pour protéger un nourrisson contre la rougeole, on utilise :',
      format: { kind: 'choix', choix: ['un vaccin', 'un sérum', 'un antivenin', 'rien'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir', contexte: 'nourrisson' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vaccin-urgence'] }],
      retourJuste: 'Oui : prévention.',
      retourFaux: 'Prévention : vaccin.',
    },
    {
      id: 'v-rappel',
      accompagnement: { nouveauxCas: ['v-contenu', 'v-comparer'] },
      enonce: 'Après un rappel de vaccin, le taux d’anticorps est, par rapport à la première injection :',
      format: { kind: 'choix', choix: ['plus élevé et atteint plus vite', 'plus faible', 'identique', 'nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'rappel', contexte: 'taux' } },
      retourJuste: 'Oui.',
      retourFaux: 'Plus élevé et plus rapide.',
    },

    // ─── Transferts ───
    {
      id: 't-comparer',
      enonce: 'Un enfant a reçu un sérum antitétanique il y a un an. Est-il encore protégé contre le tétanos ?',
      format: { kind: 'choix', choix: ['Non : les anticorps apportés ont disparu, sans mémoire', 'Oui, à vie', 'Oui, grâce à sa mémoire', 'Oui, pendant dix ans'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer', contexte: 'un-an' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['delais-inverses'] }, { si: { choix: 2 }, hypotheses: ['delais-inverses'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sérum : protection courte.',
    },
    {
      id: 't-choisir',
      enonce: 'Un adulte non vacciné se blesse avec un outil rouillé souillé de terre. Que faire contre le risque de tétanos ?',
      format: { kind: 'choix', choix: ['Sérum antitétanique tout de suite (et commencer la vaccination)', 'Seulement un vaccin, qui protégera dans quelques semaines', 'Rien', 'Un sérum antivenimeux'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir', contexte: 'tetanos' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vaccin-urgence'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Urgence : sérum ; le vaccin protégera pour l’avenir.',
    },

    // ─── Sondes ───
    {
      id: 's-comparer',
      enonce: 'Le traitement qui protège immédiatement mais peu de temps est :',
      format: { kind: 'choix', choix: ['le sérum', 'le vaccin'], bonne: 0 },
      sonde: { hypothese: 'delais-inverses', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le sérum.',
    },
    {
      id: 's-choisir',
      enonce: 'En urgence, face à un venin, on utilise :',
      format: { kind: 'choix', choix: ['un sérum', 'un vaccin'], bonne: 0 },
      sonde: { hypothese: 'vaccin-urgence', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un sérum.',
    },

    // ─── Appui ───
    {
      id: 'r-temps',
      appui: 'raisonnement',
      enonce: 'Combien de temps faut-il à un vaccin pour installer une protection ?',
      format: { kind: 'choix', choix: ['Plusieurs semaines', 'Quelques minutes'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vaccin-urgence'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'C’est une réponse primaire, lente.' }],
      retourJuste: 'Exact : trop lent pour une morsure.',
      retourFaux: 'Plusieurs semaines.',
    },
    {
      id: 'g-serum',
      appui: 'guidage',
      enonce: 'Il faut donc des anticorps déjà prêts. On les trouve dans :',
      format: { kind: 'choix', choix: ['un sérum', 'un vaccin'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vaccin-urgence'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le vaccin contient un antigène, pas des anticorps.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Un sérum.',
    },
  ],
};

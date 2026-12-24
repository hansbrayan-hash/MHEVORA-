import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Glycémie et reproduction, sous-chapitre « régulation hormonale de la glycémie et diabètes ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le glucose, carburant de la respiration cellulaire ; le diabète de type 1 auto-immun.
 */

export const SEANCE_SVT_GLYCEMIE: Seance = {
  id: 'seance-svt-glycemie',
  titre: 'Régulation de la glycémie et diabètes',
  subjectId: 'svt',
  objectif: 'Expliquer la régulation de la glycémie autour de 1 g/L par l’insuline (hypoglycémiante, cellules β) et le glucagon (hyperglycémiant, cellules α), et distinguer les diabètes de type 1 et de type 2.',
  objectifs: [
    'Donner la valeur normale de la glycémie.',
    'Associer insuline et glucagon à leurs effets.',
    'Décrire la boucle de régulation.',
    'Distinguer diabète de type 1 et de type 2.',
  ],
  chapterId: 'glycemie-reproduction',
  notions: ['glycemie'],
  competencyId: 'svt.regulation.glycemie',
  sousChapitre: 'svt/glycemie-reproduction/regulation-hormonale-glycemie-diabetes',
  review: 'pending',
  variantes: {
    'q-valeur': ['v-valeur'],
    'q-hormones': ['v-hormones'],
    'q-boucle': ['v-boucle'],
    'q-diabetes': ['v-diabetes'],
  },
  limite: 'Valeurs indicatives ; le diagnostic médical n’est pas l’objet de la séance.',

  deroule: [
    { kind: 'explication', id: 'e-hormones' },
    { kind: 'question', id: 'q-valeur' },
    { kind: 'question', id: 'q-hormones' },
    { kind: 'explication', id: 'e-diabetes' },
    { kind: 'question', id: 'q-boucle' },
    { kind: 'question', id: 'q-diabetes' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-hormones',
      titre: 'Garder le sucre du sang constant',
      approches: [
        {
          titre: 'Deux hormones opposées',
          texte: 'Tu sais que le glucose est le carburant de la respiration cellulaire. Sa concentration dans le sang, la GLYCÉMIE, reste voisine de 1 g/L à jeun (0,8 à 1,1 g/L) : c’est une constante RÉGULÉE.\n\n• Après un repas, la glycémie monte : les cellules β du pancréas sécrètent l’INSULINE, qui fait entrer le glucose dans les cellules et le stocke en GLYCOGÈNE (foie, muscles) : la glycémie BAISSE. C’est la seule hormone HYPOGLYCÉMIANTE.\n\n• Pendant un jeûne ou un effort, la glycémie baisse : les cellules α sécrètent le GLUCAGON, qui fait libérer par le foie le glucose de son glycogène : la glycémie REMONTE (hormone HYPERGLYCÉMIANTE).',
        },
        {
          titre: 'La boucle',
          texte: 'Le pancréas détecte l’écart à la valeur de consigne (capteur), envoie un message hormonal, et les organes cibles (foie, muscles, tissu adipeux) corrigent l’écart.',
        },
      ],
      exemple: { enonce: 'Glycémie à 1,6 g/L après un repas sucré.', etapes: ['Trop haute : insuline.', 'Stockage du glucose : retour vers 1 g/L.'] },
    },
    {
      id: 'e-diabetes',
      titre: 'Quand la régulation échoue : les diabètes',
      approches: [
        {
          titre: 'Type 1 et type 2',
          texte: 'Tu sais que l’insuline est la seule hormone qui fait baisser la glycémie. Si elle manque ou agit mal, la glycémie reste trop haute : c’est le DIABÈTE.\n\n• TYPE 1 : maladie auto-immune qui détruit les cellules β ; il n’y a PLUS d’insuline. Souvent chez l’enfant ou le jeune ; traitement par injections d’insuline.\n\n• TYPE 2 : l’insuline est produite, mais les cellules y RÉAGISSENT MAL (insulinorésistance). Favorisé par le surpoids, la sédentarité, une alimentation trop riche ; prévenu par l’activité physique et une alimentation équilibrée.',
        },
        {
          titre: 'Indice clé',
          texte: 'Glycémie haute avec insuline BASSE : type 1. Glycémie haute avec insuline ÉLEVÉE : type 2.',
        },
      ],
      exemple: { enonce: 'Adulte en surpoids, glycémie haute, insuline élevée.', etapes: ['Les cellules répondent mal.', 'Probablement type 2 ; diagnostic par un médecin.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Glycémie normale à jeun ≈ 1 g/L.\nInsuline (cellules β) : hypoglycémiante, stockage en glycogène.\nGlucagon (cellules α) : hyperglycémiant, libération du glucose par le foie.\nType 1 : plus d’insuline (auto-immun) ; type 2 : insulinorésistance, à prévenir par l’hygiène de vie.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Glycémie trop haute ? Insuline. Trop basse ? Glucagon.',
        },
      ],
      exemple: { enonce: 'Coureur après 1 h d’effort.', etapes: ['Glycémie qui baisse : glucagon.'] },
    },
    {
      id: 'x-hormones',
      titre: 'Qui fait monter, qui fait baisser',
      approches: [
        {
          titre: 'Un repère simple',
          texte: 'L’INSULINE agit quand il y a TROP de sucre : elle le range (glycogène) et fait BAISSER la glycémie. Le GLUCAGON agit quand il n’y en a PAS ASSEZ : il fait sortir le glucose du foie et fait MONTER la glycémie. Les inverser revient à prévoir l’effet contraire.',
        },
        {
          titre: 'Repère',
          texte: 'Insuline : on range. Glucagon : on ressort.',
        },
      ],
      exemple: { enonce: 'Jeûne de la nuit.', etapes: ['Glucagon : le foie libère du glucose.'] },
    },
    {
      id: 'x-types',
      titre: 'Manque d’insuline ou mauvaise réponse',
      approches: [
        {
          titre: 'Regarder le taux d’insuline',
          texte: 'Dans le type 1, les cellules β sont détruites : le taux d’insuline est très BAS. Dans le type 2, le pancréas produit de l’insuline, souvent même beaucoup, mais les cellules cibles y répondent mal. Un taux d’insuline élevé avec une glycémie haute oriente donc vers le type 2.',
        },
        {
          titre: 'Repère',
          texte: 'Insuline absente : type 1. Insuline inefficace : type 2.',
        },
      ],
      exemple: { enonce: 'Enfant, insuline quasi nulle.', etapes: ['Type 1.'] },
    },
  ],

  hypotheses: [
    { id: 'hormones-inversees', erreurId: 'svt.glycemie.insuline-glucagon', libelle: 'tu as peut-être inversé les effets de l’insuline et du glucagon', sondes: ['s-hormones'], explication: 'x-hormones', transferts: ['t-hormones'] },
    { id: 'types-diabete', erreurId: 'svt.glycemie.types-diabete', libelle: 'tu as peut-être confondu diabète de type 1 et de type 2', sondes: ['s-diabetes'], explication: 'x-types', transferts: ['t-diabetes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-valeur',
      accompagnement: { nouveauxCas: ['v-hormones', 'v-valeur'] },
      enonce: 'Chez une personne en bonne santé à jeun, la glycémie est voisine de :',
      format: { kind: 'choix', choix: ['1 g/L', '10 g/L', '0,1 g/L', '5 g/L'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'valeur', contexte: 'jeun' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Dix fois trop : ce serait gravement anormal.' },
        { si: { choix: 2 }, texte: 'Ce serait une hypoglycémie sévère.' },
        { si: { choix: 3 }, texte: 'Beaucoup trop élevé.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Environ 1 g/L.',
    },
    {
      id: 'q-hormones',
      accompagnement: { raisonnement: 'r-trop', guidage: ['g-insuline'], nouveauxCas: ['v-boucle', 'v-hormones'] },
      enonce: 'Associe chaque hormone à son effet.',
      format: {
        kind: 'classement',
        elements: ['Insuline', 'Glucagon', 'Stockage du glucose en glycogène', 'Libération du glucose par le foie'],
        categories: [{ id: 'baisse', label: 'Fait baisser la glycémie' }, { id: 'monte', label: 'Fait monter la glycémie' }],
        attendu: ['baisse', 'monte', 'baisse', 'monte'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hormones', contexte: 'effets' } },
      indice: 'Après un repas, il y a trop de sucre : quelle hormone le range ?',
      diagnostics: [{ si: { element: 0, categorie: 'monte' }, hypotheses: ['hormones-inversees'] }, { si: { element: 1, categorie: 'baisse' }, hypotheses: ['hormones-inversees'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'monte' }, texte: 'L’insuline est la seule hormone hypoglycémiante.' },
        { si: { element: 1, categorie: 'baisse' }, texte: 'Le glucagon fait remonter la glycémie.' },
        { si: { element: 2, categorie: 'monte' }, texte: 'Ranger le glucose le retire du sang.' },
        { si: { element: 3, categorie: 'baisse' }, texte: 'Libérer du glucose l’ajoute au sang.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Insuline et stockage : baisse ; glucagon et libération : hausse.',
    },
    {
      id: 'q-boucle',
      accompagnement: { nouveauxCas: ['v-diabetes', 'v-boucle'] },
      enonce: 'Dans la régulation de la glycémie, quel organe joue le rôle de capteur et d’émetteur des hormones ?',
      format: { kind: 'choix', choix: ['Le pancréas', 'Le cœur', 'Le rein', 'L’estomac'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'boucle', contexte: 'capteur' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le cœur pompe le sang, il ne régule pas la glycémie.' },
        { si: { choix: 2 }, texte: 'Le rein n’est pas le capteur de cette boucle.' },
        { si: { choix: 3 }, texte: 'L’estomac digère.' },
      ],
      retourJuste: 'Oui : îlots de Langerhans.',
      retourFaux: 'Le pancréas.',
    },
    {
      id: 'q-diabetes',
      accompagnement: { nouveauxCas: ['v-valeur', 'v-diabetes'] },
      enonce: 'Deux heures après 75 g de glucose, la glycémie d’un adulte dépasse encore 2 g/L alors que son taux d’insuline est élevé. Cela évoque :',
      format: { kind: 'choix', choix: ['un diabète de type 2 (insulinorésistance)', 'un diabète de type 1', 'une glycémie normale', 'un excès de glucagon seulement'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'diabetes', contexte: 'hgpo' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['types-diabete'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En type 1, l’insuline serait très basse.' },
        { si: { choix: 2 }, texte: 'Normalement, elle revient vers 1 g/L en 2 h.' },
        { si: { choix: 3 }, texte: 'L’insuline est abondante mais inefficace.' },
      ],
      retourJuste: 'Oui ; seul un médecin pose le diagnostic.',
      retourFaux: 'Insuline abondante mais inefficace : type 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-valeur',
      accompagnement: { nouveauxCas: ['v-hormones', 'v-boucle'] },
      enonce: 'La glycémie est :',
      format: { kind: 'choix', choix: ['la concentration de glucose dans le sang', 'la quantité de sucre mangée', 'une hormone', 'la masse du pancréas'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'valeur', contexte: 'definition' } },
      retourJuste: 'Oui.',
      retourFaux: 'La concentration de glucose dans le sang.',
    },
    {
      id: 'v-hormones',
      accompagnement: { nouveauxCas: ['v-boucle', 'v-diabetes'] },
      enonce: 'Pendant un long effort, quelle hormone est sécrétée pour éviter que la glycémie ne chute ?',
      format: { kind: 'choix', choix: ['Le glucagon', 'L’insuline', 'La testostérone', 'La LH'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hormones', contexte: 'effort' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hormones-inversees'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le glucagon.',
    },
    {
      id: 'v-boucle',
      accompagnement: { nouveauxCas: ['v-diabetes', 'v-valeur'] },
      enonce: 'Quels organes stockent le glucose sous forme de glycogène ?',
      format: { kind: 'choix', choix: ['Le foie et les muscles', 'Le cerveau et le cœur', 'Les poumons', 'La peau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'boucle', contexte: 'cibles' } },
      retourJuste: 'Oui.',
      retourFaux: 'Foie et muscles.',
    },
    {
      id: 'v-diabetes',
      accompagnement: { nouveauxCas: ['v-valeur', 'v-hormones'] },
      enonce: 'Quel diabète peut-on surtout prévenir par l’activité physique et une alimentation équilibrée ?',
      format: { kind: 'choix', choix: ['Le type 2', 'Le type 1', 'Les deux de la même façon', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'diabetes', contexte: 'prevention' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['types-diabete'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le type 2.',
    },

    // ─── Transferts ───
    {
      id: 't-hormones',
      enonce: 'Un élève saute le petit déjeuner et le déjeuner. Vers midi, comment son organisme maintient-il sa glycémie ?',
      format: { kind: 'choix', choix: ['Le glucagon fait libérer le glucose du glycogène du foie', 'L’insuline fait libérer le glucose', 'La glycémie tombe à zéro', 'Le glucagon stocke le glucose'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hormones', contexte: 'jeune' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hormones-inversees'] }, { si: { choix: 3 }, hypotheses: ['hormones-inversees'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Glucagon : libération par le foie.',
    },
    {
      id: 't-diabetes',
      enonce: 'Un enfant de 9 ans maigrit, a très soif, et son taux d’insuline est presque nul. De quel diabète s’agit-il probablement ?',
      format: { kind: 'choix', choix: ['Type 1', 'Type 2', 'Aucun', 'Les deux'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'diabetes', contexte: 'enfant' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['types-diabete'] }],
      retourJuste: 'Oui ; traitement par insuline.',
      retourFaux: 'Insuline absente : type 1.',
    },

    // ─── Sondes ───
    {
      id: 's-hormones',
      enonce: 'L’hormone qui fait baisser la glycémie est :',
      format: { kind: 'choix', choix: ['l’insuline', 'le glucagon'], bonne: 0 },
      sonde: { hypothese: 'hormones-inversees', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'L’insuline.',
    },
    {
      id: 's-diabetes',
      enonce: 'Glycémie haute avec insuline élevée évoque le diabète de :',
      format: { kind: 'choix', choix: ['type 2', 'type 1'], bonne: 0 },
      sonde: { hypothese: 'types-diabete', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Type 2.',
    },

    // ─── Appui ───
    {
      id: 'r-trop',
      appui: 'raisonnement',
      enonce: 'Après un repas, la glycémie est-elle trop haute ou trop basse ?',
      format: { kind: 'choix', choix: ['Trop haute', 'Trop basse'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hormones-inversees'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le glucose des aliments arrive dans le sang.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Trop haute.',
    },
    {
      id: 'g-insuline',
      appui: 'guidage',
      enonce: 'L’hormone alors sécrétée pour la faire baisser est :',
      format: { kind: 'choix', choix: ['l’insuline', 'le glucagon'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hormones-inversees'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le glucagon fait monter la glycémie.' }],
      retourJuste: 'Exact ; le glucagon agit dans le cas inverse.',
      retourFaux: 'L’insuline.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Géologie, sous-chapitre « couverture des besoins alimentaires ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : sécheresses et érosion des sols (séances précédentes).
 */

export const SEANCE_SVT_ALIMENTATION: Seance = {
  id: 'seance-svt-alimentation',
  titre: 'Couverture des besoins alimentaires',
  subjectId: 'svt',
  objectif: 'Proposer des moyens d’améliorer la couverture des besoins alimentaires : augmenter les rendements, réduire les pertes après récolte, préserver les sols et diversifier l’alimentation.',
  objectifs: [
    'Citer les quatre leviers.',
    'Classer des pratiques agricoles.',
    'Expliquer l’intérêt de réduire les pertes.',
    'Proposer des pratiques qui préservent le sol.',
  ],
  chapterId: 'geologie',
  notions: ['risques-naturels'],
  competencyId: 'svt.risques.prevention',
  sousChapitre: 'svt/geologie/couverture-besoins-alimentaires',
  review: 'pending',
  variantes: {
    'q-leviers': ['v-leviers'],
    'q-classer': ['v-classer'],
    'q-pertes': ['v-pertes'],
    'q-sol': ['v-sol'],
  },
  limite: 'Leviers généraux ; aucune donnée chiffrée de production.',

  deroule: [
    { kind: 'explication', id: 'e-leviers' },
    { kind: 'question', id: 'q-leviers' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-sol' },
    { kind: 'question', id: 'q-pertes' },
    { kind: 'question', id: 'q-sol' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-leviers',
      titre: 'Quatre leviers pour nourrir tout le monde',
      approches: [
        {
          titre: 'Les leviers',
          texte: 'Tu sais que sécheresses et érosion font perdre des récoltes. Pour mieux couvrir les besoins alimentaires, on peut :\n• AMÉLIORER LES RENDEMENTS : semences sélectionnées, engrais organiques, irrigation, lutte contre les ravageurs ;\n• RÉDUIRE LES PERTES APRÈS RÉCOLTE : séchage, stockage dans de bons greniers, transformation ;\n\n• PRÉSERVER LES SOLS : rotation des cultures, jachère, agroforesterie, lutte contre l’érosion ;\n• DIVERSIFIER : légumineuses, petit élevage, pisciculture.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Produire plus, perdre moins, garder un sol fertile, varier l’assiette.',
        },
      ],
      exemple: { enonce: 'Maïs stocké humide dans un sac au sol.', etapes: ['Moisissures, rongeurs.', 'Pertes après récolte.'] },
    },
    {
      id: 'e-sol',
      titre: 'Pertes et sols',
      approches: [
        {
          titre: 'Ne pas gaspiller ce qui est produit',
          texte: 'Tu connais les quatre leviers. Réduire les pertes est souvent le moyen le plus rapide : une récolte bien séchée et stockée dans un grenier sain nourrit plus longtemps, sans cultiver un hectare de plus.\n\nUn sol cultivé chaque année avec la même plante s’épuise. La ROTATION (alterner, par exemple, maïs et légumineuses comme l’arachide ou le haricot, qui enrichissent le sol en azote), la JACHÈRE et l’AGROFORESTERIE (arbres dans les champs) maintiennent la fertilité et limitent l’érosion.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un sol qu’on laisse se reposer et qu’on protège nourrit plus longtemps.',
        },
      ],
      exemple: { enonce: 'Arachide après une saison de maïs.', etapes: ['La légumineuse enrichit le sol.', 'Rotation.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Rendements : semences sélectionnées, engrais organiques, irrigation, lutte contre les ravageurs.\nPertes : séchage, bons greniers, transformation.\nSols : rotation, jachère, agroforesterie, lutte contre l’érosion.\nDiversification : légumineuses, petit élevage, pisciculture.',
        },
        {
          titre: 'Se vérifier',
          texte: 'La pratique produit-elle plus, perd-elle moins, protège-t-elle le sol, ou varie-t-elle l’alimentation ?',
        },
      ],
      exemple: { enonce: 'Étang à tilapias dans une exploitation.', etapes: ['Diversification.'] },
    },
    {
      id: 'x-pertes',
      titre: 'Perdre moins, c’est aussi nourrir plus',
      approches: [
        {
          titre: 'Après la récolte',
          texte: 'Une partie de la récolte peut être perdue à cause de l’humidité, des moisissures, des insectes et des rongeurs. Sécher, stocker dans un grenier aéré et surélevé, ou transformer (farine, gari) protège ce qui a déjà été produit. Ce n’est pas une question de cultiver davantage.',
        },
        {
          titre: 'Repère',
          texte: 'Sécher, bien stocker, transformer.',
        },
      ],
      exemple: { enonce: 'Mangues transformées en mangues séchées.', etapes: ['Moins de pertes en fin de saison.'] },
    },
    {
      id: 'x-sol',
      titre: 'Épuiser ou préserver le sol',
      approches: [
        {
          titre: 'Ce qui abîme et ce qui protège',
          texte: 'Cultiver sans repos la même plante, brûler et laisser le sol nu sur une pente l’appauvrissent et favorisent l’érosion. La rotation avec des légumineuses, la jachère, les arbres et les haies, et le paillage le protègent et entretiennent sa fertilité.',
        },
        {
          titre: 'Repère',
          texte: 'Sol couvert et varié : fertile. Sol nu et monoculture : épuisé.',
        },
      ],
      exemple: { enonce: 'Même champ de maïs dix ans de suite.', etapes: ['Rendements en baisse : sol épuisé.'] },
    },
  ],

  hypotheses: [
    { id: 'pertes-ignorees', erreurId: 'svt.alimentation.pertes', libelle: 'tu ne vois peut-être pas que réduire les pertes après récolte améliore la couverture alimentaire', sondes: ['s-pertes'], explication: 'x-pertes', transferts: ['t-pertes'] },
    { id: 'sol-epuise', erreurId: 'svt.alimentation.sols', libelle: 'tu penses peut-être que cultiver sans repos la même plante préserve le sol', sondes: ['s-sol'], explication: 'x-sol', transferts: ['t-sol'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-leviers',
      accompagnement: { nouveauxCas: ['v-classer', 'v-leviers'] },
      enonce: 'Lequel de ces moyens améliore les rendements ?',
      format: { kind: 'choix', choix: ['Utiliser des semences sélectionnées', 'Laisser les ravageurs', 'Brûler les champs chaque année', 'Cultiver sans eau en saison sèche'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'leviers', contexte: 'rendement' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les ravageurs détruisent les récoltes.' },
        { si: { choix: 2 }, texte: 'Les feux répétés appauvrissent le sol.' },
        { si: { choix: 3 }, texte: 'Sans irrigation, la saison sèche fait perdre la récolte.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Semences sélectionnées.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-pertes', 'v-classer'] },
      enonce: 'Classe chaque pratique selon le levier.',
      format: {
        kind: 'classement',
        elements: ['Irrigation', 'Grenier surélevé et aéré', 'Rotation maïs-arachide', 'Pisciculture'],
        categories: [{ id: 'rendement', label: 'Rendements' }, { id: 'pertes', label: 'Pertes après récolte' }, { id: 'sol', label: 'Préserver les sols' }, { id: 'diversifier', label: 'Diversifier' }],
        attendu: ['rendement', 'pertes', 'sol', 'diversifier'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer', contexte: 'pratiques' } },
      diagnostics: [{ si: { element: 1, categorie: 'rendement' }, hypotheses: ['pertes-ignorees'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'rendement' }, texte: 'Le grenier protège ce qui est déjà récolté.' },
        { si: { element: 0, categorie: 'pertes' }, texte: 'L’irrigation augmente la production.' },
        { si: { element: 2, categorie: 'rendement' }, texte: 'La rotation entretient la fertilité du sol.' },
        { si: { element: 3, categorie: 'rendement' }, texte: 'Élever du poisson diversifie l’alimentation.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Irrigation : rendements ; grenier : pertes ; rotation : sol ; pisciculture : diversifier.',
    },
    {
      id: 'q-pertes',
      accompagnement: { raisonnement: 'r-recolte', guidage: ['g-grenier'], nouveauxCas: ['v-sol', 'v-pertes'] },
      enonce: 'Une famille récolte assez de maïs, mais en manque en fin de saison car une partie moisit. Que lui conseiller d’abord ?',
      format: { kind: 'choix', choix: ['Bien sécher le maïs et le stocker dans un grenier aéré', 'Cultiver deux fois plus de champs', 'Le stocker humide dans un sac au sol', 'Ne rien changer'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'pertes', contexte: 'mais' } },
      indice: 'Le problème est-il la quantité produite ou ce qui est perdu ensuite ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pertes-ignorees'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La récolte suffit : le problème est la perte.' },
        { si: { choix: 2 }, texte: 'L’humidité favorise les moisissures.' },
        { si: { choix: 3 }, texte: 'Les pertes continueraient.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Réduire les pertes : séchage et stockage.',
    },
    {
      id: 'q-sol',
      accompagnement: { nouveauxCas: ['v-leviers', 'v-sol'] },
      enonce: 'Quelle pratique préserve la fertilité d’un sol ?',
      format: { kind: 'choix', choix: ['Alterner maïs et légumineuses (rotation)', 'Cultiver la même plante chaque année sans repos', 'Laisser le sol nu sur une pente', 'Brûler les résidus de récolte chaque saison'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sol', contexte: 'rotation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sol-epuise'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La monoculture sans repos épuise le sol.' },
        { si: { choix: 2 }, texte: 'Un sol nu en pente s’érode.' },
        { si: { choix: 3 }, texte: 'Les brûlis répétés appauvrissent le sol.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La rotation.',
    },

    // ─── Variantes ───
    {
      id: 'v-leviers',
      accompagnement: { nouveauxCas: ['v-classer', 'v-pertes'] },
      enonce: 'Ajouter un petit élevage de poules à une exploitation de manioc permet surtout de :',
      format: { kind: 'choix', choix: ['diversifier l’alimentation', 'réduire l’érosion', 'irriguer', 'sécher le manioc'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'leviers', contexte: 'elevage' } },
      retourJuste: 'Oui.',
      retourFaux: 'Diversifier.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-pertes', 'v-sol'] },
      enonce: 'Planter des arbres dans les champs (agroforesterie) relève du levier :',
      format: { kind: 'choix', choix: ['préserver les sols', 'réduire les pertes après récolte', 'diversifier par la pêche', 'aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer', contexte: 'agroforesterie' } },
      retourJuste: 'Oui.',
      retourFaux: 'Préserver les sols.',
    },
    {
      id: 'v-pertes',
      accompagnement: { nouveauxCas: ['v-sol', 'v-leviers'] },
      enonce: 'Transformer le manioc en gari aide à :',
      format: { kind: 'choix', choix: ['réduire les pertes en le conservant plus longtemps', 'augmenter les rendements au champ', 'irriguer', 'lutter contre l’érosion'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'pertes', contexte: 'gari' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pertes-ignorees'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Il se conserve mieux : moins de pertes.',
    },
    {
      id: 'v-sol',
      accompagnement: { nouveauxCas: ['v-leviers', 'v-classer'] },
      enonce: 'Laisser un champ se reposer quelques saisons s’appelle :',
      format: { kind: 'choix', choix: ['la jachère', 'l’irrigation', 'la pisciculture', 'le séchage'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sol', contexte: 'jachere' } },
      retourJuste: 'Oui.',
      retourFaux: 'La jachère.',
    },

    // ─── Transferts ───
    {
      id: 't-pertes',
      enonce: 'Un village du Nord produit autant de mil que le village voisin, mais manque de nourriture plus tôt dans l’année. Ses greniers sont au sol et mal fermés. Quelle explication ?',
      format: { kind: 'choix', choix: ['Plus de pertes après récolte (humidité, rongeurs, insectes)', 'Une production plus faible', 'Un sol plus fertile', 'Trop de pisciculture'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'pertes', contexte: 'greniers' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pertes-ignorees'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Même production, plus de pertes.',
    },
    {
      id: 't-sol',
      enonce: 'Un cultivateur constate que ses rendements de maïs baissent chaque année sur le même champ. Que lui proposer ?',
      format: { kind: 'choix', choix: ['Alterner avec des légumineuses ou mettre en jachère', 'Continuer le maïs sans repos', 'Brûler le champ plus souvent', 'Enlever les arbres autour'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sol', contexte: 'rendements' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sol-epuise'] }, { si: { choix: 2 }, hypotheses: ['sol-epuise'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sol épuisé : rotation ou jachère.',
    },

    // ─── Sondes ───
    {
      id: 's-pertes',
      enonce: 'Réduire les pertes après récolte améliore-t-il la couverture alimentaire ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'pertes-ignorees', pour: [{ choix: 1 }] },
      retourJuste: 'Oui, c’est ça.',
      retourFaux: 'Oui.',
    },
    {
      id: 's-sol',
      enonce: 'Cultiver la même plante chaque année sans repos :',
      format: { kind: 'choix', choix: ['épuise le sol', 'préserve le sol'], bonne: 0 },
      sonde: { hypothese: 'sol-epuise', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Épuise le sol.',
    },

    // ─── Appui ───
    {
      id: 'r-recolte',
      appui: 'raisonnement',
      enonce: 'La famille récolte-t-elle assez de maïs au départ ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pertes-ignorees'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’énoncé dit qu’elle récolte assez.' }],
      retourJuste: 'Exact : le problème vient après la récolte.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-grenier',
      appui: 'guidage',
      enonce: 'Contre les moisissures, il faut que le maïs stocké soit :',
      format: { kind: 'choix', choix: ['sec et à l’abri', 'humide'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pertes-ignorees'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’humidité favorise les moisissures.' }],
      retourJuste: 'Exact : sécher et bien stocker.',
      retourFaux: 'Sec et à l’abri.',
    },
  ],
};

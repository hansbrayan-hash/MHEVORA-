import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Échanges cellulaires, sous-chapitre « plasmolyse ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'osmose (séance précédente) et la structure de la cellule végétale (paroi, vacuole).
 */

export const SEANCE_SVT_PLASMOLYSE: Seance = {
  id: 'seance-svt-plasmolyse',
  titre: 'La plasmolyse',
  subjectId: 'svt',
  objectif: 'Expliquer la plasmolyse d’une cellule végétale placée en milieu hypertonique (sortie d’eau, vacuole rétractée, membrane décollée de la paroi) et l’interpréter au microscope.',
  objectifs: [
    'Situer paroi, membrane et vacuole.',
    'Prévoir la plasmolyse en milieu hypertonique.',
    'Décrire l’aspect d’une cellule plasmolysée.',
    'Savoir que le phénomène est réversible.',
  ],
  chapterId: 'echanges-cellulaires',
  notions: ['echanges-membranaires'],
  competencyId: 'svt.cellule.atp',
  sousChapitre: 'svt/echanges-cellulaires/plasmolyse',
  review: 'pending',
  variantes: {
    'q-structure': ['v-structure'],
    'q-milieu': ['v-milieu'],
    'q-aspect': ['v-aspect'],
    'q-reversible': ['v-reversible'],
  },
  limite: 'Cellules végétales (épiderme d’oignon) observées au microscope optique.',

  deroule: [
    { kind: 'explication', id: 'e-cellule' },
    { kind: 'question', id: 'q-structure' },
    { kind: 'question', id: 'q-milieu' },
    { kind: 'explication', id: 'e-observer' },
    { kind: 'question', id: 'q-aspect' },
    { kind: 'question', id: 'q-reversible' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-cellule',
      titre: 'Quand la cellule perd son eau',
      approches: [
        {
          titre: 'Cellule végétale en milieu hypertonique',
          texte: 'Tu sais que, par osmose, l’eau va vers le milieu hypertonique. Une cellule végétale a une PAROI rigide à l’extérieur, puis la MEMBRANE, et une grande VACUOLE pleine d’eau.\n\nPlacée dans un milieu HYPERTONIQUE (eau très salée ou sucrée), la cellule PERD de l’eau : la vacuole se RÉTRACTE et la membrane se DÉCOLLE de la paroi, qui garde sa forme. C’est la PLASMOLYSE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La paroi est une boîte rigide ; le « sac » intérieur se vide et se recroqueville.',
        },
      ],
      exemple: { enonce: 'Épiderme d’oignon dans du saccharose concentré.', etapes: ['Milieu hypertonique.', 'L’eau sort : plasmolyse.'] },
    },
    {
      id: 'e-observer',
      titre: 'Ce qu’on voit au microscope',
      approches: [
        {
          titre: 'Aspect et réversibilité',
          texte: 'Tu sais pourquoi l’eau sort. Au microscope, avec de l’oignon rouge (vacuole colorée) :\n• la vacuole colorée devient PLUS PETITE et plus foncée (le pigment est plus concentré) ;\n• la membrane se détache de la paroi par endroits ;\n• la paroi garde sa forme.\n\nSi l’on remet ensuite la cellule dans de l’eau distillée (hypotonique), l’eau rentre : c’est la DÉPLASMOLYSE. Le phénomène est RÉVERSIBLE tant que la cellule est vivante.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Vacuole plus petite et plus foncée, paroi intacte : plasmolyse.',
        },
      ],
      exemple: { enonce: 'Cellule plasmolysée remise dans l’eau distillée.', etapes: ['L’eau rentre.', 'La vacuole regonfle.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Milieu hypertonique → sortie d’eau → vacuole rétractée, membrane décollée de la paroi : plasmolyse.\nLa paroi ne bouge pas.\nRetour en milieu hypotonique : déplasmolyse (réversible).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Demande-toi d’abord : le milieu extérieur est-il plus concentré que la vacuole ?',
        },
      ],
      exemple: { enonce: 'Plante arrosée d’eau très salée.', etapes: ['Ses cellules se plasmolysent ; elle fane.'] },
    },
    {
      id: 'x-milieu',
      titre: 'Plasmolyse = milieu hypertonique',
      approches: [
        {
          titre: 'L’eau sort vers le plus concentré',
          texte: 'La plasmolyse exige une SORTIE d’eau. L’eau sort seulement si le milieu extérieur est PLUS concentré que la vacuole, donc hypertonique. Dans de l’eau pure (hypotonique), l’eau entre au contraire : pas de plasmolyse.',
        },
        {
          titre: 'Repère',
          texte: 'Dehors plus concentré ⇒ eau sort ⇒ plasmolyse.',
        },
      ],
      exemple: { enonce: 'Oignon dans l’eau du robinet.', etapes: ['Milieu hypotonique : pas de plasmolyse.'] },
    },
    {
      id: 'x-paroi',
      titre: 'La paroi reste en place',
      approches: [
        {
          titre: 'Seul l’intérieur se rétracte',
          texte: 'La paroi est rigide (cellulose) et perméable : elle ne se contracte pas et ne retient pas l’eau. Ce qui perd du volume, c’est la vacuole, entraînant la membrane qui se décolle de la paroi. Dire que « la paroi se rétracte » ou « la cellule éclate » décrit mal l’observation.',
        },
        {
          titre: 'Repère',
          texte: 'Paroi fixe, vacuole qui rétrécit.',
        },
      ],
      exemple: { enonce: 'Contour de la cellule plasmolysée.', etapes: ['Inchangé : c’est la paroi.'] },
    },
  ],

  hypotheses: [
    { id: 'milieu-plasmolyse', erreurId: 'svt.echanges.milieu-plasmolyse', libelle: 'tu as peut-être associé la plasmolyse à un milieu hypotonique au lieu d’hypertonique', sondes: ['s-milieu'], explication: 'x-milieu', transferts: ['t-milieu'] },
    { id: 'paroi-retractee', erreurId: 'svt.echanges.paroi-plasmolyse', libelle: 'tu penses peut-être que c’est la paroi qui se rétracte lors de la plasmolyse', sondes: ['s-aspect'], explication: 'x-paroi', transferts: ['t-aspect'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-structure',
      accompagnement: { nouveauxCas: ['v-milieu', 'v-structure'] },
      enonce: 'Range de l’extérieur vers l’intérieur les éléments d’une cellule végétale.',
      format: { kind: 'ordre', etapes: ['Paroi', 'Membrane', 'Cytoplasme', 'Vacuole'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'structure-cellule', contexte: 'vegetale' } },
      retourJuste: 'Oui.',
      retourFaux: 'Paroi, membrane, cytoplasme, vacuole.',
    },
    {
      id: 'q-milieu',
      accompagnement: { raisonnement: 'r-sortie', guidage: ['g-concentre'], nouveauxCas: ['v-aspect', 'v-milieu'] },
      enonce: 'Dans quel milieu une cellule d’oignon se plasmolyse-t-elle ?',
      format: { kind: 'choix', choix: ['Une solution de saccharose très concentrée', 'De l’eau distillée', 'Une solution isotonique', 'L’air'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-plasmolyse', contexte: 'oignon' } },
      indice: 'La plasmolyse est une perte d’eau : vers quel milieu l’eau sort-elle ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-plasmolyse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’eau distillée est hypotonique : l’eau entre dans la cellule.' },
        { si: { choix: 2 }, texte: 'Isotonique : pas de passage net d’eau.' },
        { si: { choix: 3 }, texte: 'L’osmose concerne deux milieux liquides.' },
      ],
      retourJuste: 'Oui : milieu hypertonique.',
      retourFaux: 'Milieu hypertonique : saccharose concentré.',
    },
    {
      id: 'q-aspect',
      accompagnement: { nouveauxCas: ['v-reversible', 'v-aspect'] },
      enonce: 'Au microscope, une cellule d’oignon rouge plasmolysée montre :',
      format: { kind: 'choix', choix: ['une vacuole plus petite et plus foncée, décollée de la paroi', 'une paroi rétrécie', 'une cellule éclatée', 'une vacuole plus grande et plus claire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'aspect-plasmolyse', contexte: 'microscope' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['paroi-retractee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La paroi est rigide : elle garde sa forme.' },
        { si: { choix: 2 }, texte: 'Une cellule végétale n’éclate pas, et ici elle perd de l’eau.' },
        { si: { choix: 3 }, texte: 'C’est l’aspect de la turgescence.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La vacuole rétrécit et fonce ; la paroi ne bouge pas.',
    },
    {
      id: 'q-reversible',
      accompagnement: { nouveauxCas: ['v-structure', 'v-reversible'] },
      enonce: 'Des cellules plasmolysées sont remises dans de l’eau distillée. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['L’eau rentre : déplasmolyse', 'Rien : la plasmolyse est définitive', 'Elles se plasmolysent davantage', 'Le pigment sort'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reversibilite', contexte: 'deplasmolyse' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['milieu-plasmolyse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Chez une cellule vivante, le phénomène est réversible.' },
        { si: { choix: 2 }, texte: 'L’eau distillée est hypotonique : l’eau entre.' },
        { si: { choix: 3 }, texte: 'La membrane retient le pigment.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Milieu hypotonique : l’eau rentre.',
    },

    // ─── Variantes ───
    {
      id: 'v-structure',
      accompagnement: { nouveauxCas: ['v-milieu', 'v-aspect'] },
      enonce: 'Quel élément de la cellule végétale est rigide et garde sa forme ?',
      format: { kind: 'choix', choix: ['La paroi', 'La vacuole', 'La membrane', 'Le cytoplasme'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'structure-cellule', contexte: 'paroi' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['paroi-retractee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La paroi (cellulose).',
    },
    {
      id: 'v-milieu',
      accompagnement: { nouveauxCas: ['v-aspect', 'v-reversible'] },
      enonce: 'Pendant la plasmolyse, l’eau :',
      format: { kind: 'choix', choix: ['sort de la vacuole', 'entre dans la vacuole', 'reste immobile', 'traverse sans changer la vacuole'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-plasmolyse', contexte: 'eau' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-plasmolyse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Elle sort.',
    },
    {
      id: 'v-aspect',
      accompagnement: { nouveauxCas: ['v-reversible', 'v-structure'] },
      enonce: 'Pourquoi la vacuole d’oignon rouge devient-elle plus foncée en se plasmolysant ?',
      format: { kind: 'choix', choix: ['Le pigment est plus concentré dans moins d’eau', 'Un nouveau pigment se forme', 'La paroi se colore', 'La lumière du microscope baisse'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'aspect-plasmolyse', contexte: 'couleur' } },
      retourJuste: 'Oui.',
      retourFaux: 'Même pigment, moins d’eau : plus foncé.',
    },
    {
      id: 'v-reversible',
      accompagnement: { nouveauxCas: ['v-structure', 'v-milieu'] },
      enonce: 'Le retour d’une cellule plasmolysée à l’état normal s’appelle :',
      format: { kind: 'choix', choix: ['la déplasmolyse', 'l’hémolyse', 'la fermentation', 'la diffusion'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reversibilite', contexte: 'nom' } },
      retourJuste: 'Oui.',
      retourFaux: 'Déplasmolyse.',
    },

    // ─── Transferts ───
    {
      id: 't-milieu',
      enonce: 'Un cultivateur arrose par erreur ses jeunes plants avec de l’eau de mer. Les plants fanent. Pourquoi ?',
      format: { kind: 'choix', choix: ['Le sol devient hypertonique : les cellules perdent leur eau (plasmolyse)', 'Le sel nourrit trop les plantes', 'L’eau de mer est hypotonique : les cellules éclatent', 'Le sel bouche les feuilles'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-plasmolyse', contexte: 'eau-de-mer' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['milieu-plasmolyse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Milieu hypertonique : plasmolyse.',
    },
    {
      id: 't-aspect',
      enonce: 'Un élève dessine une cellule plasmolysée avec un contour (paroi) deux fois plus petit qu’au départ. Que corriger ?',
      format: { kind: 'choix', choix: ['La paroi garde sa taille ; seule la vacuole rétrécit', 'Rien, c’est juste', 'Il faut la dessiner éclatée', 'Il faut agrandir la vacuole'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'aspect-plasmolyse', contexte: 'dessin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['paroi-retractee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Paroi intacte, vacuole rétractée.',
    },

    // ─── Sondes ───
    {
      id: 's-milieu',
      enonce: 'La plasmolyse se produit en milieu :',
      format: { kind: 'choix', choix: ['hypertonique', 'hypotonique'], bonne: 0 },
      sonde: { hypothese: 'milieu-plasmolyse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Hypertonique.',
    },
    {
      id: 's-aspect',
      enonce: 'Lors de la plasmolyse, la paroi :',
      format: { kind: 'choix', choix: ['garde sa forme', 'se rétracte'], bonne: 0 },
      sonde: { hypothese: 'paroi-retractee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle garde sa forme.',
    },

    // ─── Appui ───
    {
      id: 'r-sortie',
      appui: 'raisonnement',
      enonce: 'Pour que l’eau sorte de la vacuole, le milieu extérieur doit être :',
      format: { kind: 'choix', choix: ['plus concentré que la vacuole', 'moins concentré que la vacuole'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-plasmolyse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’eau va vers le plus concentré : moins concentré dehors, elle entrerait.' }],
      retourJuste: 'Exact : hypertonique.',
      retourFaux: 'Plus concentré.',
    },
    {
      id: 'g-concentre',
      appui: 'guidage',
      enonce: 'Une solution de saccharose très concentrée est-elle plus concentrée que la vacuole ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-plasmolyse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Très concentrée : plus de solutés que la vacuole.' }],
      retourJuste: 'Exact : l’eau sort, plasmolyse.',
      retourFaux: 'Oui.',
    },
  ],
};

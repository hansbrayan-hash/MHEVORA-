import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Échanges cellulaires, sous-chapitre « osmose ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la concentration d'une solution (sucre dissous dans l'eau) et la membrane cellulaire.
 */

export const SEANCE_SVT_OSMOSE: Seance = {
  id: 'seance-svt-osmose',
  titre: 'L’osmose',
  subjectId: 'svt',
  objectif: 'Définir l’osmose, nommer les milieux hypotonique, hypertonique et isotonique, et prévoir le sens du passage de l’eau à travers une membrane semi-perméable.',
  objectifs: [
    'Définir une membrane semi-perméable.',
    'Comparer deux milieux : hypotonique, hypertonique, isotonique.',
    'Prévoir le sens du passage de l’eau.',
    'Dire quand l’osmose s’arrête.',
  ],
  chapterId: 'echanges-cellulaires',
  notions: ['echanges-membranaires'],
  competencyId: 'svt.cellule.atp',
  sousChapitre: 'svt/echanges-cellulaires/osmose',
  review: 'pending',
  variantes: {
    'q-membrane': ['v-membrane'],
    'q-milieux': ['v-milieux'],
    'q-sens': ['v-sens'],
    'q-equilibre': ['v-equilibre'],
  },
  limite: 'Description qualitative ; la pression osmotique n’est pas calculée.',

  deroule: [
    { kind: 'explication', id: 'e-osmose' },
    { kind: 'question', id: 'q-membrane' },
    { kind: 'question', id: 'q-milieux' },
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'question', id: 'q-equilibre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-osmose',
      titre: 'L’eau traverse, le sucre non',
      approches: [
        {
          titre: 'Membrane et concentrations',
          texte: 'Tu sais qu’une solution sucrée est plus ou moins CONCENTRÉE selon la quantité de sucre dissous (le SOLUTÉ). La membrane d’une cellule est SEMI-PERMÉABLE : elle laisse passer l’eau mais retient la plupart des solutés.\n\nEntre deux milieux séparés par cette membrane :\n• le moins concentré en solutés est HYPOTONIQUE ;\n• le plus concentré est HYPERTONIQUE ;\n• deux milieux de même concentration sont ISOTONIQUES.',
        },
        {
          titre: 'Plus simplement',
          texte: '« Hypo » = moins (de solutés) ; « hyper » = plus ; « iso » = pareil.',
        },
      ],
      exemple: { enonce: 'Eau salée à 30 g/L et eau salée à 10 g/L.', etapes: ['30 g/L : hypertonique.', '10 g/L : hypotonique.'] },
    },
    {
      id: 'e-sens',
      titre: 'Le sens du passage de l’eau',
      approches: [
        {
          titre: 'Vers le plus concentré',
          texte: 'Tu sais comparer deux milieux. L’OSMOSE est le passage de l’EAU à travers une membrane semi-perméable, du milieu HYPOTONIQUE vers le milieu HYPERTONIQUE.\n\nL’eau « dilue » le milieu le plus concentré. Le passage continue jusqu’à ce que les deux milieux soient ISOTONIQUES : il n’y a plus de passage net d’eau.',
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est l’eau qui bouge, pas le sucre ; elle va là où il y a le plus de solutés.',
        },
      ],
      exemple: { enonce: 'Cellule à 9 g/L de sel dans de l’eau à 20 g/L.', etapes: ['Milieu extérieur hypertonique.', 'L’eau sort de la cellule.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Membrane semi-perméable : laisse passer l’eau, retient les solutés.\nOsmose : l’eau va du milieu hypotonique vers le milieu hypertonique.\nArrêt quand les milieux sont isotoniques.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Repère d’abord le milieu le plus concentré : l’eau va vers lui.',
        },
      ],
      exemple: { enonce: 'Deux milieux isotoniques.', etapes: ['Pas de passage net d’eau.'] },
    },
    {
      id: 'x-sens',
      titre: 'L’eau va vers le plus concentré',
      approches: [
        {
          titre: 'Ce n’est pas le soluté qui se déplace',
          texte: 'On pense souvent que « le sel sort » ou que l’eau va vers le milieu le moins concentré. Or la membrane retient les solutés : c’est l’EAU qui traverse, et elle va vers le milieu HYPERTONIQUE, celui qui a le plus de solutés, jusqu’à égaliser les concentrations.',
        },
        {
          titre: 'Repère',
          texte: 'L’eau « suit » les solutés.',
        },
      ],
      exemple: { enonce: 'Eau pure | eau sucrée.', etapes: ['L’eau passe vers l’eau sucrée.'] },
    },
    {
      id: 'x-milieux',
      titre: 'Hypo, hyper : on compare les solutés',
      approches: [
        {
          titre: 'Toujours par rapport à l’autre milieu',
          texte: 'Hypotonique et hypertonique ne décrivent pas un milieu seul : on compare DEUX milieux. Celui qui contient le plus de solutés est hypertonique PAR RAPPORT à l’autre. Inverser les deux mots inverse le sens prévu pour l’eau.',
        },
        {
          titre: 'Repère',
          texte: 'Hyper = plus de solutés.',
        },
      ],
      exemple: { enonce: 'Cellule (9 g/L) et eau pure.', etapes: ['L’eau pure est hypotonique par rapport à la cellule.'] },
    },
  ],

  hypotheses: [
    { id: 'sens-inverse', erreurId: 'svt.echanges.sens-osmose', libelle: 'tu penses peut-être que l’eau va vers le milieu le moins concentré, ou que ce sont les solutés qui traversent', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
    { id: 'hypo-hyper', erreurId: 'svt.echanges.hypo-hyper', libelle: 'tu as peut-être inversé hypotonique et hypertonique', sondes: ['s-milieux'], explication: 'x-milieux', transferts: ['t-milieux'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-membrane',
      accompagnement: { nouveauxCas: ['v-milieux', 'v-membrane'] },
      enonce: 'Une membrane semi-perméable :',
      format: { kind: 'choix', choix: ['laisse passer l’eau mais retient la plupart des solutés', 'laisse tout passer', 'ne laisse rien passer', 'laisse passer les solutés mais pas l’eau'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'membrane', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Elle trie : « semi » signifie à moitié.' },
        { si: { choix: 2 }, texte: 'L’eau, elle, traverse.' },
        { si: { choix: 3 }, texte: 'C’est l’inverse : l’eau passe, les solutés sont retenus.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Eau oui, solutés non.',
    },
    {
      id: 'q-milieux',
      accompagnement: { nouveauxCas: ['v-sens', 'v-milieux'] },
      enonce: 'Solution A : 5 g/L de sucre. Solution B : 50 g/L. Par rapport à B, A est :',
      format: { kind: 'choix', choix: ['hypotonique', 'hypertonique', 'isotonique', 'semi-perméable'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-milieux', contexte: 'sucre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypo-hyper'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'A contient MOINS de solutés : hypo.' },
        { si: { choix: 2 }, texte: 'Les concentrations sont différentes.' },
        { si: { choix: 3 }, texte: 'Ce mot décrit une membrane, pas une solution.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Moins de solutés : hypotonique.',
    },
    {
      id: 'q-sens',
      accompagnement: { raisonnement: 'r-concentre', guidage: ['g-eau'], nouveauxCas: ['v-equilibre', 'v-sens'] },
      enonce: 'Un tube fermé par une membrane semi-perméable contient de l’eau très sucrée ; il plonge dans de l’eau pure. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['L’eau pure entre dans le tube', 'Le sucre sort du tube', 'L’eau du tube sort', 'Rien ne bouge'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sens-eau', contexte: 'tube' } },
      indice: 'Quel milieu est le plus concentré ? L’eau va vers lui.',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }, { si: { choix: 2 }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La membrane retient le sucre : c’est l’eau qui bouge.' },
        { si: { choix: 2 }, texte: 'L’eau va vers le milieu le plus concentré, ici l’intérieur du tube.' },
        { si: { choix: 3 }, texte: 'Les concentrations diffèrent : l’osmose a lieu.' },
      ],
      retourJuste: 'Oui : le niveau monte dans le tube.',
      retourFaux: 'L’eau va vers l’eau sucrée : elle entre.',
    },
    {
      id: 'q-equilibre',
      accompagnement: { nouveauxCas: ['v-membrane', 'v-equilibre'] },
      enonce: 'Quand le passage net d’eau par osmose s’arrête-t-il ?',
      format: { kind: 'choix', choix: ['Quand les deux milieux sont isotoniques', 'Quand toute l’eau est passée', 'Après une minute', 'Jamais'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'equilibre', contexte: 'arret' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’eau passe jusqu’à égaliser les concentrations, pas jusqu’à épuisement.' },
        { si: { choix: 2 }, texte: 'Ce n’est pas une question de durée fixe.' },
        { si: { choix: 3 }, texte: 'À l’égalité des concentrations, il n’y a plus de passage net.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Milieux isotoniques : arrêt.',
    },

    // ─── Variantes ───
    {
      id: 'v-membrane',
      accompagnement: { nouveauxCas: ['v-milieux', 'v-sens'] },
      enonce: 'Lors de l’osmose, qu’est-ce qui traverse la membrane ?',
      format: { kind: 'choix', choix: ['L’eau', 'Le sucre', 'Le sel', 'Les protéines'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'membrane', contexte: 'eau' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }, { si: { choix: 2 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’eau.',
    },
    {
      id: 'v-milieux',
      accompagnement: { nouveauxCas: ['v-sens', 'v-equilibre'] },
      enonce: 'Le sang (9 g/L de sel) et une solution à 9 g/L de sel sont :',
      format: { kind: 'choix', choix: ['isotoniques', 'hypotoniques', 'hypertoniques', 'imperméables'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-milieux', contexte: 'serum' } },
      retourJuste: 'Oui : c’est le sérum physiologique.',
      retourFaux: 'Même concentration : isotoniques.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-equilibre', 'v-membrane'] },
      enonce: 'Une cellule (9 g/L) est placée dans de l’eau salée à 30 g/L. L’eau :',
      format: { kind: 'choix', choix: ['sort de la cellule', 'entre dans la cellule', 'ne bouge pas', 'devient du sel'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sens-eau', contexte: 'cellule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui : vers le milieu hypertonique.',
      retourFaux: 'Le dehors est plus concentré : l’eau sort.',
    },
    {
      id: 'v-equilibre',
      accompagnement: { nouveauxCas: ['v-membrane', 'v-milieux'] },
      enonce: 'Deux compartiments isotoniques sont séparés par une membrane semi-perméable. Y a-t-il un passage net d’eau ?',
      format: { kind: 'choix', choix: ['Non', 'Oui, de gauche à droite', 'Oui, de droite à gauche', 'Oui, du sel'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'equilibre', contexte: 'isotonique' } },
      retourJuste: 'Oui.',
      retourFaux: 'Isotoniques : pas de passage net.',
    },

    // ─── Transferts ───
    {
      id: 't-sens',
      enonce: 'Une ménagère sale des tranches de concombre ; quelques minutes plus tard, de l’eau apparaît dans l’assiette. D’où vient-elle ?',
      format: { kind: 'choix', choix: ['Des cellules du concombre, attirée vers le sel (milieu hypertonique)', 'Du sel qui fond', 'De l’air', 'Le sel entre dans les cellules et chasse l’eau par la paroi'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sens-eau', contexte: 'concombre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }, { si: { choix: 3 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’eau sort des cellules vers le milieu salé.',
    },
    {
      id: 't-milieux',
      enonce: 'On injecte à un malade une solution à 50 g/L de sel, alors que son sang est à 9 g/L. Par rapport au sang, cette solution est :',
      format: { kind: 'choix', choix: ['hypertonique (danger pour les globules rouges)', 'hypotonique', 'isotonique', 'neutre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-milieux', contexte: 'perfusion' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypo-hyper'] }],
      retourJuste: 'Oui : on utilise une solution isotonique, à 9 g/L.',
      retourFaux: 'Plus de solutés : hypertonique.',
    },

    // ─── Sondes ───
    {
      id: 's-sens',
      enonce: 'Par osmose, l’eau va vers le milieu :',
      format: { kind: 'choix', choix: ['le plus concentré en solutés', 'le moins concentré'], bonne: 0 },
      sonde: { hypothese: 'sens-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le plus concentré.',
    },
    {
      id: 's-milieux',
      enonce: 'Le milieu le plus riche en solutés est dit :',
      format: { kind: 'choix', choix: ['hypertonique', 'hypotonique'], bonne: 0 },
      sonde: { hypothese: 'hypo-hyper', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Hypertonique.',
    },

    // ─── Appui ───
    {
      id: 'r-concentre',
      appui: 'raisonnement',
      enonce: 'Dans l’expérience du tube, quel milieu est hypertonique ?',
      format: { kind: 'choix', choix: ['L’eau sucrée du tube', 'L’eau pure'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypo-hyper'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’eau pure ne contient pas de sucre : elle est hypotonique.' }],
      retourJuste: 'Exact.',
      retourFaux: 'L’eau sucrée.',
    },
    {
      id: 'g-eau',
      appui: 'guidage',
      enonce: 'L’eau va vers le milieu hypertonique. Elle va donc :',
      format: { kind: 'choix', choix: ['dans le tube', 'hors du tube'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le tube contient l’eau sucrée, le milieu hypertonique.' }],
      retourJuste: 'Exact : l’eau pure entre.',
      retourFaux: 'Dans le tube.',
    },
  ],
};

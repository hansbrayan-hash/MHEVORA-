import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Stéréochimie, sous-chapitre « configuration Z/E ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : conformation et configuration (séance précédente).
 */

export const SEANCE_CHIMIE_STEREO_ZE: Seance = {
  id: 'seance-chimie-stereo-ze',
  titre: 'L’isomérie Z/E',
  subjectId: 'chimie',
  objectif: 'Savoir qu’une double liaison C=C bloque la rotation, reconnaître quand une isomérie Z/E existe (chaque carbone porte deux groupes différents) et distinguer Z (même côté) et E (côtés opposés).',
  objectifs: [
    'Savoir que la double liaison C=C bloque la rotation.',
    'Reconnaître la condition d’existence de l’isomérie Z/E.',
    'Distinguer l’isomère Z de l’isomère E.',
    'Savoir que Z et E sont deux espèces chimiques différentes.',
  ],
  chapterId: 'stereochimie',
  notions: ['stereo'],
  competencyId: 'chimie.stereo.identifier',
  sousChapitre: 'chimie/stereochimie/configuration-z-e',
  review: 'pending',
  variantes: {
    'q-condition': ['v-condition'],
    'q-ze': ['v-ze'],
    'q-blocage': ['v-blocage'],
    'q-especes': ['v-especes'],
  },
  limite: 'Les groupes comparés sont simples (H, CH₃, Cl…) ; les règles de priorité complètes (Cahn-Ingold-Prelog) se voient sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-double' },
    { kind: 'question', id: 'q-blocage' },
    { kind: 'question', id: 'q-condition' },
    { kind: 'explication', id: 'e-ze' },
    { kind: 'question', id: 'q-ze' },
    { kind: 'question', id: 'q-especes' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-double',
      titre: 'La double liaison bloque la rotation',
      approches: [
        {
          titre: 'Une condition à vérifier',
          texte: 'Tu sais qu’autour d’une liaison simple, la rotation est libre (conformations). Autour d’une double liaison C=C, au contraire, la rotation est BLOQUÉE. Les groupes portés par les deux carbones restent figés de part et d’autre.\n\nIl existe alors deux configurations différentes SI ET SEULEMENT SI chacun des deux carbones de la double liaison porte DEUX groupes DIFFÉRENTS.\n\nSi l’un des carbones porte deux groupes identiques (par exemple deux H), il n’y a pas d’isomérie Z/E.',
        },
        {
          titre: 'Plus simplement',
          texte: 'But-2-ène CH₃–CH=CH–CH₃ : chaque carbone porte H et CH₃ (différents) → isomérie Z/E.\nPropène CH₂=CH–CH₃ : le premier carbone porte deux H → pas d’isomérie Z/E.',
        },
      ],
      exemple: { enonce: '2-méthylpropène (CH₃)₂C=CH₂ : isomérie Z/E ?', etapes: ['Le premier carbone porte deux CH₃ identiques.', 'Pas d’isomérie Z/E.'] },
    },
    {
      id: 'e-ze',
      titre: 'Z ou E',
      approches: [
        {
          titre: 'Même côté ou côtés opposés',
          texte: 'Tu sais quand l’isomérie Z/E existe. Sur chaque carbone, on repère le groupe prioritaire (ici, simplement le plus « gros », par exemple CH₃ plutôt que H, Cl plutôt que H).\n• Z (de l’allemand zusammen, « ensemble ») : les deux groupes prioritaires sont du MÊME CÔTÉ de la double liaison ;\n• E (entgegen, « opposé ») : ils sont de part et d’autre.\n\nZ et E sont deux espèces chimiques DIFFÉRENTES, avec des températures de fusion et d’ébullition différentes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Z = « Zut, du même côté ». E = « Écartés ».\n\n(Z)-but-2-ène : les deux CH₃ du même côté.',
        },
      ],
      exemple: { enonce: 'ClCH=CHCl avec les deux Cl de part et d’autre.', etapes: ['Groupes prioritaires : Cl et Cl.', 'Côtés opposés : isomère E.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'C=C : rotation bloquée.\nIsomérie Z/E si chaque carbone de C=C porte deux groupes différents.\nZ : groupes prioritaires du même côté ; E : opposés.\nZ et E : deux espèces différentes (configurations).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Regarde d’abord chaque carbone séparément : deux groupes identiques sur l’un d’eux suffisent à exclure Z/E.',
        },
      ],
      exemple: { enonce: 'Éthène CH₂=CH₂.', etapes: ['Deux H sur chaque carbone.', 'Pas de Z/E.'] },
    },
    {
      id: 'x-condition',
      titre: 'Deux groupes différents sur CHAQUE carbone',
      approches: [
        {
          titre: 'Une double liaison ne suffit pas',
          texte: 'Toute molécule avec une double liaison C=C n’a pas forcément d’isomères Z/E. Si un carbone porte deux groupes identiques, échanger « dessus » et « dessous » redonne la même molécule. Il faut deux groupes différents sur le premier carbone ET deux groupes différents sur le second.',
        },
        {
          titre: 'Exemple',
          texte: 'Propène CH₂=CH–CH₃ : le carbone CH₂ porte deux H. Pas de Z/E.',
        },
      ],
      exemple: { enonce: 'But-1-ène CH₂=CH–CH₂–CH₃.', etapes: ['CH₂ porte deux H.', 'Pas de Z/E.'] },
    },
    {
      id: 'x-ze',
      titre: 'Z = ensemble',
      approches: [
        {
          titre: 'Ne pas inverser',
          texte: 'Z vient de l’allemand « zusammen » (ensemble) : les groupes prioritaires sont du même côté. E vient de « entgegen » (opposé) : ils sont de part et d’autre de la double liaison.',
        },
        {
          titre: 'Repère',
          texte: 'Z comme « Zéro écart ».',
        },
      ],
      exemple: { enonce: 'Les deux CH₃ du but-2-ène en haut.', etapes: ['Même côté : Z.'] },
    },
  ],

  hypotheses: [
    { id: 'toute-double', erreurId: 'chimie.stereochimie.ze-toute-double-liaison', libelle: 'tu penses peut-être que toute double liaison C=C donne une isomérie Z/E', sondes: ['s-condition'], explication: 'x-condition', transferts: ['t-condition'] },
    { id: 'ze-inverses', erreurId: 'chimie.stereochimie.z-e-inverses', libelle: 'tu as peut-être inversé Z (même côté) et E (côtés opposés)', sondes: ['s-ze'], explication: 'x-ze', transferts: ['t-ze'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-blocage',
      accompagnement: { nouveauxCas: ['v-condition', 'v-blocage'] },
      enonce: 'Pourquoi le (Z)-but-2-ène ne se transforme-t-il pas spontanément en (E)-but-2-ène ?',
      format: { kind: 'choix', choix: ['La double liaison C=C bloque la rotation', 'Il est trop lourd', 'Ils n’ont pas la même formule brute', 'Il ne contient pas d’hydrogène'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'rotation-bloquee', contexte: 'butene' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La masse n’a pas d’effet : c’est la double liaison qui empêche de tourner.' },
        { si: { choix: 2 }, texte: 'Z et E ont la même formule brute C₄H₈.' },
        { si: { choix: 3 }, texte: 'Le but-2-ène contient des H ; la raison est la rotation bloquée.' },
      ],
      retourJuste: 'Oui : passer de Z à E exigerait de rompre une liaison.',
      retourFaux: 'La double liaison bloque la rotation : il faudrait rompre une liaison.',
    },
    {
      id: 'q-condition',
      accompagnement: { raisonnement: 'r-condition', guidage: ['g-carbone'], nouveauxCas: ['v-ze', 'v-condition'] },
      enonce: 'Laquelle de ces molécules présente une isomérie Z/E ?',
      format: { kind: 'choix', choix: ['But-2-ène CH₃–CH=CH–CH₃', 'Propène CH₂=CH–CH₃', 'Éthène CH₂=CH₂', '2-méthylpropène (CH₃)₂C=CH₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-ze', contexte: 'quatre-alcenes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['toute-double'] }, { si: { choix: 3 }, hypotheses: ['toute-double'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Dans le propène, le carbone CH₂ porte deux H identiques : pas de Z/E.' },
        { si: { choix: 2 }, texte: 'L’éthène porte deux H sur chaque carbone.' },
        { si: { choix: 3 }, texte: 'Un carbone porte deux CH₃ identiques, l’autre deux H : pas de Z/E.' },
      ],
      retourJuste: 'Oui : chaque carbone porte H et CH₃.',
      retourFaux: 'Seul le but-2-ène a, sur chaque carbone de C=C, deux groupes différents (H et CH₃).',
    },
    {
      id: 'q-ze',
      accompagnement: { nouveauxCas: ['v-especes', 'v-ze'] },
      enonce: 'Range chaque isomère du but-2-ène.',
      format: {
        kind: 'classement',
        elements: ['Les deux CH₃ du même côté de la double liaison', 'Les deux CH₃ de part et d’autre', 'Les deux H du même côté'],
        categories: [{ id: 'z', label: 'Z' }, { id: 'e', label: 'E' }],
        attendu: ['z', 'e', 'z'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-ze', contexte: 'butene' } },
      diagnostics: [{ si: { element: 0, categorie: 'e' }, hypotheses: ['ze-inverses'] }, { si: { element: 1, categorie: 'z' }, hypotheses: ['ze-inverses'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'e' }, texte: 'Z = zusammen, « ensemble » : groupes prioritaires du même côté.' },
        { si: { element: 1, categorie: 'z' }, texte: 'De part et d’autre : E (entgegen, « opposé »).' },
        { si: { element: 2, categorie: 'e' }, texte: 'Si les deux H sont du même côté, les deux CH₃ le sont aussi : Z.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'CH₃ du même côté : Z. De part et d’autre : E.',
    },
    {
      id: 'q-especes',
      accompagnement: { nouveauxCas: ['v-blocage', 'v-especes'] },
      enonce: 'Le (Z)-but-2-ène bout à 4 °C. Le (E)-but-2-ène bout :',
      format: { kind: 'choix', choix: ['à une température différente (environ 1 °C)', 'exactement à 4 °C', 'il ne bout pas', 'à 100 °C'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'especes-differentes', contexte: 'ebullition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Z et E sont deux espèces différentes : leurs propriétés physiques diffèrent.' },
        { si: { choix: 2 }, texte: 'C’est un gaz à température ambiante, il bout donc à basse température.' },
        { si: { choix: 3 }, texte: '100 °C est la température d’ébullition de l’eau.' },
      ],
      retourJuste: 'Oui : deux espèces, deux températures d’ébullition.',
      retourFaux: 'Z et E sont des espèces différentes : leurs températures d’ébullition diffèrent.',
    },

    // ─── Variantes ───
    {
      id: 'v-blocage',
      accompagnement: { nouveauxCas: ['v-condition', 'v-ze'] },
      enonce: 'Autour de quelle liaison la rotation est-elle libre ?',
      format: { kind: 'choix', choix: ['Simple C–C', 'Double C=C', 'Les deux', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'rotation-bloquee', contexte: 'comparaison' } },
      retourJuste: 'Oui.',
      retourFaux: 'Libre autour d’une simple liaison, bloquée autour d’une double.',
    },
    {
      id: 'v-condition',
      accompagnement: { nouveauxCas: ['v-ze', 't-condition'] },
      enonce: 'Le but-1-ène CH₂=CH–CH₂–CH₃ présente-t-il une isomérie Z/E ?',
      format: { kind: 'choix', choix: ['Non, le carbone CH₂ porte deux H', 'Oui, il a une double liaison', 'Oui, il a quatre carbones', 'Oui, comme le but-2-ène'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-ze', contexte: 'butene-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['toute-double'] }, { si: { choix: 3 }, hypotheses: ['toute-double'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le carbone CH₂= porte deux H identiques : pas de Z/E.',
    },
    {
      id: 'v-ze',
      accompagnement: { nouveauxCas: ['v-especes', 'v-blocage'] },
      enonce: 'ClCH=CHCl avec les deux atomes de chlore du même côté de la double liaison. C’est l’isomère :',
      format: { kind: 'choix', choix: ['Z', 'E', 'Ni Z ni E', 'Les deux'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-ze', contexte: 'dichloroethene' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ze-inverses'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Même côté : Z.',
    },
    {
      id: 'v-especes',
      accompagnement: { nouveauxCas: ['v-blocage', 'v-condition'] },
      enonce: 'L’acide maléique (Z) et l’acide fumarique (E) ont la même formule. Ce sont :',
      format: { kind: 'choix', choix: ['deux espèces chimiques différentes', 'la même espèce', 'deux conformations', 'des noms différents d’un même flacon'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'especes-differentes', contexte: 'maleique' } },
      retourJuste: 'Oui : deux configurations différentes.',
      retourFaux: 'Z et E sont deux espèces différentes, aux propriétés différentes.',
    },

    // ─── Transferts ───
    {
      id: 't-condition',
      enonce: 'Le pent-2-ène CH₃–CH=CH–CH₂–CH₃ présente-t-il une isomérie Z/E ?',
      format: { kind: 'choix', choix: ['Oui', 'Non, un seul carbone est substitué', 'Non, il a 5 carbones', 'Non, toute molécule à double liaison en a'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-ze', contexte: 'pentene' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['toute-double'] }],
      retourJuste: 'Oui : H/CH₃ d’un côté, H/C₂H₅ de l’autre.',
      retourFaux: 'Premier carbone : H et CH₃ ; second : H et C₂H₅. Groupes différents : Z/E existe.',
    },
    {
      id: 't-ze',
      enonce: 'Dans le rétinal (molécule de la vision), une double liaison passe de la forme Z à la forme E sous l’effet de la lumière. Les deux groupes de part et d’autre de cette double liaison sont alors :',
      format: { kind: 'choix', choix: ['de part et d’autre (opposés)', 'du même côté', 'superposés', 'détachés de la molécule'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-ze', contexte: 'retinal' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ze-inverses'] }],
      retourJuste: 'Oui : E = opposés.',
      retourFaux: 'Forme E : groupes prioritaires de part et d’autre.',
    },

    // ─── Sondes ───
    {
      id: 's-condition',
      enonce: 'Le propène CH₂=CH–CH₃ a-t-il des isomères Z/E ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'toute-double', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il n’en a pas.',
      retourFaux: 'Non : CH₂ porte deux H.',
    },
    {
      id: 's-ze',
      enonce: 'Dans l’isomère Z, les groupes prioritaires sont :',
      format: { kind: 'choix', choix: ['du même côté', 'de part et d’autre'], bonne: 0 },
      sonde: { hypothese: 'ze-inverses', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Du même côté.',
    },

    // ─── Appui ───
    {
      id: 'r-condition',
      appui: 'raisonnement',
      enonce: 'Pour savoir si une isomérie Z/E existe, que faut-il vérifier ?',
      format: { kind: 'choix', choix: ['Que chaque carbone de C=C porte deux groupes différents', 'Qu’il y a une double liaison, cela suffit', 'Qu’il y a au moins 4 carbones', 'Qu’il y a un atome d’oxygène'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['toute-double'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La double liaison est nécessaire, mais pas suffisante : le propène en a une et n’a pas de Z/E.' },
        { si: { choix: 2 }, texte: 'Le nombre de carbones ne décide pas : le but-1-ène en a 4 et n’a pas de Z/E.' },
        { si: { choix: 3 }, texte: 'L’oxygène n’intervient pas dans cette condition.' },
      ],
      retourJuste: 'Exact : on examine chaque carbone de la double liaison.',
      retourFaux: 'On vérifie que CHAQUE carbone de C=C porte deux groupes différents.',
    },
    {
      id: 'g-carbone',
      appui: 'guidage',
      enonce: 'Dans le propène CH₂=CH–CH₃, que porte le carbone CH₂= ?',
      format: { kind: 'choix', choix: ['Deux H identiques', 'Un H et un CH₃', 'Deux CH₃'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'H et CH₃, c’est l’autre carbone (=CH–CH₃).' },
        { si: { choix: 2 }, texte: 'CH₂ signifie deux atomes d’hydrogène.' },
      ],
      retourJuste: 'Exact : deux groupes identiques, donc pas de Z/E. Seul le but-2-ène convient.',
      retourFaux: 'CH₂= porte deux H : pas de Z/E. Seul le but-2-ène convient.',
    },
  ],
};

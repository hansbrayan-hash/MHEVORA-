import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Stéréochimie, sous-chapitre « conformations ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la projection de Newman (séance précédente).
 */

export const SEANCE_CHIMIE_STEREO_CONFORMATIONS: Seance = {
  id: 'seance-chimie-stereo-conformations',
  titre: 'Les conformations',
  subjectId: 'chimie',
  objectif: 'Savoir qu’une conformation s’obtient par rotation autour d’une liaison simple, sans rompre de liaison, et que la conformation décalée de l’éthane est plus stable que l’éclipsée.',
  objectifs: [
    'Définir une conformation : rotation autour d’une liaison simple.',
    'Savoir que deux conformations sont la même molécule.',
    'Distinguer conformations décalée et éclipsée en Newman.',
    'Savoir que la conformation décalée est la plus stable.',
  ],
  chapterId: 'stereochimie',
  notions: ['stereo'],
  competencyId: 'chimie.stereo.identifier',
  sousChapitre: 'chimie/stereochimie/conformations',
  review: 'pending',
  variantes: {
    'q-meme': ['v-meme'],
    'q-stable': ['v-stable'],
    'q-angle': ['v-angle'],
    'q-tri': ['v-tri'],
  },
  limite: 'Conformations de l’éthane et des chaînes simples ; les cycles se voient en lecture.',

  deroule: [
    { kind: 'explication', id: 'e-conformation' },
    { kind: 'question', id: 'q-meme' },
    { kind: 'question', id: 'q-tri' },
    { kind: 'explication', id: 'e-stabilite' },
    { kind: 'question', id: 'q-stable' },
    { kind: 'question', id: 'q-angle' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-conformation',
      titre: 'Tourner sans casser',
      approches: [
        {
          titre: 'Rotation autour d’une liaison simple',
          texte: 'Tu sais lire une projection de Newman. Autour d’une liaison SIMPLE C–C, les deux moitiés de la molécule peuvent tourner librement, comme deux roues sur un même axe. Chaque disposition obtenue s’appelle une CONFORMATION.\n\nOn passe d’une conformation à l’autre SANS rompre de liaison : c’est toujours la MÊME molécule, la même espèce chimique. Ce ne sont pas des isomères.\n\nAu contraire, changer une CONFIGURATION oblige à rompre des liaisons.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Tourner ton poignet ne te transforme pas en une autre personne : c’est une conformation.\n\nDans l’éthane CH₃–CH₃, les deux groupes CH₃ tournent sans cesse l’un par rapport à l’autre.',
        },
      ],
      exemple: { enonce: 'On fait tourner un CH₃ de l’éthane de 60°.', etapes: ['Aucune liaison rompue.', 'Nouvelle conformation de la même molécule.'] },
    },
    {
      id: 'e-stabilite',
      titre: 'Décalée ou éclipsée',
      approches: [
        {
          titre: 'Deux conformations particulières',
          texte: 'Tu sais que la rotation donne des conformations. En Newman, pour l’éthane :\n• ÉCLIPSÉE : les H de derrière sont cachés derrière ceux de devant (angle 0°) ;\n• DÉCALÉE : les H de derrière sont entre ceux de devant (décalage de 60°).\n\nDans la conformation éclipsée, les liaisons (et leurs électrons) sont face à face et se repoussent : elle est moins stable. La conformation DÉCALÉE est la PLUS STABLE, donc la plus fréquente.\n\nOn passe de l’une à l’autre en tournant de 60°.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Éclipsée : tout le monde se gêne. Décalée : chacun a sa place.\n\nUn tour complet (360°) fait passer 3 fois par chaque conformation.',
        },
      ],
      exemple: { enonce: 'Éthane en conformation éclipsée. Rotation de 60°.', etapes: ['On obtient la conformation décalée.', 'Plus stable.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Conformation : rotation autour d’une liaison simple, sans rupture.\nDeux conformations = la même molécule.\nÉthane : décalée (plus stable) et éclipsée, séparées de 60°.\nConfiguration : ne change qu’en rompant des liaisons.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Si tu peux passer d’une forme à l’autre en tournant un modèle sans démonter, ce sont des conformations.',
        },
      ],
      exemple: { enonce: 'Rotation autour d’une double liaison C=C ?', etapes: ['Impossible sans rompre une liaison : pas une conformation.'] },
    },
    {
      id: 'x-meme',
      titre: 'Même molécule, autre posture',
      approches: [
        {
          titre: 'Pas des isomères',
          texte: 'Des isomères sont des espèces chimiques DIFFÉRENTES. Deux conformations, elles, se transforment l’une en l’autre en permanence à température ordinaire, sans rupture de liaison : on ne peut pas les séparer. C’est la même espèce, dans deux « postures ».',
        },
        {
          titre: 'Image',
          texte: 'Une personne assise ou debout reste la même personne.',
        },
      ],
      exemple: { enonce: 'Éthane décalé et éthane éclipsé.', etapes: ['Même molécule.'] },
    },
    {
      id: 'x-stable',
      titre: 'La décalée est la plus stable',
      approches: [
        {
          titre: 'Les liaisons se repoussent',
          texte: 'Dans la conformation éclipsée, chaque liaison C–H de devant est juste en face d’une liaison C–H de derrière : leurs électrons se repoussent. En décalée, elles sont le plus loin possible les unes des autres : l’énergie est plus basse, la molécule plus stable.',
        },
        {
          titre: 'Repère',
          texte: 'Plus les groupes sont éloignés, plus c’est stable.',
        },
      ],
      exemple: { enonce: 'Butane : les deux CH₃ opposés (décalée anti).', etapes: ['Conformation la plus stable.'] },
    },
  ],

  hypotheses: [
    { id: 'conformations-isomeres', erreurId: 'chimie.stereochimie.conformations-isomeres', libelle: 'tu penses peut-être que deux conformations sont deux molécules différentes', sondes: ['s-meme'], explication: 'x-meme', transferts: ['t-meme'] },
    { id: 'eclipsee-stable', erreurId: 'chimie.stereochimie.eclipsee-plus-stable', libelle: 'tu penses peut-être que la conformation éclipsée est la plus stable', sondes: ['s-stable'], explication: 'x-stable', transferts: ['t-stable'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-meme',
      accompagnement: { nouveauxCas: ['v-tri', 'v-meme'] },
      enonce: 'L’éthane décalé et l’éthane éclipsé sont :',
      format: { kind: 'choix', choix: ['deux conformations de la même molécule', 'deux isomères différents', 'deux molécules de formules différentes', 'deux énantiomères'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'definir-conformation', contexte: 'ethane' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conformations-isomeres'] }, { si: { choix: 3 }, hypotheses: ['conformations-isomeres'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'On passe de l’un à l’autre par simple rotation, sans rompre de liaison : c’est la même espèce chimique.' },
        { si: { choix: 2 }, texte: 'La formule ne change pas : C₂H₆ dans les deux cas.' },
        { si: { choix: 3 }, texte: 'Des énantiomères ne se transforment pas l’un en l’autre par rotation ; ici, si.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Rotation sans rupture de liaison : deux conformations de la même molécule.',
    },
    {
      id: 'q-tri',
      accompagnement: { nouveauxCas: ['v-stable', 'v-tri'] },
      enonce: 'Range chaque transformation : changement de conformation ou de configuration ?',
      format: {
        kind: 'classement',
        elements: ['Rotation autour d’une liaison simple C–C', 'Passage de Z à E autour d’une double liaison C=C', 'Rotation d’un groupe CH₃ sur lui-même'],
        categories: [{ id: 'conf', label: 'Conformation' }, { id: 'config', label: 'Configuration' }],
        attendu: ['conf', 'config', 'conf'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conformation-configuration', contexte: 'trois-cas' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'config' }, texte: 'Autour d’une liaison simple, on tourne sans rien casser : conformation.' },
        { si: { element: 1, categorie: 'conf' }, texte: 'La double liaison bloque la rotation : passer de Z à E exige de rompre une liaison. C’est une configuration.' },
        { si: { element: 2, categorie: 'config' }, texte: 'Un CH₃ tourne autour de sa liaison simple : conformation.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Rotation autour d’une simple liaison : conformation. Changer Z/E : configuration (liaison à rompre).',
    },
    {
      id: 'q-stable',
      accompagnement: { raisonnement: 'r-stable', guidage: ['g-gene'], nouveauxCas: ['v-angle', 'v-stable'] },
      enonce: 'Quelle conformation de l’éthane est la plus stable ?',
      format: { kind: 'choix', choix: ['La décalée', 'L’éclipsée', 'Elles sont aussi stables', 'Aucune, l’éthane ne tourne pas'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'stabilite-conformation', contexte: 'ethane' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eclipsee-stable'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En éclipsée, les liaisons sont face à face et se repoussent : c’est la moins stable.' },
        { si: { choix: 2 }, texte: 'La répulsion entre liaisons n’est pas la même : la décalée est plus stable.' },
        { si: { choix: 3 }, texte: 'La liaison C–C est simple : la rotation est libre.' },
      ],
      retourJuste: 'Oui : les liaisons sont le plus éloignées possible.',
      retourFaux: 'La décalée : les liaisons C–H sont le plus éloignées, moins de répulsion.',
    },
    {
      id: 'q-angle',
      accompagnement: { nouveauxCas: ['v-meme', 'v-angle'] },
      enonce: 'De quel angle, au minimum, faut-il tourner un groupe CH₃ de l’éthane pour passer de la conformation éclipsée à la décalée, en degrés ?',
      format: { kind: 'nombre', attendu: '60' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle-newman', contexte: 'eclipsee-decalee' } },
      indice: 'Les trois H d’un carbone sont espacés de 120° en Newman ; la décalée est à mi-chemin.',
      pourquoiFaux: [
        { si: { valeur: '120' }, texte: '120° ramène à une autre conformation éclipsée. La décalée est à mi-chemin : 60°.' },
        { si: { valeur: '180' }, texte: '180° mène bien à une conformation décalée, mais ce n’est pas le plus petit angle : 60° suffit.' },
      ],
      retourJuste: 'Oui : 60°.',
      retourFaux: 'Les H sont espacés de 120° ; la décalée est à mi-chemin : 60°.',
    },

    // ─── Variantes ───
    {
      id: 'v-meme',
      accompagnement: { nouveauxCas: ['v-tri', 't-meme'] },
      enonce: 'Peut-on séparer, dans un flacon, l’éthane décalé de l’éthane éclipsé ?',
      format: { kind: 'choix', choix: ['Non, ils se transforment sans cesse l’un en l’autre', 'Oui, par distillation', 'Oui, ce sont deux espèces différentes', 'Oui, avec un aimant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'definir-conformation', contexte: 'flacon' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conformations-isomeres'] }, { si: { choix: 2 }, hypotheses: ['conformations-isomeres'] }],
      retourJuste: 'Oui : même espèce.',
      retourFaux: 'La rotation est libre et permanente : impossible de les séparer, c’est la même espèce.',
    },
    {
      id: 'v-tri',
      accompagnement: { nouveauxCas: ['v-stable', 'v-angle'] },
      enonce: 'Pour passer d’une conformation à une autre, il faut :',
      format: { kind: 'choix', choix: ['tourner autour d’une liaison simple, sans rien rompre', 'rompre une liaison', 'ajouter un atome', 'chauffer jusqu’à décomposition'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conformation-configuration', contexte: 'definition' } },
      retourJuste: 'Oui.',
      retourFaux: 'Une simple rotation autour d’une liaison simple suffit.',
    },
    {
      id: 'v-stable',
      accompagnement: { nouveauxCas: ['v-angle', 'v-meme'] },
      enonce: 'À température ordinaire, l’éthane se trouve le plus souvent dans quelle conformation ?',
      format: { kind: 'choix', choix: ['Décalée', 'Éclipsée', 'Aucune en particulier', 'Plane'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'stabilite-conformation', contexte: 'frequence' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eclipsee-stable'] }],
      retourJuste: 'Oui : la plus stable est la plus fréquente.',
      retourFaux: 'La décalée, la plus stable, est la plus fréquente.',
    },
    {
      id: 'v-angle',
      accompagnement: { nouveauxCas: ['v-meme', 'v-tri'] },
      enonce: 'En partant de la conformation décalée, de combien de degrés (au minimum) faut-il tourner pour retrouver une conformation décalée ?',
      format: { kind: 'nombre', attendu: '120' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle-newman', contexte: 'decalee-decalee' } },
      retourJuste: 'Oui : 60° vers éclipsée, puis 60° vers décalée.',
      retourFaux: '60° (vers éclipsée) + 60° (vers décalée) = 120°.',
    },

    // ─── Transferts ───
    {
      id: 't-meme',
      enonce: 'Un élève construit un modèle du butane, puis fait tourner une moitié autour de la liaison centrale. A-t-il obtenu un isomère du butane ?',
      format: { kind: 'choix', choix: ['Non, une autre conformation du même butane', 'Oui, un isomère de position', 'Oui, un énantiomère', 'Oui, le 2-méthylpropane'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'definir-conformation', contexte: 'butane' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conformations-isomeres'] }, { si: { choix: 2 }, hypotheses: ['conformations-isomeres'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Une rotation sans rupture donne une autre conformation, pas un isomère.',
    },
    {
      id: 't-stable',
      enonce: 'Dans le butane CH₃–CH₂–CH₂–CH₃, vu selon la liaison centrale, quelle conformation est la plus stable ?',
      format: { kind: 'choix', choix: ['Décalée, avec les deux CH₃ opposés', 'Éclipsée, avec les deux CH₃ face à face', 'Éclipsée quelconque', 'Toutes se valent'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'stabilite-conformation', contexte: 'butane' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eclipsee-stable'] }, { si: { choix: 2 }, hypotheses: ['eclipsee-stable'] }],
      retourJuste: 'Oui : les gros groupes le plus loin possible.',
      retourFaux: 'Décalée, les deux CH₃ opposés : la gêne est minimale.',
    },

    // ─── Sondes ───
    {
      id: 's-meme',
      enonce: 'Deux conformations d’une molécule sont :',
      format: { kind: 'choix', choix: ['la même espèce chimique', 'deux espèces différentes'], bonne: 0 },
      sonde: { hypothese: 'conformations-isomeres', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La même espèce.',
    },
    {
      id: 's-stable',
      enonce: 'La conformation la plus stable de l’éthane est :',
      format: { kind: 'choix', choix: ['décalée', 'éclipsée'], bonne: 0 },
      sonde: { hypothese: 'eclipsee-stable', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Décalée.',
    },

    // ─── Appui ───
    {
      id: 'r-stable',
      appui: 'raisonnement',
      enonce: 'Les liaisons C–H portent des électrons, qui se repoussent. Dans quelle conformation sont-elles le plus éloignées ?',
      format: { kind: 'choix', choix: ['Décalée', 'Éclipsée', 'Les deux pareil', 'Aucune'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eclipsee-stable'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En éclipsée, elles sont face à face : le plus proche possible.' },
        { si: { choix: 2 }, texte: 'Les distances changent avec la rotation.' },
        { si: { choix: 3 }, texte: 'La rotation fait varier les distances : l’une d’elles maximise l’écart.' },
      ],
      retourJuste: 'Exact. Moins de répulsion = énergie plus basse = plus stable.',
      retourFaux: 'En décalée, les liaisons sont le plus éloignées : moins de répulsion, plus stable.',
    },
    {
      id: 'g-gene',
      appui: 'guidage',
      enonce: 'Plus les liaisons se repoussent, plus la molécule est :',
      format: { kind: 'choix', choix: ['instable', 'stable'], bonne: 0 },
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La répulsion augmente l’énergie : la molécule est moins stable.' }],
      retourJuste: 'Exact. Donc l’éclipsée (plus de répulsion) est moins stable que la décalée.',
      retourFaux: 'Répulsion = énergie plus haute = instable. La décalée est donc la plus stable.',
    },
  ],
};

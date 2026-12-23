import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Stéréochimie, sous-chapitre « chiralité ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la représentation de Cram (séance « représentations »).
 */

export const SEANCE_CHIMIE_STEREO_CHIRALITE: Seance = {
  id: 'seance-chimie-stereo-chiralite',
  titre: 'La chiralité',
  subjectId: 'chimie',
  objectif: 'Définir un objet ou une molécule chirale (non superposable à son image dans un miroir) et savoir qu’un objet possédant un plan de symétrie est achiral.',
  objectifs: [
    'Définir la chiralité : non superposable à son image dans un miroir.',
    'Reconnaître des objets chiraux et achiraux.',
    'Savoir qu’un plan de symétrie rend un objet achiral.',
    'Appliquer la définition à une molécule.',
  ],
  chapterId: 'stereochimie',
  notions: ['stereo'],
  competencyId: 'chimie.stereo.identifier',
  sousChapitre: 'chimie/stereochimie/chiralite',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-objets': ['v-objets'],
    'q-plan': ['v-plan'],
    'q-compter': ['v-compter'],
  },
  limite: 'La chiralité est jugée sur des objets et des molécules simples ; le critère du carbone asymétrique vient à la séance suivante.',

  deroule: [
    { kind: 'explication', id: 'e-chiral' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-objets' },
    { kind: 'explication', id: 'e-plan' },
    { kind: 'question', id: 'q-plan' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-chiral',
      titre: 'La main droite et la main gauche',
      approches: [
        {
          titre: 'L’image dans un miroir',
          texte: 'Tu sais représenter une molécule dans l’espace en Cram. Regarde ta main droite dans un miroir : son image ressemble à ta main gauche. Pourtant, tu ne peux pas superposer ta main droite et ta main gauche (essaie de mettre un gant droit à la main gauche).\n\nUn objet est CHIRAL s’il n’est PAS superposable à son image dans un miroir. Sinon, il est ACHIRAL.\n\nLe mot vient du grec « kheir », la main.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Chiraux : main, pied, chaussure, vis, oreille.\nAchiraux : ballon, verre, cube, crayon rond.\n\nLes molécules peuvent aussi être chirales.',
        },
      ],
      exemple: { enonce: 'Une chaussure droite est-elle chirale ?', etapes: ['Son image dans un miroir est une chaussure gauche.', 'On ne peut pas les superposer : chirale.'] },
    },
    {
      id: 'e-plan',
      titre: 'Le plan de symétrie',
      approches: [
        {
          titre: 'Un test pratique',
          texte: 'Tu connais la définition de la chiralité. Un test aide souvent : si un objet possède un PLAN DE SYMÉTRIE (un plan qui le coupe en deux moitiés images l’une de l’autre), alors il est ACHIRAL.\n\nUne tasse simple a un plan de symétrie passant par l’anse : achirale. Une main n’en a pas : chirale.\n\nPour une molécule, c’est pareil : une molécule qui a un plan de symétrie est achirale.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plan de symétrie → achiral.\nAucun plan de symétrie → en général chiral.\n\nCH₂Cl₂ (dichlorométhane) a un plan de symétrie : achiral.',
        },
      ],
      exemple: { enonce: 'Une cuillère est-elle chirale ?', etapes: ['Un plan vertical la coupe en deux moitiés symétriques.', 'Achirale.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Chiral : non superposable à son image dans un miroir.\nAchiral : superposable à son image.\nPlan de symétrie → achiral.\nLes molécules peuvent être chirales, comme les mains.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Image dans un miroir ≠ objet lui-même : la question est « peut-on les superposer ? ».',
        },
      ],
      exemple: { enonce: 'Un ballon.', etapes: ['Superposable à son image : achiral.'] },
    },
    {
      id: 'x-definition',
      titre: 'Superposable ou non',
      approches: [
        {
          titre: 'Ressembler n’est pas suffire',
          texte: 'L’image d’une main dans un miroir lui RESSEMBLE beaucoup, mais elle n’est pas SUPERPOSABLE : en les posant l’une sur l’autre, les pouces ne coïncident pas. La chiralité est justement cette impossibilité de superposer l’objet et son image.',
        },
        {
          titre: 'Test',
          texte: 'Imagine que tu fais glisser et tourner l’image : si elle coïncide parfaitement avec l’objet, il est achiral.',
        },
      ],
      exemple: { enonce: 'Un gant droit et son image.', etapes: ['Image : un gant gauche.', 'Non superposables : chiral.'] },
    },
    {
      id: 'x-plan',
      titre: 'Symétrique veut dire achiral',
      approches: [
        {
          titre: 'Le plan de symétrie joue le rôle du miroir',
          texte: 'Si un objet a un plan de symétrie, chaque moitié est l’image de l’autre : l’objet entier est donc identique à son image. Il est superposable à elle, donc ACHIRAL. Un objet symétrique n’est pas chiral.',
        },
        {
          titre: 'Repère',
          texte: 'Symétrie ⇒ achiral.',
        },
      ],
      exemple: { enonce: 'Un verre à pied.', etapes: ['Plan de symétrie.', 'Achiral.'] },
    },
  ],

  hypotheses: [
    { id: 'ressemble-chiral', erreurId: 'chimie.stereochimie.chiralite-ressemblance', libelle: 'tu penses peut-être qu’il suffit de ressembler à son image pour être achiral, sans vérifier la superposition', sondes: ['s-definition'], explication: 'x-definition', transferts: ['t-definition'] },
    { id: 'symetrie-chiral', erreurId: 'chimie.stereochimie.plan-symetrie-chiral', libelle: 'tu penses peut-être qu’un objet avec un plan de symétrie peut être chiral', sondes: ['s-plan'], explication: 'x-plan', transferts: ['t-plan'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-objets', 'v-definition'] },
      enonce: 'Un objet est chiral lorsque :',
      format: { kind: 'choix', choix: ['il n’est pas superposable à son image dans un miroir', 'il ressemble à son image dans un miroir', 'il possède un plan de symétrie', 'il contient du carbone'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-chiralite', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ressemble-chiral'] }, { si: { choix: 2 }, hypotheses: ['symetrie-chiral'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tout objet ressemble à son image. La question est : peut-on les superposer ?' },
        { si: { choix: 2 }, texte: 'Un plan de symétrie rend au contraire l’objet achiral.' },
        { si: { choix: 3 }, texte: 'Une main est chirale et n’est pas une molécule : le carbone n’est pas la définition.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Chiral : non superposable à son image dans un miroir.',
    },
    {
      id: 'q-objets',
      accompagnement: { nouveauxCas: ['v-plan', 'v-objets'] },
      enonce: 'Range chaque objet : chiral ou achiral ?',
      format: {
        kind: 'classement',
        elements: ['Une main', 'Un ballon', 'Une vis', 'Un verre'],
        categories: [{ id: 'chiral', label: 'Chiral' }, { id: 'achiral', label: 'Achiral' }],
        attendu: ['chiral', 'achiral', 'chiral', 'achiral'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-chiral', contexte: 'objets' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'achiral' }, texte: 'Main droite et main gauche ne se superposent pas : chirale.' },
        { si: { element: 1, categorie: 'chiral' }, texte: 'Un ballon a de nombreux plans de symétrie : achiral.' },
        { si: { element: 2, categorie: 'achiral' }, texte: 'Le filetage d’une vis tourne dans un sens ; son image tourne dans l’autre : chirale.' },
        { si: { element: 3, categorie: 'chiral' }, texte: 'Un verre simple a un plan de symétrie : achiral.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Main et vis : chirales. Ballon et verre : achiraux (plans de symétrie).',
    },
    {
      id: 'q-plan',
      accompagnement: { raisonnement: 'r-plan', guidage: ['g-moities'], nouveauxCas: ['v-compter', 'v-plan'] },
      enonce: 'Une molécule possède un plan de symétrie. Elle est :',
      format: { kind: 'choix', choix: ['achirale', 'chirale', 'chirale seulement si elle contient de l’oxygène', 'impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'plan-symetrie', contexte: 'molecule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['symetrie-chiral'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec un plan de symétrie, chaque moitié est l’image de l’autre : la molécule est superposable à son image.' },
        { si: { choix: 2 }, texte: 'L’oxygène ne change rien : c’est la symétrie qui compte.' },
        { si: { choix: 3 }, texte: 'Un plan de symétrie suffit pour conclure : achirale.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Plan de symétrie → superposable à son image → achirale.',
    },
    {
      id: 'q-compter',
      accompagnement: { nouveauxCas: ['v-definition', 'v-compter'] },
      enonce: 'Combien de ces objets sont chiraux : une chaussure, un cube, une oreille, une bouteille d’eau, un tire-bouchon ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-chiral', contexte: 'cinq-objets' } },
      pourquoiFaux: [
        { si: { valeur: '5' }, texte: 'Le cube et la bouteille ont des plans de symétrie : achiraux.' },
        { si: { valeur: '2' }, texte: 'Chaussure, oreille et tire-bouchon (spirale) sont chiraux : 3.' },
      ],
      retourJuste: 'Oui : chaussure, oreille, tire-bouchon.',
      retourFaux: 'Chiraux : chaussure, oreille, tire-bouchon (3). Cube et bouteille : achiraux.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-objets', 't-definition'] },
      enonce: 'Ta main gauche est l’image de ta main droite dans un miroir. Pourquoi la main est-elle dite chirale ?',
      format: { kind: 'choix', choix: ['Parce qu’on ne peut pas superposer main droite et main gauche', 'Parce qu’elles se ressemblent', 'Parce qu’elle a cinq doigts', 'Parce qu’elle est symétrique'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-chiralite', contexte: 'mains' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ressemble-chiral'] }, { si: { choix: 3 }, hypotheses: ['symetrie-chiral'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Chiral = non superposable à son image : c’est le cas des deux mains.',
    },
    {
      id: 'v-objets',
      accompagnement: { nouveauxCas: ['v-plan', 'v-compter'] },
      enonce: 'Lequel de ces objets est chiral ?',
      format: { kind: 'choix', choix: ['Un gant', 'Une assiette', 'Une bille', 'Un crayon rond non taillé'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-chiral', contexte: 'gant' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un gant droit ne se superpose pas à un gant gauche : chiral.',
    },
    {
      id: 'v-plan',
      accompagnement: { nouveauxCas: ['v-compter', 'v-definition'] },
      enonce: 'Le dichlorométhane CH₂Cl₂ a un plan de symétrie passant par C et les deux Cl. Il est :',
      format: { kind: 'choix', choix: ['achiral', 'chiral', 'chiral car il contient du chlore', 'à la fois chiral et achiral'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'plan-symetrie', contexte: 'ch2cl2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['symetrie-chiral'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Plan de symétrie : achiral.',
    },
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-definition', 'v-objets'] },
      enonce: 'Combien de ces objets sont achiraux : une main, une balle, un pied, une tasse simple ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-chiral', contexte: 'quatre-objets' } },
      retourJuste: 'Oui : balle et tasse.',
      retourFaux: 'Achiraux : balle et tasse (2). Main et pied sont chiraux.',
    },

    // ─── Transferts ───
    {
      id: 't-definition',
      enonce: 'Un élève dit : « Mon oreille gauche ressemble à l’image de mon oreille droite, donc l’oreille est achirale. » A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : il faut vérifier si elles sont superposables, et elles ne le sont pas', 'Oui : se ressembler suffit', 'Oui : tout organe est achiral', 'Non : une oreille n’a pas d’image'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'definir-chiralite', contexte: 'oreille' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ressemble-chiral'] }],
      retourJuste: 'Oui : ressembler n’est pas être superposable.',
      retourFaux: 'Toute image ressemble à l’objet ; l’oreille n’est pas superposable à son image : chirale.',
    },
    {
      id: 't-plan',
      enonce: 'Une molécule de propan-2-ol CH₃–CHOH–CH₃ possède un plan de symétrie. Un élève affirme qu’elle est chirale. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : avec un plan de symétrie, elle est achirale', 'Oui : elle contient un groupe OH', 'Oui : toute molécule organique est chirale', 'Oui : elle a trois carbones'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'plan-symetrie', contexte: 'propanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['symetrie-chiral'] }, { si: { choix: 2 }, hypotheses: ['symetrie-chiral'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Plan de symétrie : la molécule est achirale.',
    },

    // ─── Sondes ───
    {
      id: 's-definition',
      enonce: 'Pour dire qu’un objet est achiral, il faut que son image dans un miroir soit :',
      format: { kind: 'choix', choix: ['superposable à l’objet', 'ressemblante à l’objet'], bonne: 0 },
      sonde: { hypothese: 'ressemble-chiral', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Superposable, pas seulement ressemblante.',
    },
    {
      id: 's-plan',
      enonce: 'Un objet possédant un plan de symétrie est :',
      format: { kind: 'choix', choix: ['achiral', 'chiral'], bonne: 0 },
      sonde: { hypothese: 'symetrie-chiral', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Achiral.',
    },

    // ─── Appui ───
    {
      id: 'r-plan',
      appui: 'raisonnement',
      enonce: 'Un plan de symétrie coupe un objet en deux moitiés. Comment sont ces deux moitiés ?',
      format: { kind: 'choix', choix: ['Chacune est l’image de l’autre dans un miroir', 'Elles sont toujours de tailles différentes', 'Elles n’ont aucun rapport', 'L’une est vide'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['symetrie-chiral'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un plan de symétrie partage l’objet en deux moitiés identiques en miroir.' },
        { si: { choix: 2 }, texte: 'Justement, elles sont l’image l’une de l’autre.' },
        { si: { choix: 3 }, texte: 'Les deux moitiés contiennent de la matière, symétriquement.' },
      ],
      retourJuste: 'Exact. Donc l’objet entier est identique à son image : il est achiral.',
      retourFaux: 'Chaque moitié est l’image de l’autre : l’objet est identique à son image, donc achiral.',
    },
    {
      id: 'g-moities',
      appui: 'guidage',
      enonce: 'Si un objet est identique à son image dans un miroir, est-il superposable à cette image ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Deux choses identiques se superposent parfaitement.' }],
      retourJuste: 'Exact : superposable, donc achiral.',
      retourFaux: 'Identique = superposable : l’objet est achiral.',
    },
  ],
};

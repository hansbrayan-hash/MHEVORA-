import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Alcools, sous-chapitre « réaction avec le sodium ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la nomenclature des alcools et les quantités de matière (classe de seconde).
 */

export const SEANCE_CHIMIE_ALCOOLS_SODIUM: Seance = {
  id: 'seance-chimie-alcools-sodium',
  titre: 'Les alcools et le sodium',
  subjectId: 'chimie',
  objectif: 'Écrire la réaction 2 R–OH + 2 Na → 2 (R–O⁻ + Na⁺) + H₂, nommer l’alcoolate formé, identifier le dihydrogène et exploiter la stœchiométrie (2 mol de Na donnent 1 mol de H₂).',
  objectifs: [
    'Savoir que le sodium réagit avec un alcool en libérant du dihydrogène.',
    'Nommer l’alcoolate formé.',
    'Identifier le dihydrogène par son test.',
    'Calculer la quantité de H₂ formée.',
  ],
  chapterId: 'alcools',
  notions: ['alcools'],
  competencyId: 'chimie.alcools.oxydation',
  sousChapitre: 'chimie/alcools/reaction-sodium',
  review: 'pending',
  variantes: {
    'q-gaz': ['v-gaz'],
    'q-alcoolate': ['v-alcoolate'],
    'q-stoechio': ['v-stoechio'],
    'q-test': ['v-test'],
  },
  limite: 'Réaction présentée sur des alcools simples ; la comparaison des réactivités selon la classe se voit en lecture.',

  deroule: [
    { kind: 'explication', id: 'e-reaction' },
    { kind: 'question', id: 'q-gaz' },
    { kind: 'question', id: 'q-test' },
    { kind: 'question', id: 'q-alcoolate' },
    { kind: 'explication', id: 'e-stoechio' },
    { kind: 'question', id: 'q-stoechio' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-reaction',
      titre: 'Le sodium libère du dihydrogène',
      approches: [
        {
          titre: 'Une réaction avec dégagement gazeux',
          texte: 'Tu connais le groupe –OH des alcools. Un petit morceau de sodium (métal très réactif) plongé dans l’éthanol provoque un dégagement gazeux : c’est du DIHYDROGÈNE H₂.\n\n2 CH₃–CH₂OH + 2 Na → 2 (CH₃–CH₂O⁻ + Na⁺) + H₂\n\nL’atome H du groupe OH est remplacé : il se forme un ion ALCOOLATE R–O⁻ (ici l’ion éthanolate), accompagné de l’ion Na⁺. La solution obtenue est de l’éthanolate de sodium.\n\nTest du dihydrogène : une flamme approchée provoque une petite détonation (« pop »).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Alcool + sodium → alcoolate de sodium + dihydrogène.\nMéthanol → méthanolate de sodium.\nÉthanol → éthanolate de sodium.',
        },
      ],
      exemple: { enonce: 'Propan-1-ol + sodium.', etapes: ['Il se forme du propanolate de sodium (CH₃–CH₂–CH₂O⁻ + Na⁺).', 'Il se dégage du H₂.'] },
    },
    {
      id: 'e-stoechio',
      titre: 'Combien de dihydrogène ?',
      approches: [
        {
          titre: 'Lire les coefficients',
          texte: 'Tu sais écrire l’équation. Ses coefficients donnent les proportions : 2 Na pour 1 H₂. Donc :\nn(H₂) = n(Na) / 2  (si l’alcool est en excès).\n\nChaque atome de sodium libère un seul atome H ; il faut deux atomes H pour faire une molécule H₂.\n\nExemple : 0,2 mol de sodium → 0,1 mol de H₂.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux sodiums, une molécule de dihydrogène.\n\nMasse molaire de Na : 23 g/mol. 4,6 g de Na = 0,2 mol → 0,1 mol de H₂.',
        },
      ],
      exemple: { enonce: '0,5 mol de Na dans un excès d’éthanol.', etapes: ['n(H₂) = 0,5 / 2.', '0,25 mol de H₂.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: '2 R–OH + 2 Na → 2 (R–O⁻ + Na⁺) + H₂.\nProduit : alcoolate de sodium (éthanolate, méthanolate…).\nGaz : dihydrogène (détonation à la flamme).\nn(H₂) = n(Na) / 2.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Compte les H de chaque côté : les 2 H des deux groupes OH forment H₂.',
        },
      ],
      exemple: { enonce: '0,04 mol de Na.', etapes: ['0,02 mol de H₂.'] },
    },
    {
      id: 'x-gaz',
      titre: 'C’est du dihydrogène',
      approches: [
        {
          titre: 'D’où vient le gaz ?',
          texte: 'Le sodium arrache l’atome H du groupe –OH. Deux de ces atomes H forment une molécule de dihydrogène H₂. Il ne se forme ni dioxygène (l’oxygène reste dans l’ion alcoolate R–O⁻), ni dioxyde de carbone (la chaîne carbonée n’est pas touchée).',
        },
        {
          titre: 'Test',
          texte: 'H₂ : détonation à la flamme. O₂ : ravive une braise. CO₂ : trouble l’eau de chaux.',
        },
      ],
      exemple: { enonce: 'Gaz recueilli, flamme approchée.', etapes: ['« Pop » : dihydrogène.'] },
    },
    {
      id: 'x-stoechio',
      titre: 'Deux Na pour un H₂',
      approches: [
        {
          titre: 'Le coefficient 2',
          texte: 'L’équation contient 2 Na et 1 H₂. La quantité de dihydrogène est donc la MOITIÉ de celle du sodium. 0,2 mol de Na donne 0,1 mol de H₂, pas 0,2 mol.',
        },
        {
          titre: 'Pourquoi',
          texte: 'Un Na libère un atome H ; une molécule H₂ en contient deux.',
        },
      ],
      exemple: { enonce: '1 mol de Na.', etapes: ['0,5 mol de H₂.'] },
    },
  ],

  hypotheses: [
    { id: 'gaz-faux', erreurId: 'chimie.alcools.sodium-gaz-oxygene', libelle: 'tu penses peut-être que le gaz dégagé est du dioxygène ou du dioxyde de carbone', sondes: ['s-gaz'], explication: 'x-gaz', transferts: ['t-gaz'] },
    { id: 'stoechio', erreurId: 'chimie.alcools.sodium-stoechiometrie', libelle: 'tu as peut-être oublié que deux moles de sodium donnent une seule mole de dihydrogène', sondes: ['s-stoechio'], explication: 'x-stoechio', transferts: ['t-stoechio'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-gaz',
      accompagnement: { nouveauxCas: ['v-test', 'v-gaz'] },
      enonce: 'On plonge un petit morceau de sodium dans de l’éthanol. Quel gaz se dégage ?',
      format: { kind: 'choix', choix: ['Le dihydrogène H₂', 'Le dioxygène O₂', 'Le dioxyde de carbone CO₂', 'La vapeur d’éthanol uniquement'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'produits-sodium', contexte: 'ethanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gaz-faux'] }, { si: { choix: 2 }, hypotheses: ['gaz-faux'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’oxygène reste dans l’ion alcoolate R–O⁻. Ce sont les H des groupes OH qui partent, sous forme de H₂.' },
        { si: { choix: 2 }, texte: 'La chaîne carbonée n’est pas touchée : pas de CO₂.' },
        { si: { choix: 3 }, texte: 'Il s’agit d’une vraie réaction chimique, avec formation d’un gaz nouveau.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Le sodium arrache le H des groupes OH : il se dégage du dihydrogène.',
    },
    {
      id: 'q-test',
      accompagnement: { nouveauxCas: ['v-alcoolate', 'v-test'] },
      enonce: 'Comment vérifier que le gaz recueilli est du dihydrogène ?',
      format: { kind: 'choix', choix: ['Une flamme provoque une petite détonation', 'Il trouble l’eau de chaux', 'Il ravive une braise', 'Il colore la flamme en vert'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'test-h2', contexte: 'test' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gaz-faux'] }, { si: { choix: 2 }, hypotheses: ['gaz-faux'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’eau de chaux identifie le CO₂.' },
        { si: { choix: 2 }, texte: 'La braise ravivée identifie le O₂.' },
        { si: { choix: 3 }, texte: 'Ce n’est pas un test du dihydrogène.' },
      ],
      retourJuste: 'Oui : le « pop ».',
      retourFaux: 'Le dihydrogène détone à l’approche d’une flamme.',
    },
    {
      id: 'q-alcoolate',
      accompagnement: { nouveauxCas: ['v-stoechio', 'v-alcoolate'] },
      enonce: 'Le méthanol CH₃OH réagit avec le sodium. Quel composé ionique se forme ?',
      format: { kind: 'choix', choix: ['Le méthanolate de sodium (CH₃O⁻ + Na⁺)', 'L’hydroxyde de sodium (Na⁺ + HO⁻)', 'Le méthanal', 'Le chlorure de sodium'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-alcoolate', contexte: 'methanol' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’ion formé garde la chaîne carbonée : CH₃O⁻, l’ion méthanolate.' },
        { si: { choix: 2 }, texte: 'Le méthanal se forme par oxydation, pas avec le sodium.' },
        { si: { choix: 3 }, texte: 'Il n’y a pas de chlore dans les réactifs.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Alcool + Na → alcoolate de sodium : ici, méthanolate de sodium.',
    },
    {
      id: 'q-stoechio',
      accompagnement: { raisonnement: 'r-stoechio', guidage: ['g-moitie'], nouveauxCas: ['v-gaz', 'v-stoechio'] },
      enonce: 'On fait réagir 0,2 mol de sodium avec un excès d’éthanol. Quelle quantité de dihydrogène se forme, en mol ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-h2', contexte: '0.2mol' } },
      indice: '2 Na → 1 H₂.',
      diagnostics: [{ si: { valeur: '0.2' }, hypotheses: ['stoechio'] }, { si: { valeur: '0.4' }, hypotheses: ['stoechio'] }],
      pourquoiFaux: [
        { si: { valeur: '0.2' }, texte: 'L’équation contient 2 Na pour 1 H₂ : on divise par 2.' },
        { si: { valeur: '0.4' }, texte: 'On divise par 2, on ne multiplie pas.' },
      ],
      retourJuste: 'Oui : 0,2 / 2 = 0,1 mol.',
      retourFaux: 'n(H₂) = n(Na) / 2 = 0,1 mol.',
    },

    // ─── Variantes ───
    {
      id: 'v-gaz',
      accompagnement: { nouveauxCas: ['v-test', 't-gaz'] },
      enonce: 'Dans 2 R–OH + 2 Na → 2 (R–O⁻ + Na⁺) + X, que représente X ?',
      format: { kind: 'choix', choix: ['H₂', 'O₂', 'H₂O', 'CO₂'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'produits-sodium', contexte: 'equation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gaz-faux'] }, { si: { choix: 3 }, hypotheses: ['gaz-faux'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Les deux H des groupes OH forment H₂.',
    },
    {
      id: 'v-test',
      accompagnement: { nouveauxCas: ['v-alcoolate', 'v-stoechio'] },
      enonce: 'Un élève approche une allumette du gaz recueilli et entend un « pop ». Quel gaz a-t-il identifié ?',
      format: { kind: 'choix', choix: ['Le dihydrogène', 'Le dioxygène', 'Le dioxyde de carbone', 'Le diazote'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'test-h2', contexte: 'allumette' } },
      retourJuste: 'Oui.',
      retourFaux: 'La détonation caractérise le dihydrogène.',
    },
    {
      id: 'v-alcoolate',
      accompagnement: { nouveauxCas: ['v-stoechio', 'v-gaz'] },
      enonce: 'Quelle est la formule de l’ion éthanolate ?',
      format: { kind: 'choix', choix: ['CH₃–CH₂O⁻', 'CH₃–CH₂OH⁺', 'Na⁺', 'HO⁻'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-alcoolate', contexte: 'formule' } },
      retourJuste: 'Oui.',
      retourFaux: 'L’éthanol perd le H de son OH : CH₃–CH₂O⁻.',
    },
    {
      id: 'v-stoechio',
      accompagnement: { nouveauxCas: ['v-gaz', 'v-test'] },
      enonce: '0,5 mol de sodium réagit avec un excès de propan-1-ol. Quantité de H₂, en mol ?',
      format: { kind: 'nombre', attendu: '0.25' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-h2', contexte: '0.5mol' } },
      diagnostics: [{ si: { valeur: '0.5' }, hypotheses: ['stoechio'] }],
      retourJuste: 'Oui.',
      retourFaux: '0,5 / 2 = 0,25 mol.',
    },

    // ─── Transferts ───
    {
      id: 't-gaz',
      enonce: 'Pour détruire des restes de sodium au laboratoire, on les plonge dans de l’éthanol, sous la hotte et loin des flammes. Pourquoi loin des flammes ?',
      format: { kind: 'choix', choix: ['Il se dégage du dihydrogène, inflammable', 'Il se dégage du dioxygène qui ravive le feu', 'Il se dégage du CO₂ toxique', 'Le sodium devient liquide'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produits-sodium', contexte: 'securite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gaz-faux'] }, { si: { choix: 2 }, hypotheses: ['gaz-faux'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le gaz formé est du dihydrogène, inflammable.',
    },
    {
      id: 't-stoechio',
      enonce: 'On fait réagir 4,6 g de sodium (M = 23 g/mol) avec un excès d’éthanol. Quantité de H₂ formée, en mol ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-h2', contexte: 'masse' } },
      diagnostics: [{ si: { valeur: '0.2' }, hypotheses: ['stoechio'] }],
      retourJuste: 'Oui : 0,2 mol de Na → 0,1 mol de H₂.',
      retourFaux: 'n(Na) = 4,6 / 23 = 0,2 mol ; n(H₂) = 0,1 mol.',
    },

    // ─── Sondes ───
    {
      id: 's-gaz',
      enonce: 'Le gaz dégagé par l’action du sodium sur un alcool est :',
      format: { kind: 'choix', choix: ['le dihydrogène', 'le dioxygène'], bonne: 0 },
      sonde: { hypothese: 'gaz-faux', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le dihydrogène.',
    },
    {
      id: 's-stoechio',
      enonce: '2 mol de sodium donnent :',
      format: { kind: 'choix', choix: ['1 mol de H₂', '2 mol de H₂'], bonne: 0 },
      sonde: { hypothese: 'stoechio', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '1 mol de H₂.',
    },

    // ─── Appui ───
    {
      id: 'r-stoechio',
      appui: 'raisonnement',
      enonce: 'Dans l’équation 2 R–OH + 2 Na → 2 (R–O⁻ + Na⁺) + H₂, quel est le rapport entre n(H₂) et n(Na) ?',
      format: { kind: 'choix', choix: ['n(H₂) = n(Na) / 2', 'n(H₂) = n(Na)', 'n(H₂) = 2 n(Na)', 'Aucun rapport'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['stoechio'] }, { si: { choix: 2 }, hypotheses: ['stoechio'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les coefficients sont 2 pour Na et 1 pour H₂ : ils ne sont pas égaux.' },
        { si: { choix: 2 }, texte: 'C’est l’inverse : il y a moins de H₂ que de Na.' },
        { si: { choix: 3 }, texte: 'Les coefficients de l’équation donnent justement ce rapport.' },
      ],
      retourJuste: 'Exact : deux Na pour un H₂.',
      retourFaux: '2 Na pour 1 H₂ : n(H₂) = n(Na) / 2.',
    },
    {
      id: 'g-moitie',
      appui: 'guidage',
      enonce: 'Combien vaut 0,2 / 2 ?',
      format: { kind: 'nombre', attendu: '0.1' },
      pourquoiFaux: [{ si: { valeur: '0.4' }, texte: 'On divise par 2 : la moitié de 0,2.' }],
      retourJuste: 'Exact : 0,1 mol de H₂.',
      retourFaux: '0,2 / 2 = 0,1 mol.',
    },
  ],
};

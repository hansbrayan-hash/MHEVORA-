import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Immunologie, sous-chapitre « immunité innée et adaptative ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : soi, non-soi et antigène (séance précédente) ; une plaie qui rougit.
 */

export const SEANCE_SVT_IMMUNITE: Seance = {
  id: 'seance-svt-immunite',
  titre: 'Immunité innée et immunité adaptative',
  subjectId: 'svt',
  objectif: 'Décrire l’immunité innée (barrières, réaction inflammatoire, phagocytose) et l’immunité adaptative (T4 coordinateurs ; B → plasmocytes → anticorps ; T8 → T cytotoxiques), et interpréter la mémoire immunitaire.',
  objectifs: [
    'Décrire l’immunité innée.',
    'Distinguer réponses humorale et cellulaire.',
    'Expliquer le rôle des T4.',
    'Interpréter la réponse secondaire.',
  ],
  chapterId: 'immunologie',
  notions: ['immunite'],
  competencyId: 'svt.immunite.reponse',
  sousChapitre: 'svt/immunologie/immunite-innee-adaptative',
  review: 'pending',
  variantes: {
    'q-innee': ['v-innee'],
    'q-reponses': ['v-reponses'],
    'q-t4': ['v-t4'],
    'q-memoire': ['v-memoire'],
  },
  limite: 'Schéma général ; les cellules dendritiques et le complément ne sont pas détaillés.',

  deroule: [
    { kind: 'explication', id: 'e-innee' },
    { kind: 'question', id: 'q-innee' },
    { kind: 'explication', id: 'e-adaptative' },
    { kind: 'question', id: 'q-reponses' },
    { kind: 'question', id: 'q-t4' },
    { kind: 'question', id: 'q-memoire' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-innee',
      titre: 'La première ligne : l’immunité innée',
      approches: [
        {
          titre: 'Rapide et non spécifique',
          texte: 'Tu sais que le non-soi porte des antigènes. L’IMMUNITÉ INNÉE agit d’abord, de la même façon contre tous les microbes (NON SPÉCIFIQUE) :\n• BARRIÈRES : peau, muqueuses, mucus, larmes, acidité de l’estomac ;\n• RÉACTION INFLAMMATOIRE au point d’entrée : rougeur, chaleur, gonflement, douleur ;\n• PHAGOCYTOSE : des cellules (granulocytes, macrophages) englobent et digèrent les microbes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Des murs, puis des gardiens qui mangent tout intrus, sans le reconnaître précisément.',
        },
      ],
      exemple: { enonce: 'Écharde dans le doigt.', etapes: ['Rougeur, gonflement : inflammation.', 'Macrophages : phagocytose.'] },
    },
    {
      id: 'e-adaptative',
      titre: 'La réponse ciblée : l’immunité adaptative',
      approches: [
        {
          titre: 'Spécifique d’un antigène',
          texte: 'Tu sais que les macrophages englobent les microbes. Ils PRÉSENTENT ensuite l’antigène aux lymphocytes T4 (auxiliaires), qui ACTIVENT les autres lymphocytes grâce aux INTERLEUKINES.\n\n• Réponse HUMORALE : les lymphocytes B se multiplient et deviennent des PLASMOCYTES qui sécrètent des ANTICORPS ; l’anticorps se fixe sur son antigène, et ce complexe immun est éliminé par phagocytose. Elle agit surtout contre les microbes et toxines libres.\n\n• Réponse CELLULAIRE : les T8 deviennent des T CYTOTOXIQUES qui détruisent les cellules infectées ou cancéreuses.',
        },
        {
          titre: 'Mémoire',
          texte: 'Après un premier contact, il reste des cellules MÉMOIRE. Au second contact avec le même antigène, la réponse est plus RAPIDE, plus INTENSE et plus DURABLE.',
        },
      ],
      exemple: { enonce: 'Toxine du tétanos dans le sang.', etapes: ['Antigène libre.', 'Anticorps : réponse humorale.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Innée : barrières, inflammation, phagocytose ; rapide, non spécifique.\nAdaptative : spécifique, plus lente au premier contact ; les T4 coordonnent.\nHumorale : B → plasmocytes → anticorps (antigènes libres).\nCellulaire : T8 → T cytotoxiques (cellules infectées).\nMémoire : réponse secondaire plus rapide et plus forte.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Antigène libre : anticorps. Cellule infectée : T cytotoxiques.',
        },
      ],
      exemple: { enonce: 'Cellule infectée par un virus.', etapes: ['Détruite par un T cytotoxique.'] },
    },
    {
      id: 'x-reponses',
      titre: 'Anticorps ou T cytotoxiques ?',
      approches: [
        {
          titre: 'Selon la cible',
          texte: 'Les anticorps, produits par les plasmocytes issus des lymphocytes B, neutralisent ce qui circule LIBREMENT (bactéries, toxines, virus hors des cellules). Une fois le virus entré dans une cellule, les anticorps ne l’atteignent plus : ce sont les T CYTOTOXIQUES, issus des T8, qui détruisent la cellule infectée.',
        },
        {
          titre: 'Repère',
          texte: 'B → anticorps ; T8 → tueurs.',
        },
      ],
      exemple: { enonce: 'Cellule cancéreuse.', etapes: ['Réponse cellulaire (T cytotoxiques).'] },
    },
    {
      id: 'x-memoire',
      titre: 'Pourquoi la deuxième réponse est plus forte',
      approches: [
        {
          titre: 'Les cellules mémoire',
          texte: 'Au premier contact, il faut du temps pour sélectionner et multiplier les rares lymphocytes spécifiques. Il en reste ensuite de nombreuses cellules MÉMOIRE. Au second contact avec le même antigène, elles réagissent tout de suite et en grand nombre : la réponse est plus rapide et plus intense, pas plus lente.',
        },
        {
          titre: 'Repère',
          texte: 'Deuxième contact : plus tôt, plus fort.',
        },
      ],
      exemple: { enonce: 'Anticorps au 10ᵉ jour puis au 3ᵉ jour.', etapes: ['Réponse secondaire plus rapide.'] },
    },
  ],

  hypotheses: [
    { id: 'humorale-cellulaire', erreurId: 'svt.immunite.humorale-cellulaire', libelle: 'tu as peut-être confondu réponse humorale (anticorps) et réponse cellulaire (T cytotoxiques)', sondes: ['s-reponses'], explication: 'x-reponses', transferts: ['t-reponses'] },
    { id: 'memoire', erreurId: 'svt.immunite.memoire', libelle: 'tu ne relies peut-être pas la réponse secondaire plus rapide aux cellules mémoire', sondes: ['s-memoire'], explication: 'x-memoire', transferts: ['t-memoire'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-innee',
      accompagnement: { nouveauxCas: ['v-reponses', 'v-innee'] },
      enonce: 'Classe chaque mécanisme.',
      format: {
        kind: 'classement',
        elements: ['Phagocytose par les macrophages', 'Production d’anticorps', 'Réaction inflammatoire', 'Action des T cytotoxiques'],
        categories: [{ id: 'innee', label: 'Immunité innée' }, { id: 'adaptative', label: 'Immunité adaptative' }],
        attendu: ['innee', 'adaptative', 'innee', 'adaptative'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'innee', contexte: 'classer' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'adaptative' }, texte: 'La phagocytose est rapide et non spécifique : innée.' },
        { si: { element: 1, categorie: 'innee' }, texte: 'Un anticorps est spécifique d’un antigène : adaptative.' },
        { si: { element: 2, categorie: 'adaptative' }, texte: 'L’inflammation est immédiate et non spécifique.' },
        { si: { element: 3, categorie: 'innee' }, texte: 'Les T cytotoxiques ciblent un antigène précis.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Non spécifique : innée ; spécifique : adaptative.',
    },
    {
      id: 'q-reponses',
      accompagnement: { raisonnement: 'r-cible', guidage: ['g-cellule'], nouveauxCas: ['v-t4', 'v-reponses'] },
      enonce: 'Quelles cellules détruisent directement des cellules infectées par un virus ?',
      format: { kind: 'choix', choix: ['Les lymphocytes T cytotoxiques (issus des T8)', 'Les plasmocytes', 'Les lymphocytes T4', 'Les globules rouges'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reponses', contexte: 'cellule-infectee' } },
      indice: 'Le virus est à l’intérieur de la cellule : les anticorps ne l’atteignent pas.',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['humorale-cellulaire'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les plasmocytes sécrètent des anticorps, ils ne tuent pas de cellules.' },
        { si: { choix: 2 }, texte: 'Les T4 coordonnent, ils ne détruisent pas.' },
        { si: { choix: 3 }, texte: 'Ils transportent le dioxygène.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les T cytotoxiques.',
    },
    {
      id: 'q-t4',
      accompagnement: { nouveauxCas: ['v-memoire', 'v-t4'] },
      enonce: 'Le rôle principal des lymphocytes T4 est de :',
      format: { kind: 'choix', choix: ['coordonner en activant les autres lymphocytes (interleukines)', 'fabriquer les anticorps', 'tuer les cellules infectées', 'former la peau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 't4', contexte: 'role' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce sont les plasmocytes.' },
        { si: { choix: 2 }, texte: 'Ce sont les T cytotoxiques.' },
        { si: { choix: 3 }, texte: 'La peau est une barrière, pas une cellule immunitaire.' },
      ],
      retourJuste: 'Oui : sans eux, la réponse adaptative s’effondre.',
      retourFaux: 'Ils coordonnent.',
    },
    {
      id: 'q-memoire',
      accompagnement: { nouveauxCas: ['v-innee', 'v-memoire'] },
      enonce: 'On injecte deux fois le même antigène à un mois d’intervalle. Les anticorps apparaissent au 10ᵉ jour la première fois. La deuxième fois, ils apparaissent :',
      format: { kind: 'choix', choix: ['plus tôt et en plus grande quantité', 'plus tard', 'au même moment et en même quantité', 'jamais'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'memoire', contexte: 'deux-injections' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['memoire'] }, { si: { choix: 2 }, hypotheses: ['memoire'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les cellules mémoire réagissent plus vite.' },
        { si: { choix: 2 }, texte: 'La mémoire change la réponse.' },
        { si: { choix: 3 }, texte: 'Le même antigène déclenche une réponse secondaire.' },
      ],
      retourJuste: 'Oui : réponse secondaire.',
      retourFaux: 'Plus tôt et plus fort, grâce à la mémoire.',
    },

    // ─── Variantes ───
    {
      id: 'v-innee',
      accompagnement: { nouveauxCas: ['v-reponses', 'v-t4'] },
      enonce: 'La rougeur, la chaleur et le gonflement autour d’une plaie traduisent :',
      format: { kind: 'choix', choix: ['une réaction inflammatoire', 'une allergie', 'une réponse mémoire', 'une greffe'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'innee', contexte: 'plaie' } },
      retourJuste: 'Oui.',
      retourFaux: 'Réaction inflammatoire.',
    },
    {
      id: 'v-reponses',
      accompagnement: { nouveauxCas: ['v-t4', 'v-memoire'] },
      enonce: 'Les anticorps sont sécrétés par :',
      format: { kind: 'choix', choix: ['les plasmocytes, issus des lymphocytes B', 'les T8', 'les T4', 'les macrophages'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reponses', contexte: 'anticorps' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['humorale-cellulaire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Les plasmocytes.',
    },
    {
      id: 'v-t4',
      accompagnement: { nouveauxCas: ['v-memoire', 'v-innee'] },
      enonce: 'Les messagers chimiques qui permettent aux T4 d’activer les autres lymphocytes sont :',
      format: { kind: 'choix', choix: ['les interleukines', 'les anticorps', 'les hormones sexuelles', 'les neurotransmetteurs'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 't4', contexte: 'interleukines' } },
      retourJuste: 'Oui.',
      retourFaux: 'Les interleukines.',
    },
    {
      id: 'v-memoire',
      accompagnement: { nouveauxCas: ['v-innee', 'v-reponses'] },
      enonce: 'Ce qui permet une réponse secondaire plus rapide est :',
      format: { kind: 'choix', choix: ['la présence de cellules mémoire', 'la fatigue des microbes', 'la peau plus épaisse', 'l’inflammation'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'memoire', contexte: 'cause' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['memoire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Les cellules mémoire.',
    },

    // ─── Transferts ───
    {
      id: 't-reponses',
      enonce: 'Le venin d’un serpent circule dans le sang. Quelle réponse adaptative le neutralise ?',
      format: { kind: 'choix', choix: ['Humorale : anticorps', 'Cellulaire : T cytotoxiques', 'Aucune', 'L’inflammation seule'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reponses', contexte: 'venin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['humorale-cellulaire'] }],
      retourJuste: 'Oui : molécule libre.',
      retourFaux: 'Molécule libre : anticorps.',
    },
    {
      id: 't-memoire',
      enonce: 'Un enfant qui a eu la rougeole ne la refait pas. Pourquoi ?',
      format: { kind: 'choix', choix: ['Ses cellules mémoire éliminent le virus avant qu’il ne cause la maladie', 'Le virus a disparu de la Terre', 'Sa peau l’en protège', 'Il a reçu des anticorps à vie de sa mère'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'memoire', contexte: 'rougeole' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['memoire'] }, { si: { choix: 3 }, hypotheses: ['memoire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Mémoire immunitaire.',
    },

    // ─── Sondes ───
    {
      id: 's-reponses',
      enonce: 'Une cellule infectée par un virus est détruite par :',
      format: { kind: 'choix', choix: ['un T cytotoxique', 'un anticorps'], bonne: 0 },
      sonde: { hypothese: 'humorale-cellulaire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un T cytotoxique.',
    },
    {
      id: 's-memoire',
      enonce: 'La réponse secondaire est :',
      format: { kind: 'choix', choix: ['plus rapide et plus forte', 'plus lente'], bonne: 0 },
      sonde: { hypothese: 'memoire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Plus rapide et plus forte.',
    },

    // ─── Appui ───
    {
      id: 'r-cible',
      appui: 'raisonnement',
      enonce: 'Un virus entré dans une cellule est-il atteint par les anticorps ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['humorale-cellulaire'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Les anticorps agissent sur ce qui circule librement.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Non.',
    },
    {
      id: 'g-cellule',
      appui: 'guidage',
      enonce: 'Il faut donc détruire la cellule entière. Cela relève de la réponse :',
      format: { kind: 'choix', choix: ['cellulaire', 'humorale'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['humorale-cellulaire'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’humorale repose sur les anticorps.' }],
      retourJuste: 'Exact : T cytotoxiques.',
      retourFaux: 'Cellulaire.',
    },
  ],
};

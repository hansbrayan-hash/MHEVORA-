import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides carboxyliques, sous-chapitre « saponification ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'hydrolyse d'un ester (séance précédente), ici en milieu basique.
 */

export const SEANCE_CHIMIE_ACIDES_SAPONIFICATION: Seance = {
  id: 'seance-chimie-acides-saponification',
  titre: 'La saponification',
  subjectId: 'chimie',
  objectif: 'Écrire la saponification R–COO–R′ + HO⁻ → R–COO⁻ + R′–OH (lente mais totale), l’appliquer aux corps gras (triglycéride + 3 HO⁻ → glycérol + 3 ions carboxylate) et expliquer l’action d’un savon.',
  objectifs: [
    'Écrire l’équation de la saponification d’un ester.',
    'Savoir que la saponification est totale.',
    'Utiliser le coefficient 3 pour un triglycéride.',
    'Expliquer la tête hydrophile et la queue hydrophobe d’un savon.',
  ],
  chapterId: 'acides-carboxyliques',
  notions: ['esterification'],
  competencyId: 'chimie.esters.equation',
  sousChapitre: 'chimie/acides-carboxyliques/saponification',
  review: 'pending',
  variantes: {
    'q-produits': ['v-produits'],
    'q-totale': ['v-totale'],
    'q-triglyceride': ['v-triglyceride'],
    'q-savon': ['v-savon'],
  },
  limite: 'Formules des triglycérides données dans l’énoncé ; l’indice de saponification n’est pas traité.',

  deroule: [
    { kind: 'explication', id: 'e-saponification' },
    { kind: 'question', id: 'q-produits' },
    { kind: 'question', id: 'q-totale' },
    { kind: 'explication', id: 'e-corps-gras' },
    { kind: 'question', id: 'q-triglyceride' },
    { kind: 'question', id: 'q-savon' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-saponification',
      titre: 'L’hydrolyse en milieu basique',
      approches: [
        {
          titre: 'Ester + base forte',
          texte: 'Tu connais l’hydrolyse d’un ester par l’eau, lente et limitée. Avec une BASE FORTE (soude Na⁺ + HO⁻, ou potasse), on obtient un ion CARBOXYLATE et un ALCOOL :\nR–COO–R′ + HO⁻ → R–COO⁻ + R′–OH\n\nC’est la SAPONIFICATION. Elle est lente mais TOTALE (simple flèche) : l’ion carboxylate ne réagit pas avec l’alcool, il n’y a pas de retour en arrière.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Éthanoate d’éthyle + soude → ion éthanoate + éthanol.\nOn obtient un ION carboxylate, pas l’acide.',
        },
      ],
      exemple: { enonce: 'Méthanoate de méthyle + HO⁻.', etapes: ['HCOO–CH₃ + HO⁻ → HCOO⁻ + CH₃OH.', 'Ion méthanoate + méthanol.'] },
    },
    {
      id: 'e-corps-gras',
      titre: 'Fabriquer du savon',
      approches: [
        {
          titre: 'Les triglycérides',
          texte: 'Tu sais saponifier un ester. Les corps gras (huile de palme, beurre de karité) sont des TRIGLYCÉRIDES : des triesters du glycérol (un alcool à trois groupes OH). Chaque molécule contient TROIS fonctions ester, donc elle réagit avec TROIS ions HO⁻ :\ntriglycéride + 3 HO⁻ → glycérol + 3 R–COO⁻\n\nLes ions carboxylate à longue chaîne, avec Na⁺, forment le SAVON.',
        },
        {
          titre: 'Comment lave un savon',
          texte: 'L’ion carboxylate a une tête –COO⁻ HYDROPHILE (attirée par l’eau) et une longue queue carbonée HYDROPHOBE (attirée par les graisses). Les queues s’enfoncent dans la tache de graisse, les têtes restent dans l’eau : la graisse est entourée puis emportée.',
        },
      ],
      exemple: { enonce: '1 mol de triglycéride.', etapes: ['3 mol de HO⁻ consommées.', '1 mol de glycérol et 3 mol de carboxylate.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'R–COO–R′ + HO⁻ → R–COO⁻ + R′–OH : lente mais totale.\nTriglycéride + 3 HO⁻ → glycérol + 3 carboxylates (savon).\nSavon : tête hydrophile –COO⁻, queue hydrophobe.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Hydrolyse (eau) : limitée. Saponification (base) : totale.',
        },
      ],
      exemple: { enonce: '0,1 mol de triglycéride.', etapes: ['0,3 mol de savon.'] },
    },
    {
      id: 'x-trois',
      titre: 'Trois esters, trois HO⁻',
      approches: [
        {
          titre: 'Compter les fonctions ester',
          texte: 'Un triglycéride porte trois fonctions ester (le glycérol a trois OH, chacun estérifié par un acide gras). Chaque fonction ester consomme un ion HO⁻ et libère un ion carboxylate. Pour une molécule : 3 HO⁻ et 3 carboxylates, mais un seul glycérol.',
        },
        {
          titre: 'Repère',
          texte: '« Tri » = trois : coefficient 3.',
        },
      ],
      exemple: { enonce: '0,2 mol de triglycéride.', etapes: ['0,6 mol de HO⁻.', '0,6 mol de savon.'] },
    },
    {
      id: 'x-totale',
      titre: 'Pourquoi totale ?',
      approches: [
        {
          titre: 'Pas de retour possible',
          texte: 'Dans l’hydrolyse par l’eau, l’acide formé peut réagir avec l’alcool : retour en arrière, réaction limitée. Dans la saponification, on obtient l’ION carboxylate R–COO⁻, qui ne réagit pas avec l’alcool. Il n’y a pas de réaction inverse : la saponification est totale.',
        },
        {
          titre: 'Repère',
          texte: 'Base forte → simple flèche → totale.',
        },
      ],
      exemple: { enonce: '0,1 mol d’ester + excès de soude.', etapes: ['0,1 mol d’alcool formé.'] },
    },
  ],

  hypotheses: [
    { id: 'un-ho', erreurId: 'chimie.acides-carboxyliques.triglyceride-un-ho', libelle: 'tu as peut-être oublié qu’un triglycéride consomme trois ions hydroxyde', sondes: ['s-trois'], explication: 'x-trois', transferts: ['t-triglyceride'] },
    { id: 'limitee', erreurId: 'chimie.acides-carboxyliques.saponification-limitee', libelle: 'tu penses peut-être que la saponification est limitée comme l’hydrolyse', sondes: ['s-totale'], explication: 'x-totale', transferts: ['t-totale'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-produits',
      accompagnement: { nouveauxCas: ['v-totale', 'v-produits'] },
      enonce: 'Quels sont les produits de la saponification de l’éthanoate d’éthyle par la soude ?',
      format: { kind: 'choix', choix: ['Ion éthanoate + éthanol', 'Acide éthanoïque + éthanol', 'Ion éthanoate + eau', 'Éthène + eau'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-saponification', contexte: 'ethanoate-ethyle' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En milieu basique, l’acide est sous forme d’ion carboxylate R–COO⁻.' },
        { si: { choix: 2 }, texte: 'La partie R′ de l’ester redonne l’alcool, ici l’éthanol.' },
        { si: { choix: 3 }, texte: 'L’éthène vient d’une déshydratation d’alcool.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'CH₃COOC₂H₅ + HO⁻ → CH₃COO⁻ + C₂H₅OH.',
    },
    {
      id: 'q-totale',
      accompagnement: { nouveauxCas: ['v-triglyceride', 'v-totale'] },
      enonce: 'On saponifie 0,10 mol d’éthanoate d’éthyle avec un excès de soude. Quelle quantité d’éthanol obtient-on, en mol ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caractere-total', contexte: 'quantite' } },
      diagnostics: [{ si: { valeur: '0.067' }, hypotheses: ['limitee'] }],
      pourquoiFaux: [{ si: { valeur: '0.067' }, texte: '67 %, c’est le rendement de l’estérification. La saponification est totale : 0,10 mol.' }],
      retourJuste: 'Oui : réaction totale.',
      retourFaux: 'Saponification totale, 1 pour 1 : 0,10 mol.',
    },
    {
      id: 'q-triglyceride',
      accompagnement: { raisonnement: 'r-trois', guidage: ['g-multiplier'], nouveauxCas: ['v-savon', 'v-triglyceride'] },
      enonce: 'On saponifie 0,20 mol d’un triglycéride. Quelle quantité d’ions hydroxyde HO⁻ est consommée, en mol ?',
      format: { kind: 'nombre', attendu: '0.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-triglyceride', contexte: '0.2mol' } },
      diagnostics: [{ si: { valeur: '0.2' }, hypotheses: ['un-ho'] }],
      pourquoiFaux: [{ si: { valeur: '0.2' }, texte: 'Un triglycéride a trois fonctions ester : 3 HO⁻ par molécule, soit 0,60 mol.' }],
      retourJuste: 'Oui : 3 × 0,20.',
      retourFaux: '3 HO⁻ par triglycéride : 0,60 mol.',
    },
    {
      id: 'q-savon',
      accompagnement: { nouveauxCas: ['v-produits', 'v-savon'] },
      enonce: 'Range chaque partie de l’ion carboxylate d’un savon.',
      format: {
        kind: 'classement',
        elements: ['La tête –COO⁻', 'La longue chaîne carbonée', 'La partie qui reste dans l’eau', 'La partie qui s’enfonce dans la graisse'],
        categories: [{ id: 'hydrophile', label: 'Hydrophile' }, { id: 'hydrophobe', label: 'Hydrophobe' }],
        attendu: ['hydrophile', 'hydrophobe', 'hydrophile', 'hydrophobe'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'action-savon', contexte: 'quatre-parties' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'hydrophobe' }, texte: 'La tête chargée –COO⁻ est attirée par l’eau : hydrophile.' },
        { si: { element: 1, categorie: 'hydrophile' }, texte: 'Une chaîne carbonée ressemble à une graisse : hydrophobe.' },
        { si: { element: 2, categorie: 'hydrophobe' }, texte: 'Ce qui reste dans l’eau est hydrophile.' },
        { si: { element: 3, categorie: 'hydrophile' }, texte: 'Ce qui fuit l’eau pour la graisse est hydrophobe.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Tête –COO⁻ hydrophile (dans l’eau), queue carbonée hydrophobe (dans la graisse).',
    },

    // ─── Variantes ───
    {
      id: 'v-produits',
      accompagnement: { nouveauxCas: ['v-totale', 'v-triglyceride'] },
      enonce: 'Compléter : CH₃–CH₂–COO–CH₃ + HO⁻ → … + CH₃OH',
      format: { kind: 'choix', choix: ['CH₃–CH₂–COO⁻', 'CH₃–CH₂–COOH', 'CH₃–CH₂–OH', 'CH₃–COO⁻'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-saponification', contexte: 'propanoate-methyle' } },
      retourJuste: 'Oui : ion propanoate.',
      retourFaux: 'La partie acide devient l’ion propanoate CH₃–CH₂–COO⁻.',
    },
    {
      id: 'v-totale',
      accompagnement: { nouveauxCas: ['v-triglyceride', 't-totale'] },
      enonce: 'La saponification d’un ester est :',
      format: { kind: 'choix', choix: ['lente mais totale', 'rapide et limitée', 'lente et limitée', 'impossible'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caractere-total', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['limitee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Lente mais totale.',
    },
    {
      id: 'v-triglyceride',
      accompagnement: { nouveauxCas: ['v-savon', 'v-produits'] },
      enonce: 'La saponification de 0,05 mol de triglycéride donne combien de moles d’ions carboxylate ?',
      format: { kind: 'nombre', attendu: '0.15' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-triglyceride', contexte: 'carboxylate' } },
      diagnostics: [{ si: { valeur: '0.05' }, hypotheses: ['un-ho'] }],
      retourJuste: 'Oui.',
      retourFaux: '3 × 0,05 = 0,15 mol.',
    },
    {
      id: 'v-savon',
      accompagnement: { nouveauxCas: ['v-produits', 'v-totale'] },
      enonce: 'Quelle partie d’un ion savon est hydrophobe ?',
      format: { kind: 'choix', choix: ['La longue chaîne carbonée', 'Le groupe –COO⁻', 'L’ion Na⁺', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'action-savon', contexte: 'hydrophobe' } },
      retourJuste: 'Oui.',
      retourFaux: 'La chaîne carbonée fuit l’eau : hydrophobe.',
    },

    // ─── Transferts ───
    {
      id: 't-triglyceride',
      enonce: 'Une savonnerie artisanale de Bafoussam saponifie 2 mol d’huile de palme (assimilée à un triglycéride). Combien de moles de soude NaOH faut-il au minimum ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'stoechiometrie-triglyceride', contexte: 'savonnerie' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['un-ho'] }],
      retourJuste: 'Oui : 3 × 2.',
      retourFaux: '3 HO⁻ par triglycéride : 6 mol.',
    },
    {
      id: 't-totale',
      enonce: 'Pour détruire complètement un ester dans un déchet de laboratoire, vaut-il mieux ajouter de l’eau ou de la soude ?',
      format: { kind: 'choix', choix: ['De la soude : la saponification est totale', 'De l’eau : l’hydrolyse est totale', 'Les deux sont équivalents', 'Aucun des deux ne réagit'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caractere-total', contexte: 'dechet' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['limitee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’hydrolyse par l’eau est limitée ; la saponification est totale.',
    },

    // ─── Sondes ───
    {
      id: 's-trois',
      enonce: 'Un triglycéride réagit avec combien d’ions HO⁻ ?',
      format: { kind: 'choix', choix: ['3', '1'], bonne: 0 },
      sonde: { hypothese: 'un-ho', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '3.',
    },
    {
      id: 's-totale',
      enonce: 'La saponification est :',
      format: { kind: 'choix', choix: ['totale', 'limitée'], bonne: 0 },
      sonde: { hypothese: 'limitee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Totale.',
    },

    // ─── Appui ───
    {
      id: 'r-trois',
      appui: 'raisonnement',
      enonce: 'Combien de fonctions ester contient une molécule de triglycéride ?',
      format: { kind: 'choix', choix: ['Trois', 'Une', 'Deux'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['un-ho'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '« Tri » : le glycérol a trois OH, tous estérifiés.' },
        { si: { choix: 2 }, texte: 'Le glycérol a trois OH, pas deux.' },
      ],
      retourJuste: 'Exact : donc 3 HO⁻ par molécule.',
      retourFaux: 'Trois fonctions ester : 3 HO⁻.',
    },
    {
      id: 'g-multiplier',
      appui: 'guidage',
      enonce: 'Combien vaut 3 × 0,20 ?',
      format: { kind: 'nombre', attendu: '0.6' },
      pourquoiFaux: [{ si: { valeur: '0.2' }, texte: 'Il faut multiplier par 3.' }],
      retourJuste: 'Exact : 0,60 mol de HO⁻.',
      retourFaux: '3 × 0,20 = 0,60.',
    },
  ],
};

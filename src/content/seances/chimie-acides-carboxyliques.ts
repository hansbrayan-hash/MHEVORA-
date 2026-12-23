import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides carboxyliques, sous-chapitre « acides carboxyliques ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'oxydation ménagée d'un alcool primaire (chapitre Alcools), qui mène à l'acide.
 */

export const SEANCE_CHIMIE_ACIDES_CARBOXYLIQUES: Seance = {
  id: 'seance-chimie-acides-carboxyliques',
  titre: 'Reconnaître et nommer un acide carboxylique',
  subjectId: 'chimie',
  objectif: 'Reconnaître le groupe carboxyle –COOH, nommer un acide carboxylique (« acide … -oïque », le carbone du groupe étant le n° 1) et savoir que c’est un acide faible.',
  objectifs: [
    'Reconnaître le groupe carboxyle –COOH.',
    'Nommer un acide carboxylique en comptant le carbone du groupe.',
    'Savoir qu’un acide carboxylique est un acide faible.',
    'Écrire l’ion carboxylate correspondant.',
  ],
  chapterId: 'acides-carboxyliques',
  notions: ['esterification'],
  competencyId: 'chimie.esters.equation',
  sousChapitre: 'chimie/acides-carboxyliques/acides-carboxyliques',
  review: 'pending',
  variantes: {
    'q-nom': ['v-nom'],
    'q-groupe': ['v-groupe'],
    'q-faible': ['v-faible'],
    'q-carboxylate': ['v-carboxylate'],
  },
  limite: 'Acides saturés à chaîne simple ; les acides gras se voient avec la saponification.',

  deroule: [
    { kind: 'explication', id: 'e-groupe' },
    { kind: 'question', id: 'q-groupe' },
    { kind: 'question', id: 'q-nom' },
    { kind: 'explication', id: 'e-faible' },
    { kind: 'question', id: 'q-faible' },
    { kind: 'question', id: 'q-carboxylate' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-groupe',
      titre: 'Le groupe carboxyle',
      approches: [
        {
          titre: 'De l’alcool à l’acide',
          texte: 'Tu as vu qu’un alcool primaire, oxydé avec un oxydant en excès, donne un acide carboxylique. Cet acide possède le groupe CARBOXYLE –COOH (un C lié à un =O et à un –OH).\n\nPour le nommer : on compte TOUS les carbones de la chaîne, y compris celui du groupe –COOH (qui porte le n° 1), puis on écrit « acide » + nom de l’alcane + « -oïque ».\nCH₃–COOH : 2 carbones → acide éthanoïque (le vinaigre).\nCH₃–CH₂–COOH : 3 carbones → acide propanoïque.',
        },
        {
          titre: 'Plus simplement',
          texte: 'HCOOH : 1 carbone → acide méthanoïque.\nCH₃–COOH : 2 → éthanoïque.\nCH₃–CH₂–CH₂–COOH : 4 → butanoïque.\n\nLe carbone du –COOH compte dans le total.',
        },
      ],
      exemple: { enonce: 'Nommer CH₃–CH(CH₃)–COOH.', etapes: ['Chaîne principale : 3 carbones avec le C du COOH.', 'Un méthyle sur le carbone 2.', 'Acide 2-méthylpropanoïque.'] },
    },
    {
      id: 'e-faible',
      titre: 'Un acide faible',
      approches: [
        {
          titre: 'Réaction partielle avec l’eau',
          texte: 'Tu sais ce qu’est un acide : une espèce qui cède un ion H⁺. Un acide carboxylique cède le H de son groupe –COOH, mais seulement PARTIELLEMENT : c’est un acide FAIBLE.\nR–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺\n\nL’ion R–COO⁻ s’appelle ion CARBOXYLATE : on remplace « acide …-oïque » par « ion …-oate ». CH₃–COO⁻ : ion éthanoate.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Double flèche ⇌ : la plupart des molécules d’acide restent intactes.\nAcide éthanoïque → ion éthanoate ; acide méthanoïque → ion méthanoate.',
        },
      ],
      exemple: { enonce: 'Acide propanoïque dans l’eau.', etapes: ['CH₃–CH₂–COOH + H₂O ⇌ CH₃–CH₂–COO⁻ + H₃O⁺.', 'Ion propanoate.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Groupe carboxyle –COOH. Nom : « acide » + alcane + « -oïque » ; le C du COOH est le n° 1 et compte.\nAcide faible : R–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺.\nIon carboxylate : « …-oate ».',
        },
        {
          titre: 'Se vérifier',
          texte: 'CH₃–COOH a bien 2 carbones : éthanoïque, pas méthanoïque.',
        },
      ],
      exemple: { enonce: 'HCOOH.', etapes: ['Acide méthanoïque ; ion méthanoate.'] },
    },
    {
      id: 'x-carbone',
      titre: 'Le carbone du COOH compte',
      approches: [
        {
          titre: 'Compter tous les carbones',
          texte: 'Dans CH₃–COOH, il y a le carbone du CH₃ ET le carbone du COOH : 2 carbones, donc acide éthanoïque. Oublier le carbone du groupe fait perdre un carbone au nom (on dirait à tort « méthanoïque »).',
        },
        {
          titre: 'Repère',
          texte: 'Le carbone du –COOH porte toujours le numéro 1.',
        },
      ],
      exemple: { enonce: 'CH₃–CH₂–CH₂–COOH.', etapes: ['3 + 1 = 4 carbones.', 'Acide butanoïque.'] },
    },
    {
      id: 'x-faible',
      titre: 'Faible : réaction partielle',
      approches: [
        {
          titre: 'Pas une réaction totale',
          texte: 'Un acide fort (comme HCl) réagit totalement avec l’eau. Un acide carboxylique, lui, réagit partiellement : une petite partie seulement des molécules cède son H⁺. C’est pourquoi on écrit une double flèche et qu’une solution d’acide éthanoïque a un pH plus élevé qu’une solution de HCl de même concentration.',
        },
        {
          titre: 'Repère',
          texte: 'Acide carboxylique = acide faible = double flèche ⇌.',
        },
      ],
      exemple: { enonce: 'Acide éthanoïque à 0,01 mol/L.', etapes: ['pH ≈ 3,4, et non 2 : réaction partielle.'] },
    },
  ],

  hypotheses: [
    { id: 'carbone-oublie', erreurId: 'chimie.acides-carboxyliques.carbone-cooh-oublie', libelle: 'tu as peut-être oublié de compter le carbone du groupe –COOH', sondes: ['s-carbone'], explication: 'x-carbone', transferts: ['t-nom'] },
    { id: 'acide-fort', erreurId: 'chimie.acides-carboxyliques.acide-fort', libelle: 'tu penses peut-être qu’un acide carboxylique réagit totalement avec l’eau', sondes: ['s-faible'], explication: 'x-faible', transferts: ['t-faible'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-groupe',
      accompagnement: { nouveauxCas: ['v-nom', 'v-groupe'] },
      enonce: 'Lequel de ces composés est un acide carboxylique ?',
      format: { kind: 'choix', choix: ['CH₃–CH₂–COOH', 'CH₃–CH₂–OH', 'CH₃–CO–CH₃', 'CH₃–CHO'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-groupe', contexte: 'quatre-composes' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '–OH seul sur un carbone tétragonal : c’est un alcool.' },
        { si: { choix: 2 }, texte: 'C=O au milieu de la chaîne : c’est une cétone.' },
        { si: { choix: 3 }, texte: '–CHO en bout de chaîne : c’est un aldéhyde.' },
      ],
      retourJuste: 'Oui : le groupe –COOH.',
      retourFaux: 'L’acide carboxylique porte le groupe –COOH.',
    },
    {
      id: 'q-nom',
      accompagnement: { raisonnement: 'r-carbone', guidage: ['g-compter'], nouveauxCas: ['v-faible', 'v-nom'] },
      enonce: 'Quel est le nom de CH₃–CH₂–COOH ?',
      format: { kind: 'choix', choix: ['Acide propanoïque', 'Acide éthanoïque', 'Acide butanoïque', 'Propanol'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-acide', contexte: 'propanoique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carbone-oublie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le carbone du COOH : CH₃, CH₂ et COOH font 3 carbones.' },
        { si: { choix: 2 }, texte: 'Il n’y a que 3 carbones, pas 4.' },
        { si: { choix: 3 }, texte: 'Le propanol est un alcool (–OH), pas un acide (–COOH).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3 carbones, dont celui du COOH : acide propanoïque.',
    },
    {
      id: 'q-faible',
      accompagnement: { nouveauxCas: ['v-carboxylate', 'v-faible'] },
      enonce: 'Comment s’écrit correctement la réaction de l’acide éthanoïque avec l’eau ?',
      format: { kind: 'choix', choix: ['CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺', 'CH₃COOH + H₂O → CH₃COO⁻ + H₃O⁺ (totale)', 'CH₃COOH → CH₃ + COOH', 'CH₃COOH + H₂O → CH₃CH₂OH + O₂'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acide-faible', contexte: 'equation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['acide-fort'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La réaction est partielle : acide faible, double flèche.' },
        { si: { choix: 2 }, texte: 'L’acide cède un ion H⁺ ; la chaîne n’est pas coupée.' },
        { si: { choix: 3 }, texte: 'Un acide ne redevient pas alcool au contact de l’eau.' },
      ],
      retourJuste: 'Oui : acide faible, réaction partielle.',
      retourFaux: 'Acide faible : double flèche, CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺.',
    },
    {
      id: 'q-carboxylate',
      accompagnement: { nouveauxCas: ['v-groupe', 'v-carboxylate'] },
      enonce: 'Quel est le nom de l’ion HCOO⁻ ?',
      format: { kind: 'choix', choix: ['Ion méthanoate', 'Ion éthanoate', 'Acide méthanoïque', 'Ion méthanolate'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-carboxylate', contexte: 'methanoate' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'HCOO⁻ n’a qu’un seul carbone : méthanoate.' },
        { si: { choix: 2 }, texte: 'L’acide est la forme HCOOH, non chargée.' },
        { si: { choix: 3 }, texte: 'Le méthanolate CH₃O⁻ vient du méthanol, un alcool.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '1 carbone, terminaison « -oate » : ion méthanoate.',
    },

    // ─── Variantes ───
    {
      id: 'v-groupe',
      accompagnement: { nouveauxCas: ['v-nom', 'v-faible'] },
      enonce: 'Le groupe carboxyle s’écrit :',
      format: { kind: 'choix', choix: ['–COOH', '–OH', '–CHO', '–NH₂'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-groupe', contexte: 'formule' } },
      retourJuste: 'Oui.',
      retourFaux: 'Carboxyle : –COOH.',
    },
    {
      id: 'v-nom',
      accompagnement: { nouveauxCas: ['v-faible', 't-nom'] },
      enonce: 'Quel est le nom de CH₃–CH₂–CH₂–COOH ?',
      format: { kind: 'choix', choix: ['Acide butanoïque', 'Acide propanoïque', 'Acide pentanoïque', 'Butanal'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-acide', contexte: 'butanoique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carbone-oublie'] }],
      retourJuste: 'Oui.',
      retourFaux: '4 carbones avec celui du COOH : acide butanoïque.',
    },
    {
      id: 'v-faible',
      accompagnement: { nouveauxCas: ['v-carboxylate', 'v-groupe'] },
      enonce: 'Un acide carboxylique est un acide :',
      format: { kind: 'choix', choix: ['faible (réaction partielle avec l’eau)', 'fort (réaction totale avec l’eau)', 'qui ne réagit pas avec l’eau', 'basique'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acide-faible', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['acide-fort'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Acide faible : réaction partielle.',
    },
    {
      id: 'v-carboxylate',
      accompagnement: { nouveauxCas: ['v-groupe', 'v-nom'] },
      enonce: 'Quelle est la formule de l’ion propanoate ?',
      format: { kind: 'choix', choix: ['CH₃–CH₂–COO⁻', 'CH₃–COO⁻', 'CH₃–CH₂–COOH', 'CH₃–CH₂–CH₂O⁻'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-carboxylate', contexte: 'propanoate' } },
      retourJuste: 'Oui.',
      retourFaux: 'Acide propanoïque sans son H acide : CH₃–CH₂–COO⁻.',
    },

    // ─── Transferts ───
    {
      id: 't-nom',
      enonce: 'Le beurre rance doit son odeur à un acide de formule CH₃–CH₂–CH₂–COOH. Quel est son nom officiel ?',
      format: { kind: 'choix', choix: ['Acide butanoïque', 'Acide propanoïque', 'Acide butyrique 3', 'Acide éthanoïque'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-acide', contexte: 'beurre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carbone-oublie'] }],
      retourJuste: 'Oui.',
      retourFaux: '4 carbones : acide butanoïque.',
    },
    {
      id: 't-faible',
      enonce: 'Deux solutions ont la même concentration 0,01 mol/L : acide chlorhydrique et acide éthanoïque. Laquelle a le pH le plus élevé ?',
      format: { kind: 'choix', choix: ['L’acide éthanoïque', 'L’acide chlorhydrique', 'Elles ont le même pH', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'acide-faible', contexte: 'comparaison-ph' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['acide-fort'] }],
      retourJuste: 'Oui : acide faible, moins d’ions H₃O⁺.',
      retourFaux: 'L’acide éthanoïque, faible, libère moins de H₃O⁺ : pH plus élevé.',
    },

    // ─── Sondes ───
    {
      id: 's-carbone',
      enonce: 'Pour nommer un acide carboxylique, le carbone du groupe –COOH :',
      format: { kind: 'choix', choix: ['est compté (c’est le n° 1)', 'n’est pas compté'], bonne: 0 },
      sonde: { hypothese: 'carbone-oublie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il est compté.',
    },
    {
      id: 's-faible',
      enonce: 'La réaction d’un acide carboxylique avec l’eau est :',
      format: { kind: 'choix', choix: ['partielle', 'totale'], bonne: 0 },
      sonde: { hypothese: 'acide-fort', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Partielle.',
    },

    // ─── Appui ───
    {
      id: 'r-carbone',
      appui: 'raisonnement',
      enonce: 'Dans CH₃–CH₂–COOH, le carbone du groupe –COOH fait-il partie de la chaîne qu’on compte pour le nom ?',
      format: { kind: 'choix', choix: ['Oui, c’est le carbone n° 1', 'Non, on ne compte que CH₃ et CH₂'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carbone-oublie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le C du COOH est un vrai carbone de la chaîne : on le compte.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Oui : il porte le n° 1.',
    },
    {
      id: 'g-compter',
      appui: 'guidage',
      enonce: 'Combien de carbones au total dans CH₃–CH₂–COOH ?',
      format: { kind: 'nombre', attendu: '3' },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['carbone-oublie'] }],
      pourquoiFaux: [{ si: { valeur: '2' }, texte: 'Tu n’as pas compté le C du COOH : CH₃ + CH₂ + COOH = 3.' }],
      retourJuste: 'Exact : propane → acide propanoïque.',
      retourFaux: '3 carbones : acide propanoïque.',
    },
  ],
};

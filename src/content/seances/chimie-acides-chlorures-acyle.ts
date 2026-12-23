import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides carboxyliques, sous-chapitre « chlorures d'acyle ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le groupe carboxyle –COOH (séance précédente).
 */

export const SEANCE_CHIMIE_ACIDES_CHLORURES_ACYLE: Seance = {
  id: 'seance-chimie-acides-chlorures-acyle',
  titre: 'Les chlorures d’acyle',
  subjectId: 'chimie',
  objectif: 'Reconnaître un chlorure d’acyle R–COCl (le –OH du groupe carboxyle remplacé par –Cl), le nommer (« chlorure de …-oyle ») et savoir qu’avec un alcool il donne un ester par une réaction rapide et totale.',
  objectifs: [
    'Reconnaître le groupe –COCl.',
    'Nommer un chlorure d’acyle.',
    'Écrire la réaction d’un chlorure d’acyle avec un alcool.',
    'Savoir que cette réaction est rapide et totale.',
  ],
  chapterId: 'acides-carboxyliques',
  notions: ['esterification'],
  competencyId: 'chimie.esters.equation',
  sousChapitre: 'chimie/acides-carboxyliques/chlorures-acyle',
  review: 'pending',
  variantes: {
    'q-groupe': ['v-groupe'],
    'q-nom': ['v-nom'],
    'q-produits': ['v-produits'],
    'q-totale': ['v-totale'],
  },
  limite: 'Préparation des chlorures d’acyle (par SOCl₂ ou PCl₅) citée sans être exigée.',

  deroule: [
    { kind: 'explication', id: 'e-groupe' },
    { kind: 'question', id: 'q-groupe' },
    { kind: 'question', id: 'q-nom' },
    { kind: 'explication', id: 'e-reaction' },
    { kind: 'question', id: 'q-produits' },
    { kind: 'question', id: 'q-totale' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-groupe',
      titre: 'Remplacer –OH par –Cl',
      approches: [
        {
          titre: 'Un dérivé de l’acide',
          texte: 'Tu connais le groupe carboxyle –COOH. Si l’on remplace son –OH par un atome de chlore –Cl, on obtient un CHLORURE D’ACYLE : R–COCl.\n\nNom : « chlorure de » + nom de l’alcane + « -oyle ».\nCH₃–COCl : chlorure d’éthanoyle.\nCH₃–CH₂–COCl : chlorure de propanoyle.\n\nComme pour l’acide, le carbone du groupe compte dans la chaîne.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide éthanoïque CH₃–COOH → chlorure d’éthanoyle CH₃–COCl.\n« -oïque » devient « -oyle ».',
        },
      ],
      exemple: { enonce: 'Nommer CH₃–CH₂–CH₂–COCl.', etapes: ['4 carbones.', 'Chlorure de butanoyle.'] },
    },
    {
      id: 'e-reaction',
      titre: 'Une estérification rapide et totale',
      approches: [
        {
          titre: 'Avec un alcool',
          texte: 'Tu sais reconnaître R–COCl. Il est beaucoup plus RÉACTIF que l’acide. Avec un alcool, il donne un ESTER et du chlorure d’hydrogène :\nR–COCl + R′–OH → R–COO–R′ + HCl\n\nCette réaction est RAPIDE et TOTALE (simple flèche), alors que l’estérification par l’acide est lente et limitée. C’est pourquoi on l’utilise pour obtenir un bon rendement.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le Cl part avec le H de l’alcool : HCl.\nCH₃–COCl + CH₃–CH₂OH → CH₃–COO–CH₂–CH₃ + HCl (éthanoate d’éthyle).',
        },
      ],
      exemple: { enonce: 'Chlorure d’éthanoyle + méthanol.', etapes: ['CH₃–COCl + CH₃OH → CH₃–COO–CH₃ + HCl.', 'Éthanoate de méthyle, rendement proche de 100 %.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Chlorure d’acyle : R–COCl, « chlorure de …-oyle ».\nR–COCl + R′–OH → R–COO–R′ + HCl : rapide et totale.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le sous-produit est HCl, pas de l’eau.',
        },
      ],
      exemple: { enonce: 'Chlorure de propanoyle + éthanol.', etapes: ['Propanoate d’éthyle + HCl.'] },
    },
    {
      id: 'x-totale',
      titre: 'Plus réactif que l’acide',
      approches: [
        {
          titre: 'Totale, pas limitée',
          texte: 'Avec l’acide carboxylique, l’estérification est lente et limitée (environ 67 % avec un alcool primaire), car l’eau formée peut hydrolyser l’ester. Avec le chlorure d’acyle, il ne se forme pas d’eau mais du HCl : la réaction est rapide et totale.',
        },
        {
          titre: 'Repère',
          texte: 'Dérivé plus réactif = flèche simple = rendement proche de 100 %.',
        },
      ],
      exemple: { enonce: '0,1 mol de CH₃COCl + excès d’éthanol.', etapes: ['0,1 mol d’ester.'] },
    },
    {
      id: 'x-produits',
      titre: 'Le sous-produit est HCl',
      approches: [
        {
          titre: 'Qui part avec qui ?',
          texte: 'L’ester R–COO–R′ se forme en liant le C=O du chlorure à l’oxygène de l’alcool. Ce qui reste, c’est le Cl du chlorure et le H du –OH de l’alcool : ils forment HCl. Il n’y a pas d’eau, puisque le chlorure n’a pas de –OH.',
        },
        {
          titre: 'Contrôle',
          texte: 'Avec l’acide : sous-produit H₂O. Avec le chlorure d’acyle : HCl.',
        },
      ],
      exemple: { enonce: 'CH₃COCl + C₂H₅OH.', etapes: ['CH₃COOC₂H₅ + HCl.'] },
    },
  ],

  hypotheses: [
    { id: 'limitee', erreurId: 'chimie.acides-carboxyliques.chlorure-reaction-limitee', libelle: 'tu penses peut-être que la réaction d’un chlorure d’acyle avec un alcool est limitée comme celle de l’acide', sondes: ['s-totale'], explication: 'x-totale', transferts: ['t-totale'] },
    { id: 'eau-produit', erreurId: 'chimie.acides-carboxyliques.chlorure-sous-produit-eau', libelle: 'tu as peut-être écrit de l’eau au lieu de HCl comme sous-produit', sondes: ['s-produits'], explication: 'x-produits', transferts: ['t-produits'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-groupe',
      accompagnement: { nouveauxCas: ['v-nom', 'v-groupe'] },
      enonce: 'Lequel de ces composés est un chlorure d’acyle ?',
      format: { kind: 'choix', choix: ['CH₃–COCl', 'CH₃–CH₂Cl', 'CH₃–COOH', 'NaCl'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-chlorure', contexte: 'quatre-composes' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le Cl est sur un carbone sans C=O : c’est un chloroalcane.' },
        { si: { choix: 2 }, texte: 'C’est l’acide éthanoïque, avec –OH et non –Cl.' },
        { si: { choix: 3 }, texte: 'NaCl est un sel minéral, pas un composé organique.' },
      ],
      retourJuste: 'Oui : le groupe –COCl.',
      retourFaux: 'Le chlorure d’acyle porte le groupe –COCl (C=O et Cl sur le même carbone).',
    },
    {
      id: 'q-nom',
      accompagnement: { nouveauxCas: ['v-produits', 'v-nom'] },
      enonce: 'Quel est le nom de CH₃–CH₂–COCl ?',
      format: { kind: 'choix', choix: ['Chlorure de propanoyle', 'Chlorure d’éthanoyle', 'Chloropropane', 'Acide propanoïque'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-chlorure', contexte: 'propanoyle' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le carbone du COCl compte : 3 carbones, propanoyle.' },
        { si: { choix: 2 }, texte: 'Le chloropropane n’a pas de C=O.' },
        { si: { choix: 3 }, texte: 'L’acide aurait –OH à la place du –Cl.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3 carbones, terminaison « -oyle » : chlorure de propanoyle.',
    },
    {
      id: 'q-produits',
      accompagnement: { raisonnement: 'r-produits', guidage: ['g-reste'], nouveauxCas: ['v-totale', 'v-produits'] },
      enonce: 'Quels sont les produits de CH₃–COCl + CH₃–CH₂OH ?',
      format: { kind: 'choix', choix: ['CH₃–COO–CH₂–CH₃ + HCl', 'CH₃–COO–CH₂–CH₃ + H₂O', 'CH₃–COOH + CH₃–CH₂Cl', 'CH₃–CO–CH₂–CH₃ + HClO'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-chlorure', contexte: 'ethanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le chlorure n’a pas de –OH : le Cl part avec le H de l’alcool, formant HCl.' },
        { si: { choix: 2 }, texte: 'L’ester se forme : le groupe C=O se lie à l’oxygène de l’alcool.' },
        { si: { choix: 3 }, texte: 'Le produit est un ester (–COO–), pas une cétone.' },
      ],
      retourJuste: 'Oui : éthanoate d’éthyle + HCl.',
      retourFaux: 'CH₃–COCl + C₂H₅OH → CH₃–COO–C₂H₅ + HCl.',
    },
    {
      id: 'q-totale',
      accompagnement: { nouveauxCas: ['v-groupe', 'v-totale'] },
      enonce: 'Par rapport à l’estérification par l’acide, celle par un chlorure d’acyle est :',
      format: { kind: 'choix', choix: ['rapide et totale', 'lente et limitée', 'rapide mais limitée à 67 %', 'impossible'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caracteristiques', contexte: 'comparaison' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['limitee'] }, { si: { choix: 2 }, hypotheses: ['limitee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Lente et limitée, c’est l’estérification par l’ACIDE.' },
        { si: { choix: 2 }, texte: '67 % est la limite avec l’acide ; ici il n’y a pas d’eau pour hydrolyser l’ester : totale.' },
        { si: { choix: 3 }, texte: 'Elle est très facile : le chlorure est très réactif.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Chlorure d’acyle : rapide et totale.',
    },

    // ─── Variantes ───
    {
      id: 'v-groupe',
      accompagnement: { nouveauxCas: ['v-nom', 'v-produits'] },
      enonce: 'On obtient un chlorure d’acyle à partir de l’acide en remplaçant :',
      format: { kind: 'choix', choix: ['le –OH du groupe COOH par –Cl', 'le =O par –Cl', 'un H de la chaîne par –Cl', 'tout le COOH par Cl'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-chlorure', contexte: 'definition' } },
      retourJuste: 'Oui.',
      retourFaux: 'On remplace le –OH par –Cl : R–COCl.',
    },
    {
      id: 'v-nom',
      accompagnement: { nouveauxCas: ['v-produits', 'v-totale'] },
      enonce: 'Quelle est la formule du chlorure d’éthanoyle ?',
      format: { kind: 'choix', choix: ['CH₃–COCl', 'CH₃–CH₂Cl', 'Cl–CH₂–COOH', 'CH₃–CH₂–COCl'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-chlorure', contexte: 'ethanoyle' } },
      retourJuste: 'Oui.',
      retourFaux: '2 carbones avec –COCl : CH₃–COCl.',
    },
    {
      id: 'v-produits',
      accompagnement: { nouveauxCas: ['v-totale', 't-produits'] },
      enonce: 'Compléter : CH₃–COCl + CH₃OH → CH₃–COO–CH₃ + …',
      format: { kind: 'choix', choix: ['HCl', 'H₂O', 'Cl₂', 'H₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-chlorure', contexte: 'methanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-produit'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le Cl et le H de l’alcool : HCl.',
    },
    {
      id: 'v-totale',
      accompagnement: { nouveauxCas: ['v-groupe', 'v-nom'] },
      enonce: 'On fait réagir 0,2 mol de chlorure d’éthanoyle avec un excès d’éthanol. Quantité d’ester obtenue, en mol ?',
      format: { kind: 'nombre', attendu: '0.2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caracteristiques', contexte: 'quantite' } },
      diagnostics: [{ si: { valeur: '0.134' }, hypotheses: ['limitee'] }, { si: { valeur: '0.13' }, hypotheses: ['limitee'] }],
      retourJuste: 'Oui : réaction totale.',
      retourFaux: 'Réaction totale, 1 pour 1 : 0,2 mol.',
    },

    // ─── Transferts ───
    {
      id: 't-totale',
      enonce: 'Un parfumeur veut fabriquer un ester avec le meilleur rendement possible. Que doit-il utiliser avec l’alcool ?',
      format: { kind: 'choix', choix: ['Un chlorure d’acyle', 'L’acide carboxylique', 'De l’eau', 'Un alcane'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caracteristiques', contexte: 'parfum' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['limitee'] }],
      retourJuste: 'Oui : réaction totale.',
      retourFaux: 'Le chlorure d’acyle donne une réaction totale ; l’acide est limité.',
    },
    {
      id: 't-produits',
      enonce: 'Lors de la synthèse d’un ester à partir d’un chlorure d’acyle, un papier pH humide placé au-dessus du ballon devient rouge. Quel gaz s’échappe ?',
      format: { kind: 'choix', choix: ['Le chlorure d’hydrogène HCl', 'La vapeur d’eau', 'Le dihydrogène', 'Le dioxygène'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-chlorure', contexte: 'papier-ph' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-produit'] }],
      retourJuste: 'Oui : HCl est acide.',
      retourFaux: 'Le sous-produit est HCl, un gaz acide.',
    },

    // ─── Sondes ───
    {
      id: 's-totale',
      enonce: 'La réaction d’un chlorure d’acyle avec un alcool est :',
      format: { kind: 'choix', choix: ['totale', 'limitée'], bonne: 0 },
      sonde: { hypothese: 'limitee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Totale.',
    },
    {
      id: 's-produits',
      enonce: 'Le sous-produit de R–COCl + R′–OH est :',
      format: { kind: 'choix', choix: ['HCl', 'H₂O'], bonne: 0 },
      sonde: { hypothese: 'eau-produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'HCl.',
    },

    // ─── Appui ───
    {
      id: 'r-produits',
      appui: 'raisonnement',
      enonce: 'Un chlorure d’acyle R–COCl possède-t-il un groupe –OH qui pourrait former de l’eau ?',
      format: { kind: 'choix', choix: ['Non, il a un Cl à la place', 'Oui, comme l’acide'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-produit'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Justement, le –OH de l’acide a été remplacé par –Cl.' }],
      retourJuste: 'Exact : pas d’eau possible.',
      retourFaux: 'Non : le –OH est remplacé par –Cl.',
    },
    {
      id: 'g-reste',
      appui: 'guidage',
      enonce: 'L’ester se forme. Il reste le Cl du chlorure et le H de l’alcool. Que forment-ils ?',
      format: { kind: 'choix', choix: ['HCl', 'H₂O', 'Cl₂'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['eau-produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'H₂O demanderait un oxygène ; il est resté dans l’ester.' },
        { si: { choix: 2 }, texte: 'Il n’y a qu’un seul Cl.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'H + Cl = HCl.',
    },
  ],
};

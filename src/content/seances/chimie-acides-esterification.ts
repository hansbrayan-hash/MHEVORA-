import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides carboxyliques, sous-chapitre « estérification et hydrolyse ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : les esters (séance précédente) et l'avancement d'une réaction (première).
 */

export const SEANCE_CHIMIE_ACIDES_ESTERIFICATION: Seance = {
  id: 'seance-chimie-acides-esterification',
  titre: 'Estérification et hydrolyse',
  subjectId: 'chimie',
  objectif: 'Écrire l’équilibre acide + alcool ⇌ ester + eau, connaître ses caractéristiques (lente, limitée, athermique) et calculer un rendement (67 % pour un mélange équimolaire avec un alcool primaire).',
  objectifs: [
    'Écrire l’équation de l’estérification et de l’hydrolyse.',
    'Connaître les caractéristiques : lente, limitée, athermique.',
    'Calculer un rendement à partir de l’acide restant.',
    'Connaître les rendements selon la classe de l’alcool.',
  ],
  chapterId: 'acides-carboxyliques',
  notions: ['esterification'],
  competencyId: 'chimie.acides.rendement',
  sousChapitre: 'chimie/acides-carboxyliques/esterification-hydrolyse',
  review: 'pending',
  variantes: {
    'q-equation': ['v-equation'],
    'q-caracteristiques': ['v-caracteristiques'],
    'q-rendement': ['v-rendement'],
    'q-classe': ['v-classe'],
  },
  limite: 'Calculs avec mélanges équimolaires ; la constante d’équilibre n’est pas au programme ici.',

  deroule: [
    { kind: 'explication', id: 'e-equilibre' },
    { kind: 'question', id: 'q-equation' },
    { kind: 'question', id: 'q-caracteristiques' },
    { kind: 'explication', id: 'e-rendement' },
    { kind: 'question', id: 'q-rendement' },
    { kind: 'question', id: 'q-classe' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-equilibre',
      titre: 'Deux réactions inverses',
      approches: [
        {
          titre: 'Estérification et hydrolyse',
          texte: 'Tu sais nommer un ester. On peut aussi le fabriquer directement à partir d’un acide et d’un alcool : c’est l’ESTÉRIFICATION. L’eau formée peut réagir avec l’ester et redonner l’acide et l’alcool : c’est l’HYDROLYSE.\nR–COOH + R′–OH ⇌ R–COO–R′ + H₂O\n\nCes deux réactions sont LENTES, LIMITÉES et ATHERMIQUES (ni chaleur absorbée ni dégagée). Elles mènent au même état d’équilibre, où les quatre espèces coexistent.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide + alcool → ester + eau, mais pas jusqu’au bout : on s’arrête à un équilibre.\nUn acide (H₂SO₄) et le chauffage accélèrent la réaction sans changer l’équilibre.',
        },
      ],
      exemple: { enonce: 'Acide éthanoïque + éthanol.', etapes: ['CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.', 'Éthanoate d’éthyle et eau.'] },
    },
    {
      id: 'e-rendement',
      titre: 'Calculer le rendement',
      approches: [
        {
          titre: 'Ester obtenu sur ester attendu',
          texte: 'Tu sais que la réaction est limitée. Le RENDEMENT mesure jusqu’où elle va :\nr = n(ester obtenu) / n(ester attendu si la réaction était totale).\n\nOn dose souvent l’ACIDE RESTANT. L’ester formé = acide de départ − acide restant.\nExemple : 0,50 mol d’acide et 0,50 mol d’éthanol ; il reste 0,17 mol d’acide. On range tout dans un TABLEAU D’AVANCEMENT : chaque réactif perd x, chaque produit gagne x. Ester = 0,50 − 0,17 = 0,33 mol. r = 0,33 / 0,50 = 0,66, soit 66 %.',
          tableau: { entetes: ['Quantités (mol)', 'Acide', 'Alcool', 'Ester', 'Eau'], lignes: [['Départ', '0,50', '0,50', '0', '0'], ['En cours', '0,50 − x', '0,50 − x', 'x', 'x'], ['Équilibre', '**0,17**', '0,17', '**0,33**', '0,33']], legende: 'À l’équilibre, 0,50 − x = 0,17, donc x = 0,33 mol d’ester. Si la réaction était totale, x irait jusqu’à 0,50.' },
        },
        {
          titre: 'Les valeurs à connaître',
          texte: 'Mélange équimolaire (autant d’acide que d’alcool) :\n• alcool primaire : environ 67 % ;\n• alcool secondaire : environ 60 % ;\n• alcool tertiaire : environ 5 %.',
        },
      ],
      exemple: { enonce: '1 mol d’acide, 1 mol de propan-2-ol.', etapes: ['Alcool secondaire.', 'Environ 0,60 mol d’ester à l’équilibre.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'R–COOH + R′–OH ⇌ R–COO–R′ + H₂O : lente, limitée, athermique.\nr = n(ester obtenu) / n(ester attendu) ; ester = acide initial − acide restant.\nÉquimolaire : 67 % (primaire), 60 % (secondaire), 5 % (tertiaire).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le rendement ne dépasse jamais 100 % ; ici il reste nettement en dessous.',
        },
      ],
      exemple: { enonce: '0,2 mol d’ester attendu, 0,13 mol obtenu.', etapes: ['r = 65 %.'] },
    },
    {
      id: 'x-rendement',
      titre: 'On dose l’acide qui reste',
      approches: [
        {
          titre: 'Ester formé = acide consommé',
          texte: 'Le dosage donne l’acide RESTANT, pas l’ester. Chaque molécule d’ester formée a consommé une molécule d’acide. Donc n(ester) = n(acide initial) − n(acide restant). Diviser l’acide restant par l’acide initial donne la part qui n’a PAS réagi, pas le rendement.',
        },
        {
          titre: 'Contrôle',
          texte: '0,17 / 0,50 = 34 % (acide resté) ; le rendement est 100 − 34 = 66 %.',
        },
      ],
      exemple: { enonce: '1 mol d’acide, 0,33 mol restant.', etapes: ['Ester : 0,67 mol.', 'r = 67 %.'] },
    },
    {
      id: 'x-limitee',
      titre: 'Une réaction limitée',
      approches: [
        {
          titre: 'L’hydrolyse la freine',
          texte: 'À mesure que l’ester et l’eau se forment, l’hydrolyse les retransforme en acide et alcool. Les deux réactions finissent par se compenser : c’est l’équilibre. La réaction ne peut donc pas être totale, même si on attend longtemps.',
        },
        {
          titre: 'Repère',
          texte: 'Double flèche ⇌ = limitée. Pour une réaction totale, il faut un chlorure d’acyle ou un anhydride.',
        },
      ],
      exemple: { enonce: 'On attend une semaine.', etapes: ['Toujours environ 67 % avec un alcool primaire.'] },
    },
  ],

  hypotheses: [
    { id: 'rendement-restant', erreurId: 'chimie.acides-carboxyliques.rendement-acide-restant', libelle: 'tu as peut-être calculé le rendement avec l’acide restant au lieu de l’ester formé', sondes: ['s-rendement'], explication: 'x-rendement', transferts: ['t-rendement'] },
    { id: 'totale', erreurId: 'chimie.acides-carboxyliques.esterification-totale', libelle: 'tu penses peut-être que l’estérification par un acide est totale', sondes: ['s-limitee'], explication: 'x-limitee', transferts: ['t-limitee'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-equation',
      accompagnement: { nouveauxCas: ['v-caracteristiques', 'v-equation'] },
      enonce: 'Quels sont les produits de l’estérification de l’acide éthanoïque par le méthanol ?',
      format: { kind: 'choix', choix: ['Éthanoate de méthyle + eau', 'Méthanoate d’éthyle + eau', 'Éthanoate de méthyle + HCl', 'Éthanal + méthanal'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-esterification', contexte: 'methanol' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La partie acide (2 C) donne « éthanoate », la partie alcool (1 C) donne « méthyle ».' },
        { si: { choix: 2 }, texte: 'HCl se forme avec un chlorure d’acyle ; avec l’acide, c’est de l’eau.' },
        { si: { choix: 3 }, texte: 'Les aldéhydes se forment par oxydation, pas par estérification.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O.',
    },
    {
      id: 'q-caracteristiques',
      accompagnement: { nouveauxCas: ['v-rendement', 'v-caracteristiques'] },
      enonce: 'L’estérification entre un acide carboxylique et un alcool est :',
      format: { kind: 'choix', choix: ['lente, limitée et athermique', 'rapide, totale et exothermique', 'lente mais totale', 'rapide et limitée'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'caracteristiques', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['totale'] }, { si: { choix: 2 }, hypotheses: ['totale'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Rapide et totale : c’est le cas du chlorure d’acyle, pas de l’acide.' },
        { si: { choix: 2 }, texte: 'L’hydrolyse inverse l’empêche d’être totale.' },
        { si: { choix: 3 }, texte: 'Elle est lente : il faut chauffer et ajouter un catalyseur.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Lente, limitée, athermique.',
    },
    {
      id: 'q-rendement',
      accompagnement: { raisonnement: 'r-rendement', guidage: ['g-ester'], nouveauxCas: ['v-classe', 'v-rendement'] },
      enonce: 'On mélange 0,50 mol d’acide éthanoïque et 0,50 mol d’éthanol. À l’équilibre, il reste 0,17 mol d’acide. Quel est le rendement, en % (à 1 près) ?',
      tableau: { entetes: ['Quantités (mol)', 'Acide', 'Alcool', 'Ester', 'Eau'], lignes: [['Départ', '0,50', '0,50', '0', '0'], ['En cours', '0,50 − x', '0,50 − x', 'x', 'x'], ['Équilibre', '0,17', '0,17', '?', '?']] },
      format: { kind: 'nombre', attendu: '66', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'rendement', contexte: 'acide-restant' } },
      diagnostics: [{ si: { valeur: '34' }, hypotheses: ['rendement-restant'] }],
      pourquoiFaux: [{ si: { valeur: '34' }, texte: '34 % est la part d’acide qui n’a pas réagi. Ester formé : 0,50 − 0,17 = 0,33 mol, soit 66 %.' }],
      retourJuste: 'Oui : 0,33 / 0,50.',
      retourFaux: 'Ester = 0,50 − 0,17 = 0,33 mol ; r = 0,33 / 0,50 = 66 %.',
    },
    {
      id: 'q-classe',
      accompagnement: { nouveauxCas: ['v-equation', 'v-classe'] },
      enonce: 'Range chaque alcool (mélange équimolaire avec un acide) selon le rendement approximatif.',
      format: {
        kind: 'classement',
        elements: ['Éthanol (primaire)', 'Propan-2-ol (secondaire)', '2-méthylpropan-2-ol (tertiaire)'],
        categories: [{ id: '67', label: 'environ 67 %' }, { id: '60', label: 'environ 60 %' }, { id: '5', label: 'environ 5 %' }],
        attendu: ['67', '60', '5'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'rendement-classe', contexte: 'trois-alcools' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: '60' }, texte: 'Avec un alcool primaire, le rendement est le plus élevé : environ 67 %.' },
        { si: { element: 1, categorie: '67' }, texte: 'Secondaire : un peu moins, environ 60 %.' },
        { si: { element: 2, categorie: '60' }, texte: 'Tertiaire : très faible, environ 5 %.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Primaire 67 %, secondaire 60 %, tertiaire 5 %.',
    },

    // ─── Variantes ───
    {
      id: 'v-equation',
      accompagnement: { nouveauxCas: ['v-caracteristiques', 'v-rendement'] },
      enonce: 'Quel couple acide + alcool donne le propanoate d’éthyle ?',
      format: { kind: 'choix', choix: ['Acide propanoïque + éthanol', 'Acide éthanoïque + propan-1-ol', 'Acide propanoïque + méthanol', 'Acide éthanoïque + éthanol'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-esterification', contexte: 'propanoate-ethyle' } },
      retourJuste: 'Oui.',
      retourFaux: 'Propanoate ← acide propanoïque ; éthyle ← éthanol.',
    },
    {
      id: 'v-caracteristiques',
      accompagnement: { nouveauxCas: ['v-rendement', 't-limitee'] },
      enonce: 'La réaction inverse de l’estérification s’appelle :',
      format: { kind: 'choix', choix: ['l’hydrolyse', 'la saponification', 'la déshydratation', 'l’oxydation'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'caracteristiques', contexte: 'inverse' } },
      retourJuste: 'Oui.',
      retourFaux: 'Ester + eau → acide + alcool : hydrolyse.',
    },
    {
      id: 'v-rendement',
      accompagnement: { nouveauxCas: ['v-classe', 'v-equation'] },
      enonce: 'On mélange 1,0 mol d’acide et 1,0 mol d’alcool. À l’équilibre, il reste 0,40 mol d’acide. Rendement, en % (à 1 près) ?',
      format: { kind: 'nombre', attendu: '60', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'rendement', contexte: 'un-mol' } },
      diagnostics: [{ si: { valeur: '40' }, hypotheses: ['rendement-restant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Ester = 0,60 mol ; r = 60 %.',
    },
    {
      id: 'v-classe',
      accompagnement: { nouveauxCas: ['v-equation', 'v-caracteristiques'] },
      enonce: 'Avec un alcool tertiaire en mélange équimolaire, le rendement de l’estérification est d’environ :',
      format: { kind: 'choix', choix: ['5 %', '67 %', '60 %', '100 %'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'rendement-classe', contexte: 'tertiaire' } },
      retourJuste: 'Oui.',
      retourFaux: 'Tertiaire : environ 5 %.',
    },

    // ─── Transferts ───
    {
      id: 't-rendement',
      enonce: 'Un laborantin part de 0,20 mol d’acide propanoïque et 0,20 mol de propan-1-ol. Le dosage final montre 0,066 mol d’acide restant. Rendement, en % (à 1 près) ?',
      format: { kind: 'nombre', attendu: '67', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'rendement', contexte: 'laborantin' } },
      diagnostics: [{ si: { valeur: '33' }, hypotheses: ['rendement-restant'] }],
      retourJuste: 'Oui : conforme à un alcool primaire.',
      retourFaux: 'Ester = 0,20 − 0,066 = 0,134 mol ; r = 67 %.',
    },
    {
      id: 't-limitee',
      enonce: 'Un élève laisse chauffer à reflux un mélange équimolaire d’acide éthanoïque et d’éthanol pendant 10 heures au lieu d’une. Le rendement final sera :',
      format: { kind: 'choix', choix: ['toujours environ 67 %', '100 %', 'dix fois plus grand', 'nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'caracteristiques', contexte: 'duree' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['totale'] }],
      retourJuste: 'Oui : on atteint le même équilibre.',
      retourFaux: 'La réaction est limitée : le temps ne change pas l’état d’équilibre.',
    },

    // ─── Sondes ───
    {
      id: 's-rendement',
      enonce: 'Pour le rendement, la quantité d’ester formé vaut :',
      format: { kind: 'choix', choix: ['acide initial − acide restant', 'acide restant'], bonne: 0 },
      sonde: { hypothese: 'rendement-restant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Acide initial − acide restant.',
    },
    {
      id: 's-limitee',
      enonce: 'L’estérification par un acide carboxylique est :',
      format: { kind: 'choix', choix: ['limitée', 'totale'], bonne: 0 },
      sonde: { hypothese: 'totale', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Limitée.',
    },

    // ─── Appui ───
    {
      id: 'r-rendement',
      appui: 'raisonnement',
      enonce: 'Il reste 0,17 mol d’acide sur 0,50 mol. Que représente 0,50 − 0,17 ?',
      format: { kind: 'choix', choix: ['L’acide consommé, donc l’ester formé', 'L’acide restant', 'L’eau consommée', 'L’alcool restant'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['rendement-restant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’acide restant, c’est 0,17 ; la différence est ce qui a réagi.' },
        { si: { choix: 2 }, texte: 'L’eau est formée, pas consommée.' },
        { si: { choix: 3 }, texte: 'C’est l’alcool CONSOMMÉ qui vaut aussi 0,33 ; le restant vaut 0,17.' },
      ],
      retourJuste: 'Exact : 0,33 mol d’ester.',
      retourFaux: '0,33 mol d’acide a réagi : 0,33 mol d’ester.',
    },
    {
      id: 'g-ester',
      appui: 'guidage',
      enonce: 'Ester formé : 0,33 mol ; ester attendu : 0,50 mol. Rendement, en % (à 1 près) ?',
      format: { kind: 'nombre', attendu: '66', tolerance: 1 },
      pourquoiFaux: [{ si: { valeur: '34' }, texte: 'Divise l’ester formé (0,33) par 0,50.' }],
      retourJuste: 'Exact.',
      retourFaux: '0,33 / 0,50 = 0,66 : 66 %.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Couples acide-base, sous-chapitre « Ka et pKa ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : l'équilibre d'un acide faible avec l'eau (séance précédente) et le logarithme.
 */

export const SEANCE_CHIMIE_COUPLES_KA_PKA: Seance = {
  id: 'seance-chimie-couples-ka-pka',
  titre: 'Constante d’acidité Ka et pKa',
  subjectId: 'chimie',
  objectif: 'Écrire Ka = [A⁻][H₃O⁺]/[AH], passer de Ka à pKa (pKa = −log Ka), utiliser pH = pKa + log([A⁻]/[AH]) et comparer la force de deux acides par leur pKa.',
  objectifs: [
    'Écrire l’expression de Ka.',
    'Calculer un pKa à partir de Ka, et inversement.',
    'Utiliser pH = pKa + log([A⁻]/[AH]).',
    'Classer des acides selon leur force à partir du pKa.',
  ],
  chapterId: 'couples-acide-base',
  notions: ['acide-faible'],
  competencyId: 'chimie.couples.pka',
  sousChapitre: 'chimie/couples-acide-base/ka-pka',
  review: 'pending',
  variantes: {
    'q-expression': ['v-expression'],
    'q-pka': ['v-pka'],
    'q-force': ['v-force'],
    'q-henderson': ['v-henderson'],
  },
  limite: 'Valeurs à 25 °C ; la constante K d’une réaction entre deux couples se voit avec les domaines de prédominance.',

  deroule: [
    { kind: 'explication', id: 'e-ka' },
    { kind: 'question', id: 'q-expression' },
    { kind: 'question', id: 'q-pka' },
    { kind: 'explication', id: 'e-force' },
    { kind: 'question', id: 'q-force' },
    { kind: 'question', id: 'q-henderson' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-ka',
      titre: 'La constante d’acidité',
      approches: [
        {
          titre: 'Ka et pKa',
          texte: 'Tu connais l’équilibre AH + H₂O ⇌ A⁻ + H₃O⁺. À l’équilibre, à température donnée, le rapport suivant est constant :\nKa = [A⁻]·[H₃O⁺] / [AH]\n(produits en haut, acide en bas ; l’eau n’apparaît pas).\n\nOn utilise plutôt pKa = −log Ka, et Ka = 10^(−pKa).\nAcide éthanoïque : Ka = 1,6 × 10⁻⁵, pKa ≈ 4,8.\n\nEn prenant le log de Ka, on obtient : pH = pKa + log([A⁻]/[AH]).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Ka = 10⁻⁵ → pKa = 5.\nSi [A⁻] = [AH], log 1 = 0, donc pH = pKa.',
        },
      ],
      exemple: { enonce: 'NH₄⁺/NH₃, Ka = 6,3 × 10⁻¹⁰.', etapes: ['pKa = −log(6,3 × 10⁻¹⁰).', 'pKa ≈ 9,2.'] },
    },
    {
      id: 'e-force',
      titre: 'Comparer la force des acides',
      approches: [
        {
          titre: 'Petit pKa, acide fort',
          texte: 'Tu sais calculer un pKa. Plus un acide cède facilement H⁺, plus Ka est GRAND, donc plus pKa est PETIT. Ainsi :\n• plus le pKa est petit, plus l’acide est fort ;\n• et plus sa base conjuguée est faible.\n\nRepères à 25 °C : H₃O⁺/H₂O pKa = 0 ; H₂O/HO⁻ pKa = 14. Les couples faibles usuels ont un pKa entre 0 et 14.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide méthanoïque (pKa 3,8) plus fort que l’acide éthanoïque (pKa 4,8).\nNH₃ (pKa 9,2) base plus forte que CH₃COO⁻ (pKa 4,8).',
        },
      ],
      exemple: { enonce: 'pKa 3,8 et 4,8.', etapes: ['3,8 < 4,8.', 'Acide méthanoïque plus fort.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Ka = [A⁻][H₃O⁺]/[AH] ; pKa = −log Ka ; Ka = 10^(−pKa).\npH = pKa + log([A⁻]/[AH]).\nPetit pKa : acide plus fort, base conjuguée plus faible.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Ka petit (10⁻⁵) donne pKa positif (5).',
        },
      ],
      exemple: { enonce: 'Ka = 10⁻⁴.', etapes: ['pKa = 4.'] },
    },
    {
      id: 'x-force',
      titre: 'Le pKa varie en sens inverse',
      approches: [
        {
          titre: 'Ka grand, pKa petit',
          texte: 'Comme pKa = −log Ka, un acide plus fort (Ka plus grand) a un pKa PLUS PETIT. Comparer les pKa comme si « plus grand = plus fort » inverse le classement. Exemple : pKa = 3,8 est plus fort que pKa = 4,8.',
        },
        {
          titre: 'Repère',
          texte: 'Même logique que pour le pH : petit nombre, plus acide.',
        },
      ],
      exemple: { enonce: 'pKa 2 et pKa 9.', etapes: ['pKa 2 : acide plus fort.'] },
    },
    {
      id: 'x-henderson',
      titre: 'Base en haut, acide en bas',
      approches: [
        {
          titre: 'pH = pKa + log([A⁻]/[AH])',
          texte: 'Dans la relation, la BASE A⁻ est au numérateur et l’ACIDE AH au dénominateur. Si [A⁻] > [AH], le rapport est > 1, son log est positif et pH > pKa. Inverser le rapport change le signe du log et donne un pH faux.',
        },
        {
          titre: 'Contrôle',
          texte: 'Plus de base → pH plus élevé.',
        },
      ],
      exemple: { enonce: '[A⁻]/[AH] = 10, pKa 4,8.', etapes: ['pH = 4,8 + 1 = 5,8.'] },
    },
  ],

  hypotheses: [
    { id: 'force-inverse', erreurId: 'chimie.couples-acide-base.pka-force-inverse', libelle: 'tu penses peut-être qu’un pKa plus grand signifie un acide plus fort', sondes: ['s-force'], explication: 'x-force', transferts: ['t-force'] },
    { id: 'rapport-inverse', erreurId: 'chimie.couples-acide-base.rapport-inverse', libelle: 'tu as peut-être inversé le rapport [A⁻]/[AH] dans la relation du pH', sondes: ['s-henderson'], explication: 'x-henderson', transferts: ['t-henderson'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-expression',
      accompagnement: { nouveauxCas: ['v-pka', 'v-expression'] },
      enonce: 'Quelle est l’expression de la constante d’acidité du couple AH/A⁻ ?',
      format: { kind: 'choix', choix: ['Ka = [A⁻][H₃O⁺] / [AH]', 'Ka = [AH] / ([A⁻][H₃O⁺])', 'Ka = [A⁻][HO⁻] / [AH]', 'Ka = [AH][H₂O]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'expression-ka', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les produits (A⁻ et H₃O⁺) sont au numérateur, l’acide au dénominateur.' },
        { si: { choix: 2 }, texte: 'L’acide forme H₃O⁺, pas HO⁻.' },
        { si: { choix: 3 }, texte: 'L’eau (solvant) n’apparaît pas dans Ka.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Ka = [A⁻][H₃O⁺] / [AH].',
    },
    {
      id: 'q-pka',
      accompagnement: { nouveauxCas: ['v-force', 'v-pka'] },
      enonce: 'Un couple a Ka = 1,0 × 10⁻⁵. Quel est son pKa ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-pka', contexte: '1e-5' } },
      pourquoiFaux: [{ si: { valeur: '-5' }, texte: 'pKa = −log(10⁻⁵) = 5.' }],
      retourJuste: 'Oui.',
      retourFaux: 'pKa = −log(10⁻⁵) = 5.',
    },
    {
      id: 'q-force',
      accompagnement: { raisonnement: 'r-force', guidage: ['g-petit'], nouveauxCas: ['v-henderson', 'v-force'] },
      enonce: 'Range ces acides du plus fort au plus faible : acide méthanoïque (pKa 3,8), ion ammonium (pKa 9,2), acide éthanoïque (pKa 4,8).',
      format: { kind: 'ordre', etapes: ['Acide méthanoïque (3,8)', 'Acide éthanoïque (4,8)', 'Ion ammonium (9,2)'] },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-force', contexte: 'trois-acides' } },
      retourJuste: 'Oui : plus petit pKa, acide plus fort.',
      retourFaux: 'Plus le pKa est petit, plus l’acide est fort : 3,8 puis 4,8 puis 9,2.',
    },
    {
      id: 'q-henderson',
      accompagnement: { nouveauxCas: ['v-expression', 'v-henderson'] },
      enonce: 'Pour le couple CH₃COOH/CH₃COO⁻ (pKa = 4,8), une solution contient dix fois plus d’ions éthanoate que d’acide. Quel est son pH (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '5.8', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'relation-ph-pka', contexte: 'rapport-10' } },
      indice: 'pH = pKa + log([A⁻]/[AH]) avec [A⁻]/[AH] = 10.',
      diagnostics: [{ si: { valeur: '3.8' }, hypotheses: ['rapport-inverse'] }],
      pourquoiFaux: [{ si: { valeur: '3.8' }, texte: 'Tu as inversé le rapport. La base est en haut : log 10 = +1, pH = 5,8.' }],
      retourJuste: 'Oui : 4,8 + 1.',
      retourFaux: 'pH = 4,8 + log 10 = 5,8.',
    },

    // ─── Variantes ───
    {
      id: 'v-expression',
      accompagnement: { nouveauxCas: ['v-pka', 'v-force'] },
      enonce: 'Dans l’expression de Ka, quelle espèce figure au dénominateur ?',
      format: { kind: 'choix', choix: ['L’acide AH', 'La base A⁻', 'H₃O⁺', 'L’eau'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'expression-ka', contexte: 'denominateur' } },
      retourJuste: 'Oui.',
      retourFaux: 'Ka = [A⁻][H₃O⁺] / [AH] : l’acide en bas.',
    },
    {
      id: 'v-pka',
      accompagnement: { nouveauxCas: ['v-force', 'v-henderson'] },
      enonce: 'Un couple a pKa = 9. Ka = 1,0 × 10ⁿ. Combien vaut n ?',
      format: { kind: 'nombre', attendu: '-9' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-pka', contexte: 'inverse' } },
      retourJuste: 'Oui.',
      retourFaux: 'Ka = 10^(−pKa) = 10⁻⁹.',
    },
    {
      id: 'v-force',
      accompagnement: { nouveauxCas: ['v-henderson', 't-force'] },
      enonce: 'Quel acide est le plus fort ?',
      format: { kind: 'choix', choix: ['pKa = 2,1', 'pKa = 4,8', 'pKa = 7,2', 'pKa = 10,3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-force', contexte: 'quatre-pka' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['force-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le plus petit pKa : 2,1.',
    },
    {
      id: 'v-henderson',
      accompagnement: { nouveauxCas: ['v-expression', 'v-pka'] },
      enonce: 'Pour un couple de pKa = 9,2, on a [A⁻] = [AH]. Quel est le pH (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '9.2', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'relation-ph-pka', contexte: 'egalite' } },
      retourJuste: 'Oui : log 1 = 0.',
      retourFaux: 'pH = pKa + log 1 = 9,2.',
    },

    // ─── Transferts ───
    {
      id: 't-force',
      enonce: 'L’acide lactique (pKa 3,9) et l’acide éthanoïque (pKa 4,8) sont à la même concentration. Lequel donne la solution la plus acide ?',
      format: { kind: 'choix', choix: ['L’acide lactique', 'L’acide éthanoïque', 'Les deux pareils', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-force', contexte: 'lactique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['force-inverse'] }],
      retourJuste: 'Oui : pKa plus petit.',
      retourFaux: '3,9 < 4,8 : l’acide lactique est plus fort.',
    },
    {
      id: 't-henderson',
      enonce: 'Dans une solution du couple NH₄⁺/NH₃ (pKa 9,2), il y a dix fois plus de NH₄⁺ que de NH₃. Quel est le pH (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '8.2', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'relation-ph-pka', contexte: 'ammonium' } },
      diagnostics: [{ si: { valeur: '10.2' }, hypotheses: ['rapport-inverse'] }],
      retourJuste: 'Oui : 9,2 + log(0,1) = 8,2.',
      retourFaux: '[NH₃]/[NH₄⁺] = 0,1 ; pH = 9,2 − 1 = 8,2.',
    },

    // ─── Sondes ───
    {
      id: 's-force',
      enonce: 'Plus le pKa est petit, plus l’acide est :',
      format: { kind: 'choix', choix: ['fort', 'faible'], bonne: 0 },
      sonde: { hypothese: 'force-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Fort.',
    },
    {
      id: 's-henderson',
      enonce: 'Dans pH = pKa + log(…), le rapport est :',
      format: { kind: 'choix', choix: ['[A⁻]/[AH]', '[AH]/[A⁻]'], bonne: 0 },
      sonde: { hypothese: 'rapport-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '[A⁻]/[AH].',
    },

    // ─── Appui ───
    {
      id: 'r-force',
      appui: 'raisonnement',
      enonce: 'Un acide plus fort a un Ka plus grand. Comme pKa = −log Ka, son pKa est :',
      format: { kind: 'choix', choix: ['plus petit', 'plus grand', 'égal'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['force-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le signe « − » inverse le sens : Ka plus grand → pKa plus petit.' },
        { si: { choix: 2 }, texte: 'Deux Ka différents donnent deux pKa différents.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'Plus petit.',
    },
    {
      id: 'g-petit',
      appui: 'guidage',
      enonce: 'Parmi 3,8 ; 4,8 et 9,2, quel est le plus petit pKa ?',
      format: { kind: 'nombre', attendu: '3.8' },
      pourquoiFaux: [{ si: { valeur: '9.2' }, texte: '9,2 est le plus grand.' }],
      retourJuste: 'Exact : l’acide méthanoïque est le plus fort.',
      retourFaux: '3,8.',
    },
  ],
};

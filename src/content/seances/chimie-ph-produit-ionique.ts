import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — pH et eau, sous-chapitre « produit ionique de l'eau ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'ion oxonium H₃O⁺ et l'ion hydroxyde HO⁻ (première).
 */

export const SEANCE_CHIMIE_PH_PRODUIT_IONIQUE: Seance = {
  id: 'seance-chimie-ph-produit-ionique',
  titre: 'Le produit ionique de l’eau',
  subjectId: 'chimie',
  objectif: 'Écrire l’autoprotolyse 2 H₂O ⇌ H₃O⁺ + HO⁻, utiliser Ke = [H₃O⁺]·[HO⁻] = 1,0 × 10⁻¹⁴ à 25 °C pour calculer une concentration, et savoir que Ke dépend de la température.',
  objectifs: [
    'Écrire l’équation d’autoprotolyse de l’eau.',
    'Connaître Ke = 1,0 × 10⁻¹⁴ à 25 °C.',
    'Calculer [HO⁻] à partir de [H₃O⁺], et inversement.',
    'Savoir que Ke augmente avec la température.',
  ],
  chapterId: 'ph-eau',
  notions: ['autoprotolyse'],
  competencyId: 'chimie.ph.calcul',
  sousChapitre: 'chimie/ph-eau/produit-ionique-eau',
  review: 'pending',
  variantes: {
    'q-equation': ['v-equation'],
    'q-calcul': ['v-calcul'],
    'q-neutre': ['v-neutre'],
    'q-temperature': ['v-temperature'],
  },
  limite: 'Concentrations exprimées en mol·L⁻¹ ; les activités ne sont pas introduites.',

  deroule: [
    { kind: 'explication', id: 'e-autoprotolyse' },
    { kind: 'question', id: 'q-equation' },
    { kind: 'question', id: 'q-neutre' },
    { kind: 'explication', id: 'e-ke' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-temperature' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-autoprotolyse',
      titre: 'L’eau réagit avec elle-même',
      approches: [
        {
          titre: 'L’autoprotolyse',
          texte: 'Tu connais l’ion oxonium H₃O⁺ (acide) et l’ion hydroxyde HO⁻ (basique). L’eau pure conduit très faiblement le courant : elle contient quelques ions. Ils viennent d’une réaction entre DEUX molécules d’eau, l’une cède un H⁺ (acide), l’autre le capte (base) :\n2 H₂O ⇌ H₃O⁺ + HO⁻\n\nC’est l’AUTOPROTOLYSE. Elle est très limitée. Dans l’eau pure, elle forme autant de H₃O⁺ que de HO⁻ : [H₃O⁺] = [HO⁻] = 1,0 × 10⁻⁷ mol·L⁻¹ à 25 °C. L’eau est NEUTRE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Eau + eau ⇌ H₃O⁺ + HO⁻.\nNeutre : autant de H₃O⁺ que de HO⁻.',
        },
      ],
      exemple: { enonce: 'Eau pure à 25 °C.', etapes: ['[H₃O⁺] = 1,0 × 10⁻⁷ mol/L.', '[HO⁻] = 1,0 × 10⁻⁷ mol/L.'] },
    },
    {
      id: 'e-ke',
      titre: 'Le produit ionique Ke',
      approches: [
        {
          titre: 'Un produit constant',
          texte: 'Tu sais que l’eau pure contient 10⁻⁷ mol/L de chaque ion. Dans TOUTE solution aqueuse à 25 °C, le PRODUIT des deux concentrations reste constant :\nKe = [H₃O⁺]·[HO⁻] = 1,0 × 10⁻¹⁴    (pKe = 14)\n\nSi [H₃O⁺] augmente (solution acide), [HO⁻] diminue, et inversement. Pour calculer l’une : [HO⁻] = Ke / [H₃O⁺].\n\nKe augmente avec la température : à 60 °C, pKe ≈ 13.',
        },
        {
          titre: 'Plus simplement',
          texte: '[H₃O⁺] = 10⁻³ → [HO⁻] = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ mol/L.\nOn soustrait les exposants : −14 − (−3) = −11.',
        },
      ],
      exemple: { enonce: '[HO⁻] = 1,0 × 10⁻² mol/L.', etapes: ['[H₃O⁺] = 10⁻¹⁴ / 10⁻².', '[H₃O⁺] = 1,0 × 10⁻¹² mol/L.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Autoprotolyse : 2 H₂O ⇌ H₃O⁺ + HO⁻.\nKe = [H₃O⁺]·[HO⁻] = 1,0 × 10⁻¹⁴ à 25 °C (pKe = 14).\nNeutre : [H₃O⁺] = [HO⁻]. Ke augmente avec la température.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le produit des deux concentrations doit redonner 10⁻¹⁴.',
        },
      ],
      exemple: { enonce: '[H₃O⁺] = 10⁻⁵.', etapes: ['[HO⁻] = 10⁻⁹ ; produit 10⁻¹⁴.'] },
    },
    {
      id: 'x-produit',
      titre: 'Un produit, pas une somme',
      approches: [
        {
          titre: 'Diviser Ke',
          texte: 'Ke est le PRODUIT [H₃O⁺] × [HO⁻]. Pour trouver [HO⁻], on DIVISE Ke par [H₃O⁺]. Avec les puissances de 10 : 10⁻¹⁴ / 10⁻³ = 10⁻¹¹. Soustraire les concentrations (10⁻¹⁴ − 10⁻³) n’a pas de sens ici.',
        },
        {
          titre: 'Contrôle',
          texte: '10⁻³ × 10⁻¹¹ = 10⁻¹⁴ : correct.',
        },
      ],
      exemple: { enonce: '[H₃O⁺] = 10⁻⁴.', etapes: ['[HO⁻] = 10⁻¹⁰.'] },
    },
    {
      id: 'x-temperature',
      titre: 'Ke dépend de la température',
      approches: [
        {
          titre: 'Neutre ne veut pas toujours dire 10⁻⁷',
          texte: 'La valeur 1,0 × 10⁻¹⁴ n’est valable qu’à 25 °C. Quand la température augmente, l’autoprotolyse est favorisée : Ke augmente. L’eau pure contient alors plus de H₃O⁺ et de HO⁻, mais toujours AUTANT de l’un que de l’autre : elle reste neutre.',
        },
        {
          titre: 'Repère',
          texte: 'Neutre ⇔ [H₃O⁺] = [HO⁻], à toute température.',
        },
      ],
      exemple: { enonce: 'Eau pure à 60 °C, pKe ≈ 13.', etapes: ['[H₃O⁺] ≈ 10⁻⁶·⁵.', 'Toujours neutre.'] },
    },
  ],

  hypotheses: [
    { id: 'pas-produit', erreurId: 'chimie.ph-eau.ke-mal-utilise', libelle: 'tu as peut-être mal utilisé Ke, qui est un produit : il faut diviser Ke par la concentration connue', sondes: ['s-produit'], explication: 'x-produit', transferts: ['t-calcul'] },
    { id: 'ke-fixe', erreurId: 'chimie.ph-eau.ke-independant-temperature', libelle: 'tu penses peut-être que Ke vaut 10⁻¹⁴ à toute température', sondes: ['s-temperature'], explication: 'x-temperature', transferts: ['t-temperature'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-equation',
      accompagnement: { nouveauxCas: ['v-neutre', 'v-equation'] },
      enonce: 'Quelle équation décrit l’autoprotolyse de l’eau ?',
      format: { kind: 'choix', choix: ['2 H₂O ⇌ H₃O⁺ + HO⁻', 'H₂O → H₂ + O', '2 H₂O → 2 H₂ + O₂', 'H₂O + H⁺ → H₃O⁺'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'autoprotolyse', contexte: 'equation' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les molécules d’eau échangent un H⁺ ; elles ne se décomposent pas en atomes.' },
        { si: { choix: 2 }, texte: 'C’est l’électrolyse, qui demande un courant.' },
        { si: { choix: 3 }, texte: 'Il manque la seconde molécule d’eau qui joue le rôle d’acide.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Deux molécules d’eau : 2 H₂O ⇌ H₃O⁺ + HO⁻.',
    },
    {
      id: 'q-neutre',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-neutre'] },
      enonce: 'Une solution est neutre lorsque :',
      format: { kind: 'choix', choix: ['[H₃O⁺] = [HO⁻]', '[H₃O⁺] = 0', '[HO⁻] = 0', '[H₃O⁺] > [HO⁻]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'neutralite', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il y a toujours un peu de H₃O⁺ dans l’eau, à cause de l’autoprotolyse.' },
        { si: { choix: 2 }, texte: 'Il y a toujours un peu de HO⁻.' },
        { si: { choix: 3 }, texte: 'Plus de H₃O⁺ que de HO⁻ : solution acide.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Neutre : autant de H₃O⁺ que de HO⁻.',
    },
    {
      id: 'q-calcul',
      accompagnement: { raisonnement: 'r-produit', guidage: ['g-exposants'], nouveauxCas: ['v-temperature', 'v-calcul'] },
      enonce: 'À 25 °C, une solution a [H₃O⁺] = 1,0 × 10⁻³ mol/L. [HO⁻] = 1,0 × 10ⁿ mol/L. Combien vaut n ?',
      format: { kind: 'nombre', attendu: '-11' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ke', contexte: 'acide' } },
      indice: '[HO⁻] = Ke / [H₃O⁺] = 10⁻¹⁴ / 10⁻³.',
      diagnostics: [{ si: { valeur: '-17' }, hypotheses: ['pas-produit'] }, { si: { valeur: '3' }, hypotheses: ['pas-produit'] }],
      pourquoiFaux: [
        { si: { valeur: '-17' }, texte: 'Tu as multiplié. Il faut diviser Ke par [H₃O⁺] : −14 − (−3) = −11.' },
        { si: { valeur: '3' }, texte: 'On divise 10⁻¹⁴ par 10⁻³ : l’exposant devient −14 + 3 = −11.' },
        { si: { valeur: '11' }, texte: 'Attention au signe : 10⁻¹⁴ / 10⁻³ = 10⁻¹¹.' },
      ],
      retourJuste: 'Oui : 10⁻¹¹ mol/L.',
      retourFaux: '10⁻¹⁴ / 10⁻³ = 10⁻¹¹ : n = −11.',
    },
    {
      id: 'q-temperature',
      accompagnement: { nouveauxCas: ['v-equation', 'v-temperature'] },
      enonce: 'À 60 °C, Ke vaut environ 1,0 × 10⁻¹³. L’eau pure à 60 °C est :',
      format: { kind: 'choix', choix: ['neutre', 'acide', 'basique', 'impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'temperature', contexte: '60c' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ke-fixe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '[H₃O⁺] est plus grande qu’à 25 °C, mais [HO⁻] aussi, exactement autant : l’eau reste neutre.' },
        { si: { choix: 2 }, texte: 'L’autoprotolyse forme autant de HO⁻ que de H₃O⁺.' },
        { si: { choix: 3 }, texte: 'L’égalité [H₃O⁺] = [HO⁻] suffit pour conclure.' },
      ],
      retourJuste: 'Oui : toujours [H₃O⁺] = [HO⁻].',
      retourFaux: 'Eau pure : autant de H₃O⁺ que de HO⁻, donc neutre.',
    },

    // ─── Variantes ───
    {
      id: 'v-equation',
      accompagnement: { nouveauxCas: ['v-neutre', 'v-calcul'] },
      enonce: 'Dans l’autoprotolyse, une molécule d’eau joue le rôle d’acide et l’autre de :',
      format: { kind: 'choix', choix: ['base', 'oxydant', 'catalyseur', 'solvant seulement'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'autoprotolyse', contexte: 'roles' } },
      retourJuste: 'Oui.',
      retourFaux: 'L’une cède H⁺ (acide), l’autre le capte (base).',
    },
    {
      id: 'v-neutre',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-temperature'] },
      enonce: 'À 25 °C, dans l’eau pure, [H₃O⁺] = 1,0 × 10ⁿ mol/L. Combien vaut n ?',
      format: { kind: 'nombre', attendu: '-7' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'neutralite', contexte: 'eau-pure' } },
      retourJuste: 'Oui.',
      retourFaux: '[H₃O⁺] = [HO⁻] = √(10⁻¹⁴) = 10⁻⁷.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-temperature', 't-calcul'] },
      enonce: 'À 25 °C, [HO⁻] = 1,0 × 10⁻² mol/L. [H₃O⁺] = 1,0 × 10ⁿ mol/L. Combien vaut n ?',
      format: { kind: 'nombre', attendu: '-12' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ke', contexte: 'basique' } },
      diagnostics: [{ si: { valeur: '-16' }, hypotheses: ['pas-produit'] }],
      retourJuste: 'Oui.',
      retourFaux: '10⁻¹⁴ / 10⁻² = 10⁻¹².',
    },
    {
      id: 'v-temperature',
      accompagnement: { nouveauxCas: ['v-equation', 'v-neutre'] },
      enonce: 'Quand la température de l’eau augmente, Ke :',
      format: { kind: 'choix', choix: ['augmente', 'reste égal à 10⁻¹⁴', 'diminue', 'devient nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'temperature', contexte: 'sens' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ke-fixe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Ke augmente avec la température.',
    },

    // ─── Transferts ───
    {
      id: 't-calcul',
      enonce: 'Un détergent ménager a [HO⁻] = 1,0 × 10⁻³ mol/L à 25 °C. [H₃O⁺] = 1,0 × 10ⁿ mol/L. Combien vaut n ?',
      format: { kind: 'nombre', attendu: '-11' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ke', contexte: 'detergent' } },
      diagnostics: [{ si: { valeur: '-17' }, hypotheses: ['pas-produit'] }, { si: { valeur: '3' }, hypotheses: ['pas-produit'] }],
      retourJuste: 'Oui.',
      retourFaux: '10⁻¹⁴ / 10⁻³ = 10⁻¹¹.',
    },
    {
      id: 't-temperature',
      enonce: 'Un élève mesure pH = 6,5 pour de l’eau pure chauffée à 60 °C et conclut qu’elle est acide. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : à 60 °C, Ke est plus grand et l’eau pure reste neutre', 'Oui : pH < 7 signifie toujours acide', 'Oui : l’eau chaude devient acide', 'Non : le pH-mètre est forcément faux'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'temperature', contexte: 'mesure' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ke-fixe'] }, { si: { choix: 2 }, hypotheses: ['ke-fixe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'À 60 °C, la neutralité est vers pH 6,5 : l’eau pure reste neutre.',
    },

    // ─── Sondes ───
    {
      id: 's-produit',
      enonce: 'Pour obtenir [HO⁻] à partir de [H₃O⁺], on calcule :',
      format: { kind: 'choix', choix: ['Ke / [H₃O⁺]', 'Ke × [H₃O⁺]'], bonne: 0 },
      sonde: { hypothese: 'pas-produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Ke / [H₃O⁺].',
    },
    {
      id: 's-temperature',
      enonce: 'Ke = 1,0 × 10⁻¹⁴ est valable :',
      format: { kind: 'choix', choix: ['à 25 °C', 'à toute température'], bonne: 0 },
      sonde: { hypothese: 'ke-fixe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À 25 °C.',
    },

    // ─── Appui ───
    {
      id: 'r-produit',
      appui: 'raisonnement',
      enonce: 'Ke = [H₃O⁺] × [HO⁻]. Pour isoler [HO⁻], on :',
      format: { kind: 'choix', choix: ['divise Ke par [H₃O⁺]', 'multiplie Ke par [H₃O⁺]', 'soustrait [H₃O⁺] à Ke', 'ajoute [H₃O⁺] à Ke'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-produit'] }, { si: { choix: 2 }, hypotheses: ['pas-produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Pour défaire une multiplication, on divise.' },
        { si: { choix: 2 }, texte: 'Ke est un produit, pas une somme.' },
        { si: { choix: 3 }, texte: 'Ke est un produit : on divise.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: '[HO⁻] = Ke / [H₃O⁺].',
    },
    {
      id: 'g-exposants',
      appui: 'guidage',
      enonce: '10⁻¹⁴ / 10⁻³ = 10ᵏ. Combien vaut k ? (on soustrait les exposants : −14 − (−3))',
      format: { kind: 'nombre', attendu: '-11' },
      pourquoiFaux: [{ si: { valeur: '-17' }, texte: '−14 − (−3) = −14 + 3 = −11.' }],
      retourJuste: 'Exact.',
      retourFaux: '−14 + 3 = −11.',
    },
  ],
};

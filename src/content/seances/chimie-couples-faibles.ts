import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Couples acide-base, sous-chapitre « acides et bases faibles ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'acide fort, qui réagit totalement avec l'eau (chapitre pH et eau).
 */

export const SEANCE_CHIMIE_COUPLES_FAIBLES: Seance = {
  id: 'seance-chimie-couples-faibles',
  titre: 'Acides faibles et bases faibles',
  subjectId: 'chimie',
  objectif: 'Définir un couple acide-base AH/A⁻ (Brønsted), savoir qu’un acide faible réagit partiellement avec l’eau (pH > −log C) et reconnaître un acide faible à partir d’une mesure de pH.',
  objectifs: [
    'Définir un acide et une base selon Brønsted.',
    'Écrire un couple acide-base AH/A⁻.',
    'Savoir qu’un acide faible réagit partiellement avec l’eau.',
    'Reconnaître un acide faible par comparaison de pH et de −log C.',
  ],
  chapterId: 'couples-acide-base',
  notions: ['acide-faible'],
  competencyId: 'chimie.couples.pka',
  sousChapitre: 'chimie/couples-acide-base/acides-bases-faibles',
  review: 'pending',
  variantes: {
    'q-couple': ['v-couple'],
    'q-partielle': ['v-partielle'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-base': ['v-base'],
  },
  limite: 'Couples usuels (acide éthanoïque, ammonium, méthanoïque) ; les polyacides ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-couple' },
    { kind: 'question', id: 'q-couple' },
    { kind: 'question', id: 'q-base' },
    { kind: 'explication', id: 'e-faible' },
    { kind: 'question', id: 'q-partielle' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-couple',
      titre: 'Couple acide-base',
      approches: [
        {
          titre: 'Céder ou capter un H⁺',
          texte: 'Tu sais qu’un acide fort comme HCl cède un H⁺ à l’eau. Selon Brønsted :\n• un ACIDE est une espèce capable de CÉDER un proton H⁺ ;\n• une BASE est une espèce capable d’en CAPTER un.\n\nUn acide AH et la base A⁻ obtenue quand il perd H⁺ forment un COUPLE acide/base, noté AH/A⁻ (acide à gauche).\nExemples : CH₃COOH/CH₃COO⁻ ; NH₄⁺/NH₃ ; H₃O⁺/H₂O.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide et base conjugués ne diffèrent que d’un H⁺.\nNH₄⁺ (acide) → NH₃ (base) + H⁺.',
        },
      ],
      exemple: { enonce: 'Couple de l’acide méthanoïque HCOOH.', etapes: ['Il perd H⁺ : HCOO⁻.', 'Couple HCOOH/HCOO⁻.'] },
    },
    {
      id: 'e-faible',
      titre: 'Réaction partielle',
      approches: [
        {
          titre: 'Acide faible',
          texte: 'Tu sais que pour un acide fort, [H₃O⁺] = C et pH = −log C. Un acide FAIBLE réagit PARTIELLEMENT avec l’eau :\nAH + H₂O ⇌ A⁻ + H₃O⁺\nUne partie seulement des molécules cède son H⁺ : [H₃O⁺] < C, donc pH > −log C.\n\nDe même, une base faible (NH₃, ions carboxylate) réagit partiellement : A⁻ + H₂O ⇌ AH + HO⁻.\n\nTest : on mesure le pH et on le compare à −log C. Si pH > −log C, l’acide est faible.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide éthanoïque à 0,10 mol/L : un acide fort aurait pH = 1 ; on mesure 2,9. Donc acide faible.',
        },
      ],
      exemple: { enonce: 'Acide à C = 1,0 × 10⁻² mol/L, pH mesuré 2,0.', etapes: ['−log C = 2,0.', 'pH = −log C : acide fort.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Acide : cède H⁺ ; base : capte H⁺. Couple AH/A⁻.\nAcide faible : AH + H₂O ⇌ A⁻ + H₃O⁺ (partielle), pH > −log C.\nAcide fort : réaction totale, pH = −log C.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans un couple, l’acide a toujours un H de plus que sa base.',
        },
      ],
      exemple: { enonce: 'NH₄⁺/NH₃.', etapes: ['Acide NH₄⁺, base NH₃.'] },
    },
    {
      id: 'x-couple',
      titre: 'Un seul H⁺ d’écart',
      approches: [
        {
          titre: 'Acide à gauche, base à droite',
          texte: 'Un couple s’écrit acide/base, et les deux espèces ne diffèrent que d’UN proton H⁺. CH₃COOH/CH₃COO⁻ est correct. CH₃COO⁻/CH₃COOH inverse l’ordre ; CH₃COOH/HO⁻ associe deux espèces qui ne sont pas conjuguées.',
        },
        {
          titre: 'Repère',
          texte: 'Retire un H⁺ à l’acide : tu obtiens sa base.',
        },
      ],
      exemple: { enonce: 'Acide conjugué de NH₃.', etapes: ['NH₃ + H⁺ = NH₄⁺.'] },
    },
    {
      id: 'x-faible',
      titre: 'pH > −log C : faible',
      approches: [
        {
          titre: 'Comparer à l’acide fort',
          texte: 'Si l’acide réagissait totalement, on aurait [H₃O⁺] = C, donc pH = −log C. Pour un acide faible, moins de H₃O⁺ se forme : [H₃O⁺] < C, donc le pH est PLUS GRAND que −log C. Un pH égal à −log C indique un acide fort.',
        },
        {
          titre: 'Contrôle',
          texte: 'C = 10⁻² : −log C = 2. pH mesuré 3,4 → faible.',
        },
      ],
      exemple: { enonce: 'C = 0,010 mol/L ; pH = 3,4.', etapes: ['3,4 > 2.', 'Acide faible.'] },
    },
  ],

  hypotheses: [
    { id: 'couple-faux', erreurId: 'chimie.couples-acide-base.couple-mal-ecrit', libelle: 'tu as peut-être écrit un couple dont les deux espèces ne diffèrent pas d’un seul H⁺, ou dans le mauvais ordre', sondes: ['s-couple'], explication: 'x-couple', transferts: ['t-couple'] },
    { id: 'faible-ph', erreurId: 'chimie.couples-acide-base.faible-ph-mal-interprete', libelle: 'tu as peut-être mal comparé le pH mesuré à −log C pour juger si l’acide est faible', sondes: ['s-faible'], explication: 'x-faible', transferts: ['t-reconnaitre'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-couple',
      accompagnement: { nouveauxCas: ['v-base', 'v-couple'] },
      enonce: 'Quel est le couple acide/base de l’acide éthanoïque ?',
      format: { kind: 'choix', choix: ['CH₃COOH/CH₃COO⁻', 'CH₃COO⁻/CH₃COOH', 'CH₃COOH/HO⁻', 'CH₃COOH/CH₃CH₂OH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-couple', contexte: 'ethanoique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['couple-faux'] }, { si: { choix: 2 }, hypotheses: ['couple-faux'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'On écrit l’acide à gauche : CH₃COOH/CH₃COO⁻.' },
        { si: { choix: 2 }, texte: 'HO⁻ est la base conjuguée de l’eau, pas de l’acide éthanoïque.' },
        { si: { choix: 3 }, texte: 'L’éthanol n’est pas obtenu en retirant un H⁺.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'CH₃COOH perd H⁺ → CH₃COO⁻ : couple CH₃COOH/CH₃COO⁻.',
    },
    {
      id: 'q-base',
      accompagnement: { nouveauxCas: ['v-partielle', 'v-base'] },
      enonce: 'Selon Brønsted, une base est une espèce capable de :',
      format: { kind: 'choix', choix: ['capter un proton H⁺', 'céder un proton H⁺', 'céder un électron', 'libérer HO⁻ uniquement'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-bronsted', contexte: 'base' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Céder H⁺, c’est la définition d’un acide.' },
        { si: { choix: 2 }, texte: 'Les échanges d’électrons concernent l’oxydoréduction.' },
        { si: { choix: 3 }, texte: 'NH₃ est une base sans contenir HO⁻ : la définition porte sur H⁺.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Base : capte H⁺.',
    },
    {
      id: 'q-partielle',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-partielle'] },
      enonce: 'Quelle équation décrit la réaction de l’acide méthanoïque HCOOH (acide faible) avec l’eau ?',
      format: { kind: 'choix', choix: ['HCOOH + H₂O ⇌ HCOO⁻ + H₃O⁺', 'HCOOH + H₂O → HCOO⁻ + H₃O⁺ (totale)', 'HCOOH + HO⁻ → HCOO⁻ + H₂O', 'HCOOH → CO₂ + H₂'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reaction-partielle', contexte: 'methanoique' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un acide faible réagit partiellement : double flèche.' },
        { si: { choix: 2 }, texte: 'C’est la réaction avec une base forte, pas avec l’eau.' },
        { si: { choix: 3 }, texte: 'Ce n’est pas une réaction acide-base.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Acide faible + eau ⇌ base conjuguée + H₃O⁺.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { raisonnement: 'r-faible', guidage: ['g-comparer'], nouveauxCas: ['v-couple', 'v-reconnaitre'] },
      enonce: 'Une solution d’acide à C = 1,0 × 10⁻² mol/L a un pH de 3,4. Cet acide est :',
      format: { kind: 'choix', choix: ['faible', 'fort', 'basique', 'impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-faible', contexte: 'ph-3.4' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['faible-ph'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un acide fort aurait pH = −log C = 2,0. On mesure 3,4 > 2 : il est faible.' },
        { si: { choix: 2 }, texte: 'pH < 7 : la solution est acide.' },
        { si: { choix: 3 }, texte: 'Comparer pH et −log C suffit.' },
      ],
      retourJuste: 'Oui : 3,4 > 2,0.',
      retourFaux: '−log C = 2,0 ; pH = 3,4 > 2,0 : acide faible.',
    },

    // ─── Variantes ───
    {
      id: 'v-couple',
      accompagnement: { nouveauxCas: ['v-base', 'v-partielle'] },
      enonce: 'Quel est l’acide conjugué de l’ammoniac NH₃ ?',
      format: { kind: 'choix', choix: ['NH₄⁺', 'NH₂⁻', 'H₃O⁺', 'N₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-couple', contexte: 'ammoniac' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['couple-faux'] }, { si: { choix: 2 }, hypotheses: ['couple-faux'] }],
      retourJuste: 'Oui : NH₄⁺/NH₃.',
      retourFaux: 'NH₃ + H⁺ = NH₄⁺.',
    },
    {
      id: 'v-base',
      accompagnement: { nouveauxCas: ['v-partielle', 'v-reconnaitre'] },
      enonce: 'Selon Brønsted, un acide est une espèce capable de :',
      format: { kind: 'choix', choix: ['céder un proton H⁺', 'capter un proton H⁺', 'capter un électron', 'libérer HO⁻'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-bronsted', contexte: 'acide' } },
      retourJuste: 'Oui.',
      retourFaux: 'Acide : cède H⁺.',
    },
    {
      id: 'v-partielle',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-couple'] },
      enonce: 'Dans une solution d’acide faible de concentration C, on a :',
      format: { kind: 'choix', choix: ['[H₃O⁺] < C', '[H₃O⁺] = C', '[H₃O⁺] > C', '[H₃O⁺] = 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reaction-partielle', contexte: 'concentration' } },
      retourJuste: 'Oui : réaction partielle.',
      retourFaux: 'Une partie seulement réagit : [H₃O⁺] < C.',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-couple', 't-reconnaitre'] },
      enonce: 'Une solution d’acide à C = 1,0 × 10⁻³ mol/L a un pH de 3,0. Cet acide est :',
      format: { kind: 'choix', choix: ['fort', 'faible', 'basique', 'neutre'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-faible', contexte: 'ph-3.0' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['faible-ph'] }],
      retourJuste: 'Oui : pH = −log C.',
      retourFaux: '−log C = 3,0 = pH : réaction totale, acide fort.',
    },

    // ─── Transferts ───
    {
      id: 't-couple',
      enonce: 'L’ion hydrogénocarbonate HCO₃⁻ du sang capte un H⁺ pour donner H₂CO₃ (CO₂ dissous). Quel couple écrit-on ?',
      format: { kind: 'choix', choix: ['H₂CO₃/HCO₃⁻', 'HCO₃⁻/H₂CO₃', 'HCO₃⁻/HO⁻', 'CO₂/O₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-couple', contexte: 'sang' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['couple-faux'] }, { si: { choix: 2 }, hypotheses: ['couple-faux'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Acide H₂CO₃ (un H de plus) / base HCO₃⁻.',
    },
    {
      id: 't-reconnaitre',
      enonce: 'Le vinaigre dilué à C = 0,10 mol/L en acide éthanoïque a un pH de 2,9. Un élève conclut que c’est un acide fort. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : un acide fort aurait pH = 1,0', 'Oui : pH < 7', 'Oui : 2,9 est très acide', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-faible', contexte: 'vinaigre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['faible-ph'] }, { si: { choix: 2 }, hypotheses: ['faible-ph'] }],
      retourJuste: 'Oui : 2,9 > 1,0, acide faible.',
      retourFaux: '−log(0,10) = 1,0 < 2,9 : acide faible.',
    },

    // ─── Sondes ───
    {
      id: 's-couple',
      enonce: 'Un acide et sa base conjuguée diffèrent de :',
      format: { kind: 'choix', choix: ['un seul H⁺', 'un ion HO⁻'], bonne: 0 },
      sonde: { hypothese: 'couple-faux', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un seul H⁺.',
    },
    {
      id: 's-faible',
      enonce: 'Pour un acide faible de concentration C, le pH est :',
      format: { kind: 'choix', choix: ['supérieur à −log C', 'égal à −log C'], bonne: 0 },
      sonde: { hypothese: 'faible-ph', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Supérieur à −log C.',
    },

    // ─── Appui ───
    {
      id: 'r-faible',
      appui: 'raisonnement',
      enonce: 'Si l’acide à C = 10⁻² mol/L était fort, quel serait son pH ?',
      format: { kind: 'nombre', attendu: '2' },
      pourquoiFaux: [{ si: { valeur: '-2' }, texte: 'pH = −log(10⁻²) = 2.' }, { si: { valeur: '12' }, texte: '12 serait le pH d’une base forte.' }],
      retourJuste: 'Exact : on mesure 3,4, plus grand, donc l’acide est faible.',
      retourFaux: 'pH = −log C = 2.',
    },
    {
      id: 'g-comparer',
      appui: 'guidage',
      enonce: 'pH mesuré 3,4 ; pH d’un acide fort 2,0. Le pH mesuré est :',
      format: { kind: 'choix', choix: ['plus grand : acide faible', 'égal : acide fort', 'plus petit'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['faible-ph'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '3,4 ≠ 2,0.' }, { si: { choix: 2 }, texte: '3,4 > 2,0.' }],
      retourJuste: 'Exact.',
      retourFaux: '3,4 > 2,0 : faible.',
    },
  ],
};

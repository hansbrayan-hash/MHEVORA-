import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Couples acide-base, sous-chapitre « coefficient de dissociation ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la réaction partielle d'un acide faible et [H₃O⁺] = 10^(−pH).
 */

export const SEANCE_CHIMIE_COUPLES_DISSOCIATION: Seance = {
  id: 'seance-chimie-couples-dissociation',
  titre: 'Le coefficient de dissociation',
  subjectId: 'chimie',
  objectif: 'Calculer le coefficient de dissociation α = [A⁻]/C d’un acide faible à partir du pH (sans autre ion, [A⁻] ≈ [H₃O⁺]) et savoir que α augmente quand on dilue.',
  objectifs: [
    'Définir α comme fraction des molécules d’acide ayant réagi.',
    'Calculer α à partir du pH et de C.',
    'Exprimer α en pourcentage.',
    'Savoir que α augmente avec la dilution.',
  ],
  chapterId: 'couples-acide-base',
  notions: ['acide-faible'],
  competencyId: 'chimie.couples.pka',
  sousChapitre: 'chimie/couples-acide-base/coefficient-dissociation',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-calcul': ['v-calcul'],
    'q-dilution': ['v-dilution'],
    'q-fort': ['v-fort'],
  },
  limite: 'L’autoprotolyse de l’eau est négligée : [A⁻] ≈ [H₃O⁺].',

  deroule: [
    { kind: 'explication', id: 'e-alpha' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-dilution' },
    { kind: 'question', id: 'q-dilution' },
    { kind: 'question', id: 'q-fort' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-alpha',
      titre: 'Quelle fraction a réagi ?',
      approches: [
        {
          titre: 'α = [A⁻] / C',
          texte: 'Tu sais qu’un acide faible ne réagit que partiellement : AH + H₂O ⇌ A⁻ + H₃O⁺. Le COEFFICIENT DE DISSOCIATION α mesure la fraction des molécules d’acide qui ont réagi :\nα = [A⁻] / C   (C : concentration apportée).\n\nChaque A⁻ formé s’accompagne d’un H₃O⁺. En négligeant les ions de l’eau : [A⁻] ≈ [H₃O⁺] = 10^(−pH). Donc :\nα = 10^(−pH) / C.\n\nα est compris entre 0 et 1 (ou entre 0 et 100 %). Pour un acide fort, α = 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide éthanoïque, C = 0,10 mol/L, pH = 2,9.\n[H₃O⁺] = 10⁻²·⁹ ≈ 1,3 × 10⁻³ mol/L.\nα = 1,3 × 10⁻³ / 0,10 = 0,013, soit 1,3 %.',
        },
      ],
      exemple: { enonce: 'C = 0,010 mol/L ; pH = 3,4.', etapes: ['[H₃O⁺] = 10⁻³·⁴ ≈ 4,0 × 10⁻⁴.', 'α ≈ 4,0 × 10⁻⁴ / 0,010 = 0,040 : 4 %.'] },
    },
    {
      id: 'e-dilution',
      titre: 'La dilution favorise la dissociation',
      approches: [
        {
          titre: 'Plus dilué, plus dissocié',
          texte: 'Tu sais calculer α. Quand on DILUE une solution d’acide faible, α AUGMENTE : une plus grande fraction des molécules réagit avec l’eau. Exemple pour l’acide éthanoïque : α ≈ 1,3 % à 0,10 mol/L, mais α ≈ 4 % à 0,010 mol/L.\n\nAttention : [H₃O⁺] diminue quand même (le pH augmente), car C diminue beaucoup plus vite que α n’augmente.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Dilution : α ↑ (proportion), mais [H₃O⁺] ↓ et pH ↑.',
        },
      ],
      exemple: { enonce: 'On dilue 10 fois.', etapes: ['α augmente.', 'Le pH augmente aussi (de moins de 1 unité).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'α = [A⁻]/C ≈ 10^(−pH)/C ; 0 < α < 1 pour un acide faible ; α = 1 pour un acide fort.\nDilution : α augmente, mais [H₃O⁺] diminue.',
        },
        {
          titre: 'Se vérifier',
          texte: 'α > 1 est impossible : revois tes puissances de 10.',
        },
      ],
      exemple: { enonce: 'α = 0,05.', etapes: ['5 % des molécules ont réagi.'] },
    },
    {
      id: 'x-alpha',
      titre: 'Diviser par C, pas l’inverse',
      approches: [
        {
          titre: 'Une fraction',
          texte: 'α est une proportion : ce qui a réagi ([A⁻] ≈ [H₃O⁺]) divisé par ce qui a été apporté (C). On calcule donc 10^(−pH) / C. Faire C / 10^(−pH) donne un nombre supérieur à 1, impossible pour une fraction.',
        },
        {
          titre: 'Contrôle',
          texte: 'Acide faible : α entre 0 et 1, souvent quelques pour cent.',
        },
      ],
      exemple: { enonce: '[H₃O⁺] = 1,0 × 10⁻³ ; C = 0,10.', etapes: ['α = 10⁻³ / 10⁻¹ = 10⁻² = 1 %.'] },
    },
    {
      id: 'x-dilution',
      titre: 'α augmente quand on dilue',
      approches: [
        {
          titre: 'Proportion ≠ concentration',
          texte: 'Diluer diminue C et [H₃O⁺], mais la PROPORTION de molécules dissociées augmente : α grandit. Il ne faut pas confondre la concentration en ions (qui baisse) et la fraction dissociée (qui monte).',
        },
        {
          titre: 'Repère',
          texte: 'Très dilué, un acide faible se dissocie presque complètement.',
        },
      ],
      exemple: { enonce: 'C : 0,10 → 0,010 mol/L.', etapes: ['α : 1,3 % → 4 %.'] },
    },
  ],

  hypotheses: [
    { id: 'alpha-inverse', erreurId: 'chimie.couples-acide-base.alpha-rapport-inverse', libelle: 'tu as peut-être divisé C par [H₃O⁺] au lieu de [H₃O⁺] par C', sondes: ['s-alpha'], explication: 'x-alpha', transferts: ['t-calcul'] },
    { id: 'dilution-alpha', erreurId: 'chimie.couples-acide-base.alpha-diminue-dilution', libelle: 'tu penses peut-être que α diminue quand on dilue', sondes: ['s-dilution'], explication: 'x-dilution', transferts: ['t-dilution'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-definition'] },
      enonce: 'Le coefficient de dissociation α d’un acide faible AH de concentration C est :',
      format: { kind: 'choix', choix: ['α = [A⁻] / C', 'α = C / [A⁻]', 'α = [AH] × C', 'α = pH / C'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-alpha', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alpha-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C / [A⁻] serait supérieur à 1 ; α est une fraction : [A⁻] / C.' },
        { si: { choix: 2 }, texte: 'α compare ce qui a réagi (A⁻) à ce qui a été apporté (C).' },
        { si: { choix: 3 }, texte: 'Le pH n’est pas une concentration.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'α = [A⁻] / C.',
    },
    {
      id: 'q-calcul',
      accompagnement: { raisonnement: 'r-alpha', guidage: ['g-division'], nouveauxCas: ['v-dilution', 'v-calcul'] },
      enonce: 'Une solution d’acide faible à C = 0,10 mol/L a [H₃O⁺] = 1,0 × 10⁻³ mol/L. Quel est α, en % (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '1', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-alpha', contexte: 'c-0.1' } },
      indice: 'α = [H₃O⁺] / C = 10⁻³ / 10⁻¹.',
      diagnostics: [{ si: { valeur: '10000' }, hypotheses: ['alpha-inverse'] }, { si: { valeur: '100' }, hypotheses: ['alpha-inverse'] }],
      pourquoiFaux: [{ si: { valeur: '10000' }, texte: 'Tu as divisé C par [H₃O⁺]. α = 10⁻³ / 0,10 = 0,01 = 1 %.' }, { si: { valeur: '0.01' }, texte: '0,01 est α sous forme décimale ; en % : 1 %.' }],
      retourJuste: 'Oui : 1 %.',
      retourFaux: 'α = 10⁻³ / 10⁻¹ = 10⁻² = 1 %.',
    },
    {
      id: 'q-dilution',
      accompagnement: { nouveauxCas: ['v-fort', 'v-dilution'] },
      enonce: 'On dilue 10 fois une solution d’acide éthanoïque. Comment évolue α ?',
      format: { kind: 'choix', choix: ['Il augmente', 'Il diminue', 'Il reste constant', 'Il devient nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dilution-alpha', contexte: 'ethanoique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dilution-alpha'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '[H₃O⁺] diminue, mais la fraction dissociée α augmente.' },
        { si: { choix: 2 }, texte: 'α dépend de C : plus dilué, plus dissocié.' },
        { si: { choix: 3 }, texte: 'L’acide réagit toujours avec l’eau.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La dilution augmente α.',
    },
    {
      id: 'q-fort',
      accompagnement: { nouveauxCas: ['v-definition', 'v-fort'] },
      enonce: 'Quel est le coefficient de dissociation d’un acide fort ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'alpha-fort', contexte: 'definition' } },
      pourquoiFaux: [{ si: { valeur: '0' }, texte: 'Un acide fort réagit totalement : toutes les molécules sont dissociées, α = 1.' }, { si: { valeur: '100' }, texte: 'En décimal : α = 1 (100 %).' }],
      retourJuste: 'Oui : réaction totale.',
      retourFaux: 'Acide fort : α = 1.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-dilution'] },
      enonce: 'α = 0,04 signifie que :',
      format: { kind: 'choix', choix: ['4 % des molécules d’acide ont réagi', '4 % des molécules d’eau ont réagi', 'le pH vaut 4', 'la concentration vaut 0,04 mol/L'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-alpha', contexte: 'interpretation' } },
      retourJuste: 'Oui.',
      retourFaux: 'α est la fraction d’acide dissociée : 4 %.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-dilution', 't-calcul'] },
      enonce: 'C = 1,0 × 10⁻² mol/L et [H₃O⁺] = 1,0 × 10⁻³ mol/L. α en % (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '10', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-alpha', contexte: 'c-0.01' } },
      diagnostics: [{ si: { valeur: '1000' }, hypotheses: ['alpha-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: '10⁻³ / 10⁻² = 0,1 = 10 %.',
    },
    {
      id: 'v-dilution',
      accompagnement: { nouveauxCas: ['v-fort', 'v-definition'] },
      enonce: 'Deux solutions du même acide faible : A à 0,10 mol/L, B à 0,001 mol/L. Laquelle a le plus grand α ?',
      format: { kind: 'choix', choix: ['B (la plus diluée)', 'A (la plus concentrée)', 'Elles ont le même α', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dilution-alpha', contexte: 'comparaison' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dilution-alpha'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Plus dilué : α plus grand.',
    },
    {
      id: 'v-fort',
      accompagnement: { nouveauxCas: ['v-definition', 'v-calcul'] },
      enonce: 'Un acide a α = 1 à toutes les concentrations usuelles. C’est un acide :',
      format: { kind: 'choix', choix: ['fort', 'faible', 'très peu dissocié', 'basique'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'alpha-fort', contexte: 'reconnaitre' } },
      retourJuste: 'Oui.',
      retourFaux: 'α = 1 : dissociation totale, acide fort.',
    },

    // ─── Transferts ───
    {
      id: 't-calcul',
      enonce: 'Un laborantin mesure [H₃O⁺] = 4,0 × 10⁻⁴ mol/L dans une solution d’acide faible à C = 1,0 × 10⁻² mol/L. Quel est α, en % (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '4', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-alpha', contexte: 'laborantin' } },
      diagnostics: [{ si: { valeur: '2500' }, hypotheses: ['alpha-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: '4,0 × 10⁻⁴ / 1,0 × 10⁻² = 0,04 = 4 %.',
    },
    {
      id: 't-dilution',
      enonce: 'Un élève dit : « En diluant le vinaigre, l’acide éthanoïque se dissocie moins, puisque le pH augmente. » Que lui répondre ?',
      format: { kind: 'choix', choix: ['α augmente ; c’est [H₃O⁺] qui diminue', 'Il a raison : α diminue', 'α ne dépend pas de la dilution', 'Le pH diminue en diluant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dilution-alpha', contexte: 'vinaigre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dilution-alpha'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La fraction dissociée α augmente, même si [H₃O⁺] diminue.',
    },

    // ─── Sondes ───
    {
      id: 's-alpha',
      enonce: 'α se calcule par :',
      format: { kind: 'choix', choix: ['[H₃O⁺] / C', 'C / [H₃O⁺]'], bonne: 0 },
      sonde: { hypothese: 'alpha-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '[H₃O⁺] / C.',
    },
    {
      id: 's-dilution',
      enonce: 'Quand on dilue un acide faible, α :',
      format: { kind: 'choix', choix: ['augmente', 'diminue'], bonne: 0 },
      sonde: { hypothese: 'dilution-alpha', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Augmente.',
    },

    // ─── Appui ───
    {
      id: 'r-alpha',
      appui: 'raisonnement',
      enonce: 'α est la fraction des molécules d’acide qui ont réagi. On calcule donc :',
      format: { kind: 'choix', choix: ['ce qui a réagi ÷ ce qui a été apporté', 'ce qui a été apporté ÷ ce qui a réagi', 'ce qui a réagi × ce qui a été apporté', 'ce qui reste ÷ ce qui a réagi'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alpha-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une fraction met la partie en haut et le total en bas.' },
        { si: { choix: 2 }, texte: 'Une fraction est un quotient.' },
        { si: { choix: 3 }, texte: 'On compare au total apporté, pas à ce qui reste.' },
      ],
      retourJuste: 'Exact : [H₃O⁺] / C.',
      retourFaux: 'Partie / total : [H₃O⁺] / C.',
    },
    {
      id: 'g-division',
      appui: 'guidage',
      enonce: '10⁻³ / 10⁻¹ = 10ᵏ. Combien vaut k ?',
      format: { kind: 'nombre', attendu: '-2' },
      pourquoiFaux: [{ si: { valeur: '2' }, texte: '−3 − (−1) = −2.' }, { si: { valeur: '-4' }, texte: 'On soustrait les exposants : −3 + 1 = −2.' }],
      retourJuste: 'Exact : α = 0,01 = 1 %.',
      retourFaux: 'k = −2 : α = 1 %.',
    },
  ],
};

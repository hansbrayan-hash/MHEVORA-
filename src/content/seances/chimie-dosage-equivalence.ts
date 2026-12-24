import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Dosages acido-basiques, sous-chapitre « équivalence ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : n = C × V et le saut de pH (séance « titrage pH-métrique »).
 */

export const SEANCE_CHIMIE_DOSAGE_EQUIVALENCE: Seance = {
  id: 'seance-chimie-dosage-equivalence',
  titre: 'L’équivalence et le calcul de Ca',
  subjectId: 'chimie',
  objectif: 'Définir l’équivalence (réactifs dans les proportions stœchiométriques), la repérer par la méthode des tangentes, et calculer une concentration inconnue avec Ca·Va = Cb·VE ; connaître le pH à l’équivalence selon le type de dosage.',
  objectifs: [
    'Définir l’équivalence d’un dosage.',
    'Repérer VE sur la courbe (méthode des tangentes).',
    'Calculer Ca avec Ca·Va = Cb·VE.',
    'Connaître le pH à l’équivalence selon le dosage.',
  ],
  chapterId: 'acide-base',
  notions: ['dosage'],
  competencyId: 'pct.dosage.calcul',
  sousChapitre: 'chimie/acide-base/equivalence',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-calcul': ['v-calcul'],
    'q-ph-eq': ['v-ph-eq'],
    'q-reperer': ['v-reperer'],
  },
  limite: 'Monoacides et monobases (une mole d’acide pour une mole de base).',

  deroule: [
    { kind: 'explication', id: 'e-equivalence' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-reperer' },
    { kind: 'question', id: 'q-reperer' },
    { kind: 'question', id: 'q-ph-eq' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-equivalence',
      titre: 'Les proportions stœchiométriques',
      approches: [
        {
          titre: 'Ca·Va = Cb·VE',
          texte: 'Tu sais que n = C × V. À l’ÉQUIVALENCE, on a versé exactement la quantité de base nécessaire pour consommer tout l’acide : les réactifs sont dans les proportions stœchiométriques.\nPour un monoacide et une monobase : n(acide initial) = n(base versée), donc\nCa · Va = Cb · VE,  d’où  Ca = Cb · VE / Va.\n\nVa et VE peuvent rester en mL : ils sont dans la même unité, le rapport ne change pas.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Va = 20,0 mL, Cb = 0,10 mol/L, VE = 15,0 mL :\nCa = 0,10 × 15,0 / 20,0 = 0,075 mol/L.',
        },
      ],
      exemple: { enonce: 'Va = 10,0 mL ; Cb = 0,20 mol/L ; VE = 12,5 mL.', etapes: ['Ca = 0,20 × 12,5 / 10,0.', 'Ca = 0,25 mol/L.'] },
    },
    {
      id: 'e-reperer',
      titre: 'Repérer l’équivalence',
      approches: [
        {
          titre: 'Méthode des tangentes',
          texte: 'Tu sais que l’équivalence se trouve au saut de pH. Pour la repérer précisément :\n• on trace deux tangentes parallèles à la courbe, de part et d’autre du saut ;\n• on trace la parallèle équidistante de ces deux tangentes ;\n• elle coupe la courbe au point d’équivalence E (VE, pHE).\n\npH à l’équivalence (25 °C) :\n• acide fort / base forte : pHE = 7 ;\n• acide faible / base forte : pHE > 7 ;\n• base faible / acide fort : pHE < 7.',
        },
        {
          titre: 'Plus simplement',
          texte: 'E est au milieu du saut. Acide faible titré par la soude : la base A⁻ formée rend le milieu basique, pHE > 7.',
        },
      ],
      exemple: { enonce: 'Acide éthanoïque titré par la soude.', etapes: ['Acide faible / base forte.', 'pHE ≈ 8 à 9 (> 7).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Équivalence : réactifs en proportions stœchiométriques ; Ca·Va = Cb·VE.\nRepérage : méthode des tangentes (milieu du saut).\npHE = 7 (fort/fort), > 7 (acide faible/base forte), < 7 (base faible/acide fort).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Ca = Cb · VE / Va : VE en haut, Va en bas.',
        },
      ],
      exemple: { enonce: 'Va = 20 mL, Cb = 0,10, VE = 10 mL.', etapes: ['Ca = 0,050 mol/L.'] },
    },
    {
      id: 'x-calcul',
      titre: 'Ca = Cb · VE / Va',
      approches: [
        {
          titre: 'Isoler Ca',
          texte: 'De Ca · Va = Cb · VE, on divise les deux membres par Va : Ca = Cb · VE / Va. Écrire Ca = Cb · Va / VE inverse les volumes et donne une concentration fausse. Contrôle : si VE < Va, alors Ca < Cb.',
        },
        {
          titre: 'Repère',
          texte: 'Il a fallu moins de soude que d’acide ⇒ l’acide est moins concentré.',
        },
      ],
      exemple: { enonce: 'Cb = 0,10 ; VE = 15,0 ; Va = 20,0.', etapes: ['Ca = 0,10 × 15,0 / 20,0 = 0,075.'] },
    },
    {
      id: 'x-ph-eq',
      titre: 'pHE n’est pas toujours 7',
      approches: [
        {
          titre: 'Ce qui reste à l’équivalence',
          texte: 'À l’équivalence, le bécher contient le produit de la réaction. Acide fort + base forte : seulement de l’eau et des ions spectateurs, pHE = 7. Acide faible + soude : il reste la base conjuguée A⁻, le milieu est basique, pHE > 7. Base faible + acide fort : il reste l’acide conjugué, pHE < 7.',
        },
        {
          titre: 'Repère',
          texte: 'Le « faible » impose son caractère conjugué au point E.',
        },
      ],
      exemple: { enonce: 'NH₃ titré par HCl.', etapes: ['Il reste NH₄⁺ (acide).', 'pHE < 7.'] },
    },
  ],

  hypotheses: [
    { id: 'volumes-inverses', erreurId: 'chimie.acide-base.ca-volumes-inverses', libelle: 'tu as peut-être inversé Va et VE en isolant Ca', sondes: ['s-calcul'], explication: 'x-calcul', transferts: ['t-calcul'] },
    { id: 'phe-sept', erreurId: 'chimie.acide-base.phe-toujours-sept', libelle: 'tu penses peut-être que le pH à l’équivalence vaut toujours 7', sondes: ['s-ph-eq'], explication: 'x-ph-eq', transferts: ['t-ph-eq'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-definition'] },
      enonce: 'À l’équivalence d’un dosage :',
      format: { kind: 'choix', choix: ['les réactifs ont été mélangés dans les proportions stœchiométriques', 'le pH vaut toujours 7', 'la burette est vide', 'la moitié de l’acide a réagi'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-equivalence', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['phe-sept'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'pHE = 7 seulement pour un dosage acide fort / base forte.' },
        { si: { choix: 2 }, texte: 'Le volume de la burette n’a rien à voir avec l’équivalence.' },
        { si: { choix: 3 }, texte: 'La moitié, c’est la demi-équivalence.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Équivalence : proportions stœchiométriques.',
    },
    {
      id: 'q-calcul',
      accompagnement: { raisonnement: 'r-isoler', guidage: ['g-produit'], nouveauxCas: ['v-reperer', 'v-calcul'] },
      enonce: 'On dose Va = 20,0 mL d’acide chlorhydrique par la soude à Cb = 0,10 mol/L. VE = 15,0 mL. Calcule Ca en mol/L (à 0,001 près).',
      format: { kind: 'nombre', attendu: '0.075', tolerance: 0.001 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ca', contexte: 'hcl' } },
      indice: 'Ca = Cb · VE / Va.',
      diagnostics: [{ si: { valeur: '0.133' }, hypotheses: ['volumes-inverses'] }],
      pourquoiFaux: [{ si: { valeur: '0.133' }, texte: 'Tu as calculé Cb · Va / VE. Il faut Cb · VE / Va = 0,10 × 15,0 / 20,0 = 0,075.' }, { si: { valeur: '1.5' }, texte: 'Tu as oublié de diviser par Va.' }],
      retourJuste: 'Oui : 0,075 mol/L.',
      retourFaux: 'Ca = 0,10 × 15,0 / 20,0 = 0,075 mol/L.',
    },
    {
      id: 'q-reperer',
      accompagnement: { nouveauxCas: ['v-ph-eq', 'v-reperer'] },
      enonce: 'Avec la méthode des tangentes, le point d’équivalence est :',
      format: { kind: 'choix', choix: ['l’intersection de la courbe et de la parallèle équidistante aux deux tangentes', 'le premier point de la courbe', 'le dernier point mesuré', 'le point où pH = pKa'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reperer-equivalence', contexte: 'tangentes' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Au début, il reste tout l’acide.' },
        { si: { choix: 2 }, texte: 'À la fin, la base est en excès.' },
        { si: { choix: 3 }, texte: 'pH = pKa correspond à la demi-équivalence.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Parallèle équidistante ∩ courbe.',
    },
    {
      id: 'q-ph-eq',
      accompagnement: { nouveauxCas: ['v-definition', 'v-ph-eq'] },
      enonce: 'On titre de l’acide éthanoïque (faible) par la soude. Le pH à l’équivalence est :',
      format: { kind: 'choix', choix: ['supérieur à 7', 'égal à 7', 'inférieur à 7', 'égal à pKa'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ph-equivalence', contexte: 'faible-fort' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['phe-sept'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'À l’équivalence, il reste CH₃COO⁻, une base : pHE > 7.' },
        { si: { choix: 2 }, texte: 'pHE < 7 concerne une base faible titrée par un acide fort.' },
        { si: { choix: 3 }, texte: 'pH = pKa à la demi-équivalence.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Acide faible / base forte : pHE > 7.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-reperer'] },
      enonce: 'Pour un monoacide titré par une monobase, à l’équivalence :',
      format: { kind: 'choix', choix: ['n(acide initial) = n(base versée)', 'n(acide) = 2 n(base)', 'Ca = Cb', 'Va = VE'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-equivalence', contexte: 'quantites' } },
      retourJuste: 'Oui.',
      retourFaux: 'Une mole pour une mole : n(acide) = n(base versée).',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-reperer', 't-calcul'] },
      enonce: 'Va = 10,0 mL d’acide ; Cb = 0,20 mol/L ; VE = 12,5 mL. Ca en mol/L (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '0.25', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ca', contexte: 'va-10' } },
      diagnostics: [{ si: { valeur: '0.16' }, hypotheses: ['volumes-inverses'] }],
      retourJuste: 'Oui.',
      retourFaux: '0,20 × 12,5 / 10,0 = 0,25 mol/L.',
    },
    {
      id: 'v-reperer',
      accompagnement: { nouveauxCas: ['v-ph-eq', 'v-definition'] },
      enonce: 'Sur une courbe de titrage, le saut de pH est centré sur Vb = 12,0 mL. Le volume équivalent vaut (en mL) :',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'reperer-equivalence', contexte: 'lecture' } },
      retourJuste: 'Oui.',
      retourFaux: 'VE au milieu du saut : 12,0 mL.',
    },
    {
      id: 'v-ph-eq',
      accompagnement: { nouveauxCas: ['v-definition', 'v-calcul'] },
      enonce: 'On titre de l’ammoniac (base faible) par l’acide chlorhydrique. pHE est :',
      format: { kind: 'choix', choix: ['inférieur à 7', 'égal à 7', 'supérieur à 7', 'égal à 14'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ph-equivalence', contexte: 'base-faible' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['phe-sept'] }],
      retourJuste: 'Oui : il reste NH₄⁺.',
      retourFaux: 'Il reste l’acide NH₄⁺ : pHE < 7.',
    },

    // ─── Transferts ───
    {
      id: 't-calcul',
      enonce: 'Contrôle qualité : on dose Va = 10,0 mL de vinaigre dilué par la soude à Cb = 0,10 mol/L ; VE = 8,0 mL. Ca en mol/L (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '0.08', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ca', contexte: 'vinaigre' } },
      diagnostics: [{ si: { valeur: '0.125' }, hypotheses: ['volumes-inverses'] }],
      retourJuste: 'Oui.',
      retourFaux: '0,10 × 8,0 / 10,0 = 0,080 mol/L.',
    },
    {
      id: 't-ph-eq',
      enonce: 'Un élève titre de l’acide méthanoïque (faible) par la soude et choisit le BBT parce que « le pH à l’équivalence vaut 7 ». Son raisonnement :',
      format: { kind: 'choix', choix: ['est faux : pHE > 7 pour un acide faible', 'est juste : pHE vaut toujours 7', 'est juste car le BBT convient à tout', 'est faux : pHE < 7'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ph-equivalence', contexte: 'methanoique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['phe-sept'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Acide faible / base forte : pHE > 7.',
    },

    // ─── Sondes ───
    {
      id: 's-calcul',
      enonce: 'De Ca · Va = Cb · VE, on tire :',
      format: { kind: 'choix', choix: ['Ca = Cb · VE / Va', 'Ca = Cb · Va / VE'], bonne: 0 },
      sonde: { hypothese: 'volumes-inverses', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Ca = Cb · VE / Va.',
    },
    {
      id: 's-ph-eq',
      enonce: 'Le pH à l’équivalence vaut 7 :',
      format: { kind: 'choix', choix: ['seulement pour acide fort / base forte', 'pour tous les dosages'], bonne: 0 },
      sonde: { hypothese: 'phe-sept', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Seulement fort / fort.',
    },

    // ─── Appui ───
    {
      id: 'r-isoler',
      appui: 'raisonnement',
      enonce: 'Ca · Va = Cb · VE. Pour isoler Ca, on divise les deux membres par :',
      format: { kind: 'choix', choix: ['Va', 'VE', 'Cb'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['volumes-inverses'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ca est multiplié par Va : c’est par Va qu’on divise.' },
        { si: { choix: 2 }, texte: 'Cb est de l’autre côté, il reste.' },
      ],
      retourJuste: 'Exact : Ca = Cb · VE / Va.',
      retourFaux: 'On divise par Va.',
    },
    {
      id: 'g-produit',
      appui: 'guidage',
      enonce: 'Calcule d’abord Cb · VE = 0,10 × 15,0.',
      format: { kind: 'nombre', attendu: '1.5' },
      pourquoiFaux: [{ si: { valeur: '15' }, texte: '0,10 × 15 = 1,5.' }],
      retourJuste: 'Exact : il reste à diviser par 20,0.',
      retourFaux: '1,5 ; puis 1,5 / 20,0 = 0,075.',
    },
  ],
};

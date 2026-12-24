import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Dosages acido-basiques, sous-chapitre « demi-équivalence ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : pH = pKa quand [A⁻] = [AH] (couples acide-base) et le volume équivalent VE.
 */

export const SEANCE_CHIMIE_DOSAGE_DEMI: Seance = {
  id: 'seance-chimie-dosage-demi',
  titre: 'La demi-équivalence',
  subjectId: 'chimie',
  objectif: 'Savoir qu’à la demi-équivalence (Vb = VE/2) d’un acide faible titré par une base forte, [AH] = [A⁻] et donc pH = pKa, et lire un pKa sur une courbe de titrage.',
  objectifs: [
    'Calculer le volume de demi-équivalence VE/2.',
    'Justifier [AH] = [A⁻] à la demi-équivalence.',
    'Lire le pKa d’un couple sur une courbe de titrage.',
  ],
  chapterId: 'acide-base',
  notions: ['dosage'],
  competencyId: 'pct.dosage.equivalence',
  sousChapitre: 'chimie/acide-base/demi-equivalence',
  review: 'pending',
  variantes: {
    'q-volume': ['v-volume'],
    'q-justifier': ['v-justifier'],
    'q-pka': ['v-pka'],
    'q-base': ['v-base'],
  },
  limite: 'Valable pour un acide faible titré par une base forte (ou une base faible par un acide fort), hors solutions très diluées.',

  deroule: [
    { kind: 'explication', id: 'e-demi' },
    { kind: 'question', id: 'q-volume' },
    { kind: 'question', id: 'q-justifier' },
    { kind: 'explication', id: 'e-lire' },
    { kind: 'question', id: 'q-pka' },
    { kind: 'question', id: 'q-base' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-demi',
      titre: 'La moitié de l’acide a réagi',
      approches: [
        {
          titre: 'pH = pKa à VE/2',
          texte: 'Tu sais qu’à l’équivalence, tout l’acide AH a réagi avec HO⁻ : AH + HO⁻ → A⁻ + H₂O. Quand on a versé la MOITIÉ du volume équivalent (Vb = VE/2), la moitié de l’acide a été transformée en A⁻ :\nil reste autant de AH que de A⁻ formé : [AH] = [A⁻].\n\nOr pH = pKa + log([A⁻]/[AH]) = pKa + log 1 = pKa.\nDonc à la DEMI-ÉQUIVALENCE : pH = pKa.',
        },
        {
          titre: 'Plus simplement',
          texte: 'VE = 12,0 mL → demi-équivalence à 6,0 mL. Le pH lu à 6,0 mL est le pKa du couple.',
        },
      ],
      exemple: { enonce: 'VE = 20,0 mL ; pH(10,0 mL) = 4,8.', etapes: ['VE/2 = 10,0 mL.', 'pKa = 4,8.'] },
    },
    {
      id: 'e-lire',
      titre: 'Lire un pKa sur la courbe',
      approches: [
        {
          titre: 'Méthode',
          texte: 'Tu sais trouver VE par la méthode des tangentes. Ensuite :\n1. calcule VE/2 ;\n2. place VE/2 sur l’axe des volumes ;\n3. monte jusqu’à la courbe et lis le pH correspondant : c’est le pKa.\n\nPour une base faible titrée par un acide fort, on lit de même pH(VE/2) = pKa du couple de la base.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Abscisse VE/2 → ordonnée = pKa.',
        },
      ],
      exemple: { enonce: 'NH₃ titré par HCl ; VE = 16,0 mL ; pH(8,0 mL) = 9,2.', etapes: ['pKa(NH₄⁺/NH₃) = 9,2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Demi-équivalence : Vb = VE/2 ; [AH] = [A⁻] ; pH = pKa.\nOn lit le pKa sur la courbe à l’abscisse VE/2.',
        },
        {
          titre: 'Se vérifier',
          texte: 'pH(VE/2) est dans la partie « lente » de la courbe, avant le saut.',
        },
      ],
      exemple: { enonce: 'VE = 14 mL.', etapes: ['Lire le pH à 7 mL.'] },
    },
    {
      id: 'x-volume',
      titre: 'VE/2, pas VE',
      approches: [
        {
          titre: 'Le bon point',
          texte: 'Le pH à l’équivalence (VE) n’est pas le pKa : à VE, tout l’acide a réagi et il ne reste que A⁻. C’est au point Vb = VE/2 que [AH] = [A⁻] et pH = pKa. Il faut donc diviser VE par 2 avant de lire.',
        },
        {
          titre: 'Repère',
          texte: 'Demi-équivalence = moitié du volume équivalent.',
        },
      ],
      exemple: { enonce: 'VE = 12,0 mL.', etapes: ['Lire à 6,0 mL, pas à 12,0 mL.'] },
    },
    {
      id: 'x-egalite',
      titre: 'Pourquoi [AH] = [A⁻]',
      approches: [
        {
          titre: 'Moitié transformée',
          texte: 'Chaque HO⁻ versé transforme un AH en A⁻. À VE/2, on a versé la moitié de ce qu’il faut : la moitié de AH est devenue A⁻, l’autre moitié reste AH. Les deux quantités sont égales, donc le rapport [A⁻]/[AH] vaut 1 et son log est nul.',
        },
        {
          titre: 'Repère',
          texte: 'log 1 = 0 ⇒ pH = pKa.',
        },
      ],
      exemple: { enonce: 'n(AH) initial = 2,0 mmol ; à VE/2.', etapes: ['1,0 mmol de AH, 1,0 mmol de A⁻.'] },
    },
  ],

  hypotheses: [
    { id: 'lire-a-ve', erreurId: 'chimie.acide-base.pka-lu-a-ve', libelle: 'tu as peut-être lu le pKa à l’équivalence au lieu de la demi-équivalence', sondes: ['s-volume'], explication: 'x-volume', transferts: ['t-pka'] },
    { id: 'egalite-mal', erreurId: 'chimie.acide-base.demi-egalite-non-comprise', libelle: 'tu n’as peut-être pas relié la demi-équivalence à l’égalité [AH] = [A⁻]', sondes: ['s-egalite'], explication: 'x-egalite', transferts: ['t-justifier'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-volume',
      accompagnement: { nouveauxCas: ['v-justifier', 'v-volume'] },
      enonce: 'Lors du titrage d’un acide faible, VE = 12,0 mL. Quel est le volume de demi-équivalence (en mL) ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'volume-demi', contexte: 've-12' } },
      diagnostics: [{ si: { valeur: '12' }, hypotheses: ['lire-a-ve'] }],
      pourquoiFaux: [{ si: { valeur: '12' }, texte: '12,0 mL est VE ; la demi-équivalence est à VE/2 = 6,0 mL.' }, { si: { valeur: '24' }, texte: 'On divise VE par 2, on ne le double pas.' }],
      retourJuste: 'Oui.',
      retourFaux: 'VE/2 = 6,0 mL.',
    },
    {
      id: 'q-justifier',
      accompagnement: { raisonnement: 'r-moitie', guidage: ['g-log'], nouveauxCas: ['v-pka', 'v-justifier'] },
      enonce: 'Pourquoi pH = pKa à la demi-équivalence ?',
      format: { kind: 'choix', choix: ['Car [AH] = [A⁻], donc log([A⁻]/[AH]) = 0', 'Car tout l’acide a réagi', 'Car le pH vaut 7', 'Car [H₃O⁺] = [HO⁻]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-demi', contexte: 'relation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['egalite-mal'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tout l’acide a réagi à l’équivalence ; à VE/2, seulement la moitié.' },
        { si: { choix: 2 }, texte: 'pH = 7 n’a pas de lien avec le pKa ici.' },
        { si: { choix: 3 }, texte: 'Cette égalité correspond à une solution neutre.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Moitié transformée : [AH] = [A⁻], log 1 = 0.',
    },
    {
      id: 'q-pka',
      accompagnement: { nouveauxCas: ['v-base', 'v-pka'] },
      enonce: 'Titrage d’un acide faible : VE = 20,0 mL. Le pH vaut 3,8 à 10,0 mL et 8,2 à 20,0 mL. Quel est le pKa (à 0,1 près) ?',
      format: { kind: 'nombre', attendu: '3.8', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-pka', contexte: 've-20' } },
      diagnostics: [{ si: { valeur: '8.2' }, hypotheses: ['lire-a-ve'] }],
      pourquoiFaux: [{ si: { valeur: '8.2' }, texte: '8,2 est le pH à l’équivalence. Le pKa se lit à VE/2 = 10,0 mL : 3,8.' }],
      retourJuste: 'Oui : acide méthanoïque.',
      retourFaux: 'À VE/2 = 10,0 mL : pKa = 3,8.',
    },
    {
      id: 'q-base',
      accompagnement: { nouveauxCas: ['v-volume', 'v-base'] },
      enonce: 'On titre l’ammoniac par l’acide chlorhydrique ; VE = 16,0 mL. Où lit-on le pKa de NH₄⁺/NH₃ ?',
      format: { kind: 'choix', choix: ['Au pH mesuré pour 8,0 mL', 'Au pH mesuré pour 16,0 mL', 'Au pH initial', 'Au pH final'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'base-faible-demi', contexte: 'ammoniac' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lire-a-ve'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '16,0 mL est l’équivalence ; le pKa se lit à VE/2.' },
        { si: { choix: 2 }, texte: 'Au départ, il n’y a que NH₃.' },
        { si: { choix: 3 }, texte: 'À la fin, l’acide est en excès.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'VE/2 = 8,0 mL.',
    },

    // ─── Variantes ───
    {
      id: 'v-volume',
      accompagnement: { nouveauxCas: ['v-justifier', 'v-pka'] },
      enonce: 'VE = 15,0 mL. Volume de demi-équivalence en mL (à 0,1 près) ?',
      format: { kind: 'nombre', attendu: '7.5', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'volume-demi', contexte: 've-15' } },
      diagnostics: [{ si: { valeur: '15' }, hypotheses: ['lire-a-ve'] }],
      retourJuste: 'Oui.',
      retourFaux: '15,0 / 2 = 7,5 mL.',
    },
    {
      id: 'v-justifier',
      accompagnement: { nouveauxCas: ['v-pka', 'v-base'] },
      enonce: 'On part de 2,0 mmol d’acide faible AH. À la demi-équivalence, combien reste-t-il de mmol de AH ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-demi', contexte: 'quantites' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['egalite-mal'] }, { si: { valeur: '2' }, hypotheses: ['egalite-mal'] }],
      retourJuste: 'Oui : autant que de A⁻ formé.',
      retourFaux: 'La moitié : 1,0 mmol de AH et 1,0 mmol de A⁻.',
    },
    {
      id: 'v-pka',
      accompagnement: { nouveauxCas: ['v-base', 't-pka'] },
      enonce: 'Titrage d’un acide faible : VE = 14,0 mL ; pH(7,0 mL) = 4,8 ; pH(14,0 mL) = 8,7. pKa (à 0,1 près) ?',
      format: { kind: 'nombre', attendu: '4.8', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-pka', contexte: 've-14' } },
      diagnostics: [{ si: { valeur: '8.7' }, hypotheses: ['lire-a-ve'] }],
      retourJuste: 'Oui : acide éthanoïque.',
      retourFaux: 'À 7,0 mL : 4,8.',
    },
    {
      id: 'v-base',
      accompagnement: { nouveauxCas: ['v-volume', 'v-justifier'] },
      enonce: 'Base faible titrée par un acide fort : à la demi-équivalence, le pH vaut :',
      format: { kind: 'choix', choix: ['le pKa du couple de la base', '7', '14 − pKa', '0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'base-faible-demi', contexte: 'general' } },
      retourJuste: 'Oui.',
      retourFaux: 'Là aussi [base] = [acide conjugué] : pH = pKa.',
    },

    // ─── Transferts ───
    {
      id: 't-pka',
      enonce: 'Pour identifier un acide inconnu, un technicien le titre : VE = 18,0 mL ; pH(9,0 mL) = 4,2 ; pH(18,0 mL) = 8,4. L’acide benzoïque a pKa 4,2, l’acide éthanoïque 4,8. Quel acide est-ce ?',
      format: { kind: 'choix', choix: ['L’acide benzoïque', 'L’acide éthanoïque', 'Aucun des deux', 'Un acide fort'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-pka', contexte: 'identification' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['lire-a-ve'] }],
      retourJuste: 'Oui : pKa = 4,2.',
      retourFaux: 'pH(VE/2) = 4,2 : acide benzoïque.',
    },
    {
      id: 't-justifier',
      enonce: 'Un élève affirme : « À la demi-équivalence, il ne reste plus d’acide AH. » Que lui répondre ?',
      format: { kind: 'choix', choix: ['Faux : il reste autant de AH que de A⁻', 'Vrai : tout AH a réagi', 'Vrai : il ne reste que H₂O', 'Faux : il ne reste que AH'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-demi', contexte: 'eleve' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['egalite-mal'] }, { si: { choix: 3 }, hypotheses: ['egalite-mal'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La moitié a réagi : [AH] = [A⁻].',
    },

    // ─── Sondes ───
    {
      id: 's-volume',
      enonce: 'Le pKa se lit au pH mesuré pour :',
      format: { kind: 'choix', choix: ['Vb = VE/2', 'Vb = VE'], bonne: 0 },
      sonde: { hypothese: 'lire-a-ve', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'VE/2.',
    },
    {
      id: 's-egalite',
      enonce: 'À la demi-équivalence :',
      format: { kind: 'choix', choix: ['[AH] = [A⁻]', '[AH] = 0'], bonne: 0 },
      sonde: { hypothese: 'egalite-mal', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '[AH] = [A⁻].',
    },

    // ─── Appui ───
    {
      id: 'r-moitie',
      appui: 'raisonnement',
      enonce: 'À VE/2, on a versé la moitié des HO⁻ nécessaires. Quelle fraction de l’acide AH a été transformée en A⁻ ?',
      format: { kind: 'choix', choix: ['La moitié', 'La totalité', 'Aucune'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['egalite-mal'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La totalité, c’est à VE.' },
        { si: { choix: 2 }, texte: 'Chaque HO⁻ versé transforme un AH.' },
      ],
      retourJuste: 'Exact : il reste autant de AH que de A⁻.',
      retourFaux: 'La moitié.',
    },
    {
      id: 'g-log',
      appui: 'guidage',
      enonce: 'Si [A⁻] = [AH], combien vaut log([A⁻]/[AH]) ?',
      format: { kind: 'nombre', attendu: '0' },
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'Le rapport vaut 1, mais log 1 = 0.' }],
      retourJuste: 'Exact : pH = pKa.',
      retourFaux: 'log 1 = 0.',
    },
  ],
};

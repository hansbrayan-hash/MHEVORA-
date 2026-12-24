import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — pH et eau, sous-chapitre « calcul du pH des solutions d'acides forts ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la définition du pH et le produit ionique Ke (séances précédentes).
 */

export const SEANCE_CHIMIE_PH_ACIDES_FORTS: Seance = {
  id: 'seance-chimie-ph-acides-forts',
  titre: 'pH des acides forts et des bases fortes',
  subjectId: 'chimie',
  objectif: 'Calculer le pH d’un acide fort (pH = −log C) et d’une base forte (pH = 14 + log C) à 25 °C, prévoir l’effet d’une dilution (±1 unité par facteur 10, sans franchir 7) et traiter un mélange acide fort + base forte.',
  objectifs: [
    'Savoir qu’un acide fort réagit totalement avec l’eau.',
    'Calculer le pH d’un acide fort et d’une base forte.',
    'Prévoir l’effet d’une dilution sur le pH.',
    'Calculer le pH d’un mélange acide fort + base forte.',
  ],
  chapterId: 'ph-eau',
  notions: ['autoprotolyse'],
  competencyId: 'chimie.ph.calcul',
  sousChapitre: 'chimie/ph-eau/calcul-ph-solutions-acides-forts',
  review: 'pending',
  variantes: {
    'q-acide': ['v-acide'],
    'q-base': ['v-base'],
    'q-dilution': ['v-dilution'],
    'q-melange': ['v-melange'],
  },
  limite: 'Formules valables pour 10⁻⁶ < C < 10⁻¹ mol/L environ ; les solutions très diluées ne sont pas traitées.',

  deroule: [
    { kind: 'explication', id: 'e-forts' },
    { kind: 'question', id: 'q-acide' },
    { kind: 'question', id: 'q-base' },
    { kind: 'explication', id: 'e-dilution' },
    { kind: 'question', id: 'q-dilution' },
    { kind: 'question', id: 'q-melange' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-forts',
      titre: 'Réaction totale avec l’eau',
      approches: [
        {
          titre: 'Acide fort, base forte',
          texte: 'Tu sais calculer un pH à partir de [H₃O⁺]. Un ACIDE FORT réagit TOTALEMENT avec l’eau : HCl + H₂O → H₃O⁺ + Cl⁻. Donc [H₃O⁺] = C (concentration apportée) et :\npH = −log C.\n\nUne BASE FORTE se dissocie totalement : NaOH → Na⁺ + HO⁻. Donc [HO⁻] = C, puis [H₃O⁺] = Ke / C et :\npH = 14 + log C   (à 25 °C).',
        },
        {
          titre: 'Plus simplement',
          texte: 'HCl à 10⁻² mol/L : pH = 2.\nNaOH à 10⁻² mol/L : pH = 14 + log(10⁻²) = 14 − 2 = 12.',
        },
      ],
      exemple: { enonce: 'Soude à 5,0 × 10⁻³ mol/L.', etapes: ['pH = 14 + log(5,0 × 10⁻³).', 'log(5,0 × 10⁻³) ≈ −2,3.', 'pH ≈ 11,7.'] },
    },
    {
      id: 'e-dilution',
      titre: 'Diluer et mélanger',
      approches: [
        {
          titre: 'Effet d’une dilution',
          texte: 'Tu sais que −1 en pH correspond à [H₃O⁺] × 10. Diluer 10 fois un acide fort divise C par 10 : son pH AUGMENTE de 1. Diluer 10 fois une base forte DIMINUE son pH de 1. Dans les deux cas, le pH se rapproche de 7 sans jamais le dépasser (une dilution ne rend pas un acide basique).\n\nMélange acide fort + base forte : H₃O⁺ + HO⁻ → 2 H₂O est totale. On cherche le réactif en EXCÈS ; son excès divisé par le VOLUME TOTAL donne la concentration qui fixe le pH.',
        },
        {
          titre: 'Plus simplement',
          texte: 'HCl pH 2 dilué 10 fois → pH 3 ; dilué 100 fois → pH 4.\nMélange : n(H₃O⁺) − n(HO⁻) = excès d’acide → [H₃O⁺] = excès / V total.',
        },
      ],
      exemple: { enonce: '0,010 mol de HCl + 0,006 mol de NaOH, volume total 1,0 L.', etapes: ['Excès de H₃O⁺ : 0,004 mol.', '[H₃O⁺] = 4,0 × 10⁻³ mol/L.', 'pH ≈ 2,4.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Acide fort : pH = −log C. Base forte : pH = 14 + log C (25 °C).\nDilution × 10 : acide +1, base −1, sans franchir 7.\nMélange : excès / volume total.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Une base forte a un pH supérieur à 7 ; si ton calcul donne moins, revois le signe.',
        },
      ],
      exemple: { enonce: 'KOH à 10⁻³ mol/L.', etapes: ['pH = 11.'] },
    },
    {
      id: 'x-base',
      titre: 'Pour une base : 14 + log C',
      approches: [
        {
          titre: 'Passer par HO⁻',
          texte: 'Pour une base forte, C donne [HO⁻], pas [H₃O⁺]. Écrire pH = −log C donnerait un pH acide, ce qui est absurde pour une base. Il faut calculer [H₃O⁺] = 10⁻¹⁴ / C, d’où pH = 14 + log C. Pour C = 10⁻², pH = 12, et non 2.',
        },
        {
          titre: 'Contrôle',
          texte: 'Base forte → pH > 7.',
        },
      ],
      exemple: { enonce: 'NaOH à 10⁻⁴ mol/L.', etapes: ['pH = 14 − 4 = 10.'] },
    },
    {
      id: 'x-dilution',
      titre: 'La dilution rapproche de 7',
      approches: [
        {
          titre: 'Ne pas dépasser 7',
          texte: 'Diluer un acide diminue [H₃O⁺] : le pH monte vers 7. Mais l’eau ajoutée est neutre : on ne peut pas obtenir une solution basique en diluant un acide. Une solution d’acide fort à pH 6, diluée 100 fois, a un pH très proche de 7 (pas 8). De même, diluer une base fait DESCENDRE son pH vers 7.',
        },
        {
          titre: 'Repère',
          texte: 'Acide dilué : pH ↑ vers 7. Base diluée : pH ↓ vers 7.',
        },
      ],
      exemple: { enonce: 'Soude pH 12 diluée 10 fois.', etapes: ['pH 11 (et non 13).'] },
    },
  ],

  hypotheses: [
    { id: 'base-moins-log', erreurId: 'chimie.ph-eau.base-forte-moins-log', libelle: 'tu as peut-être appliqué pH = −log C à une base forte', sondes: ['s-base'], explication: 'x-base', transferts: ['t-base'] },
    { id: 'dilution-sens', erreurId: 'chimie.ph-eau.dilution-sens', libelle: 'tu as peut-être mal prévu le sens de variation du pH lors d’une dilution', sondes: ['s-dilution'], explication: 'x-dilution', transferts: ['t-dilution'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-acide',
      accompagnement: { nouveauxCas: ['v-base', 'v-acide'] },
      enonce: 'Quel est le pH d’une solution d’acide chlorhydrique à 1,0 × 10⁻² mol/L ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'ph-acide-fort', contexte: 'hcl' } },
      pourquoiFaux: [{ si: { valeur: '12' }, texte: '12 serait le pH d’une base forte à 10⁻². Pour un acide fort : pH = −log C = 2.' }, { si: { valeur: '-2' }, texte: 'pH = −log(10⁻²) = +2.' }],
      retourJuste: 'Oui.',
      retourFaux: 'Acide fort : pH = −log(10⁻²) = 2.',
    },
    {
      id: 'q-base',
      accompagnement: { raisonnement: 'r-base', guidage: ['g-calcul'], nouveauxCas: ['v-dilution', 'v-base'] },
      enonce: 'Quel est le pH d’une solution de soude à 1,0 × 10⁻³ mol/L, à 25 °C ?',
      format: { kind: 'nombre', attendu: '11' },
      evaluation: { niveau: 'application', situation: { capacite: 'ph-base-forte', contexte: 'naoh' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['base-moins-log'] }],
      pourquoiFaux: [{ si: { valeur: '3' }, texte: 'pH = 3 serait acide. Pour une base forte : pH = 14 + log C = 14 − 3 = 11.' }, { si: { valeur: '17' }, texte: 'log(10⁻³) = −3 : pH = 14 − 3 = 11.' }],
      retourJuste: 'Oui.',
      retourFaux: 'pH = 14 + log(10⁻³) = 11.',
    },
    {
      id: 'q-dilution',
      accompagnement: { nouveauxCas: ['v-melange', 'v-dilution'] },
      enonce: 'On dilue 10 fois une solution de soude de pH 12. Quel est le nouveau pH ?',
      format: { kind: 'nombre', attendu: '11' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dilution', contexte: 'soude' } },
      diagnostics: [{ si: { valeur: '13' }, hypotheses: ['dilution-sens'] }],
      pourquoiFaux: [{ si: { valeur: '13' }, texte: 'Diluer une base la rend moins basique : son pH DIMINUE vers 7, donc 11.' }],
      retourJuste: 'Oui.',
      retourFaux: 'Base diluée 10 fois : pH − 1 = 11.',
    },
    {
      id: 'q-melange',
      accompagnement: { nouveauxCas: ['v-acide', 'v-melange'] },
      enonce: 'On mélange 0,010 mol de H₃O⁺ (acide fort) et 0,009 mol de HO⁻ (base forte) ; volume total 1,0 L. Quel est le pH ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'melange', contexte: 'excès-acide' } },
      indice: 'Excès de H₃O⁺ : 0,010 − 0,009 mol dans 1,0 L.',
      pourquoiFaux: [
        { si: { valeur: '2' }, texte: '2 serait le pH sans la soude. L’excès est 0,001 mol/L : pH = 3.' },
        { si: { valeur: '7' }, texte: 'Les quantités ne sont pas égales : il reste un excès d’acide.' },
      ],
      retourJuste: 'Oui : [H₃O⁺] = 10⁻³.',
      retourFaux: 'Excès 0,001 mol dans 1 L : pH = 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-acide',
      accompagnement: { nouveauxCas: ['v-base', 'v-dilution'] },
      enonce: 'Acide nitrique (acide fort) à 1,0 × 10⁻³ mol/L. pH ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'ph-acide-fort', contexte: 'nitrique' } },
      retourJuste: 'Oui.',
      retourFaux: 'pH = −log(10⁻³) = 3.',
    },
    {
      id: 'v-base',
      accompagnement: { nouveauxCas: ['v-dilution', 't-base'] },
      enonce: 'Potasse (base forte) à 1,0 × 10⁻² mol/L, à 25 °C. pH ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'ph-base-forte', contexte: 'potasse' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['base-moins-log'] }],
      retourJuste: 'Oui.',
      retourFaux: '14 − 2 = 12.',
    },
    {
      id: 'v-dilution',
      accompagnement: { nouveauxCas: ['v-melange', 'v-acide'] },
      enonce: 'On dilue 100 fois une solution d’acide chlorhydrique de pH 2. Nouveau pH ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dilution', contexte: 'hcl-100' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['dilution-sens'] }],
      retourJuste: 'Oui.',
      retourFaux: '× 100 = 2 facteurs 10 : pH + 2 = 4.',
    },
    {
      id: 'v-melange',
      accompagnement: { nouveauxCas: ['v-acide', 'v-base'] },
      enonce: 'On mélange des quantités égales de H₃O⁺ (acide fort) et de HO⁻ (base forte). Le pH final à 25 °C vaut :',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'application', situation: { capacite: 'melange', contexte: 'equivalent' } },
      retourJuste: 'Oui : solution neutre.',
      retourFaux: 'Ni excès d’acide ni de base : pH = 7.',
    },

    // ─── Transferts ───
    {
      id: 't-base',
      enonce: 'Un fabricant de savon contrôle une lessive de soude à 1,0 × 10⁻¹ mol/L. Quel pH doit afficher le pH-mètre, à 25 °C ?',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'ph-base-forte', contexte: 'savonnerie' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['base-moins-log'] }],
      retourJuste: 'Oui.',
      retourFaux: '14 + log(10⁻¹) = 13.',
    },
    {
      id: 't-dilution',
      enonce: 'Un élève dilue 1 000 fois une solution d’acide fort de pH 5 et annonce pH 8. Que vaut réellement le pH ?',
      format: { kind: 'choix', choix: ['Très proche de 7, mais inférieur à 7', 'Exactement 8', 'Supérieur à 8', 'Il ne change pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dilution', contexte: 'limite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dilution-sens'] }, { si: { choix: 2 }, hypotheses: ['dilution-sens'] }],
      retourJuste: 'Oui : diluer un acide ne le rend pas basique.',
      retourFaux: 'Le pH monte vers 7 sans le dépasser.',
    },

    // ─── Sondes ───
    {
      id: 's-base',
      enonce: 'Pour une base forte de concentration C (25 °C), le pH vaut :',
      format: { kind: 'choix', choix: ['14 + log C', '−log C'], bonne: 0 },
      sonde: { hypothese: 'base-moins-log', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '14 + log C.',
    },
    {
      id: 's-dilution',
      enonce: 'Quand on dilue une base forte, son pH :',
      format: { kind: 'choix', choix: ['diminue vers 7', 'augmente'], bonne: 0 },
      sonde: { hypothese: 'dilution-sens', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il diminue vers 7.',
    },

    // ─── Appui ───
    {
      id: 'r-base',
      appui: 'raisonnement',
      enonce: 'Pour une solution de soude à C = 10⁻³ mol/L, la concentration C donne directement :',
      format: { kind: 'choix', choix: ['[HO⁻]', '[H₃O⁺]', '[Na⁺] seulement, sans lien avec le pH', 'le pH'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['base-moins-log'] }, { si: { choix: 3 }, hypotheses: ['base-moins-log'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La soude libère des HO⁻, pas des H₃O⁺.' },
        { si: { choix: 2 }, texte: '[Na⁺] = [HO⁻] = C : c’est bien relié au pH via HO⁻.' },
        { si: { choix: 3 }, texte: 'Il faut passer par [HO⁻] puis Ke.' },
      ],
      retourJuste: 'Exact : [HO⁻] = 10⁻³, puis [H₃O⁺] = 10⁻¹¹.',
      retourFaux: 'C = [HO⁻] ; on en déduit [H₃O⁺] par Ke.',
    },
    {
      id: 'g-calcul',
      appui: 'guidage',
      enonce: '[HO⁻] = 10⁻³, donc [H₃O⁺] = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹. Quel est le pH ?',
      format: { kind: 'nombre', attendu: '11' },
      pourquoiFaux: [{ si: { valeur: '-11' }, texte: 'pH = −log(10⁻¹¹) = 11.' }],
      retourJuste: 'Exact.',
      retourFaux: 'pH = 11.',
    },
  ],
};

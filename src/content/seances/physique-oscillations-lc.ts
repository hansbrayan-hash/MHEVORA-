import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Oscillations électriques, sous-chapitre « oscillations libres d'un circuit LC ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le pendule élastique (x″ + (k/m)x = 0) et les énergies ½ C u², ½ L i².
 */

export const SEANCE_PHYSIQUE_OSCILLATIONS_LC: Seance = {
  id: 'seance-physique-oscillations-lc',
  titre: 'Les oscillations libres d’un circuit LC',
  subjectId: 'physique',
  objectif: 'Reconnaître l’équation q″ + q/(LC) = 0, calculer la période propre T₀ = 2π√(LC) et décrire l’échange d’énergie entre condensateur et bobine.',
  objectifs: [
    'Reconnaître l’équation q″ + q/(LC) = 0, analogue à celle du pendule élastique.',
    'Calculer T₀ = 2π√(LC).',
    'Décrire l’échange d’énergie entre condensateur et bobine.',
    'Prévoir l’effet de L ou C sur la période.',
  ],
  chapterId: 'oscillations-electriques',
  notions: ['circuit-lc'],
  competencyId: 'physique.rlc.resonance',
  sousChapitre: 'physique/oscillations-electriques/oscillations-libres-circuit-lc',
  review: 'pending',
  variantes: {
    'q-equation': ['v-equation'],
    'q-periode': ['v-periode'],
    'q-energie': ['v-energie'],
    'q-effet': ['v-effet'],
  },
  limite: 'Circuit idéal (sans résistance) ; les circuits réels amortis sont traités dans la séance suivante.',

  deroule: [
    { kind: 'explication', id: 'e-lc' },
    { kind: 'question', id: 'q-equation' },
    { kind: 'question', id: 'q-periode' },
    { kind: 'question', id: 'q-effet' },
    { kind: 'explication', id: 'e-energie' },
    { kind: 'question', id: 'q-energie' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-lc',
      titre: 'Un « pendule » électrique',
      approches: [
        {
          titre: 'La même équation que le ressort',
          texte: 'Tu connais le pendule élastique : x″ + (k/m) x = 0, et T₀ = 2π√(m/k). On charge un condensateur C, puis on le branche sur une bobine L (sans résistance). La charge q va et vient : le condensateur se décharge dans la bobine, puis se recharge dans l’autre sens, etc.\n\nL’additivité des tensions donne : q″ + q / (LC) = 0.\n\nC’est la même forme que pour le ressort, avec 1/(LC) à la place de k/m. Donc :\nω₀ = 1 / √(LC)  et  T₀ = 2π √(LC).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Exemple : L = 0,1 H, C = 10 µF = 10⁻⁵ F. LC = 10⁻⁶, √(LC) = 10⁻³ s.\nT₀ = 2π × 10⁻³ ≈ 6,3 × 10⁻³ s (6,3 ms).\n\nPlus L ou C est grand, plus c’est lent.',
        },
      ],
      exemple: { enonce: 'L = 0,4 H, C = 2,5 µF. Période propre ?', etapes: ['LC = 0,4 × 2,5 × 10⁻⁶ = 10⁻⁶.', '√(LC) = 10⁻³ s.', 'T₀ = 2π × 10⁻³ ≈ 6,3 ms.'] },
    },
    {
      id: 'e-energie',
      titre: 'L’énergie passe de C à L',
      approches: [
        {
          titre: 'Électrique, puis magnétique',
          texte: 'Tu connais les énergies ½ C u² (condensateur) et ½ L i² (bobine). Dans un circuit LC idéal, l’énergie totale reste constante :\nE = q²/(2C) + ½ L i² = Qm²/(2C).\n\n• quand le condensateur est chargé au maximum (q = ± Qm), i = 0 : toute l’énergie est dans le condensateur ;\n• quand il est déchargé (q = 0), le courant est maximal : toute l’énergie est dans la bobine.\n\nC’est l’analogue de l’échange Ep ↔ Ec du ressort.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Condensateur plein → bobine « vide ». Condensateur vide → courant maximal dans la bobine. L’énergie ne se perd pas (circuit idéal), elle change de réservoir.',
        },
      ],
      exemple: { enonce: 'Qm²/(2C) = 5 mJ. Énergie dans la bobine quand q = 0 ?', etapes: ['q = 0 : énergie électrique nulle.', 'Toute l’énergie est magnétique : 5 mJ.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les relations',
          texte: 'q″ + q/(LC) = 0.\nω₀ = 1/√(LC) ; T₀ = 2π√(LC).\nE = q²/(2C) + ½ L i² = constante (circuit idéal).\nq maximale ⇔ i = 0 ; q = 0 ⇔ i maximal.',
        },
        {
          titre: 'Analogie',
          texte: 'q ↔ x ; L ↔ m ; 1/C ↔ k ; énergie du condensateur ↔ Ep ; énergie de la bobine ↔ Ec.',
        },
      ],
      exemple: { enonce: 'C × 4.', etapes: ['√(LC) × 2.', 'T₀ × 2.'] },
    },
    {
      id: 'x-racine',
      titre: 'La racine de LC',
      approches: [
        {
          titre: 'T₀ = 2π√(LC)',
          texte: 'La période contient la RACINE de LC. Avec LC = 10⁻⁶ : √(LC) = 10⁻³, et T₀ = 2π × 10⁻³ ≈ 6,3 × 10⁻³ s. Sans la racine, on trouverait 6,3 × 10⁻⁶ s, mille fois trop petit.',
        },
        {
          titre: 'Effet sur les facteurs',
          texte: 'C × 4 donne T₀ × 2 (et non × 4), à cause de la racine.',
        },
      ],
      exemple: { enonce: 'LC = 4 × 10⁻⁶.', etapes: ['√(LC) = 2 × 10⁻³.', 'T₀ ≈ 12,6 ms.'] },
    },
    {
      id: 'x-echange',
      titre: 'Où est l’énergie ?',
      approches: [
        {
          titre: 'Jamais les deux à fond',
          texte: 'Quand le condensateur est complètement chargé, le courant est nul un instant : la bobine ne stocke rien. Quand le condensateur est vide, le courant est maximal : toute l’énergie est dans la bobine. Les deux réservoirs se vident et se remplissent à tour de rôle.',
        },
        {
          titre: 'Analogie',
          texte: 'Comme le ressort : à l’extrémité, v = 0 (Ec = 0) ; au milieu, x = 0 (Ep = 0).',
        },
      ],
      exemple: { enonce: 'q = Qm.', etapes: ['i = 0.', 'Toute l’énergie est dans le condensateur.'] },
    },
  ],

  hypotheses: [
    { id: 'sans-racine', erreurId: 'physique.oscillations.periode-lc-sans-racine', libelle: 'tu as peut-être calculé T₀ = 2π LC en oubliant la racine carrée', sondes: ['s-racine'], explication: 'x-racine', transferts: ['t-effet'] },
    { id: 'echange', erreurId: 'physique.oscillations.energie-lc-repartition', libelle: 'tu as peut-être placé l’énergie dans la bobine quand le condensateur est chargé au maximum', sondes: ['s-echange'], explication: 'x-echange', transferts: ['t-energie'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-equation',
      accompagnement: { nouveauxCas: ['v-periode', 'v-equation'] },
      enonce: 'Quelle est l’équation différentielle de la charge q dans un circuit LC idéal ?',
      format: { kind: 'choix', choix: ['q″ + q/(LC) = 0', 'q″ + LC q = 0', 'q′ + q/(LC) = 0', 'q″ − q/(LC) = 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'equation-lc', contexte: 'charge' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est 1/(LC) qui joue le rôle de k/m : q″ + q/(LC) = 0.' },
        { si: { choix: 2 }, texte: 'q′ = i est l’intensité. L’équation fait intervenir q″, comme x″ pour le ressort.' },
        { si: { choix: 3 }, texte: 'Avec un signe −, la charge exploserait au lieu d’osciller. Il faut un +.' },
      ],
      retourJuste: 'Oui : même forme que x″ + (k/m) x = 0.',
      retourFaux: 'q″ + q/(LC) = 0 : comme le ressort, avec 1/(LC) à la place de k/m.',
    },
    {
      id: 'q-periode',
      accompagnement: { raisonnement: 'r-periode', guidage: ['g-racine'], nouveauxCas: ['v-effet', 'v-periode'] },
      enonce: 'Un circuit LC : L = 0,1 H et C = 10 µF. Sa période propre vaut T₀ = ? × 10⁻³ s. Donne le nombre à 0,01 près.',
      format: { kind: 'nombre', attendu: '6.28', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-periode-lc', contexte: '0.1H-10uF' } },
      indice: 'LC = 0,1 × 10 × 10⁻⁶ = 10⁻⁶ ; √(LC) = 10⁻³ ; T₀ = 2π √(LC).',
      diagnostics: [{ si: { valeur: '0.00628' }, hypotheses: ['sans-racine'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: '1 × 10⁻³ s est √(LC). Il reste à multiplier par 2π.' }],
      retourJuste: 'Oui : T₀ = 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
      retourFaux: 'LC = 10⁻⁶ ; √(LC) = 10⁻³ s ; T₀ = 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
    },
    {
      id: 'q-effet',
      accompagnement: { nouveauxCas: ['v-energie', 'v-effet'] },
      enonce: 'Dans un circuit LC, on remplace le condensateur par un autre de capacité 4 fois plus grande. La période propre est multipliée par :',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-l-c', contexte: 'c-x4' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['sans-racine'] }],
      pourquoiFaux: [
        { si: { valeur: '4' }, texte: 'C est sous une racine : C × 4 donne T₀ × √4 = T₀ × 2.' },
        { si: { valeur: '0.5' }, texte: 'Une plus grande capacité ralentit les oscillations : la période augmente.' },
      ],
      retourJuste: 'Oui : √4 = 2.',
      retourFaux: 'T₀ = 2π√(LC) : C × 4 → T₀ × 2.',
    },
    {
      id: 'q-energie',
      accompagnement: { nouveauxCas: ['v-equation', 'v-energie'] },
      enonce: 'Range chaque instant selon l’endroit où se trouve toute l’énergie du circuit LC.',
      format: {
        kind: 'classement',
        elements: ['Le condensateur est chargé au maximum (q = Qm)', 'Le condensateur est déchargé (q = 0)', 'Le condensateur est chargé au maximum dans l’autre sens (q = −Qm)'],
        categories: [{ id: 'c', label: 'Dans le condensateur' }, { id: 'l', label: 'Dans la bobine' }],
        attendu: ['c', 'l', 'c'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange-energie-lc', contexte: 'instants' } },
      diagnostics: [{ si: { element: 0, categorie: 'l' }, hypotheses: ['echange'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'l' }, texte: 'Charge maximale : le courant est nul à cet instant, donc ½ L i² = 0. Tout est dans le condensateur.' },
        { si: { element: 1, categorie: 'c' }, texte: 'q = 0 : q²/(2C) = 0. Le courant est maximal, l’énergie est dans la bobine.' },
        { si: { element: 2, categorie: 'l' }, texte: 'Le signe de q ne change rien : q² = Qm², tout est dans le condensateur.' },
      ],
      retourJuste: 'Oui : chargé → condensateur ; déchargé → bobine.',
      retourFaux: 'q = ± Qm : i = 0, tout dans le condensateur. q = 0 : i maximal, tout dans la bobine.',
    },

    // ─── Variantes ───
    {
      id: 'v-equation',
      accompagnement: { nouveauxCas: ['v-periode', 'v-energie'] },
      enonce: 'Dans l’analogie entre le circuit LC et le pendule élastique, à quoi correspond l’inductance L ?',
      format: { kind: 'choix', choix: ['À la masse m', 'À la raideur k', 'À la position x', 'À la vitesse v'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'equation-lc', contexte: 'analogie' } },
      retourJuste: 'Oui : L « résiste » aux changements de courant comme m aux changements de vitesse.',
      retourFaux: 'L ↔ m (inertie), 1/C ↔ k, q ↔ x.',
    },
    {
      id: 'v-periode',
      accompagnement: { nouveauxCas: ['v-effet', 't-effet'] },
      enonce: 'L = 0,4 H et C = 2,5 µF. T₀ = ? × 10⁻³ s, à 0,01 près.',
      format: { kind: 'nombre', attendu: '6.28', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-periode-lc', contexte: '0.4H-2.5uF' } },
      diagnostics: [{ si: { valeur: '0.00628' }, hypotheses: ['sans-racine'] }],
      retourJuste: 'Oui : LC = 10⁻⁶, T₀ = 2π × 10⁻³ s.',
      retourFaux: 'LC = 0,4 × 2,5 × 10⁻⁶ = 10⁻⁶ ; T₀ = 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
    },
    {
      id: 'v-effet',
      accompagnement: { nouveauxCas: ['v-energie', 'v-equation'] },
      enonce: 'On divise l’inductance par 9 sans changer C. La période propre est divisée par :',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-l-c', contexte: 'l-div9' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['sans-racine'] }],
      retourJuste: 'Oui : √9 = 3.',
      retourFaux: 'L ÷ 9 → T₀ ÷ √9 = T₀ ÷ 3.',
    },
    {
      id: 'v-energie',
      accompagnement: { nouveauxCas: ['v-equation', 't-energie'] },
      enonce: 'Dans un circuit LC idéal, l’énergie totale vaut 5 mJ. À un instant, le condensateur contient 2 mJ. Combien la bobine contient-elle, en mJ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange-energie-lc', contexte: 'repartition' } },
      retourJuste: 'Oui : 5 − 2 = 3 mJ.',
      retourFaux: 'L’énergie totale se conserve : 5 − 2 = 3 mJ dans la bobine.',
    },

    // ─── Transferts ───
    {
      id: 't-effet',
      enonce: 'Dans un poste de radio, on tourne un bouton qui multiplie la capacité d’un circuit LC par 16. Par combien est multipliée sa période propre ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-l-c', contexte: 'radio' } },
      diagnostics: [{ si: { valeur: '16' }, hypotheses: ['sans-racine'] }],
      retourJuste: 'Oui : √16 = 4.',
      retourFaux: 'T₀ ∝ √C : C × 16 → T₀ × 4.',
    },
    {
      id: 't-energie',
      enonce: 'À l’instant où l’intensité du courant dans un circuit LC est maximale, la tension aux bornes du condensateur est :',
      format: { kind: 'choix', choix: ['nulle', 'maximale', 'égale à la moitié du maximum', 'impossible à prévoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange-energie-lc', contexte: 'courant-max' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['echange'] }],
      retourJuste: 'Oui : courant maximal ⇔ toute l’énergie dans la bobine ⇔ condensateur vide.',
      retourFaux: 'Courant maximal : toute l’énergie est dans la bobine, donc le condensateur est vide (u = 0).',
    },

    // ─── Sondes ───
    {
      id: 's-racine',
      enonce: 'La période propre d’un circuit LC est :',
      format: { kind: 'choix', choix: ['2π √(LC)', '2π LC'], bonne: 0 },
      sonde: { hypothese: 'sans-racine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'T₀ = 2π √(LC).',
    },
    {
      id: 's-echange',
      enonce: 'Quand le condensateur est chargé au maximum, le courant dans la bobine est :',
      format: { kind: 'choix', choix: ['nul', 'maximal'], bonne: 0 },
      sonde: { hypothese: 'echange', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Nul : toute l’énergie est alors dans le condensateur.',
    },

    // ─── Appui ───
    {
      id: 'r-periode',
      appui: 'raisonnement',
      enonce: 'Par analogie avec T₀ = 2π√(m/k), quelle est la période du circuit LC (L ↔ m, 1/C ↔ k) ?',
      format: { kind: 'choix', choix: ['T₀ = 2π √(LC)', 'T₀ = 2π √(L/C)', 'T₀ = 2π LC', 'T₀ = 2π / √(LC)'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['sans-racine'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'k ↔ 1/C, donc m/k ↔ L / (1/C) = L × C.' },
        { si: { choix: 2 }, texte: 'Comme pour le ressort, il y a une racine.' },
        { si: { choix: 3 }, texte: 'La racine de LC doit être au numérateur : plus L ou C est grand, plus les oscillations sont lentes. T₀ = 2π √(LC).' },
      ],
      retourJuste: 'Exact. Pourquoi : m/k devient L/(1/C) = LC, sous la racine.',
      retourFaux: 'm/k ↔ L/(1/C) = LC : T₀ = 2π√(LC).',
    },
    {
      id: 'g-racine',
      appui: 'guidage',
      enonce: 'LC = 10⁻⁶. Combien vaut √(LC) ? Donne l’exposant de 10.',
      format: { kind: 'nombre', attendu: '-3' },
      pourquoiFaux: [{ si: { valeur: '-6' }, texte: 'C’est LC. La racine divise l’exposant par 2 : √(10⁻⁶) = 10⁻³.' }],
      retourJuste: 'Exact : 10⁻³ s. Puis T₀ = 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
      retourFaux: '√(10⁻⁶) = 10⁻³ s. Puis T₀ = 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Oscillateurs mécaniques, sous-chapitre « pendule simple, pendule pesant ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la période du pendule élastique T₀ = 2π√(m/k) (séance précédente).
 */

export const SEANCE_PHYSIQUE_OSCILLATEURS_PENDULE_SIMPLE: Seance = {
  id: 'seance-physique-oscillateurs-pendule-simple',
  titre: 'Pendule simple et pendule pesant',
  subjectId: 'physique',
  objectif: 'Utiliser T₀ = 2π√(ℓ/g) pour un pendule simple aux petites oscillations, savoir que sa période ne dépend pas de la masse, et connaître T₀ = 2π√(J/(m g a)) pour un pendule pesant.',
  objectifs: [
    'Connaître T₀ = 2π√(ℓ/g) et sa condition (petites oscillations).',
    'Savoir que la période ne dépend pas de la masse suspendue.',
    'Prévoir l’effet de la longueur sur la période.',
    'Connaître la période d’un pendule pesant.',
  ],
  chapterId: 'oscillateurs',
  notions: ['pendule'],
  competencyId: 'physique.oscillateurs.periode',
  sousChapitre: 'physique/oscillateurs/pendule-simple-pesant',
  review: 'pending',
  variantes: {
    'q-masse': ['v-masse'],
    'q-longueur': ['v-longueur'],
    'q-calcul': ['v-calcul'],
    'q-pesant': ['v-pesant'],
  },
  limite: 'On prend g ≈ 9,8 m/s² et π² ≈ g pour certains calculs mentaux ; l’établissement de l’équation se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-simple' },
    { kind: 'question', id: 'q-masse' },
    { kind: 'question', id: 'q-longueur' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-pesant' },
    { kind: 'question', id: 'q-pesant' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-simple',
      titre: 'Le pendule simple',
      approches: [
        {
          titre: 'Comme le ressort, avec le poids',
          texte: 'Tu as vu le pendule élastique : T₀ = 2π√(m/k). Pour un pendule simple (une petite masse au bout d’un fil de longueur ℓ), c’est le poids qui ramène la masse vers le bas.\n\nPour de PETITES oscillations (angle inférieur à environ 15°), on obtient θ″ + (g/ℓ) θ = 0, donc :\nT₀ = 2π √(ℓ / g)\n\nRemarque : la masse n’apparaît pas ! Une bille de plomb et une bille de bois au bout du même fil ont la même période.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Seule la longueur du fil compte (et g).\n\nFil 4 fois plus long → période 2 fois plus longue (racine de 4).\n\nAstuce : π² ≈ 9,87 ≈ g. Un pendule de 1 m a donc T₀ ≈ 2π√(1/π²) = 2 s.',
        },
      ],
      exemple: { enonce: 'Pendule de 1 m, g = 9,8 m/s². Période ?', etapes: ['ℓ / g = 1 / 9,8 ≈ 0,102.', '√0,102 ≈ 0,319.', 'T₀ = 2π × 0,319 ≈ 2,0 s.'] },
    },
    {
      id: 'e-pesant',
      titre: 'Le pendule pesant',
      approches: [
        {
          titre: 'Un objet réel qui oscille',
          texte: 'Tu as vu le pendule simple (toute la masse en un point). Un pendule pesant est un solide quelconque qui oscille autour d’un axe fixe : une règle, une balançoire, un balancier d’horloge.\n\nSa période, pour de petites oscillations :\nT₀ = 2π √( J / (m g a) )\n• J : moment d’inertie du solide par rapport à l’axe (en kg·m²) ;\n• m : sa masse ; a : distance entre l’axe et le centre d’inertie G.\n\nPour un pendule simple, J = m ℓ² et a = ℓ : on retrouve T₀ = 2π√(ℓ/g).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Même idée : plus le solide « résiste à tourner » (J grand), plus c’est lent ; plus son poids le ramène fort (m g a grand), plus c’est rapide.',
        },
      ],
      exemple: { enonce: 'Vérifier le cas du pendule simple.', etapes: ['J = m ℓ², a = ℓ.', 'J / (m g a) = m ℓ² / (m g ℓ) = ℓ / g.', 'T₀ = 2π√(ℓ/g).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: 'Pendule simple (petites oscillations) : T₀ = 2π √(ℓ/g), indépendante de la masse et de l’amplitude.\n\nPendule pesant : T₀ = 2π √(J / (m g a)).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Longueur × 4 → T₀ × 2. Longueur ÷ 4 → T₀ ÷ 2.',
        },
      ],
      exemple: { enonce: 'Pendule de 25 cm comparé à 1 m.', etapes: ['ℓ ÷ 4.', 'T₀ ÷ 2 : environ 1 s.'] },
    },
    {
      id: 'x-masse',
      titre: 'La masse ne compte pas',
      approches: [
        {
          titre: 'Comme en chute libre',
          texte: 'Une masse plus lourde est tirée plus fort par son poids, mais elle est aussi plus dure à mettre en mouvement. Les deux effets se compensent : T₀ = 2π√(ℓ/g), sans m. C’est la même raison qu’en chute libre.',
        },
        {
          titre: 'Repère',
          texte: 'Attention à ne pas confondre avec le pendule ÉLASTIQUE, où la masse compte (T₀ = 2π√(m/k)).',
        },
      ],
      exemple: { enonce: 'Bille de 50 g puis de 200 g, même fil de 1 m.', etapes: ['Même période, environ 2 s.'] },
    },
    {
      id: 'x-longueur',
      titre: 'La racine de la longueur',
      approches: [
        {
          titre: 'Pas proportionnel',
          texte: 'T₀ est proportionnelle à √ℓ, pas à ℓ. Si on multiplie ℓ par 4, la période est multipliée par √4 = 2, pas par 4.',
        },
        {
          titre: 'Méthode',
          texte: 'Facteur sur ℓ → on prend sa racine pour le facteur sur T₀.',
        },
      ],
      exemple: { enonce: 'ℓ × 9.', etapes: ['T₀ × 3.'] },
    },
  ],

  hypotheses: [
    { id: 'masse-compte', erreurId: 'physique.oscillateurs.pendule-simple-masse', libelle: 'tu penses peut-être qu’une masse plus lourde change la période du pendule simple', sondes: ['s-masse'], explication: 'x-masse', transferts: ['t-masse'] },
    { id: 'longueur-lineaire', erreurId: 'physique.oscillateurs.periode-proportionnelle-longueur', libelle: 'tu as peut-être pris la période proportionnelle à la longueur, en oubliant la racine', sondes: ['s-longueur'], explication: 'x-longueur', transferts: ['t-longueur'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-masse',
      accompagnement: { nouveauxCas: ['v-longueur', 'v-masse'] },
      enonce: 'Au bout d’un même fil, on remplace une bille de 50 g par une bille de 200 g. Pour de petites oscillations, la période :',
      format: { kind: 'choix', choix: ['ne change pas', 'double', 'est multipliée par 4', 'est divisée par 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-masse-pendule', contexte: 'billes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['masse-compte'] }, { si: { choix: 2 }, hypotheses: ['masse-compte'] }, { si: { choix: 3 }, hypotheses: ['masse-compte'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Dans T₀ = 2π√(ℓ/g), la masse n’apparaît pas. Tu penses peut-être au pendule élastique, où elle compte.' },
        { si: { choix: 2 }, texte: 'La masse ne figure pas dans T₀ = 2π√(ℓ/g).' },
        { si: { choix: 3 }, texte: 'Plus lourde, la bille est tirée plus fort mais résiste plus : les effets se compensent.' },
      ],
      retourJuste: 'Oui : T₀ = 2π√(ℓ/g), sans la masse.',
      retourFaux: 'T₀ = 2π√(ℓ/g) ne dépend pas de la masse : même période.',
    },
    {
      id: 'q-longueur',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-longueur'] },
      enonce: 'Un pendule simple a une période de 1 s. On rend son fil 4 fois plus long. Quelle est sa nouvelle période, en s ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'effet-longueur', contexte: 'fil-x4' } },
      indice: 'T₀ est proportionnelle à √ℓ.',
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['longueur-lineaire'] }],
      pourquoiFaux: [
        { si: { valeur: '4' }, texte: 'La longueur est sous une racine : ℓ × 4 donne T₀ × √4 = T₀ × 2.' },
        { si: { valeur: '0.5' }, texte: 'Un fil plus long oscille plus lentement : la période augmente.' },
      ],
      retourJuste: 'Oui : √4 = 2, donc 2 s.',
      retourFaux: 'T₀ ∝ √ℓ : ℓ × 4 → T₀ × 2 = 2 s.',
    },
    {
      id: 'q-calcul',
      accompagnement: { raisonnement: 'r-calcul', guidage: ['g-quotient', 'g-racine'], nouveauxCas: ['v-pesant', 'v-calcul'] },
      enonce: 'Un pendule simple a un fil de 2,45 m (g = 9,8 m/s²). Calcule sa période, en s, à 0,01 près.',
      format: { kind: 'nombre', attendu: '3.14', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-periode-pendule', contexte: '2.45m' } },
      indice: 'ℓ / g = 2,45 / 9,8 = 0,25 et √0,25 = 0,5.',
      pourquoiFaux: [{ si: { valeur: '0.5' }, texte: '0,5 est √(ℓ/g). Il reste à multiplier par 2π.' }],
      retourJuste: 'Oui : 2π × 0,5 = π ≈ 3,14 s.',
      retourFaux: 'ℓ/g = 0,25 ; √0,25 = 0,5 ; T₀ = 2π × 0,5 ≈ 3,14 s.',
    },
    {
      id: 'q-pesant',
      accompagnement: { nouveauxCas: ['v-masse', 'v-pesant'] },
      enonce: 'Dans la formule du pendule pesant T₀ = 2π√(J / (m g a)), que représente a ?',
      format: { kind: 'choix', choix: ['La distance entre l’axe de rotation et le centre d’inertie', 'L’amplitude des oscillations', 'L’accélération', 'La longueur totale du solide'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'pendule-pesant', contexte: 'formule' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’amplitude n’intervient pas dans la période des petites oscillations.' },
        { si: { choix: 2 }, texte: 'L’accélération de la pesanteur est déjà g. a est une distance.' },
        { si: { choix: 3 }, texte: 'Ce n’est pas la longueur du solide : c’est la distance axe – centre d’inertie G.' },
      ],
      retourJuste: 'Oui : a = distance de l’axe à G.',
      retourFaux: 'a est la distance entre l’axe et le centre d’inertie G du solide.',
    },

    // ─── Variantes ───
    {
      id: 'v-masse',
      accompagnement: { nouveauxCas: ['v-longueur', 't-masse'] },
      enonce: 'Range chaque oscillateur : sa période dépend-elle de la masse ?',
      format: {
        kind: 'classement',
        elements: ['Pendule simple', 'Pendule élastique (ressort)'],
        categories: [{ id: 'oui', label: 'Dépend de la masse' }, { id: 'non', label: 'Ne dépend pas de la masse' }],
        attendu: ['non', 'oui'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-masse-pendule', contexte: 'comparaison' } },
      diagnostics: [{ si: { element: 0, categorie: 'oui' }, hypotheses: ['masse-compte'] }],
      retourJuste: 'Oui : 2π√(ℓ/g) sans m ; 2π√(m/k) avec m.',
      retourFaux: 'Pendule simple : T₀ = 2π√(ℓ/g), pas de m. Ressort : T₀ = 2π√(m/k), m compte.',
    },
    {
      id: 'v-longueur',
      accompagnement: { nouveauxCas: ['v-calcul', 't-longueur'] },
      enonce: 'Un pendule simple de période 3 s. On rend son fil 9 fois plus court. Nouvelle période, en s ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'effet-longueur', contexte: 'fil-div9' } },
      diagnostics: [{ si: { valeur: '0.333' }, hypotheses: ['longueur-lineaire'] }],
      retourJuste: 'Oui : √9 = 3, donc 3 ÷ 3 = 1 s.',
      retourFaux: 'ℓ ÷ 9 → T₀ ÷ 3 = 1 s.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-pesant', 'v-masse'] },
      enonce: 'Un pendule simple de 0,98 m (g = 9,8 m/s²). Période, en s, à 0,01 près ?',
      format: { kind: 'nombre', attendu: '1.99', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-periode-pendule', contexte: '0.98m' } },
      indice: 'ℓ / g = 0,1.',
      retourJuste: 'Oui : 2π√0,1 ≈ 1,99 s.',
      retourFaux: 'ℓ/g = 0,1 ; √0,1 ≈ 0,316 ; T₀ ≈ 2π × 0,316 ≈ 1,99 s.',
    },
    {
      id: 'v-pesant',
      accompagnement: { nouveauxCas: ['v-masse', 'v-longueur'] },
      enonce: 'Pour un pendule simple vu comme pendule pesant, J = m ℓ² et a = ℓ. Que devient J / (m g a) ?',
      format: { kind: 'choix', choix: ['ℓ / g', 'm ℓ / g', 'ℓ² / g', 'g / ℓ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'pendule-pesant', contexte: 'cas-simple' } },
      retourJuste: 'Oui : m ℓ² / (m g ℓ) = ℓ / g.',
      retourFaux: 'm ℓ² / (m g ℓ) : on simplifie m et un ℓ, il reste ℓ / g.',
    },

    // ─── Transferts ───
    {
      id: 't-masse',
      enonce: 'Un enfant de 20 kg puis un adulte de 70 kg se balancent sur la même balançoire (même longueur de corde, petites oscillations). Les périodes sont :',
      format: { kind: 'choix', choix: ['à peu près égales', 'plus longue pour l’adulte', 'plus courte pour l’adulte', 'impossibles à comparer'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-masse-pendule', contexte: 'balancoire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['masse-compte'] }, { si: { choix: 2 }, hypotheses: ['masse-compte'] }],
      retourJuste: 'Oui : la période dépend de la longueur, pas de la masse.',
      retourFaux: 'Même longueur, même période : la masse ne compte pas pour un pendule simple.',
    },
    {
      id: 't-longueur',
      enonce: 'Le balancier d’une horloge bat avec une période de 0,5 s. Un horloger le remplace par un balancier 16 fois plus long. Nouvelle période, en s ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'effet-longueur', contexte: 'horloge' } },
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['longueur-lineaire'] }],
      retourJuste: 'Oui : √16 = 4, donc 0,5 × 4 = 2 s.',
      retourFaux: 'ℓ × 16 → T₀ × √16 = T₀ × 4 : 0,5 × 4 = 2 s.',
    },

    // ─── Sondes ───
    {
      id: 's-masse',
      enonce: 'La période d’un pendule simple dépend-elle de la masse suspendue ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'masse-compte', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : seulement de ℓ et g.',
      retourFaux: 'Non : T₀ = 2π√(ℓ/g).',
    },
    {
      id: 's-longueur',
      enonce: 'Si on multiplie la longueur du fil par 4, la période est multipliée par :',
      format: { kind: 'choix', choix: ['2', '4'], bonne: 0 },
      sonde: { hypothese: 'longueur-lineaire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : √4 = 2.',
      retourFaux: 'T₀ ∝ √ℓ : √4 = 2.',
    },

    // ─── Appui ───
    {
      id: 'r-calcul',
      appui: 'raisonnement',
      enonce: 'Dans quel ordre calculer T₀ = 2π√(ℓ/g) ?',
      format: { kind: 'choix', choix: ['ℓ / g, puis la racine, puis × 2π', '2π × ℓ, puis ÷ g', 'g / ℓ, puis la racine, puis × 2π', 'ℓ × g, puis la racine'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La racine porte sur ℓ/g tout entier : on ne peut pas la sauter.' },
        { si: { choix: 2 }, texte: 'Un fil plus long donne une période plus longue : ℓ est au numérateur.' },
        { si: { choix: 3 }, texte: 'C’est un quotient ℓ/g, pas un produit.' },
      ],
      retourJuste: 'Exact. Pourquoi cet ordre : on calcule d’abord ce qui est sous la racine, comme en maths.',
      retourFaux: 'On calcule ℓ/g, puis sa racine, puis on multiplie par 2π.',
    },
    {
      id: 'g-quotient',
      appui: 'guidage',
      enonce: 'ℓ = 2,45 m, g = 9,8 m/s². Combien vaut ℓ / g ?',
      format: { kind: 'nombre', attendu: '0.25' },
      pourquoiFaux: [{ si: { valeur: '4' }, texte: 'Tu as calculé g / ℓ. C’est ℓ divisé par g.' }],
      retourJuste: 'Exact : 0,25.',
      retourFaux: '2,45 / 9,8 = 0,25.',
    },
    {
      id: 'g-racine',
      appui: 'guidage',
      enonce: '√0,25 = ? Puis T₀ = 2π × ce nombre. Donne √0,25.',
      format: { kind: 'nombre', attendu: '0.5' },
      pourquoiFaux: [{ si: { valeur: '0.125' }, texte: 'On ne divise pas par 2 : 0,5 × 0,5 = 0,25.' }],
      retourJuste: 'Exact : 0,5. Donc T₀ = 2π × 0,5 = π ≈ 3,14 s.',
      retourFaux: '0,5 × 0,5 = 0,25, donc √0,25 = 0,5. T₀ = 2π × 0,5 ≈ 3,14 s.',
    },
  ],
};

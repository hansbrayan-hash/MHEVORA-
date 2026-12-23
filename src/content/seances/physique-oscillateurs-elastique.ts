import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Oscillateurs mécaniques, sous-chapitre « pendule élastique horizontal et vertical ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le théorème du centre d'inertie (m a = ΣF) et la force de rappel d'un ressort (−k x).
 */

export const SEANCE_PHYSIQUE_OSCILLATEURS_ELASTIQUE: Seance = {
  id: 'seance-physique-oscillateurs-elastique',
  titre: 'Le pendule élastique',
  subjectId: 'physique',
  objectif: 'Établir l’équation x″ + (k/m)x = 0, calculer la période propre T₀ = 2π√(m/k) et savoir qu’elle ne dépend pas de l’amplitude.',
  objectifs: [
    'Établir l’équation différentielle du pendule élastique.',
    'Calculer la pulsation ω₀ = √(k/m) et la période T₀ = 2π/ω₀.',
    'Savoir que la période ne dépend pas de l’amplitude.',
    'Savoir qu’un pendule vertical a la même période.',
  ],
  chapterId: 'oscillateurs',
  notions: ['pendule'],
  competencyId: 'physique.oscillateurs.periode',
  sousChapitre: 'physique/oscillateurs/pendule-elastique-horizontal-vertical',
  review: 'pending',
  variantes: {
    'q-equation': ['v-equation'],
    'q-omega': ['v-omega'],
    'q-periode': ['v-periode'],
    'q-amplitude': ['v-amplitude'],
  },
  limite: 'La résolution complète de l’équation (Xm et φ par les conditions initiales) se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-equation' },
    { kind: 'question', id: 'q-equation' },
    { kind: 'question', id: 'q-omega' },
    { kind: 'explication', id: 'e-periode' },
    { kind: 'question', id: 'q-periode' },
    { kind: 'question', id: 'q-amplitude' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-equation',
      titre: 'D’où vient l’équation',
      approches: [
        {
          titre: 'Ressort + théorème du centre d’inertie',
          texte: 'Tu connais le théorème du centre d’inertie : m a = ΣF. Un solide de masse m, accroché à un ressort de raideur k, glisse sans frottement. Quand le ressort est allongé de x, il tire le solide vers l’équilibre avec la force −k x (le signe − : la force est opposée à l’allongement).\n\nPoids et réaction se compensent. Sur l’axe : m x″ = −k x (x″ est l’accélération, la dérivée seconde de x).\n\nOn divise par m : x″ + (k/m) x = 0.\n\nOn pose ω₀ = √(k/m), la pulsation propre (en rad/s).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le ressort ramène toujours le solide vers le milieu : il dépasse, revient, repart… ce sont des oscillations.\n\nExemple : k = 20 N/m, m = 0,2 kg : k/m = 100, donc ω₀ = √100 = 10 rad/s.',
        },
      ],
      exemple: { enonce: 'm = 0,5 kg, k = 50 N/m. Équation et ω₀ ?', etapes: ['k/m = 50 / 0,5 = 100.', 'x″ + 100 x = 0.', 'ω₀ = √100 = 10 rad/s.'] },
    },
    {
      id: 'e-periode',
      titre: 'La période propre',
      approches: [
        {
          titre: 'Une oscillation complète',
          texte: 'Tu as ω₀. La solution de l’équation est x(t) = Xm cos(ω₀ t + φ) : Xm est l’amplitude (l’écart maximal), φ dépend du départ.\n\nUne oscillation complète dure la période propre :\nT₀ = 2π / ω₀ = 2π √(m/k)\n\nPoints importants :\n• T₀ ne dépend PAS de l’amplitude Xm ;\n• plus la masse est grande, plus c’est lent ; plus le ressort est raide, plus c’est rapide ;\n• pour un pendule vertical, on mesure x depuis la position d’équilibre : même équation, même T₀.',
        },
        {
          titre: 'Plus simplement',
          texte: 'ω₀ = 10 rad/s donne T₀ = 2π / 10 ≈ 0,63 s.\n\nÉcarter plus fort le solide donne de plus grandes oscillations, mais pas plus longues.',
        },
      ],
      exemple: { enonce: 'm = 0,1 kg, k = 40 N/m. Période ?', etapes: ['ω₀ = √(40 / 0,1) = √400 = 20 rad/s.', 'T₀ = 2π / 20 ≈ 0,31 s.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: 'm x″ = −k x, donc x″ + (k/m) x = 0.\nω₀ = √(k/m) ; T₀ = 2π √(m/k).\nx(t) = Xm cos(ω₀ t + φ).\nT₀ ne dépend pas de l’amplitude ; même résultat en vertical.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Masse × 4 → T₀ × 2 (racine). Raideur × 4 → T₀ ÷ 2.',
        },
      ],
      exemple: { enonce: 'On quadruple la masse.', etapes: ['√4 = 2.', 'La période double.'] },
    },
    {
      id: 'x-amplitude',
      titre: 'La période ne dépend pas de l’amplitude',
      approches: [
        {
          titre: 'Plus loin, mais plus vite',
          texte: 'Si on écarte le solide deux fois plus, il a deux fois plus de chemin à faire, mais le ressort tire deux fois plus fort : il va deux fois plus vite. La durée d’un aller-retour reste la même : T₀ = 2π√(m/k), sans Xm dans la formule.',
        },
        {
          titre: 'Repère',
          texte: 'Regarde la formule : seules m et k y sont.',
        },
      ],
      exemple: { enonce: 'Écart de 2 cm puis de 6 cm, même ressort, même masse.', etapes: ['Même période.'] },
    },
    {
      id: 'x-racine',
      titre: 'Ne pas oublier la racine',
      approches: [
        {
          titre: 'ω₀ = √(k/m)',
          texte: 'La pulsation est la RACINE de k/m. Avec k = 20 N/m et m = 0,2 kg : k/m = 100, et ω₀ = √100 = 10 rad/s, pas 100.',
        },
        {
          titre: 'Contrôle',
          texte: 'Dans l’équation x″ + (k/m) x = 0, le coefficient (k/m) vaut ω₀², pas ω₀.',
        },
      ],
      exemple: { enonce: 'k/m = 400.', etapes: ['ω₀ = 20 rad/s.'] },
    },
  ],

  hypotheses: [
    { id: 'depend-amplitude', erreurId: 'physique.oscillateurs.periode-depend-amplitude', libelle: 'tu penses peut-être que la période change quand on écarte plus le solide', sondes: ['s-amplitude'], explication: 'x-amplitude', transferts: ['t-amplitude'] },
    { id: 'oubli-racine', erreurId: 'physique.oscillateurs.pulsation-sans-racine', libelle: 'tu as peut-être pris ω₀ = k/m en oubliant la racine carrée', sondes: ['s-racine'], explication: 'x-racine', transferts: ['t-omega'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-equation',
      accompagnement: { nouveauxCas: ['v-omega', 'v-equation'] },
      enonce: 'Un solide de masse m, accroché à un ressort de raideur k, glisse sans frottement. Quelle est l’équation différentielle de son mouvement ?',
      format: { kind: 'choix', choix: ['x″ + (k/m) x = 0', 'x″ − (k/m) x = 0', 'x′ + (k/m) x = 0', 'x″ + (m/k) x = 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'equation-oscillateur', contexte: 'horizontal' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La force de rappel est −k x : m x″ = −k x, donc x″ + (k/m) x = 0. Le signe − devient + en passant à gauche.' },
        { si: { choix: 2 }, texte: 'x′ est la vitesse. Le théorème du centre d’inertie fait intervenir l’accélération x″.' },
        { si: { choix: 3 }, texte: 'On divise m x″ = −k x par m : c’est k/m, pas m/k.' },
      ],
      retourJuste: 'Oui : m x″ = −k x, puis on divise par m.',
      retourFaux: 'm x″ = −k x (force de rappel), donc x″ + (k/m) x = 0.',
    },
    {
      id: 'q-omega',
      accompagnement: { nouveauxCas: ['v-periode', 'v-omega'] },
      enonce: 'Un solide de 0,2 kg est accroché à un ressort de raideur 20 N/m. Quelle est sa pulsation propre ω₀, en rad/s ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-pulsation', contexte: '0.2kg-20' } },
      indice: 'ω₀ = √(k/m). Calcule d’abord k/m.',
      diagnostics: [{ si: { valeur: '100' }, hypotheses: ['oubli-racine'] }],
      pourquoiFaux: [
        { si: { valeur: '100' }, texte: '100, c’est k/m. La pulsation est sa racine : ω₀ = √100.' },
        { si: { valeur: '0.1' }, texte: 'Tu as calculé √(m/k). C’est k sur m : √(20 / 0,2).' },
      ],
      retourJuste: 'Oui : √(20 / 0,2) = √100 = 10 rad/s.',
      retourFaux: 'k/m = 20 / 0,2 = 100, donc ω₀ = √100 = 10 rad/s.',
    },
    {
      id: 'q-periode',
      accompagnement: { raisonnement: 'r-periode', guidage: ['g-omega'], nouveauxCas: ['v-amplitude', 'v-periode'] },
      enonce: 'Un solide de 0,1 kg est accroché à un ressort de raideur 40 N/m. Calcule sa période propre T₀, en s, à 0,01 près.',
      format: { kind: 'nombre', attendu: '0.31', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-periode', contexte: '0.1kg-40' } },
      indice: 'Calcule ω₀ = √(k/m), puis T₀ = 2π / ω₀.',
      pourquoiFaux: [{ si: { valeur: '20' }, texte: '20 rad/s est la pulsation ω₀. La période vaut T₀ = 2π / ω₀.' }],
      retourJuste: 'Oui : ω₀ = 20 rad/s, T₀ = 2π / 20 ≈ 0,31 s.',
      retourFaux: 'ω₀ = √(40 / 0,1) = 20 rad/s ; T₀ = 2π / 20 ≈ 0,31 s.',
    },
    {
      id: 'q-amplitude',
      accompagnement: { nouveauxCas: ['v-equation', 'v-amplitude'] },
      enonce: 'On écarte le solide de 2 cm et on mesure T₀ = 0,5 s. On recommence en l’écartant de 6 cm. Quelle période mesure-t-on, en s ?',
      format: { kind: 'nombre', attendu: '0.5' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-amplitude', contexte: '2-6cm' } },
      diagnostics: [{ si: { valeur: '1.5' }, hypotheses: ['depend-amplitude'] }],
      pourquoiFaux: [{ si: { valeur: '1.5' }, texte: 'Trois fois plus loin, mais le ressort tire trois fois plus fort : le solide va trois fois plus vite. La période ne change pas.' }],
      retourJuste: 'Oui : T₀ = 2π√(m/k), l’amplitude n’y est pas.',
      retourFaux: 'T₀ ne dépend que de m et k : toujours 0,5 s.',
    },

    // ─── Variantes ───
    {
      id: 'v-equation',
      accompagnement: { nouveauxCas: ['v-omega', 'v-amplitude'] },
      enonce: 'Pour un pendule élastique VERTICAL, avec x mesuré à partir de la position d’équilibre, l’équation devient :',
      format: { kind: 'choix', choix: ['x″ + (k/m) x = 0, la même', 'x″ + (k/m) x = g', 'x″ + (g/m) x = 0', 'x″ = −g'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'equation-oscillateur', contexte: 'vertical' } },
      retourJuste: 'Oui : à l’équilibre, le poids est compensé ; il reste la même équation.',
      retourFaux: 'Depuis l’équilibre, poids et tension statique se compensent : x″ + (k/m) x = 0, comme en horizontal.',
    },
    {
      id: 'v-omega',
      accompagnement: { nouveauxCas: ['v-periode', 't-omega'] },
      enonce: 'Un solide de 0,5 kg est accroché à un ressort de raideur 200 N/m. Pulsation propre, en rad/s ?',
      format: { kind: 'nombre', attendu: '20' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-pulsation', contexte: '0.5kg-200' } },
      diagnostics: [{ si: { valeur: '400' }, hypotheses: ['oubli-racine'] }],
      retourJuste: 'Oui : √400 = 20 rad/s.',
      retourFaux: 'k/m = 400, ω₀ = √400 = 20 rad/s.',
    },
    {
      id: 'v-periode',
      accompagnement: { nouveauxCas: ['v-amplitude', 'v-equation'] },
      enonce: 'Un solide de 0,2 kg et un ressort de raideur 20 N/m. Période propre T₀, en s, à 0,01 près ?',
      format: { kind: 'nombre', attendu: '0.63', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-periode', contexte: '0.2kg-20' } },
      retourJuste: 'Oui : 2π / 10 ≈ 0,63 s.',
      retourFaux: 'ω₀ = 10 rad/s, T₀ = 2π / 10 ≈ 0,63 s.',
    },
    {
      id: 'v-amplitude',
      accompagnement: { nouveauxCas: ['v-equation', 't-amplitude'] },
      enonce: 'Que faut-il changer pour augmenter la période d’un pendule élastique ?',
      format: { kind: 'choix', choix: ['Augmenter la masse', 'Écarter plus le solide au départ', 'Lancer le solide plus vite', 'Prendre un ressort plus raide'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-amplitude', contexte: 'parametres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['depend-amplitude'] }],
      retourJuste: 'Oui : T₀ = 2π√(m/k) augmente avec m.',
      retourFaux: 'Seules m et k comptent : plus de masse, période plus longue. L’amplitude ne change rien.',
    },

    // ─── Transferts ───
    {
      id: 't-amplitude',
      enonce: 'Une voiture sur ses ressorts oscille avec une période de 1 s après un petit dos-d’âne. Après un gros dos-d’âne (oscillations plus grandes), la période est :',
      format: { kind: 'choix', choix: ['toujours 1 s', 'plus longue', 'plus courte', 'nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'independance-amplitude', contexte: 'voiture' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['depend-amplitude'] }],
      retourJuste: 'Oui : même masse, mêmes ressorts, même période.',
      retourFaux: 'La période dépend de la masse et de la raideur, pas de l’amplitude : toujours 1 s.',
    },
    {
      id: 't-omega',
      enonce: 'Dans un sismomètre, une masse de 2 kg est suspendue à un ressort de raideur 800 N/m. Pulsation propre, en rad/s ?',
      format: { kind: 'nombre', attendu: '20' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-pulsation', contexte: 'sismometre' } },
      diagnostics: [{ si: { valeur: '400' }, hypotheses: ['oubli-racine'] }],
      retourJuste: 'Oui : √(800 / 2) = 20 rad/s.',
      retourFaux: 'k/m = 400, ω₀ = √400 = 20 rad/s.',
    },

    // ─── Sondes ───
    {
      id: 's-amplitude',
      enonce: 'La période d’un pendule élastique dépend-elle de l’amplitude ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'depend-amplitude', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : seules m et k comptent.',
      retourFaux: 'Non : T₀ = 2π√(m/k).',
    },
    {
      id: 's-racine',
      enonce: 'Si k/m = 100, la pulsation ω₀ vaut :',
      format: { kind: 'choix', choix: ['10 rad/s', '100 rad/s'], bonne: 0 },
      sonde: { hypothese: 'oubli-racine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : la racine.',
      retourFaux: 'ω₀ = √(k/m) = 10 rad/s.',
    },

    // ─── Appui ───
    {
      id: 'r-periode',
      appui: 'raisonnement',
      enonce: 'Quelles sont les deux étapes pour trouver T₀ ?',
      format: { kind: 'choix', choix: ['ω₀ = √(k/m), puis T₀ = 2π / ω₀', 'T₀ = k/m directement', 'ω₀ = k/m, puis T₀ = 2π ω₀', 'T₀ = 2π × k / m'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['oubli-racine'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'k/m est en s⁻², pas en secondes : ce ne peut pas être une période.' },
        { si: { choix: 2 }, texte: 'Il manque la racine pour ω₀, et la période est 2π DIVISÉ par ω₀.' },
        { si: { choix: 3 }, texte: 'Un ressort plus raide (k grand) donne des oscillations plus RAPIDES : k ne peut pas être au numérateur de T₀.' },
      ],
      retourJuste: 'Exact. Pourquoi : ω₀ mesure combien de radians par seconde ; un tour complet fait 2π radians, donc T₀ = 2π / ω₀.',
      retourFaux: 'D’abord ω₀ = √(k/m), puis T₀ = 2π / ω₀ (un tour = 2π radians).',
    },
    {
      id: 'g-omega',
      appui: 'guidage',
      enonce: 'k = 40 N/m, m = 0,1 kg. Combien vaut ω₀ = √(k/m), en rad/s ?',
      format: { kind: 'nombre', attendu: '20' },
      diagnostics: [{ si: { valeur: '400' }, hypotheses: ['oubli-racine'] }],
      pourquoiFaux: [{ si: { valeur: '400' }, texte: '400, c’est k/m. Il faut la racine : √400.' }],
      retourJuste: 'Exact : 20 rad/s. Puis T₀ = 2π / 20 ≈ 0,31 s.',
      retourFaux: 'k/m = 400, ω₀ = √400 = 20 rad/s. Puis T₀ = 2π / 20 ≈ 0,31 s.',
    },
  ],
};

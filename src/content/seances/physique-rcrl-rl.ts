import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Dipôles RC et RL, sous-chapitre « établissement et rupture du courant dans un dipôle RL ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le dipôle RC et sa constante de temps τ = R C (séance précédente).
 */

export const SEANCE_PHYSIQUE_RCRL_RL: Seance = {
  id: 'seance-physique-rcrl-rl',
  titre: 'Établissement et rupture du courant dans une bobine',
  subjectId: 'physique',
  objectif: 'Comprendre qu’une bobine s’oppose aux variations du courant (u_L = L di/dt), calculer τ = L/R et le courant final E/R, et l’énergie ½ L i².',
  objectifs: [
    'Savoir que la tension d’une bobine est u_L = r i + L di/dt.',
    'Savoir qu’une bobine retarde l’établissement du courant.',
    'Calculer τ = L / R et le courant final E / R.',
    'Calculer l’énergie stockée ½ L i².',
  ],
  chapterId: 'rc-rl',
  notions: ['dipole-rl'],
  competencyId: 'physique.rcrl.equation',
  sousChapitre: 'physique/rc-rl/etablissement-rupture-courant-dipole-rl',
  review: 'pending',
  variantes: {
    'q-retard': ['v-retard'],
    'q-tau': ['v-tau'],
    'q-final': ['v-final'],
    'q-energie': ['v-energie'],
  },
  limite: 'La résistance de la bobine est incluse dans R total ; la résolution complète de l’équation se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-bobine' },
    { kind: 'question', id: 'q-retard' },
    { kind: 'question', id: 'q-tau' },
    { kind: 'question', id: 'q-final' },
    { kind: 'explication', id: 'e-energie' },
    { kind: 'question', id: 'q-energie' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-bobine',
      titre: 'La bobine freine les changements',
      approches: [
        {
          titre: 'Comme le RC, mais avec le courant',
          texte: 'Tu as vu le dipôle RC : la TENSION du condensateur monte progressivement, avec τ = R C. Pour une bobine, c’est le COURANT qui ne peut pas changer brusquement.\n\nUne bobine d’inductance L (en henrys H) a pour tension u_L = r i + L di/dt. Le terme L di/dt s’oppose aux variations du courant : c’est l’auto-induction.\n\nÉtablissement sous E, résistance totale R : i(t) = (E/R)(1 − e^(−t/τ)), avec τ = L / R.\n\nAprès 5τ, le courant atteint sa valeur finale I = E / R : la bobine se comporte alors comme une simple résistance.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Condensateur : la tension prend du temps. Bobine : le courant prend du temps.\n\nExemple : L = 0,5 H, R = 50 Ω : τ = 0,5 / 50 = 0,01 s.\n\nÀ la rupture (on ouvre brutalement), la bobine s’oppose à la chute du courant : une étincelle peut apparaître.',
        },
      ],
      exemple: { enonce: 'L = 1 H, R = 100 Ω, E = 10 V. τ et courant final ?', etapes: ['τ = L / R = 1 / 100 = 0,01 s.', 'I = E / R = 10 / 100 = 0,1 A.'] },
    },
    {
      id: 'e-energie',
      titre: 'L’énergie magnétique',
      approches: [
        {
          titre: '½ L i²',
          texte: 'Tu as vu l’énergie ½ C u² d’un condensateur. Une bobine traversée par un courant i stocke une énergie magnétique :\nE_m = ½ × L × i²\n\nC’est cette énergie qui est libérée à la rupture du courant (étincelle, ou allumage d’un moteur à explosion avec la bobine d’allumage).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Même forme que ½ C u² et ½ m v² : un demi, un coefficient, et une grandeur au carré.\n\nL = 0,2 H, i = 2 A : E_m = ½ × 0,2 × 4 = 0,4 J.',
        },
      ],
      exemple: { enonce: 'L = 0,5 H, i = 0,1 A. Énergie ?', etapes: ['i² = 0,01.', 'E_m = ½ × 0,5 × 0,01 = 2,5 × 10⁻³ J.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les relations',
          texte: 'u_L = r i + L di/dt.\nτ = L / R ; i(t) = (E/R)(1 − e^(−t/τ)).\nCourant final : I = E / R.\nE_m = ½ L i².\nLa bobine retarde l’établissement et la rupture du courant.',
        },
        {
          titre: 'Comparaison RC / RL',
          texte: 'RC : τ = R × C (produit). RL : τ = L / R (quotient). Attention à ne pas inverser.',
        },
      ],
      exemple: { enonce: 'R double dans un RL.', etapes: ['τ = L / R est divisé par 2.', 'Le courant s’établit plus vite.'] },
    },
    {
      id: 'x-retard',
      titre: 'Le courant ne saute pas d’un coup',
      approches: [
        {
          titre: 'L’auto-induction',
          texte: 'À la fermeture, le courant voudrait passer de 0 à E/R d’un coup. La bobine crée une tension L di/dt qui s’y oppose : le courant monte progressivement. Une lampe en série avec la bobine s’allume donc avec un retard.',
        },
        {
          titre: 'Image',
          texte: 'La bobine est comme un volant d’inertie pour le courant : difficile à lancer, difficile à arrêter.',
        },
      ],
      exemple: { enonce: 'Deux lampes : l’une avec une bobine, l’autre avec une résistance.', etapes: ['Celle avec la résistance s’allume tout de suite.', 'Celle avec la bobine s’allume en retard.'] },
    },
    {
      id: 'x-quotient',
      titre: 'τ = L / R, un quotient',
      approches: [
        {
          titre: 'Ne pas multiplier',
          texte: 'Pour le RL, τ = L / R. Une plus grande inductance ralentit (L en haut) ; une plus grande résistance accélère (R en bas). Avec L = 0,5 H et R = 50 Ω : τ = 0,01 s, pas 25 s.',
        },
        {
          titre: 'Contrôle',
          texte: 'H / Ω = s. Le produit L × R n’est pas un temps.',
        },
      ],
      exemple: { enonce: 'L = 2 H, R = 20 Ω.', etapes: ['τ = 0,1 s.'] },
    },
  ],

  hypotheses: [
    { id: 'pas-retard', erreurId: 'physique.rcrl.bobine-sans-retard', libelle: 'tu penses peut-être que le courant s’établit instantanément dans une bobine', sondes: ['s-retard'], explication: 'x-retard', transferts: ['t-retard'] },
    { id: 'tau-produit', erreurId: 'physique.rcrl.tau-rl-produit', libelle: 'tu as peut-être calculé τ = L × R, comme pour le RC, au lieu de L / R', sondes: ['s-quotient'], explication: 'x-quotient', transferts: ['t-tau'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-retard',
      accompagnement: { nouveauxCas: ['v-tau', 'v-retard'] },
      enonce: 'Deux lampes identiques sont branchées sur le même générateur : la lampe A en série avec une résistance, la lampe B en série avec une bobine de même résistance. À la fermeture de l’interrupteur :',
      format: { kind: 'choix', choix: ['A s’allume tout de suite, B avec un retard', 'Les deux s’allument en même temps', 'B s’allume avant A', 'B ne s’allume jamais'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'retard-bobine', contexte: 'deux-lampes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-retard'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La bobine s’oppose à l’augmentation du courant (L di/dt) : dans sa branche, le courant monte progressivement.' },
        { si: { choix: 2 }, texte: 'La bobine freine l’établissement du courant ; elle ne l’accélère pas.' },
        { si: { choix: 3 }, texte: 'Une fois le courant établi, la bobine se comporte comme sa résistance : B finit par briller comme A.' },
      ],
      retourJuste: 'Oui : la bobine retarde l’établissement du courant.',
      retourFaux: 'L’auto-induction retarde la montée du courant dans la branche de la bobine : B s’allume après A.',
    },
    {
      id: 'q-tau',
      accompagnement: { raisonnement: 'r-tau', guidage: ['g-quotient'], nouveauxCas: ['v-final', 'v-tau'] },
      enonce: 'Un dipôle RL a une inductance L = 0,5 H et une résistance totale R = 50 Ω. Quelle est sa constante de temps, en s ?',
      format: { kind: 'nombre', attendu: '0.01' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-tau-rl', contexte: '0.5H-50' } },
      indice: 'Pour un RL, τ = L / R.',
      diagnostics: [{ si: { valeur: '25' }, hypotheses: ['tau-produit'] }],
      pourquoiFaux: [
        { si: { valeur: '25' }, texte: 'Tu as multiplié L par R comme pour le RC. Pour le RL, τ = L / R.' },
        { si: { valeur: '100' }, texte: 'Tu as calculé R / L. C’est L divisé par R.' },
      ],
      retourJuste: 'Oui : 0,5 / 50 = 0,01 s.',
      retourFaux: 'τ = L / R = 0,5 / 50 = 0,01 s.',
    },
    {
      id: 'q-final',
      accompagnement: { nouveauxCas: ['v-energie', 'v-final'] },
      enonce: 'Ce dipôle RL (R = 50 Ω) est alimenté sous E = 10 V. Quelle est l’intensité du courant une fois le régime permanent atteint, en A ?',
      format: { kind: 'nombre', attendu: '0.2' },
      evaluation: { niveau: 'application', situation: { capacite: 'courant-final', contexte: '10V-50' } },
      indice: 'En régime permanent, di/dt = 0 : la bobine se comporte comme une résistance.',
      pourquoiFaux: [
        { si: { valeur: '0' }, texte: 'C’est le condensateur chargé qui bloque le courant. La bobine, elle, laisse passer I = E / R.' },
        { si: { valeur: '500' }, texte: 'Tu as multiplié E par R. Le courant vaut E divisé par R.' },
      ],
      retourJuste: 'Oui : I = 10 / 50 = 0,2 A.',
      retourFaux: 'En régime permanent, I = E / R = 10 / 50 = 0,2 A.',
    },
    {
      id: 'q-energie',
      accompagnement: { nouveauxCas: ['v-retard', 'v-energie'] },
      enonce: 'Une bobine de 0,2 H est traversée par un courant de 2 A. Quelle énergie magnétique stocke-t-elle, en J ?',
      format: { kind: 'nombre', attendu: '0.4' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-bobine', contexte: '0.2H-2A' } },
      indice: 'E_m = ½ L i².',
      pourquoiFaux: [
        { si: { valeur: '0.2' }, texte: 'Tu as oublié le carré de i : i² = 4.' },
        { si: { valeur: '0.8' }, texte: 'Tu as oublié le ½ : L i² = 0,8, mais E_m = ½ L i² = 0,4 J.' },
      ],
      retourJuste: 'Oui : ½ × 0,2 × 4 = 0,4 J.',
      retourFaux: 'E_m = ½ × 0,2 × 2² = ½ × 0,2 × 4 = 0,4 J.',
    },

    // ─── Variantes ───
    {
      id: 'v-retard',
      accompagnement: { nouveauxCas: ['v-tau', 't-retard'] },
      enonce: 'Quel terme de u_L = r i + L di/dt est responsable du retard à l’établissement du courant ?',
      format: { kind: 'choix', choix: ['L di/dt', 'r i', 'Aucun des deux', 'Les deux de la même façon'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'retard-bobine', contexte: 'terme' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['pas-retard'] }],
      retourJuste: 'Oui : il s’oppose aux variations de i.',
      retourFaux: 'L di/dt s’oppose aux variations du courant : c’est lui qui retarde.',
    },
    {
      id: 'v-tau',
      accompagnement: { nouveauxCas: ['v-final', 't-tau'] },
      enonce: 'L = 2 H, R = 20 Ω. Constante de temps, en s ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-tau-rl', contexte: '2H-20' } },
      diagnostics: [{ si: { valeur: '40' }, hypotheses: ['tau-produit'] }],
      retourJuste: 'Oui : 2 / 20 = 0,1 s.',
      retourFaux: 'τ = L / R = 2 / 20 = 0,1 s.',
    },
    {
      id: 'v-final',
      accompagnement: { nouveauxCas: ['v-energie', 'v-retard'] },
      enonce: 'Dipôle RL sous E = 12 V, résistance totale 24 Ω. Courant final, en A ?',
      format: { kind: 'nombre', attendu: '0.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'courant-final', contexte: '12V-24' } },
      retourJuste: 'Oui : 12 / 24 = 0,5 A.',
      retourFaux: 'I = E / R = 12 / 24 = 0,5 A.',
    },
    {
      id: 'v-energie',
      accompagnement: { nouveauxCas: ['v-retard', 'v-tau'] },
      enonce: 'Une bobine de 0,5 H traversée par 0,1 A. Énergie stockée, en J, à 0,0001 près ?',
      format: { kind: 'nombre', attendu: '0.0025', tolerance: 0.0001 },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-bobine', contexte: '0.5H-0.1A' } },
      retourJuste: 'Oui : ½ × 0,5 × 0,01 = 0,0025 J.',
      retourFaux: 'E_m = ½ × 0,5 × 0,1² = ½ × 0,5 × 0,01 = 0,0025 J.',
    },

    // ─── Transferts ───
    {
      id: 't-retard',
      enonce: 'Quand on coupe brutalement le courant dans un gros électroaimant (une bobine), une étincelle jaillit à l’interrupteur. Pourquoi ?',
      format: { kind: 'choix', choix: ['La bobine s’oppose à la disparition brutale du courant', 'Le générateur fait un court-circuit', 'L’interrupteur est défectueux', 'La résistance chauffe trop'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'retard-bobine', contexte: 'electroaimant' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-retard'] }],
      retourJuste: 'Oui : L di/dt devient très grand à la rupture.',
      retourFaux: 'À la rupture, di/dt est énorme : la bobine crée une forte tension qui fait jaillir l’étincelle.',
    },
    {
      id: 't-tau',
      enonce: 'On double la résistance R d’un dipôle RL, sans changer L. La constante de temps est :',
      format: { kind: 'choix', choix: ['divisée par 2', 'multipliée par 2', 'inchangée', 'multipliée par 4'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-tau-rl', contexte: 'r-double' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tau-produit'] }],
      retourJuste: 'Oui : R est au dénominateur.',
      retourFaux: 'τ = L / R : si R double, τ est divisée par 2.',
    },

    // ─── Sondes ───
    {
      id: 's-retard',
      enonce: 'Dans un circuit avec une bobine, le courant s’établit :',
      format: { kind: 'choix', choix: ['progressivement', 'instantanément'], bonne: 0 },
      sonde: { hypothese: 'pas-retard', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Progressivement : la bobine s’oppose aux variations du courant.',
    },
    {
      id: 's-quotient',
      enonce: 'La constante de temps d’un dipôle RL est :',
      format: { kind: 'choix', choix: ['L / R', 'L × R'], bonne: 0 },
      sonde: { hypothese: 'tau-produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'τ = L / R (c’est le RC qui a un produit).',
    },

    // ─── Appui ───
    {
      id: 'r-tau',
      appui: 'raisonnement',
      enonce: 'Une grande inductance L ralentit l’établissement ; une grande résistance R l’accélère. Quelle formule respecte ces deux faits ?',
      format: { kind: 'choix', choix: ['τ = L / R', 'τ = L × R', 'τ = R / L', 'τ = L + R'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tau-produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec L × R, une plus grande résistance ralentirait. Or elle accélère : R doit être en bas.' },
        { si: { choix: 2 }, texte: 'Avec R / L, une grande inductance accélérerait. Or elle ralentit : L doit être en haut.' },
        { si: { choix: 3 }, texte: 'On n’ajoute pas des henrys et des ohms : ce ne sont pas les mêmes unités.' },
      ],
      retourJuste: 'Exact. Pourquoi : L en haut (plus lent), R en bas (plus rapide).',
      retourFaux: 'τ = L / R : L au numérateur ralentit, R au dénominateur accélère.',
    },
    {
      id: 'g-quotient',
      appui: 'guidage',
      enonce: 'L = 0,5 H et R = 50 Ω. Calcule 0,5 / 50.',
      format: { kind: 'nombre', attendu: '0.01' },
      pourquoiFaux: [{ si: { valeur: '0.1' }, texte: '0,5 / 5 = 0,1 ; mais on divise par 50, dix fois plus : 0,01.' }],
      retourJuste: 'Exact : τ = 0,01 s.',
      retourFaux: '0,5 / 50 = 0,01 : τ = 0,01 s.',
    },
  ],
};

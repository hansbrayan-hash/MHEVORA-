import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Terminale C, Mesures et incertitudes, sous-chapitre « Unités SI ».
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Suit docs/PRINCIPES-PEDAGOGIQUES.md : on part de ce que l'élève connaît (mètre, seconde), une transition vers la
 * notion, un exemple très simple, l'explication avant la question, un indice sur les questions de transition, et une
 * reprise pas à pas (raisonnement puis guidage) sur la conversion des vitesses.
 */

export const SEANCE_PHYSIQUE_MESURES_UNITES_SI: Seance = {
  id: 'seance-physique-mesures-unites-si',
  titre: 'Les unités du Système international',
  subjectId: 'physique',
  objectif: 'Connaître les unités de base du Système international, convertir une mesure dans ces unités et vérifier qu’une formule est homogène.',
  objectifs: [
    'Connaître les sept unités de base du SI.',
    'Distinguer une unité de base d’une unité dérivée.',
    'Convertir une mesure en unités SI (préfixes, km/h en m/s).',
    'Vérifier qu’une formule est homogène.',
  ],
  chapterId: 'mesures',
  notions: ['incertitudes'],
  competencyId: 'physique.mesures.resultat',
  sousChapitre: 'physique/mesures/unites-si',
  review: 'pending',
  variantes: {
    'q-classer': ['v-classer'],
    'q-masse': ['v-intensite'],
    'q-prefixe': ['v-prefixe'],
    'q-vitesse': ['v-vitesse'],
    'q-homogene': ['v-homogene'],
    'q-newton': ['v-joule'],
  },
  limite: 'La séance vérifie les conversions et le choix des unités ; les analyses dimensionnelles longues se font sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-base' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-masse' },
    { kind: 'explication', id: 'e-convertir' },
    { kind: 'question', id: 'q-prefixe' },
    { kind: 'question', id: 'q-vitesse' },
    { kind: 'explication', id: 'e-homogene' },
    { kind: 'question', id: 'q-homogene' },
    { kind: 'question', id: 'q-newton' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-base',
      titre: 'Sept unités pour tout mesurer',
      approches: [
        {
          titre: 'Ce que tu connais déjà',
          texte: 'Tu mesures déjà des longueurs en mètres et des durées en secondes. Ce sont deux unités du Système international (SI), le langage commun de tous les physiciens.\n\nLe SI a sept unités de BASE : le mètre (m, longueur), le kilogramme (kg, masse), la seconde (s, temps), l’ampère (A, intensité électrique), le kelvin (K, température), la mole (mol, quantité de matière) et la candela (cd, intensité lumineuse).\n\nToutes les autres unités sont DÉRIVÉES : on les fabrique avec les unités de base, à partir d’une formule.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Unité de base : elle existe seule (m, kg, s, A, K, mol, cd).\n\nUnité dérivée : elle vient d’une formule. Exemple : une vitesse, c’est une distance divisée par une durée, donc son unité est le m/s.',
        },
      ],
      exemple: { enonce: 'D’où vient l’unité de la vitesse ?', etapes: ['v = d / t.', 'd est en mètres (m), t en secondes (s).', 'Donc v est en m/s : une unité dérivée, faite avec deux unités de base.'] },
    },
    {
      id: 'e-convertir',
      titre: 'Convertir en unités SI',
      approches: [
        {
          titre: 'Les préfixes',
          texte: 'Avant un calcul, on écrit chaque mesure dans l’unité SI. Les préfixes disent par combien multiplier :\nk (kilo) = × 1000 ; m (milli) = ÷ 1000 ; µ (micro) = ÷ 1 000 000.\n\nAinsi 3 km = 3000 m, 250 g = 0,25 kg (car 1 kg = 1000 g), 5 mA = 0,005 A.\n\nAttention : l’unité SI de la masse est le kilogramme, pas le gramme. 250 g se convertit donc en kg.',
        },
        {
          titre: 'Plus simplement : km/h en m/s',
          texte: '1 km/h, c’est 1000 m parcourus en 3600 s : 1000 ÷ 3600 = 1/3,6 m/s.\n\nDonc, pour passer des km/h aux m/s, on DIVISE par 3,6. Exemple : 72 km/h = 72 ÷ 3,6 = 20 m/s.\n\nContrôle de bon sens : un nombre de m/s est toujours plus PETIT que le même nombre de km/h.',
        },
      ],
      exemple: { enonce: 'Convertis 72 km/h en m/s.', etapes: ['72 km = 72 000 m et 1 h = 3600 s.', 'v = 72 000 ÷ 3600 = 20 m/s.', 'Raccourci : 72 ÷ 3,6 = 20. Le résultat est plus petit : c’est cohérent.'] },
    },
    {
      id: 'e-homogene',
      titre: 'Une formule doit être homogène',
      approches: [
        {
          titre: 'Mêmes unités des deux côtés',
          texte: 'Tu sais qu’on ne peut pas ajouter des mètres et des secondes. De la même façon, dans une formule juste, les deux membres ont la MÊME unité : on dit qu’elle est homogène.\n\nExemple : d = v × t. À droite, (m/s) × s = m. À gauche, d est en m. Les deux côtés sont en mètres : la formule est homogène.\n\nSi les unités ne correspondent pas, la formule est fausse. C’est un contrôle rapide de tes calculs.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Remplace chaque lettre par son unité, puis simplifie. Si tu retrouves l’unité attendue, c’est bon signe.\n\nUne formule homogène n’est pas forcément juste, mais une formule non homogène est forcément fausse.',
        },
      ],
      exemple: { enonce: 'Le newton vient de F = m × a. Écris-le avec les unités de base.', etapes: ['m est en kg, a est en m/s² (m·s⁻²).', 'F est en kg × m·s⁻².', 'Donc 1 N = 1 kg·m·s⁻².'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trois réflexes',
          texte: 'Sept unités de base : m, kg, s, A, K, mol, cd ; toutes les autres en dérivent.\n\nAvant un calcul, tout en SI : la masse en kg, les vitesses en m/s (÷ 3,6 depuis les km/h).\n\nAprès un calcul, contrôle l’homogénéité et l’ordre de grandeur.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Une vitesse en m/s est plus petite que la même en km/h ; une masse en kg est plus petite que la même en g.',
        },
      ],
      exemple: { enonce: 'Contrôle : 500 g = 0,5 kg.', etapes: ['1 kg = 1000 g, donc 500 g = 500 ÷ 1000 = 0,5 kg.', 'Le nombre a diminué : on passe à une unité plus grande.'] },
    },
    {
      id: 'x-vitesse',
      titre: 'Diviser ou multiplier par 3,6 ?',
      approches: [
        {
          titre: 'Revenir à la définition',
          texte: '1 km/h = 1000 m en 3600 s = 1000/3600 m/s, soit environ 0,28 m/s. Un km/h est donc PLUS PETIT qu’un m/s.\n\nPour passer des km/h aux m/s, on divise par 3,6 ; pour l’inverse, on multiplie.',
        },
        {
          titre: 'Le contrôle de bon sens',
          texte: 'Une personne marche à environ 5 km/h, soit environ 1,4 m/s. Si ta conversion donne un nombre plus grand qu’au départ, tu as multiplié au lieu de diviser.',
        },
      ],
      exemple: { enonce: 'Convertis 36 km/h en m/s.', etapes: ['36 000 m en 3600 s.', '36 000 ÷ 3600 = 10 m/s.', 'Plus petit que 36 : c’est cohérent.'] },
    },
    {
      id: 'x-prefixe',
      titre: 'Passer des grammes aux kilogrammes',
      approches: [
        {
          titre: '1 kg = 1000 g',
          texte: 'Le kilogramme est 1000 fois plus grand que le gramme. Il faut donc 1000 g pour faire 1 kg.\n\nPour passer des g aux kg, on DIVISE par 1000 : 250 g = 0,25 kg.',
        },
        {
          titre: 'Unité plus grande, nombre plus petit',
          texte: 'Quand on passe à une unité plus grande, le nombre devient plus petit. 2500 g, c’est 2,5 kg, pas 2 500 000 kg.',
        },
      ],
      exemple: { enonce: 'Convertis 750 g en kg.', etapes: ['750 ÷ 1000 = 0,75.', '750 g = 0,75 kg.'] },
    },
  ],

  hypotheses: [
    { id: 'sens-3-6', erreurId: 'physique.mesures.conversion-km-h-inversee', libelle: 'tu as peut-être multiplié par 3,6 au lieu de diviser pour passer des km/h aux m/s', sondes: ['s-3-6'], explication: 'x-vitesse', transferts: ['t-vitesse'] },
    { id: 'prefixe', erreurId: 'physique.mesures.prefixe-inverse', libelle: 'tu as peut-être multiplié par 1000 au lieu de diviser pour passer à l’unité plus grande', sondes: ['s-kilo'], explication: 'x-prefixe', transferts: ['t-masse'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-intensite', 'v-classer'] },
      enonce: 'Range chaque unité : unité de base du SI, ou unité dérivée ?',
      format: {
        kind: 'classement',
        elements: ['le mètre (m)', 'le newton (N)', 'la seconde (s)', 'le mètre par seconde (m/s)', 'l’ampère (A)', 'le joule (J)'],
        categories: [{ id: 'base', label: 'Unité de base' }, { id: 'derivee', label: 'Unité dérivée' }],
        attendu: ['base', 'derivee', 'base', 'derivee', 'base', 'derivee'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'base-ou-derivee', contexte: 'mecanique' } },
      pourquoiFaux: [
        { si: { element: 1, categorie: 'base' }, texte: 'Le newton vient de la formule F = m × a : 1 N = 1 kg·m·s⁻². C’est une unité dérivée.' },
        { si: { element: 3, categorie: 'base' }, texte: 'Le m/s est fabriqué avec deux unités de base (m et s) : il est dérivé.' },
        { si: { element: 5, categorie: 'base' }, texte: 'Le joule vient d’une formule (énergie = force × distance) : 1 J = 1 N·m. Il est dérivé.' },
      ],
      retourJuste: 'Oui : m, s et A sont des unités de base ; N, m/s et J viennent de formules.',
      retourFaux: 'Base : m, s, A (elles existent seules). Dérivées : N, m/s, J (elles viennent d’une formule).',
    },
    {
      id: 'q-masse',
      accompagnement: { nouveauxCas: ['v-prefixe', 'v-intensite'] },
      enonce: 'Quelle est l’unité SI de la masse ?',
      format: { kind: 'choix', choix: ['le kilogramme (kg)', 'le gramme (g)', 'le newton (N)', 'le litre (L)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'unite-de-base', contexte: 'masse' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est un piège classique : l’unité SI de la masse est le kilogramme, la seule unité de base qui contient déjà un préfixe.' },
        { si: { choix: 2 }, texte: 'Le newton mesure une FORCE (le poids, par exemple), pas une masse.' },
        { si: { choix: 3 }, texte: 'Le litre mesure un VOLUME, pas une masse.' },
      ],
      retourJuste: 'Oui : le kilogramme. Le gramme n’est pas l’unité SI.',
      retourFaux: 'L’unité SI de la masse est le kilogramme (kg). Le newton mesure une force, le litre un volume.',
    },
    {
      id: 'q-prefixe',
      accompagnement: { nouveauxCas: ['v-vitesse', 'v-prefixe'] },
      enonce: 'Convertis 250 g en kilogrammes (donne le nombre seul).',
      format: { kind: 'nombre', attendu: '0.25' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-prefixe', contexte: 'masse' } },
      indice: '1 kg = 1000 g. Pour passer à l’unité plus grande, le nombre devient plus petit.',
      diagnostics: [{ si: { valeur: '250000' }, hypotheses: ['prefixe'] }],
      pourquoiFaux: [{ si: { valeur: '250000' }, texte: 'Tu as multiplié par 1000. Or le kilogramme est plus grand que le gramme : il faut moins de kilogrammes que de grammes.' }],
      retourJuste: 'Oui : 250 ÷ 1000 = 0,25 kg.',
      retourFaux: '1 kg = 1000 g, donc 250 g = 250 ÷ 1000 = 0,25 kg.',
    },
    {
      id: 'q-vitesse',
      accompagnement: { raisonnement: 'r-vitesse', guidage: ['g-vitesse-m', 'g-vitesse-div'], nouveauxCas: ['v-homogene', 'v-vitesse'] },
      enonce: 'Une moto roule à 54 km/h. Quelle est sa vitesse en m/s ?',
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-vitesse', contexte: 'moto' } },
      indice: '54 km = 54 000 m et 1 h = 3600 s. Ou plus court : on divise par 3,6.',
      diagnostics: [{ si: { valeur: '194.4' }, hypotheses: ['sens-3-6'] }],
      pourquoiFaux: [{ si: { valeur: '194.4' }, texte: 'Tu as multiplié par 3,6. Or un m/s est plus grand qu’un km/h : le nombre doit diminuer.' }],
      retourJuste: 'Oui : 54 ÷ 3,6 = 15 m/s (54 000 m en 3600 s).',
      retourFaux: '54 km/h = 54 000 m en 3600 s = 15 m/s. Raccourci : 54 ÷ 3,6 = 15.',
    },
    {
      id: 'q-homogene',
      accompagnement: { nouveauxCas: ['v-joule', 'v-homogene'] },
      enonce: 'd est une distance, v une vitesse et t une durée. Quelle formule est homogène ?',
      format: { kind: 'choix', choix: ['d = v × t', 'd = v ÷ t', 'd = v × t²', 'd = v + t'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'homogeneite', contexte: 'distance' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'v ÷ t donne (m/s) ÷ s = m/s² : c’est une accélération, pas une distance.' },
        { si: { choix: 2 }, texte: 'v × t² donne (m/s) × s² = m·s : ce ne sont pas des mètres.' },
        { si: { choix: 3 }, texte: 'On ne peut pas ajouter des m/s et des s : une somme exige la même unité.' },
      ],
      retourJuste: 'Oui : (m/s) × s = m, comme d.',
      retourFaux: 'd = v × t : (m/s) × s = m. Les deux côtés sont en mètres.',
    },
    {
      id: 'q-newton',
      accompagnement: { nouveauxCas: ['v-masse-t', 'v-joule'] },
      enonce: 'D’après F = m × a, comment s’écrit le newton avec les unités de base ?',
      format: { kind: 'choix', choix: ['kg·m·s⁻²', 'kg·m·s⁻¹', 'kg·m²·s⁻²', 'kg·s⁻²'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'unite-derivee', contexte: 'newton' } },
      indice: 'm est en kg ; a est une accélération, en m/s², c’est-à-dire m·s⁻².',
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'kg·m·s⁻¹ = kg × (m/s) : tu as utilisé une vitesse. Or a est une accélération, en m/s².' },
        { si: { choix: 2 }, texte: 'kg·m²·s⁻² est l’unité du joule (une énergie), pas du newton.' },
        { si: { choix: 3 }, texte: 'Il manque le mètre : une accélération est en m·s⁻², pas en s⁻².' },
      ],
      retourJuste: 'Oui : kg × m·s⁻² = kg·m·s⁻².',
      retourFaux: 'F = m × a : kg × m·s⁻². Donc 1 N = 1 kg·m·s⁻².',
    },

    // ─── Variantes ───
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-intensite', 'v-homogene'] },
      enonce: 'Range chaque unité : unité de base du SI, ou unité dérivée ?',
      format: {
        kind: 'classement',
        elements: ['le kelvin (K)', 'le watt (W)', 'la mole (mol)', 'le volt (V)', 'le kilogramme (kg)'],
        categories: [{ id: 'base', label: 'Unité de base' }, { id: 'derivee', label: 'Unité dérivée' }],
        attendu: ['base', 'derivee', 'base', 'derivee', 'base'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'base-ou-derivee', contexte: 'thermo-electricite' } },
      retourJuste: 'Oui : K, mol et kg sont de base ; W et V sont dérivés.',
      retourFaux: 'Base : K, mol, kg. Dérivées : W (1 W = 1 J/s) et V (1 V = 1 W/A).',
    },
    {
      id: 'v-intensite',
      accompagnement: { nouveauxCas: ['v-prefixe', 'v-classer'] },
      enonce: 'Quelle est l’unité SI de l’intensité du courant électrique ?',
      format: { kind: 'choix', choix: ['l’ampère (A)', 'le volt (V)', 'le watt (W)', 'l’ohm (Ω)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'unite-de-base', contexte: 'intensite' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le volt mesure une tension, pas une intensité.' },
        { si: { choix: 2 }, texte: 'Le watt mesure une puissance.' },
        { si: { choix: 3 }, texte: 'L’ohm mesure une résistance.' },
      ],
      retourJuste: 'Oui : l’ampère, une des sept unités de base.',
      retourFaux: 'L’intensité se mesure en ampères (A), une unité de base du SI.',
    },
    {
      id: 'v-prefixe',
      accompagnement: { nouveauxCas: ['v-vitesse', 't-masse'] },
      enonce: 'Convertis 20 mA en ampères (donne le nombre seul).',
      format: { kind: 'nombre', attendu: '0.02' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-prefixe', contexte: 'intensite' } },
      indice: 'm (milli) veut dire ÷ 1000 : 1 mA = 0,001 A.',
      diagnostics: [{ si: { valeur: '20000' }, hypotheses: ['prefixe'] }],
      retourJuste: 'Oui : 20 ÷ 1000 = 0,02 A.',
      retourFaux: '1 A = 1000 mA, donc 20 mA = 20 ÷ 1000 = 0,02 A.',
    },
    {
      id: 'v-vitesse',
      accompagnement: { nouveauxCas: ['v-homogene', 't-vitesse'] },
      enonce: 'Un bus roule à 90 km/h. Quelle est sa vitesse en m/s ?',
      format: { kind: 'nombre', attendu: '25' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-vitesse', contexte: 'bus' } },
      diagnostics: [{ si: { valeur: '324' }, hypotheses: ['sens-3-6'] }],
      retourJuste: 'Oui : 90 ÷ 3,6 = 25 m/s.',
      retourFaux: '90 km/h = 90 000 m en 3600 s = 25 m/s (90 ÷ 3,6).',
    },
    {
      id: 'v-homogene',
      accompagnement: { nouveauxCas: ['v-joule', 'v-masse-t'] },
      enonce: 'v est une vitesse, a une accélération (m/s²) et t une durée. Quelle formule est homogène ?',
      format: { kind: 'choix', choix: ['v = a × t', 'v = a ÷ t', 'v = a × t²', 'v = a + t'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'homogeneite', contexte: 'vitesse' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '(m/s²) ÷ s = m/s³ : ce n’est pas une vitesse.' },
        { si: { choix: 2 }, texte: '(m/s²) × s² = m : c’est une distance, pas une vitesse.' },
        { si: { choix: 3 }, texte: 'On n’ajoute pas des m/s² et des s.' },
      ],
      retourJuste: 'Oui : (m/s²) × s = m/s.',
      retourFaux: 'v = a × t : (m/s²) × s = m/s, l’unité d’une vitesse.',
    },
    {
      id: 'v-joule',
      accompagnement: { nouveauxCas: ['v-masse-t', 'v-homogene'] },
      enonce: 'D’après Ec = ½ m v², comment s’écrit le joule avec les unités de base ?',
      format: { kind: 'choix', choix: ['kg·m²·s⁻²', 'kg·m·s⁻²', 'kg·m²·s⁻¹', 'kg·m·s⁻¹'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'unite-derivee', contexte: 'joule' } },
      indice: '½ n’a pas d’unité ; v² est en (m/s)², c’est-à-dire m²·s⁻².',
      retourJuste: 'Oui : kg × m²·s⁻².',
      retourFaux: 'Ec = ½ m v² : kg × (m/s)² = kg·m²·s⁻². Donc 1 J = 1 kg·m²·s⁻².',
    },
    {
      id: 'v-masse-t',
      accompagnement: { nouveauxCas: ['v-vitesse', 'v-prefixe'] },
      enonce: 'Un camion a une masse de 3,5 tonnes (1 t = 1000 kg). Quelle est sa masse en kg ?',
      format: { kind: 'nombre', attendu: '3500' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-prefixe', contexte: 'tonne' } },
      retourJuste: 'Oui : 3,5 × 1000 = 3500 kg.',
      retourFaux: 'La tonne est plus grande que le kg : 3,5 t = 3,5 × 1000 = 3500 kg.',
    },

    // ─── Transferts ───
    {
      id: 't-vitesse',
      enonce: 'Un coureur va à 18 km/h. Quelle est sa vitesse en m/s ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-vitesse', contexte: 'coureur' } },
      diagnostics: [{ si: { valeur: '64.8' }, hypotheses: ['sens-3-6'] }],
      retourJuste: 'Oui : 18 ÷ 3,6 = 5 m/s.',
      retourFaux: '18 000 m en 3600 s = 5 m/s (18 ÷ 3,6).',
    },
    {
      id: 't-masse',
      enonce: 'Convertis 2500 g en kilogrammes (donne le nombre seul).',
      format: { kind: 'nombre', attendu: '2.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-prefixe', contexte: 'masse-2500' } },
      diagnostics: [{ si: { valeur: '2500000' }, hypotheses: ['prefixe'] }],
      retourJuste: 'Oui : 2500 ÷ 1000 = 2,5 kg.',
      retourFaux: '1 kg = 1000 g : 2500 g = 2500 ÷ 1000 = 2,5 kg.',
    },

    // ─── Sondes ───
    {
      id: 's-3-6',
      enonce: 'Pour passer des km/h aux m/s, on :',
      format: { kind: 'choix', choix: ['divise par 3,6', 'multiplie par 3,6'], bonne: 0 },
      sonde: { hypothese: 'sens-3-6', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 1 km/h = 1000 m en 3600 s, soit 1/3,6 m/s.',
      retourFaux: '1 km/h = 1000 m en 3600 s = 1/3,6 m/s : on divise par 3,6.',
    },
    {
      id: 's-kilo',
      enonce: 'Combien faut-il de grammes pour faire 1 kg ?',
      format: { kind: 'choix', choix: ['1000 g', '0,001 g'], bonne: 0 },
      sonde: { hypothese: 'prefixe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 1 kg = 1000 g. Pour passer des g aux kg, on divise par 1000.',
      retourFaux: '1 kg = 1000 g : le kilogramme est mille fois plus grand. On divise donc par 1000.',
    },

    // ─── Appui : raisonnement puis guidage (erreur non reconnue sur la conversion) ───
    {
      id: 'r-vitesse',
      appui: 'raisonnement',
      enonce: '54 km/h veut dire : 54 km parcourus en 1 heure. Comment commencer la conversion ?',
      format: { kind: 'choix', choix: ['Écrire la distance en mètres et la durée en secondes', 'Multiplier 54 par 3600', 'Diviser 54 par 1000', 'Garder 54 : seule l’unité change'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-3-6'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les secondes sont au dénominateur (on divise par la durée) : multiplier par 3600 ferait grossir la vitesse.' },
        { si: { choix: 2 }, texte: 'Les km deviennent des m en multipliant par 1000, pas en divisant : 54 km = 54 000 m.' },
        { si: { choix: 3 }, texte: 'Changer d’unité change le nombre : 1 m/s n’est pas égal à 1 km/h.' },
      ],
      retourJuste: 'Exact. Pourquoi : le m/s demande des mètres et des secondes. On convertit chaque morceau, puis on divise.',
      retourFaux: 'Le m/s demande des mètres ET des secondes. On écrit donc 54 km en m et 1 h en s, puis on divise.',
    },
    {
      id: 'g-vitesse-m',
      appui: 'guidage',
      enonce: 'Première étape : 54 km, combien de mètres ? (1 km = 1000 m)',
      format: { kind: 'nombre', attendu: '54000' },
      pourquoiFaux: [{ si: { valeur: '0.054' }, texte: 'Le mètre est plus petit que le km : il en faut PLUS. On multiplie par 1000.' }],
      retourJuste: 'Exact : 54 km = 54 000 m. Et 1 h = 60 × 60 = 3600 s.',
      retourFaux: '1 km = 1000 m, donc 54 km = 54 000 m. Et 1 h = 3600 s.',
    },
    {
      id: 'g-vitesse-div',
      appui: 'guidage',
      enonce: 'La moto fait 54 000 m en 3600 s. Combien de mètres fait-elle en UNE seconde ?',
      format: { kind: 'nombre', attendu: '15' },
      pourquoiFaux: [{ si: { valeur: '194400000' }, texte: 'Pour savoir ce qu’elle fait en 1 s, on partage la distance entre les 3600 secondes : on divise.' }],
      retourJuste: 'Exact : 54 000 ÷ 3600 = 15 m en une seconde, soit 15 m/s. C’est la même chose que 54 ÷ 3,6.',
      retourFaux: 'On partage 54 000 m entre 3600 s : 54 000 ÷ 3600 = 15 m/s.',
    },
  ],
};

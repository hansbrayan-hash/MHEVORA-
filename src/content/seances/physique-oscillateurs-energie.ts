import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Oscillateurs mécaniques, sous-chapitre « bilan énergétique ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : Ec = ½ m v² (théorème de l'énergie cinétique) et le pendule élastique.
 */

export const SEANCE_PHYSIQUE_OSCILLATEURS_ENERGIE: Seance = {
  id: 'seance-physique-oscillateurs-energie',
  titre: 'Le bilan énergétique d’un oscillateur',
  subjectId: 'physique',
  objectif: 'Calculer l’énergie mécanique Em = ½ k Xm² d’un pendule élastique, suivre l’échange entre énergie cinétique et potentielle, et en déduire la vitesse maximale.',
  objectifs: [
    'Connaître l’énergie potentielle élastique Ep = ½ k x².',
    'Savoir que sans frottement Em = Ec + Ep se conserve.',
    'Situer où Ec et Ep sont maximales.',
    'Calculer Em = ½ k Xm² et la vitesse maximale.',
  ],
  chapterId: 'oscillateurs',
  notions: ['pendule'],
  competencyId: 'physique.oscillateurs.periode',
  sousChapitre: 'physique/oscillateurs/bilan-energetique',
  review: 'pending',
  variantes: {
    'q-ou': ['v-ou'],
    'q-em': ['v-em'],
    'q-vmax': ['v-vmax'],
    'q-conservation': ['v-conservation'],
  },
  limite: 'Oscillateur sans frottement ; l’effet des frottements est traité dans la séance sur l’amortissement.',

  deroule: [
    { kind: 'explication', id: 'e-energies' },
    { kind: 'question', id: 'q-ou' },
    { kind: 'question', id: 'q-em' },
    { kind: 'question', id: 'q-conservation' },
    { kind: 'explication', id: 'e-vitesse' },
    { kind: 'question', id: 'q-vmax' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-energies',
      titre: 'Deux énergies qui s’échangent',
      approches: [
        {
          titre: 'Cinétique et élastique',
          texte: 'Tu connais l’énergie cinétique Ec = ½ m v². Un ressort tendu ou comprimé stocke aussi de l’énergie : l’énergie potentielle élastique\nEp = ½ k x²   (x : allongement).\n\nL’énergie mécanique est la somme : Em = Ec + Ep.\n\nSans frottement, Em reste CONSTANTE. Pendant une oscillation :\n• aux extrémités (x = ± Xm), le solide s’arrête : Ec = 0, Ep maximale ;\n• au passage par l’équilibre (x = 0) : Ep = 0, Ec maximale.\n\nDonc Em = ½ k Xm² (calculée à une extrémité).',
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est comme une balançoire : en haut, elle s’arrête (tout en « réserve ») ; en bas, elle va le plus vite (tout en mouvement).\n\nExemple : k = 20 N/m, Xm = 0,1 m : Em = ½ × 20 × 0,01 = 0,1 J.',
        },
      ],
      exemple: { enonce: 'k = 50 N/m, on écarte de Xm = 0,2 m. Énergie mécanique ?', etapes: ['Em = ½ k Xm².', 'Xm² = 0,04.', 'Em = ½ × 50 × 0,04 = 1 J.'] },
    },
    {
      id: 'e-vitesse',
      titre: 'Trouver la vitesse maximale',
      approches: [
        {
          titre: 'Tout devient cinétique',
          texte: 'Tu sais que Em se conserve. Au passage par l’équilibre, toute l’énergie est cinétique :\n½ m v_max² = ½ k Xm²\n\nDonc v_max² = (k/m) Xm², soit v_max = Xm √(k/m) = Xm × ω₀.\n\nExemple : m = 0,2 kg, k = 20 N/m, Xm = 0,05 m. ω₀ = 10 rad/s, v_max = 0,05 × 10 = 0,5 m/s.',
        },
        {
          titre: 'Plus simplement',
          texte: 'v_max = amplitude × pulsation.\n\nOn peut aussi passer par l’énergie : Em = ½ m v², puis on isole v.',
        },
      ],
      exemple: { enonce: 'Em = 1 J, m = 0,5 kg. v_max ?', etapes: ['½ × 0,5 × v² = 1.', 'v² = 4.', 'v_max = 2 m/s.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le bilan',
          texte: 'Ep = ½ k x² ; Ec = ½ m v² ; Em = Ec + Ep.\nSans frottement : Em = ½ k Xm² = constante.\nExtrémités : Ec = 0. Équilibre : Ep = 0, v maximale.\nv_max = Xm ω₀.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Em ne dépend que de k et Xm : écarter deux fois plus donne quatre fois plus d’énergie.',
        },
      ],
      exemple: { enonce: 'Xm double.', etapes: ['Xm² × 4.', 'Em × 4.'] },
    },
    {
      id: 'x-ou',
      titre: 'Où le solide va-t-il le plus vite ?',
      approches: [
        {
          titre: 'Au milieu, pas aux bords',
          texte: 'Aux extrémités, le solide fait demi-tour : sa vitesse est nulle un instant, Ec = 0. C’est en passant par la position d’équilibre (x = 0) qu’il va le plus vite : le ressort n’y stocke plus rien, tout est cinétique.',
        },
        {
          titre: 'Image',
          texte: 'Une balançoire est la plus rapide en bas, et s’arrête en haut.',
        },
      ],
      exemple: { enonce: 'x = Xm.', etapes: ['v = 0, Ec = 0, Ep maximale.'] },
    },
    {
      id: 'x-carre',
      titre: 'Le carré de l’amplitude',
      approches: [
        {
          titre: '½ k Xm²',
          texte: 'L’amplitude est au carré. Avec k = 20 N/m et Xm = 0,1 m : Xm² = 0,01, et Em = ½ × 20 × 0,01 = 0,1 J. Sans le carré, on trouverait 1 J, dix fois trop.',
        },
        {
          titre: 'Unités',
          texte: 'Penser à convertir les cm en m AVANT de mettre au carré.',
        },
      ],
      exemple: { enonce: 'k = 100 N/m, Xm = 5 cm.', etapes: ['Xm = 0,05 m, Xm² = 0,0025.', 'Em = ½ × 100 × 0,0025 = 0,125 J.'] },
    },
  ],

  hypotheses: [
    { id: 'vitesse-bord', erreurId: 'physique.oscillateurs.vitesse-max-extremite', libelle: 'tu penses peut-être que le solide va le plus vite aux extrémités', sondes: ['s-ou'], explication: 'x-ou', transferts: ['t-ou'] },
    { id: 'oubli-carre', erreurId: 'physique.oscillateurs.em-sans-carre', libelle: 'tu as peut-être oublié de mettre l’amplitude au carré dans ½ k Xm²', sondes: ['s-carre'], explication: 'x-carre', transferts: ['t-em'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ou',
      accompagnement: { nouveauxCas: ['v-em', 'v-ou'] },
      enonce: 'Range chaque position selon ce qui est maximal à cet endroit.',
      format: {
        kind: 'classement',
        elements: ['Extrémité droite (x = +Xm)', 'Passage par l’équilibre (x = 0)', 'Extrémité gauche (x = −Xm)'],
        categories: [{ id: 'ec', label: 'Ec maximale' }, { id: 'ep', label: 'Ep maximale' }],
        attendu: ['ep', 'ec', 'ep'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange-energies', contexte: 'positions' } },
      diagnostics: [{ si: { element: 0, categorie: 'ec' }, hypotheses: ['vitesse-bord'] }, { si: { element: 1, categorie: 'ep' }, hypotheses: ['vitesse-bord'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'ec' }, texte: 'Aux extrémités, le solide fait demi-tour : v = 0, donc Ec = 0. C’est le ressort qui stocke tout.' },
        { si: { element: 1, categorie: 'ep' }, texte: 'À l’équilibre, x = 0, donc Ep = ½ k × 0² = 0. Tout est cinétique.' },
        { si: { element: 2, categorie: 'ec' }, texte: 'À gauche aussi, le solide s’arrête pour repartir : Ep maximale.' },
      ],
      retourJuste: 'Oui : bords = Ep maximale ; milieu = Ec maximale.',
      retourFaux: 'Aux extrémités, v = 0 : Ep maximale. À l’équilibre, x = 0 : Ec maximale.',
    },
    {
      id: 'q-em',
      accompagnement: { nouveauxCas: ['v-conservation', 'v-em'] },
      enonce: 'Un ressort de raideur 20 N/m ; on écarte le solide de 0,1 m puis on le lâche. Quelle est l’énergie mécanique, en J ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-em', contexte: '20-0.1' } },
      indice: 'Em = ½ k Xm², avec Xm = 0,1 m.',
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['oubli-carre'] }],
      pourquoiFaux: [
        { si: { valeur: '1' }, texte: 'Tu as oublié le carré : Xm² = 0,1² = 0,01, pas 0,1.' },
        { si: { valeur: '0.2' }, texte: 'Tu as oublié le ½ : k Xm² = 0,2, mais Em = ½ k Xm² = 0,1 J.' },
      ],
      retourJuste: 'Oui : ½ × 20 × 0,01 = 0,1 J.',
      retourFaux: 'Em = ½ k Xm² = ½ × 20 × 0,1² = ½ × 20 × 0,01 = 0,1 J.',
    },
    {
      id: 'q-conservation',
      accompagnement: { nouveauxCas: ['v-vmax', 'v-conservation'] },
      enonce: 'Sans frottement, Em = 0,1 J. Quand le solide est en un point où Ep = 0,04 J, que vaut Ec, en J ?',
      format: { kind: 'nombre', attendu: '0.06' },
      evaluation: { niveau: 'application', situation: { capacite: 'conservation-em', contexte: 'point-intermediaire' } },
      indice: 'Em = Ec + Ep reste égale à 0,1 J.',
      pourquoiFaux: [{ si: { valeur: '0.14' }, texte: 'Ec + Ep = Em, donc Ec = Em − Ep : on soustrait.' }],
      retourJuste: 'Oui : 0,1 − 0,04 = 0,06 J.',
      retourFaux: 'Ec = Em − Ep = 0,1 − 0,04 = 0,06 J.',
    },
    {
      id: 'q-vmax',
      accompagnement: { raisonnement: 'r-vmax', guidage: ['g-omega'], nouveauxCas: ['v-ou', 'v-vmax'] },
      enonce: 'Un solide de 0,2 kg, ressort de raideur 20 N/m, amplitude Xm = 0,05 m. Quelle est sa vitesse maximale, en m/s ?',
      format: { kind: 'nombre', attendu: '0.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'vitesse-maximale', contexte: '0.2kg' } },
      indice: 'v_max = Xm × ω₀, avec ω₀ = √(k/m).',
      pourquoiFaux: [{ si: { valeur: '5' }, texte: 'Tu as multiplié par k/m = 100 au lieu de ω₀ = √100 = 10.' }],
      retourJuste: 'Oui : ω₀ = 10 rad/s, v_max = 0,05 × 10 = 0,5 m/s.',
      retourFaux: 'ω₀ = √(20 / 0,2) = 10 rad/s ; v_max = Xm ω₀ = 0,05 × 10 = 0,5 m/s.',
    },

    // ─── Variantes ───
    {
      id: 'v-ou',
      accompagnement: { nouveauxCas: ['v-em', 't-ou'] },
      enonce: 'Où l’énergie potentielle élastique d’un pendule élastique est-elle nulle ?',
      format: { kind: 'choix', choix: ['À la position d’équilibre', 'Aux extrémités', 'Nulle part', 'Partout'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange-energies', contexte: 'ep-nulle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vitesse-bord'] }],
      retourJuste: 'Oui : x = 0, Ep = 0.',
      retourFaux: 'Ep = ½ k x² est nulle quand x = 0, à l’équilibre.',
    },
    {
      id: 'v-em',
      accompagnement: { nouveauxCas: ['v-conservation', 't-em'] },
      enonce: 'Ressort de raideur 50 N/m, amplitude 0,2 m. Énergie mécanique, en J ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-em', contexte: '50-0.2' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['oubli-carre'] }],
      retourJuste: 'Oui : ½ × 50 × 0,04 = 1 J.',
      retourFaux: 'Em = ½ × 50 × 0,2² = ½ × 50 × 0,04 = 1 J.',
    },
    {
      id: 'v-conservation',
      accompagnement: { nouveauxCas: ['v-vmax', 'v-ou'] },
      enonce: 'Sans frottement, Em = 2 J. À un instant, Ec = 0,5 J. Que vaut Ep, en J ?',
      format: { kind: 'nombre', attendu: '1.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'conservation-em', contexte: 'ep-cherchee' } },
      retourJuste: 'Oui : 2 − 0,5 = 1,5 J.',
      retourFaux: 'Ep = Em − Ec = 2 − 0,5 = 1,5 J.',
    },
    {
      id: 'v-vmax',
      accompagnement: { nouveauxCas: ['v-ou', 'v-em'] },
      enonce: 'Em = 1 J, masse 0,5 kg. Vitesse maximale, en m/s ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'vitesse-maximale', contexte: 'par-em' } },
      indice: 'À l’équilibre, Em = ½ m v_max².',
      retourJuste: 'Oui : ½ × 0,5 × v² = 1, v² = 4, v = 2 m/s.',
      retourFaux: '½ × 0,5 × v² = 1, donc v² = 4 et v_max = 2 m/s.',
    },

    // ─── Transferts ───
    {
      id: 't-ou',
      enonce: 'Un enfant sur une balançoire (sans frottement). À quel endroit va-t-il le plus vite ?',
      format: { kind: 'choix', choix: ['Au point le plus bas', 'Au point le plus haut', 'À mi-hauteur', 'Partout pareil'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'echange-energies', contexte: 'balancoire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vitesse-bord'] }],
      retourJuste: 'Oui : en bas, l’énergie potentielle est minimale, la cinétique maximale.',
      retourFaux: 'En haut, il s’arrête ; en bas, toute l’énergie est cinétique : vitesse maximale.',
    },
    {
      id: 't-em',
      enonce: 'Un amortisseur (sans frottement ici) de raideur 1000 N/m est comprimé de 0,1 m. Énergie stockée, en J ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-em', contexte: 'amortisseur' } },
      diagnostics: [{ si: { valeur: '50' }, hypotheses: ['oubli-carre'] }],
      retourJuste: 'Oui : ½ × 1000 × 0,01 = 5 J.',
      retourFaux: 'Ep = ½ × 1000 × 0,1² = ½ × 1000 × 0,01 = 5 J.',
    },

    // ─── Sondes ───
    {
      id: 's-ou',
      enonce: 'Aux extrémités de l’oscillation, la vitesse du solide est :',
      format: { kind: 'choix', choix: ['nulle', 'maximale'], bonne: 0 },
      sonde: { hypothese: 'vitesse-bord', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il fait demi-tour.',
      retourFaux: 'Il s’arrête pour faire demi-tour : v = 0.',
    },
    {
      id: 's-carre',
      enonce: 'Dans Em = ½ k Xm², si l’amplitude double, l’énergie est multipliée par :',
      format: { kind: 'choix', choix: ['4', '2'], bonne: 0 },
      sonde: { hypothese: 'oubli-carre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : Xm est au carré.',
      retourFaux: 'Xm est au carré : 2² = 4.',
    },

    // ─── Appui ───
    {
      id: 'r-vmax',
      appui: 'raisonnement',
      enonce: 'Pourquoi la vitesse est-elle maximale à l’équilibre ?',
      format: { kind: 'choix', choix: ['Parce que Ep = 0 et que toute l’énergie Em est cinétique', 'Parce que le ressort y tire le plus fort', 'Parce que la masse y est plus légère', 'Parce que l’énergie y est maximale'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vitesse-bord'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'À l’équilibre, le ressort ne tire pas (x = 0). Il tire le plus fort aux extrémités.' },
        { si: { choix: 2 }, texte: 'La masse ne change pas pendant le mouvement.' },
        { si: { choix: 3 }, texte: 'Em est la même partout (conservation) ; c’est sa répartition qui change.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est utile : ½ m v_max² = ½ k Xm², d’où v_max = Xm √(k/m) = Xm ω₀.',
      retourFaux: 'À l’équilibre, Ep = 0 : toute l’énergie est cinétique, donc v est maximale, v_max = Xm ω₀.',
    },
    {
      id: 'g-omega',
      appui: 'guidage',
      enonce: 'k = 20 N/m, m = 0,2 kg. Combien vaut ω₀ = √(k/m), en rad/s ?',
      format: { kind: 'nombre', attendu: '10' },
      pourquoiFaux: [{ si: { valeur: '100' }, texte: '100, c’est k/m. Il faut la racine : √100.' }],
      retourJuste: 'Exact : 10 rad/s. Donc v_max = 0,05 × 10 = 0,5 m/s.',
      retourFaux: 'ω₀ = √100 = 10 rad/s. Donc v_max = 0,05 × 10 = 0,5 m/s.',
    },
  ],
};

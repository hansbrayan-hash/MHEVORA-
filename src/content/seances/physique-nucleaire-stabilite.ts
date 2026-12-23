import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Nucléaire, sous-chapitre « stabilité du noyau ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'atome (protons, neutrons, électrons) vu en seconde.
 */

export const SEANCE_PHYSIQUE_NUCLEAIRE_STABILITE: Seance = {
  id: 'seance-physique-nucleaire-stabilite',
  titre: 'Le noyau et sa stabilité',
  subjectId: 'physique',
  objectif: 'Lire la notation ᴬ_Z X (Z protons, A − Z neutrons), reconnaître des isotopes et savoir qu’un noyau est stable ou instable (radioactif).',
  objectifs: [
    'Lire la notation ᴬ_Z X : Z protons, A nucléons.',
    'Calculer le nombre de neutrons N = A − Z.',
    'Reconnaître des isotopes (même Z, A différents).',
    'Savoir qu’un noyau instable se désintègre spontanément.',
  ],
  chapterId: 'nucleaire',
  notions: ['radioactivite'],
  competencyId: 'physique.nucleaire.decroissance',
  sousChapitre: 'physique/nucleaire/stabilite-noyau',
  review: 'pending',
  variantes: {
    'q-neutrons': ['v-neutrons'],
    'q-isotopes': ['v-isotopes'],
    'q-protons': ['v-protons'],
    'q-instable': ['v-instable'],
  },
  limite: 'Le diagramme (N, Z) de stabilité se lit sur papier ; ici on retient l’idée de vallée de stabilité.',

  deroule: [
    { kind: 'explication', id: 'e-noyau' },
    { kind: 'question', id: 'q-protons' },
    { kind: 'question', id: 'q-neutrons' },
    { kind: 'question', id: 'q-isotopes' },
    { kind: 'explication', id: 'e-stabilite' },
    { kind: 'question', id: 'q-instable' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-noyau',
      titre: 'Lire un noyau',
      approches: [
        {
          titre: 'La notation ᴬ_Z X',
          texte: 'Tu sais depuis la seconde qu’un atome a un noyau (protons et neutrons) entouré d’électrons. On note un noyau ᴬ_Z X :\n• Z (en bas) : numéro atomique = nombre de PROTONS ; il définit l’élément ;\n• A (en haut) : nombre de masse = nombre de NUCLÉONS (protons + neutrons) ;\n• nombre de neutrons : N = A − Z.\n\nDes ISOTOPES ont le même Z (même élément) mais des A différents (nombre de neutrons différent).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Carbone 14 : ¹⁴₆C. Z = 6 protons, A = 14 nucléons, donc 14 − 6 = 8 neutrons.\n\n¹²₆C et ¹⁴₆C sont des isotopes : 6 protons chacun, 6 ou 8 neutrons.',
        },
      ],
      exemple: { enonce: 'Uranium 235 : ²³⁵₉₂U. Protons et neutrons ?', etapes: ['Z = 92 protons.', 'N = 235 − 92 = 143 neutrons.'] },
    },
    {
      id: 'e-stabilite',
      titre: 'Stable ou radioactif',
      approches: [
        {
          titre: 'La vallée de stabilité',
          texte: 'Tu sais compter protons et neutrons. Certains noyaux gardent leur composition indéfiniment : ils sont STABLES. D’autres se transforment spontanément en émettant un rayonnement : ils sont INSTABLES, ou radioactifs.\n\nUn noyau est stable quand son nombre de neutrons est bien équilibré avec son nombre de protons (environ N ≈ Z pour les noyaux légers, un peu plus de neutrons pour les lourds). Trop de neutrons, trop de protons ou un noyau trop lourd (Z > 83 environ) : instable.\n\nLa désintégration est ALÉATOIRE pour un noyau donné, et ne dépend ni de la température ni de la pression.',
        },
        {
          titre: 'Plus simplement',
          texte: '¹²₆C (6 p, 6 n) : stable. ¹⁴₆C (6 p, 8 n) : trop de neutrons, radioactif.\n\nChauffer un échantillon radioactif ne change pas sa radioactivité.',
        },
      ],
      exemple: { enonce: '²³⁸₉₂U est-il stable ?', etapes: ['Z = 92 > 83 : noyau très lourd.', 'Il est radioactif.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'ᴬ_Z X : Z protons, A nucléons, N = A − Z neutrons.\nIsotopes : même Z, A différents.\nNoyau instable = radioactif : il se désintègre spontanément.\nDésintégration aléatoire, indépendante de T et P.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Z est toujours le plus petit des deux nombres (sauf ¹₁H où A = Z = 1).',
        },
      ],
      exemple: { enonce: '¹⁶₈O et ¹⁸₈O.', etapes: ['Même Z = 8 : isotopes.'] },
    },
    {
      id: 'x-neutrons',
      titre: 'A compte tous les nucléons',
      approches: [
        {
          titre: 'Neutrons = A − Z',
          texte: 'A est le nombre TOTAL de nucléons (protons + neutrons), pas le nombre de neutrons. Pour avoir les neutrons, on retire les protons : N = A − Z. Pour ¹⁴₆C : 14 − 6 = 8 neutrons, et non 14.',
        },
        {
          titre: 'Repère',
          texte: 'A = « tout le noyau » ; Z = « les protons ».',
        },
      ],
      exemple: { enonce: '⁵⁶₂₆Fe.', etapes: ['N = 56 − 26 = 30.'] },
    },
    {
      id: 'x-isotopes',
      titre: 'Isotopes : même Z',
      approches: [
        {
          titre: 'Le numéro atomique fixe l’élément',
          texte: 'Deux noyaux sont des isotopes s’ils ont le même NOMBRE DE PROTONS Z : ce sont deux versions du même élément, avec des nombres de neutrons différents. Avoir le même A ne suffit pas : ¹⁴₆C et ¹⁴₇N ont le même A mais ce sont deux éléments différents.',
        },
        {
          titre: 'Exemple',
          texte: '²³⁵₉₂U et ²³⁸₉₂U : isotopes (Z = 92).',
        },
      ],
      exemple: { enonce: '⁴⁰₁₈Ar et ⁴⁰₂₀Ca.', etapes: ['Z différents : pas des isotopes.'] },
    },
  ],

  hypotheses: [
    { id: 'a-neutrons', erreurId: 'physique.nucleaire.a-nombre-neutrons', libelle: 'tu as peut-être pris A comme nombre de neutrons, au lieu de A − Z', sondes: ['s-neutrons'], explication: 'x-neutrons', transferts: ['t-neutrons'] },
    { id: 'isotopes-a', erreurId: 'physique.nucleaire.isotopes-meme-a', libelle: 'tu penses peut-être que des isotopes ont le même A', sondes: ['s-isotopes'], explication: 'x-isotopes', transferts: ['t-isotopes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-protons',
      accompagnement: { nouveauxCas: ['v-neutrons', 'v-protons'] },
      enonce: 'Combien de protons contient le noyau ²³⁵₉₂U ?',
      format: { kind: 'nombre', attendu: '92' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-notation', contexte: 'uranium' } },
      pourquoiFaux: [
        { si: { valeur: '235' }, texte: '235 est A, le nombre total de nucléons. Le nombre de protons est Z, en bas.' },
        { si: { valeur: '143' }, texte: '143 = A − Z, c’est le nombre de neutrons.' },
      ],
      retourJuste: 'Oui : Z = 92.',
      retourFaux: 'Le nombre de protons est Z, le nombre du bas : 92.',
    },
    {
      id: 'q-neutrons',
      accompagnement: { raisonnement: 'r-neutrons', guidage: ['g-soustraction'], nouveauxCas: ['v-isotopes', 'v-neutrons'] },
      enonce: 'Combien de neutrons contient le noyau de carbone 14, ¹⁴₆C ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-neutrons', contexte: 'carbone14' } },
      indice: 'N = A − Z.',
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['a-neutrons'] }],
      pourquoiFaux: [
        { si: { valeur: '14' }, texte: '14 est le nombre total de nucléons. On retire les 6 protons : 14 − 6.' },
        { si: { valeur: '20' }, texte: 'On soustrait Z, on ne l’ajoute pas.' },
      ],
      retourJuste: 'Oui : 14 − 6 = 8.',
      retourFaux: 'N = A − Z = 14 − 6 = 8 neutrons.',
    },
    {
      id: 'q-isotopes',
      accompagnement: { nouveauxCas: ['v-instable', 'v-isotopes'] },
      enonce: 'Quel noyau est un isotope de ¹²₆C ?',
      format: { kind: 'choix', choix: ['¹³₆C', '¹²₇N', '¹²₅B', '¹⁶₈O'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'isotopes', contexte: 'carbone' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['isotopes-a'] }, { si: { choix: 2 }, hypotheses: ['isotopes-a'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Même A = 12, mais Z = 7 : c’est de l’azote, un autre élément. Des isotopes ont le même Z.' },
        { si: { choix: 2 }, texte: 'Z = 5 : c’est du bore. Il faut Z = 6.' },
        { si: { choix: 3 }, texte: 'Z = 8 : c’est de l’oxygène.' },
      ],
      retourJuste: 'Oui : même Z = 6, A différent.',
      retourFaux: 'Isotopes : même Z. Seul ¹³₆C a Z = 6.',
    },
    {
      id: 'q-instable',
      accompagnement: { nouveauxCas: ['v-protons', 'v-instable'] },
      enonce: 'Un échantillon de carbone 14 radioactif est chauffé à 500 °C. Sa radioactivité :',
      format: { kind: 'choix', choix: ['ne change pas', 'augmente', 'diminue', 'disparaît'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'desintegration-spontanee', contexte: 'chauffage' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La désintégration se passe dans le noyau ; la température n’agit pas sur elle.' },
        { si: { choix: 2 }, texte: 'Chauffer ne stabilise pas un noyau.' },
        { si: { choix: 3 }, texte: 'Le noyau reste instable, quelle que soit la température.' },
      ],
      retourJuste: 'Oui : la désintégration est spontanée, indépendante de la température.',
      retourFaux: 'La désintégration ne dépend ni de la température ni de la pression.',
    },

    // ─── Variantes ───
    {
      id: 'v-protons',
      accompagnement: { nouveauxCas: ['v-neutrons', 'v-isotopes'] },
      enonce: 'Combien de protons contient le noyau ⁶⁰₂₇Co ?',
      format: { kind: 'nombre', attendu: '27' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-notation', contexte: 'cobalt' } },
      retourJuste: 'Oui.',
      retourFaux: 'Z = 27 protons.',
    },
    {
      id: 'v-neutrons',
      accompagnement: { nouveauxCas: ['v-isotopes', 't-neutrons'] },
      enonce: 'Combien de neutrons contient ⁵⁶₂₆Fe ?',
      format: { kind: 'nombre', attendu: '30' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-neutrons', contexte: 'fer' } },
      diagnostics: [{ si: { valeur: '56' }, hypotheses: ['a-neutrons'] }],
      retourJuste: 'Oui : 56 − 26 = 30.',
      retourFaux: 'N = 56 − 26 = 30.',
    },
    {
      id: 'v-isotopes',
      accompagnement: { nouveauxCas: ['v-instable', 'v-protons'] },
      enonce: '¹⁴₆C et ¹⁴₇N sont-ils des isotopes ?',
      format: { kind: 'choix', choix: ['Non, ils n’ont pas le même Z', 'Oui, ils ont le même A', 'Oui, ce sont deux gaz', 'Non, ils ont le même nombre de neutrons'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'isotopes', contexte: 'c14-n14' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['isotopes-a'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Z = 6 et Z = 7 : deux éléments différents, pas des isotopes.',
    },
    {
      id: 'v-instable',
      accompagnement: { nouveauxCas: ['v-protons', 'v-neutrons'] },
      enonce: 'On observe un seul noyau de radium. Peut-on prévoir l’instant exact de sa désintégration ?',
      format: { kind: 'choix', choix: ['Non, c’est aléatoire', 'Oui, au bout d’une demi-vie exactement', 'Oui, dès qu’on le chauffe', 'Non, car il est stable'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'desintegration-spontanee', contexte: 'un-noyau' } },
      retourJuste: 'Oui : on ne prévoit que des comportements statistiques.',
      retourFaux: 'Pour un noyau, la désintégration est aléatoire ; seule une grande population suit une loi.',
    },

    // ─── Transferts ───
    {
      id: 't-neutrons',
      enonce: 'Le combustible des centrales contient de l’uranium ²³⁸₉₂U. Nombre de neutrons de ce noyau ?',
      format: { kind: 'nombre', attendu: '146' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-neutrons', contexte: 'u238' } },
      diagnostics: [{ si: { valeur: '238' }, hypotheses: ['a-neutrons'] }],
      retourJuste: 'Oui : 238 − 92 = 146.',
      retourFaux: 'N = 238 − 92 = 146.',
    },
    {
      id: 't-isotopes',
      enonce: 'L’hydrogène a trois isotopes : ¹₁H, ²₁H (deutérium) et ³₁H (tritium). Qu’ont-ils en commun ?',
      format: { kind: 'choix', choix: ['Le même nombre de protons', 'Le même nombre de nucléons', 'Le même nombre de neutrons', 'La même masse'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'isotopes', contexte: 'hydrogene' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['isotopes-a'] }],
      retourJuste: 'Oui : Z = 1 pour les trois.',
      retourFaux: 'Isotopes : même Z (1 proton), A différents.',
    },

    // ─── Sondes ───
    {
      id: 's-neutrons',
      enonce: 'Dans ᴬ_Z X, le nombre de neutrons vaut :',
      format: { kind: 'choix', choix: ['A − Z', 'A'], bonne: 0 },
      sonde: { hypothese: 'a-neutrons', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'N = A − Z.',
    },
    {
      id: 's-isotopes',
      enonce: 'Des isotopes ont le même :',
      format: { kind: 'choix', choix: ['Z', 'A'], bonne: 0 },
      sonde: { hypothese: 'isotopes-a', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Même Z (même élément).',
    },

    // ─── Appui ───
    {
      id: 'r-neutrons',
      appui: 'raisonnement',
      enonce: 'Dans ¹⁴₆C, que représente le nombre 14 ?',
      format: { kind: 'choix', choix: ['Le nombre total de nucléons (protons + neutrons)', 'Le nombre de neutrons', 'Le nombre de protons', 'Le nombre d’électrons'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['a-neutrons'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'A compte TOUS les nucléons, protons compris.' },
        { si: { choix: 2 }, texte: 'Les protons sont donnés par Z = 6, en bas.' },
        { si: { choix: 3 }, texte: 'Les électrons ne sont pas dans le noyau.' },
      ],
      retourJuste: 'Exact. Donc les neutrons sont ce qui reste quand on enlève les protons.',
      retourFaux: 'A = 14 nucléons au total ; les neutrons = A − Z.',
    },
    {
      id: 'g-soustraction',
      appui: 'guidage',
      enonce: '14 nucléons, dont 6 protons. Combien de neutrons ?',
      format: { kind: 'nombre', attendu: '8' },
      pourquoiFaux: [{ si: { valeur: '20' }, texte: 'On enlève les protons : 14 − 6.' }],
      retourJuste: 'Exact : 8 neutrons.',
      retourFaux: '14 − 6 = 8.',
    },
  ],
};

import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Nucléaire, sous-chapitre « loi de décroissance radioactive ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la fonction exponentielle (maths) et la notion de noyau instable.
 */

export const SEANCE_PHYSIQUE_NUCLEAIRE_DECROISSANCE: Seance = {
  id: 'seance-physique-nucleaire-decroissance',
  titre: 'La loi de décroissance radioactive',
  subjectId: 'physique',
  objectif: 'Utiliser N(t) = N₀ e^(−λt), la demi-vie t½ = ln 2 / λ, la règle « N₀ / 2ⁿ après n demi-vies » et l’activité A = λ N pour dater un échantillon.',
  objectifs: [
    'Connaître la loi N(t) = N₀ e^(−λt).',
    'Définir la demi-vie et utiliser t½ = ln 2 / λ.',
    'Appliquer « après n demi-vies, il reste N₀ / 2ⁿ ».',
    'Dater un échantillon à partir de son activité.',
  ],
  chapterId: 'nucleaire',
  notions: ['radioactivite'],
  competencyId: 'physique.nucleaire.decroissance',
  sousChapitre: 'physique/nucleaire/loi-decroissance-radioactive',
  review: 'pending',
  variantes: {
    'q-demi-vie': ['v-demi-vie'],
    'q-n-demi-vies': ['v-n-demi-vies'],
    'q-datation': ['v-datation'],
    'q-lambda': ['v-lambda'],
  },
  limite: 'Les calculs avec ln (durée quelconque) se font à la calculatrice ; ici, surtout des nombres entiers de demi-vies.',

  deroule: [
    { kind: 'explication', id: 'e-loi' },
    { kind: 'question', id: 'q-demi-vie' },
    { kind: 'question', id: 'q-n-demi-vies' },
    { kind: 'explication', id: 'e-datation' },
    { kind: 'question', id: 'q-datation' },
    { kind: 'question', id: 'q-lambda' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-loi',
      titre: 'Moitié, puis moitié de la moitié…',
      approches: [
        {
          titre: 'Exponentielle et demi-vie',
          texte: 'Tu as vu en maths la fonction exponentielle, et tu sais qu’un noyau instable se désintègre au hasard. Pour un grand nombre de noyaux, le nombre restant suit :\nN(t) = N₀ × e^(−λt)\nλ est la constante radioactive (en s⁻¹).\n\nLa DEMI-VIE t½ est la durée au bout de laquelle la MOITIÉ des noyaux s’est désintégrée :\nt½ = ln 2 / λ\n\nAprès n demi-vies, il reste N₀ / 2ⁿ : la moitié, puis le quart, puis le huitième… Il ne reste JAMAIS zéro au bout de deux demi-vies.',
        },
        {
          titre: 'Plus simplement',
          texte: '1000 noyaux, demi-vie 1 jour :\nau bout d’1 jour : 500 ; 2 jours : 250 ; 3 jours : 125.\n\nChaque demi-vie divise par 2.',
        },
      ],
      exemple: { enonce: '8000 noyaux, t½ = 5 min. Combien après 15 min ?', etapes: ['15 min = 3 demi-vies.', '8000 / 2³ = 8000 / 8 = 1000 noyaux.'] },
    },
    {
      id: 'e-datation',
      titre: 'Dater avec l’activité',
      approches: [
        {
          titre: 'A = λ N',
          texte: 'Tu sais que N est divisé par 2 à chaque demi-vie. L’ACTIVITÉ A est le nombre de désintégrations par seconde (en becquerels, Bq) :\nA = λ × N, donc A(t) = A₀ × e^(−λt).\n\nL’activité suit la même règle : divisée par 2 à chaque demi-vie.\n\nDatation au carbone 14 (t½ = 5730 ans) : si un bois ancien a une activité égale au quart de celle d’un bois récent, A / A₀ = 1/4 = (1/2)² : deux demi-vies, soit 11 460 ans.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Rapport 1/2 → 1 demi-vie. 1/4 → 2. 1/8 → 3. 1/16 → 4.\nÂge = nombre de demi-vies × t½.',
        },
      ],
      exemple: { enonce: 'Activité égale au huitième de l’activité initiale, t½ = 5730 ans.', etapes: ['1/8 = (1/2)³ : 3 demi-vies.', 't = 3 × 5730 = 17 190 ans.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'N(t) = N₀ e^(−λt) ; A = λ N = A₀ e^(−λt).\nt½ = ln 2 / λ.\nAprès n demi-vies : N₀ / 2ⁿ (pas zéro, pas N₀ − n × N₀/2).\nDatation : A / A₀ = (1/2)ⁿ → âge = n × t½.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Au bout de 2 demi-vies, il reste 25 % des noyaux, pas 0 %.',
        },
      ],
      exemple: { enonce: 't½ = 8 jours. Il reste 1/16.', etapes: ['4 demi-vies : 32 jours.'] },
    },
    {
      id: 'x-moitie',
      titre: 'On divise par 2 à chaque fois',
      approches: [
        {
          titre: 'Moitié de ce qui reste',
          texte: 'À chaque demi-vie, c’est la moitié des noyaux RESTANTS qui se désintègre, pas la moitié du stock de départ. Après 2 demi-vies : 1/2 de 1/2 = 1/4 reste. Il ne reste pas zéro.',
        },
        {
          titre: 'Image',
          texte: 'Couper une tablette en deux, puis manger la moitié du morceau restant : il en reste toujours un peu.',
        },
      ],
      exemple: { enonce: '800 noyaux, 2 demi-vies.', etapes: ['800 → 400 → 200.'] },
    },
    {
      id: 'x-datation',
      titre: 'Du rapport au nombre de demi-vies',
      approches: [
        {
          titre: 'Écrire le rapport en puissance de 1/2',
          texte: 'A / A₀ = 1/4 = (1/2)² : deux demi-vies. Ce n’est pas quatre demi-vies : le rapport 1/4 signifie qu’on a divisé DEUX fois par 2. On multiplie ensuite le nombre de demi-vies par t½.',
        },
        {
          titre: 'Table',
          texte: '1/2 → 1 ; 1/4 → 2 ; 1/8 → 3 ; 1/16 → 4.',
        },
      ],
      exemple: { enonce: 'A / A₀ = 1/16, t½ = 30 ans.', etapes: ['4 demi-vies.', '120 ans.'] },
    },
  ],

  hypotheses: [
    { id: 'tout-desintegre', erreurId: 'physique.nucleaire.deux-demi-vies-tout-desintegre', libelle: 'tu penses peut-être qu’après deux demi-vies, tous les noyaux se sont désintégrés', sondes: ['s-moitie'], explication: 'x-moitie', transferts: ['t-moitie'] },
    { id: 'rapport-n', erreurId: 'physique.nucleaire.rapport-confondu-nombre-demi-vies', libelle: 'tu as peut-être confondu le dénominateur du rapport (4) avec le nombre de demi-vies (2)', sondes: ['s-datation'], explication: 'x-datation', transferts: ['t-datation'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-demi-vie',
      accompagnement: { nouveauxCas: ['v-n-demi-vies', 'v-demi-vie'] },
      enonce: 'La demi-vie d’un noyau radioactif est :',
      format: { kind: 'choix', choix: ['la durée au bout de laquelle la moitié des noyaux s’est désintégrée', 'la moitié de la durée de vie d’un noyau', 'la durée au bout de laquelle tous les noyaux ont disparu', 'la durée d’une désintégration'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-demi-vie', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La durée de vie d’UN noyau est aléatoire ; la demi-vie concerne une population.' },
        { si: { choix: 2 }, texte: 'Il reste la moitié des noyaux, pas zéro.' },
        { si: { choix: 3 }, texte: 'Une désintégration est instantanée ; la demi-vie est une durée statistique.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La demi-vie est la durée au bout de laquelle la moitié des noyaux s’est désintégrée.',
    },
    {
      id: 'q-n-demi-vies',
      accompagnement: { raisonnement: 'r-moitie', guidage: ['g-division'], nouveauxCas: ['v-datation', 'v-n-demi-vies'] },
      enonce: 'Un échantillon contient 8000 noyaux radioactifs de demi-vie 5 min. Combien en reste-t-il au bout de 15 min ?',
      format: { kind: 'nombre', attendu: '1000' },
      evaluation: { niveau: 'application', situation: { capacite: 'n-demi-vies', contexte: '8000-15min' } },
      indice: '15 min = 3 demi-vies ; on divise 3 fois par 2.',
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['tout-desintegre'] }],
      pourquoiFaux: [
        { si: { valeur: '0' }, texte: 'À chaque demi-vie, il reste la moitié de ce qui reste : 8000 → 4000 → 2000 → 1000. Jamais zéro.' },
        { si: { valeur: '2666' }, texte: 'On ne divise pas par 3 : on divise TROIS FOIS par 2, soit par 8.' },
        { si: { valeur: '2000' }, texte: '2000, c’est après 2 demi-vies (10 min). Encore une : 1000.' },
      ],
      retourJuste: 'Oui : 8000 / 2³ = 1000.',
      retourFaux: '15 min = 3 demi-vies : 8000 / 8 = 1000 noyaux.',
    },
    {
      id: 'q-datation',
      accompagnement: { nouveauxCas: ['v-lambda', 'v-datation'] },
      enonce: 'Un bois ancien a une activité en carbone 14 égale au quart de celle d’un bois récent (t½ = 5730 ans). Quel est son âge, en années ?',
      format: { kind: 'nombre', attendu: '11460' },
      evaluation: { niveau: 'application', situation: { capacite: 'datation', contexte: 'bois' } },
      indice: '1/4 = (1/2)².',
      diagnostics: [{ si: { valeur: '22920' }, hypotheses: ['rapport-n'] }],
      pourquoiFaux: [
        { si: { valeur: '22920' }, texte: 'Tu as compté 4 demi-vies. Or 1/4 = (1/2)² : deux demi-vies seulement.' },
        { si: { valeur: '1432.5' }, texte: 'On ne divise pas t½ par 4 : on la multiplie par le nombre de demi-vies.' },
      ],
      retourJuste: 'Oui : 2 × 5730 = 11 460 ans.',
      retourFaux: '1/4 = (1/2)² : 2 demi-vies, t = 2 × 5730 = 11 460 ans.',
    },
    {
      id: 'q-lambda',
      accompagnement: { nouveauxCas: ['v-demi-vie', 'v-lambda'] },
      enonce: 'L’iode 131 a une demi-vie de 8 jours. Sa constante radioactive λ = ln 2 / t½ vaut, en jour⁻¹, à 0,001 près (ln 2 ≈ 0,693) :',
      format: { kind: 'nombre', attendu: '0.087', tolerance: 0.001 },
      evaluation: { niveau: 'application', situation: { capacite: 'constante-radioactive', contexte: 'iode' } },
      indice: 'λ = 0,693 / 8.',
      pourquoiFaux: [{ si: { valeur: '5.545' }, texte: 'Tu as multiplié. λ = ln 2 / t½ : on divise par 8.' }],
      retourJuste: 'Oui : 0,693 / 8 ≈ 0,087 jour⁻¹.',
      retourFaux: 'λ = 0,693 / 8 ≈ 0,087 jour⁻¹.',
    },

    // ─── Variantes ───
    {
      id: 'v-demi-vie',
      accompagnement: { nouveauxCas: ['v-n-demi-vies', 'v-datation'] },
      enonce: 'Au bout d’une demi-vie, quelle fraction des noyaux initiaux reste-t-il ?',
      format: { kind: 'choix', choix: ['1/2', '0', '1/4', 'Tous'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-demi-vie', contexte: 'fraction' } },
      retourJuste: 'Oui.',
      retourFaux: 'Une demi-vie : il reste la moitié.',
    },
    {
      id: 'v-n-demi-vies',
      accompagnement: { nouveauxCas: ['v-datation', 't-moitie'] },
      enonce: '1000 noyaux, demi-vie 1 jour. Combien en reste-t-il après 2 jours ?',
      format: { kind: 'nombre', attendu: '250' },
      evaluation: { niveau: 'application', situation: { capacite: 'n-demi-vies', contexte: '1000-2j' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['tout-desintegre'] }],
      retourJuste: 'Oui : 1000 → 500 → 250.',
      retourFaux: '2 demi-vies : 1000 / 4 = 250.',
    },
    {
      id: 'v-datation',
      accompagnement: { nouveauxCas: ['v-lambda', 'v-demi-vie'] },
      enonce: 'Un échantillon a une activité égale au huitième de son activité initiale. t½ = 30 ans. Âge, en années ?',
      format: { kind: 'nombre', attendu: '90' },
      evaluation: { niveau: 'application', situation: { capacite: 'datation', contexte: 'huitieme' } },
      diagnostics: [{ si: { valeur: '240' }, hypotheses: ['rapport-n'] }],
      retourJuste: 'Oui : 1/8 = (1/2)³, 3 × 30 = 90 ans.',
      retourFaux: '1/8 = (1/2)³ : 3 demi-vies, 90 ans.',
    },
    {
      id: 'v-lambda',
      accompagnement: { nouveauxCas: ['v-demi-vie', 'v-n-demi-vies'] },
      enonce: 'Un noyau a une constante radioactive λ = 0,0693 h⁻¹. Sa demi-vie t½ = ln 2 / λ vaut, en heures (ln 2 ≈ 0,693) :',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'constante-radioactive', contexte: 'lambda-donne' } },
      retourJuste: 'Oui : 0,693 / 0,0693 = 10 h.',
      retourFaux: 't½ = 0,693 / 0,0693 = 10 h.',
    },

    // ─── Transferts ───
    {
      id: 't-moitie',
      enonce: 'À l’hôpital, on injecte un traceur radioactif de demi-vie 6 h. Quelle fraction de l’activité reste-t-il au bout de 12 h ?',
      format: { kind: 'choix', choix: ['1/4', '0', '1/2', '1/12'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'n-demi-vies', contexte: 'traceur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tout-desintegre'] }],
      retourJuste: 'Oui : 2 demi-vies, (1/2)² = 1/4.',
      retourFaux: '12 h = 2 demi-vies : il reste 1/4 de l’activité.',
    },
    {
      id: 't-datation',
      enonce: 'Des ossements ont une activité en carbone 14 égale à 1/16 de celle d’un être vivant (t½ = 5730 ans). Âge, en années ?',
      format: { kind: 'nombre', attendu: '22920' },
      evaluation: { niveau: 'application', situation: { capacite: 'datation', contexte: 'ossements' } },
      diagnostics: [{ si: { valeur: '91680' }, hypotheses: ['rapport-n'] }],
      retourJuste: 'Oui : 4 × 5730 = 22 920 ans.',
      retourFaux: '1/16 = (1/2)⁴ : 4 demi-vies, 22 920 ans.',
    },

    // ─── Sondes ───
    {
      id: 's-moitie',
      enonce: 'Après deux demi-vies, il reste :',
      format: { kind: 'choix', choix: ['le quart des noyaux', 'aucun noyau'], bonne: 0 },
      sonde: { hypothese: 'tout-desintegre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le quart : la moitié de la moitié.',
    },
    {
      id: 's-datation',
      enonce: 'Un rapport A / A₀ = 1/4 correspond à :',
      format: { kind: 'choix', choix: ['2 demi-vies', '4 demi-vies'], bonne: 0 },
      sonde: { hypothese: 'rapport-n', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '1/4 = (1/2)² : 2 demi-vies.',
    },

    // ─── Appui ───
    {
      id: 'r-moitie',
      appui: 'raisonnement',
      enonce: 'À chaque demi-vie, quelle quantité de noyaux disparaît ?',
      format: { kind: 'choix', choix: ['La moitié des noyaux restants', 'La moitié des noyaux de départ', 'Tous les noyaux', 'Un noyau'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tout-desintegre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Si c’était la moitié du stock de départ, tout aurait disparu en 2 demi-vies. C’est la moitié de ce qui RESTE.' },
        { si: { choix: 2 }, texte: 'Après une demi-vie, la moitié reste.' },
        { si: { choix: 3 }, texte: 'On parle d’un grand nombre de noyaux, divisé par 2 à chaque fois.' },
      ],
      retourJuste: 'Exact. Donc après n demi-vies : N₀ / 2ⁿ.',
      retourFaux: 'La moitié des noyaux restants : on divise par 2 à chaque demi-vie.',
    },
    {
      id: 'g-division',
      appui: 'guidage',
      enonce: '8000 noyaux. Après une demi-vie : 4000 ; après deux : 2000. Combien après trois ?',
      format: { kind: 'nombre', attendu: '1000' },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['tout-desintegre'] }],
      pourquoiFaux: [{ si: { valeur: '0' }, texte: 'On divise encore par 2 : 2000 / 2.' }],
      retourJuste: 'Exact : 1000.',
      retourFaux: '2000 / 2 = 1000.',
    },
  ],
};

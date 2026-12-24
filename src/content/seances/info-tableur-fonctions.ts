import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Tableur, sous-chapitre « fonctions avancées (SI, recherche, statistiques) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : une formule commence par = et utilise des références (séance précédente).
 */

export const SEANCE_INFO_TABLEUR_FONCTIONS: Seance = {
  id: 'seance-info-tableur-fonctions',
  titre: 'Fonctions SI, RECHERCHEV et statistiques',
  subjectId: 'informatique',
  objectif: 'Utiliser les fonctions statistiques (SOMME, MOYENNE, MAX, MIN, NB, NB.SI), écrire un test avec SI (y compris imbriqué) et retrouver une valeur avec RECHERCHEV en correspondance exacte.',
  objectifs: [
    'Choisir la fonction statistique adaptée.',
    'Écrire =SI(condition; si_vrai; si_faux).',
    'Imbriquer des SI pour trois cas.',
    'Lire et écrire une RECHERCHEV exacte.',
  ],
  chapterId: 'tableur',
  notions: ['tableur'],
  competencyId: 'info.tableur.formule',
  sousChapitre: 'informatique/tableur/fonctions-avancees',
  review: 'pending',
  variantes: {
    'q-stat': ['v-stat'],
    'q-si': ['v-si'],
    'q-imbrique': ['v-imbrique'],
    'q-recherche': ['v-recherche'],
  },
  limite: 'Séparateur point-virgule et noms français des fonctions ; RECHERCHEX et les tableaux croisés ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-stat-si' },
    { kind: 'question', id: 'q-stat' },
    { kind: 'question', id: 'q-si' },
    { kind: 'explication', id: 'e-imbrique' },
    { kind: 'question', id: 'q-imbrique' },
    { kind: 'question', id: 'q-recherche' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-stat-si',
      titre: 'Compter, résumer, tester',
      approches: [
        {
          titre: 'Fonctions statistiques et SI',
          texte: 'Tu sais écrire une formule avec des références. Une FONCTION s’écrit avec son nom et ses arguments entre parenthèses, séparés par ;\n• =SOMME(B2:B10), =MOYENNE(B2:B10), =MAX(…), =MIN(…) ;\n• =NB(B2:B10) compte les cellules contenant un nombre ;\n• =NB.SI(B2:B10;">=10") compte celles qui vérifient un critère.\n\n=SI(condition; valeur_si_vrai; valeur_si_faux) affiche une chose ou une autre selon un test. Exemple : =SI(D2>=10;"Admis";"Ajourné").',
        },
        {
          titre: 'Plus simplement',
          texte: 'SI pose une question oui/non. Oui : premier résultat. Non : second résultat.',
        },
      ],
      exemple: { enonce: 'Notes 8, 12, 15 en B2:B4. =NB.SI(B2:B4;">=10") ?', etapes: ['12 et 15 vérifient ≥ 10.', 'Résultat : 2.'] },
    },
    {
      id: 'e-imbrique',
      titre: 'SI imbriqués et RECHERCHEV',
      approches: [
        {
          titre: 'Trois cas, une recherche',
          texte: 'Tu sais écrire un SI à deux cas. Pour TROIS cas, on place un second SI dans la partie « si faux » :\n=SI(D2<10;"Ajourné";SI(D2<12;"Passable";"Mention")).\nSi le premier test est faux, on sait déjà que D2 ≥ 10.\n\n=RECHERCHEV(valeur; tableau; numéro_de_colonne; FAUX) cherche la valeur dans la PREMIÈRE colonne du tableau et renvoie, sur la même ligne, la colonne indiquée (comptée à partir de 1). FAUX impose une correspondance EXACTE.',
        },
        {
          titre: 'Plus simplement',
          texte: '=RECHERCHEV(A2;\\$H\\$2:\\$J\\$50;3;FAUX) : trouve A2 dans la colonne H et renvoie la valeur de la colonne J (3ᵉ colonne).',
        },
      ],
      exemple: { enonce: 'Tableau H2:J50 : H = matricule, I = nom, J = classe. Le nom ?', etapes: ['Le nom est en I, 2ᵉ colonne du tableau.', 'Numéro de colonne : 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'SOMME, MOYENNE, MAX, MIN, NB, NB.SI(plage;critère).\n=SI(test; si_vrai; si_faux) ; trois cas : un SI dans la partie si_faux.\n=RECHERCHEV(valeur; tableau; n° de colonne; FAUX) : cherche dans la 1ʳᵉ colonne, colonnes comptées depuis 1.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Teste ta formule avec une valeur de chaque cas.',
        },
      ],
      exemple: { enonce: 'D2 = 11 dans le SI imbriqué.', etapes: ['11 < 10 ? Non.', '11 < 12 ? Oui : « Passable ».'] },
    },
    {
      id: 'x-imbrique',
      titre: 'L’ordre des tests compte',
      approches: [
        {
          titre: 'Du plus petit seuil au plus grand',
          texte: 'Dans un SI imbriqué, le second test n’est lu que si le premier est faux. Avec =SI(D2<12;"Passable";SI(D2<10;"Ajourné";"Mention")), une note de 8 est déjà « Passable » au premier test : le cas « Ajourné » n’est jamais atteint. On commence donc par le seuil le plus bas.',
        },
        {
          titre: 'Repère',
          texte: 'Teste 8, 11 et 15 : chacun doit tomber dans sa catégorie.',
        },
      ],
      exemple: { enonce: 'D2 = 8.', etapes: ['8 < 10 : « Ajourné » dès le premier test.'] },
    },
    {
      id: 'x-recherche',
      titre: 'Compter les colonnes du tableau',
      approches: [
        {
          titre: 'Depuis la première colonne du tableau',
          texte: 'Le numéro de colonne de RECHERCHEV se compte à partir de la première colonne du TABLEAU choisi (qui vaut 1), pas à partir de la colonne A de la feuille. Dans H2:J50, H est la colonne 1, I la 2, J la 3.',
        },
        {
          titre: 'Repère',
          texte: 'Première colonne du tableau = 1.',
        },
      ],
      exemple: { enonce: 'Tableau C2:F30, on veut la colonne E.', etapes: ['C = 1, D = 2, E = 3.'] },
    },
  ],

  hypotheses: [
    { id: 'ordre-si', erreurId: 'informatique.tableur.si-imbrique-ordre', libelle: 'tu as peut-être mal ordonné les tests d’un SI imbriqué', sondes: ['s-imbrique'], explication: 'x-imbrique', transferts: ['t-imbrique'] },
    { id: 'colonne-recherche', erreurId: 'informatique.tableur.recherchev-colonne', libelle: 'tu as peut-être compté le numéro de colonne de RECHERCHEV depuis la colonne A au lieu du début du tableau', sondes: ['s-recherche'], explication: 'x-recherche', transferts: ['t-recherche'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-stat',
      accompagnement: { nouveauxCas: ['v-si', 'v-stat'] },
      enonce: 'Les notes sont en B2:B40. Quelle formule compte les élèves ayant au moins 10 ?',
      format: { kind: 'choix', choix: ['=NB.SI(B2:B40;">=10")', '=NB(B2:B40)', '=SOMME(B2:B40)', '=MAX(B2:B40)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'fonction-statistique', contexte: 'admis' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'NB compte toutes les notes, sans critère.' },
        { si: { choix: 2 }, texte: 'SOMME additionne les notes.' },
        { si: { choix: 3 }, texte: 'MAX donne la meilleure note.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Compter avec un critère : NB.SI.',
    },
    {
      id: 'q-si',
      accompagnement: { nouveauxCas: ['v-imbrique', 'v-si'] },
      enonce: 'D2 contient 9. Que affiche =SI(D2>=10;"Admis";"Ajourné") ?',
      format: { kind: 'choix', choix: ['Ajourné', 'Admis', 'VRAI', '9'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-si', contexte: 'note-9' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '9 ≥ 10 est faux : on affiche la valeur si faux.' },
        { si: { choix: 2 }, texte: 'SI affiche l’une des deux valeurs, pas le résultat du test.' },
        { si: { choix: 3 }, texte: 'SI n’affiche pas la note.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Test faux : « Ajourné ».',
    },
    {
      id: 'q-imbrique',
      accompagnement: { raisonnement: 'r-ordre', guidage: ['g-huit'], nouveauxCas: ['v-recherche', 'v-imbrique'] },
      enonce: 'Afficher « Ajourné » si D2 < 10, « Passable » si D2 < 12, « Mention » sinon. Quelle formule est juste ?',
      format: { kind: 'choix', choix: ['=SI(D2<10;"Ajourné";SI(D2<12;"Passable";"Mention"))', '=SI(D2<12;"Passable";SI(D2<10;"Ajourné";"Mention"))', '=SI(D2<10;"Ajourné";"Passable";"Mention")', '=SI(D2<10;SI(D2<12;"Passable");"Mention")'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'si-imbrique', contexte: 'mentions' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-si'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une note de 8 serait « Passable » dès le premier test : « Ajourné » n’est jamais atteint.' },
        { si: { choix: 2 }, texte: 'SI ne prend que trois arguments : il faut un second SI.' },
        { si: { choix: 3 }, texte: 'Le second SI doit être dans la partie « si faux » du premier.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Seuil le plus bas d’abord, second SI dans la partie si faux.',
    },
    {
      id: 'q-recherche',
      accompagnement: { nouveauxCas: ['v-stat', 'v-recherche'] },
      enonce: 'Tableau H2:J50 : H = matricule, I = nom, J = classe. Quel numéro de colonne donner à RECHERCHEV pour obtenir la classe ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'recherchev', contexte: 'classe' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['colonne-recherche'] }],
      pourquoiFaux: [{ si: { valeur: '10' }, texte: 'J est la 10ᵉ colonne de la feuille, mais la 3ᵉ du tableau H:J.' }, { si: { valeur: '2' }, texte: '2 donnerait le nom (colonne I).' }],
      retourJuste: 'Oui.',
      retourFaux: 'H = 1, I = 2, J = 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-stat',
      accompagnement: { nouveauxCas: ['v-si', 'v-imbrique'] },
      enonce: 'Quelle formule donne la moyenne des valeurs de C2:C25 ?',
      format: { kind: 'choix', choix: ['=MOYENNE(C2:C25)', '=SOMME(C2:C25)', '=NB(C2:C25)', '=MIN(C2:C25)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'fonction-statistique', contexte: 'moyenne' } },
      retourJuste: 'Oui.',
      retourFaux: 'MOYENNE.',
    },
    {
      id: 'v-si',
      accompagnement: { nouveauxCas: ['v-imbrique', 'v-recherche'] },
      enonce: 'B5 contient 0. Que affiche =SI(B5=0;"Rupture";"En stock") ?',
      format: { kind: 'choix', choix: ['Rupture', 'En stock', 'FAUX', '0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-si', contexte: 'stock' } },
      retourJuste: 'Oui.',
      retourFaux: 'Test vrai : « Rupture ».',
    },
    {
      id: 'v-imbrique',
      accompagnement: { nouveauxCas: ['v-recherche', 'v-stat'] },
      enonce: 'Avec =SI(D2<10;"Ajourné";SI(D2<12;"Passable";"Mention")), que affiche D2 = 11 ?',
      format: { kind: 'choix', choix: ['Passable', 'Ajourné', 'Mention', 'Erreur'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'si-imbrique', contexte: 'lecture-11' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-si'] }],
      retourJuste: 'Oui.',
      retourFaux: '11 < 10 non ; 11 < 12 oui : « Passable ».',
    },
    {
      id: 'v-recherche',
      accompagnement: { nouveauxCas: ['v-stat', 'v-si'] },
      enonce: 'Que signifie FAUX, dernier argument de RECHERCHEV ?',
      format: { kind: 'choix', choix: ['Correspondance exacte obligatoire', 'Le résultat est faux', 'On cherche dans la dernière colonne', 'On trie le tableau'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'recherchev', contexte: 'faux' } },
      retourJuste: 'Oui.',
      retourFaux: 'FAUX : valeur exacte.',
    },

    // ─── Transferts ───
    {
      id: 't-imbrique',
      enonce: 'Prime : 0 F si ventes < 50, 5 000 F si ventes < 100, 10 000 F sinon (ventes en B2). Quelle formule ?',
      format: { kind: 'choix', choix: ['=SI(B2<50;0;SI(B2<100;5000;10000))', '=SI(B2<100;5000;SI(B2<50;0;10000))', '=SI(B2<50;0;5000;10000)', '=SI(B2>50;0;SI(B2>100;5000;10000))'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'si-imbrique', contexte: 'primes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-si'] }, { si: { choix: 3 }, hypotheses: ['ordre-si'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Seuil 50 d’abord, puis 100.',
    },
    {
      id: 't-recherche',
      enonce: 'Catalogue en C2:F200 : C = code, D = désignation, E = prix, F = stock. Numéro de colonne pour le prix ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'recherchev', contexte: 'catalogue' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['colonne-recherche'] }],
      retourJuste: 'Oui.',
      retourFaux: 'C = 1, D = 2, E = 3.',
    },

    // ─── Sondes ───
    {
      id: 's-imbrique',
      enonce: 'Dans un SI imbriqué à seuils croissants, on teste d’abord :',
      format: { kind: 'choix', choix: ['le seuil le plus bas', 'le seuil le plus haut'], bonne: 0 },
      sonde: { hypothese: 'ordre-si', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le plus bas.',
    },
    {
      id: 's-recherche',
      enonce: 'Le numéro de colonne de RECHERCHEV se compte depuis :',
      format: { kind: 'choix', choix: ['la première colonne du tableau', 'la colonne A'], bonne: 0 },
      sonde: { hypothese: 'colonne-recherche', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La première colonne du tableau.',
    },

    // ─── Appui ───
    {
      id: 'r-ordre',
      appui: 'raisonnement',
      enonce: 'Dans =SI(test1; A; SI(test2; B; C)), quand le second test est-il lu ?',
      format: { kind: 'choix', choix: ['Seulement si test1 est faux', 'Toujours', 'Seulement si test1 est vrai'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-si'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Si test1 est vrai, la formule affiche A et s’arrête.' },
        { si: { choix: 2 }, texte: 'Le second SI est dans la partie « si faux ».' },
      ],
      retourJuste: 'Exact : l’ordre des tests compte.',
      retourFaux: 'Seulement si test1 est faux.',
    },
    {
      id: 'g-huit',
      appui: 'guidage',
      enonce: 'Avec =SI(D2<12;"Passable";…), que affiche une note de 8 ?',
      format: { kind: 'choix', choix: ['Passable (à tort)', 'Ajourné'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-si'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '8 < 12 est vrai : la formule s’arrête à « Passable ».' }],
      retourJuste: 'Exact : il faut tester D2<10 en premier.',
      retourFaux: '« Passable » : il faut tester D2<10 d’abord.',
    },
  ],
};

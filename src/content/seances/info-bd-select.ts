import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Bases de données, sous-chapitre « requêtes d'interrogation (SELECT) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la clause WHERE des UPDATE et DELETE (séance précédente).
 */

export const SEANCE_INFO_BD_SELECT: Seance = {
  id: 'seance-info-bd-select',
  titre: 'Interroger une base : SELECT',
  subjectId: 'informatique',
  objectif: 'Écrire des requêtes SELECT avec conditions (WHERE), tri (ORDER BY), fonctions d’agrégation (COUNT, SUM, AVG, MIN, MAX), regroupement (GROUP BY, HAVING) et jointure (JOIN … ON clé étrangère = clé primaire).',
  objectifs: [
    'Sélectionner des colonnes avec une condition.',
    'Trier avec ORDER BY ASC ou DESC.',
    'Compter ou résumer avec GROUP BY.',
    'Joindre deux tables sur leurs clés.',
  ],
  chapterId: 'bases-de-donnees',
  notions: ['sql'],
  competencyId: 'info.bd.requete',
  sousChapitre: 'informatique/bases-de-donnees/requetes-dml-interrogation',
  review: 'pending',
  variantes: {
    'q-where': ['v-where'],
    'q-tri': ['v-tri'],
    'q-group': ['v-group'],
    'q-jointure': ['v-jointure'],
  },
  limite: 'Tables ELEVE(matricule, nom, prenom, moyenne, #code_classe) et CLASSE(code_classe, libelle) ; sous-requêtes non traitées.',

  deroule: [
    { kind: 'explication', id: 'e-select' },
    { kind: 'question', id: 'q-where' },
    { kind: 'question', id: 'q-tri' },
    { kind: 'explication', id: 'e-group' },
    { kind: 'question', id: 'q-group' },
    { kind: 'question', id: 'q-jointure' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-select',
      titre: 'Choisir, filtrer, trier',
      approches: [
        {
          titre: 'SELECT … FROM … WHERE … ORDER BY',
          texte: "Tu connais WHERE dans UPDATE et DELETE : il sert aussi à interroger.\nSELECT colonnes FROM table WHERE condition ORDER BY colonne ASC | DESC;\nSeuls SELECT et FROM sont obligatoires. * désigne toutes les colonnes.\n\nOpérateurs : =, <> (différent), <, >, <=, >=, BETWEEN … AND …, LIKE 'N%' (commence par N), IN (…), IS NULL ; on combine avec AND, OR, NOT. ORDER BY trie : ASC croissant (par défaut), DESC décroissant. DISTINCT supprime les doublons.",
        },
        {
          titre: 'Plus simplement',
          texte: 'SELECT nom, moyenne FROM ELEVE WHERE moyenne >= 10 ORDER BY moyenne DESC; : les admis, du meilleur au moins bon.',
        },
      ],
      exemple: { enonce: 'Élèves dont le nom commence par M.', etapes: ["WHERE nom LIKE 'M%'."] },
    },
    {
      id: 'e-group',
      titre: 'Résumer et relier',
      approches: [
        {
          titre: 'Agrégats, GROUP BY, JOIN',
          texte: 'Tu sais filtrer des lignes. Pour résumer : COUNT (compter), SUM, AVG (moyenne), MIN, MAX.\nGROUP BY forme un GROUPE par valeur : SELECT code_classe, COUNT(*) FROM ELEVE GROUP BY code_classe; donne le nombre d’élèves de chaque classe. WHERE filtre les LIGNES avant le regroupement ; HAVING filtre les GROUPES après : HAVING AVG(moyenne) > 12.\n\nJOINTURE : JOIN … ON combine les lignes de deux tables dont la clé étrangère égale la clé primaire :\nSELECT ELEVE.nom, CLASSE.libelle FROM ELEVE JOIN CLASSE ON ELEVE.code_classe = CLASSE.code_classe;',
        },
        {
          titre: 'Plus simplement',
          texte: 'GROUP BY : faire des paquets. COUNT(*) : compter chaque paquet. JOIN : aller chercher l’information dans l’autre table grâce à la clé.',
        },
      ],
      exemple: { enonce: 'Meilleure moyenne de chaque classe.', etapes: ['SELECT code_classe, MAX(moyenne) FROM ELEVE GROUP BY code_classe;'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY.\nAgrégats : COUNT, SUM, AVG, MIN, MAX.\nWHERE filtre les lignes ; HAVING filtre les groupes.\nJOIN … ON clé_étrangère = clé_primaire.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Lis ta requête en français : « je veux … de la table … pour les lignes où … ».',
        },
      ],
      exemple: { enonce: 'Nombre d’élèves ayant moins de 10.', etapes: ['SELECT COUNT(*) FROM ELEVE WHERE moyenne < 10;'] },
    },
    {
      id: 'x-where-having',
      titre: 'WHERE ou HAVING ?',
      approches: [
        {
          titre: 'Avant ou après les paquets',
          texte: 'WHERE agit sur chaque LIGNE, avant le regroupement : il ne peut pas utiliser AVG ou COUNT, qui n’existent qu’une fois les groupes formés. Une condition sur un résultat d’agrégat (AVG(moyenne) > 12, COUNT(*) >= 30) se met dans HAVING, après GROUP BY.',
        },
        {
          titre: 'Repère',
          texte: 'Condition avec COUNT, SUM, AVG… ⇒ HAVING.',
        },
      ],
      exemple: { enonce: 'Classes de plus de 40 élèves.', etapes: ['GROUP BY code_classe HAVING COUNT(*) > 40.'] },
    },
    {
      id: 'x-jointure',
      titre: 'La condition de jointure',
      approches: [
        {
          titre: 'Clé étrangère = clé primaire',
          texte: 'Une jointure relie chaque élève à SA classe : la condition ON doit égaler la clé étrangère de ELEVE (code_classe) et la clé primaire de CLASSE (code_classe). Sans ON, ou avec une mauvaise égalité (nom = libelle), chaque élève est associé à toutes les classes ou à aucune.',
        },
        {
          titre: 'Repère',
          texte: 'ON table1.clé_étrangère = table2.clé_primaire.',
        },
      ],
      exemple: { enonce: 'Commandes et clients.', etapes: ['ON COMMANDE.num_client = CLIENT.num_client.'] },
    },
  ],

  hypotheses: [
    { id: 'where-agregat', erreurId: 'informatique.bd.where-having', libelle: 'tu as peut-être mis dans WHERE une condition sur un agrégat, qui va dans HAVING', sondes: ['s-group'], explication: 'x-where-having', transferts: ['t-group'] },
    { id: 'jointure-on', erreurId: 'informatique.bd.condition-jointure', libelle: 'tu as peut-être écrit une condition de jointure qui n’égale pas la clé étrangère et la clé primaire', sondes: ['s-jointure'], explication: 'x-jointure', transferts: ['t-jointure'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-where',
      accompagnement: { nouveauxCas: ['v-tri', 'v-where'] },
      enonce: 'Quelle requête donne le nom des élèves ayant au moins 10 de moyenne ?',
      format: { kind: 'choix', choix: ['SELECT nom FROM ELEVE WHERE moyenne >= 10;', 'SELECT nom FROM ELEVE WHERE moyenne > 10;', 'SELECT moyenne FROM ELEVE WHERE nom >= 10;', 'SELECT * FROM ELEVE;'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'selection-condition', contexte: 'admis' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '> 10 exclut les élèves qui ont exactement 10.' },
        { si: { choix: 2 }, texte: 'Colonnes et condition sont inversées.' },
        { si: { choix: 3 }, texte: 'Sans WHERE, on obtient tous les élèves, toutes colonnes.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'SELECT nom … WHERE moyenne >= 10.',
    },
    {
      id: 'q-tri',
      accompagnement: { nouveauxCas: ['v-group', 'v-tri'] },
      enonce: 'Pour afficher les élèves du meilleur au moins bon, on termine la requête par :',
      format: { kind: 'choix', choix: ['ORDER BY moyenne DESC', 'ORDER BY moyenne ASC', 'GROUP BY moyenne', 'WHERE moyenne DESC'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'trier', contexte: 'classement' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'ASC trie du plus petit au plus grand.' },
        { si: { choix: 2 }, texte: 'GROUP BY regroupe, il ne trie pas.' },
        { si: { choix: 3 }, texte: 'WHERE filtre ; le tri se fait avec ORDER BY.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Décroissant : DESC.',
    },
    {
      id: 'q-group',
      accompagnement: { raisonnement: 'r-paquets', guidage: ['g-avg'], nouveauxCas: ['v-jointure', 'v-group'] },
      enonce: 'Quelles classes ont une moyenne générale supérieure à 12 ?',
      format: { kind: 'choix', choix: ['SELECT code_classe FROM ELEVE GROUP BY code_classe HAVING AVG(moyenne) > 12;', 'SELECT code_classe FROM ELEVE WHERE AVG(moyenne) > 12 GROUP BY code_classe;', 'SELECT code_classe FROM ELEVE WHERE moyenne > 12;', 'SELECT AVG(moyenne) FROM ELEVE;'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'regrouper', contexte: 'moyenne-classe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['where-agregat'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'AVG n’existe qu’après le regroupement : la condition va dans HAVING.' },
        { si: { choix: 2 }, texte: 'Cela donne les classes ayant au moins UN élève au-dessus de 12, pas leur moyenne.' },
        { si: { choix: 3 }, texte: 'Une seule moyenne pour toute l’école.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'GROUP BY code_classe HAVING AVG(moyenne) > 12.',
    },
    {
      id: 'q-jointure',
      accompagnement: { nouveauxCas: ['v-where', 'v-jointure'] },
      enonce: 'Pour afficher le nom de chaque élève avec le libellé de sa classe : SELECT ELEVE.nom, CLASSE.libelle FROM ELEVE JOIN CLASSE ON … ?',
      format: { kind: 'choix', choix: ['ELEVE.code_classe = CLASSE.code_classe', 'ELEVE.nom = CLASSE.libelle', 'ELEVE.matricule = CLASSE.code_classe', 'ELEVE.moyenne > 10'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'joindre', contexte: 'libelle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['jointure-on'] }, { si: { choix: 2 }, hypotheses: ['jointure-on'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un nom n’est jamais égal à un libellé de classe.' },
        { si: { choix: 2 }, texte: 'Le matricule n’est pas la clé qui relie à CLASSE.' },
        { si: { choix: 3 }, texte: 'C’est un filtre, pas une condition de jointure.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Clé étrangère = clé primaire : code_classe des deux côtés.',
    },

    // ─── Variantes ───
    {
      id: 'v-where',
      accompagnement: { nouveauxCas: ['v-tri', 'v-group'] },
      enonce: "Quelle condition sélectionne les moyennes de 10 à 12 inclus ?",
      format: { kind: 'choix', choix: ['WHERE moyenne BETWEEN 10 AND 12', 'WHERE moyenne > 10 AND moyenne < 12', 'WHERE moyenne = 10 OR 12', "WHERE moyenne LIKE '1%'"], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'selection-condition', contexte: 'between' } },
      retourJuste: 'Oui.',
      retourFaux: 'BETWEEN 10 AND 12 (bornes incluses).',
    },
    {
      id: 'v-tri',
      accompagnement: { nouveauxCas: ['v-group', 'v-jointure'] },
      enonce: 'ORDER BY nom, sans ASC ni DESC, trie :',
      format: { kind: 'choix', choix: ['par ordre croissant (A → Z)', 'par ordre décroissant', 'au hasard', 'ne trie pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'trier', contexte: 'defaut' } },
      retourJuste: 'Oui : ASC par défaut.',
      retourFaux: 'ASC par défaut.',
    },
    {
      id: 'v-group',
      accompagnement: { nouveauxCas: ['v-jointure', 'v-where'] },
      enonce: 'Quelle requête donne le nombre d’élèves de chaque classe ?',
      format: { kind: 'choix', choix: ['SELECT code_classe, COUNT(*) FROM ELEVE GROUP BY code_classe;', 'SELECT COUNT(*) FROM ELEVE;', 'SELECT code_classe FROM ELEVE ORDER BY code_classe;', 'SELECT SUM(code_classe) FROM ELEVE;'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'regrouper', contexte: 'effectifs' } },
      retourJuste: 'Oui.',
      retourFaux: 'GROUP BY code_classe avec COUNT(*).',
    },
    {
      id: 'v-jointure',
      accompagnement: { nouveauxCas: ['v-where', 'v-tri'] },
      enonce: 'COMMANDE(num_cde, date, #num_client) et CLIENT(num_client, nom). Condition de jointure ?',
      format: { kind: 'choix', choix: ['COMMANDE.num_client = CLIENT.num_client', 'COMMANDE.num_cde = CLIENT.num_client', 'COMMANDE.date = CLIENT.nom', 'CLIENT.nom = COMMANDE.num_cde'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'joindre', contexte: 'commandes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['jointure-on'] }],
      retourJuste: 'Oui.',
      retourFaux: 'num_client des deux côtés.',
    },

    // ─── Transferts ───
    {
      id: 't-group',
      enonce: 'Un hôpital veut les services qui ont accueilli plus de 100 patients : SELECT service FROM ADMISSION GROUP BY service … ?',
      format: { kind: 'choix', choix: ['HAVING COUNT(*) > 100', 'WHERE COUNT(*) > 100', 'ORDER BY COUNT(*) > 100', 'AND COUNT(*) > 100'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'regrouper', contexte: 'hopital' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['where-agregat'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Condition sur un agrégat : HAVING.',
    },
    {
      id: 't-jointure',
      enonce: 'Bibliothèque : EMPRUNT(num, date, #code_livre) et LIVRE(code_livre, titre). Pour afficher le titre de chaque emprunt, la jointure est :',
      format: { kind: 'choix', choix: ['ON EMPRUNT.code_livre = LIVRE.code_livre', 'ON EMPRUNT.num = LIVRE.code_livre', 'ON EMPRUNT.date = LIVRE.titre', 'ON LIVRE.titre = EMPRUNT.num'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'joindre', contexte: 'bibliotheque' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['jointure-on'] }, { si: { choix: 2 }, hypotheses: ['jointure-on'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Clé étrangère code_livre = clé primaire code_livre.',
    },

    // ─── Sondes ───
    {
      id: 's-group',
      enonce: 'Une condition sur AVG(…) ou COUNT(…) s’écrit dans :',
      format: { kind: 'choix', choix: ['HAVING', 'WHERE'], bonne: 0 },
      sonde: { hypothese: 'where-agregat', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'HAVING.',
    },
    {
      id: 's-jointure',
      enonce: 'Une condition de jointure égale :',
      format: { kind: 'choix', choix: ['une clé étrangère et la clé primaire liée', 'deux colonnes qui ont le même type'], bonne: 0 },
      sonde: { hypothese: 'jointure-on', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Clé étrangère = clé primaire.',
    },

    // ─── Appui ───
    {
      id: 'r-paquets',
      appui: 'raisonnement',
      enonce: 'La moyenne d’une classe existe-t-elle avant que les élèves soient regroupés par classe ?',
      format: { kind: 'choix', choix: ['Non : il faut d’abord les groupes', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['where-agregat'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'AVG se calcule sur un groupe ; WHERE travaille ligne par ligne, avant.' }],
      retourJuste: 'Exact : la condition va après GROUP BY, dans HAVING.',
      retourFaux: 'Non : d’abord GROUP BY.',
    },
    {
      id: 'g-avg',
      appui: 'guidage',
      enonce: 'Après GROUP BY code_classe, on garde les groupes dont la moyenne dépasse 12 avec :',
      format: { kind: 'choix', choix: ['HAVING AVG(moyenne) > 12', 'WHERE moyenne > 12'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['where-agregat'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'WHERE moyenne > 12 garde des élèves, pas des classes.' }],
      retourJuste: 'Exact.',
      retourFaux: 'HAVING AVG(moyenne) > 12.',
    },
  ],
};

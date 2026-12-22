import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonInfoSql: Lesson = {
  id: 'info-sql',
  subjectId: 'informatique',
  chapterId: 'bases-de-donnees',
  notionIds: ['sql'],
  chapter: 'Implémentation et interrogation d’une base de données (SQL)',
  notion: 'SGBD, langage de définition (CREATE, ALTER, DROP), de manipulation (INSERT, UPDATE, DELETE), interrogation (SELECT, WHERE, ORDER BY, JOIN, fonctions d’agrégation, GROUP BY)',
  title: 'Bases de données et langage SQL',
  minutes: 50,
  review: 'pending',
  objectives: [
    'expliquer le rôle d’un SGBD',
    'créer et modifier une table avec CREATE et ALTER',
    'insérer, modifier et supprimer des enregistrements',
    'écrire des requêtes de sélection avec conditions, tri et jointure',
    'utiliser les fonctions d’agrégation et le regroupement',
  ],
  blocks: [
    { type: 'section', title: 'Le SGBD et le langage SQL' },
    { type: 'definition', term: 'SGBD', text: 'Système de gestion de bases de données : logiciel qui stocke les données, contrôle les accès et garantit leur cohérence (MySQL, PostgreSQL, SQLite, Access). Une base relationnelle est formée de tables reliées par des clés.' },
    { type: 'text', text: 'SQL (Structured Query Language) est le langage standard pour dialoguer avec un SGBD relationnel. Nous utilisons les tables du chapitre précédent : CLASSE(code_classe, libelle), ELEVE(matricule, nom, prenom, moyenne, #code_classe).' },

    { type: 'section', title: 'Définir les tables (LDD)' },
    { type: 'code', language: 'SQL', code: "CREATE TABLE CLASSE (\n  code_classe VARCHAR(10) PRIMARY KEY,\n  libelle     VARCHAR(50) NOT NULL\n);\n\nCREATE TABLE ELEVE (\n  matricule   VARCHAR(10) PRIMARY KEY,\n  nom         VARCHAR(40) NOT NULL,\n  prenom      VARCHAR(40),\n  moyenne     DECIMAL(4,2),\n  code_classe VARCHAR(10),\n  FOREIGN KEY (code_classe) REFERENCES CLASSE(code_classe)\n);" },
    { type: 'code', language: 'SQL', code: 'ALTER TABLE ELEVE ADD telephone VARCHAR(15);\nDROP TABLE ELEVE;', caption: 'ALTER modifie la structure d’une table ; DROP la supprime définitivement, avec toutes ses données.' },

    { type: 'section', title: 'Manipuler les données (LMD)' },
    { type: 'code', language: 'SQL', code: "INSERT INTO CLASSE VALUES ('TC1', 'Terminale C 1');\nINSERT INTO ELEVE (matricule, nom, prenom, moyenne, code_classe)\n  VALUES ('E001', 'Ngono', 'Paul', 13.5, 'TC1');\n\nUPDATE ELEVE SET moyenne = 14 WHERE matricule = 'E001';\n\nDELETE FROM ELEVE WHERE moyenne < 5;" },
    { type: 'note', kind: 'attention', text: 'Sans clause WHERE, UPDATE modifie toutes les lignes et DELETE les supprime toutes. Relis toujours la condition avant d’exécuter.' },

    { type: 'section', title: 'Interroger la base' },
    { type: 'code', language: 'SQL', code: 'SELECT colonnes\nFROM tables\nWHERE conditions\nGROUP BY colonnes\nHAVING condition_sur_groupes\nORDER BY colonne ASC | DESC;', caption: 'Structure générale d’une requête de sélection (seuls SELECT et FROM sont obligatoires).' },
    { type: 'list', items: ['Opérateurs : =, <>, <, >, <=, >=, BETWEEN … AND …, LIKE \'N%\' (commence par N), IN (…), IS NULL.', 'Combinaison de conditions : AND, OR, NOT.', 'Fonctions d’agrégation : COUNT, SUM, AVG, MIN, MAX.', 'DISTINCT supprime les doublons.'] },
    {
      type: 'example', title: 'Requêtes de sélection', statement: 'Écris les requêtes qui donnent : a) le nom et la moyenne des élèves ayant au moins 10, du meilleur au moins bon ; b) le nombre d’élèves de chaque classe.',
      steps: ['a) SELECT nom, moyenne FROM ELEVE WHERE moyenne >= 10 ORDER BY moyenne DESC;', 'b) SELECT code_classe, COUNT(*) FROM ELEVE GROUP BY code_classe;'],
      result: 'GROUP BY forme un groupe par classe, et COUNT(*) compte les lignes de chaque groupe.',
    },
    { type: 'definition', term: 'Jointure', text: 'Elle combine les lignes de deux tables qui ont la même valeur pour la clé étrangère et la clé primaire correspondante.' },
    { type: 'code', language: 'SQL', code: 'SELECT ELEVE.nom, CLASSE.libelle\nFROM ELEVE\nJOIN CLASSE ON ELEVE.code_classe = CLASSE.code_classe\nWHERE CLASSE.libelle LIKE \'Terminale%\';', caption: 'Le nom de chaque élève de Terminale avec le libellé de sa classe.' },
    { type: 'note', kind: 'remarque', text: 'WHERE filtre les lignes avant le regroupement ; HAVING filtre les groupes après : HAVING AVG(moyenne) > 12.' },

    {
      type: 'summary', items: [
        'LDD : CREATE, ALTER, DROP ; LMD : INSERT, UPDATE, DELETE.',
        'SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY.',
        'Agrégats : COUNT, SUM, AVG, MIN, MAX.',
        'Jointure : JOIN … ON clé_étrangère = clé_primaire.',
        'Toujours une clause WHERE avec UPDATE et DELETE.',
      ],
    },
  ],
};

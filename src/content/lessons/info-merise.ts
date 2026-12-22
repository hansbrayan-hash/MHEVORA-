import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonInfoMerise: Lesson = {
  id: 'info-merise',
  subjectId: 'informatique',
  chapterId: 'merise',
  notionIds: ['mcd'],
  chapter: 'Conception d’un système d’information (Merise)',
  notion: 'Système d’information, dictionnaire des données, MCD (entités, associations, cardinalités), passage au MLD (tables, clés primaires et étrangères)',
  title: 'Concevoir une base de données avec Merise',
  minutes: 45,
  review: 'pending',
  objectives: [
    'définir un système d’information',
    'construire un dictionnaire des données',
    'construire un MCD avec entités, associations et cardinalités',
    'traduire un MCD en MLD avec clés primaires et étrangères',
  ],
  blocks: [
    { type: 'section', title: 'Système d’information' },
    { type: 'definition', term: 'Système d’information', text: 'Ensemble organisé des ressources (personnes, données, procédures, matériel, logiciels) qui permet de collecter, stocker, traiter et diffuser les informations d’une organisation : un lycée, un hôpital, une boutique.' },
    { type: 'text', text: 'Merise est une méthode française de conception. Elle sépare les données (ce qu’on stocke) des traitements (ce qu’on en fait) et passe par plusieurs niveaux : conceptuel, logique, physique.' },
    { type: 'definition', term: 'Dictionnaire des données', text: 'Tableau qui recense chaque donnée utile : son nom (code), sa signification, son type (texte, nombre, date) et sa taille. On élimine les synonymes et les données calculables.' },

    { type: 'section', title: 'Le modèle conceptuel des données (MCD)' },
    { type: 'definition', term: 'Entité', text: 'Objet concret ou abstrait de l’organisation, décrit par des propriétés : ÉLÈVE (matricule, nom, prénom, date_naissance). L’identifiant (souligné) est la propriété qui distingue chaque occurrence : ici le matricule.' },
    { type: 'definition', term: 'Association', text: 'Lien entre deux entités ou plus, nommé par un verbe : un élève APPARTIENT à une classe. Une association peut porter des propriétés : la note dans l’association OBTENIR entre ÉLÈVE et MATIÈRE.' },
    { type: 'definition', term: 'Cardinalités', text: 'Couple (minimum, maximum) écrit de chaque côté de l’association : combien de fois, au minimum et au maximum, une occurrence de l’entité participe à l’association. Valeurs usuelles : 0,1 ; 1,1 ; 0,n ; 1,n.' },
    {
      type: 'example', title: 'Élèves et classes', statement: 'Un élève appartient à une seule classe ; une classe compte au moins un élève. Donne les cardinalités de l’association APPARTENIR.',
      steps: ['Côté ÉLÈVE : au minimum 1 classe, au maximum 1 : cardinalité 1,1.', 'Côté CLASSE : au minimum 1 élève, au maximum plusieurs : cardinalité 1,n.'],
      result: 'ÉLÈVE (1,1) — APPARTENIR — (1,n) CLASSE.',
    },

    { type: 'section', title: 'Passage au modèle logique (MLD)' },
    {
      type: 'method', title: 'Règles de passage', steps: [
        'Chaque entité devient une table ; son identifiant devient la clé primaire.',
        'Association avec une cardinalité maximale 1 d’un côté (type 1,1 — x,n) : la clé primaire de l’entité côté n migre comme clé étrangère dans la table côté 1,1.',
        'Association avec n des deux côtés (x,n — x,n) : elle devient une table dont la clé primaire est composée des clés des entités liées ; elle reçoit aussi les propriétés de l’association.',
      ],
    },
    {
      type: 'example', title: 'Traduire en MLD', statement: 'MCD : ÉLÈVE (1,1) — APPARTENIR — (1,n) CLASSE, et ÉLÈVE (0,n) — OBTENIR (note) — (0,n) MATIÈRE. Donne le MLD (# indique une clé étrangère).',
      steps: ['CLASSE(code_classe, libellé).', 'ÉLÈVE(matricule, nom, prénom, #code_classe) : la clé de CLASSE migre côté 1,1.', 'MATIÈRE(code_matière, libellé, coefficient).', 'OBTENIR(#matricule, #code_matière, note) : association n–n devenue table.'],
      result: 'Quatre tables ; les clés primaires sont matricule, code_classe, code_matière et le couple (matricule, code_matière).',
    },
    { type: 'note', kind: 'attention', text: 'Une clé primaire doit être unique et jamais vide. Une clé étrangère doit toujours correspondre à une valeur existante de la clé primaire référencée : c’est l’intégrité référentielle.' },

    {
      type: 'summary', items: [
        'Système d’information : ressources pour gérer l’information d’une organisation.',
        'MCD : entités (identifiant souligné), associations (verbes), cardinalités (min, max).',
        'MLD : entité → table ; identifiant → clé primaire.',
        'Association 1,1 — x,n : clé étrangère côté 1,1 ; association n–n : nouvelle table.',
      ],
    },
  ],
};

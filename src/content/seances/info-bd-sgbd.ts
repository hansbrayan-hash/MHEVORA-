import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Bases de données, sous-chapitre « SGBD et base relationnelle ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les tables, clés primaires et étrangères du MLD (chapitre Merise).
 */

export const SEANCE_INFO_BD_SGBD: Seance = {
  id: 'seance-info-bd-sgbd',
  titre: 'SGBD et base de données relationnelle',
  subjectId: 'informatique',
  objectif: 'Expliquer le rôle d’un SGBD (stocker, contrôler les accès, garantir la cohérence), reconnaître une base relationnelle (tables, lignes, colonnes, clés) et distinguer les familles de commandes SQL : définition (LDD) et manipulation (LMD).',
  objectifs: [
    'Donner le rôle d’un SGBD et citer des exemples.',
    'Nommer ligne, colonne, table, clé dans une base relationnelle.',
    'Distinguer commandes de définition (LDD) et de manipulation (LMD).',
  ],
  chapterId: 'bases-de-donnees',
  notions: ['sql'],
  competencyId: 'info.bd.requete',
  sousChapitre: 'informatique/bases-de-donnees/sgbd',
  review: 'pending',
  variantes: {
    'q-role': ['v-role'],
    'q-vocabulaire': ['v-vocabulaire'],
    'q-familles': ['v-familles'],
    'q-cle': ['v-cle'],
  },
  limite: 'Bases relationnelles ; les bases NoSQL ne sont pas traitées.',

  deroule: [
    { kind: 'explication', id: 'e-sgbd' },
    { kind: 'question', id: 'q-role' },
    { kind: 'question', id: 'q-vocabulaire' },
    { kind: 'explication', id: 'e-sql' },
    { kind: 'question', id: 'q-familles' },
    { kind: 'question', id: 'q-cle' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-sgbd',
      titre: 'Le logiciel qui garde les tables',
      approches: [
        {
          titre: 'SGBD et base relationnelle',
          texte: 'Tu as obtenu des tables avec le MLD. Pour les créer et les utiliser, on se sert d’un SGBD (système de gestion de bases de données) : un logiciel qui STOCKE les données, CONTRÔLE les accès (qui peut lire ou modifier) et GARANTIT leur COHÉRENCE (clés uniques, intégrité référentielle). Exemples : MySQL, PostgreSQL, SQLite, Access.\n\nUne base RELATIONNELLE est formée de tables reliées par des clés. Dans une table, une LIGNE (enregistrement) décrit une occurrence ; une COLONNE (champ) une propriété.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Table ELEVE : une ligne par élève, une colonne par information (matricule, nom…). Le SGBD refuse deux fois le même matricule.',
        },
      ],
      exemple: { enonce: 'Un tableur est-il un SGBD ?', etapes: ['Il range des données, mais ne garantit ni clés ni intégrité.', 'Non.'] },
    },
    {
      id: 'e-sql',
      titre: 'Parler au SGBD : SQL',
      approches: [
        {
          titre: 'Deux familles de commandes',
          texte: 'Tu sais à quoi sert un SGBD. On lui parle en SQL (Structured Query Language), le langage standard des bases relationnelles.\n\n• LDD (langage de définition des données) : agit sur la STRUCTURE — CREATE (créer une table), ALTER (la modifier), DROP (la supprimer).\n• LMD (langage de manipulation des données) : agit sur le CONTENU — INSERT (ajouter des lignes), UPDATE (les modifier), DELETE (les supprimer), SELECT (les interroger).',
        },
        {
          titre: 'Plus simplement',
          texte: 'LDD : on construit l’armoire. LMD : on range, déplace, retire ou cherche les dossiers.',
        },
      ],
      exemple: { enonce: 'Ajouter une colonne telephone à ELEVE.', etapes: ['On change la structure.', 'LDD : ALTER.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'SGBD : stocke, contrôle les accès, garantit la cohérence.\nBase relationnelle : tables (lignes = enregistrements, colonnes = champs) reliées par des clés.\nLDD : CREATE, ALTER, DROP (structure). LMD : INSERT, UPDATE, DELETE, SELECT (contenu).',
        },
        {
          titre: 'Se vérifier',
          texte: 'La commande change-t-elle la forme de la table ou ses lignes ?',
        },
      ],
      exemple: { enonce: 'Supprimer un élève.', etapes: ['Contenu : LMD, DELETE.'] },
    },
    {
      id: 'x-familles',
      titre: 'Structure ou contenu ?',
      approches: [
        {
          titre: 'DROP n’est pas DELETE',
          texte: 'DELETE retire des LIGNES : la table existe toujours, vide ou non. DROP supprime la TABLE elle-même, avec sa structure et toutes ses données. De même, ALTER change les colonnes, UPDATE change les valeurs. Confondre les deux familles peut détruire une table entière.',
        },
        {
          titre: 'Repère',
          texte: 'Colonnes, tables : LDD. Lignes, valeurs : LMD.',
        },
      ],
      exemple: { enonce: 'Vider la table des absences mais la garder.', etapes: ['DELETE (LMD), pas DROP.'] },
    },
    {
      id: 'x-ligne',
      titre: 'Ligne ou colonne',
      approches: [
        {
          titre: 'Occurrence ou propriété',
          texte: 'Dans une table, chaque LIGNE est un enregistrement : un élève précis. Chaque COLONNE est un champ : une même information pour tous (le nom de chacun). Ajouter un élève, c’est ajouter une ligne ; ajouter une information (le téléphone), c’est ajouter une colonne.',
        },
        {
          titre: 'Repère',
          texte: 'Ligne = un individu ; colonne = une caractéristique.',
        },
      ],
      exemple: { enonce: 'Table de 40 élèves et 5 informations.', etapes: ['40 lignes, 5 colonnes.'] },
    },
  ],

  hypotheses: [
    { id: 'ldd-lmd', erreurId: 'informatique.bd.ldd-lmd', libelle: 'tu as peut-être confondu une commande de structure (LDD) avec une commande de contenu (LMD)', sondes: ['s-familles'], explication: 'x-familles', transferts: ['t-familles'] },
    { id: 'ligne-colonne', erreurId: 'informatique.bd.ligne-colonne', libelle: 'tu as peut-être confondu ligne (enregistrement) et colonne (champ)', sondes: ['s-vocabulaire'], explication: 'x-ligne', transferts: ['t-vocabulaire'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-role',
      accompagnement: { nouveauxCas: ['v-vocabulaire', 'v-role'] },
      enonce: 'Lequel N’est PAS un rôle d’un SGBD ?',
      format: { kind: 'choix', choix: ['Dessiner des graphiques de présentation', 'Stocker les données', 'Contrôler les accès', 'Garantir la cohérence des données'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-sgbd', contexte: 'roles' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Stocker est le premier rôle d’un SGBD.' },
        { si: { choix: 2 }, texte: 'Le SGBD décide qui peut lire ou modifier.' },
        { si: { choix: 3 }, texte: 'Il vérifie clés et intégrité référentielle.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Stocker, contrôler, garantir : pas dessiner.',
    },
    {
      id: 'q-vocabulaire',
      accompagnement: { nouveauxCas: ['v-familles', 'v-vocabulaire'] },
      enonce: 'Dans la table ELEVE, les informations d’un élève précis forment :',
      format: { kind: 'choix', choix: ['une ligne (enregistrement)', 'une colonne (champ)', 'une table', 'une clé étrangère'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vocabulaire-bd', contexte: 'eleve' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ligne-colonne'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une colonne est une même information pour tous les élèves.' },
        { si: { choix: 2 }, texte: 'La table contient tous les élèves.' },
        { si: { choix: 3 }, texte: 'Une clé étrangère est une seule colonne.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un élève = une ligne.',
    },
    {
      id: 'q-familles',
      accompagnement: { raisonnement: 'r-structure', guidage: ['g-drop'], nouveauxCas: ['v-cle', 'v-familles'] },
      enonce: 'Classe chaque commande SQL.',
      format: {
        kind: 'classement',
        elements: ['CREATE', 'INSERT', 'DROP', 'UPDATE', 'ALTER', 'DELETE'],
        categories: [{ id: 'ldd', label: 'Structure (LDD)' }, { id: 'lmd', label: 'Contenu (LMD)' }],
        attendu: ['ldd', 'lmd', 'ldd', 'lmd', 'ldd', 'lmd'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'familles-sql', contexte: 'six-commandes' } },
      diagnostics: [{ si: { element: 2, categorie: 'lmd' }, hypotheses: ['ldd-lmd'] }, { si: { element: 5, categorie: 'ldd' }, hypotheses: ['ldd-lmd'] }],
      pourquoiFaux: [
        { si: { element: 2, categorie: 'lmd' }, texte: 'DROP supprime la table entière : structure.' },
        { si: { element: 5, categorie: 'ldd' }, texte: 'DELETE retire des lignes : contenu.' },
        { si: { element: 4, categorie: 'lmd' }, texte: 'ALTER change les colonnes : structure.' },
        { si: { element: 3, categorie: 'ldd' }, texte: 'UPDATE change des valeurs : contenu.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'CREATE, ALTER, DROP : structure ; INSERT, UPDATE, DELETE : contenu.',
    },
    {
      id: 'q-cle',
      accompagnement: { nouveauxCas: ['v-role', 'v-cle'] },
      enonce: 'On essaie d’insérer un deuxième élève avec le matricule 12A045, déjà utilisé (clé primaire). Que fait le SGBD ?',
      format: { kind: 'choix', choix: ['Il refuse l’insertion', 'Il accepte les deux', 'Il remplace l’ancien sans prévenir', 'Il supprime la table'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'coherence', contexte: 'doublon' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une clé primaire doit être unique : le SGBD le garantit.' },
        { si: { choix: 2 }, texte: 'Il ne modifie pas des données sans commande explicite.' },
        { si: { choix: 3 }, texte: 'Aucune commande ne le lui demande.' },
      ],
      retourJuste: 'Oui : il garantit la cohérence.',
      retourFaux: 'Clé primaire en double : refus.',
    },

    // ─── Variantes ───
    {
      id: 'v-role',
      accompagnement: { nouveauxCas: ['v-vocabulaire', 'v-familles'] },
      enonce: 'Lequel est un SGBD ?',
      format: { kind: 'choix', choix: ['MySQL', 'Paint', 'Chrome', 'Windows'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-sgbd', contexte: 'exemples' } },
      retourJuste: 'Oui.',
      retourFaux: 'MySQL.',
    },
    {
      id: 'v-vocabulaire',
      accompagnement: { nouveauxCas: ['v-familles', 'v-cle'] },
      enonce: 'Une table de 30 produits décrits par 4 informations a :',
      format: { kind: 'choix', choix: ['30 lignes et 4 colonnes', '4 lignes et 30 colonnes', '34 lignes', '120 tables'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vocabulaire-bd', contexte: 'produits' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ligne-colonne'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Une ligne par produit, une colonne par information.',
    },
    {
      id: 'v-familles',
      accompagnement: { nouveauxCas: ['v-cle', 'v-role'] },
      enonce: 'Quelle commande ajoute une colonne « telephone » à la table ELEVE ?',
      format: { kind: 'choix', choix: ['ALTER', 'INSERT', 'UPDATE', 'SELECT'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'familles-sql', contexte: 'colonne' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ldd-lmd'] }, { si: { choix: 2 }, hypotheses: ['ldd-lmd'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Changer la structure : ALTER.',
    },
    {
      id: 'v-cle',
      accompagnement: { nouveauxCas: ['v-role', 'v-vocabulaire'] },
      enonce: 'Dans une base relationnelle, les tables sont reliées par :',
      format: { kind: 'choix', choix: ['des clés (primaires et étrangères)', 'des formules de tableur', 'des câbles réseau', 'des couleurs'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'coherence', contexte: 'liens' } },
      retourJuste: 'Oui.',
      retourFaux: 'Par des clés.',
    },

    // ─── Transferts ───
    {
      id: 't-familles',
      enonce: 'En fin d’année, le censeur veut vider la table ABSENCE pour l’année suivante, en gardant la table. Un stagiaire tape DROP TABLE ABSENCE. Bon choix ?',
      format: { kind: 'choix', choix: ['Non : DROP supprime la table ; il faut DELETE', 'Oui : DROP vide la table', 'Oui : c’est pareil', 'Non : il faut ALTER'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'familles-sql', contexte: 'fin-annee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ldd-lmd'] }, { si: { choix: 2 }, hypotheses: ['ldd-lmd'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Garder la table, retirer les lignes : DELETE.',
    },
    {
      id: 't-vocabulaire',
      enonce: 'Une pharmacie ajoute un nouveau médicament à sa base. Dans la table MEDICAMENT, cela crée :',
      format: { kind: 'choix', choix: ['une nouvelle ligne', 'une nouvelle colonne', 'une nouvelle table', 'une nouvelle base'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vocabulaire-bd', contexte: 'pharmacie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ligne-colonne'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un médicament = une ligne.',
    },

    // ─── Sondes ───
    {
      id: 's-familles',
      enonce: 'DROP agit sur :',
      format: { kind: 'choix', choix: ['la structure (la table entière)', 'quelques lignes'], bonne: 0 },
      sonde: { hypothese: 'ldd-lmd', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La table entière.',
    },
    {
      id: 's-vocabulaire',
      enonce: 'Une colonne d’une table représente :',
      format: { kind: 'choix', choix: ['une même information pour tous', 'un individu'], bonne: 0 },
      sonde: { hypothese: 'ligne-colonne', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une information (champ).',
    },

    // ─── Appui ───
    {
      id: 'r-structure',
      appui: 'raisonnement',
      enonce: 'Après DELETE FROM ELEVE (sans condition), la table ELEVE existe-t-elle encore ?',
      format: { kind: 'choix', choix: ['Oui, vide', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ldd-lmd'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'DELETE retire les lignes ; la structure reste.' }],
      retourJuste: 'Exact : DELETE touche le contenu, pas la structure.',
      retourFaux: 'Oui, vide.',
    },
    {
      id: 'g-drop',
      appui: 'guidage',
      enonce: 'Après DROP TABLE ELEVE, peut-on encore insérer un élève dans ELEVE ?',
      format: { kind: 'choix', choix: ['Non : la table n’existe plus', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ldd-lmd'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'DROP a supprimé la structure.' }],
      retourJuste: 'Exact : DROP est une commande de structure.',
      retourFaux: 'Non.',
    },
  ],
};

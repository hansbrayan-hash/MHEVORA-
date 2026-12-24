import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Bases de données, sous-chapitre « requêtes de définition et de mise à jour (LDD/LMD) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les familles LDD / LMD et les clés (séance précédente).
 */

export const SEANCE_INFO_BD_DDL: Seance = {
  id: 'seance-info-bd-ddl',
  titre: 'Créer une table, insérer, modifier, supprimer',
  subjectId: 'informatique',
  objectif: 'Écrire CREATE TABLE avec clé primaire et clé étrangère, modifier la structure (ALTER, DROP), puis manipuler les lignes avec INSERT, UPDATE et DELETE, toujours avec une clause WHERE pour UPDATE et DELETE.',
  objectifs: [
    'Lire et compléter un CREATE TABLE.',
    'Écrire un INSERT INTO … VALUES.',
    'Écrire un UPDATE avec WHERE.',
    'Prévoir l’effet d’un DELETE sans WHERE.',
  ],
  chapterId: 'bases-de-donnees',
  notions: ['sql'],
  competencyId: 'info.bd.requete',
  sousChapitre: 'informatique/bases-de-donnees/requetes-ddl',
  review: 'pending',
  variantes: {
    'q-create': ['v-create'],
    'q-insert': ['v-insert'],
    'q-update': ['v-update'],
    'q-where': ['v-where'],
  },
  limite: 'Syntaxe SQL standard simplifiée ; les contraintes avancées (CHECK, index) ne sont pas traitées.',

  deroule: [
    { kind: 'explication', id: 'e-create' },
    { kind: 'question', id: 'q-create' },
    { kind: 'question', id: 'q-insert' },
    { kind: 'explication', id: 'e-maj' },
    { kind: 'question', id: 'q-update' },
    { kind: 'question', id: 'q-where' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-create',
      titre: 'Créer et remplir une table',
      approches: [
        {
          titre: 'CREATE TABLE et INSERT',
          texte: 'Tu connais les familles LDD et LMD. Créer la table ELEVE du MLD :\nCREATE TABLE ELEVE (matricule VARCHAR(10) PRIMARY KEY, nom VARCHAR(30), moyenne DECIMAL(4,2), code_classe VARCHAR(5), FOREIGN KEY (code_classe) REFERENCES CLASSE(code_classe));\nChaque colonne a un TYPE ; PRIMARY KEY désigne la clé primaire, FOREIGN KEY … REFERENCES la clé étrangère.\n\nAjouter une ligne (LMD) : INSERT INTO table (colonnes) VALUES (valeurs); — les textes entre apostrophes, dans le même ordre que les colonnes.',
        },
        {
          titre: 'Plus simplement',
          texte: "INSERT INTO CLASSE VALUES ('TC1', 'Terminale C1'); ajoute la classe TC1.",
        },
      ],
      exemple: { enonce: 'Ajouter une colonne telephone.', etapes: ['ALTER TABLE ELEVE ADD telephone VARCHAR(15);'] },
    },
    {
      id: 'e-maj',
      titre: 'Modifier et supprimer des lignes',
      approches: [
        {
          titre: 'UPDATE et DELETE avec WHERE',
          texte: "Tu sais insérer. Pour changer des valeurs :\nUPDATE ELEVE SET moyenne = 14 WHERE matricule = '12A045';\nPour retirer des lignes :\nDELETE FROM ELEVE WHERE matricule = '12A045';\n\nLa clause WHERE choisit les lignes concernées. SANS WHERE, UPDATE modifie TOUTES les lignes et DELETE les supprime TOUTES. On relit toujours la condition avant d’exécuter.",
        },
        {
          titre: 'Plus simplement',
          texte: 'WHERE = « seulement pour… ». Sans lui, la commande s’applique à tout le monde.',
        },
      ],
      exemple: { enonce: 'UPDATE ELEVE SET moyenne = 0;', etapes: ['Pas de WHERE.', 'Tous les élèves ont 0 !'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'CREATE TABLE (colonnes typées, PRIMARY KEY, FOREIGN KEY … REFERENCES) ; ALTER TABLE … ADD ; DROP TABLE.\nINSERT INTO t (cols) VALUES (…) ; UPDATE t SET col = v WHERE … ; DELETE FROM t WHERE ….\nToujours un WHERE avec UPDATE et DELETE.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Avant UPDATE ou DELETE, demande-toi : quelles lignes exactement ?',
        },
      ],
      exemple: { enonce: 'Supprimer la classe TC3.', etapes: ["DELETE FROM CLASSE WHERE code_classe = 'TC3';"] },
    },
    {
      id: 'x-where',
      titre: 'Sans WHERE, toutes les lignes',
      approches: [
        {
          titre: 'Le filtre protège',
          texte: 'UPDATE et DELETE s’appliquent à chaque ligne qui vérifie la condition WHERE. S’il n’y a pas de WHERE, aucune ligne n’est exclue : toutes sont modifiées ou supprimées. Ce n’est pas « la première ligne » ni « la dernière » : c’est toute la table.',
        },
        {
          titre: 'Repère',
          texte: 'Pas de WHERE ⇒ toute la table.',
        },
      ],
      exemple: { enonce: 'DELETE FROM ABSENCE;', etapes: ['Toutes les absences effacées ; la table reste, vide.'] },
    },
    {
      id: 'x-insert',
      titre: 'Les valeurs suivent les colonnes',
      approches: [
        {
          titre: 'Même ordre, bons types',
          texte: 'Dans INSERT INTO t (c1, c2, c3) VALUES (v1, v2, v3), v1 va dans c1, v2 dans c2, v3 dans c3. Les textes et les dates s’écrivent entre apostrophes ; les nombres sans. Inverser l’ordre met le nom dans la colonne matricule, et le SGBD peut refuser ou enregistrer n’importe quoi.',
        },
        {
          titre: 'Repère',
          texte: 'Compte les colonnes et les valeurs : même nombre, même ordre.',
        },
      ],
      exemple: { enonce: '(matricule, nom) VALUES (…)', etapes: ["VALUES ('12A045', 'Ngo')."] },
    },
  ],

  hypotheses: [
    { id: 'sans-where', erreurId: 'informatique.bd.sans-where', libelle: 'tu penses peut-être qu’un UPDATE ou un DELETE sans WHERE ne touche qu’une ligne', sondes: ['s-where'], explication: 'x-where', transferts: ['t-where'] },
    { id: 'ordre-valeurs', erreurId: 'informatique.bd.insert-ordre', libelle: 'tu as peut-être mal associé les valeurs aux colonnes dans INSERT', sondes: ['s-insert'], explication: 'x-insert', transferts: ['t-insert'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-create',
      accompagnement: { nouveauxCas: ['v-insert', 'v-create'] },
      enonce: 'Dans CREATE TABLE CLASSE (code_classe VARCHAR(5) PRIMARY KEY, libelle VARCHAR(30)), que signifie PRIMARY KEY ?',
      format: { kind: 'choix', choix: ['code_classe est la clé primaire (unique, non vide)', 'code_classe est une clé étrangère', 'La table est triée par code', 'Le code est facultatif'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'create-table', contexte: 'cle' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une clé étrangère s’écrit FOREIGN KEY … REFERENCES.' },
        { si: { choix: 2 }, texte: 'La clé ne fixe pas l’ordre d’affichage.' },
        { si: { choix: 3 }, texte: 'Une clé primaire n’est jamais vide.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'PRIMARY KEY : clé primaire.',
    },
    {
      id: 'q-insert',
      accompagnement: { nouveauxCas: ['v-update', 'v-insert'] },
      enonce: "Quelle requête ajoute l’élève Ngo (matricule 12A045, classe TC1) dans ELEVE(matricule, nom, code_classe) ?",
      format: { kind: 'choix', choix: ["INSERT INTO ELEVE (matricule, nom, code_classe) VALUES ('12A045', 'Ngo', 'TC1');", "INSERT INTO ELEVE (matricule, nom, code_classe) VALUES ('Ngo', '12A045', 'TC1');", "UPDATE ELEVE SET nom = 'Ngo';", "CREATE TABLE ELEVE ('12A045', 'Ngo', 'TC1');"], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inserer', contexte: 'eleve' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-valeurs'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les valeurs suivent l’ordre des colonnes : le matricule d’abord.' },
        { si: { choix: 2 }, texte: 'UPDATE modifie des lignes existantes ; ici, sans WHERE, il renommerait tout le monde.' },
        { si: { choix: 3 }, texte: 'CREATE TABLE crée une structure, pas une ligne.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'INSERT INTO … VALUES, dans l’ordre des colonnes.',
    },
    {
      id: 'q-update',
      accompagnement: { nouveauxCas: ['v-where', 'v-update'] },
      enonce: "Passer la moyenne de l’élève 12A045 à 14 : quelle requête ?",
      format: { kind: 'choix', choix: ["UPDATE ELEVE SET moyenne = 14 WHERE matricule = '12A045';", 'UPDATE ELEVE SET moyenne = 14;', "INSERT INTO ELEVE (moyenne) VALUES (14);", "ALTER TABLE ELEVE SET moyenne = 14;"], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'modifier', contexte: 'moyenne' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-where'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans WHERE, tous les élèves auraient 14.' },
        { si: { choix: 2 }, texte: 'INSERT ajoute une nouvelle ligne au lieu de modifier.' },
        { si: { choix: 3 }, texte: 'ALTER change la structure, pas les valeurs.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'UPDATE … SET … WHERE matricule = …',
    },
    {
      id: 'q-where',
      accompagnement: { raisonnement: 'r-filtre', guidage: ['g-aucune'], nouveauxCas: ['v-create', 'v-where'] },
      enonce: 'La table ABSENCE compte 350 lignes. Combien en reste-t-il après DELETE FROM ABSENCE; ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-where', contexte: 'absences' } },
      diagnostics: [{ si: { valeur: '349' }, hypotheses: ['sans-where'] }],
      pourquoiFaux: [{ si: { valeur: '349' }, texte: 'Sans WHERE, ce n’est pas une seule ligne : toutes sont supprimées.' }, { si: { valeur: '350' }, texte: 'DELETE retire bien des lignes ; sans condition, toutes.' }],
      retourJuste: 'Oui : la table existe encore, vide.',
      retourFaux: 'Sans WHERE : 0 ligne.',
    },

    // ─── Variantes ───
    {
      id: 'v-create',
      accompagnement: { nouveauxCas: ['v-insert', 'v-update'] },
      enonce: 'Quelle clause déclare que code_classe de ELEVE renvoie à la table CLASSE ?',
      format: { kind: 'choix', choix: ['FOREIGN KEY (code_classe) REFERENCES CLASSE(code_classe)', 'PRIMARY KEY (code_classe)', 'WHERE code_classe = CLASSE', 'ORDER BY code_classe'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'create-table', contexte: 'etrangere' } },
      retourJuste: 'Oui.',
      retourFaux: 'FOREIGN KEY … REFERENCES.',
    },
    {
      id: 'v-insert',
      accompagnement: { nouveauxCas: ['v-update', 'v-where'] },
      enonce: "INSERT INTO CLASSE (code_classe, libelle) VALUES ('Terminale C2', 'TC2'); — où est l’erreur ?",
      format: { kind: 'choix', choix: ['Les valeurs sont inversées', 'Il manque WHERE', 'Il faut UPDATE', 'Aucune erreur'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inserer', contexte: 'erreur' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['ordre-valeurs'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le code doit venir en premier.',
    },
    {
      id: 'v-update',
      accompagnement: { nouveauxCas: ['v-where', 'v-create'] },
      enonce: "Augmenter de 1 la moyenne de tous les élèves de TC1 :",
      format: { kind: 'choix', choix: ["UPDATE ELEVE SET moyenne = moyenne + 1 WHERE code_classe = 'TC1';", 'UPDATE ELEVE SET moyenne = moyenne + 1;', "UPDATE ELEVE SET moyenne = 1 WHERE code_classe = 'TC1';", "DELETE FROM ELEVE WHERE code_classe = 'TC1';"], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'modifier', contexte: 'bonus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-where'] }],
      retourJuste: 'Oui.',
      retourFaux: 'moyenne + 1, et WHERE sur la classe.',
    },
    {
      id: 'v-where',
      accompagnement: { nouveauxCas: ['v-create', 'v-insert'] },
      enonce: "UPDATE PRODUIT SET prix = 500; dans une table de 80 produits. Combien de lignes modifiées ?",
      format: { kind: 'nombre', attendu: '80' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-where', contexte: 'prix' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['sans-where'] }],
      retourJuste: 'Oui : toutes.',
      retourFaux: 'Sans WHERE : les 80.',
    },

    // ─── Transferts ───
    {
      id: 't-where',
      enonce: "Un caissier veut annuler la vente n° 57 et tape DELETE FROM VENTE;. Que se passe-t-il ?",
      format: { kind: 'choix', choix: ['Toutes les ventes sont supprimées', 'Seule la vente 57 disparaît', 'La dernière vente disparaît', 'Rien : il manque un numéro'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-where', contexte: 'caisse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-where'] }, { si: { choix: 2 }, hypotheses: ['sans-where'] }],
      retourJuste: 'Oui : il fallait WHERE num_vente = 57.',
      retourFaux: 'Sans WHERE : toutes les ventes.',
    },
    {
      id: 't-insert',
      enonce: "Table MEDICAMENT(code, libelle, prix). Quelle requête est correcte pour ajouter le paracétamol (code P01, prix 300) ?",
      format: { kind: 'choix', choix: ["INSERT INTO MEDICAMENT (code, libelle, prix) VALUES ('P01', 'Paracétamol', 300);", "INSERT INTO MEDICAMENT (code, libelle, prix) VALUES ('Paracétamol', 'P01', 300);", "INSERT INTO MEDICAMENT (code, libelle, prix) VALUES (300, 'P01', 'Paracétamol');", "UPDATE MEDICAMENT SET code = 'P01';"], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inserer', contexte: 'pharmacie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-valeurs'] }, { si: { choix: 2 }, hypotheses: ['ordre-valeurs'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Même ordre que les colonnes : code, libellé, prix.',
    },

    // ─── Sondes ───
    {
      id: 's-where',
      enonce: 'Sans WHERE, un DELETE supprime :',
      format: { kind: 'choix', choix: ['toutes les lignes', 'une seule ligne'], bonne: 0 },
      sonde: { hypothese: 'sans-where', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Toutes.',
    },
    {
      id: 's-insert',
      enonce: 'Dans INSERT, la 2ᵉ valeur va dans :',
      format: { kind: 'choix', choix: ['la 2ᵉ colonne citée', 'n’importe quelle colonne de même type'], bonne: 0 },
      sonde: { hypothese: 'ordre-valeurs', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La 2ᵉ colonne citée.',
    },

    // ─── Appui ───
    {
      id: 'r-filtre',
      appui: 'raisonnement',
      enonce: 'Le rôle de WHERE dans DELETE est de :',
      format: { kind: 'choix', choix: ['choisir les lignes à supprimer', 'choisir la table', 'trier les lignes'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-where'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La table est donnée par FROM.' },
        { si: { choix: 2 }, texte: 'Le tri se fait avec ORDER BY, dans SELECT.' },
      ],
      retourJuste: 'Exact : sans WHERE, aucune ligne n’est exclue.',
      retourFaux: 'Choisir les lignes.',
    },
    {
      id: 'g-aucune',
      appui: 'guidage',
      enonce: 'Sans WHERE, combien de lignes sont exclues de la suppression ?',
      format: { kind: 'nombre', attendu: '0' },
      diagnostics: [{ si: { valeur: '349' }, hypotheses: ['sans-where'] }],
      pourquoiFaux: [{ si: { valeur: '349' }, texte: 'Aucune condition n’exclut de lignes.' }],
      retourJuste: 'Exact : les 350 sont supprimées, il en reste 0.',
      retourFaux: 'Aucune : il reste 0 ligne.',
    },
  ],
};

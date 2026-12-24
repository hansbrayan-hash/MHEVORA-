import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Merise, sous-chapitre « modèle logique des données (MLD) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : entités, identifiants et cardinalités du MCD (séance précédente).
 */

export const SEANCE_INFO_MERISE_MLD: Seance = {
  id: 'seance-info-merise-mld',
  titre: 'Passage au modèle logique (MLD)',
  subjectId: 'informatique',
  objectif: 'Traduire un MCD en MLD : chaque entité devient une table et son identifiant la clé primaire ; une association 1,1 — x,n fait migrer une clé étrangère côté 1,1 ; une association n–n devient une table. Énoncer l’intégrité référentielle.',
  objectifs: [
    'Transformer une entité en table avec sa clé primaire.',
    'Placer la clé étrangère d’une association 1,1 — x,n.',
    'Transformer une association n–n en table.',
    'Énoncer l’intégrité référentielle.',
  ],
  chapterId: 'merise',
  notions: ['mcd'],
  competencyId: 'info.merise.mcd',
  sousChapitre: 'informatique/merise/modele-logique-donnees',
  review: 'pending',
  variantes: {
    'q-table': ['v-table'],
    'q-etrangere': ['v-etrangere'],
    'q-nn': ['v-nn'],
    'q-integrite': ['v-integrite'],
  },
  limite: 'Règles de passage des associations binaires ; la normalisation n’est pas traitée. Notation : # devant une clé étrangère.',

  deroule: [
    { kind: 'explication', id: 'e-tables' },
    { kind: 'question', id: 'q-table' },
    { kind: 'question', id: 'q-etrangere' },
    { kind: 'explication', id: 'e-nn' },
    { kind: 'question', id: 'q-nn' },
    { kind: 'question', id: 'q-integrite' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-tables',
      titre: 'Des entités aux tables',
      approches: [
        {
          titre: 'Clé primaire, clé étrangère',
          texte: 'Tu sais construire un MCD. Le MLD le traduit en TABLES :\n• chaque ENTITÉ devient une table ; son IDENTIFIANT devient la CLÉ PRIMAIRE (unique, jamais vide) ;\n• association de type 1,1 — x,n : la clé primaire de l’entité côté n MIGRE comme CLÉ ÉTRANGÈRE (notée #) dans la table côté 1,1.\n\nÉLÈVE (1,1) — APPARTENIR — (1,n) CLASSE donne :\nCLASSE(code_classe, libellé)\nÉLÈVE(matricule, nom, prénom, #code_classe).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Chaque élève a UNE classe : on écrit le code de sa classe sur sa ligne. On ne pourrait pas écrire tous les élèves sur la ligne de la classe.',
        },
      ],
      exemple: { enonce: 'COMMANDE (1,1) — PASSER — (0,n) CLIENT.', etapes: ['Côté 1,1 : COMMANDE.', 'COMMANDE(num_cde, date, #num_client).'] },
    },
    {
      id: 'e-nn',
      titre: 'Associations n–n et intégrité',
      approches: [
        {
          titre: 'Une nouvelle table',
          texte: 'Tu sais placer une clé étrangère. Si l’association a n des DEUX côtés (x,n — x,n), aucune table ne peut porter une seule valeur : l’association devient une TABLE, dont la clé primaire est composée des clés des entités liées, et qui reçoit les propriétés de l’association.\nÉLÈVE (0,n) — OBTENIR (note) — (0,n) MATIÈRE donne OBTENIR(#matricule, #code_matière, note).\n\nINTÉGRITÉ RÉFÉRENTIELLE : une clé étrangère doit toujours correspondre à une valeur EXISTANTE de la clé primaire référencée.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un élève a plusieurs notes, une matière aussi : on crée une table des notes, une ligne par couple (élève, matière).',
        },
      ],
      exemple: { enonce: 'ÉLÈVE(…, #code_classe) avec code_classe = « TC9 » inexistant dans CLASSE.', etapes: ['Viole l’intégrité référentielle.', 'Refusé par le SGBD.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Entité → table ; identifiant → clé primaire.\n1,1 — x,n : clé étrangère (#) côté 1,1.\nx,n — x,n : nouvelle table, clé composée des deux clés, avec les propriétés de l’association.\nUne clé étrangère référence une valeur qui existe.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Cherche le côté 1,1 : c’est là que va la clé étrangère. Pas de 1,1 ? Nouvelle table.',
        },
      ],
      exemple: { enonce: 'MCD du lycée : ÉLÈVE, CLASSE, MATIÈRE, OBTENIR.', etapes: ['Quatre tables : CLASSE, ÉLÈVE(#code_classe), MATIÈRE, OBTENIR(#matricule, #code_matière, note).'] },
    },
    {
      id: 'x-etrangere',
      titre: 'La clé va du côté 1,1',
      approches: [
        {
          titre: 'Une seule valeur par ligne',
          texte: 'Une cellule d’une table ne contient qu’UNE valeur. Côté 1,1, chaque ligne est liée à exactement une occurrence de l’autre entité : on peut y écrire sa clé. Côté n, une ligne serait liée à plusieurs occurrences : impossible de les écrire dans une seule cellule. Mettre #matricule dans CLASSE serait donc faux.',
        },
        {
          titre: 'Repère',
          texte: 'Clé étrangère = chez celui qui n’a qu’un seul partenaire (1,1).',
        },
      ],
      exemple: { enonce: 'PATIENT (1,1) — SUIVRE — (1,n) MÉDECIN.', etapes: ['PATIENT(…, #num_médecin).'] },
    },
    {
      id: 'x-nn',
      titre: 'n des deux côtés : une table',
      approches: [
        {
          titre: 'Ni d’un côté ni de l’autre',
          texte: 'Avec n des deux côtés, chaque élève a plusieurs matières ET chaque matière plusieurs élèves. Mettre #code_matière dans ÉLÈVE ne permettrait qu’une matière par élève. On crée donc une table d’association ; sa clé primaire est le COUPLE des deux clés, et la propriété portée (la note) y trouve sa place.',
        },
        {
          titre: 'Repère',
          texte: 'Pas de 1,1 ⇒ nouvelle table.',
        },
      ],
      exemple: { enonce: 'ENSEIGNANT (1,n) — ENSEIGNER — (1,n) CLASSE.', etapes: ['ENSEIGNER(#matricule_ens, #code_classe).'] },
    },
  ],

  hypotheses: [
    { id: 'etrangere-cote', erreurId: 'informatique.merise.cle-etrangere-cote', libelle: 'tu as peut-être placé la clé étrangère du côté n au lieu du côté 1,1', sondes: ['s-etrangere'], explication: 'x-etrangere', transferts: ['t-etrangere'] },
    { id: 'nn-oubli', erreurId: 'informatique.merise.association-nn', libelle: 'tu as peut-être oublié qu’une association n–n devient une table', sondes: ['s-nn'], explication: 'x-nn', transferts: ['t-nn'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-table',
      accompagnement: { nouveauxCas: ['v-etrangere', 'v-table'] },
      enonce: 'Entité CLASSE (code_classe, libellé), identifiant code_classe. Que devient-elle dans le MLD ?',
      format: { kind: 'choix', choix: ['Une table CLASSE de clé primaire code_classe', 'Une clé étrangère dans ÉLÈVE seulement', 'Une colonne de la table ÉLÈVE', 'Rien : seules les associations comptent'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'entite-table', contexte: 'classe' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’entité elle-même devient une table ; sa clé pourra migrer ailleurs.' },
        { si: { choix: 2 }, texte: 'Une entité a sa propre table.' },
        { si: { choix: 3 }, texte: 'Chaque entité devient une table.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Entité → table ; identifiant → clé primaire.',
    },
    {
      id: 'q-etrangere',
      accompagnement: { raisonnement: 'r-une-valeur', guidage: ['g-cote'], nouveauxCas: ['v-nn', 'v-etrangere'] },
      enonce: 'ÉLÈVE (1,1) — APPARTENIR — (1,n) CLASSE. Quelle table du MLD est juste ?',
      format: { kind: 'choix', choix: ['ÉLÈVE(matricule, nom, prénom, #code_classe)', 'CLASSE(code_classe, libellé, #matricule)', 'APPARTENIR(#matricule, #code_classe)', 'ÉLÈVE(matricule, nom, prénom, code_classe, libellé)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'cle-etrangere', contexte: 'appartenir' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etrangere-cote'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une classe a plusieurs élèves : on ne peut pas écrire tous leurs matricules dans une seule cellule.' },
        { si: { choix: 2 }, texte: 'Une table d’association n’est nécessaire que pour n des deux côtés.' },
        { si: { choix: 3 }, texte: 'Le libellé appartient à CLASSE ; on ne garde que la clé étrangère.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Côté 1,1 (ÉLÈVE) : #code_classe.',
    },
    {
      id: 'q-nn',
      accompagnement: { nouveauxCas: ['v-integrite', 'v-nn'] },
      enonce: 'ÉLÈVE (0,n) — OBTENIR (note) — (0,n) MATIÈRE. Comment traduire OBTENIR ?',
      format: { kind: 'choix', choix: ['OBTENIR(#matricule, #code_matière, note)', '#code_matière dans ÉLÈVE', '#matricule dans MATIÈRE', 'note dans ÉLÈVE'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'association-nn', contexte: 'notes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nn-oubli'] }, { si: { choix: 2 }, hypotheses: ['nn-oubli'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un élève a plusieurs matières : une seule cellule ne suffit pas.' },
        { si: { choix: 2 }, texte: 'Une matière a plusieurs élèves : même problème.' },
        { si: { choix: 3 }, texte: 'Une note dépend de l’élève ET de la matière.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'n–n : nouvelle table avec les deux clés et la note.',
    },
    {
      id: 'q-integrite',
      accompagnement: { nouveauxCas: ['v-table', 'v-integrite'] },
      enonce: 'Que garantit l’intégrité référentielle ?',
      format: { kind: 'choix', choix: ['Une clé étrangère correspond toujours à une clé primaire existante', 'Deux lignes n’ont jamais le même nom', 'Les tables sont triées', 'Les mots de passe sont chiffrés'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'integrite', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’unicité concerne la clé primaire, pas les noms.' },
        { si: { choix: 2 }, texte: 'L’ordre des lignes n’est pas concerné.' },
        { si: { choix: 3 }, texte: 'C’est une question de sécurité, pas de liens entre tables.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Pas de clé étrangère « orpheline ».',
    },

    // ─── Variantes ───
    {
      id: 'v-table',
      accompagnement: { nouveauxCas: ['v-etrangere', 'v-nn'] },
      enonce: 'Une clé primaire doit être :',
      format: { kind: 'choix', choix: ['unique et jamais vide', 'un nombre pair', 'un texte', 'modifiée chaque année'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'entite-table', contexte: 'cle-primaire' } },
      retourJuste: 'Oui.',
      retourFaux: 'Unique et jamais vide.',
    },
    {
      id: 'v-etrangere',
      accompagnement: { nouveauxCas: ['v-nn', 'v-integrite'] },
      enonce: 'COMMANDE (1,1) — PASSER — (0,n) CLIENT. Où placer la clé étrangère ?',
      format: { kind: 'choix', choix: ['#num_client dans COMMANDE', '#num_cde dans CLIENT', 'Dans une table PASSER', 'Nulle part'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'cle-etrangere', contexte: 'commande' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etrangere-cote'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Côté 1,1 : COMMANDE.',
    },
    {
      id: 'v-nn',
      accompagnement: { nouveauxCas: ['v-integrite', 'v-table'] },
      enonce: 'ENSEIGNANT (1,n) — ENSEIGNER — (1,n) CLASSE. Combien de tables au total ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'association-nn', contexte: 'compter' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['nn-oubli'] }],
      retourJuste: 'Oui : ENSEIGNANT, CLASSE, ENSEIGNER.',
      retourFaux: 'Deux entités + une table d’association : 3.',
    },
    {
      id: 'v-integrite',
      accompagnement: { nouveauxCas: ['v-table', 'v-etrangere'] },
      enonce: 'On saisit un élève avec #code_classe = « TC9 », alors que CLASSE ne contient pas TC9. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['Refus : intégrité référentielle violée', 'Accepté sans problème', 'La classe TC9 est créée seule', 'L’élève devient clé primaire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'integrite', contexte: 'saisie' } },
      retourJuste: 'Oui.',
      retourFaux: 'La clé étrangère doit exister : refus.',
    },

    // ─── Transferts ───
    {
      id: 't-etrangere',
      enonce: 'Hôpital : PATIENT (1,1) — OCCUPER — (0,n) LIT. Quelle table est juste ?',
      format: { kind: 'choix', choix: ['PATIENT(num_patient, nom, #num_lit)', 'LIT(num_lit, service, #num_patient)', 'OCCUPER(#num_patient, #num_lit)', 'PATIENT(num_patient, nom, num_lit, service)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'cle-etrangere', contexte: 'hopital' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etrangere-cote'] }, { si: { choix: 2 }, hypotheses: ['nn-oubli'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Côté 1,1 (PATIENT) : #num_lit.',
    },
    {
      id: 't-nn',
      enonce: 'Boutique : COMMANDE (1,n) — CONTENIR (quantité) — (0,n) PRODUIT. Comment traduire CONTENIR ?',
      format: { kind: 'choix', choix: ['CONTENIR(#num_cde, #code_produit, quantité)', '#code_produit dans COMMANDE', '#num_cde dans PRODUIT', 'quantité dans PRODUIT'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'association-nn', contexte: 'boutique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nn-oubli'] }, { si: { choix: 2 }, hypotheses: ['nn-oubli'] }],
      retourJuste: 'Oui.',
      retourFaux: 'n des deux côtés : table CONTENIR.',
    },

    // ─── Sondes ───
    {
      id: 's-etrangere',
      enonce: 'Dans une association 1,1 — x,n, la clé étrangère va :',
      format: { kind: 'choix', choix: ['côté 1,1', 'côté n'], bonne: 0 },
      sonde: { hypothese: 'etrangere-cote', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Côté 1,1.',
    },
    {
      id: 's-nn',
      enonce: 'Une association avec n des deux côtés devient :',
      format: { kind: 'choix', choix: ['une table', 'une clé étrangère'], bonne: 0 },
      sonde: { hypothese: 'nn-oubli', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une table.',
    },

    // ─── Appui ───
    {
      id: 'r-une-valeur',
      appui: 'raisonnement',
      enonce: 'Une cellule de la table CLASSE peut-elle contenir les matricules de 40 élèves ?',
      format: { kind: 'choix', choix: ['Non : une seule valeur par cellule', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etrangere-cote'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Chaque cellule d’une table contient une seule valeur.' }],
      retourJuste: 'Exact : la clé va donc chez l’élève.',
      retourFaux: 'Non : une seule valeur.',
    },
    {
      id: 'g-cote',
      appui: 'guidage',
      enonce: 'Quel côté porte la cardinalité 1,1 ?',
      format: { kind: 'choix', choix: ['ÉLÈVE', 'CLASSE'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etrangere-cote'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'CLASSE porte 1,n.' }],
      retourJuste: 'Exact : #code_classe va dans ÉLÈVE.',
      retourFaux: 'ÉLÈVE.',
    },
  ],
};

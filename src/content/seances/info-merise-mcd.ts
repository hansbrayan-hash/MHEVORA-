import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Merise, sous-chapitre « modèle conceptuel des données (MCD) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le dictionnaire des données (séance précédente).
 */

export const SEANCE_INFO_MERISE_MCD: Seance = {
  id: 'seance-info-merise-mcd',
  titre: 'Modèle conceptuel des données (MCD)',
  subjectId: 'informatique',
  objectif: 'Construire un MCD : regrouper les données en entités avec un identifiant, relier les entités par des associations nommées par un verbe, et écrire les cardinalités (min, max) de chaque côté.',
  objectifs: [
    'Reconnaître entité, propriété et identifiant.',
    'Nommer une association par un verbe.',
    'Lire une cardinalité (min, max).',
    'Trouver les cardinalités d’une règle de gestion.',
  ],
  chapterId: 'merise',
  notions: ['mcd'],
  competencyId: 'info.merise.mcd',
  sousChapitre: 'informatique/merise/modele-conceptuel-donnees',
  review: 'pending',
  variantes: {
    'q-identifiant': ['v-identifiant'],
    'q-classer': ['v-classer'],
    'q-cardinalite': ['v-cardinalite'],
    'q-lecture': ['v-lecture'],
  },
  limite: 'Associations binaires ; les associations réflexives et ternaires ne sont pas traitées.',

  deroule: [
    { kind: 'explication', id: 'e-entites' },
    { kind: 'question', id: 'q-identifiant' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-cardinalites' },
    { kind: 'question', id: 'q-cardinalite' },
    { kind: 'question', id: 'q-lecture' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-entites',
      titre: 'Entités et associations',
      approches: [
        {
          titre: 'Regrouper et relier',
          texte: 'Tu as recensé les données dans le dictionnaire. Le MCD les regroupe :\n• une ENTITÉ est un objet de l’organisation décrit par des PROPRIÉTÉS : ÉLÈVE (matricule, nom, prénom, date_naissance) ;\n• l’IDENTIFIANT (souligné) est la propriété qui distingue chaque occurrence : le matricule (deux élèves peuvent avoir le même nom, jamais le même matricule).\n\nUne ASSOCIATION relie des entités et se nomme par un VERBE : un élève APPARTIENT à une classe. Elle peut porter des propriétés : la note dans OBTENIR, entre ÉLÈVE et MATIÈRE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Entité : un nom commun (ÉLÈVE, CLASSE). Association : un verbe (APPARTENIR). Identifiant : ce qui ne se répète jamais.',
        },
      ],
      exemple: { enonce: 'Identifiant de LIVRE (code, titre, auteur) ?', etapes: ['Deux livres peuvent avoir le même titre.', 'Identifiant : code.'] },
    },
    {
      id: 'e-cardinalites',
      titre: 'Les cardinalités',
      approches: [
        {
          titre: 'Combien de fois, au minimum et au maximum',
          texte: 'Tu sais relier deux entités. De chaque côté de l’association on écrit une CARDINALITÉ (min, max) : combien de fois UNE occurrence de cette entité participe à l’association. Valeurs usuelles : 0,1 ; 1,1 ; 0,n ; 1,n.\n\nRègle : « un élève appartient à une seule classe ; une classe compte au moins un élève ».\n• Côté ÉLÈVE : on se demande « UN élève appartient à combien de classes ? » → au moins 1, au plus 1 : 1,1.\n• Côté CLASSE : « UNE classe contient combien d’élèves ? » → au moins 1, plusieurs : 1,n.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On écrit la cardinalité à côté de l’entité dont on parle : ÉLÈVE (1,1) — APPARTENIR — (1,n) CLASSE.',
        },
      ],
      exemple: { enonce: 'Un client passe 0 ou plusieurs commandes.', etapes: ['Côté CLIENT : 0,n.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Entité (nom) + propriétés ; identifiant souligné, unique.\nAssociation : verbe, peut porter des propriétés.\nCardinalité (min, max) écrite près de l’entité : « une occurrence de cette entité participe combien de fois ? ».',
        },
        {
          titre: 'Se vérifier',
          texte: 'Relis chaque cardinalité à voix haute : « un élève appartient à au moins 1 et au plus 1 classe ».',
        },
      ],
      exemple: { enonce: 'Un médecin soigne au moins un patient ; un patient est suivi par un seul médecin.', etapes: ['MÉDECIN (1,n) — SOIGNER — (1,1) PATIENT.'] },
    },
    {
      id: 'x-cardinalite',
      titre: 'De quel côté écrire ?',
      approches: [
        {
          titre: 'Partir d’une seule occurrence',
          texte: 'La cardinalité placée près d’ÉLÈVE répond à la question « UN élève participe combien de fois ? ». L’erreur classique est de l’écrire de l’autre côté, comme si l’on lisait « une classe a 1,n élèves » près d’ÉLÈVE. Pour chaque côté, on part toujours d’UNE occurrence de l’entité qui est à côté.',
        },
        {
          titre: 'Repère',
          texte: 'Près de X : « un X … combien de Y ? ».',
        },
      ],
      exemple: { enonce: 'Côté CLASSE de APPARTENIR.', etapes: ['« Une classe contient combien d’élèves ? »', '1,n.'] },
    },
    {
      id: 'x-identifiant',
      titre: 'Un identifiant ne se répète jamais',
      approches: [
        {
          titre: 'Unique pour chaque occurrence',
          texte: 'Le nom, la ville ou la date de naissance peuvent être partagés par plusieurs occurrences : ils ne peuvent pas identifier. L’identifiant est une propriété garantie unique, souvent un code ou un numéro (matricule, numéro de compte, code produit).',
        },
        {
          titre: 'Repère',
          texte: 'Deux occurrences peuvent-elles avoir la même valeur ? Si oui, ce n’est pas un identifiant.',
        },
      ],
      exemple: { enonce: 'CLIENT (num_client, nom, téléphone).', etapes: ['num_client.'] },
    },
  ],

  hypotheses: [
    { id: 'cote-inverse', erreurId: 'informatique.merise.cardinalite-cote', libelle: 'tu as peut-être écrit la cardinalité du mauvais côté de l’association', sondes: ['s-cardinalite'], explication: 'x-cardinalite', transferts: ['t-cardinalite'] },
    { id: 'identifiant-non-unique', erreurId: 'informatique.merise.identifiant', libelle: 'tu as peut-être choisi comme identifiant une propriété qui peut se répéter', sondes: ['s-identifiant'], explication: 'x-identifiant', transferts: ['t-identifiant'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-identifiant',
      accompagnement: { nouveauxCas: ['v-classer', 'v-identifiant'] },
      enonce: 'Entité ÉLÈVE (matricule, nom, prénom, date_naissance). Quel est l’identifiant ?',
      format: { kind: 'choix', choix: ['matricule', 'nom', 'prénom', 'date_naissance'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifiant', contexte: 'eleve' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['identifiant-non-unique'] }, { si: { choix: 3 }, hypotheses: ['identifiant-non-unique'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux élèves peuvent porter le même nom.' },
        { si: { choix: 2 }, texte: 'Un prénom se répète souvent.' },
        { si: { choix: 3 }, texte: 'Des élèves peuvent naître le même jour.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Le matricule est unique.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-cardinalite', 'v-classer'] },
      enonce: 'Classe chaque élément du MCD d’un lycée.',
      format: {
        kind: 'classement',
        elements: ['CLASSE', 'APPARTENIR', 'nom', 'ENSEIGNANT', 'ENSEIGNER'],
        categories: [{ id: 'entite', label: 'Entité' }, { id: 'association', label: 'Association' }, { id: 'propriete', label: 'Propriété' }],
        attendu: ['entite', 'association', 'propriete', 'entite', 'association'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'elements-mcd', contexte: 'lycee' } },
      pourquoiFaux: [
        { si: { element: 1, categorie: 'entite' }, texte: 'APPARTENIR est un verbe : association.' },
        { si: { element: 2, categorie: 'entite' }, texte: 'nom décrit une entité : propriété.' },
        { si: { element: 4, categorie: 'entite' }, texte: 'ENSEIGNER est un verbe : association.' },
        { si: { element: 0, categorie: 'association' }, texte: 'CLASSE est un nom d’objet : entité.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Noms d’objets : entités ; verbes : associations ; caractéristiques : propriétés.',
    },
    {
      id: 'q-cardinalite',
      accompagnement: { raisonnement: 'r-un-eleve', guidage: ['g-max'], nouveauxCas: ['v-lecture', 'v-cardinalite'] },
      enonce: 'Règle : « un élève appartient à une seule classe ; une classe compte au moins un élève ». Quelle cardinalité écrire côté ÉLÈVE ?',
      format: { kind: 'choix', choix: ['1,1', '1,n', '0,n', '0,1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-cardinalite', contexte: 'appartenir' } },
      indice: 'Pars d’UN élève : à combien de classes appartient-il, au minimum et au maximum ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '1,n est la cardinalité côté CLASSE (une classe, plusieurs élèves).' },
        { si: { choix: 2 }, texte: 'Un élève appartient forcément à une classe : minimum 1.' },
        { si: { choix: 3 }, texte: 'Le minimum est 1, pas 0.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un élève : au moins 1, au plus 1 classe : 1,1.',
    },
    {
      id: 'q-lecture',
      accompagnement: { nouveauxCas: ['v-identifiant', 'v-lecture'] },
      enonce: 'CLIENT (0,n) — PASSER — (1,1) COMMANDE. Que signifie 0,n côté CLIENT ?',
      format: { kind: 'choix', choix: ['Un client passe aucune ou plusieurs commandes', 'Une commande est passée par plusieurs clients', 'Un client passe exactement une commande', 'Une commande peut n’avoir aucun client'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-cardinalite', contexte: 'commandes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote-inverse'] }, { si: { choix: 3 }, hypotheses: ['cote-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La cardinalité près de CLIENT parle d’UN client, pas d’une commande.' },
        { si: { choix: 2 }, texte: '0,n : au minimum 0, au maximum plusieurs.' },
        { si: { choix: 3 }, texte: 'Côté COMMANDE, c’est 1,1 : toute commande a un client.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un client : 0 à plusieurs commandes.',
    },

    // ─── Variantes ───
    {
      id: 'v-identifiant',
      accompagnement: { nouveauxCas: ['v-classer', 'v-cardinalite'] },
      enonce: 'Entité PRODUIT (code_produit, libellé, prix). Identifiant ?',
      format: { kind: 'choix', choix: ['code_produit', 'libellé', 'prix', 'libellé et prix'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifiant', contexte: 'produit' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['identifiant-non-unique'] }],
      retourJuste: 'Oui.',
      retourFaux: 'code_produit.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-cardinalite', 'v-lecture'] },
      enonce: 'Dans ÉLÈVE — OBTENIR (note) — MATIÈRE, la propriété « note » appartient à :',
      format: { kind: 'choix', choix: ['l’association OBTENIR', 'l’entité ÉLÈVE', 'l’entité MATIÈRE', 'aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'elements-mcd', contexte: 'note' } },
      retourJuste: 'Oui : elle dépend à la fois de l’élève et de la matière.',
      retourFaux: 'À l’association : une note dépend de l’élève ET de la matière.',
    },
    {
      id: 'v-cardinalite',
      accompagnement: { nouveauxCas: ['v-lecture', 'v-identifiant'] },
      enonce: '« Un enseignant enseigne au moins une matière, et peut en enseigner plusieurs. » Cardinalité côté ENSEIGNANT ?',
      format: { kind: 'choix', choix: ['1,n', '1,1', '0,1', '0,n'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-cardinalite', contexte: 'enseigner' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Au moins 1, plusieurs : 1,n.',
    },
    {
      id: 'v-lecture',
      accompagnement: { nouveauxCas: ['v-identifiant', 'v-classer'] },
      enonce: 'Dans une cardinalité (min, max), le premier nombre indique :',
      format: { kind: 'choix', choix: ['le minimum', 'le maximum', 'le total', 'l’identifiant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-cardinalite', contexte: 'notation' } },
      retourJuste: 'Oui.',
      retourFaux: '(min, max).',
    },

    // ─── Transferts ───
    {
      id: 't-cardinalite',
      enonce: 'Bibliothèque : « un livre est emprunté par 0 ou plusieurs lecteurs dans l’année ; un lecteur emprunte au moins un livre ». Cardinalité côté LECTEUR ?',
      format: { kind: 'choix', choix: ['1,n', '0,n', '1,1', '0,1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-cardinalite', contexte: 'bibliotheque' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un lecteur : au moins 1 livre, plusieurs possibles : 1,n.',
    },
    {
      id: 't-identifiant',
      enonce: 'Pour l’entité ABONNÉ d’un opérateur téléphonique (num_abonné, nom, quartier), un stagiaire propose « nom » comme identifiant. Bon choix ?',
      format: { kind: 'choix', choix: ['Non : deux abonnés peuvent avoir le même nom', 'Oui : chaque nom est différent', 'Oui : le nom est plus lisible', 'Non : il faut le quartier'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifiant', contexte: 'operateur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['identifiant-non-unique'] }, { si: { choix: 3 }, hypotheses: ['identifiant-non-unique'] }],
      retourJuste: 'Oui : num_abonné.',
      retourFaux: 'Le nom se répète : num_abonné.',
    },

    // ─── Sondes ───
    {
      id: 's-cardinalite',
      enonce: 'La cardinalité écrite près d’ÉLÈVE répond à la question :',
      format: { kind: 'choix', choix: ['« un élève … combien de fois ? »', '« une classe … combien d’élèves ? »'], bonne: 0 },
      sonde: { hypothese: 'cote-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '« Un élève … ».',
    },
    {
      id: 's-identifiant',
      enonce: 'Un identifiant peut-il avoir la même valeur pour deux occurrences ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'identifiant-non-unique', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non, jamais.',
    },

    // ─── Appui ───
    {
      id: 'r-un-eleve',
      appui: 'raisonnement',
      enonce: 'Côté ÉLÈVE, de qui parle-t-on ?',
      format: { kind: 'choix', choix: ['D’un seul élève', 'D’une seule classe'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La cardinalité près d’ÉLÈVE part toujours d’UN élève.' }],
      retourJuste: 'Exact.',
      retourFaux: 'D’un seul élève.',
    },
    {
      id: 'g-max',
      appui: 'guidage',
      enonce: 'Un élève peut-il appartenir à deux classes à la fois ?',
      format: { kind: 'choix', choix: ['Non : maximum 1', 'Oui : maximum n'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La règle dit « une seule classe ».' }],
      retourJuste: 'Exact : minimum 1, maximum 1, donc 1,1.',
      retourFaux: 'Non : 1,1.',
    },
  ],
};

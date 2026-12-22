import type { TypageChapitre } from './types';

/**
 * TYPE DE SAVOIR DE CHAQUE SOUS-CHAPITRE — décisions d'analyste MHÉVORA (étape 3, phase A).
 *
 * - Clé : « matière/chapitre » (identifiants du référentiel, inchangés).
 * - Chaque chapitre a un type par défaut. Les exceptions sont listées par sous-chapitre (slug), avec leur justification.
 * - Le type décide du déroulé d'apprentissage proposé (src/content/parcours/methodes.ts). Il ne change rien au
 *   programme, aux contenus ni aux identifiants.
 * - Le type est choisi d'après ce que l'élève doit savoir FAIRE avec le sous-chapitre. Un rattachement voisin ne suffit pas.
 * - Les chapitres sans sous-chapitre détaillé (informatique/web, philosophie/connaissance) ne sont pas typés :
 *   rien n'est inventé pour eux.
 * - Les 5 matières sans référentiel seront typées quand leurs sous-chapitres seront enregistrés. Les tests
 *   l'imposeront automatiquement : tout sous-chapitre du référentiel doit avoir un type.
 */
export const TYPAGE: Record<string, TypageChapitre> = {
  // ─── Mathématiques ───────────────────────────────────────────────────────────
  'maths/arithmetique': {
    type: 'concept-mathematique',
    justification: 'Notions et théorèmes de divisibilité, à comprendre puis utiliser dans des exercices.',
    exceptions: {
      'systemes-numeration': { type: 'technique-calcul', justification: 'Savoir convertir d’une base à une autre : une procédure.' },
      'pgcd-ppcm': { type: 'technique-calcul', justification: 'L’algorithme d’Euclide est une procédure à exécuter.' },
      'equations-diophantiennes': { type: 'technique-calcul', justification: 'Méthode de résolution en étapes fixes (solution particulière, Gauss, solution générale).' },
    },
  },
  'maths/complexes': {
    type: 'concept-mathematique',
    justification: 'Nouvelles notions (forme, module, argument) à comprendre et relier entre elles.',
    exceptions: {
      'formules-moivre-euler': { type: 'technique-calcul', justification: 'La linéarisation est une procédure de calcul.' },
      'equations-c': { type: 'technique-calcul', justification: 'Méthodes de résolution (discriminant, racines) à appliquer.' },
      'ecriture-complexe-transformations-planes': { type: 'objet-geometrique', justification: 'Il faut relier une écriture complexe à une transformation que l’on voit.' },
    },
  },
  'maths/espaces-vectoriels': {
    type: 'concept-mathematique',
    justification: 'Structures abstraites définies par des axiomes, à comprendre avant d’être utilisées.',
  },
  'maths/limites': {
    type: 'concept-mathematique',
    justification: 'Limite et continuité sont des notions à comprendre (intuition graphique puis définition).',
    exceptions: {
      'formes-indeterminees': { type: 'technique-calcul', justification: 'Lever une forme indéterminée relève de techniques (factorisation, conjugué).' },
    },
  },
  'maths/derivation': {
    type: 'concept-mathematique',
    justification: 'Le nombre dérivé et les théorèmes de la dérivation sont des notions à comprendre puis exploiter.',
    exceptions: {
      'representation-graphique': { type: 'technique-calcul', justification: 'L’étude complète d’une fonction suit une procédure fixe (dérivée, signe, variations, tracé).' },
    },
  },
  'maths/log-exp': {
    type: 'concept-mathematique',
    justification: 'Nouvelles fonctions définies par leurs propriétés, à comprendre puis exploiter.',
  },
  'maths/suites': {
    type: 'concept-mathematique',
    justification: 'Notions de suite, de monotonie et de convergence à comprendre puis exploiter.',
    exceptions: {
      'raisonnement-recurrence': { type: 'raisonnement-preuve', justification: 'C’est un mode de démonstration : la rédaction de la preuve est l’objet même de l’apprentissage.' },
    },
  },
  'maths/integrales': {
    type: 'concept-mathematique',
    justification: 'Primitive et intégrale sont des notions, avec leurs propriétés (Chasles, linéarité, moyenne).',
    exceptions: {
      'integration-parties': { type: 'technique-calcul', justification: 'Technique de calcul à appliquer selon un schéma fixe.' },
      'changement-variable-affine': { type: 'technique-calcul', justification: 'Technique de calcul à appliquer selon un schéma fixe.' },
      'calcul-aires-volumes': { type: 'technique-calcul', justification: 'Application de l’intégrale selon une méthode (découpage, formule, unités).' },
    },
  },
  'maths/equa-diff': {
    type: 'technique-calcul',
    justification: 'En Terminale, on résout des équations de forme connue avec des méthodes fixes.',
  },
  'maths/statistiques': {
    type: 'technique-calcul',
    justification: 'Calculs normalisés sur une série double (point moyen, covariance, corrélation, droite des moindres carrés).',
    exceptions: {
      'nuage-points': { type: 'exploitation-donnees', justification: 'Représenter et lire une série de données, sans calcul nouveau.' },
    },
  },
  'maths/probabilites': {
    type: 'concept-mathematique',
    justification: 'Notions de probabilité (conditionnement, indépendance, loi) à comprendre pour modéliser.',
  },
  'maths/graphes': {
    type: 'concept-mathematique',
    justification: 'Vocabulaire et propriétés des graphes à comprendre.',
    exceptions: {
      'graphes-ponderes-plus-court-chemin': { type: 'algorithme-programmation', justification: 'L’algorithme de Dijkstra s’apprend en suivant son exécution pas à pas.' },
    },
  },
  'maths/barycentres': {
    type: 'objet-geometrique',
    justification: 'Points et lignes de niveau à construire et caractériser.',
    exceptions: {
      'reduction-sommes-ponderees': { type: 'technique-calcul', justification: 'Réduire une somme vectorielle ou scalaire est une technique de calcul.' },
    },
  },
  'maths/similitudes': {
    type: 'objet-geometrique',
    justification: 'Transformations du plan à voir, reconnaître et caractériser.',
  },
  'maths/coniques': {
    type: 'objet-geometrique',
    justification: 'Courbes à définir, tracer et caractériser.',
  },
  'maths/geometrie-espace': {
    type: 'objet-geometrique',
    justification: 'Géométrie de l’espace : il faut voir les objets en trois dimensions.',
  },
  'maths/isometries-espace': {
    type: 'objet-geometrique',
    justification: 'Transformations de l’espace à voir et caractériser.',
  },

  // ─── Physique ────────────────────────────────────────────────────────────────
  'physique/mesures': {
    type: 'demarche-experimentale',
    justification: 'Unités, erreurs et incertitudes servent à mesurer et à juger un résultat expérimental.',
  },
  'physique/champs': { type: 'loi-modele-physique', justification: 'Champs et forces décrits par des lois.' },
  'physique/newton': { type: 'loi-modele-physique', justification: 'Cadre de description et lois de la mécanique.' },
  'physique/cinematique': { type: 'loi-modele-physique', justification: 'Exploitation des lois de Newton dans des mouvements types.' },
  'physique/oscillateurs': { type: 'loi-modele-physique', justification: 'Modèle de l’oscillateur et son exploitation (équation, énergie).' },
  'physique/rc-rl': { type: 'loi-modele-physique', justification: 'Lois des dipôles en régime variable.' },
  'physique/oscillations-electriques': { type: 'loi-modele-physique', justification: 'Modèle des circuits LC et RLC.' },
  'physique/electronique': {
    type: 'systeme-technique',
    justification: 'Capteurs, transistor et amplificateur sont des éléments d’une chaîne : leur rôle et leurs liaisons sont l’essentiel.',
  },
  'physique/ondes': { type: 'loi-modele-physique', justification: 'Phénomènes ondulatoires décrits par des relations (célérité, interférences).' },
  'physique/lumiere': { type: 'loi-modele-physique', justification: 'Modèles ondulatoire et corpusculaire de la lumière.' },
  'physique/nucleaire': {
    type: 'loi-modele-physique',
    justification: 'Lois des transformations nucléaires (décroissance, énergie de liaison).',
    exceptions: {
      radioprotection: { type: 'enjeu-societal', justification: 'Il s’agit de règles de protection et de choix responsables, pas d’une loi physique.' },
    },
  },

  // ─── Chimie ──────────────────────────────────────────────────────────────────
  'chimie/stereochimie': { type: 'structure-moleculaire', justification: 'Représentation et géométrie des molécules dans l’espace.' },
  'chimie/alcools': {
    type: 'transformation-chimique',
    justification: 'Préparation et réactions des alcools.',
    exceptions: {
      'nomenclature-classes-alcools': { type: 'structure-moleculaire', justification: 'Nommer et classer d’après la structure de la molécule.' },
    },
  },
  'chimie/acides-carboxyliques': {
    type: 'transformation-chimique',
    justification: 'Chaque dérivé est étudié par son obtention et ses réactions (estérification, hydrolyse, saponification).',
  },
  'chimie/amines': {
    type: 'structure-moleculaire',
    justification: 'Structure, classes et nomenclature des amines.',
    exceptions: {
      'caractere-basique-nucleophile': { type: 'transformation-chimique', justification: 'Réactivité : réactions acido-basiques, d’Hofmann et d’acylation.' },
    },
  },
  'chimie/acides-amines': {
    type: 'structure-moleculaire',
    justification: 'Formule générale et chiralité des acides α-aminés.',
    exceptions: {
      'caractere-amphotere': { type: 'transformation-chimique', justification: 'Équilibres acido-basiques (zwitterion, point isoélectrique).' },
      'liaison-peptidique-synthese-dipeptide': { type: 'transformation-chimique', justification: 'Une synthèse : réaction et stratégie de protection.' },
    },
  },
  'chimie/ph-eau': { type: 'transformation-chimique', justification: 'Équilibre d’autoprotolyse et calculs de pH qui en découlent.' },
  'chimie/couples-acide-base': { type: 'transformation-chimique', justification: 'Équilibres de dissociation et constantes associées.' },
  'chimie/acide-base': { type: 'demarche-experimentale', justification: 'Le dosage est une démarche expérimentale : protocole, mesures, exploitation de la courbe.' },
  'chimie/cinetique': { type: 'transformation-chimique', justification: 'Évolution d’une transformation dans le temps et ses facteurs.' },

  // ─── Informatique ────────────────────────────────────────────────────────────
  'informatique/architecture': { type: 'systeme-technique', justification: 'Composants matériels et logiciels, leur rôle et leur protection.' },
  'informatique/tableur': { type: 'outil-logiciel', justification: 'Utiliser un tableur sur des tâches réelles.' },
  'informatique/reseaux': { type: 'systeme-technique', justification: 'Éléments d’un réseau, adressage et configuration.' },
  'informatique/merise': { type: 'modelisation-donnees', justification: 'Passer d’une situation réelle à un modèle de données normalisé.' },
  'informatique/bases-de-donnees': {
    type: 'algorithme-programmation',
    justification: 'Écrire et tester des requêtes SQL, comme on écrit du code.',
    exceptions: {
      sgbd: { type: 'systeme-technique', justification: 'Rôle et fonctions d’un logiciel système, pas d’écriture de requêtes.' },
    },
  },
  'informatique/algorithmique': { type: 'algorithme-programmation', justification: 'Concevoir et suivre des algorithmes.' },
  'informatique/programmation-c': { type: 'algorithme-programmation', justification: 'Écrire, compiler et tester des programmes en C.' },

  // ─── SVTEEHB ─────────────────────────────────────────────────────────────────
  'svt/echanges-cellulaires': { type: 'processus-biologique', justification: 'Mécanismes cellulaires (échanges, respiration, fermentation).' },
  'svt/genetique': {
    type: 'processus-biologique',
    justification: 'Mécanismes de transmission (méiose, fécondation, anomalies).',
    exceptions: {
      'monohybridisme-dihybridisme': { type: 'exploitation-donnees', justification: 'On interprète des résultats de croisements pour conclure sur la transmission.' },
      'arbres-genealogiques': { type: 'exploitation-donnees', justification: 'On lit un arbre généalogique pour en déduire le mode de transmission.' },
    },
  },
  'svt/neurophysiologie': {
    type: 'processus-biologique',
    justification: 'Mécanismes de la communication nerveuse.',
    exceptions: {
      'effets-substances-psychoactives': { type: 'enjeu-societal', justification: 'Enjeu de santé : effets, risques et prévention.' },
    },
  },
  'svt/immunologie': { type: 'processus-biologique', justification: 'Mécanismes de la réponse immunitaire et de ses dysfonctionnements.' },
  'svt/glycemie-reproduction': { type: 'processus-biologique', justification: 'Mécanismes de régulation hormonale.' },
  'svt/geologie': { type: 'enjeu-societal', justification: 'Risques, prévention et ressources : comprendre puis agir de manière responsable.' },
  'svt/biotechnologies': {
    type: 'enjeu-societal',
    justification: 'Valorisation des déchets : enjeu d’environnement et choix techniques.',
    exceptions: {
      'fermentation-conservation-aliments-saison': { type: 'processus-biologique', justification: 'Repose sur un mécanisme biologique (fermentation) à comprendre.' },
    },
  },

  // ─── Philosophie ─────────────────────────────────────────────────────────────
  'philosophie/philosophie-africaine': { type: 'concept-philosophique', justification: 'Courants et problèmes de la philosophie africaine, à problématiser.' },
  'philosophie/methodologie': { type: 'methode-redaction', justification: 'Méthodes des deux épreuves.' },
  'philosophie/conscience': { type: 'concept-philosophique', justification: 'Notion à problématiser à partir de thèses d’auteurs.' },
  'philosophie/liberte': { type: 'concept-philosophique', justification: 'Notions à problématiser à partir de thèses d’auteurs.' },
  'philosophie/politique': { type: 'concept-philosophique', justification: 'Notions à problématiser à partir de thèses d’auteurs.' },
};

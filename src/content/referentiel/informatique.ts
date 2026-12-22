import type { Referentiel } from './types';
/**
 * Programme de Informatique (Terminale C), tel que reçu du propriétaire du projet le 15 décembre 2026.
 * Textes recopiés MOT POUR MOT (seules les formules LaTeX sont écrites en caractères lisibles).
 * Découpage en sous-chapitres selon les règles R1 à R5 et les décisions du propriétaire (15 décembre 2026) : 25 sous-chapitres, VALIDÉ par le propriétaire le 15 décembre 2026 (identifiants définitifs).
 * Ce fichier ne contient aucun cours : les contenus sont reliés ailleurs, sans être recopiés.
 */
export const REFERENTIEL_INFORMATIQUE: Referentiel = {
  subjectId: 'informatique',
  version: '2026-12-15',
  validation: 'valide',
  validatedOn: '2026-12-15',
  structure: 'chapitres-et-sous-chapitres',
  source: {
    receivedOn: '2026-12-15',
    from: 'programme-colle-proprietaire',
    verifiedAgainstOfficialText: false,
    citedSources: [],
  },
  modules: [
    {
      id: 'm1',
      title: 'Systèmes informatiques et humanités numériques',
      chapters: [
        {
          chapterId: 'architecture',
          number: 1,
          programmeTitle: 'Architecture matérielle, logicielle et maintenance',
          programmeLine: 'Composants internes de l\'unité centrale, logiciels système/application, sécurité informatique (antivirus, pare-feu, sauvegarde)',
          objectives: 'Décrire l\'architecture d\'un ordinateur et sécuriser un environnement de travail.',
          segments: [
            { slug: 'composants-internes-unite-centrale', text: 'Composants internes de l\'unité centrale' },
            { slug: 'logiciels-systeme-application', text: 'logiciels système/application' },
            { slug: 'securite-informatique', text: 'sécurité informatique (antivirus, pare-feu, sauvegarde)' },
          ],
        },
        {
          chapterId: 'tableur',
          number: 2,
          programmeTitle: 'Tableurs et traitement de données',
          programmeLine: 'Références relatives/absolues, fonctions avancées (SI, recherche, statistiques), graphiques et mise en forme conditionnelle',
          objectives: 'Automatiser le traitement et l\'analyse de données sur tableur.',
          segments: [
            { slug: 'references-relatives-absolues', text: 'Références relatives/absolues' },
            { slug: 'fonctions-avancees', text: 'fonctions avancées (SI, recherche, statistiques)' },
            { slug: 'graphiques-mise-forme-conditionnelle', text: 'graphiques et mise en forme conditionnelle' },
          ],
        },
        {
          chapterId: 'reseaux',
          number: 3,
          programmeTitle: 'Réseaux informatiques',
          programmeLine: 'Topologies et équipements réseau, adressage IPv4 (classes, masque), configuration d\'un réseau local (LAN)',
          objectives: 'Configurer un petit réseau local et diagnostiquer la connectivité.',
          segments: [
            { slug: 'topologies-equipements-reseau', text: 'Topologies et équipements réseau' },
            { slug: 'adressage-ipv4', text: 'adressage IPv4 (classes, masque)' },
            { slug: 'configuration-reseau-local', text: 'configuration d\'un réseau local (LAN)' },
          ],
        },
      ],
    },
    {
      id: 'm2',
      title: 'Systèmes d\'information et bases de données',
      chapters: [
        {
          chapterId: 'merise',
          number: 4,
          programmeTitle: 'Conception d\'un système d\'information (Merise)',
          programmeLine: 'Système d\'information, Modèle Conceptuel des Données (MCD : entités, associations, cardinalités), Modèle Logique des Données (MLD : tables, clés primaires et étrangères)',
          objectives: 'Modéliser les données d\'une organisation avec Merise.',
          segments: [
            { slug: 'systeme-information', text: 'Système d\'information' },
            { slug: 'modele-conceptuel-donnees', text: 'Modèle Conceptuel des Données (MCD : entités, associations, cardinalités)' },
            { slug: 'modele-logique-donnees', text: 'Modèle Logique des Données (MLD : tables, clés primaires et étrangères)' },
          ],
        },
        {
          chapterId: 'bases-de-donnees',
          number: 5,
          programmeTitle: 'Implémentation et interrogation d\'une base de données (SQL)',
          programmeLine: 'SGBD, requêtes DDL (CREATE, ALTER, DROP), requêtes DML (INSERT, UPDATE, DELETE) et interrogation (SELECT, WHERE, JOIN, agrégation)',
          objectives: 'Créer, alimenter et interroger une base de données relationnelle en SQL.',
          segments: [
            { slug: 'sgbd', text: 'SGBD' },
            { slug: 'requetes-ddl', text: 'requêtes DDL (CREATE, ALTER, DROP)' },
            { slug: 'requetes-dml-interrogation', text: 'requêtes DML (INSERT, UPDATE, DELETE) et interrogation (SELECT, WHERE, JOIN, agrégation)' },
          ],
        },
      ],
    },
    {
      id: 'm3',
      title: 'Algorithmique et programmation',
      chapters: [
        {
          chapterId: 'algorithmique',
          number: 6,
          programmeTitle: 'Structures algorithmiques avancées',
          programmeLine: 'Structures de contrôle, tableaux unidimensionnels, enregistrements, algorithmes de recherche séquentielle, extremums et tri par insertion',
          objectives: 'Concevoir des algorithmes structurés manipulant des tableaux et enregistrements.',
          segments: [
            { slug: 'structures-controle', text: 'Structures de contrôle' },
            { slug: 'tableaux-unidimensionnels', text: 'tableaux unidimensionnels' },
            { slug: 'enregistrements', text: 'enregistrements' },
            { slug: 'algorithmes-recherche-sequentielle', text: 'algorithmes de recherche séquentielle' },
            { slug: 'extremums-tri-insertion', text: 'extremums et tri par insertion' },
          ],
        },
        {
          chapterId: 'programmation-c',
          number: 7,
          programmeTitle: 'Programmation en langage C',
          programmeLine: 'Structure d\'un programme C, types de données, entrées/sorties (scanf, printf), implémentation des structures de contrôle et tableaux, compilation',
          objectives: 'Traduire un algorithme en un programme fonctionnel en langage C.',
          segments: [
            { slug: 'structure-programme-c', text: 'Structure d\'un programme C' },
            { slug: 'types-donnees', text: 'types de données' },
            { slug: 'entrees-sorties', text: 'entrées/sorties (scanf, printf)' },
            { slug: 'implementation-structures-controle-tableaux', text: 'implémentation des structures de contrôle et tableaux' },
            { slug: 'compilation', text: 'compilation' },
          ],
        },
      ],
    },
  ],
};

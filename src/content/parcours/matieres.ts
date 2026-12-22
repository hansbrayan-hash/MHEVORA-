import type { SubjectId } from '@/types/education';
import type { ProfilMatiere } from './types';

/**
 * PROFILS DES 11 MATIÈRES DE TERMINALE C : manière d'apprendre propre à chaque matière (analyse MHÉVORA).
 *
 * - Un profil existe aussi pour les 5 matières dont le référentiel n'est pas encore enregistré
 *   (Géographie, ECM, Langue française, Littérature, Anglais). La structure est prête à recevoir leurs
 *   sous-chapitres, mais aucun sous-chapitre n'est inventé.
 * - La famille de chaque matière (sciences, lettres, langues) et ses niveaux viennent de src/content/objectives.ts.
 *   Ils ne sont pas redéfinis ici.
 * - « productionsFinales » donne des repères de travail. Ce n'est pas la description officielle des épreuves.
 */
const LISTE: ProfilMatiere[] = [
  {
    subjectId: 'maths',
    approche: 'Comprendre une notion, maîtriser les techniques de calcul et rédiger des raisonnements rigoureux. La rédaction compte autant que le résultat.',
    typesSavoir: ['concept-mathematique', 'technique-calcul', 'raisonnement-preuve', 'objet-geometrique', 'exploitation-donnees', 'algorithme-programmation'],
    productionsFinales: ['exercices et problème rédigés'],
  },
  {
    subjectId: 'physique',
    approche: 'Observer un phénomène, le modéliser par une loi, l’exploiter dans un problème et mesurer avec un regard critique.',
    typesSavoir: ['loi-modele-physique', 'demarche-experimentale', 'systeme-technique', 'enjeu-societal'],
    productionsFinales: ['exercices rédigés', 'exploitation de résultats expérimentaux'],
  },
  {
    subjectId: 'chimie',
    approche: 'Relier la structure des molécules à leurs propriétés, écrire et exploiter des transformations, pratiquer des dosages.',
    typesSavoir: ['structure-moleculaire', 'transformation-chimique', 'demarche-experimentale'],
    productionsFinales: ['exercices rédigés', 'exploitation de résultats expérimentaux'],
  },
  {
    subjectId: 'informatique',
    approche: 'Comprendre les systèmes, modéliser des données et écrire des programmes qui fonctionnent. On apprend en faisant et en testant.',
    typesSavoir: ['systeme-technique', 'outil-logiciel', 'modelisation-donnees', 'algorithme-programmation'],
    productionsFinales: ['algorithmes et programmes', 'modèles de données et requêtes', 'cas pratiques'],
  },
  {
    subjectId: 'svt',
    approche: 'Expliquer des mécanismes biologiques et géologiques, exploiter des documents scientifiques et argumenter sur des enjeux de santé et d’environnement.',
    typesSavoir: ['processus-biologique', 'exploitation-donnees', 'enjeu-societal'],
    productionsFinales: ['exploitation de documents', 'restitution organisée des connaissances'],
  },
  {
    subjectId: 'philosophie',
    approche: 'Problématiser, confronter des thèses et argumenter par écrit. Les méthodes d’épreuve sont apprises comme des savoirs à part entière.',
    typesSavoir: ['concept-philosophique', 'methode-redaction'],
    productionsFinales: ['dissertation', 'étude de texte'],
  },
  {
    subjectId: 'langue-francaise',
    approche: 'Maîtriser les faits de langue et les méthodes de rédaction, analyser des textes et s’exprimer correctement.',
    typesSavoir: ['fait-de-langue', 'methode-redaction', 'oeuvre-litteraire'],
    productionsFinales: ['production écrite', 'questions sur un texte'],
  },
  {
    subjectId: 'litterature',
    approche: 'Lire, situer et analyser des œuvres, puis les mobiliser dans un commentaire ou une dissertation.',
    typesSavoir: ['oeuvre-litteraire', 'methode-redaction'],
    productionsFinales: ['commentaire', 'dissertation littéraire'],
  },
  {
    subjectId: 'histoire-geo',
    approche: 'Situer, expliquer par des facteurs, exploiter cartes et documents, rédiger une réponse organisée.',
    typesSavoir: ['phenomene-geographique', 'exploitation-donnees', 'enjeu-societal', 'methode-redaction'],
    productionsFinales: ['réponse organisée', 'exploitation de documents', 'croquis'],
  },
  {
    subjectId: 'ecm',
    approche: 'Relier institutions, droits et devoirs à des situations réelles, puis prendre position de manière argumentée.',
    typesSavoir: ['notion-civique', 'enjeu-societal', 'exploitation-donnees'],
    productionsFinales: ['réponse argumentée sur un cas'],
  },
  {
    subjectId: 'anglais',
    approche: 'Comprendre et produire, à l’oral comme à l’écrit, autour de thèmes. Les outils de langue servent la communication.',
    typesSavoir: ['communication-langue-vivante', 'fait-de-langue', 'methode-redaction'],
    productionsFinales: ['compréhension écrite', 'production écrite', 'expression orale'],
  },
];

export const PROFILS_MATIERES: Partial<Record<SubjectId, ProfilMatiere>> = Object.fromEntries(LISTE.map((p) => [p.subjectId, p]));

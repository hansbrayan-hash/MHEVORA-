import type { Dimension } from '@/content/objectives';
import type { SubjectId } from '@/types/education';

/**
 * MÉTHODES DE RÉVISION PAR FAMILLE DE CONNAISSANCES — étape 4, phase 4.3.
 *
 * CONTENU PROVISOIRE : ces méthodes sont des choix pédagogiques de MHÉVORA, appuyés sur la recherche sur l'espacement
 * (voir le journal, étape 36). Elles ne viennent PAS du programme officiel et devront être ajustées avec des enseignants
 * et avec les données réelles des élèves. Elles ne créent aucune activité : elles disent seulement QUEL TYPE de
 * vérification convient et QUAND la faire. Les activités sont toujours cherchées parmi les contenus qui existent.
 *
 * Le seul lecteur de ce fichier est le module de révision (`tracking/revisions.ts`), unique propriétaire de la
 * planification. Une nouvelle famille ou une nouvelle méthode s'ajoute ici, sans toucher au moteur.
 */

/** Familles de connaissances, plus fines que les familles de niveaux (`SUBJECT_FAMILY`) : elles décident de la révision. */
export type FamilleConnaissances = 'mathematiques' | 'sciences-experimentales' | 'informatique' | 'philosophie' | 'langues' | 'autres';

/**
 * Ce qu'une révision demande à l'élève :
 * - « rappel » : retrouver sans aide une définition, une règle, une propriété et reconnaître quand elle s'applique ;
 * - « application » : réutiliser la connaissance dans un exercice (calcul, analyse, emploi en contexte, LAB sans aide) ;
 * - « transfert » : réussir une application dans une SITUATION que l'élève n'a pas rencontrée pendant l'apprentissage
 *   (autre questionnaire, autre simulation). Réussir à nouveau le même exercice ne prouve pas le transfert ;
 * - « production » : produire soi-même une réponse complète (raisonnement rédigé, texte personnel).
 */
export type TypeVerification = 'rappel' | 'application' | 'transfert' | 'production';

/**
 * Niveaux d'acquisition (content/objectives.ts) qui réalisent chaque type de vérification. Chaque matière ne garde que
 * les niveaux de sa famille : « analyse » pour les lettres joue le rôle d'« application » pour les sciences.
 */
export const NIVEAUX_DE_VERIFICATION: Record<TypeVerification, readonly Dimension[]> = {
  rappel: ['connaissance', 'comprehension'],
  application: ['application', 'analyse'],
  transfert: ['application', 'analyse', 'argumentation', 'expression'],
  production: ['argumentation', 'expression'],
};

export interface MethodeRevision {
  famille: FamilleConnaissances;
  libelle: string;
  /**
   * Intervalles croissants, en jours : après la maîtrise, puis après chaque révision réussie à l'échéance. Au-delà du
   * dernier, le dernier intervalle se répète (entretien).
   */
  intervalles: readonly number[];
  /** Vérification qui montre le mieux que la connaissance est restée disponible, pour cette famille. */
  principale: TypeVerification;
  /** À défaut d'activité MHÉVORA pour la vérification principale : les remplaçantes, dans l'ordre (signalées comme telles). */
  repli: readonly TypeVerification[];
  /** Chercher, à partir de la deuxième révision, une réussite dans une situation nouvelle. */
  transfert: boolean;
  /** Pourquoi ces choix (affichable, en phrases courtes). */
  justification: string;
  provisoire: true;
}

const METHODES: readonly MethodeRevision[] = [
  {
    famille: 'mathematiques',
    libelle: 'Mathématiques',
    intervalles: [3, 7, 21, 60],
    principale: 'application',
    repli: ['rappel'],
    transfert: true,
    justification:
      'Savoir procédural et conceptuel : réciter une formule ne prouve pas qu’on sait l’utiliser. On revérifie en résolvant un exercice, puis dans un exercice que l’élève n’a pas encore fait.',
    provisoire: true,
  },
  {
    famille: 'sciences-experimentales',
    libelle: 'Sciences expérimentales',
    intervalles: [3, 7, 21, 60],
    principale: 'application',
    repli: ['rappel'],
    transfert: true,
    justification:
      'Lois, modèles et démarches : on revérifie en les exploitant (exercice ou LAB sans aide), puis dans une autre situation, car un modèle compris doit servir ailleurs que dans l’exemple d’apprentissage.',
    provisoire: true,
  },
  {
    famille: 'informatique',
    libelle: 'Informatique',
    intervalles: [3, 7, 21, 60],
    principale: 'application',
    repli: ['rappel'],
    transfert: true,
    justification: 'On apprend en faisant : la révision demande de refaire (écrire, tracer, modéliser), puis de le faire sur un autre cas.',
    provisoire: true,
  },
  {
    famille: 'philosophie',
    libelle: 'Philosophie',
    intervalles: [7, 21, 60],
    principale: 'production',
    repli: ['application', 'rappel'],
    transfert: true,
    justification:
      'Savoir conceptuel élaboré, qui s’oublie moins vite mais se vérifie par une production argumentée, longue à faire : révisions moins nombreuses et plus espacées.',
    provisoire: true,
  },
  {
    famille: 'langues',
    libelle: 'Langues',
    intervalles: [2, 5, 12, 30, 60],
    principale: 'application',
    repli: ['rappel'],
    transfert: true,
    justification:
      'Vocabulaire et faits de langue nombreux et isolés, oubliés plus vite : premières révisions rapprochées. On vérifie l’emploi en contexte, pas seulement la règle.',
    provisoire: true,
  },
  {
    famille: 'autres',
    libelle: 'Autres matières',
    intervalles: [4, 10, 30, 60],
    principale: 'application',
    repli: ['rappel'],
    transfert: true,
    justification: 'Repères et méthodes : on revérifie en exploitant un document ou un texte, à intervalles intermédiaires.',
    provisoire: true,
  },
];

export const METHODES_DE_REVISION: Readonly<Record<FamilleConnaissances, MethodeRevision>> = Object.fromEntries(METHODES.map((m) => [m.famille, m])) as Record<
  FamilleConnaissances,
  MethodeRevision
>;

/** Famille de connaissances de chaque matière. */
export const FAMILLE_DE_CONNAISSANCES: Readonly<Record<SubjectId, FamilleConnaissances>> = {
  maths: 'mathematiques',
  physique: 'sciences-experimentales',
  chimie: 'sciences-experimentales',
  pct: 'sciences-experimentales',
  svt: 'sciences-experimentales',
  informatique: 'informatique',
  philosophie: 'philosophie',
  anglais: 'langues',
  'langue-francaise': 'langues',
  litterature: 'autres',
  'histoire-geo': 'autres',
  ecm: 'autres',
};

export const methodeDeRevision = (subjectId: SubjectId): MethodeRevision => METHODES_DE_REVISION[FAMILLE_DE_CONNAISSANCES[subjectId]];

/**
 * Revérification d'une erreur corrigée : une erreur de conception peut revenir, surtout quand l'élève est pris par une
 * tâche nouvelle. Une première revérification après une semaine, une seconde après un mois ; ensuite l'erreur est
 * considérée comme durablement corrigée (elle redeviendrait active, par les règles existantes, si elle réapparaissait).
 */
export const REVERIFICATION_DES_ERREURS = {
  intervalles: [7, 30] as readonly number[],
  justification:
    'Une erreur corrigée peut réapparaître : on la revérifie après une semaine, puis après un mois, avec les seules activités qui l’attestent.',
  provisoire: true as const,
};

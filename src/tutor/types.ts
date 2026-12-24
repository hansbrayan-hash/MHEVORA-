import type { Dimension } from '@/content/objectives';
import type { Figure } from '@/math/figure';
import type { Tableau } from '@/math/tableau';
import type { SubjectId } from '@/types/education';

/**
 * PROFESSEUR ADAPTATIF — description d'une séance (données) et de son déroulement (état).
 *
 * Une séance est une suite de moments (explications et questions) écrite par MHÉVORA, avec, pour certaines réponses
 * fausses, des HYPOTHÈSES de cause, des questions de vérification (« sondes »), des explications ciblées et des
 * questions de transfert. Le moteur (moteur.ts) choisit le moment suivant d'après les réponses, jamais d'après le temps.
 *
 * Les preuves et les erreurs sont écrites dans le journal existant (une activité « exercise »), avec les mêmes règles
 * de preuve que le reste de MHÉVORA (3 réussites, 2 situations, 2 jours pour l'application ; 2 réussites, 2 jours pour
 * les niveaux de base). Aucun second modèle de compétences.
 */

// ─── Contenu ───────────────────────────────────────────────────────────────────

/** Une façon d'expliquer. « Je n'ai pas compris » passe à l'approche suivante. */
export interface Approche {
  /** Nom court de l'approche (« Par le calcul », « Par l'histoire »…). */
  titre: string;
  /** Texte ; les formules s'écrivent entre $…$. Paragraphes séparés par une ligne vide. */
  texte: string;
  /** Figure déclarative montrée sous le texte (phase M0). */
  figure?: Figure;
  /** Tableau montré sous le texte : méthode, règle ou loi qu'on voit mieux en lignes et colonnes. */
  tableau?: Tableau;
}

export interface Explication {
  id: string;
  titre: string;
  approches: Approche[];
  /** Exemple résolu, montré sur demande (« Montre-moi un exemple »). */
  exemple: { enonce: string; etapes: string[]; tableau?: Tableau };
}

/** Situation d'évaluation : ce que la question fait faire (capacité) et dans quel cadre (contexte). */
export interface Situation {
  capacite: string;
  contexte: string;
}

export type Format =
  | { kind: 'choix'; choix: string[]; bonne: number }
  /** Réponse écrite avec i, vérifiée exactement. `forme` : exiger une forme algébrique simplifiée a + bi. */
  | { kind: 'complexe'; attendu: string; forme: boolean }
  | { kind: 'vrai-faux'; bonne: boolean }
  /** Ranger chaque élément dans une catégorie. `attendu[k]` : identifiant de catégorie de l'élément k. */
  | { kind: 'classement'; elements: string[]; categories: { id: string; label: string }[]; attendu: string[] }
  /**
   * Nombre réel exact (entier, décimal, fraction), lu comme une réponse « complexe » mais sans la touche i (phase M0).
   * `forme` : exiger une écriture simplifiée (fraction irréductible) ; `tolerance` : accepter une valeur approchée
   * à `tolerance` près (mesures, lectures graphiques) — sinon la comparaison est exacte.
   */
  | { kind: 'nombre'; attendu: string; forme?: boolean; tolerance?: number }
  /**
   * Expression d'une variable (dérivée, primitive, valeur exacte comme 2 ln 3), vérifiée par ses valeurs en plusieurs
   * points (src/math/expression.ts). `aUneConstantePres` : primitives ; `domaine` : intervalle des points d'essai.
   */
  | { kind: 'expression'; attendu: string; variable?: string; aUneConstantePres?: boolean; domaine?: [number, number] }
  /** Étapes à remettre dans l'ordre (raisonnement, algorithme). `etapes` est écrit DANS LE BON ORDRE ; l'écran les mélange. */
  | { kind: 'ordre'; etapes: string[] };

/**
 * Indice observable dans une réponse fausse :
 * - choix : un choix précis ; valeur : une valeur précise (écrite sous n'importe quelle forme équivalente) ;
 * - vf : la réponse vrai/faux donnée ; place : un élément rangé dans une catégorie précise.
 */
export type Motif =
  | { choix: number }
  | { valeur: string }
  | { vf: boolean }
  | { element: number; categorie: string }
  /** Ordre : l'étape `avant` a été placée avant l'étape `apres` (indices dans l'ordre juste). */
  | { avant: number; apres: number };

/**
 * Énoncé partagé par plusieurs questions (problème en plusieurs questions, preuve à compléter, tableau de données) :
 * montré au-dessus de chaque question qui s'y rapporte. Les « trous » d'une preuve à compléter s'écrivent « [ … ] ».
 */
export interface Contexte {
  id: string;
  titre: string;
  texte: string;
  figure?: Figure;
  tableau?: Tableau;
}

export interface Question {
  id: string;
  enonce: string;
  format: Format;
  /** Énoncé partagé (identifiant d'un contexte de la séance). */
  contexte?: string;
  /** Figure propre à la question. */
  figure?: Figure;
  /** Tableau propre à la question : l'élève le lit ou en calcule une case « ? ». */
  tableau?: Tableau;
  /**
   * Question évaluée : sa première réponse devient une preuve (compétence de la séance, niveau, situation).
   * Absent pour une sonde : une sonde vérifie un prérequis ou une idée, elle ne prouve rien sur la notion.
   */
  evaluation?: { niveau: Dimension; situation: Situation };
  /** Indice montré seulement si l'élève le demande ; la réponse ne compte alors plus « sans aide ». */
  aide?: string;
  /**
   * Indice affiché d'office sous l'énoncé, pour une question de TRANSITION (qui combine des notions qu'on vient de
   * découvrir) : il montre par où commencer, sans donner le résultat. Ne compte pas comme une aide demandée.
   */
  indice?: string;
  /** Réponses fausses qui suggèrent une ou plusieurs hypothèses (identifiants d'hypothèses de la séance). */
  diagnostics?: { si: Motif; hypotheses: string[] }[];
  /**
   * Pourquoi CETTE réponse fausse ne convient pas (retour du propriétaire, 22/12) : dit tout de suite après la réponse,
   * sans donner la bonne réponse (la correction complète vient après l'analyse). Ex. : « +∞ : ce serait vrai si ln x
   * grandissait aussi vite que x ; or… ».
   */
  pourquoiFaux?: { si: Motif; texte: string }[];
  /** Retour après une bonne réponse. */
  retourJuste: string;
  /** Explication montrée après une réponse fausse (la bonne démarche). */
  retourFaux: string;
  /**
   * Sonde : la question vérifie UNE hypothèse. Une bonne réponse est un indice contre ; une réponse qui correspond à
   * un des motifs `pour` est un indice pour ; toute autre réponse fausse n'apporte aucun indice.
   */
  sonde?: { hypothese: string; pour: Motif[] };
  /**
   * Question d'APPUI, ni évaluée ni sonde (phase corrective) :
   * - « raisonnement » : posée après une erreur non reconnue, pour comprendre comment l'élève a commencé ; ses réponses
   *   fausses peuvent suggérer une hypothèse (`diagnostics`), qui est alors vérifiée normalement ;
   * - « prerequis » : posée après « Je ne sais pas », pour vérifier la base dont la question a besoin ;
   * - « guidage » : petite étape de la méthode du cours, posée après la question de raisonnement, pour reconstruire
   *   la démarche avec l'élève (chaque réponse reçoit tout de suite son explication, puis on passe à l'étape suivante).
   */
  appui?: 'raisonnement' | 'prerequis' | 'guidage';
  /**
   * Accompagnement d'une question du parcours (phase corrective) :
   * - `raisonnement` : question d'appui posée quand une réponse fausse ne correspond à aucune erreur connue ;
   * - `prerequis` : question d'appui et explication de la base, après « Je ne sais pas » ;
   * - `nouveauxCas` : questions évaluées, dans une AUTRE situation, posées sans indice après une démarche guidée
   *   (cause inconnue) ou après une réussite obtenue avec aide (vérification de l'autonomie) ;
   * - `guidage` : étapes de la méthode (questions d'appui « guidage »), posées dans l'ordre après la question de
   *   raisonnement d'une erreur non reconnue ; la question du parcours est ensuite reposée, pour que l'élève
   *   arrive lui-même au résultat.
   */
  accompagnement?: { raisonnement?: string; guidage?: string[]; prerequis?: { question: string; explication: string }; nouveauxCas: string[] };
  /** Question retirée de la séance (phase corrective) : gardée pour relire les réponses déjà enregistrées, jamais posée. */
  retiree?: true;
}

export interface Hypothese {
  id: string;
  /** Erreur du catalogue (content/parcours/catalogueErreurs.ts) que l'hypothèse désigne. */
  erreurId: string;
  /** Formulation pour l'élève, toujours prudente (« peut-être… »). */
  libelle: string;
  /** Sondes, posées dans l'ordre tant que l'hypothèse n'est ni écartée ni suffisamment confirmée. */
  sondes: string[];
  /** Explication ciblée (identifiant d'une explication de la séance). */
  explication: string;
  /** Questions de transfert, posées dans l'ordre après l'explication (une par cycle). */
  transferts: string[];
}

export type Etape = { kind: 'explication'; id: string } | { kind: 'question'; id: string };

export interface Seance {
  id: string;
  titre: string;
  /** Ce que l'élève saura faire à la fin (court). */
  objectif: string;
  /**
   * Ce que l'élève saura faire, un point par ligne (« Savoir … »), montré sur la page d'ouverture de la séance.
   * Absent : la page d'ouverture liste les titres des explications du déroulé (sauf « À retenir »).
   */
  objectifs?: string[];
  subjectId: SubjectId;
  chapterId: string;
  notions: string[];
  /** Compétence de l'application évaluée par la séance (content/programme.ts). */
  competencyId: string;
  /** Sous-chapitre du référentiel travaillé. */
  sousChapitre: string;
  deroule: Etape[];
  explications: Explication[];
  questions: Question[];
  hypotheses: Hypothese[];
  /** Énoncés partagés par plusieurs questions (phase M0). */
  contextes?: Contexte[];
  /** Contenu rédigé par MHÉVORA, à relire par un enseignant. */
  review: 'pending' | 'approved';
  /**
   * Ce que la séance ne permet PAS d'évaluer (par exemple une rédaction complète), dit à l'élève au début et dans le
   * bilan : une réussite dans la séance ne doit jamais être présentée comme la maîtrise de ce point.
   */
  limite?: string;
  /**
   * Nouvelles questions pour un élève qui REFAIT la séance (pilote M1-1) : pour une question du parcours, les questions
   * posées à sa place lors des passages suivants, dans l'ordre. Même niveau, mais une autre situation (autre contexte
   * ou autre raisonnement), jamais un simple changement de nombres. Absent : la séance repose ses questions.
   */
  variantes?: Record<string, string[]>;
  /**
   * Protection des preuves de la séance pour sa COMPÉTENCE (moteurs des compétences et des notions, pilote M1-1) :
   * une même question ne fournit qu'une preuve de réussite autonome ; les questions `prerequis` (calculs de base, posées
   * pour aider ou diagnostiquer) ne comptent pas pour la compétence. Les preuves des autres activités sont inchangées.
   */
  preuvesDeCompetence?: { prerequis: string[] };
}

// ─── Déroulement ───────────────────────────────────────────────────────────────

/** Action de l'élève. Le journal garde la liste des actions : l'état se reconstruit en les rejouant (reprise sûre). */
export type Action =
  | { t: 'repondre'; valeur: string; at: number }
  | { t: 'continuer'; at: number }
  | { t: 'pas-compris'; at: number }
  | { t: 'exemple'; at: number }
  | { t: 'aide'; at: number }
  /** « Je ne sais pas » : ni une réussite, ni une erreur ; le professeur aide puis repose la question. */
  | { t: 'ne-sait-pas'; at: number };

/**
 * Rôle d'une question dans la séance :
 * - principale : question du parcours (reposée après « Je ne sais pas », avec `reprise`) ;
 * - sonde : vérification d'une hypothèse ; transfert : nouveau cas après une explication ciblée ;
 * - raisonnement : question courte après une erreur non reconnue ; prerequis : base vérifiée après « Je ne sais pas » ;
 * - nouveau-cas : nouveau cas après une démarche guidée (cause inconnue) ;
 * - autonomie : nouveau cas SANS indice après une réussite obtenue avec aide.
 */
export type Role = 'principale' | 'sonde' | 'transfert' | 'raisonnement' | 'prerequis' | 'nouveau-cas' | 'autonomie';

export type Moment =
  /** `ciblee` : explication d'une hypothèse ; `guidee` : démarche guidée pour la question indiquée (exemple montré d'office). */
  | { kind: 'explication'; id: string; approche: number; exemple: boolean; ciblee?: string; guidee?: string; rappel?: boolean }
  /** `origine` : question du parcours que ce moment accompagne ; `reprise` : question reposée après « Je ne sais pas ». */
  | { kind: 'question'; id: string; role: Role; aide: boolean; repondu: boolean; hypothese?: string; origine?: string; reprise?: boolean }
  | { kind: 'fin' };

/** Statut d'une hypothèse, calculé à partir d'indices distincts (une question = au plus un indice). */
export type StatutHypothese = 'possible' | 'renforcee' | 'confirmee' | 'peu-probable';

/** Observation d'une hypothèse, dans l'ordre : rien n'est jamais effacé (l'historique reste lisible). */
export interface ObservationHypothese {
  questionId: string;
  role: Role;
  /**
   * pour / contre : indice sur la CAUSE (compte dans le statut de l'hypothèse) ; neutre : réponse sans indice ;
   * reussite / echec : résultat d'un nouveau cas après l'explication ciblée (évolution de la DIFFICULTÉ, sans changer
   * le statut de la cause : une réussite n'efface pas une difficulté confirmée) ; sans-reponse : « Je ne sais pas »
   * (la vérification n'a pas eu lieu).
   */
  sens: 'pour' | 'contre' | 'neutre' | 'reussite' | 'echec' | 'sans-reponse';
  at: number;
}

export interface EtatHypothese {
  pour: string[];
  contre: string[];
  /** Historique complet des observations (indices pour, contre, et réponses sans indice). */
  historique?: ObservationHypothese[];
}

/**
 * Évolution d'une difficulté dans la séance (D2) — une seule réussite n'efface jamais une difficulté :
 * - persistante : retenue (renforcée ou confirmée) et les nouveaux cas ont échoué ;
 * - en-cours-de-resolution : retenue, puis un nouveau cas réussi après l'explication ; à revérifier un autre jour ;
 * - a-reevaluer : piste restée possible (non vérifiée, ou vérifications sans conclusion), ou sans nouveau cas disponible.
 */
export type EtatDifficulte = 'persistante' | 'en-cours-de-resolution' | 'a-reevaluer';

/** Diagnostic d'une réponse fausse à une question évaluée. */
export interface Diagnostic {
  questionId: string;
  hypotheses: string[];
  /** Hypothèses dont les sondes restent à poser (dans l'ordre). */
  aSonder: string[];
  /** Hypothèses retenues pour une explication ciblée, et nombre de cycles déjà faits pour chacune. */
  cycles: Record<string, number>;
  /** Question de raisonnement posée (erreur non reconnue). */
  raisonnement?: string;
  /** Résultat des nouveaux cas, par hypothèse retenue ('reussi' dès qu'un nouveau cas est réussi). */
  suivi?: Record<string, 'reussi' | 'echoue'>;
  /**
   * Fin du diagnostic (D1 : le message dit exactement ce qui s'est passé) :
   * - non-reconnue : aucune erreur connue ne correspond (et la question de raisonnement n'en désigne pas) ;
   * - non-verifiee : une piste possible, qu'aucune vérification n'a pu tester ;
   * - ecartee : toutes les pistes ont été écartées par les vérifications ;
   * - indeterminee : vérifications faites, sans conclusion ;
   * - travaillee : piste retenue, explication ciblée et nouveaux cas faits.
   */
  conclusion?: 'non-reconnue' | 'non-verifiee' | 'ecartee' | 'indeterminee' | 'travaillee';
  /** Cause inconnue : démarche guidée et nouveau cas proposés ; 'reussi' / 'echoue' une fois le nouveau cas fait. */
  accompagnement?: 'propose' | 'reussi' | 'echoue';
  /**
   * Correction différée : questions (la question fausse, puis les questions de diagnostic ratées) dont la correction
   * n'est montrée qu'APRÈS les questions de diagnostic, pour recueillir une observation non influencée.
   */
  aMontrer?: string[];
  /** La correction différée a été montrée. */
  corrige?: true;
}

/** Entrée du fil de la séance (ce que l'écran affiche, dans l'ordre). */
export type EntreeFil =
  | { kind: 'explication'; id: string; approche: number; ciblee?: string; guidee?: string; rappel?: boolean }
  | { kind: 'exemple'; id: string }
  | { kind: 'question'; id: string; role: Role; reprise?: boolean }
  | { kind: 'ne-sait-pas'; id: string }
  | { kind: 'aide'; id: string }
  | { kind: 'reponse'; id: string; valeur: string; affichage: string; verdict: 'juste' | 'faux' | 'a-reecrire' }
  | { kind: 'retour'; id: string; texte: string; ton: 'juste' | 'faux' | 'neutre'; correction?: true }
  | { kind: 'diagnostic'; texte: string };

export interface ReponseQuestion {
  /** Verdict de la première réponse lisible (seule comptée comme preuve). */
  premier: 'juste' | 'faux';
  /** Cette première réponse, telle qu'affichée. */
  affichage: string;
  aide: boolean;
  at: number;
  /** Rôle de la question quand elle a reçu cette réponse, et question du parcours qu'elle accompagne. */
  role?: Role;
  origine?: string;
}

export interface EtatSeance {
  seanceId: string;
  actions: Action[];
  courant: Moment;
  /** Position dans le déroulé principal (prochaine étape à lancer). */
  position: number;
  /** Moments insérés (sondes, explications ciblées, transferts), avant de reprendre le déroulé. */
  file: Moment[];
  fil: EntreeFil[];
  reponses: Record<string, ReponseQuestion>;
  indices: Record<string, EtatHypothese>;
  diagnostics: Diagnostic[];
  /** Approche courante de chaque explication (pour ne pas répéter la même au retour). */
  approches: Record<string, number>;
  /** Saisies illisibles ou non terminées, redemandées (jamais comptées), par question. */
  redemandees: Record<string, number>;
  /** Questions auxquelles l'élève a répondu « Je ne sais pas ». */
  neSaitPas: string[];
  /**
   * Questions évaluées déjà posées lors des passages PRÉCÉDENTS de la séance (fixées au démarrage, gardées pour la
   * reprise) : le parcours leur préfère une variante pas encore vue. Absent : premier passage.
   */
  dejaPosees?: string[];
  /** Question du parcours → variante posée à sa place pendant ce passage. */
  remplacees?: Record<string, string>;
}

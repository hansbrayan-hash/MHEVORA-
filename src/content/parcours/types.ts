import type { Dimension, SubjectFamily } from '@/content/objectives';
import type { LessonBlock } from '@/content/types';
import type { LabMode } from '@/lab/core/types';
import type { ActivityKind } from '@/tracking/types';
import type { SubjectId } from '@/types/education';

/**
 * MODÈLE DE PARCOURS (moteur pédagogique, étape 3, phase A).
 *
 * Il décrit COMMENT on apprend un sous-chapitre du référentiel. Il ne décrit pas QUOI apprendre :
 * c'est le rôle du référentiel. Il ne dit pas non plus ce qui existe : c'est le rôle de la cartographie de l'étape 2 (src/content/referentiel), que ce modèle ne lit pas.
 *
 * - Données et fonctions pures seulement. Aucun écran ne l'utilise encore.
 * - Il ne crée aucun contenu. Une étape sans contenu relié le dit explicitement (`disponibilite`).
 * - Il réutilise les structures existantes :
 *   - les dimensions et familles de matières (src/content/objectives.ts) ;
 *   - les types d'activité du journal (src/tracking/types.ts) ;
 *   - les blocs de cours (src/content/types.ts) ;
 *   - les modes du LAB (src/lab/core/types.ts).
 * - Les types de savoir, les déroulés et les règles de pertinence sont une ANALYSE PÉDAGOGIQUE MHÉVORA.
 *   Ce ne sont pas des textes officiels.
 * - Les identifiants ci-dessous (types de savoir, types d'étape, expériences) sont stables et pourront être
 *   enregistrés dans l'historique des élèves : ne jamais les renommer, seulement en ajouter.
 */

// ─── Types de savoir ───────────────────────────────────────────────────────────

/**
 * Nature de ce qu'il faut apprendre. Une même matière contient plusieurs types : en physique,
 * une loi ne s'apprend pas comme une démarche expérimentale. Le déroulé dépend du type, pas seulement de la matière.
 */
export type TypeSavoir =
  // Sciences
  | 'concept-mathematique'
  | 'technique-calcul'
  | 'raisonnement-preuve'
  | 'objet-geometrique'
  | 'loi-modele-physique'
  | 'demarche-experimentale'
  | 'structure-moleculaire'
  | 'transformation-chimique'
  | 'processus-biologique'
  | 'exploitation-donnees'
  | 'algorithme-programmation'
  | 'modelisation-donnees'
  | 'systeme-technique'
  | 'outil-logiciel'
  // Transversal
  | 'enjeu-societal'
  // Lettres
  | 'concept-philosophique'
  | 'methode-redaction'
  | 'oeuvre-litteraire'
  | 'phenomene-geographique'
  | 'notion-civique'
  // Langues
  | 'fait-de-langue'
  | 'communication-langue-vivante';

// ─── Étapes d'apprentissage ────────────────────────────────────────────────────

/** Ce que fait l'élève à une étape. Le parcours n'est pas une simple suite « cours puis quiz ». */
export type TypeEtape =
  | 'decouvrir' // situation de départ, question, phénomène observé
  | 'expliquer' // définition, propriété, loi, mécanisme, thèse
  | 'exemple-resolu' // exemple corrigé ou modèle commenté : l'élève cherche d'abord, puis voit la solution
  | 'experimenter' // manipulation ou simulation (LAB)
  | 'ecouter' // écoute d'un document sonore (texte lu, dialogue)
  | 'pratique-guidee' // exercice avec aides, indices ou étapes données
  | 'pratique-autonome' // exercice sans aide
  | 'production' // production complète : rédaction, code, réponse orale, devoir
  | 'verification' // vérification de compréhension (questions courtes, cartes)
  | 'synthese' // ce qu'il faut retenir, carte mentale
  | 'revision'; // retour espacé dans le temps sur un savoir déjà travaillé

/** Une étape compte-t-elle comme une preuve d'acquisition ? Lire n'est jamais maîtriser. */
export type ProductionDePreuve =
  | 'aucune' // exposition seulement (lire, regarder, écouter)
  | 'non-autonome' // preuve avec aide : compte comme progression, jamais comme maîtrise seule
  | 'autonome' // preuve sans aide
  | 'selon-mode'; // dépend du mode : LAB démonstration = aucune ; guidé = non autonome ; pratique = autonome

export interface DefinitionEtape {
  id: TypeEtape;
  label: string;
  /** Ce que l'élève fait, en une phrase. */
  description: string;
  preuve: ProductionDePreuve;
  /** Activités du journal existant qui peuvent enregistrer cette étape (aucun nouveau type d'activité). */
  activites: ActivityKind[];
}

// ─── Expériences (supports) ────────────────────────────────────────────────────

/** Support d'une étape. Le texte reste le support par défaut. */
export type Experience =
  | 'texte'
  | 'figure' // illustration fixe ou calculée
  | 'schema-anime' // mécanisme montré étape par étape
  | 'graphique-interactif' // courbe ou figure que l'élève fait varier
  | 'vue-3d' // objet dans l'espace (molécule, solide, figure de l'espace)
  | 'simulation' // MHÉVORA LAB
  | 'trace-execution' // exécution d'un algorithme pas à pas
  | 'code' // code à lire ou à écrire
  | 'audio' // texte lu, dialogue, prononciation
  | 'carte' // carte géographique
  | 'document' // document source (texte, tableau, photo, graphique statistique)
  | 'exemple-annote'; // copie ou modèle commenté

/** Pertinence d'un support pour un type de savoir. */
export type Pertinence =
  | 'essentielle' // le savoir ne s'apprend pas correctement sans ce support
  | 'recommandee' // apporte quelque chose qu'un texte ne montre pas
  | 'possible' // utile ponctuellement
  | 'deconseillee'; // détourne de l'essentiel (par exemple, une simulation décorative)

export interface RegleExperience {
  experience: Experience;
  pertinence: Pertinence;
  /** Pourquoi. Obligatoire : un support n'est jamais ajouté pour décorer. */
  raison: string;
}

// ─── Méthodes (déroulés par type de savoir) ────────────────────────────────────

/** Une étape du déroulé par défaut d'un type de savoir. */
export interface EtapeModele {
  type: TypeEtape;
  /** Ce que l'étape doit faire pour CE type de savoir (plus précis que la définition générale). */
  consigne: string;
  /** Niveaux (dimensions) que l'étape permet d'attester. Vide pour une étape sans preuve. */
  dimensions: Dimension[];
  /** Supports conseillés pour cette étape (doivent être pertinents pour le type de savoir). */
  experiences: Experience[];
  /** Mode du LAB visé, pour une étape « experimenter ». */
  modeLab?: LabMode;
  /**
   * Étape répétée pour chaque partie quand le sous-chapitre porte une exigence d'apprentissage
   * (par exemple Cram, Newman, Fischer : une explication et un entraînement par représentation).
   */
  parPartie?: boolean;
}

export interface MethodeSavoir {
  id: TypeSavoir;
  label: string;
  /** Ce qui caractérise ce savoir et pourquoi il demande ce déroulé. */
  approche: string;
  /** Familles de matières dans lesquelles ce type peut apparaître. */
  familles: SubjectFamily[];
  deroule: EtapeModele[];
  experiences: RegleExperience[];
  /** Gabarit des séances guidées pour ce type (programme de mathématiques, phase M0). Absent : pas encore écrit. */
  seance?: GabaritSeance;
}

/**
 * Formes de question d'une séance guidée. Les cinq premières sont des formats de réponse du professeur adaptatif
 * (src/tutor/types.ts) ; les deux dernières sont des montages de questions :
 * - preuve-a-completer : un énoncé partagé contenant une preuve à trous « [ … ] », et des questions à choix sur les trous ;
 * - probleme : au moins deux questions évaluées qui partagent le même énoncé (problème en plusieurs questions).
 */
export type FormeQuestion = 'choix' | 'nombre' | 'complexe' | 'expression' | 'ordre' | 'classement' | 'preuve-a-completer' | 'probleme';

/**
 * Gabarit d'une séance guidée pour un type de savoir : ce que la séance doit faire faire et observer.
 * Un gabarit n'est PAS un modèle à recopier : il fixe des exigences minimales vérifiées par les tests, la forme
 * exacte reste adaptée à la notion. Rédigé par MHÉVORA (analyse pédagogique), pas un texte officiel.
 */
export interface GabaritSeance {
  /** Ce que la séance doit faire comprendre, propre à ce type de savoir. */
  intention: string;
  /** Questions exigées : pour chaque exigence, au moins une question évaluée d'une des formes indiquées. */
  exigences: { role: string; formes: FormeQuestion[] }[];
  /** Ce que l'on observe dans les réponses pour diagnostiquer une difficulté. */
  observations: string[];
  /** Ce qu'il faut faire varier pour que la preuve porte sur au moins deux situations différentes. */
  diversite: string[];
  /** Figure dans la séance. */
  figure: 'obligatoire' | 'recommandee' | 'facultative';
  /** Erreurs de conception à éviter. */
  aEviter: string[];
}

// ─── Profils de matière ────────────────────────────────────────────────────────

export interface ProfilMatiere {
  subjectId: SubjectId;
  /** Ce qui fait la spécificité de l'apprentissage dans cette matière. */
  approche: string;
  /** Types de savoir rencontrés dans cette matière. */
  typesSavoir: TypeSavoir[];
  /** Formes d'épreuve visées en fin de parcours (repères de travail, pas un texte officiel). */
  productionsFinales: string[];
}

// ─── Typage des sous-chapitres ─────────────────────────────────────────────────

/** Type de savoir d'un chapitre (par défaut) et exceptions sous-chapitre par sous-chapitre. */
export interface TypageChapitre {
  /** Type de savoir par défaut des sous-chapitres de ce chapitre. */
  type: TypeSavoir;
  justification: string;
  /** Sous-chapitres (slug) dont le type diffère du type du chapitre. */
  exceptions?: Record<string, { type: TypeSavoir; justification: string }>;
}

// ─── Vérification des contenus ─────────────────────────────────────────────────

/**
 * Degré de vérification, du plus faible au plus fort. Seuls « relu-enseignant » et « teste-eleves » valent validation.
 * Un contenu `review: 'pending'` est « redige-mhevora » ; un contenu `review: 'reviewed'` est « relu-enseignant ».
 */
export type Verification = 'structure' | 'redige-mhevora' | 'relu-enseignant' | 'teste-eleves';

// ─── Unité d'apprentissage ─────────────────────────────────────────────────────

/**
 * Lien entre une étape et un contenu réel :
 * - « disponible » : le contenu existe et couvre l'étape ;
 * - « partielle » : il en couvre une partie ;
 * - « a-produire » : on sait que le contenu manque ;
 * - « non-rattachee » : personne n'a encore vérifié quel contenu existant correspond à l'étape.
 *   C'est l'état de départ : le rattachement viendra plus tard. Ce n'est PAS une absence.
 */
export type Disponibilite = 'disponible' | 'partielle' | 'a-produire' | 'non-rattachee';

/** Référence vers un contenu existant (jamais recopié). */
export type RefContenu =
  | { kind: 'lesson'; lessonId: string; section?: number }
  | { kind: 'quiz'; itemId: string }
  | { kind: 'flashcards'; itemId: string }
  | { kind: 'lab'; simulationId: string; mode?: LabMode };

export interface EtapeUnite {
  /** Identifiant stable dans l'unité : « 3-expliquer » ou « 3-expliquer:2 » (2ᵉ partie). */
  id: string;
  type: TypeEtape;
  consigne: string;
  dimensions: Dimension[];
  experiences: Experience[];
  modeLab?: LabMode;
  /** Partie de l'exigence d'apprentissage traitée par cette étape, mot pour mot. */
  partie?: string;
  disponibilite: Disponibilite;
  refs: RefContenu[];
  /** Ce qui manque, si l'étape est « partielle » ou « a-produire ». */
  raison?: string;
}

export interface UniteApprentissage {
  /** Clé du sous-chapitre (référentiel) : « matière/chapitre/slug ». */
  sousChapitre: string;
  subjectId: SubjectId;
  typeSavoir: TypeSavoir;
  /** Niveaux à atteindre, dans l'ordre de la famille de la matière. */
  dimensionsVisees: Dimension[];
  etapes: EtapeUnite[];
  verification: Verification;
  /** Toujours vrai pour l'instant : le typage et les déroulés sont une analyse MHÉVORA, à relire. */
  analyseProvisoire: true;
}

/** Blocs de cours qui peuvent réaliser chaque type d'étape (contrôlé par TypeScript : chaque type de bloc est classé). */
export type BlocsParType = Record<LessonBlock['type'], TypeEtape[]>;

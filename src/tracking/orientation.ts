import type { Dimension } from '@/content/objectives';
import { ETAPES, uniteParDefaut, type EtapeUnite, type TypeEtape } from '@/content/parcours';
import { dependantsDirects, estBloquant, prerequisDirects } from '@/content/parcours/prerequis';
import { findSubChapter, listSubChapters } from '@/content/referentiel';
import type { SubjectId } from '@/types/education';
import { activitesPour, type ActiviteProposee } from './activites';
import { ressourcesDe, type Ressource } from './ressources';
import { diagnostiquerErreurs, etapesDeRemediationDetaillees, verificationDeLErreur, type Certitude, type DiagnosticErreur, type EtatCorrection } from './difficultes';
import { etatEleve, profondeursDuGraphe, type SituationPrerequis } from './eleve';
import { dateDeReference, numeroDuJour, PREFIXE_SITUATION_SEANCE, planifierRevisions, planifierSousChapitre, type PlanReverification, type PlanRevision, type StatutTransfert, type TypeVerification } from './revisions';
import { poseSansErreur } from './maitrise';
import type { EtatSousChapitre } from './sousChapitres';
import type { Activity } from './types';

/** Compatibilité : les quatre situations des prérequis (phase 4.0) sont calculées dans l'état central (`eleve.ts`, phase 4.1). */
export { situationPrerequis, type SituationPrerequis } from './eleve';

/**
 * ORIENTATION DE L'ÉLÈVE — moteur pédagogique, étape 3, phase D.
 *
 * Relie les trois modèles déjà construits, sans en ajouter un quatrième :
 * - phase A : le déroulé d'apprentissage de chaque sous-chapitre (étapes, niveaux attestés, mode du LAB) ;
 * - phase B : le graphe des prérequis (seules les arêtes indispensables et établies bloquent) ;
 * - phase C : l'état réel de l'élève, recalculé à partir du journal (rien n'est écrit).
 *
 * Fonctions pures : mêmes activités et même date → même résultat. Aucun écran ne les utilise encore.
 *
* Phase 4.1 : `orienter` lit l'état central de l'élève (`eleve.ts`) au lieu de recalculer la progression ; les
 * résultats sont identiques.
 *
 * Phase 4.0 : le choix des activités d'une étape (`activitesPour`) vit dans le module neutre `activites.ts`, partagé avec
 * les difficultés ; l'index des contenus (`ressourcesDe`) vit dans `ressources.ts`. Les règles n'ont pas changé.
 *
 * Règles (aucune règle de jugement nouvelle) :
 * - « acquis » = « maîtrisé » au sens de la phase C. Consulter ou découvrir n'est JAMAIS maîtriser.
 * - On ne propose QUE des activités qui existent : un cours et sa partie, un questionnaire, un paquet de cartes,
 *   une simulation dans un mode réellement proposé. Une étape sans contenu est signalée comme manquante et
 *   n'est jamais remplacée par une activité inventée.
 * - On ne saute pas l'explication : si rien n'enseigne un sous-chapitre, on ne propose pas de l'évaluer d'abord.
 * - Ordre des propositions :
 *   1. reprendre un sous-chapitre en difficulté ;
 *   2. consolider un sous-chapitre déjà pratiqué dont d'autres dépendent ;
 *   3. consolider les autres sous-chapitres pratiqués ;
 *   4. continuer un sous-chapitre découvert et accessible ;
 *   5. commencer un sous-chapitre accessible, dans l'ordre du graphe ;
 *   6. réviser un sous-chapitre maîtrisé, le plus ancien d'abord (même critère que la suggestion du jour).
 *   C'est l'ordre déjà annoncé dans le plan de l'étape 3.
 *
 * Phase 4.2 : les erreurs du catalogue observées dans le journal (bilan des difficultés, phase D du plan) précisent
 * les priorités. L'orientation reste le SEUL endroit qui décide de l'ordre ; les difficultés ne fournissent que le
 * diagnostic et les étapes de remédiation possibles. Règles :
 * - erreur IDENTIFIÉE ou PROBABLE, non corrigée → « reprendre une erreur », avant toute autre priorité : on suit la
 *   remédiation de cette erreur (première étape qui a une activité réelle ; la suite est jointe). Si la correction est
 *   déjà en cours (une réussite depuis la dernière apparition), on propose seulement de la CONFIRMER, avec les seules
 *   activités dont une réussite sans aide compte pour la correction (règle existante des difficultés).
 *   Les autres propositions des sous-chapitres concernés sont retirées (on ne demande pas à la fois de remédier et de
 *   s'entraîner ailleurs sur la même notion), sauf si MHÉVORA ne peut pas vérifier la correction : rien ne serait
 *   alors jamais débloqué ;
 * - simple HYPOTHÈSE (un seul indice) → seulement une VÉRIFICATION ciblée : les questions qui attestent l'erreur, ou
 *   le LAB en mode pratique, jamais un cours, un mode guidé ni une remédiation. Si une proposition existante contient déjà ces activités, elle porte
 *   la vérification (pas de doublon) ; sinon une proposition « vérifier une hypothèse » est ajoutée, après la
 *   consolidation des prérequis ;
 * - erreur CORRIGÉE → elle sort des priorités ;
 * - une même erreur apparaît dans une seule proposition ; un sous-chapitre bloqué par ses prérequis ne reçoit pas de
 *   remédiation (ses prérequis passent d'abord) ;
 * - sans erreur observée, les propositions et leur ordre sont exactement ceux d'avant.
 *
 * Phase 4.3 : « réviser » vient du module de révision (`revisions.ts`), SEUL propriétaire de la planification. L'orientation
 * n'y calcule aucune échéance ; elle reçoit une date (par défaut, celle de la dernière activité du journal) et :
 * - ne propose de réviser un sous-chapitre maîtrisé que si sa révision est DUE, avec la vérification prévue par le plan
 *   (activités qui prouvent : questionnaires, LAB en mode pratique ; jamais un cours ni des cartes) ; une révision à jour
 *   n'est pas proposée (pas de répétition inutile) ;
 * - ordonne les révisions dues de la plus urgente (temps écoulé rapporté à l'intervalle) à la moins urgente ;
 * - ajoute la REVÉRIFICATION des erreurs corrigées dont l'échéance est arrivée (« revérifier une erreur », juste après la
 *   vérification des hypothèses) : portée par une proposition qui contient déjà l'une de ses activités (chacune suffit à
 *   la revérifier ; une proposition plus tardive, comme une révision due, prend alors cette priorité), jamais sur un
 *   sous-chapitre en remédiation ou bloqué ;
 * - une révision due sans activité possible est signalée dans `enAttenteDeContenu`.
 *
 * Mission mathématiques, phase B (états de maîtrise, `maitrise.ts`) :
 * - acquis « à revérifier » (un échec isolé après l'acquisition) → « revérifier un acquis » : uniquement des activités
 *   qui contiennent une question que l'élève n'a JAMAIS rencontrée sur ce sous-chapitre (R6 : seule une question
 *   nouvelle ou une variante lève le doute). Elle remplace la révision espacée du même sous-chapitre (pas de doublon).
 *   S'il n'en existe plus : le doute reste ouvert, le manque est signalé dans `enAttenteDeContenu` (ce n'est jamais la
 *   faute de l'élève) et, si le cours n'a pas été relu depuis l'échec, sa relecture est proposée comme remédiation ;
 * - acquis « fragilisé » → « reprendre une difficulté », comme avant (explication, exemple corrigé) ; une fois le cours
 *   relu après le dernier échec, la proposition devient la vérification par des questions nouvelles (R9) : on ne
 *   demande jamais de relire indéfiniment ;
 * - hors mathématiques, rien ne change (`maitrise` vaut null).
 */

/** Accès à un sous-chapitre selon ses prérequis indispensables. */
export type Acces =
  | 'libre' // aucun prérequis indispensable : l'élève peut l'étudier quand il veut
  | 'prerequis-maitrises' // il a des prérequis indispensables, tous maîtrisés
  /**
   * Les prérequis non maîtrisés ont tous été TRAVAILLÉS, mais MHÉVORA n'a pas encore de quoi vérifier leur maîtrise
   * (un niveau sans exercice). Ils ne sont pas comptés comme maîtrisés ; ils ne bloquent pas non plus, sinon l'élève
   * serait arrêté par un manque de contenu et non par un manque de connaissances. Signalé comme tel.
   */
  | 'prerequis-non-verifiables'
  | 'prerequis-manquants'; // au moins un prérequis indispensable n'est ni maîtrisé, ni travaillé-mais-invérifiable

/** Situation pédagogique, déduite de l'état (phase C) et de l'accès (phase B). */
export type Situation =
  | 'maitrise'
  | 'a-consolider' // pratiqué, pas encore maîtrisé (preuves présentes)
  | 'peut-commencer' // non étudié ou seulement découvert, prérequis indispensables maîtrisés ou absents
  | 'bloque'; // non étudié ou seulement découvert, prérequis indispensables manquants

/** Ce que MHÉVORA peut réellement offrir pour ce sous-chapitre aujourd'hui. */
export type Apprentissage =
  | 'possible' // au moins un contenu l'enseigne (cours ou simulation)
  | 'evaluation-seulement' // des questions l'évaluent, mais rien ne l'enseigne
  | 'indisponible'; // aucun contenu MHÉVORA

export interface ProchaineEtape {
  /** Étape du déroulé (phase A) visée. */
  etape: Pick<EtapeUnite, 'id' | 'type' | 'consigne' | 'dimensions' | 'partie'>;
  /** Niveau que l'étape doit permettre d'attester, s'il y en a un. */
  niveauVise?: Dimension;
  /** Activités existantes qui réalisent l'étape (vide = contenu manquant). */
  activites: ActiviteProposee[];
  /** Les contenus proposés ne sont pas encore relus par un enseignant. */
  contenuProvisoire: boolean;
  /** Ce qui manque, quand aucune activité n'existe pour cette étape. */
  manque?: string;
}

export interface OrientationSousChapitre {
  key: string;
  subjectId: SubjectId;
  etat: EtatSousChapitre['etat'];
  difficulte: boolean;
  situation: Situation;
  acces: Acces;
  /** Prérequis indispensables non maîtrisés, du plus fondamental au plus proche (directs et transitifs). */
  prerequisManquants: string[];
  /** Parmi eux : travaillés, mais impossibles à vérifier faute d'exercice MHÉVORA (non bloquants, jamais « maîtrisés »). */
  prerequisNonVerifiables: string[];
  /** Parmi eux : travaillés et vérifiables, mais non maîtrisés → à consolider avant de poursuivre. */
  prerequisAConsolider: string[];
  /** Parmi eux : jamais travaillés → à découvrir avant de poursuivre. */
  prerequisADecouvrir: string[];
  /**
   * TOUS les prérequis indispensables (directs et transitifs), du plus fondamental au plus proche, avec leur situation.
   * `prerequisManquants` = ceux qui ne sont pas 'maitrise', dans le même ordre.
   */
  prerequis: { key: string; situation: SituationPrerequis }[];
  /** Prérequis seulement utiles, non maîtrisés : conseillés, jamais bloquants. */
  prerequisConseilles: string[];
  /** Sous-chapitres non maîtrisés qui attendent celui-ci (il les débloque une fois maîtrisé). */
  debloque: string[];
  apprentissage: Apprentissage;
  /** Prochaine étape pertinente du déroulé, ou null si l'accès est bloqué. */
  prochaineEtape: ProchaineEtape | null;
  /** Erreurs identifiées ou probables, non corrigées, qui portent sur ce sous-chapitre (absent s'il n'y en a pas). */
  erreursActives?: string[];
  /** Simples hypothèses d'erreur, non corrigées, qui portent sur ce sous-chapitre (absent s'il n'y en a pas). */
  hypothesesAVerifier?: string[];
  /** Sous-chapitre maîtrisé : son plan de révision (phase 4.3, module de révision). Absent sinon. */
  revision?: PlanRevision;
  /**
   * Suivi après l'acquisition (mathématiques) : état, et nombre de questions évaluées de ce sous-chapitre que l'élève
   * n'a jamais rencontrées (seules capables de lever un doute ou de rétablir un acquis). Absent hors mathématiques.
   */
  maitrise?: { statut: NonNullable<EtatSousChapitre['maitrise']>['statut']; questionsNouvelles: number };
}

/** Priorités propres à un sous-chapitre (étape 3). */
export type PrioriteSousChapitre =
  | 'reprendre-difficulte'
  | 'consolider-prerequis'
  | 'consolider'
  | 'continuer'
  | 'commencer'
  /** Phase F : sous-chapitre en pause après des échecs répétés ; on avance ailleurs, il reviendra (jamais retiré). */
  | 'reprendre-plus-tard'
  | 'reviser';
/** Toutes les priorités : les erreurs observées (phase 4.2) et la revérification des erreurs corrigées (phase 4.3). */
export type Priorite = 'reprendre-erreur' | 'verifier-hypothese' | 'reverifier-erreur' | 'reverifier-acquis' | PrioriteSousChapitre;

/**
 * Stratégie de reprise d'un sous-chapitre en difficulté (mission mathématiques, phase F ; PARTIE IX : « après deux
 * échecs pertinents, changer de stratégie plutôt que répéter exactement le même exercice » ; PARTIE X : une difficulté
 * n'enferme jamais l'élève dans une boucle) :
 * - `autre-approche` : une autre façon d'enseigner que celle déjà essayée (séance guidée ↔ cours, autre partie du cours) ;
 * - `prerequis` (porté par la proposition du PRÉREQUIS) : un prérequis indispensable non acquis est proposé juste avant
 *   (simple conseil : rien n'est verrouillé) ;
 * - `pause` : après trop de jours d'échec, le sous-chapitre passe après le reste du programme quelques jours, puis
 *   revient avec une autre approche.
 */
export type StrategieReprise = 'autre-approche' | 'prerequis' | 'pause';

/** Paramètres de la reprise (provisoires, à valider par l'équipe pédagogique, comme les seuils R1–R11). */
export const PARAMETRES_REPRISE = {
  /** Jours d'échec (réponses sans aide) qui déclenchent le changement de stratégie. */
  joursAvantChangement: 2,
  /** Jours d'échec qui déclenchent la pause (passer à une autre partie du programme). */
  joursAvantPause: 3,
  /** Durée de la pause, en jours depuis le dernier échec ; ensuite la reprise revient, avec une autre approche. */
  dureePause: 3,
} as const;

/** Ordre des priorités : décidé ici seulement. Sans erreur observée, c'est l'ordre de l'étape 3. */
export const ORDRE_DES_PRIORITES: readonly Priorite[] = [
  'reprendre-erreur',
  'reprendre-difficulte',
  'consolider-prerequis',
  'verifier-hypothese',
  'reverifier-erreur',
  'reverifier-acquis',
  'consolider',
  'continuer',
  'commencer',
  'reprendre-plus-tard',
  'reviser',
];

export interface ErreurTraitee {
  id: string;
  certitude: Exclude<Certitude, 'hypothese'>;
  correction: Exclude<EtatCorrection, 'corrigee'>;
}

export interface Proposition {
  key: string;
  priorite: Priorite;
  /** Phrase honnête : pourquoi cette proposition. */
  raison: string;
  etape: ProchaineEtape;
  /** « reprendre une erreur » : les erreurs dont on suit la remédiation (absent sinon). */
  erreurs?: ErreurTraitee[];
  /**
   * « reprendre une erreur » : toute la remédiation, dans l'ordre du catalogue, avec ses seules activités réelles ;
   * `etape` en est l'étape à faire maintenant. Absent sinon.
   */
  remediation?: { type: TypeEtape; activites: ActiviteProposee[] }[];
  /** Hypothèses d'erreur que cette proposition permet de vérifier (vérification ciblée ; absent sinon). */
  hypothesesVerifiees?: string[];
  /**
   * Hypothèses d'erreur (un seul indice) sur le même sous-chapitre, qui attendent la fin de cette reprise pour être
   * vérifiées (phase I) : une seule consigne par notion, et une hypothèse n'est jamais présentée comme une erreur.
   */
  hypothesesEnAttente?: string[];
  /** Erreurs corrigées dont cette proposition fait la revérification espacée (phase 4.3 ; absent sinon). */
  erreursReverifiees?: string[];
  /**
   * Reprise après des échecs répétés (mission mathématiques, phase F) : la stratégie choisie pour ne pas répéter la même
   * remédiation (absent quand c'est une première reprise, ou hors reprise).
   */
  strategie?: StrategieReprise;
  /** Révision espacée due d'un sous-chapitre maîtrisé : où en est le plan (phase 4.3 ; absent sinon). */
  revision?: { palier: number; intervalle: number; echeance: number; retard: number; verification: TypeVerification; ideale: TypeVerification; transfert: StatutTransfert };
}

export interface Orientation {
  sousChapitres: OrientationSousChapitre[];
  /** Propositions réalisables, dans l'ordre de priorité. Chaque proposition a au moins une activité réelle. */
  propositions: Proposition[];
  /** Sous-chapitres accessibles ou à consolider pour lesquels MHÉVORA n'a pas encore le contenu nécessaire. */
  enAttenteDeContenu: { key: string; raison: string; erreurId?: string }[];
  /** Preuves du journal qui n'ont pu être rattachées à aucun sous-chapitre (phase C). */
  preuvesNonRattachees: number;
}

// ─── Étapes et activités ───────────────────────────────────────────────────────

const ETAPES_EXPOSITION: TypeEtape[] = ['decouvrir', 'expliquer', 'exemple-resolu', 'synthese'];
const ETAPES_REPRISE: TypeEtape[] = ['exemple-resolu', 'expliquer'];

/** Une étape fournit-elle une preuve ? Pour le LAB : seulement en mode guidé ou pratique (règle de la phase A). */
const fournitPreuve = (e: Pick<EtapeUnite, 'type' | 'modeLab'>) => {
  const p = ETAPES[e.type].preuve;
  return p === 'selon-mode' ? !!e.modeLab && e.modeLab !== 'demo' : p !== 'aucune';
};

/** Première étape, parmi des candidates ordonnées, qui a une activité réelle ; sinon la première, avec ce qui manque. */
function choisir(candidates: EtapeUnite[], ressources: Ressource[], niveau?: Dimension): ProchaineEtape | null {
  if (!candidates.length) return null;
  for (const e of candidates) {
    const { activites, provisoire } = activitesPour(e, ressources, niveau);
    if (activites.length) return { etape: resume(e), ...(niveau ? { niveauVise: niveau } : {}), activites, contenuProvisoire: provisoire };
  }
  const e = candidates[0];
  return {
    etape: resume(e),
    ...(niveau ? { niveauVise: niveau } : {}),
    activites: [],
    contenuProvisoire: false,
    manque: `Aucun contenu MHÉVORA ne permet encore l’étape « ${ETAPES[e.type].label} »${niveau ? ` au niveau « ${niveau} »` : ''}.`,
  };
}

const resume = (e: EtapeUnite) => ({ id: e.id, type: e.type, consigne: e.consigne, dimensions: e.dimensions, ...(e.partie ? { partie: e.partie } : {}) });

/**
 * Prochaine étape du déroulé (phase A) selon l'état réel (phase C) :
 * - non étudié : découvrir ou comprendre (on commence par enseigner) ;
 * - découvert sans preuve : première étape qui fournit une preuve (vérifier, s'entraîner) ;
 * - en consolidation : une étape qui atteste le premier niveau non acquis ;
 *   (dans ces deux cas, on vise d'abord un niveau que MHÉVORA peut réellement vérifier) ;
 * - en difficulté : reprendre l'exemple corrigé ou l'explication ;
 * - maîtrisé : la prochaine vérification du plan de révision (phase 4.3).
 */
export function prochaineEtape(e: EtatSousChapitre): ProchaineEtape | null {
  const sc = findSubChapter(e.key);
  const unite = sc && uniteParDefaut(sc);
  if (!unite) return null;
  const ressources = ressourcesDe(e.key);
  const etapes = unite.etapes;
  // Maîtrisé : la vérification prévue par le module de révision (seul propriétaire), quelle que soit l'échéance.
  if (e.etat === 'mastered') return etapeDeRevision(planifierSousChapitre(e, 0), etapes);
  if (e.difficulte) {
    const reprise = ETAPES_REPRISE.flatMap((t) => etapes.filter((s) => s.type === t));
    return choisir(reprise, ressources);
  }
  if (e.etat === 'not_studied') return choisir(etapes.filter((s) => ETAPES_EXPOSITION.includes(s.type)), ressources);
  // Le premier niveau non acquis que MHÉVORA peut vérifier ; à défaut, le premier non acquis (le manque sera signalé).
  const nonAcquis = e.niveaux.filter((n) => n.status !== 'acquired');
  const niveau = (nonAcquis.find((n) => n.assessable) ?? nonAcquis[0])?.id;
  if (e.etat === 'discovered') {
    // On ne propose une évaluation qu'après avoir pu être enseigné : ici, le sous-chapitre a déjà été consulté.
    return choisir(etapes.filter((s) => fournitPreuve(s) && (!niveau || s.dimensions.includes(niveau))), ressources, niveau);
  }
  // En consolidation : le premier niveau non acquis. Si l'élève ne peut pas l'attester faute de contenu, on le dit.
  if (!niveau) return choisir(etapes.filter((s) => s.type === 'revision'), ressources);
  return choisir(etapes.filter((s) => fournitPreuve(s) && s.dimensions.includes(niveau)), ressources, niveau);
}

/** Prochaine étape d'un sous-chapitre maîtrisé, d'après son plan de révision (aucune règle de révision ici). */
function etapeDeRevision(plan: PlanRevision | null, etapes: EtapeUnite[]): ProchaineEtape | null {
  const v = plan?.prochaineVerification;
  if (v) {
    const niveau = v.niveaux.at(-1);
    return { etape: resume(v.etape), ...(niveau ? { niveauVise: niveau } : {}), activites: v.activites.map((a) => ({ ...a })), contenuProvisoire: v.provisoire };
  }
  const e = etapes.find((s) => s.type === 'revision');
  if (!e) return null;
  return { etape: resume(e), activites: [], contenuProvisoire: false, manque: plan?.manque[0] ?? `Aucun contenu MHÉVORA ne permet encore l’étape « ${ETAPES[e.type].label} ».` };
}

// ─── Orientation ───────────────────────────────────────────────────────────────

function apprentissage(key: string): Apprentissage {
  const r = ressourcesDe(key);
  // Une séance guidée enseigne avant d'évaluer (phase F de la mission mathématiques) : elle rend l'apprentissage possible.
  if (r.some((x) => x.kind === 'lesson' || x.kind === 'lab' || x.kind === 'seance')) return 'possible';
  return r.length ? 'evaluation-seulement' : 'indisponible';
}

/**
 * Orientation complète de l'élève, pour une matière ou pour tout le référentiel.
 * Les prérequis d'une autre matière comptent (par exemple, les mathématiques pour la physique).
 * `aujourdhui` : date de l'orientation, pour les révisions espacées (par défaut, celle de la dernière activité du journal ;
 * l'horloge n'est jamais lue).
 */
export function orienter(activities: Activity[], subjectId?: SubjectId, aujourdhui: number = dateDeReference(activities)): Orientation {
  // État central (phase 4.1) : progression, acquis et situation des prérequis calculés une fois par journal.
  const etat = etatEleve(activities);
  const { sousChapitres: tous, nonRattachees, acquis, parCle } = etat;
  const bilan = diagnostiquerErreurs(activities);
  // Plan de révision (phase 4.3) : seul le module de révision décide de ce qui est dû.
  const plan = planifierRevisions(etat, bilan, aujourdhui);
  const planDe = new Map(plan.sousChapitres.map((p) => [p.key, p]));
  const cles = new Set(listSubChapters(subjectId).map((s) => s.key));
  const prof = profondeursDuGraphe();
  const rang = new Map(listSubChapters().map((s, i) => [s.key, i]));

  const sousChapitres: OrientationSousChapitre[] = tous
    .filter((e) => cles.has(e.key))
    .map((e) => {
      const bloquants = prerequisDirects(e.key, estBloquant);
      // Copies : la réponse appartient à l'appelant, l'état central reste intact.
      const prerequis = (etat.prerequis.get(e.key) ?? []).map((p) => ({ key: p.key, situation: p.situation }));
      const prerequisManquants = prerequis.filter((p) => p.situation !== 'maitrise').map((p) => p.key);
      const prerequisNonVerifiables = prerequis.filter((p) => p.situation === 'non-verifiable').map((p) => p.key);
      const dansLaSituation = (x: SituationPrerequis) => prerequis.filter((p) => p.situation === x).map((p) => p.key);
      const acces: Acces = !bloquants.length
        ? 'libre'
        : !prerequisManquants.length
          ? 'prerequis-maitrises'
          : prerequisNonVerifiables.length === prerequisManquants.length
            ? 'prerequis-non-verifiables'
            : 'prerequis-manquants';
      let situation: Situation;
      if (e.etat === 'mastered') situation = 'maitrise';
      else if (e.etat === 'consolidating') situation = 'a-consolider';
      else situation = acces === 'prerequis-manquants' ? 'bloque' : 'peut-commencer';
      return {
        key: e.key,
        subjectId: e.subjectId,
        etat: e.etat,
        difficulte: e.difficulte,
        situation,
        acces,
        prerequisManquants,
        prerequisNonVerifiables,
        prerequisAConsolider: dansLaSituation('a-consolider'),
        prerequisADecouvrir: dansLaSituation('a-decouvrir'),
        prerequis,
        prerequisConseilles: prerequisDirects(e.key, (p) => p.force === 'utile').map((p) => p.requiert).filter((k) => !acquis.has(k)),
        debloque: dependantsDirects(e.key, estBloquant).map((p) => p.de).filter((k) => !acquis.has(k)),
        apprentissage: apprentissage(e.key),
        // Un sous-chapitre bloqué n'a pas de prochaine étape propre : ce sont ses prérequis qu'il faut travailler.
        prochaineEtape:
          situation === 'bloque' ? null : situation === 'maitrise' ? etapeDeRevision(planDe.get(e.key) ?? null, uniteDuSousChapitre(e.key)) : prochaineEtape(e),
        ...(planDe.has(e.key) ? { revision: planDe.get(e.key)! } : {}),
        ...(e.maitrise ? { maitrise: { statut: e.maitrise.statut, questionsNouvelles: questionsNouvelles(e).reduce((n, x) => n + x.items.length, 0) } } : {}),
      };
    });

  const priorite = (o: OrientationSousChapitre): PrioriteSousChapitre | null => {
    if (o.situation === 'maitrise') return 'reviser';
    if (o.situation === 'a-consolider') return o.difficulte ? 'reprendre-difficulte' : o.debloque.length ? 'consolider-prerequis' : 'consolider';
    if (o.situation === 'peut-commencer') return o.etat === 'discovered' ? 'continuer' : 'commencer';
    return null;
  };
  const ancien = (k: string) => parCle.get(k)?.derniereActivite ?? 0;

  const propositions: Proposition[] = [];
  const enAttenteDeContenu: Orientation['enAttenteDeContenu'] = [];
  for (const o of sousChapitres) {
    const e = parCle.get(o.key);
    // États de maîtrise (mathématiques) : doute à lever, acquis fragilisé à rétablir.
    const verif = e && o.situation !== 'bloque' ? verificationDeLAcquis(e) : null;
    if (verif) {
      if (verif.enAttente) enAttenteDeContenu.push({ key: o.key, raison: verif.enAttente });
      if (verif.proposition) propositions.push(verif.proposition);
      if (verif.remplace) continue;
    }
    const p = priorite(o);
    if (!p || !o.prochaineEtape) continue;
    // Réviser : seulement quand le plan dit que c'est dû (phase 4.3). Une révision à jour n'est pas proposée.
    if (p === 'reviser' && o.revision?.statut !== 'due') continue;
    if (!o.prochaineEtape.activites.length) {
      enAttenteDeContenu.push({ key: o.key, raison: o.prochaineEtape.manque ?? 'Contenu manquant.' });
      continue;
    }
    const proposition: Proposition = { key: o.key, priorite: p, raison: raisonDe(p, o), etape: o.prochaineEtape };
    // Phase F, mathématiques seulement (couche de maîtrise) : hors mathématiques, rien ne change.
    if (p === 'reprendre-difficulte' && e?.maitrise) adapterLaReprise(proposition, e, aujourdhui);
    if (p === 'reviser' && o.revision?.prochaineVerification) {
      const r = o.revision;
      const v = r.prochaineVerification!;
      proposition.revision = { palier: r.palier, intervalle: r.intervalle, echeance: r.echeance, retard: r.retard, verification: v.type, ideale: v.ideale, transfert: r.transfert.statut };
    }
    propositions.push(proposition);
  }

  // Phase F : une reprise qui piétine fait passer d'abord ses prérequis indispensables non acquis (conseil, pas verrou).
  const avances = avancerLesPrerequis(propositions, sousChapitres, parCle);

  // Erreurs observées (phase 4.2) : elles précisent les priorités ; l'ordre reste décidé ci-dessous.
  const erreursDuBilan = integrerErreurs(bilan.erreurs, sousChapitres, propositions, enAttenteDeContenu);
  // Erreurs corrigées dont la revérification est due (phase 4.3).
  integrerReverifications(plan.erreurs, sousChapitres, propositions, enAttenteDeContenu);
  const urgence = (p: Proposition) =>
    p.priorite === 'reviser' ? (planDe.get(p.key)?.urgence ?? 0) : p.priorite === 'reverifier-erreur' ? Math.max(planDe.get(p.key)?.urgence ?? 0, ...urgenceDesErreurs(p, plan.erreurs)) : 0;

  const RANG_CERTITUDE = ['identifiee', 'probable'];
  const RANG_CORRECTION = ['active', 'en-voie-de-correction', 'non-verifiable'];
  const premiere = (p: Proposition) => (p.erreurs?.[0] ? erreursDuBilan.get(p.erreurs[0].id) : undefined);
  propositions.sort((a, b) => {
    const ea = premiere(a);
    const eb = premiere(b);
    return (
      ORDRE_DES_PRIORITES.indexOf(a.priorite) - ORDRE_DES_PRIORITES.indexOf(b.priorite) ||
      // Entre erreurs : la plus certaine, celle dont la correction n'a pas commencé, la plus fréquente, la plus récente.
      (ea && eb
        ? RANG_CERTITUDE.indexOf(ea.certitude) - RANG_CERTITUDE.indexOf(eb.certitude) ||
          RANG_CORRECTION.indexOf(ea.correction.etat) - RANG_CORRECTION.indexOf(eb.correction.etat) ||
          eb.occurrences - ea.occurrences ||
          eb.derniere - ea.derniere
        : 0) ||
      // Révisions : la plus urgente d'abord (temps écoulé rapporté à l'intervalle), puis la plus ancienne.
      urgence(b) - urgence(a) ||
      (a.priorite === 'reviser' ? ancien(a.key) - ancien(b.key) : 0) ||
      (prof.get(a.key) ?? 0) - (prof.get(b.key) ?? 0) ||
      (rang.get(a.key) ?? 0) - (rang.get(b.key) ?? 0) ||
      cleErreurs(a).localeCompare(cleErreurs(b))
    );
  });

  // Un prérequis avancé passe juste avant la reprise qui piétine, sans jamais passer devant une priorité plus haute
  // (la reprise a pu devenir « reprendre une erreur » en recevant les erreurs observées).
  const rangDe = (x: Proposition) => ORDRE_DES_PRIORITES.indexOf(x.priorite);
  for (const [k, dependants] of avances) {
    const i = propositions.findIndex((x) => x.key === k && x.strategie === 'prerequis');
    const j = propositions.findIndex((x) => dependants.has(x.key));
    if (i < 0 || j < 0 || i < j) continue;
    const [pre] = propositions.splice(i, 1);
    let cible = j;
    while (cible < propositions.length && rangDe(propositions[cible]) < rangDe(pre)) cible++;
    propositions.splice(cible, 0, pre);
  }

  const preuvesNonRattachees = subjectId ? nonRattachees.filter((n) => etat.matiereActivite.get(n.activityId) === subjectId).length : nonRattachees.length;
  return { sousChapitres, propositions, enAttenteDeContenu, preuvesNonRattachees };
}

// ─── Décision pédagogique (mission mathématiques, phase F, PARTIE X) ───────────────

/**
 * Les huit décisions du professeur (PARTIE X). Ce n'est PAS un second moteur : chaque proposition de `orienter` est
 * simplement nommée par la décision qu'elle réalise, pour que les écrans parlent le même langage que la mission.
 */
export type DecisionPedagogique =
  | 'apprendre-notion'
  | 'consolider-prerequis'
  | 'reprendre-erreur'
  | 'approfondir-comprehension'
  | 'entrainement-autonome'
  | 'probleme-transfert'
  | 'reviser-acquis'
  | 'autre-partie';

export const LIBELLE_DECISION: Record<DecisionPedagogique, string> = {
  'apprendre-notion': 'Apprendre une nouvelle notion',
  'consolider-prerequis': 'Consolider un prérequis',
  'reprendre-erreur': 'Reprendre une erreur',
  'approfondir-comprehension': 'Approfondir ta compréhension',
  'entrainement-autonome': 'T’entraîner en autonomie',
  'probleme-transfert': 'Résoudre un problème de transfert',
  'reviser-acquis': 'Réviser un acquis',
  'autre-partie': 'Passer à une autre partie du programme',
};

/**
 * Ce qui fonde une reprise, dit à l'élève (phase I). La décision reste « reprendre une erreur » pour le moteur ; l'écran
 * dit sur quoi elle repose, pour qu'une hypothèse ne soit jamais présentée comme une erreur avérée :
 * - `erreur-confirmee` : une règle de vérification MHÉVORA a constaté l'erreur ;
 * - `difficulte-probable` : le même indice dans plusieurs activités (cause probable, pas certaine) ;
 * - `information-insuffisante` : un seul indice ; l'activité sert à vérifier, rien n'est encore conclu ;
 * - `difficulte-observee` : des réponses fausses répétées, sans cause diagnostiquée ;
 * - `erreur-a-reverifier`, `acquis-a-reverifier` : vérification espacée de ce qui a été corrigé ou acquis.
 */
export type Fondement = 'erreur-confirmee' | 'difficulte-probable' | 'information-insuffisante' | 'difficulte-observee' | 'erreur-a-reverifier' | 'acquis-a-reverifier';

export const LIBELLE_FONDEMENT: Record<Fondement, string> = {
  'erreur-confirmee': 'Reprendre une erreur confirmée',
  'difficulte-probable': 'Travailler une difficulté probable',
  'information-insuffisante': 'Vérifier un point encore incertain',
  'difficulte-observee': 'Reprendre une difficulté',
  'erreur-a-reverifier': 'Vérifier qu’une erreur est bien corrigée',
  'acquis-a-reverifier': 'Revérifier un acquis',
};

export function fondementDe(p: Pick<Proposition, 'priorite' | 'erreurs' | 'strategie'>): Fondement | null {
  if (p.strategie === 'prerequis') return null;
  switch (p.priorite) {
    case 'reprendre-erreur':
      return p.erreurs?.some((e) => e.certitude === 'identifiee') ? 'erreur-confirmee' : 'difficulte-probable';
    case 'verifier-hypothese':
      return 'information-insuffisante';
    case 'reprendre-difficulte':
      return 'difficulte-observee';
    case 'reverifier-erreur':
      return 'erreur-a-reverifier';
    case 'reverifier-acquis':
      return 'acquis-a-reverifier';
    default:
      return null;
  }
}

export function decisionDe(p: Pick<Proposition, 'priorite' | 'etape' | 'revision' | 'strategie'>): DecisionPedagogique {
  if (p.strategie === 'prerequis') return 'consolider-prerequis';
  switch (p.priorite) {
    case 'commencer':
      return 'apprendre-notion';
    case 'continuer':
    case 'consolider':
      if (p.etape.niveauVise === 'comprehension') return 'approfondir-comprehension';
      return p.etape.niveauVise === 'application' || p.etape.etape.type === 'pratique-autonome' ? 'entrainement-autonome' : 'apprendre-notion';
    case 'consolider-prerequis':
      return 'consolider-prerequis';
    case 'reprendre-erreur':
    case 'reprendre-difficulte':
    case 'verifier-hypothese':
    case 'reverifier-erreur':
    case 'reverifier-acquis':
      return 'reprendre-erreur';
    case 'reviser':
      return p.revision?.verification === 'transfert' ? 'probleme-transfert' : 'reviser-acquis';
    case 'reprendre-plus-tard':
      return 'autre-partie';
  }
}

// ─── Reprise après des échecs répétés (mission mathématiques, phase F) ─────────────

/**
 * Jours d'échec récents d'un sous-chapitre : jours (locaux) où au moins une réponse SANS AIDE était fausse, comptés à
 * rebours depuis le dernier jour travaillé, jusqu'au premier jour entièrement réussi. Les réponses aidées (correction,
 * guidage) ne comptent pas : seule une erreur « pertinente » peut faire changer de stratégie.
 */
export function joursDEchec(e: Pick<EtatSousChapitre, 'preuves'>): { jours: number[]; dernier: number | null } {
  const parJour = new Map<number, { echec: boolean; at: number }>();
  for (const p of e.preuves) {
    if (!p.verified) continue;
    const j = numeroDuJour(p.at);
    const x = parJour.get(j) ?? { echec: false, at: 0 };
    parJour.set(j, { echec: x.echec || p.outcome === 'failure', at: Math.max(x.at, p.at) });
  }
  const jours: number[] = [];
  let dernier: number | null = null;
  for (const [j, x] of [...parJour.entries()].sort((a, b) => b[0] - a[0])) {
    if (!x.echec) break;
    jours.push(j);
    dernier ??= x.at;
  }
  return { jours, dernier };
}

/** Moyens de reprise déjà essayés pendant les jours d'échec : séance guidée, questionnaire, cours relu. */
function moyensEssayes(e: EtatSousChapitre, jours: readonly number[]): Set<ActiviteProposee['kind']> {
  const depuis = Math.min(...jours);
  const out = new Set<ActiviteProposee['kind']>();
  for (const p of e.preuves) {
    if (numeroDuJour(p.at) < depuis) continue;
    if (p.context.startsWith(PREFIXE_SITUATION_SEANCE)) out.add('seance');
    else if (p.context.startsWith('quiz:')) out.add('quiz');
  }
  if (e.derniereConsultation !== null && numeroDuJour(e.derniereConsultation) >= depuis) out.add('lesson');
  return out;
}

/**
 * Toutes les façons d'enseigner à nouveau ce sous-chapitre (étapes de reprise et d'exposition, séances guidées qui
 * expliquent avant d'interroger), les moyens pas encore essayés d'abord : c'est le « changement d'approche ».
 */
function autreApproche(e: EtatSousChapitre, essayes: Set<ActiviteProposee['kind']>): ProchaineEtape | null {
  const etapes = uniteDuSousChapitre(e.key);
  const ressources = ressourcesDe(e.key);
  const candidates = [...ETAPES_REPRISE, ...ETAPES_EXPOSITION.filter((t) => !ETAPES_REPRISE.includes(t))].flatMap((t) => etapes.filter((s) => s.type === t));
  if (!candidates.length) return null;
  const toutes: ActiviteProposee[] = [];
  let provisoire = false;
  for (const c of candidates) {
    const r = activitesPour(c, ressources);
    toutes.push(...r.activites);
    provisoire ||= r.provisoire && r.activites.length > 0;
  }
  // Une séance guidée explique autrement (plusieurs approches, exemple résolu, questions nouvelles à chaque passage).
  for (const r of ressources) {
    if (r.kind !== 'seance') continue;
    toutes.push({ kind: 'seance', seanceId: r.seanceId });
    provisoire = true;
  }
  const vus = new Set<string>();
  const uniques = toutes.filter((a) => !vus.has(JSON.stringify(a)) && !!vus.add(JSON.stringify(a)));
  if (!uniques.length) return null;
  const rangDe = (a: ActiviteProposee) => (essayes.has(a.kind) ? 1 : 0);
  const triees = uniques.map((a, i) => ({ a, i })).sort((x, y) => rangDe(x.a) - rangDe(y.a) || x.i - y.i).map((x) => x.a);
  const premiere = triees[0];
  const etape = premiere.kind === 'lesson' ? (candidates.find((c) => activitesPour(c, ressources).activites.some((a) => JSON.stringify(a) === JSON.stringify(premiere))) ?? candidates[0]) : candidates[0];
  return { etape: resume(etape), activites: triees, contenuProvisoire: provisoire };
}

/**
 * Adapte une proposition « reprendre une difficulté » au nombre de jours d'échec (voir `StrategieReprise`).
 * Première reprise : inchangée. Ensuite : autre approche ; puis pause, puis retour avec une autre approche.
 */
function adapterLaReprise(p: Proposition, e: EtatSousChapitre, aujourdhui: number): void {
  const { jours, dernier } = joursDEchec(e);
  if (jours.length < PARAMETRES_REPRISE.joursAvantChangement) return;
  const n = jours.length;
  const enPause = n >= PARAMETRES_REPRISE.joursAvantPause && dernier !== null && numeroDuJour(aujourdhui) - numeroDuJour(dernier) < PARAMETRES_REPRISE.dureePause;
  const alt = autreApproche(e, moyensEssayes(e, jours));
  if (alt) p.etape = alt;
  if (enPause) {
    p.priorite = 'reprendre-plus-tard';
    p.strategie = 'pause';
    p.raison = `Tu as rencontré des difficultés ici ${n} jours différents. Ce n’est pas un échec : avance sur une autre partie du programme et reviens-y dans quelques jours. Tu peux le reprendre quand tu veux ; MHÉVORA te le reproposera, avec une autre approche.`;
    return;
  }
  p.strategie = 'autre-approche';
  p.raison = `Tu as rencontré des difficultés ici ${n} jours différents : plutôt que de refaire la même chose, MHÉVORA te propose de l’aborder autrement${alt?.activites[0]?.kind === 'seance' ? ', avec une séance guidée qui explique pas à pas et pose des questions nouvelles' : alt?.activites[0]?.kind === 'lesson' ? ', en reprenant le cours' : ''}.`;
}

/**
 * Une reprise qui a changé de stratégie (deux jours d'échec ou plus) fait passer d'abord ses prérequis indispensables
 * non acquis : leur proposition fait partie de la reprise (même priorité « reprendre une difficulté », stratégie
 * `prerequis`, décision « consolider un prérequis ») et se place juste avant elle. Un prérequis sans proposition (rien à y faire, ou
 * contenu manquant) n'est pas inventé. Aucun verrou : le sous-chapitre reste proposé, juste après. Rend, pour chaque
 * prérequis avancé, les reprises qui l'ont fait avancer (pour le placer juste avant elles).
 */
function avancerLesPrerequis(propositions: Proposition[], sousChapitres: OrientationSousChapitre[], parCle: ReadonlyMap<string, EtatSousChapitre>): Map<string, Set<string>> {
  const avances = new Map<string, Set<string>>();
  const avancer = (k: string, dependant: string) => avances.set(k, (avances.get(k) ?? new Set()).add(dependant));
  const deLaCle = new Map(sousChapitres.map((o) => [o.key, o]));
  for (const p of [...propositions]) {
    if (!p.strategie) continue;
    const o = deLaCle.get(p.key);
    if (!o) continue;
    const manquants = o.prerequis.filter((x) => x.situation === 'a-consolider' || x.situation === 'a-decouvrir').map((x) => x.key);
    for (const k of manquants) {
      const titre = findSubChapter(p.key)?.title ?? p.key;
      const raison = `Tu as des difficultés sur « ${titre} », qui s’appuie sur ce sous-chapitre encore non acquis : le consolider d’abord devrait t’aider. C’est un conseil : tu restes libre de continuer.`;
      const existante = propositions.find((x) => x.key === k);
      if (existante) {
        // Une proposition déjà au moins aussi urgente (reprendre une erreur, une difficulté) garde sa priorité et sa raison.
        if (ORDRE_DES_PRIORITES.indexOf(existante.priorite) > ORDRE_DES_PRIORITES.indexOf('reprendre-difficulte')) {
          existante.priorite = 'reprendre-difficulte';
          existante.strategie = 'prerequis';
          existante.raison = raison;
          avancer(k, p.key);
        }
        continue;
      }
      const ep = parCle.get(k);
      const etape = ep ? prochaineEtape(ep) : null;
      if (etape?.activites.length) {
        propositions.push({ key: k, priorite: 'reprendre-difficulte', strategie: 'prerequis', raison, etape });
        avancer(k, p.key);
      }
    }
  }
  return avances;
}

// ─── États de maîtrise (mission mathématiques, phase B) ─────────────────────────

/**
 * Activités qui contiennent au moins une question évaluée de ce sous-chapitre que l'élève n'a jamais rencontrée.
 * Les cartes sont exclues : leur réussite est déclarée par l'élève et ne prouve rien.
 * Pour une séance, seules comptent les questions qu'un nouveau passage pose sans qu'une erreur soit nécessaire (parcours
 * et variantes) : ses questions d'accompagnement ne sont posées qu'après une erreur, on ne peut pas les promettre.
 */
function questionsNouvelles(e: EtatSousChapitre): { activite: ActiviteProposee; items: string[] }[] {
  const vues = new Set(e.preuves.map((p) => p.itemId).filter(Boolean));
  const out: { activite: ActiviteProposee; items: string[] }[] = [];
  for (const r of ressourcesDe(e.key)) {
    if (r.kind !== 'quiz' && r.kind !== 'seance') continue;
    const items = r.itemIds.filter((i) => !vues.has(i) && poseSansErreur(i));
    if (!items.length) continue;
    out.push({ activite: r.kind === 'quiz' ? { kind: 'quiz', quizId: r.quizId } : { kind: 'seance', seanceId: r.seanceId }, items });
  }
  return out;
}

function etapeDeVerification(key: string, activites: ActiviteProposee[]): ProchaineEtape {
  const etapes = uniteDuSousChapitre(key);
  const e = etapes.find((s) => fournitPreuve(s) && s.type !== 'revision') ?? etapes.find((s) => fournitPreuve(s)) ?? etapes[0];
  return { etape: resume(e), activites, contenuProvisoire: true };
}

function lecturesDuCours(key: string): ActiviteProposee[] {
  return ressourcesDe(key).flatMap((r): ActiviteProposee[] => (r.kind === 'lesson' ? [{ kind: 'lesson', lessonId: r.lessonId, section: r.section }] : []));
}

/**
 * Doute à lever ou acquis fragilisé : ce que MHÉVORA peut proposer, honnêtement. `remplace` : les propositions
 * ordinaires du sous-chapitre (révision, reprise) cèdent la place.
 */
function verificationDeLAcquis(e: EtatSousChapitre): { proposition?: Proposition; enAttente?: string; remplace: boolean } | null {
  const m = e.maitrise;
  if (!m || (m.statut !== 'a-reverifier' && m.statut !== 'fragilise')) return null;
  const nouvelles = questionsNouvelles(e);
  const unAutreJour = m.dernierEchec !== null ? ' un autre jour que celui de l’erreur' : '';
  const coursRelu = m.dernierEchec !== null && (e.derniereConsultation ?? 0) > m.dernierEchec;
  const cours = lecturesDuCours(e.key);
  const manque = 'MHÉVORA n’a plus de question nouvelle sur ce sous-chapitre pour le vérifier. Ce n’est pas de ton fait : ce manque de contenu est signalé à l’équipe.';
  if (m.statut === 'a-reverifier') {
    if (nouvelles.length) {
      return {
        remplace: true,
        proposition: {
          key: e.key,
          priorite: 'reverifier-acquis',
          raison: `Une de tes dernières réponses était fausse. Ce que tu as acquis n’est pas effacé : une réussite sans aide, sur une question que tu n’as pas encore vue,${unAutreJour}, lèvera le doute.`,
          etape: etapeDeVerification(e.key, nouvelles.map((n) => n.activite)),
        },
      };
    }
    const relire = !coursRelu && cours.length;
    return {
      remplace: !!relire,
      enAttente: `Doute à lever après une erreur : ${manque} Ton acquis reste compté.`,
      ...(relire
        ? {
            proposition: {
              key: e.key,
              priorite: 'reverifier-acquis' as const,
              raison: `Une de tes dernières réponses était fausse. ${manque} En attendant, relis la partie du cours concernée.`,
              etape: { etape: resume(uniteDuSousChapitre(e.key).find((s) => s.type === 'expliquer') ?? uniteDuSousChapitre(e.key)[0]), activites: cours, contenuProvisoire: true },
            },
          }
        : {}),
    };
  }
  // Fragilisé : d'abord la reprise (proposition ordinaire « reprendre une difficulté »), puis la vérification.
  if (!coursRelu && cours.length) return null;
  if (!nouvelles.length) return { remplace: cours.length > 0, enAttente: `Acquis à rétablir : ${manque}` };
  return {
    remplace: true,
    proposition: {
      key: e.key,
      priorite: 'reprendre-difficulte',
      raison: `Tu as repris l’explication. Pour rétablir cet acquis : deux nouvelles réussites sans aide, deux jours différents, dans deux situations différentes, sur des questions que tu n’as pas encore vues.`,
      etape: etapeDeVerification(e.key, nouvelles.map((n) => n.activite)),
    },
  };
}

function raisonDe(p: PrioriteSousChapitre, o: OrientationSousChapitre): string {
  const conseil = o.prerequisConseilles.length ? ' Conseillé d’abord (sans obligation) : revoir les notions utiles indiquées.' : '';
  switch (p) {
    case 'reprendre-difficulte':
      return 'Tes dernières réponses montrent une difficulté : reprends l’explication et un exemple corrigé avant de t’entraîner à nouveau.';
    case 'consolider-prerequis':
      return `Tu as commencé à le pratiquer, et ${o.debloque.length} autre(s) notion(s) en dépendent : le consolider t’ouvrira la suite.`;
    case 'consolider':
      return 'Tu as commencé à le pratiquer : il reste des niveaux à confirmer.';
    case 'continuer':
      return `Tu l’as découvert : vérifie maintenant ce que tu as compris.${o.acces === 'prerequis-non-verifiables' ? ' Ses prérequis sont travaillés mais pas encore vérifiables dans MHÉVORA.' : ''}${conseil}`;
    case 'commencer':
      if (o.acces === 'libre') return `Tu peux le commencer librement : il ne demande aucun prérequis.${conseil}`;
      if (o.acces === 'prerequis-non-verifiables')
        return `Tu as travaillé ses prérequis, mais MHÉVORA n’a pas encore d’exercice pour vérifier que tu les maîtrises : tu peux le commencer, en restant attentif.${conseil}`;
      return `Ses prérequis sont maîtrisés : tu peux le commencer.${conseil}`;
    case 'reviser':
      return raisonRevision(o.revision);
    case 'reprendre-plus-tard':
      return 'Sous-chapitre en pause.';
  }
}

const LIBELLE_VERIFICATION: Record<TypeVerification, string> = {
  rappel: 'retrouver sans aide l’essentiel',
  application: 'l’utiliser dans un exercice, sans aide',
  transfert: 'l’utiliser dans une situation que tu n’as pas encore rencontrée',
  production: 'produire toi-même une réponse complète',
};

function raisonRevision(r: PlanRevision | undefined): string {
  if (!r) return 'Maîtrisé : une révision espacée aide à ne pas l’oublier.';
  const n = r.palier + 1;
  const quand = r.retard > 0 ? `prévue il y a ${r.retard} jour${r.retard > 1 ? 's' : ''}` : 'prévue aujourd’hui';
  const v = r.prochaineVerification;
  const quoi = v ? ` Vérification : ${LIBELLE_VERIFICATION[v.type]}.` : '';
  const transfert = v?.type === 'transfert' ? ' Réussir à nouveau le même exercice ne montrerait pas que tu sais t’en servir ailleurs.' : '';
  const repli = v && v.type !== v.ideale ? ` (MHÉVORA n’a pas encore d’activité pour ${LIBELLE_VERIFICATION[v.ideale]}.)` : '';
  return `Maîtrisé : ${n === 1 ? 'première révision' : `révision n° ${n}`} espacée, ${quand} (intervalle de ${r.intervalle} jours).${quoi}${transfert}${repli}`;
}

// ─── Erreurs observées (phase 4.2) ─────────────────────────────────────────────

const cleErreurs = (p: Proposition) => [...(p.erreurs ?? []).map((e) => e.id), ...(p.hypothesesVerifiees ?? [])].join(',');
const cleActivite = (a: ActiviteProposee) => JSON.stringify(a);
const copieEtape = (e: EtapeUnite) => ({ id: e.id, type: e.type, consigne: e.consigne, dimensions: [...e.dimensions], ...(e.partie ? { partie: e.partie } : {}) });

function raisonErreur(d: DiagnosticErreur): string {
  const quoi = `« ${d.erreur.description} »`;
  const constat =
    d.certitude === 'identifiee'
      ? `Une règle de vérification MHÉVORA a constaté cette erreur : ${quoi}`
      : `Le même indice est apparu dans ${d.activites} activités distinctes : c’est une difficulté probable, pas encore une certitude. Cause possible : ${quoi}`;
  if (d.correction.etat === 'en-voie-de-correction')
    return `${constat} Tu as déjà réussi depuis : confirme la correction (${d.correction.manque.join(', ')}).`;
  if (d.correction.etat === 'non-verifiable') return `${constat} Suis sa remédiation ; MHÉVORA ne peut pas encore vérifier qu’elle est corrigée.`;
  return `${constat} Suis sa remédiation avant de t’entraîner à nouveau sur cette notion.`;
}

function raisonHypotheses(ds: DiagnosticErreur[]): string {
  const quoi = ds.map((d) => `« ${d.erreur.description} »`).join(' ; ');
  return `Une de tes réponses pourrait venir ${ds.length > 1 ? 'de ces erreurs' : 'de cette erreur'} : ${quoi}. C’est seulement une hypothèse (un seul indice, peut-être dû au hasard) : cette activité permet de la vérifier.`;
}

/**
 * Intègre le bilan des erreurs aux propositions (voir les règles de l'en-tête). Modifie `propositions`, `sousChapitres`
 * et `enAttenteDeContenu` sur place ; ne décide pas de l'ordre (le tri de `orienter` le fait). Rend les erreurs du bilan
 * par identifiant, pour ce tri.
 */
function integrerErreurs(
  bilan: DiagnosticErreur[],
  sousChapitres: OrientationSousChapitre[],
  propositions: Proposition[],
  enAttenteDeContenu: Orientation['enAttenteDeContenu'],
): Map<string, DiagnosticErreur> {
  const parCle = new Map(sousChapitres.map((o) => [o.key, o]));
  const parId = new Map<string, DiagnosticErreur>();
  const retirer = new Set<string>(); // sous-chapitres dont les propositions propres cèdent la place à une remédiation
  const ajoutees: Proposition[] = [];
  const hypotheses: { d: DiagnosticErreur; key: string }[] = [];

  for (const d of bilan) {
    if (d.correction.etat === 'corrigee') continue; // corrigée : hors des priorités
    const concernes = d.erreur.sousChapitres.filter((k) => parCle.has(k)); // dans le périmètre de cette orientation
    if (!concernes.length) continue;
    parId.set(d.erreur.id, d);
    const champ = d.certitude === 'hypothese' ? 'hypothesesAVerifier' : 'erreursActives';
    for (const k of concernes) {
      const o = parCle.get(k)!;
      o[champ] = [...(o[champ] ?? []), d.erreur.id];
    }
    // Un sous-chapitre bloqué par ses prérequis ne reçoit ni remédiation ni vérification : ses prérequis d'abord.
    const proprietaire = concernes.find((k) => parCle.get(k)!.situation !== 'bloque');
    if (!proprietaire) continue;
    if (d.certitude === 'hypothese') {
      hypotheses.push({ d, key: proprietaire });
      continue;
    }

    // Erreur identifiée ou probable : suivre sa remédiation, ou confirmer sa correction si elle a commencé.
    const etapes = etapesDeRemediationDetaillees(d.erreur);
    const confirmer = d.correction.etat === 'en-voie-de-correction';
    const choisie = confirmer
      ? (() => {
          const v = verificationDeLErreur(d.erreur);
          return v && { type: v.etape.type, etape: v.etape, niveau: v.niveau, activites: v.activites, provisoire: v.provisoire };
        })()
      : etapes.find((x) => x.activites.length);
    if (!choisie) {
      enAttenteDeContenu.push({
        key: proprietaire,
        erreurId: d.erreur.id,
        raison: confirmer
          ? `Correction de l’erreur « ${d.erreur.description} » : aucune activité MHÉVORA ne permet de la confirmer sans aide.`
          : `Remédiation de l’erreur « ${d.erreur.description} » : aucun contenu MHÉVORA ne la réalise encore.`,
      });
      continue;
    }
    const traitee: ErreurTraitee = { id: d.erreur.id, certitude: d.certitude, correction: d.correction.etat };
    // Deux erreurs dont la remédiation propose exactement la même étape sur le même sous-chapitre : une seule proposition.
    const cle = choisie.activites.map(cleActivite).join('|');
    const meme = ajoutees.find((p) => p.key === proprietaire && p.etape.etape.type === choisie.type && p.etape.activites.map(cleActivite).join('|') === cle);
    if (meme) {
      meme.erreurs!.push(traitee);
      meme.raison = `${meme.raison} ${raisonErreur(d)}`;
    } else {
      ajoutees.push({
        key: proprietaire,
        priorite: 'reprendre-erreur',
        raison: raisonErreur(d),
        etape: {
          etape: copieEtape(choisie.etape),
          ...(choisie.niveau ? { niveauVise: choisie.niveau } : {}),
          activites: choisie.activites.map((a) => ({ ...a })),
          contenuProvisoire: choisie.provisoire,
        },
        erreurs: [traitee],
        ...(confirmer ? {} : { remediation: etapes.map((x) => ({ type: x.type, activites: x.activites.map((a) => ({ ...a })) })) }),
      });
    }
    if (d.correction.etat !== 'non-verifiable') for (const k of concernes) retirer.add(k);
  }

  // Les propositions propres des sous-chapitres en remédiation sont retirées (pas de consigne contradictoire).
  for (let i = propositions.length - 1; i >= 0; i--) if (retirer.has(propositions[i].key)) propositions.splice(i, 1);
  propositions.push(...ajoutees);

  // Hypothèses : vérification ciblée seulement (questions, cartes ou LAB qui attestent l'erreur ; jamais un cours).
  const groupes: { key: string; ds: DiagnosticErreur[]; etape: ProchaineEtape }[] = [];
  for (const { d, key } of hypotheses) {
    const v = verificationDeLErreur(d.erreur);
    if (!v) continue; // rien pour vérifier : aucune remédiation lourde à la place
    const activites = v.activites;
    const cle = activites.map(cleActivite).sort().join('|');
    // Une proposition existante qui contient déjà toutes ces activités porte la vérification.
    const porteuse = propositions.find((p) => {
      const siennes = new Set(p.etape.activites.map(cleActivite));
      return activites.every((a) => siennes.has(cleActivite(a)));
    });
    if (porteuse) {
      porteuse.hypothesesVerifiees = [...(porteuse.hypothesesVerifiees ?? []), d.erreur.id];
      continue;
    }
    // Phase I : la notion est déjà en reprise (erreur ou difficulté). Une hypothèse sur la même notion attend la fin de
    // cette reprise : une seule consigne par notion, et une piste incertaine ne prend pas la place d'une erreur avérée.
    // De même pour la reprise d'une difficulté sur la même notion. En dehors d'une reprise (découverte, consolidation),
    // l'hypothèse ne retire rien : la proposition propre reste, et la vérification ciblée s'y ajoute (phase 4).
    const enReprise =
      propositions.find((p) => p.key === key && p.priorite === 'reprendre-erreur') ??
      propositions.find((p) => p.key === key && p.priorite === 'reprendre-difficulte' && p.strategie !== 'prerequis');
    if (enReprise) {
      if (!enReprise.hypothesesEnAttente?.length)
        enReprise.raison = `${enReprise.raison} ${enReprise.priorite === 'reprendre-erreur' ? 'Une autre piste' : 'Une piste d’erreur'}, encore incertaine (un seul indice), sera vérifiée ensuite.`;
      enReprise.hypothesesEnAttente = [...(enReprise.hypothesesEnAttente ?? []), d.erreur.id];
      continue;
    }
    // Plusieurs hypothèses vérifiées par les mêmes activités : une seule vérification.
    const groupe = groupes.find((g) => g.etape.activites.map(cleActivite).sort().join('|') === cle);
    if (groupe) groupe.ds.push(d);
    else
      groupes.push({
        key,
        ds: [d],
        etape: { etape: copieEtape(v.etape), niveauVise: v.niveau, activites, contenuProvisoire: v.provisoire },
      });
  }
  for (const g of groupes)
    propositions.push({ key: g.key, priorite: 'verifier-hypothese', raison: raisonHypotheses(g.ds), etape: g.etape, hypothesesVerifiees: g.ds.map((d) => d.erreur.id) });
  return parId;
}

// ─── Erreurs corrigées à revérifier (phase 4.3) ────────────────────────────────

function uniteDuSousChapitre(key: string): EtapeUnite[] {
  const sc = findSubChapter(key);
  return (sc && uniteParDefaut(sc)?.etapes) || [];
}

const urgenceDesErreurs = (p: Proposition, plans: PlanReverification[]) => (p.erreursReverifiees ?? []).map((id) => plans.find((x) => x.erreurId === id)?.urgence ?? 0);

/**
 * Revérification espacée des erreurs corrigées dont l'échéance est arrivée (le plan le dit ; rien n'est calculé ici).
 * Modifie `propositions`, `sousChapitres` (rien) et `enAttenteDeContenu` sur place ; l'ordre est décidé par `orienter`.
 */
function integrerReverifications(
  plans: PlanReverification[],
  sousChapitres: OrientationSousChapitre[],
  propositions: Proposition[],
  enAttenteDeContenu: Orientation['enAttenteDeContenu'],
): void {
  const parCle = new Map(sousChapitres.map((o) => [o.key, o]));
  const rang = (p: Priorite) => ORDRE_DES_PRIORITES.indexOf(p);
  const ajoutees: Proposition[] = [];
  for (const r of plans) {
    if (r.statut !== 'due') continue;
    // Pas sur un sous-chapitre bloqué, ni sur un sous-chapitre en remédiation (une erreur active passe d'abord).
    const proprietaire = r.sousChapitres.find((k) => parCle.has(k) && parCle.get(k)!.situation !== 'bloque' && !parCle.get(k)!.erreursActives?.length);
    if (!proprietaire) continue;
    if (!r.verification) {
      enAttenteDeContenu.push({ key: proprietaire, erreurId: r.erreurId, raison: 'Revérification d’une erreur corrigée : aucune activité MHÉVORA ne permet de la faire sans aide.' });
      continue;
    }
    const activites = r.verification.activites;
    const raison = `Une erreur que tu avais corrigée peut revenir : vérifie qu’elle ne réapparaît pas (revérification n° ${r.palier + 1}, ${r.intervalle} jours après${r.palier ? ' la précédente' : ' la correction'}).`;
    // Chacune de ces activités suffit à revérifier l'erreur (une réussite sans aide sur un élément qui l'atteste) : une
    // proposition qui en contient déjà une porte la revérification, sans proposer deux fois la même activité.
    const porteuse = [...propositions, ...ajoutees].find((p) => {
      const siennes = new Set(p.etape.activites.map(cleActivite));
      return activites.some((a) => siennes.has(cleActivite(a)));
    });
    if (porteuse) {
      porteuse.erreursReverifiees = [...(porteuse.erreursReverifiees ?? []), r.erreurId];
      if (rang(porteuse.priorite) > rang('reverifier-erreur')) {
        porteuse.priorite = 'reverifier-erreur';
        porteuse.raison = `${porteuse.raison} ${raison}`;
      }
      continue;
    }
    ajoutees.push({
      key: proprietaire,
      priorite: 'reverifier-erreur',
      raison,
      etape: { etape: copieEtape(r.verification.etape), niveauVise: r.verification.niveau, activites: activites.map((a) => ({ ...a })), contenuProvisoire: r.verification.provisoire },
      erreursReverifiees: [r.erreurId],
    });
  }
  propositions.push(...ajoutees);
}

// ─── Vues pratiques ────────────────────────────────────────────────────────────

/** Sous-chapitres que l'élève peut commencer (accès libre ou prérequis maîtrisés), non maîtrisés et non pratiqués. */
export const peutCommencer = (o: Orientation) => o.sousChapitres.filter((s) => s.situation === 'peut-commencer').map((s) => s.key);
/** Sous-chapitres sans aucun prérequis indispensable : étude libre. */
/** Prérequis indispensables DIRECTS d'un sous-chapitre (graphe des prérequis) : lu par la couche d'affichage (phase I). */
export const prerequisIndispensablesDirects = (key: string): string[] => prerequisDirects(key, estBloquant).map((p) => p.requiert);

export const etudeLibre = (o: Orientation) => o.sousChapitres.filter((s) => s.situation !== 'maitrise' && s.acces === 'libre').map((s) => s.key);
/** Sous-chapitres accessibles alors que des prérequis travaillés ne sont pas encore vérifiables (signalés à l'élève). */
export const prerequisNonVerifies = (o: Orientation) => o.sousChapitres.filter((s) => s.situation !== 'maitrise' && s.acces === 'prerequis-non-verifiables').map((s) => s.key);
/** Sous-chapitres dont les prérequis (au moins un) sont tous maîtrisés. */
export const prerequisMaitrises = (o: Orientation) => o.sousChapitres.filter((s) => s.situation !== 'maitrise' && s.acces === 'prerequis-maitrises').map((s) => s.key);
/** Sous-chapitres à consolider avant de poursuivre : pratiqués, non maîtrisés, et attendus par d'autres (ou en difficulté). */
export const aConsoliderAvantDePoursuivre = (o: Orientation) =>
  o.sousChapitres.filter((s) => s.situation === 'a-consolider' && (s.debloque.length > 0 || s.difficulte)).map((s) => s.key);

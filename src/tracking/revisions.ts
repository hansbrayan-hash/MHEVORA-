import { dimensionsOf, type Dimension } from '@/content/objectives';
import { ETAPES, estValide, uniteParDefaut, type EtapeUnite, type TypeEtape } from '@/content/parcours';
import {
  FAMILLE_DE_CONNAISSANCES,
  methodeDeRevision,
  NIVEAUX_DE_VERIFICATION,
  REVERIFICATION_DES_ERREURS,
  type FamilleConnaissances,
  type TypeVerification,
} from '@/content/parcours/revision';
import { findSubChapter } from '@/content/referentiel';
import type { SubjectId } from '@/types/education';
import type { ActiviteProposee } from './activites';
import { attesteLErreur, dateDeCorrection, diagnostiquerErreurs, verificationDeLErreur, type BilanErreurs } from './difficultes';
import { etatEleve, type EtatEleve } from './eleve';
import { refDElement, type ResolvedEvidence } from './objectives';
import { ressourcesDe, simulationDeRefId } from './ressources';
import { deduireEtat, type EtatSousChapitre } from './sousChapitres';
import type { Activity } from './types';

export type { FamilleConnaissances, TypeVerification } from '@/content/parcours/revision';

/**
 * RÉVISION ESPACÉE ET VÉRIFICATION DE LA COMPRÉHENSION — étape 4, phase 4.3.
 *
 * Ce module est le SEUL propriétaire de la planification des révisions : lui seul décide QUAND un savoir maîtrisé ou
 * une erreur corrigée doit être revérifié, et PAR QUEL TYPE de vérification. L'orientation lit ce plan pour proposer
 * « réviser » et décide seule de l'ordre des propositions ; elle ne calcule aucune échéance.
 *
 * Tout est recalculé à partir du journal, comme la progression : rien n'est écrit, aucune activité n'est modifiée.
 * Fonctions pures : mêmes activités et même date → même plan. La date est TOUJOURS fournie par l'appelant ; à défaut,
 * celle de la dernière activité du journal (`dateDeReference`), jamais l'horloge.
 *
 * Ce qui est planifié :
 * 1. les sous-chapitres MAÎTRISÉS au sens de la phase C (`deduireEtat`). Consulter, lire ou découvrir ne fait jamais
 *    entrer un savoir dans le plan : il faut la maîtrise établie par les preuves ;
 * 2. les erreurs CORRIGÉES au sens du bilan des difficultés (règle `correction` de difficultes.ts).
 *
 * Règles (choix justifiés dans le journal, étape 36 ; méthodes provisoires dans content/parcours/revision.ts) :
 * - point de départ : le moment où la maîtrise (ou la correction) a été établie, retrouvé en rejouant les règles
 *   existantes sur les preuves, dans l'ordre du temps. Aucune date n'est inventée ;
 * - une SÉANCE de révision = les preuves VÉRIFIÉES (sans aide, non auto-déclarées) d'un même jour, postérieures au jour
 *   de la maîtrise. Les cartes mémoire, auto-déclarées, ne vérifient rien et ne comptent pas ; un LAB guidé non plus ;
 * - séance entièrement réussie, à l'échéance ou après → la révision est validée, l'intervalle suivant s'applique ;
 * - séance réussie AVANT l'échéance → « anticipée » : elle ne prouve pas la rétention sur l'intervalle prévu, elle ne
 *   fait pas avancer et l'échéance ne change pas (pas de bachotage récompensé) ;
 * - séance avec un échec → si la phase C ne considère plus le savoir comme maîtrisé, il sort du plan et redevient
 *   « à consolider » par les règles existantes (rien n'est décidé ici) ; s'il reste maîtrisé (échec puis réussite le
 *   même jour), la révision est « difficile » : on repart du premier intervalle. Si la maîtrise est retrouvée plus
 *   tard, la planification repart de cette nouvelle maîtrise ;
 * - TRANSFERT : réussir à nouveau le même questionnaire ne prouve pas qu'on sait réutiliser la connaissance ailleurs.
 *   Une situation est un questionnaire, ou une simulation quel que soit son mode. Le transfert est « attesté » par une
 *   réussite vérifiée, après la maîtrise, au niveau d'application (ou plus) dans une situation absente de tout
 *   l'apprentissage ; « à vérifier » si une telle situation existe dans MHÉVORA ; « impossible » sinon (dit tel quel) ;
 * - type de vérification : la première révision vérifie la rétention (vérification principale de la famille) ; à partir
 *   de la deuxième, si le transfert est à vérifier, on le cherche. Sans activité pour la vérification voulue, on prend
 *   la remplaçante prévue par la méthode, et on le dit ;
 * - activités : seulement des contenus qui existent et dont une réussite PROUVE quelque chose — les questionnaires du
 *   sous-chapitre, les séances guidées (phase F de la mission mathématiques : réponses vérifiées, seules les réussites
 *   sans aide comptent) et le LAB en mode pratique (le seul sans aide). Jamais un cours (relire n'est pas vérifier), jamais
 *   un paquet de cartes, jamais un mode guidé. Sans activité, aucune révision n'est proposée : le manque est signalé.
 */

// ─── Dates ─────────────────────────────────────────────────────────────────────

const JOUR_MS = 86_400_000;
const minuit = (t: number) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};
/** Numéro du jour local (stable aux changements d'heure). */
export const numeroDuJour = (t: number) => Math.round(minuit(t) / JOUR_MS);
/** Minuit local, `n` jours après le jour de `t`. */
const plusJours = (t: number, n: number) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime();
};
const ecartEnJours = (de: number, a: number) => numeroDuJour(a) - numeroDuJour(de);

const valide = (a: Activity) => !a.deleted;

/**
 * Date par défaut d'un plan : celle de la dernière activité du journal (0 pour un journal vide). L'horloge n'est jamais
 * lue : un écran qui veut le plan « aujourd'hui » doit passer la date du jour.
 */
export function dateDeReference(activities: readonly Activity[]): number {
  let max = 0;
  for (const a of activities) if (valide(a)) max = Math.max(max, a.endedAt ?? a.updatedAt);
  return max;
}

// ─── Types ─────────────────────────────────────────────────────────────────────

export type StatutRevision = 'a-jour' | 'due';
export type StatutTransfert = 'atteste' | 'a-verifier' | 'impossible';
export type ResultatSeance = 'validee' | 'anticipee' | 'difficile';

export interface Seance {
  /** Minuit local du jour de la séance. */
  jour: number;
  resultat: ResultatSeance;
  /** Situations rencontrées dans la séance (questionnaires, simulations). */
  situations: string[];
  /** Réussite au niveau d'application ou plus dans une situation absente de l'apprentissage. */
  transfert: boolean;
}

export interface VerificationPrevue {
  /** Type de vérification retenu. */
  type: TypeVerification;
  /** Type qui conviendrait le mieux ; différent de `type` quand MHÉVORA n'a pas d'activité pour lui. */
  ideale: TypeVerification;
  /** Étape du déroulé (phase A) qui sert de modèle : « réviser », ou « pratique autonome » quand le LAB en fait partie. */
  etape: EtapeUnite;
  /** Niveaux que la vérification atteste. */
  niveaux: Dimension[];
  /** Activités réelles, la situation la moins récemment utilisée d'abord. */
  activites: ActiviteProposee[];
  /** Contenus non relus par un enseignant. */
  provisoire: boolean;
}

interface Echeancier {
  /** Révisions validées depuis la maîtrise (ou la correction). */
  palier: number;
  /** Intervalle en cours, en jours. */
  intervalle: number;
  /** Instant de la dernière révision qui compte (ou de la maîtrise, de la correction). */
  reference: number;
  /** Minuit local du jour où la prochaine vérification est due. */
  echeance: number;
  /** Jours de retard (0 si à jour). */
  retard: number;
  /** Temps écoulé depuis la référence, rapporté à l'intervalle (≥ 1 quand due). Sert à l'ordre entre révisions. */
  urgence: number;
  historique: Seance[];
}

export interface PlanRevision extends Echeancier {
  key: string;
  subjectId: SubjectId;
  famille: FamilleConnaissances;
  methode: { intervalles: number[]; principale: TypeVerification; provisoire: true };
  /** Moment où la maîtrise actuelle a été établie. */
  depuis: number;
  statut: StatutRevision;
  transfert: {
    statut: StatutTransfert;
    /** Situations de l'apprentissage (jusqu'à la maîtrise). */
    situationsApprentissage: string[];
    /** Situations MHÉVORA encore jamais rencontrées où le transfert pourrait être vérifié. */
    situationsNouvelles: string[];
  };
  /** Prochaine vérification, ou null si aucune activité MHÉVORA ne permet de la faire (voir `manque`). */
  prochaineVerification: VerificationPrevue | null;
  manque: string[];
}

export interface PlanReverification extends Echeancier {
  erreurId: string;
  sousChapitres: string[];
  /** Moment où la correction a été établie. */
  corrigeeDepuis: number;
  /** « terminee » : toutes les revérifications ont été validées ; l'erreur est durablement corrigée. */
  statut: StatutRevision | 'terminee';
  /** Activités dont une réussite sans aide compte pour l'erreur (difficultes.ts), ou null s'il n'y en a pas. */
  verification: { etape: EtapeUnite; niveau: Dimension; activites: ActiviteProposee[]; provisoire: boolean } | null;
}

export interface PlanDeRevision {
  aujourdhui: number;
  sousChapitres: PlanRevision[];
  erreurs: PlanReverification[];
}

// ─── Situations et activités ───────────────────────────────────────────────────

/**
 * Préfixe des situations des preuves d'une séance guidée : `exercise:` + `refDeSeance` (`tutor/journal.ts`), suivi de
 * `#capacité/contexte` pour chaque question. Recopié ici (les moteurs de suivi ne lisent pas le moteur de séance) ;
 * un test vérifie qu'il reste identique.
 */
export const PREFIXE_SITUATION_SEANCE = 'exercise:seance:';
/**
 * Une situation candidate a-t-elle déjà été rencontrée ? Pour une séance, la séance entière compte comme une seule
 * situation : l'avoir pratiquée pendant l'apprentissage, sur n'importe laquelle de ses questions, suffit.
 */
const situationVue = (vues: ReadonlySet<string>, situation: string): boolean =>
  vues.has(situation) || (situation.startsWith(PREFIXE_SITUATION_SEANCE) && [...vues].some((v) => v.startsWith(`${situation}#`)));

/** Situation d'une preuve : le questionnaire, ou la simulation quel que soit son mode (guidé puis pratique = même situation). */
export const situationDe = (p: Pick<ResolvedEvidence, 'kind' | 'context'>): string =>
  p.kind === 'lab' ? `lab:${simulationDeRefId(p.context.slice('lab:'.length))}` : p.context;

interface Candidat {
  activite: ActiviteProposee;
  situation: string;
  niveaux: Dimension[];
  provisoire: boolean;
}

/**
 * Activités réelles d'un sous-chapitre dont une réussite PROUVE quelque chose : questionnaires (réponses vérifiées) et
 * LAB en mode pratique, s'il est proposé par un cours. Pas de cours, pas de cartes (auto-déclarées), pas de mode guidé.
 */
function candidats(e: Pick<EtatSousChapitre, 'key' | 'subjectId'>): Candidat[] {
  const famille = new Set(dimensionsOf(e.subjectId).map((d) => d.id));
  const out: Candidat[] = [];
  for (const r of ressourcesDe(e.key)) {
    const provisoire = !estValide(r.verification);
    if (r.kind === 'quiz') out.push({ activite: { kind: 'quiz', quizId: r.quizId }, situation: `quiz:${r.quizId}`, niveaux: r.niveaux.filter((n) => famille.has(n)), provisoire });
    else if (r.kind === 'lab' && r.modes.includes('practice') && famille.has('application'))
      out.push({ activite: { kind: 'lab', simulationId: r.simulationId, mode: 'practice' }, situation: `lab:${r.simulationId}`, niveaux: ['application'], provisoire });
    // Mission mathématiques, phase F : une séance guidée vérifie aussi (réponses contrôlées ; seules les réussites sans
    // aide comptent, comme pour un questionnaire). Sa situation regroupe celles de ses questions (voir `situationVue`).
    else if (r.kind === 'seance') out.push({ activite: { kind: 'seance', seanceId: r.seanceId }, situation: `${PREFIXE_SITUATION_SEANCE}${r.seanceId}`, niveaux: r.niveaux.filter((n) => famille.has(n)), provisoire });
  }
  return out.filter((c) => c.niveaux.length);
}

const niveauxDuType = (t: TypeVerification, subjectId: SubjectId): Dimension[] => {
  const famille = new Set(dimensionsOf(subjectId).map((d) => d.id));
  return NIVEAUX_DE_VERIFICATION[t].filter((n) => famille.has(n));
};

/**
 * Étape modèle du déroulé : « réviser » ; « pratique autonome » si le LAB en fait partie (catalogue des étapes : c'est la
 * seule étape sans aide qui admet à la fois questionnaires et LAB). Si le déroulé du sous-chapitre n'a pas cette étape,
 * une étape minimale du même type, avec le libellé du catalogue et les niveaux vérifiés (aucune consigne inventée).
 */
function etapeModele(key: string, avecLab: boolean, niveaux: Dimension[]): EtapeUnite {
  const type: TypeEtape = avecLab ? 'pratique-autonome' : 'revision';
  const sc = findSubChapter(key);
  const e = sc && uniteParDefaut(sc)?.etapes.find((x) => x.type === type);
  if (e) return { ...e, dimensions: [...e.dimensions], experiences: [...e.experiences], refs: [...e.refs] };
  return { id: `revision-${type}`, type, consigne: ETAPES[type].label, dimensions: [...niveaux], experiences: [], disponibilite: 'non-rattachee', refs: [] };
}

// ─── Échéancier ────────────────────────────────────────────────────────────────

/** Séances de révision : preuves vérifiées regroupées par jour, après le jour de `depuis`. */
function seancesApres(preuves: readonly ResolvedEvidence[], depuis: number, transfertPossible: (p: ResolvedEvidence) => boolean): { jour: number; reussie: boolean; situations: string[]; transfert: boolean }[] {
  const jourDepart = numeroDuJour(depuis);
  const parJour = new Map<number, ResolvedEvidence[]>();
  for (const p of preuves) {
    if (!p.verified || p.at <= depuis || numeroDuJour(p.at) <= jourDepart) continue;
    const j = minuit(p.at);
    parJour.set(j, [...(parJour.get(j) ?? []), p]);
  }
  return [...parJour.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([jour, ps]) => {
      const reussie = ps.every((p) => p.outcome === 'success');
      return { jour, reussie, situations: [...new Set(ps.map(situationDe))], transfert: reussie && ps.some(transfertPossible) };
    });
}

/** Déroule les séances sur les intervalles (voir les règles de l'en-tête). */
function derouler(depuis: number, seances: ReturnType<typeof seancesApres>, intervalles: readonly number[], aujourdhui: number): Echeancier {
  const intervalleDu = (palier: number) => intervalles[Math.min(palier, intervalles.length - 1)];
  let palier = 0;
  let reference = depuis;
  const historique: Seance[] = [];
  for (const s of seances) {
    const echeance = plusJours(reference, intervalleDu(palier));
    let resultat: ResultatSeance;
    if (!s.reussie) {
      resultat = 'difficile';
      palier = 0;
      reference = s.jour;
    } else if (s.jour >= echeance) {
      resultat = 'validee';
      palier++;
      reference = s.jour;
    } else resultat = 'anticipee';
    historique.push({ jour: s.jour, resultat, situations: s.situations, transfert: s.transfert });
  }
  const intervalle = intervalleDu(palier);
  const echeance = plusJours(reference, intervalle);
  const retard = Math.max(0, ecartEnJours(echeance, aujourdhui));
  return { palier, intervalle, reference, echeance, retard, urgence: Math.max(0, ecartEnJours(reference, aujourdhui)) / intervalle, historique };
}

// ─── Sous-chapitres maîtrisés ──────────────────────────────────────────────────

/**
 * Moment où la maîtrise actuelle d'un sous-chapitre a été établie : on rejoue `deduireEtat` (phase C) sur les preuves
 * dans l'ordre du temps et on garde la dernière bascule vers « maîtrisé ». `null` si le sous-chapitre n'est pas maîtrisé.
 */
export function dateDeMaitrise(e: EtatSousChapitre): number | null {
  if (e.etat !== 'mastered') return null;
  // Mathématiques (phase B) : le suivi connaît le dernier passage à « établi » ; un doute ne supprime pas le plan.
  if (e.maitrise) return e.maitrise.retabliLe;
  const p = e.preuves;
  for (let k = p.length - 1; k >= 1; k--) {
    if (p[k - 1].at === p[k].at) continue; // on ne coupe qu'entre deux instants différents
    if (deduireEtat(e.key, { consultations: e.consultations, questionsPosees: e.questionsPosees, preuves: p.slice(0, k) }).etat !== 'mastered') return p[k].at;
  }
  return p.length ? p[0].at : null;
}

/** Plan de révision d'un sous-chapitre maîtrisé ; `null` s'il n'est pas maîtrisé (rien à réviser). */
export function planifierSousChapitre(e: EtatSousChapitre, aujourdhui: number): PlanRevision | null {
  const depuis = dateDeMaitrise(e);
  if (depuis === null) return null;
  const methode = methodeDeRevision(e.subjectId);
  const niveauxTransfert = new Set(niveauxDuType('transfert', e.subjectId));
  const apprentissage = new Set(e.preuves.filter((p) => p.at <= depuis).map(situationDe));
  const tous = candidats(e);
  const nouvelles = [...new Set(tous.filter((c) => !situationVue(apprentissage, c.situation) && c.niveaux.some((n) => niveauxTransfert.has(n))).map((c) => c.situation))];

  const seances = seancesApres(e.preuves, depuis, (p) => p.outcome === 'success' && !apprentissage.has(situationDe(p)) && !!p.level && niveauxTransfert.has(p.level));
  const ech = derouler(depuis, seances, methode.intervalles, aujourdhui);
  const statutTransfert: StatutTransfert = ech.historique.some((s) => s.transfert) ? 'atteste' : nouvelles.length ? 'a-verifier' : 'impossible';

  // Type de vérification : rétention d'abord, transfert ensuite s'il reste à vérifier, puis les remplaçantes prévues.
  const ordre: TypeVerification[] = [];
  if (methode.transfert && ech.palier >= 1 && statutTransfert === 'a-verifier') ordre.push('transfert');
  for (const t of [methode.principale, ...methode.repli]) if (!ordre.includes(t)) ordre.push(t);
  const derniereSituations = new Set(ech.historique.at(-1)?.situations ?? []);
  let prochaineVerification: VerificationPrevue | null = null;
  for (const type of ordre) {
    const niveaux = niveauxDuType(type, e.subjectId);
    let retenus = tous.filter((c) => c.niveaux.some((n) => niveaux.includes(n)));
    if (type === 'transfert') retenus = retenus.filter((c) => !situationVue(apprentissage, c.situation));
    if (!retenus.length) continue;
    // Éviter de refaire exactement la situation de la dernière séance quand une autre existe.
    retenus = [...retenus.filter((c) => !situationVue(derniereSituations, c.situation)), ...retenus.filter((c) => situationVue(derniereSituations, c.situation))];
    const activites = retenus.map((c) => ({ ...c.activite }));
    const verifies = niveaux.filter((n) => retenus.some((c) => c.niveaux.includes(n)));
    prochaineVerification = {
      type,
      ideale: ordre[0],
      etape: etapeModele(e.key, activites.some((a) => a.kind === 'lab'), verifies),
      niveaux: verifies,
      activites,
      provisoire: retenus.some((c) => c.provisoire),
    };
    break;
  }

  const manque: string[] = [];
  if (!prochaineVerification) manque.push('Aucun questionnaire, aucune séance guidée ni LAB en mode pratique de MHÉVORA ne permet de vérifier ce savoir : aucune révision ne peut être proposée.');
  else if (prochaineVerification.type !== prochaineVerification.ideale)
    manque.push(
      `La vérification qui conviendrait (« ${prochaineVerification.ideale} ») n’a pas encore d’activité dans MHÉVORA ; à la place : « ${prochaineVerification.type} ».`,
    );
  if (statutTransfert === 'impossible') manque.push('MHÉVORA n’a pas d’autre situation que celles de l’apprentissage : le transfert ne peut pas encore être vérifié.');

  return {
    key: e.key,
    subjectId: e.subjectId,
    famille: FAMILLE_DE_CONNAISSANCES[e.subjectId],
    methode: { intervalles: [...methode.intervalles], principale: methode.principale, provisoire: true },
    depuis,
    ...ech,
    statut: aujourdhui >= ech.echeance ? 'due' : 'a-jour',
    transfert: { statut: statutTransfert, situationsApprentissage: [...apprentissage].sort(), situationsNouvelles: nouvelles.sort() },
    prochaineVerification,
    manque,
  };
}

// ─── Erreurs corrigées ─────────────────────────────────────────────────────────

/**
 * Index des preuves par élément évalué (« question:… ») ou, sans élément, par compétence (« competence:… »), gardé par
 * tableau de preuves (celui de l'état central est figé et réutilisé). Simple pré-tri : la règle reste `attesteLErreur`.
 */
const INDEX = new WeakMap<readonly ResolvedEvidence[], Map<string, ResolvedEvidence[]>>();
function indexDesPreuves(preuves: readonly ResolvedEvidence[]): Map<string, ResolvedEvidence[]> {
  let idx = INDEX.get(preuves);
  if (!idx) {
    idx = new Map();
    for (const p of preuves) {
      const k = p.itemId ? refDElement(p.itemId) : `competence:${p.competencyId}`;
      const l = idx.get(k);
      if (l) l.push(p);
      else idx.set(k, [p]);
    }
    INDEX.set(preuves, idx);
  }
  return idx;
}

/** Revérification des erreurs corrigées (bilan des difficultés), avec les seules activités qui les attestent. */
export function planifierErreurs(bilan: BilanErreurs, preuves: readonly ResolvedEvidence[], aujourdhui: number): PlanReverification[] {
  const { intervalles } = REVERIFICATION_DES_ERREURS;
  const out: PlanReverification[] = [];
  for (const d of bilan.erreurs) {
    if (d.correction.etat !== 'corrigee') continue;
    // La correction ne dépend que des preuves qui attestent l'erreur (règle de difficultes.ts, appliquée ci-dessous).
    const idx = indexDesPreuves(preuves);
    const attestantes = [...new Set(d.erreur.preuveDeCorrection.attestePar.flatMap((k) => idx.get(k) ?? []))].filter((p) => attesteLErreur(d.erreur, p));
    const depuis = dateDeCorrection(d, attestantes);
    if (depuis === null) continue;
    const seances = seancesApres(attestantes, depuis, () => false);
    const ech = derouler(depuis, seances, intervalles, aujourdhui);
    const v = verificationDeLErreur(d.erreur);
    out.push({
      erreurId: d.erreur.id,
      sousChapitres: [...d.erreur.sousChapitres],
      corrigeeDepuis: depuis,
      ...ech,
      statut: ech.palier >= intervalles.length ? 'terminee' : aujourdhui >= ech.echeance ? 'due' : 'a-jour',
      verification: v && { etape: v.etape, niveau: v.niveau, activites: v.activites, provisoire: v.provisoire },
    });
  }
  return out;
}

// ─── Plan complet ──────────────────────────────────────────────────────────────

/** Plan de révision à partir de l'état central (phase 4.1) et du bilan des erreurs déjà calculés. */
export function planifierRevisions(etat: EtatEleve, bilan: BilanErreurs, aujourdhui: number): PlanDeRevision {
  const sousChapitres: PlanRevision[] = [];
  for (const e of etat.sousChapitres) {
    const p = planifierSousChapitre(e, aujourdhui);
    if (p) sousChapitres.push(p);
  }
  return { aujourdhui, sousChapitres, erreurs: planifierErreurs(bilan, etat.preuves, aujourdhui) };
}

/** Plan de révision d'un journal, à une date donnée (par défaut : celle de la dernière activité). */
export function planDeRevision(activities: Activity[], aujourdhui: number = dateDeReference(activities)): PlanDeRevision {
  return planifierRevisions(etatEleve(activities), diagnostiquerErreurs(activities), aujourdhui);
}

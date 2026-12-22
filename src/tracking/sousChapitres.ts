import { dimensionsOf, type Dimension } from '@/content/objectives';
import { typeSavoirDe, type TypeSavoir } from '@/content/parcours';
import { findSubChapter, listSubChapters } from '@/content/referentiel';
import type { SubjectId } from '@/types/education';
import { EVALUATIVE_KINDS, judgeEvidence, unePreuveParQuestionDeSeance, type EvidenceItem } from './competencies';
import { enDifficulte } from './notions';
import { estAcquis, indexDesErreursConfirmees, parametresDe, preuvesPourAcquisition, qualifierPreuves, suivreMaitrise, type SuiviMaitrise } from './maitrise';
import { itemInfo, judgeDimension, resolveEvidence, type AcquisitionState, type DimensionProgress, type ResolvedEvidence } from './objectives';
import {
  aUnReferentiel,
  couvertureDe,
  liensEvaluatifs,
  niveauxEvaluables,
  simulationDeRefId,
  sousChapitresDe,
  sousChapitresDuCours,
  type LienEvaluatif,
  type NatureEvaluative,
  type NiveauCouverture,
} from './ressources';
import type { Activity } from './types';

/**
 * PROGRESSION DE L'ÉLÈVE PAR SOUS-CHAPITRE — moteur pédagogique, étape 3, phase C.
 *
 * Tout est RECALCULÉ à partir du journal d'activités existant : rien n'est écrit, aucun champ n'est ajouté,
 * aucune activité n'est modifiée. Le format du journal et l'historique restent intacts.
 *
 * Règles réutilisées, et non redéfinies :
 * - lecture des preuves, y compris des anciennes données sans élément précis : `resolveEvidence` (objectives.ts) ;
 * - activités qui peuvent prouver : `EVALUATIVE_KINDS` ; réussite vérifiée = autonome et non auto-déclarée (competencies.ts) ;
 * - jugement de chaque niveau : `judgeDimension`. Niveaux exigeants = règle de confirmation 3 réussites, 2 situations,
 *   2 jours ; niveaux de base = 2 bonnes réponses, 2 jours ;
 * - niveaux de chaque famille de matières : `dimensionsOf` (content/objectives.ts) ;
 * - consultation : un cours compte quand il est terminé ou suivi au moins une minute (même seuil que les objectifs et
 *   le dossier des notions) ;
 * - difficulté : `enDifficulte` (notions.ts) ;
 * - état d'acquisition : le vocabulaire existant (`AcquisitionState`) : non étudié, découvert, en consolidation, maîtrisé.
 *
 * Rattachement d'une preuve à un sous-chapitre (cartographie de l'étape 2) :
 * - par l'élément précis évalué (question ou carte), sinon par la compétence ;
 * - seuls les liens « directe » et « partielle » comptent. Une question qui évalue un PRÉREQUIS n'évalue pas le
 *   sous-chapitre ; un approfondissement ou une évocation non plus ;
 * - une preuve sans élément précis n'est rattachée par sa compétence que si celle-ci désigne UN seul sous-chapitre.
 *   Sinon elle reste non rattachée, avec sa raison : rien n'est deviné.
 *
 * Trois garde-fous propres au sous-chapitre (ils précisent la portée des preuves, sans changer leur jugement) :
 * - consulter n'est jamais pratiquer, pratiquer n'est jamais maîtriser : « maîtrisé » exige TOUS les niveaux de la
 *   famille, comme pour un objectif ;
 * - un sous-chapitre évalué seulement par des liens « partiels » ne peut pas être maîtrisé : les preuves ne portent
 *   que sur une partie de son libellé ;
 * - un niveau qu'aucun contenu MHÉVORA n'évalue encore est signalé : le sous-chapitre ne peut pas être maîtrisé tant que
 *   ce contenu manque (il n'est pas présumé acquis).
 *
 * Phase 4.0 : la lecture de la cartographie et l'index des contenus (`ressourcesDe`) ont été déplacés, sans changement,
 * dans `ressources.ts`. Ce module ne garde que la progression : rattachement des preuves, accumulation, état.
 */

export type MotifNonRattachee =
  | 'matiere-sans-referentiel' // matière dont les sous-chapitres ne sont pas encore enregistrés
  | 'element-sans-lien' // élément déclaré sans correspondance, ou inconnu de la cartographie
  | 'evalue-un-prerequis' // l'élément évalue une connaissance préalable, pas le sous-chapitre
  | 'lien-non-evaluatif' // approfondissement ou évocation seulement
  | 'competence-ambigue'; // preuve sans élément précis dont la compétence désigne plusieurs sous-chapitres

export interface PreuveNonRattachee {
  activityId: string;
  competencyId: string;
  itemId?: string;
  motif: MotifNonRattachee;
}

export interface PreuveSousChapitre extends ResolvedEvidence {
  /** Nature du lien qui relie l'élément évalué au sous-chapitre. */
  nature: NatureEvaluative;
}

export interface EtatSousChapitre {
  key: string;
  subjectId: SubjectId;
  chapterId: string;
  titre: string;
  /** Type de savoir (phase A) ; undefined seulement si le sous-chapitre n'est pas typé. */
  typeSavoir?: TypeSavoir;
  /** État d'acquisition, avec le vocabulaire existant. */
  etat: AcquisitionState;
  /** Consultation : cours suivis et démonstrations observées sur ce sous-chapitre. */
  consultations: number;
  /** Questions ou documents de l'élève qui le mentionnent. */
  questionsPosees: number;
  /** Preuves rattachées (réponses, exercices, LAB), dans l'ordre chronologique. */
  preuves: PreuveSousChapitre[];
  /** Un niveau par dimension de la famille de la matière, dans l'ordre (même jugement que les objectifs). */
  niveaux: DimensionProgress[];
  /** Difficulté (règle existante du dossier des notions). */
  difficulte: boolean;
  /** Toutes les preuves viennent de liens partiels : la maîtrise ne peut pas être établie. */
  evaluationPartielle: boolean;
  /** Couverture du sous-chapitre par les contenus d'enseignement (cartographie de l'étape 2). */
  couverture: NiveauCouverture;
  /** Niveaux qu'aucun contenu MHÉVORA n'évalue encore pour ce sous-chapitre. */
  niveauxSansEvaluation: Dimension[];
  /** Ce qui manque pour la maîtrise, en phrases courtes (vide si maîtrisé). */
  manque: string[];
  /**
   * Suivi après l'acquisition (mission mathématiques, phase B, `maitrise.ts`) : établi, à revérifier, fragilisé.
   * `null` pour une matière dont les règles n'ont pas changé (hors mathématiques).
   */
  maitrise: SuiviMaitrise | null;
  derniereActivite: number | null;
  /** Dernière consultation (cours suivi, démonstration du LAB), ou null. */
  derniereConsultation: number | null;
}

/** Erreurs du catalogue IDENTIFIÉES (jamais les hypothèses) dans une activité. */
export type ErreursConfirmees = (activityId: string) => readonly string[];
const AUCUNE_ERREUR: ErreursConfirmees = () => [];

// ─── Rattachement ──────────────────────────────────────────────────────────────

/**
 * Sous-chapitres évalués par une preuve, ou la raison pour laquelle elle n'est rattachée à aucun.
 * Une même preuve peut évaluer plusieurs sous-chapitres si l'élément est relié directement à plusieurs.
 */
export function rattacherPreuve(e: ResolvedEvidence, subjectId: SubjectId | null): LienEvaluatif[] | MotifNonRattachee {
  let r: LienEvaluatif[] | MotifNonRattachee;
  if (e.itemId) {
    const info = itemInfo(e.itemId);
    r = info ? liensEvaluatifs(`${info.kind === 'quiz' ? 'question' : info.kind === 'seance' ? 'tache' : 'carte'}:${e.itemId}`) : 'element-sans-lien';
  } else {
    r = liensEvaluatifs(`competence:${e.competencyId}`);
    if (typeof r !== 'string' && r.length > 1) r = 'competence-ambigue';
  }
  // Le contenu décide du sous-chapitre (une ancienne activité « PCT » sur le dosage est bien rattachée à la chimie).
  // Ce n'est qu'à défaut de lien qu'on signale une matière dont le référentiel n'existe pas encore.
  if (r === 'element-sans-lien' && subjectId && !aUnReferentiel(subjectId)) return 'matiere-sans-referentiel';
  return r;
}

const consulte = (a: Activity) => a.status === 'completed' || a.activeMs >= 60_000;
const valide = (a: Activity) => !a.deleted && a.classification.status === 'confirmed';

interface Accumulateur {
  consultations: number;
  questionsPosees: number;
  preuves: PreuveSousChapitre[];
  derniere: number | null;
  consultee: number | null;
}

function accumuler(activities: Activity[]) {
  const acc = new Map<string, Accumulateur>();
  const nonRattachees: PreuveNonRattachee[] = [];
  const get = (key: string) => {
    let x = acc.get(key);
    if (!x) acc.set(key, (x = { consultations: 0, questionsPosees: 0, preuves: [], derniere: null, consultee: null }));
    return x;
  };
  const toucher = (x: Accumulateur, at: number) => (x.derniere = Math.max(x.derniere ?? 0, at));
  const consulter = (x: Accumulateur, at: number) => {
    x.consultations++;
    x.consultee = Math.max(x.consultee ?? 0, at);
    toucher(x, at);
  };

  for (const a of activities) {
    if (!valide(a)) continue;
    const at = a.endedAt ?? a.updatedAt;
    // Consultation : cours suivi, ou démonstration LAB sans évaluation.
    if (a.kind === 'lesson' && a.refId && consulte(a)) {
      for (const key of sousChapitresDuCours(a.refId)) {
        consulter(get(key), at);
      }
    }
    // Le journal enregistre `${simulationId}:${mode}` (format réel) ; seule la simulation désigne le contenu.
    if (a.kind === 'lab' && a.refId && !a.evidence.length && consulte(a)) {
      for (const key of sousChapitresDe(`simulation:${simulationDeRefId(a.refId)}`)) {
        consulter(get(key), at);
      }
    }
    // Question ou document de l'élève : la notion a été rencontrée, rien de plus.
    if ((a.kind === 'question' || a.kind === 'document') && a.subjectId) {
      const keys = new Set(a.notions.flatMap((n) => sousChapitresDe(`notion:${a.subjectId}/${n}`)));
      for (const key of keys) {
        const x = get(key);
        x.questionsPosees++;
        toucher(x, at);
      }
    }
    // Preuves : seulement les activités qui peuvent prouver.
    if (!EVALUATIVE_KINDS.includes(a.kind)) continue;
    for (const e of resolveEvidence(a)) {
      const r = rattacherPreuve(e, a.subjectId);
      if (typeof r === 'string') {
        nonRattachees.push({ activityId: a.id, competencyId: e.competencyId, ...(e.itemId ? { itemId: e.itemId } : {}), motif: r });
        continue;
      }
      for (const l of r) {
        const x = get(l.key);
        x.preuves.push({ ...e, nature: l.nature });
        toucher(x, e.at);
      }
    }
  }
  return { acc, nonRattachees };
}

// ─── État ──────────────────────────────────────────────────────────────────────


/**
 * État d'acquisition d'un sous-chapitre à partir de ce qui a été accumulé.
 * Exporté pour être testé seul ; il n'invente aucune règle de jugement (voir l'en-tête).
 */
export function deduireEtat(
  key: string,
  x: Pick<Accumulateur, 'consultations' | 'questionsPosees' | 'preuves'>,
  erreursConfirmees: ErreursConfirmees = AUCUNE_ERREUR,
): Pick<EtatSousChapitre, 'etat' | 'niveaux' | 'difficulte' | 'evaluationPartielle' | 'niveauxSansEvaluation' | 'manque' | 'maitrise'> {
  const sc = findSubChapter(key);
  if (!sc) throw new Error(`Sous-chapitre inconnu : ${key}`);
  const params = parametresDe(sc.subjectId);
  if (!params) return { ...jugerAcquisition(key, x.consultations, x.questionsPosees, x.preuves), maitrise: null };
  // Mathématiques (phase B) : preuves qualifiées, acquisition jugée avec les seules questions nouvelles ou variantes
  // (R2), puis suivi après l'acquisition (R5 à R9). Le jugement de chaque niveau reste celui d'avant.
  const qualifiees = qualifierPreuves(x.preuves, params, erreursConfirmees);
  const pourAcquisition = preuvesPourAcquisition(qualifiees);
  const maitrise = suivreMaitrise(qualifiees, {
    params,
    acquiseApres: (k) => jugerAcquisition(key, x.consultations, x.questionsPosees, pourAcquisition.slice(0, k + 1)).etat === 'mastered',
  });
  const base = jugerAcquisition(key, x.consultations, x.questionsPosees, pourAcquisition);
  if (estAcquis(maitrise)) return { ...base, etat: 'mastered', difficulte: false, manque: [], maitrise };
  if (maitrise.statut === 'fragilise') {
    const etat: AcquisitionState = 'consolidating';
    return { ...base, etat, difficulte: true, manque: ['l’acquis a été fragilisé : deux nouvelles réussites sans aide, deux jours différents, dans deux situations différentes, le rétabliront'], maitrise };
  }
  return { ...base, maitrise };
}

/** Jugement d'acquisition d'avant la phase B (inchangé), sur une liste de preuves donnée. */
function jugerAcquisition(
  key: string,
  consultations: number,
  questionsPosees: number,
  liste: readonly PreuveSousChapitre[],
): Pick<EtatSousChapitre, 'etat' | 'niveaux' | 'difficulte' | 'evaluationPartielle' | 'niveauxSansEvaluation' | 'manque'> {
  const sc = findSubChapter(key)!;
  const x = { consultations, questionsPosees };
  const evaluables = niveauxEvaluables(key);
  // Une preuve par question pour les séances protégées (pilote M1-1) ; les tentatives restent listées dans l'état.
  const preuves = unePreuveParQuestionDeSeance(liste);
  const niveaux = dimensionsOf(sc.subjectId).map((d) =>
    judgeDimension(d.id, preuves.filter((p) => p.level === d.id), evaluables.has(d.id) || preuves.some((p) => p.level === d.id)),
  );
  const niveauxSansEvaluation = niveaux.filter((n) => !n.assessable).map((n) => n.id);
  const evaluationPartielle = preuves.length > 0 && preuves.every((p) => p.nature === 'partielle');
  const tousAcquis = niveaux.every((n) => n.status === 'acquired');

  let etat: AcquisitionState = 'not_studied';
  if (tousAcquis && !evaluationPartielle) etat = 'mastered';
  else if (preuves.length) etat = 'consolidating';
  else if (x.consultations || x.questionsPosees) etat = 'discovered';

  const items: EvidenceItem[] = preuves.map((p) => ({ outcome: p.outcome, verified: p.verified, context: p.context, at: p.at }));
  const difficulte = etat !== 'mastered' && enDifficulte(judgeEvidence(items));

  const manque: string[] = [];
  if (etat !== 'mastered') {
    for (const n of niveaux) {
      if (n.status === 'acquired') continue;
      if (!n.assessable) manque.push(`${n.id} : aucun exercice MHÉVORA ne l’évalue encore`);
      else if (n.status === 'to_assess') manque.push(`${n.id} : pas encore évalué`);
      else manque.push(`${n.id} : ${n.missing.join(', ')}`);
    }
    if (tousAcquis && evaluationPartielle) manque.push('les évaluations ne portent que sur une partie du sous-chapitre');
  }
  return { etat, niveaux, difficulte, evaluationPartielle, niveauxSansEvaluation, manque };
}

/**
 * État de chaque sous-chapitre d'une matière (ou de tout le référentiel), recalculé à partir du journal.
 * Les preuves qui ne peuvent être rattachées à aucun sous-chapitre sont rendues à part, avec leur raison.
 */
export function evaluerSousChapitres(activities: Activity[], subjectId?: SubjectId): { etats: EtatSousChapitre[]; nonRattachees: PreuveNonRattachee[] } {
  const { acc, nonRattachees } = accumuler(activities);
  const erreursConfirmees = indexDesErreursConfirmees(activities);
  const etats = listSubChapters(subjectId).map((sc): EtatSousChapitre => {
    const x = acc.get(sc.key) ?? { consultations: 0, questionsPosees: 0, preuves: [], derniere: null, consultee: null };
    return {
      key: sc.key,
      subjectId: sc.subjectId,
      chapterId: sc.chapterId,
      titre: sc.title,
      typeSavoir: typeSavoirDe(sc),
      consultations: x.consultations,
      questionsPosees: x.questionsPosees,
      preuves: [...x.preuves].sort((p, q) => p.at - q.at),
      couverture: couvertureDe(sc.key),
      derniereActivite: x.derniere,
      derniereConsultation: x.consultee,
      ...deduireEtat(sc.key, x, erreursConfirmees),
    };
  });
  if (!subjectId) return { etats, nonRattachees };
  const matiere = new Map(activities.map((a) => [a.id, a.subjectId]));
  return { etats, nonRattachees: nonRattachees.filter((n) => matiere.get(n.activityId) === subjectId) };
}

/**
 * Sous-chapitres considérés comme acquis pour les prérequis (phase B) : seulement ceux « maîtrisés ».
 * Découvrir, consulter ou pratiquer ne suffit pas.
 */
export const sousChapitresAcquis = (etats: EtatSousChapitre[]): Set<string> => new Set(etats.filter((e) => e.etat === 'mastered').map((e) => e.key));

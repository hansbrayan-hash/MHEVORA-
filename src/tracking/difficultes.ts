import { getLesson } from '@/content';
import { ETAPES, uniteParDefaut, verificationDuContenu, type EtapeUnite, type TypeEtape } from '@/content/parcours';
import { erreur as erreurDuCatalogue, etapesDeRemediation, type Erreur } from '@/content/parcours/erreurs';
import { QUIZZES } from '@/content/practice';
import type { Dimension } from '@/content/objectives';
import { findSubChapter } from '@/content/referentiel';
import type { SubjectId } from '@/types/education';
import { BASIC_RULE, refDElement, type ResolvedEvidence } from './objectives';
import { activitesPour, type ActiviteProposee } from './activites';
import { etatEleve } from './eleve';
import type { MotifNonClassee, Observation } from './observations';
import { ressourcesDe, simulationDeCompetence, type Ressource } from './ressources';
import { rattacherPreuve } from './sousChapitres';
import type { Activity } from './types';

/** Compatibilité : l'observation des erreurs du journal vit dans `observations.ts` (phase 4.1) ; son interface ne change pas. */
export { classer, observer, type MotifNonClassee, type Observation } from './observations';

/**
 * DIFFICULTÉS DE L'ÉLÈVE — moteur pédagogique, étape 3, phase D du plan (catalogue des erreurs fréquentes).
 *
 * Relit les erreurs DÉJÀ enregistrées dans le journal (champ « errors » des activités) et les confronte au catalogue.
 * Rien n'est écrit, aucun champ n'est ajouté : l'analyse est recalculée à partir du journal, comme la progression.
 * Phase 4.1 : les erreurs observées, les preuves et les acquis sont lus dans l'état central de l'élève (`eleve.ts`),
 * calculé une seule fois par journal ; les résultats sont identiques.
 * Phase 4.2 : l'orientation lit ce bilan pour décider SEULE de l'ordre des priorités ; ce module ne fournit que le
 * diagnostic, les étapes de remédiation (`etapesDeRemediationDetaillees`) et la vérification ciblée (`verificationDeLErreur`).
 *
 * Trois niveaux de certitude, jamais confondus :
 * - « identifiée » : une règle (LAB) a constaté exactement cette erreur ;
 * - « hypothèse » : un indice (un choix de réponse, un résultat aux causes multiples) la suggère ;
 * - « probable » : la même hypothèse revient dans au moins deux activités distinctes (même seuil que les erreurs
 *   récurrentes du suivi existant).
 * Une réponse fausse sans indice reste « non classée », avec sa raison : elle n'est jamais rangée de force.
 *
 * Correction : une erreur est « corrigée » quand, APRÈS sa dernière apparition, les éléments qui l'attestent ont été
 * réussis selon la règle de base déjà utilisée pour les niveaux (2 réussites sans aide, 2 jours différents, dernière
 * tentative réussie). Une réussite seule : « en voie de correction ». Sans élément MHÉVORA pour la vérifier :
 * « correction non vérifiable », avec le critère qu'un correcteur devrait constater.
 */

export type Certitude = 'identifiee' | 'probable' | 'hypothese';

export type EtatCorrection = 'active' | 'en-voie-de-correction' | 'corrigee' | 'non-verifiable';

export interface EtapeRemediation {
  type: TypeEtape;
  activites: ActiviteProposee[];
}

export interface DiagnosticErreur {
  erreur: Erreur;
  certitude: Certitude;
  occurrences: number;
  /** Activités distinctes où l'erreur (ou son indice) apparaît. */
  activites: number;
  premiere: number;
  derniere: number;
  correction: {
    etat: EtatCorrection;
    /** Réussites sans aide sur les éléments qui l'attestent, depuis la dernière apparition. */
    reussitesDepuis: number;
    manque: string[];
  };
  /** Phrases honnêtes sur ce que l'on sait et ne sait pas. */
  lecture: string[];
  /** Prérequis à revoir (catalogue) que l'élève ne maîtrise pas encore (progression, phase C). */
  prerequisFragiles: string[];
  remediation: {
    strategie: string;
    etapes: EtapeRemediation[];
    /** Aucune activité MHÉVORA ne réalise encore la remédiation. */
    contenuManquant: boolean;
  };
}

export interface ErreurNonClassee {
  code: string;
  label: string;
  motif: MotifNonClassee;
  occurrences: number;
  derniere: number;
  itemId?: string;
  /** Sous-chapitres évalués par l'élément en cause (même rattachement que la progression), s'ils sont certains. */
  sousChapitres: string[];
}

export interface BilanErreurs {
  erreurs: DiagnosticErreur[];
  nonClassees: ErreurNonClassee[];
}

// ─── Correction ────────────────────────────────────────────────────────────────

const jour = (t: number) => new Date(t).toDateString();

/** La preuve atteste-t-elle l'erreur (élément précis, sinon compétence) ? */
const atteste = (e: Erreur, p: ResolvedEvidence) =>
  p.itemId ? e.preuveDeCorrection.attestePar.includes(refDElement(p.itemId)) : e.preuveDeCorrection.attestePar.includes(`competence:${p.competencyId}`);

function correction(e: Erreur, derniere: number, preuves: readonly ResolvedEvidence[]): DiagnosticErreur['correction'] {
  if (!e.preuveDeCorrection.attestePar.length) {
    return { etat: 'non-verifiable', reussitesDepuis: 0, manque: [`Aucun exercice MHÉVORA ne le vérifie encore. À constater : ${e.preuveDeCorrection.critere}`] };
  }
  const apres = preuves.filter((p) => p.at > derniere && atteste(e, p)).sort((a, b) => a.at - b.at);
  const reussites = apres.filter((p) => p.outcome === 'success' && p.verified);
  const jours = new Set(reussites.map((p) => jour(p.at))).size;
  const derniereTentative = apres[apres.length - 1];
  const manque: string[] = [];
  const plus = BASIC_RULE.successes - reussites.length;
  if (plus > 0) manque.push(plus > 1 ? `${plus} réussites sans aide de plus` : 'une réussite sans aide de plus');
  if (jours < BASIC_RULE.days) manque.push('une réussite un autre jour');
  if (derniereTentative && derniereTentative.outcome !== 'success') manque.push('réussir la prochaine tentative');
  const etat: EtatCorrection = !manque.length ? 'corrigee' : reussites.length ? 'en-voie-de-correction' : 'active';
  return { etat, reussitesDepuis: reussites.length, manque };
}

/** Phase 4.3 : la preuve atteste-t-elle l'erreur ? (même règle que la correction, lue par le module de révision). */
export const attesteLErreur = (e: Erreur, p: ResolvedEvidence): boolean => atteste(e, p);

/**
 * Phase 4.3 : moment où une erreur CORRIGÉE l'est devenue (dernière bascule vers « corrigée »), en rejouant la règle de
 * correction ci-dessus sur les preuves dans l'ordre du temps. `null` si l'erreur n'est pas corrigée. Aucune règle nouvelle.
 */
export function dateDeCorrection(d: DiagnosticErreur, preuves: readonly ResolvedEvidence[]): number | null {
  if (d.correction.etat !== 'corrigee') return null;
  // `correction` ne lit que les preuves postérieures à la dernière apparition qui attestent l'erreur : on ne garde qu'elles.
  const utiles = preuves.filter((p) => p.at > d.derniere && atteste(d.erreur, p));
  const instants = [...new Set(utiles.map((p) => p.at))].sort((a, b) => a - b);
  let depuis: number | null = null;
  let avant = false;
  for (const t of instants) {
    const corrigee = correction(d.erreur, d.derniere, utiles.filter((p) => p.at <= t)).etat === 'corrigee';
    if (corrigee && !avant) depuis = t;
    avant = corrigee;
  }
  return depuis;
}

// ─── Remédiation ───────────────────────────────────────────────────────────────

/** Ressources propres à l'erreur : la partie de cours qui l'explique, les questions et le LAB qui la détectent ou l'attestent. */
function ressourcesDeLErreur(e: Erreur): Ressource[] {
  const items = new Set([
    ...e.detection.flatMap((d) => (d.kind === 'distracteur' ? [d.itemId] : [])),
    ...e.preuveDeCorrection.attestePar.filter((a) => a.startsWith('question:')).map((a) => a.slice('question:'.length)),
  ]);
  const avecLab = e.detection.some((d) => d.kind === 'regle-lab') || e.preuveDeCorrection.attestePar.some((a) => a.startsWith('competence:'));
  const out: Ressource[] = [];
  for (const s of e.sources) {
    if (s.kind !== 'note-cours') continue;
    const lecon = getLesson(s.lessonId);
    if (lecon) out.push({ kind: 'lesson', lessonId: s.lessonId, section: s.section, nature: 'partielle', verification: verificationDuContenu(lecon.review) });
  }
  // Questionnaires : directement depuis les questions de l'erreur (aussi pour une matière sans référentiel).
  for (const quiz of QUIZZES) {
    const qs = quiz.questions.filter((q) => items.has(`${quiz.id}.${q.id}`));
    if (qs.length)
      out.push({ kind: 'quiz', quizId: quiz.id, itemIds: qs.map((q) => `${quiz.id}.${q.id}`), niveaux: [...new Set(qs.map((q) => q.level))], nature: 'partielle', verification: 'redige-mhevora' });
  }
  // Séances du professeur adaptatif qui détectent l'erreur ou en attestent la correction (explication ciblée incluse).
  const seances = new Set([
    ...e.detection.flatMap((d) => (d.kind === 'seance' ? [d.seanceId] : [])),
    ...e.preuveDeCorrection.attestePar.filter((a) => a.startsWith('tache:')).map((a) => a.slice('tache:'.length, a.indexOf('.'))),
  ]);
  for (const k of e.sousChapitres)
    for (const r of ressourcesDe(k)) {
      if (r.kind === 'seance' && seances.has(r.seanceId)) {
        if (!out.some((x) => x.kind === 'seance' && x.seanceId === r.seanceId)) out.push(r);
      } else if (r.kind === 'lab' && avecLab) out.push(r);
      else if (r.kind === 'lesson' && !e.sources.some((s) => s.kind === 'note-cours')) out.push(r);
    }
  return out;
}

/** Étape du déroulé (phase A) du premier sous-chapitre qui en a une de ce type ; sinon une étape minimale de ce type. */
function etapeDuType(e: Erreur, type: TypeEtape): EtapeUnite {
  for (const k of e.sousChapitres) {
    const sc = findSubChapter(k);
    const trouvee = sc && uniteParDefaut(sc)?.etapes.find((x) => x.type === type);
    if (trouvee) return trouvee;
  }
  return { id: `remediation-${type}`, type, consigne: ETAPES[type].label, dimensions: [], experiences: [], disponibilite: 'non-rattachee', refs: [] };
}

/** Une étape de remédiation avec tout ce qu'il faut pour la proposer (phase 4.2 : lue par l'orientation). */
export interface EtapeRemediationDetaillee {
  type: TypeEtape;
  /** Étape du déroulé (phase A) qui sert de modèle. */
  etape: EtapeUnite;
  /** L'étape fournit une preuve (catalogue des étapes, phase A). */
  preuve: boolean;
  /** Niveau à attester quand l'étape fournit une preuve (celui de la preuve de correction). */
  niveau?: Dimension;
  /** Activités existantes qui réalisent l'étape (vide = contenu manquant). */
  activites: ActiviteProposee[];
  /** Les contenus proposés ne sont pas encore relus par un enseignant. */
  provisoire: boolean;
}

/** Étapes de la remédiation d'une erreur, dans l'ordre du catalogue, avec les seules activités qui existent. */
export function etapesDeRemediationDetaillees(e: Erreur): EtapeRemediationDetaillee[] {
  const ressources = ressourcesDeLErreur(e);
  return etapesDeRemediation(e).map((type) => {
    const etape = etapeDuType(e, type);
    const preuve = ETAPES[type].preuve !== 'aucune';
    const niveau = preuve ? e.preuveDeCorrection.niveau : undefined;
    const { activites, provisoire } = activitesPour(etape, ressources, niveau);
    return { type, etape, preuve, ...(niveau ? { niveau } : {}), activites, provisoire };
  });
}

/**
 * Vérification ciblée d'une erreur (phase 4.2) : les SEULES activités existantes dont une réussite sans aide compte
 * pour sa correction, selon la règle de `correction` (preuve vérifiée sur un élément qui atteste l'erreur) :
 * - les questionnaires qui contiennent une question qui l'atteste ;
 * - le LAB en mode pratique (le seul mode sans aide), si une compétence de la simulation l'atteste et si ce mode est
 *   réellement proposé par un cours.
 * Jamais un cours, jamais un mode guidé. `null` si aucune activité ne peut vérifier l'erreur.
 * L'étape modèle est « vérification » (questions), ou « pratique autonome » quand le LAB en fait partie (catalogue des
 * étapes, phase A : c'est l'étape sans aide qui admet le LAB).
 */
export function verificationDeLErreur(e: Erreur): { etape: EtapeUnite; niveau: Dimension; activites: ActiviteProposee[]; provisoire: boolean } | null {
  const atteste = e.preuveDeCorrection.attestePar;
  const activites: ActiviteProposee[] = [];
  for (const quiz of QUIZZES) if (quiz.questions.some((q) => atteste.includes(`question:${quiz.id}.${q.id}`))) activites.push({ kind: 'quiz', quizId: quiz.id });
  for (const seanceId of new Set(atteste.filter((a) => a.startsWith('tache:')).map((a) => a.slice('tache:'.length, a.indexOf('.'))))) activites.push({ kind: 'seance', seanceId });
  const simulations = new Set(atteste.filter((a) => a.startsWith('competence:')).map((a) => simulationDeCompetence(a.slice('competence:'.length))).filter((x): x is string => !!x));
  for (const r of ressourcesDeLErreur(e))
    if (r.kind === 'lab' && simulations.has(r.simulationId) && r.modes.includes('practice') && !activites.some((a) => a.kind === 'lab' && a.simulationId === r.simulationId))
      activites.push({ kind: 'lab', simulationId: r.simulationId, mode: 'practice' });
  if (!activites.length) return null;
  const type: TypeEtape = activites.some((a) => a.kind === 'lab') ? 'pratique-autonome' : 'verification';
  // Questionnaires et LAB n'ont pas de relecture enregistrée : rédigés par MHÉVORA, non validés (comme dans ressources.ts).
  return { etape: etapeDuType(e, type), niveau: e.preuveDeCorrection.niveau, activites, provisoire: true };
}

/** Remédiation d'une erreur avec les seules activités qui existent (même choix d'activités que l'orientation : activites.ts). */
export function remediation(e: Erreur): DiagnosticErreur['remediation'] {
  const etapes = etapesDeRemediationDetaillees(e).map(({ type, activites }) => ({ type, activites }));
  return { strategie: e.remediation.strategie, etapes, contenuManquant: etapes.every((x) => !x.activites.length) };
}

// ─── Bilan ─────────────────────────────────────────────────────────────────────

const RANG_CERTITUDE: Certitude[] = ['identifiee', 'probable', 'hypothese'];
const RANG_CORRECTION: EtatCorrection[] = ['active', 'non-verifiable', 'en-voie-de-correction', 'corrigee'];

/**
 * Bilan des erreurs de l'élève, pour une matière ou toutes. Les erreurs à travailler d'abord : non corrigées,
 * les plus certaines, les plus fréquentes, les plus récentes.
 */
export function diagnostiquerErreurs(activities: Activity[], subjectId?: SubjectId): BilanErreurs {
  // État central (phase 4.1) : erreurs observées, preuves et acquis calculés une fois par journal.
  const { observations, preuves, acquis, matiereActivite } = etatEleve(activities);

  const groupes = new Map<string, Observation[]>();
  const nonClassees = new Map<string, ErreurNonClassee>();
  for (const o of observations) {
    if ('erreurId' in o.classement) {
      groupes.set(o.classement.erreurId, [...(groupes.get(o.classement.erreurId) ?? []), o]);
      continue;
    }
    const cle = `${o.code}|${o.classement.motif}`;
    const x = nonClassees.get(cle);
    if (x) {
      x.occurrences++;
      x.derniere = Math.max(x.derniere, o.at);
    } else {
      const lien = rattacherPreuve(
        { activityId: o.activityId, kind: 'quiz', competencyId: o.competencyId ?? '', itemId: o.itemId, level: null, outcome: 'failure', verified: true, selfReported: false, context: '', at: o.at },
        matiereActivite.get(o.activityId) ?? null,
      );
      // Sans élément précis ni compétence, aucun rattachement n'est tenté.
      const sousChapitres = typeof lien === 'string' || (!o.itemId && !o.competencyId) ? [] : lien.map((l) => l.key);
      nonClassees.set(cle, { code: o.code, label: o.label, motif: o.classement.motif, occurrences: 1, derniere: o.at, ...(o.itemId ? { itemId: o.itemId } : {}), sousChapitres });
    }
  }

  const erreurs: DiagnosticErreur[] = [];
  for (const [id, obs] of groupes) {
    const e = erreurDuCatalogue(id)!;
    if (subjectId && e.matiere !== subjectId) continue;
    const activitesDistinctes = new Set(obs.map((o) => o.activityId)).size;
    const identifiee = obs.some((o) => 'certitude' in o.classement && o.classement.certitude === 'identifiee');
    // Même seuil que les erreurs récurrentes du suivi existant : au moins deux fois.
    const certitude: Certitude = identifiee ? 'identifiee' : activitesDistinctes >= 2 ? 'probable' : 'hypothese';
    const derniere = Math.max(...obs.map((o) => o.at));
    const corr = correction(e, derniere, preuves);
    const lecture: string[] = [];
    if (certitude === 'identifiee') lecture.push('Constatée par une règle de vérification MHÉVORA.');
    if (certitude === 'probable') lecture.push(`Probable : le même indice est apparu dans ${activitesDistinctes} activités distinctes.`);
    if (certitude === 'hypothese') lecture.push('Hypothèse : un seul indice (un choix de réponse ou un résultat aux causes multiples), peut-être dû au hasard. À confirmer.');
    if (activitesDistinctes === 1 && corr.reussitesDepuis > 0) lecture.push('Une seule apparition, suivie d’une réussite : une simple inattention est possible.');
    if (corr.etat === 'non-verifiable') lecture.push('La correction ne peut pas encore être vérifiée par MHÉVORA.');
    erreurs.push({
      erreur: e,
      certitude,
      occurrences: obs.length,
      activites: activitesDistinctes,
      premiere: Math.min(...obs.map((o) => o.at)),
      derniere,
      correction: corr,
      lecture,
      prerequisFragiles: (e.remediation.prerequisARevoir ?? []).filter((k) => !acquis.has(k)),
      remediation: remediation(e),
    });
  }
  erreurs.sort(
    (a, b) =>
      RANG_CORRECTION.indexOf(a.correction.etat) - RANG_CORRECTION.indexOf(b.correction.etat) ||
      RANG_CERTITUDE.indexOf(a.certitude) - RANG_CERTITUDE.indexOf(b.certitude) ||
      b.occurrences - a.occurrences ||
      b.derniere - a.derniere ||
      a.erreur.id.localeCompare(b.erreur.id),
  );

  const enMatiere = (x: ErreurNonClassee) =>
    !subjectId || x.sousChapitres.some((k) => k.startsWith(`${subjectId}/`)) || (!x.sousChapitres.length && QUIZZES.some((q) => x.itemId?.startsWith(`${q.id}.`) && q.subjectId === subjectId));
  const nc = [...nonClassees.values()].filter(enMatiere).sort((a, b) => b.occurrences - a.occurrences || b.derniere - a.derniere || a.code.localeCompare(b.code));
  return { erreurs, nonClassees: nc };
}

/** Erreurs observées et non corrigées qui portent sur un sous-chapitre (pour l'orientation, plus tard). */
export const erreursActivesDuSousChapitre = (bilan: BilanErreurs, key: string) =>
  bilan.erreurs.filter((d) => d.correction.etat !== 'corrigee' && d.erreur.sousChapitres.includes(key));

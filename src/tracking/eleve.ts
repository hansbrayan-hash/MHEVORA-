import { manquants, profondeurs } from '@/content/parcours/prerequis';
import { listSubChapters } from '@/content/referentiel';
import type { SubjectId } from '@/types/education';
import { observer, type Observation } from './observations';
import { resolveEvidence, type ResolvedEvidence } from './objectives';
import { evaluerSousChapitres, sousChapitresAcquis, type EtatSousChapitre, type PreuveNonRattachee } from './sousChapitres';
import type { Activity } from './types';

/**
 * ÉTAT PÉDAGOGIQUE CENTRAL DE L'ÉLÈVE — étape 4, phase 4.1 (couche 2).
 *
 * Calcule UNE SEULE FOIS, pour un journal donné, ce dont la progression (phase C), les difficultés (phase D du plan)
 * et l'orientation (phase E du plan) ont besoin :
 * - la progression des 242 sous-chapitres, avec les preuves non rattachées (calcul de `sousChapitres.ts`, inchangé) ;
 * - les sous-chapitres maîtrisés (seuls « acquis » pour les prérequis) ;
 * - les erreurs observées dans le journal (`observations.ts`, inchangé) ;
 * - les preuves lues dans toutes les activités valides (`resolveEvidence`, inchangé) ;
 * - pour chaque sous-chapitre, ses prérequis indispensables et la situation de chacun (les quatre situations de la
 *   phase 4.0 : maîtrisé, non vérifiable, à consolider, à découvrir). Les prérequis fragiles sont ceux qui ne sont pas
 *   maîtrisés.
 *
 * Aucune règle nouvelle : ce module ASSEMBLE des calculs existants. Il ne change ni les seuils, ni les règles de
 * maîtrise, ni le journal (rien n'est écrit).
 *
 * L'état est toujours calculé pour TOUTES les matières : les prérequis traversent les matières (les mathématiques pour
 * la physique). Une lecture « pour une matière » filtre cet état sans le recalculer.
 *
 * CACHE (problème P7 de l'audit) : l'état est gardé pour le journal qui l'a produit.
 * - Le magasin du journal (`store.ts`) ne modifie jamais une activité sur place : chaque changement crée un nouveau
 *   tableau et un nouvel objet pour l'activité changée. Le cache s'appuie sur ce contrat : il reconnaît un journal par
 *   ses activités elles-mêmes (mêmes objets, même ordre), pas par son contenu recopié.
 * - Même tableau, ou copie contenant exactement les mêmes activités → état réutilisé.
 * - Activité ajoutée, retirée, remplacée ou déplacée, même dans le même tableau → nouveau calcul.
 * - Limite assumée : une activité modifiée SUR PLACE (même objet) n'est pas détectée. Le magasin ne le fait jamais ;
 *   un appelant qui le ferait doit appeler `viderCacheEleve()`.
 * - L'état ne dépend pas de la date du jour (aucun des calculs réutilisés ne la lit) : il reste exact tant que le
 *   journal ne change pas.
 * - L'état mis en cache est GELÉ (lecture seule) : un lecteur ne peut pas modifier ce que lisent les autres.
 */

/**
 * Situation d'UN prérequis indispensable pour l'élève (phase 4.0). Quatre cas, exclusifs :
 * - 'maitrise'       : maîtrisé au sens de la phase C → l'accès est autorisé ;
 * - 'non-verifiable' : travaillé, mais MHÉVORA ne peut pas encore vérifier sa maîtrise → accès possible, avec une réserve
 *                      explicite (ce n'est jamais un acquis) ;
 * - 'a-consolider'   : travaillé (découvert ou pratiqué) et vérifiable, mais non maîtrisé → à consolider avant de poursuivre ;
 * - 'a-decouvrir'    : jamais travaillé → à découvrir avant de poursuivre.
 * Cette classification ne change aucune règle : elle nomme les cas déjà distingués par l'accès de l'orientation.
 */
export type SituationPrerequis = 'maitrise' | 'non-verifiable' | 'a-consolider' | 'a-decouvrir';

export interface PrerequisSitue {
  key: string;
  situation: SituationPrerequis;
}

/**
 * Prérequis travaillé (au moins découvert), sans difficulté, dont TOUS les niveaux encore non acquis sont impossibles à
 * vérifier dans MHÉVORA faute d'exercice (ou d'exercice couvrant tout le sous-chapitre). Tant qu'un niveau vérifiable
 * reste à attester, ce n'est pas le cas : l'élève doit d'abord le faire. Ce n'est PAS un acquis : seulement un manque de
 * contenu qui ne doit pas bloquer l'élève. (Déplacé tel quel depuis `orientation.ts`.)
 */
export const nonVerifiable = (e: EtatSousChapitre | undefined) =>
  !!e &&
  e.etat !== 'not_studied' &&
  e.etat !== 'mastered' &&
  !e.difficulte &&
  // Soit des niveaux sans exercice, soit des exercices qui ne couvrent qu'une partie du sous-chapitre (phase C).
  (e.niveauxSansEvaluation.length > 0 || e.evaluationPartielle) &&
  e.niveaux.every((n) => n.status === 'acquired' || e.niveauxSansEvaluation.includes(n.id));

/** Situation d'un prérequis indispensable (voir `SituationPrerequis`). Un sous-chapitre découvert n'est jamais « maîtrisé ». */
export function situationPrerequis(key: string, acquis: ReadonlySet<string>, etat: EtatSousChapitre | undefined): SituationPrerequis {
  if (acquis.has(key)) return 'maitrise';
  if (nonVerifiable(etat)) return 'non-verifiable';
  if (!etat || etat.etat === 'not_studied') return 'a-decouvrir';
  return 'a-consolider';
}

// ─── Graphe des prérequis : calculé une seule fois (il ne dépend pas de l'élève) ─

const AUCUN: ReadonlySet<string> = new Set();
let profondeursMemo: ReadonlyMap<string, number> | null = null;
const ordreMemo = new Map<string, readonly string[]>();

/** Profondeur de chaque sous-chapitre dans le graphe des prérequis (`profondeurs`, phase B), calculée une fois. */
export function profondeursDuGraphe(): ReadonlyMap<string, number> {
  return (profondeursMemo ??= profondeurs());
}

/**
 * Prérequis indispensables d'un sous-chapitre (directs et transitifs), du plus fondamental au plus proche : exactement
 * l'ordre de `manquants` (phase B), calculé une fois par sous-chapitre. `manquants(key, acquis)` est cette liste privée
 * des acquis : l'ordre est total (profondeur, puis rang), donc filtrer avant ou après le tri donne la même liste.
 */
export function ordreDesPrerequis(key: string): readonly string[] {
  let o = ordreMemo.get(key);
  if (!o) ordreMemo.set(key, (o = Object.freeze(manquants(key, AUCUN))));
  return o;
}

// ─── État ──────────────────────────────────────────────────────────────────────

export interface EtatEleve {
  /** Les 242 sous-chapitres, dans l'ordre du référentiel (même résultat que `evaluerSousChapitres(journal)`). */
  readonly sousChapitres: readonly EtatSousChapitre[];
  readonly parCle: ReadonlyMap<string, EtatSousChapitre>;
  /** Sous-chapitres maîtrisés : les seuls acquis pour les prérequis. */
  readonly acquis: ReadonlySet<string>;
  /** Preuves qui n'ont pu être rattachées à aucun sous-chapitre (toutes matières). */
  readonly nonRattachees: readonly PreuveNonRattachee[];
  /** Matière de chaque activité du journal (pour filtrer par matière). */
  readonly matiereActivite: ReadonlyMap<string, SubjectId | null>;
  /** Preuves de toutes les activités valides (pour la correction des erreurs). */
  readonly preuves: readonly ResolvedEvidence[];
  /** Erreurs du journal confrontées au catalogue. */
  readonly observations: readonly Observation[];
  /** Pour chaque sous-chapitre : ses prérequis indispensables, dans l'ordre de `manquants`, avec leur situation. */
  readonly prerequis: ReadonlyMap<string, readonly PrerequisSitue[]>;
}

const valide = (a: Activity) => !a.deleted && a.classification.status === 'confirmed';

function geler<T>(x: T): T {
  if (x && typeof x === 'object' && !Object.isFrozen(x) && !(x instanceof Map) && !(x instanceof Set)) {
    Object.freeze(x);
    for (const v of Object.values(x)) geler(v);
  }
  return x;
}

/** Calcul complet, sans cache (exporté pour les tests de cohérence). */
export function calculerEtatEleve(activities: readonly Activity[]): EtatEleve {
  const journal = activities as Activity[];
  const { etats, nonRattachees } = evaluerSousChapitres(journal);
  const acquis = sousChapitresAcquis(etats);
  const parCle = new Map(etats.map((e) => [e.key, e]));
  const prerequis = new Map<string, readonly PrerequisSitue[]>();
  for (const e of etats) prerequis.set(e.key, geler(ordreDesPrerequis(e.key).map((k) => ({ key: k, situation: situationPrerequis(k, acquis, parCle.get(k)) }))));
  return {
    sousChapitres: geler(etats),
    parCle,
    acquis,
    nonRattachees: geler(nonRattachees),
    matiereActivite: new Map(journal.map((a) => [a.id, a.subjectId])),
    preuves: geler(journal.filter(valide).flatMap(resolveEvidence)),
    observations: geler(observer(journal)),
    prerequis,
  };
}

// ─── Cache ─────────────────────────────────────────────────────────────────────

interface Entree {
  refs: readonly Activity[];
  etat: EtatEleve;
}
let parJournal = new WeakMap<readonly Activity[], Entree>();
/** Quelques derniers journaux, pour reconnaître une copie du même journal (`[...journal]`, `filter` sans effet). */
const RECENTS_MAX = 4;
let recents: Entree[] = [];
let compteurs = { calculs: 0, lectures: 0 };

const memesActivites = (a: readonly Activity[], refs: readonly Activity[]) => {
  if (a.length !== refs.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== refs[i]) return false;
  return true;
};

/**
 * État pédagogique de l'élève pour ce journal : calculé une seule fois, puis relu depuis le cache tant que le journal
 * reste le même (voir l'en-tête). L'objet rendu est en lecture seule.
 */
export function etatEleve(activities: readonly Activity[]): EtatEleve {
  compteurs.lectures++;
  const direct = parJournal.get(activities);
  if (direct && memesActivites(activities, direct.refs)) return direct.etat;
  const copie = recents.find((e) => memesActivites(activities, e.refs));
  if (copie) {
    parJournal.set(activities, copie);
    return copie.etat;
  }
  compteurs.calculs++;
  const entree: Entree = { refs: [...activities], etat: calculerEtatEleve(activities) };
  parJournal.set(activities, entree);
  recents = [entree, ...recents].slice(0, RECENTS_MAX);
  return entree.etat;
}

/** Oublie tous les états gardés (après une modification sur place, ou pour mesurer). */
export function viderCacheEleve(): void {
  recents = [];
  parJournal = new WeakMap();
}

/** Nombre de calculs complets et de lectures depuis la dernière remise à zéro (pour vérifier « une seule évaluation »). */
export function statistiquesCacheEleve(): { calculs: number; lectures: number } {
  return { ...compteurs };
}
export function remettreAZeroStatistiques(): void {
  compteurs = { calculs: 0, lectures: 0 };
}

// ─── Lectures ──────────────────────────────────────────────────────────────────

/** Progression (phase C) lue dans l'état : même résultat que `evaluerSousChapitres(journal, subjectId)`, sans recalcul. */
export function progression(etat: EtatEleve, subjectId?: SubjectId): { etats: readonly EtatSousChapitre[]; nonRattachees: readonly PreuveNonRattachee[] } {
  if (!subjectId) return { etats: etat.sousChapitres, nonRattachees: etat.nonRattachees };
  const cles = new Set(listSubChapters(subjectId).map((s) => s.key));
  return {
    etats: etat.sousChapitres.filter((e) => cles.has(e.key)),
    nonRattachees: etat.nonRattachees.filter((n) => etat.matiereActivite.get(n.activityId) === subjectId),
  };
}

/** Prérequis indispensables non maîtrisés d'un sous-chapitre, avec leur situation (dans l'ordre de `manquants`). */
export const prerequisFragiles = (etat: EtatEleve, key: string): PrerequisSitue[] => (etat.prerequis.get(key) ?? []).filter((p) => p.situation !== 'maitrise');

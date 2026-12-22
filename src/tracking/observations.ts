import { CONSTATS_NON_DIAGNOSTIQUES } from '@/content/parcours/catalogueErreurs';
import { erreur as erreurDuCatalogue, erreursParChoix, erreursParRegleLab, PREFIXE_CODE_CATALOGUE, PREFIXE_CODE_HYPOTHESE } from '@/content/parcours/erreurs';
import { itemInfo } from './objectives';
import { QUIZZES, type QuizQuestion } from '@/content/practice';
import { simulationDeRefId } from './ressources';
import type { Activity, DetectedError } from './types';

/**
 * OBSERVATION DES ERREURS DU JOURNAL — étape 4, phase 4.1.
 *
 * Déplacé tel quel depuis `difficultes.ts` (phase D du plan), pour que l'état central de l'élève (`eleve.ts`) puisse
 * lire les erreurs observées une seule fois, sans dépendre du moteur des difficultés. Les règles sont inchangées :
 * chaque erreur déjà enregistrée dans le journal est confrontée au catalogue ; rien n'est écrit.
 * - « identifiee » : une règle du LAB constate exactement l'erreur (ou un code du catalogue désigné directement) ;
 * - « hypothese » : un choix de réponse la suggère ;
 * - sinon l'erreur reste non classée, avec sa raison.
 * `difficultes.ts` réexporte `classer`, `observer` et leurs types : son interface ne change pas.
 */

export type MotifNonClassee =
  /** Réponse fausse ou constat sans indice catalogué : la cause est inconnue. */
  | 'aucun-indice'
  /** Question laissée sans réponse. */
  | 'sans-reponse'
  /** Réponse choisie introuvable (ancienne donnée sans réponses, question modifiée depuis). */
  | 'reponse-inconnue'
  /** Constat du LAB déclaré sans cause diagnostiquable (voir le catalogue). */
  | 'constat-non-diagnostique'
  /** Code d'erreur qui ne correspond à aucun contenu connu. */
  | 'code-inconnu';

export interface Observation {
  activityId: string;
  at: number;
  code: string;
  label: string;
  itemId?: string;
  competencyId?: string;
  /** Choix de réponse (questionnaire), quand il est connu. */
  choix?: number;
  classement: { erreurId: string; certitude: 'identifiee' | 'hypothese' } | { motif: MotifNonClassee };
}

const valide = (a: Activity) => !a.deleted && a.classification.status === 'confirmed';
const finActivite = (a: Activity) => a.endedAt ?? a.updatedAt;

const QUESTIONS = new Map<string, QuizQuestion>(QUIZZES.flatMap((q) => q.questions.map((x) => [`${q.id}.${x.id}`, x] as [string, QuizQuestion])));

const nonDiagnostique = (code: string) =>
  code in CONSTATS_NON_DIAGNOSTIQUES || Object.keys(CONSTATS_NON_DIAGNOSTIQUES).some((k) => k.endsWith('.*') && code.startsWith(k.slice(0, -1)));

/** Classement d'une erreur du journal : une observation par erreur du catalogue reconnue, sinon une non classée. */
export function classer(a: Activity, err: DetectedError): Observation[] {
  const base = { activityId: a.id, at: err.at ?? finActivite(a), code: err.code, label: err.label, ...(err.competencyId ? { competencyId: err.competencyId } : {}) };
  // Outils futurs (correction par un enseignant) : erreur du catalogue désignée directement.
  if (err.code.startsWith(PREFIXE_CODE_CATALOGUE)) {
    const e = erreurDuCatalogue(err.code.slice(PREFIXE_CODE_CATALOGUE.length));
    return [{ ...base, classement: e ? { erreurId: e.id, certitude: 'identifiee' } : { motif: 'code-inconnu' } }];
  }
  // Séance du professeur adaptatif : cause suggérée (non confirmée) par la séance.
  if (err.code.startsWith(PREFIXE_CODE_HYPOTHESE)) {
    const e = erreurDuCatalogue(err.code.slice(PREFIXE_CODE_HYPOTHESE.length));
    return [{ ...base, classement: e ? { erreurId: e.id, certitude: 'hypothese' } : { motif: 'code-inconnu' } }];
  }
  // Séance : réponse fausse dont la séance n'a pu désigner aucune cause.
  if (itemInfo(err.code)?.kind === 'seance') return [{ ...base, itemId: err.code, classement: { motif: 'aucun-indice' } }];
  // LAB : le journal enregistre « lab.<code de la règle> ».
  if (err.code.startsWith('lab.')) {
    const code = err.code.slice('lab.'.length);
    // L'activité LAB porte « simulation:mode » (voir integrations.ts) ; d'anciennes données, la simulation seule.
    const simulationId = simulationDeRefId(a.refId ?? '');
    const trouvees = erreursParRegleLab(simulationId, code);
    if (trouvees.length) return trouvees.map((t) => ({ ...base, classement: { erreurId: t.erreur.id, certitude: t.certitude } }));
    return [{ ...base, classement: { motif: nonDiagnostique(code) ? 'constat-non-diagnostique' : 'aucun-indice' } }];
  }
  // Questionnaire : le code est l'élément ; le choix est retrouvé dans les réponses enregistrées.
  const q = QUESTIONS.get(err.code);
  if (q) {
    const itemBase = { ...base, itemId: err.code };
    const reponse = a.result?.answers?.find((x) => x.prompt === q.prompt)?.answer;
    if (reponse === undefined) return [{ ...itemBase, classement: { motif: 'reponse-inconnue' } }];
    if (reponse === '—') return [{ ...itemBase, classement: { motif: 'sans-reponse' } }];
    const choix = q.choices.indexOf(reponse);
    if (choix < 0) return [{ ...itemBase, classement: { motif: 'reponse-inconnue' } }];
    const trouvees = erreursParChoix(err.code, choix);
    if (!trouvees.length) return [{ ...itemBase, choix, classement: { motif: 'aucun-indice' } }];
    return trouvees.map((e) => ({ ...itemBase, choix, classement: { erreurId: e.id, certitude: 'hypothese' as const } }));
  }
  return [{ ...base, classement: { motif: 'code-inconnu' } }];
}

/** Toutes les observations du journal (activités supprimées ou non confirmées ignorées, comme partout ailleurs). */
export function observer(activities: Activity[]): Observation[] {
  return activities.filter(valide).flatMap((a) => a.errors.flatMap((err) => classer(a, err)));
}

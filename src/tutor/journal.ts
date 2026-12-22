import { competencyLabel } from '@/content/programme';
import type { Activity, DetectedError, Evidence } from '@/tracking/types';
import { statut } from './diagnostic';
import { verifiee } from './moteur';
import type { Action, Diagnostic, EtatDifficulte, EtatSeance, Seance, StatutHypothese } from './types';

/**
 * Traduction d'une séance dans le journal EXISTANT (une activité « exercise », refId « seance:<id> »).
 *
 * - Preuves : seulement la PREMIÈRE réponse lisible de chaque question évaluée (principale ou transfert), avec son
 *   élément (« <séance>.<question> »), son niveau et sa situation. Une réponse après un indice n'est pas « sans aide ».
 *   Les sondes ne prouvent rien sur la notion : aucune preuve.
 * - Erreurs : une difficulté suffisamment confirmée → « erreur:<id du catalogue> » ; une hypothèse possible ou
 *   renforcée → « hypothese:<id> » ; une cause inconnue → l'élément lui-même (réponse fausse, sans cause attribuée).
 *   Chaque erreur est datée du moment où elle a été observée (`at`, D2) : une réussite APRÈS, dans la même séance
 *   (nouveau cas après l'explication), compte donc pour sa correction, selon la règle existante (une réussite : « en voie
 *   de correction » ; deux réussites sur deux jours : « corrigée »). Une seule réussite n'efface jamais l'erreur.
 * - « Je ne sais pas » : aucune preuve (ni réussite ni échec), aucune erreur.
 * - Reprise : la liste des actions ; l'état est reconstruit en les rejouant, donc rien n'est jamais compté deux fois.
 */

export const REF_PREFIXE = 'seance:';
/**
 * Préfixes des codes d'erreur du journal : les mêmes que content/parcours/erreurs.ts (PREFIXE_CODE_CATALOGUE,
 * PREFIXE_CODE_HYPOTHESE), recopiés ici parce que seuls les moteurs pédagogiques lisent le modèle de parcours.
 * Les tests vérifient qu'ils restent identiques.
 */
export const PREFIXE_CODE_CATALOGUE = 'erreur:';
export const PREFIXE_CODE_HYPOTHESE = 'hypothese:';
export const refDeSeance = (s: Seance) => `${REF_PREFIXE}${s.id}`;
export const elementDe = (s: Seance, questionId: string) => `${s.id}.${questionId}`;

export function preuvesDeLaSeance(s: Seance, e: EtatSeance): Evidence[] {
  const label = competencyLabel(s.competencyId) ?? s.titre;
  const out: Evidence[] = [];
  for (const q of s.questions) {
    const r = e.reponses[q.id];
    if (!q.evaluation || !r) continue;
    out.push({
      competencyId: s.competencyId,
      label,
      outcome: r.premier === 'juste' ? 'success' : 'failure',
      independent: !r.aide,
      at: r.at,
      itemId: elementDe(s, q.id),
      level: q.evaluation.niveau,
      situation: `${q.evaluation.situation.capacite}/${q.evaluation.situation.contexte}`,
    });
  }
  return out.sort((a, b) => a.at - b.at);
}

/** Dernière observation « pour » d'une hypothèse (moment où la difficulté a été vue pour la dernière fois). */
const derniereObservation = (e: EtatSeance, h: string, defaut: number) =>
  Math.max(defaut, ...(e.indices[h]?.historique ?? []).filter((o) => o.sens === 'pour').map((o) => o.at));

export function erreursDeLaSeance(s: Seance, e: EtatSeance): DetectedError[] {
  const out = new Map<string, DetectedError>();
  for (const d of e.diagnostics) {
    const at = e.reponses[d.questionId]?.at ?? 0;
    let attribuee = false;
    for (const id of d.hypotheses) {
      const h = s.hypotheses.find((x) => x.id === id)!;
      const st = statut(e.indices[id]);
      if (st === 'peu-probable') continue;
      attribuee = true;
      const code = `${st === 'confirmee' ? PREFIXE_CODE_CATALOGUE : PREFIXE_CODE_HYPOTHESE}${h.erreurId}`;
      // Une même cause n'est notée qu'une fois par séance, à son niveau de certitude le plus haut.
      const autre = `${st === 'confirmee' ? PREFIXE_CODE_HYPOTHESE : PREFIXE_CODE_CATALOGUE}${h.erreurId}`;
      if (st === 'confirmee') out.delete(autre);
      else if (out.has(autre)) continue;
      out.set(code, { code, label: h.libelle, competencyId: s.competencyId, at: derniereObservation(e, id, at) });
    }
    if (!attribuee) {
      const q = s.questions.find((x) => x.id === d.questionId)!;
      const code = elementDe(s, q.id);
      out.set(code, { code, label: q.enonce, competencyId: s.competencyId, at });
    }
  }
  return [...out.values()];
}

// ─── Bilan (D3) ───────────────────────────────────────────────────────────────

/** Ce que la séance sait d'une difficulté (D2) : la cause (statut) et son évolution (état), jamais confondues. */
export interface DifficulteDeLaSeance {
  hypothese: string;
  libelle: string;
  statut: StatutHypothese;
  etat: EtatDifficulte;
  /** Une question de vérification a-t-elle eu lieu pour cette piste ? */
  verifiee: boolean;
}

export interface BilanDeLaSeance {
  /** Questions évaluées ayant reçu une réponse lisible. */
  total: number;
  /** Justes du premier coup, sans indice. */
  autonomes: string[];
  /** Justes, mais après un indice (ou après « Je ne sais pas » et l'aide qui a suivi) : jamais « du premier coup ». */
  apresIndice: string[];
  /** Fausses au premier essai, puis réussies sur un nouveau cas dans la séance. */
  corrigees: string[];
  /** Fausses, sans réussite ensuite dans la séance. */
  fausses: string[];
  /** Saisies illisibles ou non terminées, redemandées (jamais comptées). */
  redemandees: { questionId: string; fois: number }[];
  /** « Je ne sais pas » (ni réussite, ni erreur). */
  neSaitPas: string[];
  difficultes: DifficulteDeLaSeance[];
  /** Pistes écartées par les vérifications. */
  ecartees: string[];
  /** Erreurs sans cause retenue, avec ce qui a été fait. */
  causesInconnues: { questionId: string; conclusion: NonNullable<Diagnostic['conclusion']>; accompagnement?: Diagnostic['accompagnement'] }[];
}

const RETENUES: StatutHypothese[] = ['renforcee', 'confirmee'];

export function bilanDeLaSeance(s: Seance, e: EtatSeance): BilanDeLaSeance {
  const evaluees = s.questions.filter((q) => q.evaluation && e.reponses[q.id]);
  const reussiApres = (qid: string) =>
    e.diagnostics.some((d) => d.questionId === qid && (Object.values(d.suivi ?? {}).includes('reussi') || d.accompagnement === 'reussi')) ||
    Object.values(e.reponses).some((r) => r.origine === qid && r.premier === 'juste');
  const b: BilanDeLaSeance = { total: evaluees.length, autonomes: [], apresIndice: [], corrigees: [], fausses: [], redemandees: [], neSaitPas: [...(e.neSaitPas ?? [])], difficultes: [], ecartees: [], causesInconnues: [] };
  for (const q of evaluees) {
    const r = e.reponses[q.id];
    if (r.premier === 'juste') (r.aide ? b.apresIndice : b.autonomes).push(q.id);
    else (reussiApres(q.id) ? b.corrigees : b.fausses).push(q.id);
  }
  b.redemandees = Object.entries(e.redemandees ?? {}).map(([questionId, fois]) => ({ questionId, fois }));
  const vues = new Set<string>();
  for (const d of [...e.diagnostics].reverse()) {
    for (const id of d.hypotheses) {
      if (vues.has(id)) continue;
      vues.add(id);
      const st = statut(e.indices[id]);
      if (st === 'peu-probable') {
        b.ecartees.push(id);
        continue;
      }
      const suivis = e.diagnostics.map((x) => x.suivi?.[id]).filter(Boolean);
      const dernier = suivis[suivis.length - 1];
      const etat: EtatDifficulte = !RETENUES.includes(st) ? 'a-reevaluer' : dernier === 'reussi' ? 'en-cours-de-resolution' : dernier === 'echoue' ? 'persistante' : 'a-reevaluer';
      b.difficultes.push({ hypothese: id, libelle: s.hypotheses.find((h) => h.id === id)!.libelle, statut: st, etat, verifiee: verifiee(e, id) });
    }
  }
  b.difficultes.reverse();
  b.ecartees.reverse();
  for (const d of e.diagnostics)
    if (d.conclusion && d.conclusion !== 'travaillee') b.causesInconnues.push({ questionId: d.questionId, conclusion: d.conclusion, ...(d.accompagnement ? { accompagnement: d.accompagnement } : {}) });
  return b;
}

/**
 * Résultat écrit dans le journal (pourcentage affiché dans « Mon journal ») : seules les réponses justes SANS indice
 * comptent comme réussies (D3) ; une réponse après un indice est signalée comme telle.
 */
export function resultatDeLaSeance(s: Seance, e: EtatSeance) {
  const b = bilanDeLaSeance(s, e);
  const answers = s.questions
    .filter((q) => q.evaluation && e.reponses[q.id])
    .map((q) => {
      const r = e.reponses[q.id];
      return { prompt: q.enonce, answer: r.aide ? `${r.affichage} (après un indice)` : r.affichage, correct: r.premier === 'juste' && !r.aide };
    });
  const correct = b.autonomes.length;
  const note = `${correct} juste${correct > 1 ? 's' : ''} sans aide, ${b.apresIndice.length} après un indice, ${b.corrigees.length} corrigée${b.corrigees.length > 1 ? 's' : ''} ensuite, ${b.fausses.length} fausse${b.fausses.length > 1 ? 's' : ''}`;
  return { score: answers.length ? Math.round((correct / answers.length) * 100) : 0, correct, total: answers.length, answers, note };
}

/**
 * État de reprise enregistré dans l'activité (petit : les actions, et les questions vues lors des passages précédents,
 * fixées au démarrage, pour que la reprise rejoue exactement le même passage).
 */
export const resumeDe = (e: EtatSeance) => ({ seanceId: e.seanceId, version: 1, actions: e.actions, ...(e.dejaPosees ? { dejaPosees: e.dejaPosees } : {}) });

/** Questions déjà vues enregistrées dans la reprise ; `undefined` si la reprise n'en dit rien (ancienne reprise). */
export function dejaPoseesDuResume(resume: Record<string, unknown> | undefined, s: Seance): string[] | undefined {
  if (!resume || resume.seanceId !== s.id || !Array.isArray(resume.dejaPosees)) return undefined;
  return (resume.dejaPosees as unknown[]).filter((x): x is string => typeof x === 'string');
}

/**
 * Questions évaluées de la séance auxquelles l'élève a déjà répondu lors de passages précédents (preuves du journal,
 * activités non supprimées), sauf l'activité `sauf` (le passage en cours). Sert seulement à choisir des variantes.
 */
export function dejaPoseesDuJournal(s: Seance, activities: readonly Activity[], sauf?: string): string[] {
  const prefixe = `${s.id}.`;
  const ids = new Set<string>();
  for (const a of activities) {
    if (a.deleted || a.id === sauf || a.refId !== refDeSeance(s)) continue;
    for (const ev of a.evidence) if (ev.itemId?.startsWith(prefixe)) ids.add(ev.itemId.slice(prefixe.length));
  }
  return [...ids];
}

export function actionsDuResume(resume: Record<string, unknown> | undefined, s: Seance): Action[] {
  if (!resume || resume.seanceId !== s.id || resume.version !== 1 || !Array.isArray(resume.actions)) return [];
  return (resume.actions as unknown[]).filter((a): a is Action => !!a && typeof a === 'object' && typeof (a as Action).t === 'string' && typeof (a as Action).at === 'number');
}

import type { Dimension } from '@/content/objectives';
import type { Seance } from '@/tutor/types';
import type { Erreur } from './erreurs';

/**
 * Entrée du catalogue des erreurs fréquentes TIRÉE D'UNE SÉANCE (phase E de la mission mathématiques).
 *
 * Les séances de la phase E déclarent leurs erreurs à côté de leur contenu. Ce qui se lit dans la séance n'est pas
 * recopié à la main (pour ne jamais diverger) :
 * - détection : les questions évaluées dont un diagnostic vise l'hypothèse, et ses transferts ;
 * - preuve de correction : les transferts de l'hypothèse ;
 * - source : l'explication de l'hypothèse.
 * Les textes (raisonnement erroné, difficulté, démarche, remédiation) restent écrits à la main : c'est l'analyse
 * pédagogique, rédigée par MHÉVORA et à relire par un enseignant (verification: 'redige-mhevora').
 * Une hypothèse peut viser une erreur DÉJÀ au catalogue : on ne crée alors pas d'entrée (pas de doublon), on complète
 * l'entrée existante à la main.
 */
export interface TexteErreur {
  categorie: Erreur['categorie'];
  natures: Erreur['natures'];
  description: string;
  raisonnementErrone: string;
  difficulte: string;
  bonneDemarche: string;
  strategie: string;
  /** Niveau que la correction de l'erreur doit prouver, et ce qu'on attend. */
  niveau: Dimension;
  critere: string;
  /** Pourquoi les questions de détection révèlent l'erreur. */
  justification: string;
  /** Autres sous-chapitres concernés (le sous-chapitre de la séance est toujours inclus). */
  autresSousChapitres?: string[];
}

export function erreurDeSeance(S: Seance, hypotheseId: string, t: TexteErreur): Erreur {
  const h = S.hypotheses.find((x) => x.id === hypotheseId);
  if (!h) throw new Error(`${S.id} : hypothèse ${hypotheseId} introuvable`);
  const questionIds = S.questions
    .filter((q) => q.evaluation && !q.retiree && (q.diagnostics?.some((d) => d.hypotheses.includes(h.id)) || h.transferts.includes(q.id)))
    .map((q) => q.id);
  return {
    id: h.erreurId,
    matiere: S.subjectId,
    sousChapitres: [S.sousChapitre, ...(t.autresSousChapitres ?? [])],
    categorie: t.categorie,
    natures: t.natures,
    description: t.description,
    raisonnementErrone: t.raisonnementErrone,
    difficulte: t.difficulte,
    bonneDemarche: t.bonneDemarche,
    remediation: { strategie: t.strategie },
    preuveDeCorrection: { niveau: t.niveau, attestePar: h.transferts.map((x) => `tache:${S.id}.${x}`), critere: t.critere },
    detection: [{ kind: 'seance', seanceId: S.id, questionIds, justification: t.justification }],
    sources: [{ kind: 'seance', seanceId: S.id, explicationId: h.explication }],
    verification: 'redige-mhevora',
  };
}

/**
 * Complète une erreur TIRÉE D'UNE AUTRE SÉANCE quand une nouvelle séance la vise aussi (pas de doublon) : on ajoute la
 * détection, les transferts et l'explication de l'hypothèse de la nouvelle séance, lus dans la séance comme ci-dessus.
 */
export function aussiDansSeance(e: Erreur, S: Seance, hypotheseId: string, justification: string): Erreur {
  const h = S.hypotheses.find((x) => x.id === hypotheseId);
  if (!h || h.erreurId !== e.id) throw new Error(`${S.id} : l'hypothèse ${hypotheseId} ne vise pas ${e.id}`);
  const questionIds = S.questions
    .filter((q) => q.evaluation && !q.retiree && (q.diagnostics?.some((d) => d.hypotheses.includes(h.id)) || h.transferts.includes(q.id)))
    .map((q) => q.id);
  return {
    ...e,
    sousChapitres: [...new Set([...e.sousChapitres, S.sousChapitre])],
    preuveDeCorrection: { ...e.preuveDeCorrection, attestePar: [...e.preuveDeCorrection.attestePar, ...h.transferts.map((x) => `tache:${S.id}.${x}`)] },
    detection: [...e.detection, { kind: 'seance', seanceId: S.id, questionIds, justification }],
    sources: [...e.sources, { kind: 'seance', seanceId: S.id, explicationId: h.explication }],
  };
}

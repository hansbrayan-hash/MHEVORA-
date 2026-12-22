import type { Dimension } from '@/content/objectives';
import { ETAPES, type EtapeUnite } from '@/content/parcours';
import type { LabMode } from '@/lab/core/types';
import type { Ressource } from './ressources';

/**
 * CHOIX DES ACTIVITÉS D'UNE ÉTAPE — module neutre, étape 4, phase 4.0.
 *
 * Déplacé tel quel depuis `orientation.ts` (phase E) pour que l'orientation et les difficultés puissent le partager
 * sans dépendre l'une de l'autre. Il ne lit ni le journal ni l'état de l'élève : il dit seulement quelles ressources
 * existantes réalisent une étape du déroulé (phase A), pour un niveau visé.
 */

/** Une activité réelle à faire, toujours rattachée à un contenu existant. */
export type ActiviteProposee =
  | { kind: 'lesson'; lessonId: string; section: number }
  | { kind: 'quiz'; quizId: string }
  | { kind: 'deck'; deckId: string }
  | { kind: 'lab'; simulationId: string; mode: LabMode }
  /** Séance du professeur adaptatif : réalise les étapes qui admettent un exercice. */
  | { kind: 'seance'; seanceId: string };

/** Étapes d'exposition qu'une séance guidée peut réaliser à défaut de cours (jamais l'écoute : aucun audio). */
export const EXPOSITION_PAR_SEANCE: readonly EtapeUnite['type'][] = ['decouvrir', 'expliquer', 'exemple-resolu', 'synthese'];

/**
 * Activités existantes qui réalisent une étape. Une ressource ne réalise une étape que si le catalogue des étapes
 * (phase A) autorise ce type d'activité, et seulement pour le niveau visé.
 */
export function activitesPour(e: EtapeUnite, ressources: Ressource[], niveau?: Dimension): { activites: ActiviteProposee[]; provisoire: boolean } {
  const kinds = ETAPES[e.type].activites;
  const out: ActiviteProposee[] = [];
  let provisoire = false;
  const garder = (a: ActiviteProposee, r: Ressource) => {
    out.push(a);
    if (r.verification !== 'relu-enseignant' && r.verification !== 'teste-eleves') provisoire = true;
  };
  for (const r of ressources) {
    if (r.kind === 'lesson') {
      // Un cours écrit réalise les étapes d'exposition, pas une écoute (aucun audio n'existe).
      if (kinds.includes('lesson') && e.type !== 'ecouter') garder({ kind: 'lesson', lessonId: r.lessonId, section: r.section }, r);
    } else if (r.kind === 'quiz') {
      if (kinds.includes('quiz') && (!niveau || r.niveaux.includes(niveau))) garder({ kind: 'quiz', quizId: r.quizId }, r);
    } else if (r.kind === 'deck') {
      if (kinds.includes('flashcards') && (!niveau || r.niveaux.includes(niveau))) garder({ kind: 'deck', deckId: r.deckId }, r);
    } else if (r.kind === 'seance') {
      if (kinds.includes('exercise') && (!niveau || r.niveaux.includes(niveau))) garder({ kind: 'seance', seanceId: r.seanceId }, r);
    } else if (r.kind === 'lab' && kinds.includes('lab')) {
      // Le mode voulu par l'étape, s'il est réellement proposé ; une évaluation demande un mode guidé ou pratique.
      // Sans mode imposé : pratique guidée → mode guidé d'abord ; autres étapes évaluées → mode pratique d'abord.
      const voulu: LabMode[] = e.modeLab ? [e.modeLab] : !niveau ? ['demo'] : e.type === 'pratique-guidee' ? ['guided', 'practice'] : ['practice', 'guided'];
      const mode = voulu.find((m) => r.modes.includes(m));
      if (mode && (!niveau || niveau === 'application')) garder({ kind: 'lab', simulationId: r.simulationId, mode }, r);
    }
  }
  // Mission mathématiques, phase F : une séance guidée commence par expliquer (explications, exemple résolu) avant de
  // poser la moindre question. Quand AUCUN cours n'enseigne le sous-chapitre, elle réalise donc les étapes d'exposition
  // (découvrir, expliquer, exemple résolu, synthèse) ; un cours existant reste toujours proposé en premier.
  if (kinds.includes('lesson') && EXPOSITION_PAR_SEANCE.includes(e.type) && !out.some((a) => a.kind === 'lesson'))
    for (const r of ressources) if (r.kind === 'seance') garder({ kind: 'seance', seanceId: r.seanceId }, r);
  // Sans doublon (un même cours peut apparaître par plusieurs parties ; on garde chaque partie une fois).
  const vus = new Set<string>();
  return { activites: out.filter((a) => !vus.has(JSON.stringify(a)) && !!vus.add(JSON.stringify(a))), provisoire };
}

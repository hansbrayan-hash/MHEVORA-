import type { Activity } from '@/tracking/types';
import type { SubjectId } from '@/types/education';

/**
 * Scènes de la sculpture d'accueil.
 *
 * La sculpture garde toujours la même identité (rubans entrelacés autour d'un volume translucide) ;
 * une scène ne change que son « accent » (formes qui apparaissent pendant la transformation),
 * l'amplitude de ses mouvements, ses mots et sa phrase. Ajouter une scène = ajouter une entrée ici,
 * sans toucher au moteur d'animation.
 *
 * Module pur (aucune dépendance au thème ni à React) : testé par `scenes.test.ts`.
 */

export type SceneId = 'general' | 'maths' | 'physique' | 'chimie' | 'informatique' | 'lettres';

/** Formes d'accent dessinées par le moteur (voir Sculpture.tsx). */
export type AccentKind = 'constellation' | 'geometry' | 'orbits' | 'molecule' | 'modules' | 'lines';

export interface SceneConfig {
  id: SceneId;
  accent: AccentKind;
  /** Quatre mots, un par boucle (la boucle complète en compte quatre). */
  words: [string, string, string, string];
  /** Phrase courte de la phase de stabilisation, une par mot. */
  phrases: [string, string, string, string];
  /** Mouvement : oscillation (degrés), rotation pendant la transformation (degrés), élévation (px du dessin). */
  motion: { sway: number; turn: number; lift: number };
}

export const SCENES: Record<SceneId, SceneConfig> = {
  general: {
    id: 'general',
    accent: 'constellation',
    words: ['EXPLORER', 'COMPRENDRE', 'CONSTRUIRE', 'RELIER'],
    phrases: ['Chaque question ouvre un chemin.', 'Relier les idées plutôt que les réciter.', 'Pas à pas, ce que tu sais tient debout.', 'Une notion en éclaire une autre.'],
    motion: { sway: 9, turn: 28, lift: 8 },
  },
  maths: {
    id: 'maths',
    accent: 'geometry',
    words: ['OBSERVER', 'CONJECTURER', 'DÉMONTRER', 'CONSTRUIRE'],
    phrases: ['Regarder la figure avant de calculer.', 'Une intuition se vérifie.', 'Chaque étape s’appuie sur la précédente.', 'Les formes ont leur logique.'],
    motion: { sway: 6, turn: 45, lift: 6 },
  },
  physique: {
    id: 'physique',
    accent: 'orbits',
    words: ['OBSERVER', 'MESURER', 'MODÉLISER', 'COMPRENDRE'],
    phrases: ['Tout mouvement se décrit.', 'Une grandeur, une unité, une précision.', 'Le modèle simplifie sans trahir.', 'Les lois relient ce qui bouge.'],
    motion: { sway: 12, turn: 60, lift: 12 },
  },
  chimie: {
    id: 'chimie',
    accent: 'molecule',
    words: ['OBSERVER', 'ASSEMBLER', 'TRANSFORMER', 'COMPRENDRE'],
    phrases: ['La matière se lit à petite échelle.', 'Des atomes, des liaisons, une structure.', 'Rien ne se perd, tout se réarrange.', 'Chaque réaction a son équation.'],
    motion: { sway: 8, turn: 36, lift: 10 },
  },
  informatique: {
    id: 'informatique',
    accent: 'modules',
    words: ['DÉCOMPOSER', 'ORGANISER', 'ASSEMBLER', 'CONSTRUIRE'],
    phrases: ['Un grand problème, plusieurs petits.', 'Chaque module a son rôle.', 'Les pièces s’emboîtent dans l’ordre.', 'Un algorithme se construit.'],
    motion: { sway: 5, turn: 90, lift: 6 },
  },
  lettres: {
    id: 'lettres',
    accent: 'lines',
    words: ['LIRE', 'QUESTIONNER', 'ARGUMENTER', 'EXPRIMER'],
    phrases: ['Un texte se lit plusieurs fois.', 'Une bonne question vaut une réponse.', 'Une idée, un exemple, une preuve.', 'Dire juste, dire clair.'],
    motion: { sway: 7, turn: 24, lift: 9 },
  },
};

/**
 * Scène de chaque matière de Terminale C. `null` : pas encore de scène propre (la scène générale
 * est alors utilisée, et l'accueil ne prétend pas s'être adapté à la matière).
 */
export const SUBJECT_SCENE: Record<SubjectId, SceneId | null> = {
  maths: 'maths',
  physique: 'physique',
  pct: 'physique',
  chimie: 'chimie',
  informatique: 'informatique',
  philosophie: 'lettres',
  'langue-francaise': 'lettres',
  litterature: 'lettres',
  anglais: 'lettres',
  'histoire-geo': null,
  ecm: null,
  svt: null,
};

export type SceneSource = 'in_progress' | 'last_subject' | 'general';

export interface SceneChoice {
  scene: SceneConfig;
  source: SceneSource;
  /** Matière réelle qui a servi au choix (null pour la scène générale). */
  subjectId: SubjectId | null;
}

const confirmedSubject = (a: Activity): SubjectId | null =>
  !a.deleted && a.subjectId && a.classification?.status === 'confirmed' ? a.subjectId : null;

/**
 * Choix de la scène, uniquement à partir du journal réel :
 * 1. activité réellement en cours (à reprendre) dont la matière est confirmée ;
 * 2. sinon la dernière matière travaillée (activité la plus récente, matière confirmée) ;
 * 3. sinon la scène générale.
 * Une matière sans scène propre donne la scène générale, présentée comme telle (source « general »).
 */
export function chooseScene(activities: Activity[], resumable: Activity | undefined, studentSubjects: readonly SubjectId[]): SceneChoice {
  const pick = (subjectId: SubjectId | null, source: SceneSource): SceneChoice | null => {
    if (!subjectId || !studentSubjects.includes(subjectId)) return null;
    const id = SUBJECT_SCENE[subjectId];
    return id ? { scene: SCENES[id], source, subjectId } : null;
  };
  const current = resumable ? confirmedSubject(resumable) : null;
  if (current) return pick(current, 'in_progress') ?? general;
  let last: Activity | undefined;
  for (const a of activities) {
    if (!confirmedSubject(a) || !studentSubjects.includes(a.subjectId as SubjectId)) continue;
    const t = a.endedAt ?? a.updatedAt ?? a.startedAt;
    const lt = last ? (last.endedAt ?? last.updatedAt ?? last.startedAt) : -Infinity;
    if (t > lt) last = a;
  }
  return (last && pick(last.subjectId, 'last_subject')) || general;
}

const general: SceneChoice = { scene: SCENES.general, source: 'general', subjectId: null };

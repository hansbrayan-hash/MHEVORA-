/**
 * Chronologie de l'animation d'accueil (module pur, exécutable comme « worklet » Reanimated).
 *
 * Phase A — apparition : une seule fois, à l'ouverture (valeur `intro` de 0 à 1).
 * Puis une boucle de CYCLES cycles ; chaque cycle (u de 0 à 1) enchaîne :
 *   B — mouvement       [0 ; 0,36[ : la sculpture pivote, les rubans se déploient ;
 *   C — transformation  [0,36 ; 0,60[ : nouvelle configuration, changement d'ambiance, grand mot ;
 *   D — stabilisation   [0,60 ; 1[ : retour à l'équilibre, phrase courte, respiration discrète.
 * Toutes les pistes valent la même chose en u = 0 et en u = 1 : la boucle n'a ni coupure ni saut.
 */

export const CYCLE_MS = 14_000;
export const CYCLES = 4;
export const LOOP_MS = CYCLE_MS * CYCLES;
export const INTRO_MS = 2_600;
export const AMBIANCES = 4;

export const PHASES = { move: [0, 0.36], transform: [0.36, 0.6], settle: [0.6, 1] } as const;

/** Une piste : valeurs `v` aux instants `at` (croissants, de 0 à 1), interpolées en douceur. */
export interface Track {
  at: readonly number[];
  v: readonly number[];
}

export function smooth(x: number): number {
  'worklet';
  const t = x < 0 ? 0 : x > 1 ? 1 : x;
  return t * t * (3 - 2 * t);
}

/** Progression lissée de `x` entre `a` et `b` (0 avant, 1 après). */
export function window01(x: number, a: number, b: number): number {
  'worklet';
  return smooth((x - a) / (b - a));
}

export function sample(track: Track, u: number): number {
  'worklet';
  const { at, v } = track;
  if (u <= at[0]) return v[0];
  for (let i = 1; i < at.length; i++) {
    if (u <= at[i]) return v[i - 1] + (v[i] - v[i - 1]) * smooth((u - at[i - 1]) / (at[i] - at[i - 1]));
  }
  return v[v.length - 1];
}

/**
 * Pistes de la sculpture, en unités normalisées (le moteur les multiplie par les amplitudes de la scène).
 * - sway  : oscillation de tout l'ensemble (−1 … 1) ;
 * - morph : 0 = configuration d'équilibre, 1 = configuration transformée ;
 * - spread: déploiement des rubans (0 … 1) ;
 * - word  : visibilité du grand mot ; phrase : visibilité de la phrase ; accent : formes de la matière.
 */
export const TRACKS = {
  sway: { at: [0, 0.18, 0.36, 0.6, 0.8, 1], v: [0, 1, -0.6, 0.3, -0.15, 0] },
  spread: { at: [0, 0.12, 0.3, 0.5, 0.75, 1], v: [0, 0.35, 1, 0.6, 0.15, 0] },
  morph: { at: [0, 0.36, 0.56, 0.74, 0.96, 1], v: [0, 0, 1, 1, 0, 0] },
  word: { at: [0, 0.4, 0.5, 0.78, 0.88, 1], v: [0, 0, 1, 1, 0, 0] },
  phrase: { at: [0, 0.62, 0.7, 0.9, 0.97, 1], v: [0, 0, 1, 1, 0, 0] },
  accent: { at: [0, 0.38, 0.54, 0.8, 0.95, 1], v: [0, 0, 1, 1, 0, 0] },
  breathe: { at: [0, 0.6, 0.7, 0.8, 0.9, 1], v: [0, 0, 1, 0, 1, 0] },
} satisfies Record<string, Track>;

/** Position dans la boucle complète (0 … 1) → cycle courant et avancement u dans ce cycle. */
export function cycleAt(loop: number): { cycle: number; u: number } {
  'worklet';
  const x = (((loop % 1) + 1) % 1) * CYCLES;
  const cycle = Math.floor(x);
  return { cycle: cycle >= CYCLES ? 0 : cycle, u: x - cycle };
}

/**
 * Ambiance de fond : pendant la transformation du cycle k, le fond passe de l'ambiance k à k + 1.
 * Renvoie la position continue (0 … AMBIANCES) ; elle revient à 0 en fin de boucle.
 */
export function ambianceAt(loop: number): number {
  'worklet';
  const { cycle, u } = cycleAt(loop);
  return (cycle + window01(u, PHASES.transform[0], PHASES.transform[1])) % AMBIANCES;
}

/**
 * Opacité de chaque couche de fond (empilées de 0 à AMBIANCES − 1) pour une position d'ambiance.
 * Deux couches au plus sont visibles : la plus basse des deux est opaque, la plus haute porte le fondu.
 */
export function ambianceOpacity(layer: number, pos: number): number {
  'worklet';
  const from = Math.floor(pos) % AMBIANCES;
  const to = (from + 1) % AMBIANCES;
  const f = pos - Math.floor(pos);
  if (f === 0) return layer === from ? 1 : 0;
  const low = Math.min(from, to);
  const high = Math.max(from, to);
  if (layer === low) return 1;
  if (layer === high) return high === to ? f : 1 - f;
  return 0;
}

/** Visibilité du mot n° `index` (un mot par cycle). */
export function wordOpacity(index: number, loop: number): number {
  'worklet';
  const { cycle, u } = cycleAt(loop);
  return cycle === index ? sample(TRACKS.word, u) : 0;
}

export function phraseOpacity(index: number, loop: number): number {
  'worklet';
  const { cycle, u } = cycleAt(loop);
  return cycle === index ? sample(TRACKS.phrase, u) : 0;
}

/** Instant de la boucle montré quand les animations sont réduites : composition stabilisée, mot et phrase visibles. */
export const STILL_LOOP = 0.74 / CYCLES;

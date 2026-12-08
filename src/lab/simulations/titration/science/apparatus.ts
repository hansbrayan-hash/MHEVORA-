/** Caractéristiques physiques du matériel (valeurs réalistes de TP). */
export const BURETTE = {
  capacity: 25, // mL
  graduation: 0.1, // mL (une petite graduation)
  readingPrecision: 0.05, // mL (demi-graduation)
  dropVolume: 0.05, // mL (une goutte)
  maxFlow: 0.6, // mL/s robinet grand ouvert
};

/** Débit (mL/s) en fonction de l'ouverture du robinet, 0 → 1 (loi quadratique, plus fine près de la fermeture). */
export function flowRate(opening: number): number {
  const o = Math.max(0, Math.min(1, opening));
  return BURETTE.maxFlow * o * o;
}

/** Débit au-delà duquel on ne verse plus « goutte à goutte » (≈ 2 gouttes/s). */
export const DROPWISE_MAX_FLOW = 0.1;

/** Arrondi à la précision de lecture de la burette. */
export function roundToReading(v: number): number {
  return Math.round(v / BURETTE.readingPrecision) * BURETTE.readingPrecision;
}

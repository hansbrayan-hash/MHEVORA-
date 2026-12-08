/** Géométrie de la paillasse (unités du viewBox SVG 300 × 420). */
export const VIEW = { width: 300, height: 420 };
export const BURETTE_GEO = { cx: 160, top: 34, zeroY: 50, pxPerMl: 8, bottom: 268, halfWidth: 8, stopcockY: 276, tipBottom: 304 };
export const ERLEN_GEO = { neckTop: 300, baseY: 370, cx: 160 };
/** Hauteur du liquide dans l'erlenmeyer pour un volume total (mL). */
export const erlenLevelY = (totalMl: number) => ERLEN_GEO.baseY - 4 - totalMl * 0.9;
/** Position y d'un volume lu sur la burette. */
export const buretteY = (ml: number) => BURETTE_GEO.zeroY + ml * BURETTE_GEO.pxPerMl;

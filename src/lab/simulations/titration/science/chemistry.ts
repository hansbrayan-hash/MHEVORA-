/**
 * Modèle chimique déterministe : dosage d'un acide fort (HCl) par une base forte (NaOH), à 25 °C.
 *
 * Réaction support du dosage : H3O+ + HO- → 2 H2O (totale).
 * Équivalence : n(H3O+) initial = n(HO-) versé  ⇔  Ca·Va = Cb·VE.
 *
 * Le pH est calculé exactement à partir de l'électroneutralité :
 *   [H3O+] − [HO-] = δ  avec  δ = (Ca·Va − Cb·Vb) / (Va + Vb)  et  [H3O+]·[HO-] = Ke
 *   ⇒ [H3O+] = (δ + √(δ² + 4·Ke)) / 2
 * Aucune valeur n'est « inventée » : tout découle de ces relations.
 */

export const KE = 1.0e-14; // produit ionique de l'eau à 25 °C

export interface TitrationSystem {
  /** Concentration de l'acide titré (mol/L). */
  ca: number;
  /** Volume d'acide prélevé (mL). */
  va: number;
  /** Concentration de la base titrante (mol/L). */
  cb: number;
}

/** Volume équivalent (mL). */
export function equivalenceVolume({ ca, va, cb }: TitrationSystem): number {
  return (ca * va) / cb;
}

/** pH du mélange après ajout de vb mL de base. */
export function phAt(system: TitrationSystem, vb: number): number {
  const { ca, va, cb } = system;
  const vTotal = va + vb; // les mL se simplifient : δ en mol/L
  const delta = (ca * va - cb * vb) / vTotal;
  const h = (delta + Math.sqrt(delta * delta + 4 * KE)) / 2;
  return -Math.log10(h);
}

/** Volume vb (mL) pour lequel le pH atteint une valeur donnée (dichotomie, pH croissant). */
export function volumeForPh(system: TitrationSystem, targetPh: number, vMax = 50): number {
  let lo = 0;
  let hi = vMax;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (phAt(system, mid) < targetPh) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/* ---------- Indicateurs colorés ---------- */

export type IndicatorId = 'helianthine' | 'bbt' | 'phenolphtaleine';

export interface Indicator {
  id: IndicatorId;
  name: string;
  /** pKa du couple de l'indicateur. */
  pka: number;
  /** Zone de virage [pH min, pH max]. */
  zone: [number, number];
  acidColorName: string;
  baseColorName: string;
  /** Couleurs (forme acide → teinte sensible → forme basique). */
  stops: [string, string, string];
}

/** Valeurs de référence usuelles des manuels de Terminale. */
export const INDICATORS: Record<IndicatorId, Indicator> = {
  helianthine: { id: 'helianthine', name: 'Hélianthine', pka: 3.7, zone: [3.1, 4.4], acidColorName: 'rouge', baseColorName: 'jaune', stops: ['#E2483D', '#F08A3C', '#F4C542'] },
  bbt: { id: 'bbt', name: 'Bleu de bromothymol (BBT)', pka: 7.1, zone: [6.0, 7.6], acidColorName: 'jaune', baseColorName: 'bleu', stops: ['#F2D23C', '#5DB36A', '#2F6FD6'] },
  phenolphtaleine: { id: 'phenolphtaleine', name: 'Phénolphtaléine', pka: 9.4, zone: [8.2, 10.0], acidColorName: 'incolore', baseColorName: 'rose', stops: ['#EEF6FB', '#F6C3DC', '#E0479E'] },
};

/** Fraction de l'indicateur sous forme basique : 1 / (1 + 10^(pKa − pH)). */
export function basicFraction(indicator: Indicator, ph: number): number {
  return 1 / (1 + Math.pow(10, indicator.pka - ph));
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/** Teinte de la solution (sans indicateur : quasi incolore). */
export function solutionColor(indicator: Indicator | null, ph: number): string {
  if (!indicator) return '#EAF5FC';
  const f = basicFraction(indicator, ph);
  const [acid, mid, base] = indicator.stops;
  return f < 0.5 ? mix(acid, mid, f / 0.5) : mix(mid, base, (f - 0.5) / 0.5);
}

/** Volume auquel l'élève voit la teinte changer (forme basique majoritaire : pH = pKa). */
export function colorChangeVolume(system: TitrationSystem, indicator: Indicator): number {
  return volumeForPh(system, indicator.pka);
}

export type IndicatorSuitability = 'optimal' | 'acceptable' | 'unsuitable';

/** Tolérance relative admise sur le repérage de l'équivalence (0,5 %). */
export const EQUIVALENCE_TOLERANCE = 0.005;

/**
 * Un indicateur convient si sa zone de virage est contenue dans le saut de pH,
 * défini entre 0,995·VE et 1,005·VE. Il est optimal si sa zone contient le pH à l'équivalence.
 */
export function indicatorSuitability(system: TitrationSystem, indicator: Indicator): IndicatorSuitability {
  const ve = equivalenceVolume(system);
  const phLow = phAt(system, ve * (1 - EQUIVALENCE_TOLERANCE));
  const phHigh = phAt(system, ve * (1 + EQUIVALENCE_TOLERANCE));
  const phEq = phAt(system, ve);
  const [zMin, zMax] = indicator.zone;
  if (zMin < phLow || zMax > phHigh) return 'unsuitable';
  return zMin <= phEq && phEq <= zMax ? 'optimal' : 'acceptable';
}

/** Points de la courbe pH = f(Vb) pour l'affichage. */
export function titrationCurve(system: TitrationSystem, vMax: number, points = 160): { v: number; ph: number }[] {
  return Array.from({ length: points + 1 }, (_, i) => {
    const v = (vMax * i) / points;
    return { v, ph: phAt(system, v) };
  });
}

import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { EText } from '@/components/editorial';
import { ink, palette } from '@/theme';
import { ACQUISITION_LABEL, ACQUISITION_ORDER, type AcquisitionState, type DimensionStatus } from '@/tracking/objectives';

/** Part du disque remplie pour chaque état : vide, un quart, trois quarts, plein. Lisible sans couleur. */
const FILL: Record<AcquisitionState, number> = { not_studied: 0, discovered: 0.25, consolidating: 0.75, mastered: 1 };

function arc(cx: number, cy: number, r: number, f: number) {
  const a = 2 * Math.PI * f - Math.PI / 2;
  const x = cx + r * Math.cos(a);
  const y = cy + r * Math.sin(a);
  return `M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`;
}

/** Indicateur d'acquisition (chapitre ou objectif). */
export function StateMark({ state, tint, size = 20 }: { state: AcquisitionState; tint: string; size?: number }) {
  const c = size / 2;
  const r = c - 1.5;
  const f = FILL[state];
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ width: size, height: size }}>
    <Svg width={size} height={size}>
      <Circle cx={c} cy={c} r={r} stroke={state === 'not_studied' ? ink.faint : tint} strokeWidth={1.5} strokeDasharray={state === 'not_studied' ? '2.5 2.5' : undefined} fill="none" />
      {f >= 1 ? <Circle cx={c} cy={c} r={r} fill={tint} /> : f > 0 ? <Path d={arc(c, c, r, f)} fill={tint} /> : null}
      {f >= 1 ? <Path d={`M ${c - r * 0.42} ${c} l ${r * 0.3} ${r * 0.32} l ${r * 0.55} ${-r * 0.6}`} stroke={palette.white} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
    </Svg>
    </View>
  );
}

/** Légende des quatre états, une seule fois en haut de liste. */
export function StateLegend({ tint }: { tint: string }) {
  return (
    <View style={styles.legend} accessibilityLabel={`Légende : ${ACQUISITION_ORDER.map((s) => ACQUISITION_LABEL[s]).join(', ')}`}>
      {ACQUISITION_ORDER.map((s) => (
        <View key={s} style={styles.item}>
          <StateMark state={s} tint={tint} size={14} />
          <EText variant="small">{ACQUISITION_LABEL[s]}</EText>
        </View>
      ))}
    </View>
  );
}

export const DIMENSION_STATUS_LABEL: Record<DimensionStatus, string> = { to_assess: 'À évaluer', in_progress: 'En cours', acquired: 'Acquise' };
export const SUCCESS_FG = '#2C7A52';
export const DIMENSION_STATUS_TINT: Record<DimensionStatus, string> = { to_assess: ink.meta, in_progress: palette.orange600, acquired: SUCCESS_FG };

export function darker(hex: string, k = 0.72): string {
  if (!hex.startsWith('#')) return hex;
  const v = parseInt(hex.slice(1), 16);
  const c = (x: number) => Math.round(x * k);
  return `rgb(${c((v >> 16) & 255)}, ${c((v >> 8) & 255)}, ${c(v & 255)})`;
}
export function soft(hex: string, amount: number): string {
  if (!hex.startsWith('#')) return hex;
  const v = parseInt(hex.slice(1), 16);
  const c = (x: number) => Math.round(x + (255 - x) * amount);
  return `rgb(${c((v >> 16) & 255)}, ${c((v >> 8) & 255)}, ${c(v & 255)})`;
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 6, marginTop: 16 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});

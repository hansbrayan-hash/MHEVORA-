import { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Text as T } from 'react-native-svg';
import { colors, palette } from '@/theme';
import { equivalenceVolume, phAt, titrationCurve, type TitrationSystem } from '../science/chemistry';

/** Courbe pH = f(Vb) calculée par le modèle, avec l'équivalence et le point d'arrêt de l'élève. */
export function TitrationCurve({ system, vStop }: { system: TitrationSystem; vStop: number | null }) {
  const W = 320;
  const H = 200;
  const pad = { l: 30, r: 10, t: 10, b: 26 };
  const vMax = 20;
  const x = (v: number) => pad.l + (v / vMax) * (W - pad.l - pad.r);
  const y = (ph: number) => pad.t + (1 - ph / 14) * (H - pad.t - pad.b);
  const ve = equivalenceVolume(system);
  const d = useMemo(
    () => titrationCurve(system, vMax, 400).map((p, i) => `${i ? 'L' : 'M'}${x(p.v).toFixed(1)},${y(p.ph).toFixed(1)}`).join(' '),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [system.ca, system.va, system.cb],
  );
  return (
    <View style={{ width: '100%', aspectRatio: W / H }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        {[0, 7, 14].map((ph) => (
          <T key={ph} x={pad.l - 6} y={y(ph) + 3} fontSize={9} fill={palette.ink500} textAnchor="end">{ph}</T>
        ))}
        {[0, 5, 10, 15, 20].map((v) => (
          <T key={v} x={x(v)} y={H - 10} fontSize={9} fill={palette.ink500} textAnchor="middle">{v}</T>
        ))}
        <T x={W - pad.r} y={H - 1} fontSize={9} fill={palette.ink500} textAnchor="end">Vb (mL)</T>
        <Line x1={pad.l} y1={y(7)} x2={W - pad.r} y2={y(7)} stroke={palette.beige200} strokeDasharray="4 4" />
        <Line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke={palette.ink300} />
        <Line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke={palette.ink300} />
        <Path d={d} stroke={colors.primary} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
        <Line x1={x(ve)} y1={pad.t} x2={x(ve)} y2={H - pad.b} stroke={colors.success} strokeDasharray="3 3" />
        <Circle cx={x(ve)} cy={y(7)} r={4} fill={colors.success} />
        {vStop !== null && vStop <= vMax ? <Circle cx={x(vStop)} cy={y(phAt(system, vStop))} r={5} fill={palette.orange400} stroke={palette.white} strokeWidth={1.5} /> : null}
      </Svg>
    </View>
  );
}

import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Polygon, Text as SvgText } from 'react-native-svg';
import type { FigureId } from '@/content';
import { fonts, ink, palette } from '@/theme';
import { phCurve, suiteVers2 } from './lessonModel';

/**
 * Illustrations des cours : dessinées à partir des mêmes formules que le texte (lessonModel),
 * pour que l'image dise exactement ce que dit le cours.
 */
export function LessonFigure({ id, tint }: { id: FigureId; tint: string }) {
  const [w, setW] = useState(0);
  const h = Math.round(Math.min(240, Math.max(180, w * 0.62)));
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height: h }} accessibilityRole="image" accessibilityLabel={LABEL[id]}>
      {w > 0 ? (id === 'suite-vers-2' ? <SuiteFigure w={w} h={h} tint={tint} /> : id === 'mruv-vitesse' ? <MruvFigure w={w} h={h} tint={tint} /> : <PhFigure w={w} h={h} tint={tint} />) : null}
    </View>
  );
}

const LABEL: Record<FigureId, string> = {
  'suite-vers-2': 'Graphique : les termes de la suite se rapprochent de 2.',
  'mruv-vitesse': 'Graphique : la vitesse est une droite en fonction du temps ; l’aire sous la droite est la distance.',
  'ph-dosage': 'Graphique : courbe de pH en fonction du volume de base versé, avec un saut de pH à 15 mL.',
};

const M = { l: 36, r: 14, t: 14, b: 30 };
const axisColor = ink.faint;
const labelProps = { fontFamily: fonts.sans, fontSize: 11, fill: ink.meta } as const;

function Axes({ w, h, xLabel, yLabel }: { w: number; h: number; xLabel: string; yLabel: string }) {
  return (
    <>
      <Line x1={M.l} y1={h - M.b} x2={w - M.r} y2={h - M.b} stroke={axisColor} strokeWidth={1} />
      <Line x1={M.l} y1={M.t} x2={M.l} y2={h - M.b} stroke={axisColor} strokeWidth={1} />
      <SvgText {...labelProps} x={w - M.r} y={h - M.b - 6} textAnchor="end">{xLabel}</SvgText>
      <SvgText {...labelProps} x={M.l - 6} y={M.t + 4} textAnchor="end">{yLabel}</SvgText>
    </>
  );
}

function SuiteFigure({ w, h, tint }: { w: number; h: number; tint: string }) {
  const pts = suiteVers2(9);
  const x = (n: number) => M.l + 10 + (n / 8) * (w - M.l - M.r - 20);
  const y = (u: number) => h - M.b - (u / 2.3) * (h - M.t - M.b);
  return (
    <Svg width={w} height={h}>
      <Axes w={w} h={h} xLabel="n" yLabel="uₙ" />
      <Line x1={M.l} y1={y(2)} x2={w - M.r} y2={y(2)} stroke={palette.orange600} strokeWidth={1.2} strokeDasharray="5 4" />
      <SvgText {...labelProps} x={M.l - 6} y={y(2) + 4} textAnchor="end" fill={palette.orange600}>2</SvgText>
      <SvgText {...labelProps} x={M.l - 6} y={y(1) + 4} textAnchor="end">1</SvgText>
      {pts.map((p) => (
        <Circle key={p.n} cx={x(p.n)} cy={y(p.u)} r={4} fill={tint} />
      ))}
      {pts.map((p) => (
        <SvgText key={`l${p.n}`} {...labelProps} x={x(p.n)} y={h - M.b + 14} textAnchor="middle">{p.n}</SvgText>
      ))}
    </Svg>
  );
}

function MruvFigure({ w, h, tint }: { w: number; h: number; tint: string }) {
  // v(t) = 2t + 4 (v₀ = 4 m/s, a = 2 m/s²) entre 0 et 6 s.
  const v = (t: number) => 2 * t + 4;
  const x = (t: number) => M.l + (t / 6.5) * (w - M.l - M.r);
  const y = (vv: number) => h - M.b - (vv / 18) * (h - M.t - M.b);
  const tEnd = 5;
  return (
    <Svg width={w} height={h}>
      <Polygon points={`${x(0)},${y(0)} ${x(0)},${y(v(0))} ${x(tEnd)},${y(v(tEnd))} ${x(tEnd)},${y(0)}`} fill={tint} opacity={0.16} />
      <Axes w={w} h={h} xLabel="t (s)" yLabel="v" />
      <Line x1={x(0)} y1={y(v(0))} x2={x(6.3)} y2={y(v(6.3))} stroke={tint} strokeWidth={2.5} />
      <Line x1={x(tEnd)} y1={y(0)} x2={x(tEnd)} y2={y(v(tEnd))} stroke={tint} strokeWidth={1} strokeDasharray="4 3" />
      <SvgText {...labelProps} x={M.l - 6} y={y(v(0)) + 4} textAnchor="end">v₀</SvgText>
      <SvgText {...labelProps} x={x(tEnd)} y={h - M.b + 14} textAnchor="middle">t</SvgText>
      <SvgText {...labelProps} x={x(0) + 4} y={h - M.b + 14} textAnchor="start">0</SvgText>
      <SvgText {...labelProps} x={x(2.5)} y={y(3.2)} textAnchor="middle" fill={ink.body}>distance</SvgText>
      <SvgText {...labelProps} x={x(4.2)} y={y(v(4.2)) - 10} textAnchor="end" fill={tint}>pente = a</SvgText>
    </Svg>
  );
}

function PhFigure({ w, h, tint }: { w: number; h: number; tint: string }) {
  const pts = phCurve(30, 0.1);
  const x = (vb: number) => M.l + (vb / 30) * (w - M.l - M.r);
  const y = (ph: number) => h - M.b - (ph / 14) * (h - M.t - M.b);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.v).toFixed(1)},${y(p.ph).toFixed(1)}`).join(' ');
  return (
    <Svg width={w} height={h}>
      <Axes w={w} h={h} xLabel="Vb (mL)" yLabel="pH" />
      <Line x1={x(15)} y1={y(0)} x2={x(15)} y2={y(7)} stroke={palette.orange600} strokeWidth={1} strokeDasharray="4 3" />
      <Line x1={M.l} y1={y(7)} x2={x(15)} y2={y(7)} stroke={palette.orange600} strokeWidth={1} strokeDasharray="4 3" />
      <Path d={d} stroke={tint} strokeWidth={2.5} fill="none" />
      <Circle cx={x(15)} cy={y(7)} r={4} fill={palette.orange600} />
      <SvgText {...labelProps} x={x(15)} y={h - M.b + 14} textAnchor="middle" fill={palette.orange600}>VE = 15</SvgText>
      <SvgText {...labelProps} x={M.l - 6} y={y(7) + 4} textAnchor="end" fill={palette.orange600}>7</SvgText>
      {[0, 10, 20, 30].filter((v) => v !== 15).map((v) => (v === 0 ? null : <SvgText key={v} {...labelProps} x={x(v)} y={h - M.b + 14} textAnchor="middle">{v}</SvgText>))}
      <SvgText {...labelProps} x={M.l - 6} y={y(14) + 8} textAnchor="end">14</SvgText>
    </Svg>
  );
}

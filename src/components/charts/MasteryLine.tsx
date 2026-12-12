import { useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Line, Path, Stop } from 'react-native-svg';
import { AppText } from '@/components/ui/AppText';
import { linePoints, smoothPath, type MasteryPoint } from '@/features/progress/model';
import { useGatedValue } from '@/motion/gate';
import { colors, motion, spacing } from '@/theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/**
 * Évolution du taux de bonnes réponses (ce n’est pas une maîtrise) : la courbe se trace dans l'ordre chronologique,
 * chaque point apparaît quand la courbe l'atteint.
 */
export function MasteryLine({ history, tint, height = 150 }: { history: MasteryPoint[]; tint: string; height?: number }) {
  const [width, setWidth] = useState(0);
  // Démarre quand la largeur est connue et que le graphique est visible.
  const p = useGatedValue(width ? 1 : 0, { delay: 150, drive: { kind: 'timing', duration: motion.duration.data + 300 } });
  const pts = width ? linePoints(history.map((h) => h.value), width, height, 16) : [];
  const d = smoothPath(pts);
  const length = pts.reduce((a, pt, i) => (i ? a + Math.hypot(pt.x - pts[i - 1].x, pt.y - pts[i - 1].y) : 0), 0) * 1.08 + 1;
  const area = pts.length ? `${d} L ${pts[pts.length - 1].x} ${height} L ${pts[0].x} ${height} Z` : '';

  const lineProps = useAnimatedProps(() => ({ strokeDashoffset: length * (1 - p.value) }));
  const areaProps = useAnimatedProps(() => ({ opacity: 0.18 * p.value }));

  return (
    <View onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}>
      <View style={{ height }}>
        {width ? (
          <Svg width={width} height={height}>
            <Defs>
              <LinearGradient id="mastery-area" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={tint} stopOpacity={1} />
                <Stop offset="1" stopColor={tint} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            {[0.25, 0.5, 0.75].map((g) => (
              <Line key={g} x1={0} x2={width} y1={16 + (1 - g) * (height - 32)} y2={16 + (1 - g) * (height - 32)} stroke={colors.border} strokeDasharray="4 6" />
            ))}
            <AnimatedPath d={area} fill="url(#mastery-area)" animatedProps={areaProps} />
            <AnimatedPath d={d} stroke={tint} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray={`${length} ${length}`} animatedProps={lineProps} />
            {pts.map((pt, i) => (
              <Dot key={i} x={pt.x} y={pt.y} tint={tint} at={pts.length === 1 ? 0 : i / (pts.length - 1)} progress={p} last={i === pts.length - 1} />
            ))}
          </Svg>
        ) : null}
      </View>
      <View style={styles.labels}>
        {history.map((h, i) => (
          <View key={h.label} style={{ flex: 1, alignItems: i === 0 ? 'flex-start' : i === history.length - 1 ? 'flex-end' : 'center' }}>
            <AppText variant="caption" color="textSecondary">{h.label}</AppText>
            <AppText variant="caption" tint={tint} style={{ fontWeight: '800' }}>{Math.round(h.value * 100)} %</AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

function Dot({ x, y, tint, at, progress, last }: { x: number; y: number; tint: string; at: number; progress: { value: number }; last: boolean }) {
  const props = useAnimatedProps(() => {
    const visible = progress.value >= at - 0.001 ? 1 : 0;
    return { r: visible * (last ? 6 : 4.5), opacity: visible };
  });
  return <AnimatedCircle cx={x} cy={y} fill={last ? tint : colors.surface} stroke={tint} strokeWidth={2.5} animatedProps={props} />;
}

const styles = StyleSheet.create({
  labels: { flexDirection: 'row', marginTop: spacing.sm },
});

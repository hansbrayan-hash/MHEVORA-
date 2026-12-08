import { useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Svg, { Line, Path, Rect, Text as T } from 'react-native-svg';
import { AppText, Button } from '@/components/ui';
import { colors, palette, radius, spacing } from '@/theme';
import { BURETTE } from '../science/apparatus';

const PX_PER_ML = 70;
const H = 300;
const W = 220;

interface ReadingScaleProps {
  /** Volume réellement versé (position du bas du ménisque). */
  vPoured: number;
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}

const snap = (v: number) => Math.round(v / BURETTE.readingPrecision) * BURETTE.readingPrecision;

/**
 * Vue agrandie de la burette autour du ménisque.
 * L'élève fait glisser le trait de visée jusqu'au bas du ménisque, puis valide.
 */
export function ReadingScale({ vPoured, value, onChange, disabled }: ReadingScaleProps) {
  const top = useMemo(() => Math.floor(vPoured) - 1.5, [vPoured]); // volume en haut de la fenêtre
  const y = (ml: number) => (ml - top) * PX_PER_ML;
  const startValue = useRef(value);
  const clamp = (v: number) => Math.min(top + H / PX_PER_ML - 0.05, Math.max(top + 0.05, v));

  const pan = usePanGesture({
    enabled: !disabled,
    runOnJS: true,
    onBegin: () => {
      startValue.current = value;
    },
    onUpdate: (e) => onChange(snap(clamp(startValue.current + e.translationY / PX_PER_ML))),
  });

  const ticks = [];
  for (let i = Math.ceil(top * 10); i <= Math.floor((top + H / PX_PER_ML) * 10); i++) {
    const ml = i / 10;
    const major = i % 10 === 0;
    const half = i % 5 === 0;
    ticks.push(
      <Line key={i} x1={60} x2={60 + (major ? 46 : half ? 32 : 20)} y1={y(ml)} y2={y(ml)} stroke={palette.ink700} strokeWidth={major ? 1.6 : 1} />,
    );
    if (major) ticks.push(<T key={`t${i}`} x={52} y={y(ml) + 5} fontSize={15} fontWeight="700" fill={palette.ink900} textAnchor="end">{ml.toFixed(0)}</T>);
  }

  const meniscusDepth = 0.12 * PX_PER_ML; // les bords remontent le long du verre
  const yv = y(vPoured);

  return (
    <View style={{ gap: spacing.md, alignItems: 'center' }}>
      <GestureDetector gesture={pan}>
        <View style={styles.frame} accessibilityRole="adjustable" accessibilityLabel={`Trait de visée sur ${value.toFixed(2)} millilitres`}>
          <Svg width={W} height={H}>
            <Rect x={58} y={0} width={110} height={H} fill="#F6FBFE" />
            <Path d={`M58,${yv - meniscusDepth} Q113,${yv + meniscusDepth * 0.95} 168,${yv - meniscusDepth} L168,${H} L58,${H} Z`} fill="#BFE0F7" />
            <Path d={`M58,${yv - meniscusDepth} Q113,${yv + meniscusDepth * 0.95} 168,${yv - meniscusDepth}`} stroke={palette.sky600} strokeWidth={1.6} fill="none" />
            {ticks}
            <Line x1={58} x2={58} y1={0} y2={H} stroke={palette.sky600} strokeWidth={2} />
            <Line x1={168} x2={168} y1={0} y2={H} stroke={palette.sky600} strokeWidth={2} />
            {/* Trait de visée */}
            <Line x1={20} x2={W - 6} y1={y(value)} y2={y(value)} stroke={palette.orange600} strokeWidth={2} strokeDasharray="6 3" />
            <Rect x={W - 46} y={y(value) - 12} width={42} height={24} rx={12} fill={palette.orange400} />
            <T x={W - 25} y={y(value) + 4} fontSize={11} fontWeight="700" fill="#fff" textAnchor="middle">≡</T>
          </Svg>
        </View>
      </GestureDetector>
      <View style={styles.row}>
        <Button label="− 0,05" size="sm" variant="secondary" onPress={() => onChange(snap(clamp(value - 0.05)))} />
        <View style={styles.value}>
          <AppText variant="title">{value.toFixed(2).replace('.', ',')}</AppText>
          <AppText variant="caption" color="textSecondary">mL</AppText>
        </View>
        <Button label="+ 0,05" size="sm" variant="secondary" onPress={() => onChange(snap(clamp(value + 0.05)))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  value: { alignItems: 'center', minWidth: 90 },
});

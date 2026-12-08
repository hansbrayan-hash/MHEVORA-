import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedReaction, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { AppText } from '@/components/ui';
import { colors, palette, radius, shadows, spacing } from '@/theme';
import { flowRate, DROPWISE_MAX_FLOW } from '../science/apparatus';

const KNOB = 44;

type Level = 'ferme' | 'goutte' | 'rapide';
const LEVEL_LABEL: Record<Level, string> = { ferme: 'Robinet fermé', goutte: 'Goutte à goutte', rapide: 'Écoulement rapide' };

function levelOf(opening: number): Level {
  'worklet';
  if (opening < 0.02) return 'ferme';
  const flow = 0.6 * opening * opening; // = flowRate (dupliqué ici car exécuté sur le thread UI)
  return flow <= 0.1 ? 'goutte' : 'rapide';
}

interface StopcockControlProps {
  /** Ouverture partagée avec l'intégrateur de débit (0 → 1). */
  opening: SharedValue<number>;
  disabled?: boolean;
  onLevelChange?: (opening: number) => void;
}

/**
 * Robinet de burette : l'élève fait glisser la clé vers la droite pour ouvrir.
 * Le geste est traité sur le thread UI (fluide), l'état pédagogique sur le thread JS.
 */
export function StopcockControl({ opening, disabled, onLevelChange }: StopcockControlProps) {
  const [width, setWidth] = useState(0);
  const [level, setLevel] = useState<Level>('ferme');
  const travel = useSharedValue(1);
  const start = useSharedValue(0);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setWidth(w);
    travel.value = Math.max(1, w - KNOB);
  };

  const pan = usePanGesture({
    enabled: !disabled,
    minDistance: 2,
    onBegin: () => {
      'worklet';
      start.value = opening.value;
    },
    onUpdate: (e) => {
      'worklet';
      opening.value = Math.min(1, Math.max(0, start.value + e.translationX / travel.value));
    },
  });

  const closeTap = useTapGesture({
    enabled: !disabled,
    onActivate: () => {
      'worklet';
      opening.value = withTiming(0, { duration: 160 });
    },
  });

  useAnimatedReaction(
    () => levelOf(opening.value),
    (next, prev) => {
      if (next !== prev) scheduleOnRN(setLevel, next);
    },
  );
  useAnimatedReaction(
    () => Math.round(opening.value * 50) / 50,
    (v, prev) => {
      if (v !== prev && onLevelChange) scheduleOnRN(onLevelChange, v);
    },
  );

  const knobStyle = useAnimatedStyle(() => ({ transform: [{ translateX: opening.value * travel.value }, { rotate: `${-90 + 90 * opening.value}deg` }] }));
  const fillStyle = useAnimatedStyle(() => ({ width: KNOB + opening.value * travel.value }));

  const tint = level === 'rapide' ? palette.orange600 : level === 'goutte' ? colors.success : colors.textSecondary;

  return (
    <View style={{ gap: spacing.sm, opacity: disabled ? 0.55 : 1 }}>
      <View style={styles.labels}>
        <AppText variant="caption" color="textSecondary">Fermé</AppText>
        <AppText variant="bodyStrong" tint={tint}>{LEVEL_LABEL[level]}</AppText>
        <AppText variant="caption" color="textSecondary">Ouvert</AppText>
      </View>
      <View style={styles.track} onLayout={onLayout} accessibilityRole="adjustable" accessibilityLabel="Robinet de la burette" accessibilityValue={{ text: LEVEL_LABEL[level] }}>
        <View style={styles.zones}>
          <View style={{ flex: Math.sqrt(DROPWISE_MAX_FLOW / 0.6), backgroundColor: colors.successSoft }} />
          <View style={{ flex: 1 - Math.sqrt(DROPWISE_MAX_FLOW / 0.6), backgroundColor: palette.orange50 }} />
        </View>
        <Animated.View style={[styles.fill, fillStyle]} />
        {width > 0 && (
          <GestureDetector gesture={pan}>
            <Animated.View style={[styles.knob, knobStyle]} hitSlop={12}>
              <View style={styles.key} />
            </Animated.View>
          </GestureDetector>
        )}
      </View>
      <GestureDetector gesture={closeTap}>
        <View style={styles.closeBtn} accessibilityRole="button" accessibilityLabel="Fermer le robinet">
          <Ionicons name="hand-left-outline" size={16} color={colors.primaryDark} />
          <AppText variant="caption" color="primaryDark" style={{ fontWeight: '700' }} onPress={() => Haptics.selectionAsync().catch(() => {})}>
            Fermer le robinet
          </AppText>
        </View>
      </GestureDetector>
    </View>
  );
}

export { flowRate };

const styles = StyleSheet.create({
  labels: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  track: { height: KNOB, borderRadius: radius.pill, backgroundColor: colors.surfaceMuted, overflow: 'visible', justifyContent: 'center' },
  zones: { ...StyleSheet.absoluteFill, flexDirection: 'row', borderRadius: radius.pill, overflow: 'hidden' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: radius.pill, backgroundColor: 'rgba(67,169,234,0.18)' },
  knob: { position: 'absolute', left: 0, width: KNOB, height: KNOB, borderRadius: KNOB / 2, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', ...shadows.medium },
  key: { width: 8, height: 30, borderRadius: 4, backgroundColor: palette.orange400 },
  closeBtn: { flexDirection: 'row', alignSelf: 'center', alignItems: 'center', gap: spacing.xs, paddingVertical: spacing.xs, paddingHorizontal: spacing.md, borderRadius: radius.pill, backgroundColor: colors.primarySoft },
});

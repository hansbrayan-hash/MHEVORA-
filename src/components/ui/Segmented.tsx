import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { haptic } from '@/motion/haptics';
import { useReduceMotion } from '@/motion/useMotion';
import { colors, motion, radius, spacing } from '@/theme';
import { AppText } from './AppText';

export interface SegmentItem<T extends string> {
  id: T;
  label: string;
  tint?: string;
}

interface Props<T extends string> {
  items: SegmentItem<T>[];
  value: T;
  onChange: (id: T) => void;
  /** Défilement horizontal (beaucoup d'éléments) ou largeur égale. */
  scrollable?: boolean;
}

/** Sélecteur dont le curseur glisse vers l'élément choisi (même ressort que la barre d'onglets). */
export function Segmented<T extends string>({ items, value, onChange, scrollable = false }: Props<T>) {
  const reduced = useReduceMotion();
  const [layouts, setLayouts] = useState<Record<string, { x: number; w: number }>>({});
  const x = useSharedValue(0);
  const w = useSharedValue(0);
  const current = layouts[value];
  const tint = items.find((i) => i.id === value)?.tint ?? colors.primary;

  useEffect(() => {
    if (!current) return;
    if (reduced || w.value === 0) {
      x.value = current.x;
      w.value = current.w;
    } else {
      x.value = withSpring(current.x, motion.spring.glide);
      w.value = withSpring(current.w, motion.spring.glide);
    }
  }, [current, reduced, w, x]);

  const indicator = useAnimatedStyle(() => ({ width: w.value, transform: [{ translateX: x.value }], opacity: w.value ? 1 : 0 }));

  const row = (
    <View style={[styles.row, !scrollable && styles.equal]}>
      <Animated.View pointerEvents="none" style={[styles.indicator, { backgroundColor: tint }, indicator]} />
      {items.map((it) => {
        const active = it.id === value;
        return (
          <Pressable
            key={it.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onLayout={(e: LayoutChangeEvent) => {
              const { x: lx, width } = e.nativeEvent.layout;
              setLayouts((l) => (l[it.id]?.x === lx && l[it.id]?.w === width ? l : { ...l, [it.id]: { x: lx, w: width } }));
            }}
            onPress={() => {
              if (!active) {
                haptic.select();
                onChange(it.id);
              }
            }}
            style={[styles.item, !scrollable && { flex: 1 }]}
          >
            <AppText variant="caption" tint={active ? colors.textOnPrimary : colors.textSecondary} style={styles.label} numberOfLines={1}>
              {it.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );

  return scrollable ? (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={{ paddingHorizontal: spacing.xl }}>
      {row}
    </ScrollView>
  ) : (
    row
  );
}

const styles = StyleSheet.create({
  scroll: { marginHorizontal: -spacing.xl },
  row: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: radius.pill, padding: 4, borderWidth: 1, borderColor: colors.border },
  equal: { alignSelf: 'stretch' },
  indicator: { position: 'absolute', top: 4, bottom: 4, left: 0, borderRadius: radius.pill },
  item: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, alignItems: 'center', justifyContent: 'center' },
  label: { fontWeight: '700' },
});

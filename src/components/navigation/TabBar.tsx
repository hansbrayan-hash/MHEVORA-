import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { AppText } from '@/components/ui/AppText';
import { haptic } from '@/motion/haptics';
import { useReduceMotion } from '@/motion/useMotion';
import { colors, motion, radius, shadows, spacing } from '@/theme';
import { TABS } from './tabs.config';

export const TAB_BAR_HEIGHT = 68;

/**
 * Barre d'onglets flottante : un indicateur unique glisse d'un onglet à l'autre (ressort doux),
 * l'icône active se soulève légèrement. Le mouvement relie visuellement l'ancien et le nouvel écran.
 */
export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const reduced = useReduceMotion();
  const [width, setWidth] = useState(0);
  const routes = state.routes.filter((r) => TABS[r.name]);
  const count = routes.length;
  const activeIndex = Math.max(0, routes.findIndex((r) => r.key === state.routes[state.index].key));
  const x = useSharedValue(0);
  const itemW = count ? (width - spacing.sm * 2) / count : 0;

  useEffect(() => {
    if (!itemW) return;
    const target = activeIndex * itemW;
    x.value = reduced ? withTiming(target, { duration: 0 }) : withSpring(target, motion.spring.glide);
  }, [activeIndex, itemW, reduced, x]);

  const indicator = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
      <View style={styles.bar} onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}>
        {itemW > 0 ? <Animated.View pointerEvents="none" style={[styles.indicator, { width: itemW - 8 }, indicator]} /> : null}
        {routes.map((route, index) => {
          const config = TABS[route.name];
          const focused = index === activeIndex;
          const { options } = descriptors[route.key];
          const onPress = () => {
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              haptic.select();
              navigateToTab(route.key);
            }
          };
          return (
            <TabItem
              key={route.key}
              label={config.label}
              icon={focused ? config.iconActive : config.icon}
              focused={focused}
              onPress={onPress}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? config.label}
            />
          );
        })}
      </View>
    </View>
  );
}

interface TabItemProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  onPress: () => void;
  accessibilityLabel: string;
}

function TabItem({ label, icon, focused, onPress, accessibilityLabel }: TabItemProps) {
  const reduced = useReduceMotion();
  const lift = useSharedValue(focused ? 1 : 0);
  useEffect(() => {
    lift.value = reduced ? (focused ? 1 : 0) : withSpring(focused ? 1 : 0, motion.spring.glide);
  }, [focused, lift, reduced]);
  const iconStyle = useAnimatedStyle(() => ({ transform: [{ translateY: -2 * lift.value }, { scale: 1 + 0.08 * lift.value }] }));

  return (
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityState={{ selected: focused }} accessibilityLabel={accessibilityLabel} style={styles.item}>
      <Animated.View style={iconStyle}>
        <Ionicons name={icon} size={22} color={focused ? colors.primaryDark : colors.textMuted} />
      </Animated.View>
      {/* Inter gras (police chargée, plus étroite que le gras système) ; agrandissement limité à ×1,3 si le téléphone
          utilise une grande taille de police : « Progression » tient alors dans les 77 px d'un onglet à 360 px. */}
      <AppText variant="caption" tint={focused ? colors.primaryDark : colors.textMuted} style={styles.label} numberOfLines={1} maxFontSizeMultiplier={1.3} adjustsFontSizeToFit minimumFontScale={0.9}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: spacing.lg },
  bar: {
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.medium,
  },
  indicator: { position: 'absolute', top: 8, bottom: 8, left: spacing.sm + 4, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 2 },
  label: { fontSize: 11, lineHeight: 15, fontFamily: 'Inter_700Bold', fontWeight: 'normal' },
  // Un peu d'air de chaque côté : le libellé ne touche jamais le bord de l'onglet.
});

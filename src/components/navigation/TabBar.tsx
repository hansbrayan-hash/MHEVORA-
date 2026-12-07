import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AppText } from '@/components/ui/AppText';
import { colors, motion, radius, shadows, spacing } from '@/theme';
import { TABS } from './tabs.config';

export const TAB_BAR_HEIGHT = 68;

/** Barre d'onglets flottante MHÉVORA. */
export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const config = TABS[route.name];
          if (!config) return null;
          const focused = state.index === index;
          const { options } = descriptors[route.key];

          const onPress = () => {
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              Haptics.selectionAsync().catch(() => {});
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
  const anim = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: focused ? 1 : 0, duration: motion.duration.base, easing: motion.easing, useNativeDriver: true }).start();
  }, [anim, focused]);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={accessibilityLabel}
      style={styles.item}
    >
      <Animated.View style={[styles.pill, { opacity: anim, transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }] }]} />
      <Animated.View style={{ transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [0, -1] }) }] }}>
        <Ionicons name={icon} size={22} color={focused ? colors.primaryDark : colors.textMuted} />
      </Animated.View>
      <AppText variant="caption" tint={focused ? colors.primaryDark : colors.textMuted} style={styles.label} numberOfLines={1}>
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
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  pill: {
    position: 'absolute',
    top: 8,
    bottom: 8,
    left: 4,
    right: 4,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
  },
  label: { fontSize: 11, fontWeight: '700' },
});

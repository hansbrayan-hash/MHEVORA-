import type { PropsWithChildren, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotionScrollView } from '@/motion/MotionScrollView';
import { colors, spacing } from '@/theme';
import { TAB_BAR_HEIGHT } from '@/components/navigation/TabBar';
import { AppText } from './AppText';

interface ScreenProps {
  scroll?: boolean;
  header?: ReactNode;
  /** Grand titre d'écran : se compacte en barre fixe pendant le défilement. */
  title?: string;
  subtitle?: string;
  /** Élément à droite du titre (bouton, avatar…). */
  accessory?: ReactNode;
  /** Désactive l'espace réservé à la barre d'onglets (écrans hors onglets). */
  noTabBar?: boolean;
}

/** Conteneur standard d'un écran : fond beige, marges sûres, défilement animé partagé avec les enfants. */
export function Screen({ scroll = true, header, title, subtitle, accessory, noTabBar, children }: PropsWithChildren<ScreenProps>) {
  const insets = useSafeAreaInsets();
  const bottom = insets.bottom + (noTabBar ? 0 : TAB_BAR_HEIGHT) + spacing.xl;

  if (!scroll) {
    return <View style={[styles.root, { paddingTop: insets.top + spacing.md, paddingBottom: bottom }]}>{header}{children}</View>;
  }

  return (
    <View style={styles.root}>
      <MotionScrollView
        contentContainerStyle={{ paddingTop: insets.top + spacing.md, paddingBottom: bottom, paddingHorizontal: spacing.xl }}
        overlay={title ? (y) => <CompactBar y={y} title={title} top={insets.top} /> : undefined}
      >
        {title ? <LargeTitle title={title} subtitle={subtitle} accessory={accessory} /> : null}
        {header}
        {children}
      </MotionScrollView>
    </View>
  );
}

function LargeTitle({ title, subtitle, accessory }: { title: string; subtitle?: string; accessory?: ReactNode }) {
  return (
    <View style={styles.large}>
      <View style={{ flex: 1 }}>
        <AppText variant="display">{title}</AppText>
        {subtitle ? <AppText color="textSecondary" style={{ marginTop: spacing.xs }}>{subtitle}</AppText> : null}
      </View>
      {accessory}
    </View>
  );
}

/** Barre compacte : apparaît quand le grand titre sort de l'écran (lien visuel entre les deux). */
function CompactBar({ y, title, top }: { y: SharedValue<number>; title: string; top: number }) {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(y.value, [30, 70], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateY: interpolate(y.value, [30, 70], [-8, 0], Extrapolation.CLAMP) }],
  }));
  return (
    <Animated.View pointerEvents="none" style={[styles.compact, { paddingTop: top + spacing.sm }, style]}>
      <AppText variant="bodyStrong" align="center">{title}</AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  large: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md, marginBottom: spacing.xl },
  compact: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingBottom: spacing.md,
    backgroundColor: 'rgba(251,248,243,0.96)',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
});

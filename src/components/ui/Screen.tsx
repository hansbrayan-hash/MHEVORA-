import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';
import { TAB_BAR_HEIGHT } from '@/components/navigation/TabBar';

interface ScreenProps {
  scroll?: boolean;
  header?: ReactNode;
}

/** Conteneur standard d'un écran : fond beige, marges sûres, espace pour la barre d'onglets. */
export function Screen({ scroll = true, header, children }: PropsWithChildren<ScreenProps>) {
  const insets = useSafeAreaInsets();
  const bottom = insets.bottom + TAB_BAR_HEIGHT + spacing.xl;

  if (!scroll) {
    return <View style={[styles.root, { paddingTop: insets.top + spacing.md, paddingBottom: bottom }]}>{header}{children}</View>;
  }

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + spacing.md, paddingBottom: bottom, paddingHorizontal: spacing.xl }}
        showsVerticalScrollIndicator={false}
      >
        {header}
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});

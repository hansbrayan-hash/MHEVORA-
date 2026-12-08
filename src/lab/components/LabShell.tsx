import { Ionicons } from '@expo/vector-icons';
import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Chip, PressableScale } from '@/components/ui';
import { colors, palette, radius, spacing } from '@/theme';
import { LAB_MODES, type LabMode } from '../core/types';
import { FeedbackPanel, type FeedbackItem } from './FeedbackPanel';
import { StepProgress } from './StepProgress';

interface LabShellProps {
  title: string;
  mode: LabMode;
  steps: { id: string; title: string }[];
  currentStep: string;
  goal: string;
  hint?: string;
  caption?: string;
  feedback: FeedbackItem[];
  onDismissFeedback: () => void;
  onExit?: () => void;
  footer?: ReactNode;
  scroll?: boolean;
}

/** Cadre commun à toutes les simulations : en-tête, progression, consigne, indice, retours. */
export function LabShell({ title, mode, steps, currentStep, goal, hint, caption, feedback, onDismissFeedback, onExit, footer, scroll = true, children }: PropsWithChildren<LabShellProps>) {
  const insets = useSafeAreaInsets();
  const modeInfo = LAB_MODES.find((m) => m.id === mode)!;
  const Body = scroll ? ScrollView : View;

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.header}>
        <PressableScale onPress={onExit} style={styles.close} accessibilityLabel="Quitter la simulation">
          <Ionicons name="close" size={22} color={colors.text} />
        </PressableScale>
        <View style={{ flex: 1 }}>
          <AppText variant="overline" color="accentDark">MHÉVORA LAB</AppText>
          <AppText variant="subtitle" numberOfLines={1}>{title}</AppText>
        </View>
        <Chip label={modeInfo.label} color={mode === 'practice' ? palette.orange600 : colors.primaryDark} background={mode === 'practice' ? palette.orange100 : colors.primarySoft} />
      </View>

      <View style={styles.progress}>
        <StepProgress steps={steps} current={currentStep} />
      </View>

      <Body key={currentStep} style={{ flex: 1 }} contentContainerStyle={scroll ? { paddingBottom: insets.bottom + 140, paddingHorizontal: spacing.lg } : undefined}>
        <Animated.View key={currentStep} entering={FadeIn.duration(280)} style={[!scroll && { flex: 1, paddingHorizontal: spacing.lg }]}>
          <AppText variant="bodyStrong" style={{ marginBottom: spacing.sm }}>{goal}</AppText>
          {caption ? (
            <View style={[styles.note, { backgroundColor: palette.orange50, borderColor: palette.orange100 }]}>
              <Ionicons name="videocam-outline" size={18} color={palette.orange600} />
              <AppText variant="caption" style={{ flex: 1 }}>{caption}</AppText>
            </View>
          ) : null}
          {hint && mode === 'guided' ? (
            <View style={[styles.note, { backgroundColor: colors.primarySoft, borderColor: palette.sky200 }]}>
              <Ionicons name="bulb-outline" size={18} color={colors.primaryDark} />
              <AppText variant="caption" style={{ flex: 1 }}>{hint}</AppText>
            </View>
          ) : null}
          {children}
        </Animated.View>
      </Body>

      {footer ? <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>{footer}</View> : null}
      <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, { bottom: insets.bottom }]}>
        <FeedbackPanel items={feedback} onDismiss={onDismissFeedback} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg },
  close: { width: 40, height: 40, borderRadius: radius.pill, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  progress: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  note: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, marginBottom: spacing.md, alignItems: 'flex-start' },
  footer: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
});

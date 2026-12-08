import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReduceMotion } from '@/motion/useMotion';
import { colors, motion, radius, spacing } from '@/theme';
import { AppText } from './AppText';

interface Props {
  visible: boolean;
  title: string;
  onClose: () => void;
}

/** Feuille qui monte du bas de l'écran (fond qui s'assombrit doucement) ; simple fondu si animations réduites. */
export function Sheet({ visible, title, onClose, children }: PropsWithChildren<Props>) {
  const insets = useSafeAreaInsets();
  const reduced = useReduceMotion();
  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      {visible ? (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.root}>
          <Animated.View entering={FadeIn.duration(motion.duration.base)} exiting={FadeOut.duration(motion.duration.fast)} style={StyleSheet.absoluteFill}>
            <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Fermer" />
          </Animated.View>
          <Animated.View
            entering={reduced ? FadeIn.duration(motion.duration.fast) : SlideInDown.springify().damping(22).stiffness(200)}
            exiting={reduced ? FadeOut.duration(motion.duration.fast) : SlideOutDown.duration(motion.duration.base)}
            style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}
          >
            <View style={styles.handle} />
            <AppText variant="subtitle" style={{ marginBottom: spacing.md }}>{title}</AppText>
            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              {children}
            </ScrollView>
          </Animated.View>
        </KeyboardAvoidingView>
      ) : null}
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { flex: 1, backgroundColor: 'rgba(19,36,58,0.35)' },
  sheet: { backgroundColor: colors.surface, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, paddingHorizontal: spacing.xl, paddingTop: spacing.md, maxHeight: '88%' },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: spacing.md },
});

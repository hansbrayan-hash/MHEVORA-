import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet } from 'react-native';
import { AppText, PressableScale, Screen } from '@/components/ui';
import { AskPanel } from '@/features/subject/AskPanel';
import { colors, spacing } from '@/theme';

/** Question sans matière choisie : MHÉVORA identifie la matière, ou demande à l'élève de la confirmer. */
export default function QuestionRoute() {
  return (
    <Screen noTabBar title="Poser une question" subtitle="Texte, photo d’un exercice ou du brouillon, PDF, épreuve complète.">
      <PressableScale onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={styles.back} accessibilityLabel="Retour">
        <Ionicons name="chevron-back" size={20} color={colors.text} />
        <AppText variant="caption">Retour</AppText>
      </PressableScale>
      <AskPanel hint={null} />
    </Screen>
  );
}

const styles = StyleSheet.create({ back: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start', paddingVertical: spacing.sm, marginBottom: spacing.md } });

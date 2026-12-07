import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Chip } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { palette, radius, spacing } from '@/theme';
import type { DailyChallenge } from '@/types/education';

/** Défi guidé : l'élève cherche la méthode, l'app l'accompagne pas à pas (pas de réponse directe). */
export function DailyChallengeCard({ challenge, onStart }: { challenge: DailyChallenge; onStart?: () => void }) {
  const subject = SUBJECTS[challenge.subjectId];
  return (
    <LinearGradient colors={[palette.orange50, palette.beige100]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.icon}>
          <Ionicons name="trophy" size={20} color={palette.orange600} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="subtitle">{challenge.title}</AppText>
          <AppText variant="caption" color="textSecondary">{subject.name}</AppText>
        </View>
        <Chip label={`+${challenge.xpReward} XP`} color={palette.orange600} background={palette.white} />
      </View>
      <AppText color="textSecondary" style={{ marginTop: spacing.md }}>{challenge.description}</AppText>
      <Button label="Relever le défi" variant="accent" icon="arrow-forward" style={{ marginTop: spacing.lg, alignSelf: 'flex-start' }} onPress={onStart} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, padding: spacing.lg, borderWidth: 1, borderColor: palette.orange100 },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: { width: 42, height: 42, borderRadius: radius.md, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center' },
});

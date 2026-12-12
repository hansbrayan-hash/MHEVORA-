import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { AppText, PressableScale } from '@/components/ui';
import { colors, palette, radius, shadows, spacing } from '@/theme';
import type { Student } from '@/types/education';
import { getGreeting } from '@/utils/format';

/**
 * En-tête (sans fausse notification ; badge « Démo » tant qu'aucun vrai compte élève n'existe).
 * Phase 1 : l'anneau de pourcentage autour de l'avatar est retiré. Un taux de bonnes réponses collé à l'identité
 * de l'élève se lisait comme un « niveau » personnel, ce qu'il n'est pas ; ce taux reste affiché, avec sa légende,
 * dans l'onglet Progression. L'avatar garde la même taille (cercle neutre).
 */
export function HomeHeader({ student, onAvatar, isDemo = false }: { student: Student; onAvatar?: () => void; isDemo?: boolean }) {
  const seriesLabel = student.series === 'TI' ? 'TI/E' : student.series;
  return (
    <View style={styles.row}>
      <PressableScale onPress={onAvatar} accessibilityLabel="Ouvrir mon profil">
        <View style={styles.frame}>
          <View style={styles.avatar}>
            <AppText variant="bodyStrong" color="primaryDark">{student.firstName.charAt(0)}{student.lastName.charAt(0)}</AppText>
          </View>
        </View>
      </PressableScale>
      <View style={{ flex: 1 }}>
        <AppText variant="caption" color="textSecondary">{student.classLevel} {seriesLabel} · {getGreeting()}</AppText>
        <AppText variant="title">{student.firstName}</AppText>
      </View>
      {isDemo ? (
        <PressableScale style={styles.demo} onPress={onAvatar} accessibilityLabel="Compte de démonstration : voir le profil">
          <Ionicons name="flask-outline" size={14} color={palette.orange600} />
          <AppText variant="caption" tint={palette.orange600} style={{ fontWeight: '700' }}>Démo</AppText>
        </PressableScale>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.xl },
  frame: { width: 54, height: 54, borderRadius: radius.pill, borderWidth: 4, borderColor: palette.beige200, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 44, height: 44, borderRadius: radius.pill, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  iconBtn: { width: 44, height: 44, borderRadius: radius.pill, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', ...shadows.soft },
  demo: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill, backgroundColor: palette.orange50, borderWidth: 1, borderColor: palette.orange100 },
  dot: { position: 'absolute', top: 11, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent, borderWidth: 1.5, borderColor: colors.surface },
});

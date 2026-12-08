import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText, Card, FadeInView, IconBadge, PressableScale, Screen, SectionHeader } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { listLessons } from '@/content';
import { listSimulations } from '@/lab';
import { mockStudent } from '@/data/mock/home';
import { LibrarySection } from '@/features/library/LibrarySection';
import { colors, spacing } from '@/theme';

export function LearnScreen() {
  const lessons = listLessons();
  const sims = listSimulations();
  return (
    <Screen>
      <AppText variant="display">Apprendre</AppText>
      <AppText color="textSecondary" style={{ marginBottom: spacing.xl }}>Cours, simulations et exercices pratiques.</AppText>

      <SectionHeader title="Cours disponibles" />
      <View style={{ gap: spacing.md }}>
        {lessons.map((l, i) => {
          const s = SUBJECTS[l.subjectId];
          const labs = l.blocks.filter((b) => b.type === 'lab').length;
          return (
            <FadeInView key={l.id} delay={i * 60}>
              <PressableScale onPress={() => router.push({ pathname: '/lecon/[id]', params: { id: l.id } })} accessibilityLabel={l.title}>
                <Card style={styles.row}>
                  <IconBadge name={s.icon} color={s.tint} background={s.tintSoft} size={48} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="caption" color="textSecondary">{s.shortName} · {l.chapter}</AppText>
                    <AppText variant="bodyStrong">{l.title}</AppText>
                    <AppText variant="caption" color="primaryDark">≈ {l.minutes} min · {labs} activité(s) LAB</AppText>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
                </Card>
              </PressableScale>
            </FadeInView>
          );
        })}
      </View>

      <View style={{ marginTop: spacing.xxl }}>
        <SectionHeader title="MHÉVORA LAB" />
        <View style={{ gap: spacing.md }}>
          {sims.map((sim) => (
            <PressableScale key={sim.id} onPress={() => router.push({ pathname: '/lab/[id]', params: { id: sim.id } })} accessibilityLabel={sim.title}>
              <Card variant="outline" style={styles.row}>
                <IconBadge name={sim.icon} color={colors.accentDark} background={colors.accentSoft} size={48} />
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyStrong">{sim.title}</AppText>
                  <AppText variant="caption" color="textSecondary">{sim.curriculum.notion}</AppText>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
              </Card>
            </PressableScale>
          ))}
        </View>
      </View>

      <View style={{ marginTop: spacing.xxl }}>
        <LibrarySection title={`Bibliothèque · ${mockStudent.classLevel} ${mockStudent.series}`} filter={{ classLevel: mockStudent.classLevel, series: mockStudent.series }} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});

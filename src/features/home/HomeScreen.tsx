import { router } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppText, FadeInView, Screen, SectionHeader } from '@/components/ui';
import { useHomeData } from '@/hooks/useHomeData';
import { colors, motion, spacing } from '@/theme';
import { ContinueLearningCard } from './components/ContinueLearningCard';
import { DailyChallengeCard } from './components/DailyChallengeCard';
import { HomeHeader } from './components/HomeHeader';
import { SubjectGrid } from './components/SubjectGrid';
import { TipCard } from './components/TipCard';
import { WeeklyGoalCard } from './components/WeeklyGoalCard';

export function HomeScreen() {
  const { data, loading, error } = useHomeData();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }
  if (error || !data) {
    return (
      <View style={styles.center}>
        <AppText color="textSecondary">Impossible de charger l’accueil.</AppText>
      </View>
    );
  }

  const step = (i: number) => i * motion.stagger;
  const goLearn = () => router.navigate('/apprendre');

  return (
    <Screen>
      <FadeInView delay={step(0)}>
        <HomeHeader student={data.student} />
      </FadeInView>

      <FadeInView delay={step(1)}>
        <WeeklyGoalCard student={data.student} />
      </FadeInView>

      <FadeInView delay={step(2)} style={styles.section}>
        <SectionHeader title="Continuer" />
        <ContinueLearningCard lesson={data.continueLesson} onContinue={goLearn} />
      </FadeInView>

      <FadeInView delay={step(3)} style={styles.section}>
        <DailyChallengeCard challenge={data.dailyChallenge} onStart={goLearn} />
      </FadeInView>

      <FadeInView delay={step(4)} style={styles.section}>
        <SectionHeader title="Mes matières" actionLabel="Tout voir" onAction={goLearn} />
        <SubjectGrid items={data.subjectProgress} onSelect={goLearn} />
      </FadeInView>

      <FadeInView delay={step(5)} style={styles.section}>
        <TipCard title={data.tip.title} body={data.tip.body} />
      </FadeInView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xxl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});

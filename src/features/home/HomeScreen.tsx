import { router } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppText, Screen, SectionHeader } from '@/components/ui';
import { currentStreak, lastDays, minutesThisWeek, overallMastery } from '@/features/progress/model';
import { useHomeData } from '@/hooks/useHomeData';
import { Reveal, ScrollReveal, usePreferences } from '@/motion';
import { useProgress } from '@/services/progressService';
import { colors, spacing } from '@/theme';
import { ContinueLearningCard } from './components/ContinueLearningCard';
import { DailyChallengeCard } from './components/DailyChallengeCard';
import { HomeHeader } from './components/HomeHeader';
import { SubjectGrid } from './components/SubjectGrid';
import { TipCard } from './components/TipCard';
import { WeeklyGoalCard } from './components/WeeklyGoalCard';

/**
 * Accueil : ce qui compte aujourd'hui, du plus important au moins urgent.
 * Mouvement : les éléments visibles entrent en cascade, les suivants se révèlent au défilement.
 */
export function HomeScreen() {
  const { data, loading, error } = useHomeData();
  const progress = useProgress();
  const prefs = usePreferences();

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

  const goLearn = () => router.navigate('/apprendre');
  const last7 = lastDays(progress.days, progress.today, 7);

  return (
    <Screen>
      <Reveal index={0}>
        <HomeHeader student={data.student} mastery={overallMastery(progress.mastery)} onAvatar={() => router.navigate('/profil')} />
      </Reveal>

      <Reveal index={1} scale>
        <WeeklyGoalCard
          minutesThisWeek={minutesThisWeek(progress.days, progress.today)}
          goalMinutes={prefs.weeklyGoalMinutes}
          streak={currentStreak(progress.days, progress.today)}
          studiedToday={last7[6].minutes > 0}
          last7={last7}
        />
      </Reveal>

      <Reveal index={2} style={styles.section}>
        <SectionHeader title="Continuer" />
        <ContinueLearningCard lesson={data.continueLesson} onContinue={goLearn} />
      </Reveal>

      <ScrollReveal style={styles.section}>
        <DailyChallengeCard challenge={data.dailyChallenge} onStart={goLearn} />
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <SectionHeader title="Mes matières" actionLabel="Ma progression" onAction={() => router.navigate('/progression')} />
        <SubjectGrid items={data.subjectProgress} onSelect={goLearn} />
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <TipCard title={data.tip.title} body={data.tip.body} />
      </ScrollReveal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xxl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});

import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Screen, SectionHeader } from '@/components/ui';
import { QUIZZES } from '@/content/practice';
import { mockTip } from '@/data/mock/home';
import { currentStreak, lastDays, minutesThisWeek } from '@/features/progress/model';
import { Reveal, ScrollReveal, usePreferences } from '@/motion';
import { useProgress } from '@/services/progressService';
import { useStudentProfile } from '@/services/studentProfile';
import { spacing } from '@/theme';
import { MIN_EVALUATIONS_FOR_RATE } from '@/tracking/stats';
import { suggestQuiz } from '@/tracking/suggest';
import { HomeHeader } from './components/HomeHeader';
import { ResumeCard, StudentSubjectGrid, SuggestionCard } from './components/RealHomeCards';
import { TipCard } from './components/TipCard';
import { WeeklyGoalCard } from './components/WeeklyGoalCard';

/**
 * Accueil : ce qui compte aujourd'hui, du plus important au moins urgent.
 * Toutes les données viennent du journal d'activités de l'élève (tracking) : reprise, suggestion du jour,
 * matières et objectif hebdomadaire. Seul le conseil de méthode est un contenu éditorial fixe.
 * Mouvement : les éléments visibles entrent en cascade, les suivants se révèlent au défilement.
 */
export function HomeScreen() {
  const profile = useStudentProfile();
  const progress = useProgress();
  const prefs = usePreferences();
  const { stats, activities, today } = progress;
  const day = today.toDateString();
  const suggestion = useMemo(() => suggestQuiz(activities, QUIZZES, profile.subjects, today), [activities, profile.subjects, day]);
  const last7 = lastDays(progress.days, today, 7);

  return (
    <Screen>
      <Reveal index={0}>
        <HomeHeader student={profile.student} isDemo={profile.isDemo} mastery={stats.goodAnswers.rate ?? 0} onAvatar={() => router.navigate('/profil')} />
      </Reveal>

      <Reveal index={1} scale>
        <WeeklyGoalCard
          minutesThisWeek={minutesThisWeek(progress.days, today)}
          goalMinutes={prefs.weeklyGoalMinutes}
          streak={currentStreak(progress.days, today)}
          studiedToday={last7[6].minutes > 0}
          last7={last7}
        />
      </Reveal>

      <Reveal index={2} style={styles.section}>
        <SectionHeader title="Continuer" />
        <ResumeCard activity={stats.resumable[0]} />
      </Reveal>

      <ScrollReveal style={styles.section}>
        <SuggestionCard suggestion={suggestion} />
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <SectionHeader title={`Mes matières · ${profile.classLabel}`} actionLabel="Ma progression" onAction={() => router.navigate('/progression')} />
        <StudentSubjectGrid items={stats.bySubject} />
        <AppText variant="caption" color="textMuted" style={styles.note}>
          % = bonnes réponses, affiché à partir de {MIN_EVALUATIONS_FOR_RATE} évaluations. Ce n’est pas une preuve de maîtrise : seules les compétences confirmées le sont.
        </AppText>
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <TipCard title={mockTip.title} body={mockTip.body} />
      </ScrollReveal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xxl },
  note: { marginTop: spacing.md },
});

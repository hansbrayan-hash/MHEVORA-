import { AppText, EmptyState, Screen } from '@/components/ui';

export default function ProgressionScreen() {
  return (
    <Screen>
      <AppText variant="display">Progression</AppText>
      <EmptyState icon="stats-chart-outline" title="Bientôt disponible" description="Suis ta maîtrise par matière et tes progrès semaine après semaine." />
    </Screen>
  );
}

import { AppText, EmptyState, Screen } from '@/components/ui';

export default function ApprendreScreen() {
  return (
    <Screen>
      <AppText variant="display">Apprendre</AppText>
      <EmptyState icon="book-outline" title="Bientôt disponible" description="Tes cours, chapitres et exercices guidés arrivent bientôt ici." />
    </Screen>
  );
}

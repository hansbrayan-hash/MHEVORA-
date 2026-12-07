import { AppText, EmptyState, Screen } from '@/components/ui';

export default function ProfilScreen() {
  return (
    <Screen>
      <AppText variant="display">Profil</AppText>
      <EmptyState icon="person-outline" title="Bientôt disponible" description="Ta classe, ta série et tes préférences d’apprentissage." />
    </Screen>
  );
}

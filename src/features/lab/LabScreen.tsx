import { router } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Button, Card, EmptyState, IconBadge } from '@/components/ui';
import { getSimulation, LAB_MODES, type AttemptReport, type LabMode } from '@/lab';
import { saveReport } from '@/lab/core/progressStore';
import { activityFromLabReport } from '@/tracking/integrations';
import { recordActivity } from '@/tracking/store';
import { colors, spacing } from '@/theme';

const isMode = (m: unknown): m is LabMode => m === 'demo' || m === 'guided' || m === 'practice';

/** Hôte générique : affiche n'importe quelle simulation enregistrée, dans le mode demandé. */
export function LabScreen({ id, mode }: { id: string; mode?: string }) {
  const insets = useSafeAreaInsets();
  const sim = getSimulation(id);
  // Temps passé hors de l'application (écran éteint, autre appli) : exclu du temps de travail enregistré.
  const away = useRef({ total: 0, since: null as number | null });
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      const a = away.current;
      if (state === 'active' && a.since !== null) {
        a.total += Date.now() - a.since;
        a.since = null;
      } else if (state !== 'active' && a.since === null) a.since = Date.now();
    });
    return () => sub.remove();
  }, []);
  const exit = useCallback(() => (router.canGoBack() ? router.back() : router.replace('/')), []);
  const onComplete = useCallback(
    (r: AttemptReport) => {
      saveReport(r);
      // Journal pédagogique unique : l'essai alimente l'historique, les statistiques et les compétences.
      if (sim) {
        recordActivity(activityFromLabReport(r, sim, away.current.total));
        away.current.total = 0;
      }
    },
    [sim],
  );

  if (!sim) return <EmptyState icon="flask-outline" title="Simulation introuvable" description="Cette simulation n’est pas disponible." />;

  if (sim.renderer === '3d') {
    return <EmptyState icon="cube-outline" title="Bientôt en 3D" description="Cette simulation nécessite le moteur 3D, qui sera ajouté dans une prochaine version." />;
  }

  if (isMode(mode) && sim.modes.includes(mode)) {
    const Sim = sim.Component;
    return <Sim key={mode} mode={mode} onExit={exit} onComplete={onComplete} />;
  }

  // Sans mode précisé : choix du mode.
  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.xl }]}>
      <AppText variant="overline" color="accentDark">MHÉVORA LAB</AppText>
      <AppText variant="display">{sim.title}</AppText>
      <AppText color="textSecondary">{sim.subtitle}</AppText>
      <View style={{ gap: spacing.md, marginTop: spacing.lg }}>
        {LAB_MODES.filter((m) => sim.modes.includes(m.id)).map((m) => (
          <Card key={m.id} style={styles.mode}>
            <IconBadge name={m.icon} color={colors.primaryDark} background={colors.primarySoft} />
            <View style={{ flex: 1 }}>
              <AppText variant="bodyStrong">{m.label}</AppText>
              <AppText variant="caption" color="textSecondary">{m.description}</AppText>
            </View>
            <Button label="Lancer" size="sm" onPress={() => router.setParams({ mode: m.id })} />
          </Card>
        ))}
      </View>
      <Button label="Retour" variant="ghost" onPress={exit} style={{ marginTop: spacing.lg }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.xl, gap: spacing.sm },
  mode: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});

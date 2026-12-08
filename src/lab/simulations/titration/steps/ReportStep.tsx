import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Card } from '@/components/ui';
import { colors, palette, radius, spacing } from '@/theme';
import { ScoreRing } from '../../../components';
import type { AttemptReport } from '../../../core/types';
import { equivalenceVolume } from '../science/chemistry';
import { fmt } from '../rules';
import { TitrationCurve } from '../graphics/TitrationCurve';
import type { StepProps } from './types';

export function ReportStep({ state, report, onRestart, onExit }: StepProps & { report: AttemptReport; onRestart: () => void; onExit?: () => void }) {
  const ve = equivalenceVolume(state.system);
  const isDemo = state.mode === 'demo';
  return (
    <View style={{ gap: spacing.lg }}>
      {!isDemo && (
        <Card style={styles.scoreCard}>
          <ScoreRing score={report.score} />
          <View style={{ flex: 1, gap: spacing.xs }}>
            <AppText variant="subtitle">{report.score >= 80 ? 'Excellente manipulation !' : report.score >= 50 ? 'Bonne base, à consolider' : 'Recommence pour progresser'}</AppText>
            <AppText variant="caption" color="textSecondary">
              {report.mistakes.length === 0 ? 'Aucune erreur détectée.' : `${report.mistakes.length} erreur(s) détectée(s).`}
            </AppText>
          </View>
        </Card>
      )}

      <Card style={{ gap: spacing.md }}>
        <AppText variant="subtitle">Résultats</AppText>
        <Row label="Volume équivalent théorique" value={`${fmt(ve, 2)} mL`} />
        <Row label="Ton volume lu" value={state.reading !== null ? `${fmt(state.reading, 2)} mL` : '—'} />
        <Row label="Concentration réelle de l’acide" value={`${fmt(state.system.ca, 3)} mol/L`} />
        <Row label="Ta concentration" value={state.ca !== null ? `${fmt(state.ca, 4)} mol/L` : '—'} />
        <TitrationCurve system={state.system} vStop={state.vStop} />
        <View style={styles.legend}>
          <Dot color={colors.success} label="Équivalence (pH = 7)" />
          <Dot color={palette.orange400} label="Ton arrêt" />
        </View>
      </Card>

      {!isDemo && (
        <Card style={{ gap: spacing.sm }}>
          <AppText variant="subtitle">Compétences</AppText>
          {report.competencies.map((c) => (
            <View key={c.id} style={styles.comp}>
              <Ionicons name={c.mastered ? 'checkmark-circle' : 'alert-circle'} size={20} color={c.mastered ? colors.success : palette.orange600} />
              <AppText variant="caption" style={{ flex: 1 }}>{c.label}</AppText>
            </View>
          ))}
        </Card>
      )}

      {!isDemo && report.mistakes.length > 0 && (
        <Card style={{ gap: spacing.md }}>
          <AppText variant="subtitle">Tes erreurs, expliquées</AppText>
          {groupMistakes(report.mistakes).map(({ m, count }) => (
            <View key={m.code} style={styles.mistake}>
              <AppText variant="bodyStrong" tint={m.severity === 'minor' ? palette.orange600 : colors.danger}>
                {m.title}
                {count > 1 ? ` (×${count})` : ''}
              </AppText>
              <AppText variant="caption" color="textSecondary">{m.explanation}</AppText>
            </View>
          ))}
        </Card>
      )}

      <Button label="Recommencer avec un nouvel échantillon" icon="refresh" onPress={onRestart} />
      {onExit ? <Button label="Terminer" variant="secondary" onPress={onExit} /> : null}
    </View>
  );
}

/** Regroupe les erreurs identiques (même code) pour un bilan lisible. */
function groupMistakes(list: AttemptReport['mistakes']) {
  const map = new Map<string, { m: AttemptReport['mistakes'][number]; count: number }>();
  for (const m of list) {
    const g = map.get(m.code);
    if (g) g.count++;
    else map.set(m.code, { m, count: 1 });
  }
  return [...map.values()];
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>{label}</AppText>
      <AppText variant="bodyStrong">{value}</AppText>
    </View>
  );
}

function Dot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.dot}>
      <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
      <AppText variant="caption" color="textSecondary">{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  scoreCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  legend: { flexDirection: 'row', gap: spacing.lg },
  dot: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  comp: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  mistake: { gap: 2, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surfaceMuted },
});

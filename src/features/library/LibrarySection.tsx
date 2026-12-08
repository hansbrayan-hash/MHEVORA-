import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Linking, StyleSheet, View } from 'react-native';
import { AppText, Card, Chip, IconBadge, PressableScale, SectionHeader } from '@/components/ui';
import { useLibrary } from '@/hooks/useLibrary';
import { DOC_TYPE_LABEL, documentFileUrl, type LibraryFilter } from '@/services/libraryService';
import { colors, spacing } from '@/theme';

interface Props {
  title?: string;
  filter: LibraryFilter;
  /** Nombre maximal de documents affichés. */
  limit?: number;
}

/**
 * Documents de la bibliothèque liés à un contexte (classe, matière, notion).
 * N'affiche que des documents validés ; la provenance est toujours indiquée.
 */
export function LibrarySection({ title = 'Bibliothèque', filter, limit = 6 }: Props) {
  const state = useLibrary(filter);
  return (
    <View style={{ gap: spacing.md }}>
      <SectionHeader title={title} />
      {state.status === 'unconfigured' ? (
        <Card variant="outline" style={styles.row}>
          <IconBadge name="library-outline" color={colors.primaryDark} background={colors.primarySoft} size={44} />
          <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>Bientôt : épreuves et documents vérifiés par l’équipe MHÉVORA.</AppText>
        </Card>
      ) : state.status === 'loading' ? (
        <ActivityIndicator color={colors.primary} />
      ) : state.status === 'error' ? (
        <AppText variant="caption" color="textSecondary">{state.message}</AppText>
      ) : state.documents.length === 0 ? (
        <AppText variant="caption" color="textSecondary">Aucun document validé pour l’instant.</AppText>
      ) : (
        state.documents.slice(0, limit).map((d) => (
          <PressableScale key={d.id} onPress={() => Linking.openURL(documentFileUrl(d.id))} accessibilityLabel={`Ouvrir ${d.title}`}>
            <Card style={styles.row}>
              <IconBadge name="document-text-outline" color={colors.accentDark} background={colors.accentSoft} size={44} />
              <View style={{ flex: 1, gap: 2 }}>
                <AppText variant="bodyStrong" numberOfLines={2}>{d.title}</AppText>
                <View style={styles.chips}>
                  {d.metadata.docType ? <Chip label={DOC_TYPE_LABEL[d.metadata.docType] ?? d.metadata.docType} /> : null}
                  {d.metadata.hasCorrection ? <Chip label="Corrigé" /> : null}
                </View>
                <AppText variant="caption" color="textSecondary">{d.official ? 'Source officielle' : `Source : ${d.source.domain} (non officielle)`}</AppText>
              </View>
              <Ionicons name="open-outline" size={20} color={colors.textMuted} />
            </Card>
          </PressableScale>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  chips: { flexDirection: 'row', gap: spacing.xs, flexWrap: 'wrap' },
});

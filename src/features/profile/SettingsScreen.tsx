import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ESection, EText } from '@/components/editorial';
import { AppText, Card, PressableScale, Toggle } from '@/components/ui';
import { BackLink, EditorialScroll, Pad } from '@/features/progress/blocks';
import { setPreferences, usePreferences, WEEKLY_GOAL_CHOICES, type MotionPreference } from '@/motion';
import { API_URL } from '@/services/libraryService';
import { useIdentity } from '@/tracking/identity';
import { useSyncState } from '@/tracking/store';
import { colors, ink, palette, spacing } from '@/theme';
import { formatMinutes } from '@/utils/format';

/**
 * Réglages : préférences de l'application et état de la sauvegarde.
 * Déplacés tels quels depuis l'ancien Profil (même comportement), pour que le Profil ne montre que l'identité.
 */
export function SettingsScreen() {
  const prefs = usePreferences();
  const device = useIdentity();
  const sync = useSyncState();
  const insets = useSafeAreaInsets();
  return (
    <EditorialScroll noTabBar>
      <Pad style={{ paddingTop: insets.top + 6 }}>
        <BackLink label="Profil" fallback="/profil" />
        <EText variant="overline" style={{ marginTop: 22 }}>Profil</EText>
        <EText variant="display" style={{ fontSize: 36, lineHeight: 40, marginTop: 10 }} accessibilityRole="header">Réglages</EText>

        <ESection title="Préférences" intro="Enregistrées sur ce téléphone uniquement (elles ne sont pas envoyées au serveur).">
          <Card style={{ gap: spacing.xl, marginTop: spacing.sm }}>
            <View style={{ gap: spacing.sm }}>
              <PrefLabel icon="flag-outline" title="Objectif hebdomadaire" text="Utilisé par l’accueil (« Ta semaine »)." />
              <Choices items={WEEKLY_GOAL_CHOICES.map((m) => ({ id: String(m), label: formatMinutes(m) }))} value={String(prefs.weeklyGoalMinutes)} onChange={(v) => setPreferences({ weeklyGoalMinutes: Number(v) })} label="Objectif hebdomadaire" />
            </View>
            <View style={{ gap: spacing.sm }}>
              <PrefLabel icon="sparkles-outline" title="Animations" text={prefs.motion === 'system' ? 'Suit le réglage d’accessibilité du téléphone.' : prefs.motion === 'reduced' ? 'Mouvements réduits : fondus courts uniquement.' : 'Toutes les animations, même si le téléphone demande de les réduire.'} />
              <Choices<MotionPreference> items={[{ id: 'system', label: 'Comme le téléphone' }, { id: 'reduced', label: 'Réduites' }, { id: 'full', label: 'Complètes' }]} value={prefs.motion} onChange={(m) => setPreferences({ motion: m })} label="Animations" />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
              <PrefLabel icon="phone-portrait-outline" title="Vibrations au toucher" text="Retour discret quand tu touches un bouton." />
              <Toggle value={prefs.haptics} onChange={(v) => setPreferences({ haptics: v })} label="Vibrations au toucher" />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
              <PrefLabel icon="notifications-outline" title="Rappels quotidiens" text="Préférence enregistrée ; les notifications arriveront dans une prochaine version." />
              <Toggle value={prefs.reminders} onChange={(v) => setPreferences({ reminders: v })} label="Rappels quotidiens" />
            </View>
          </Card>
        </ESection>

        <ESection title="Compte">
          <Card variant="outline" style={{ gap: spacing.lg, marginTop: spacing.sm }}>
            <PrefLabel icon="flask-outline" title="Compte de démonstration" text="Aucune connexion élève n’existe encore : l’identité affichée est fictive. Ton travail, lui, est réel et enregistré sur ce téléphone." />
            <PrefLabel icon={!API_URL || sync.failed ? 'cloud-offline-outline' : device.token ? 'cloud-done-outline' : 'cloud-upload-outline'} title="Sauvegarde du journal" text={syncText(!!API_URL, !!device.token, sync)} />
          </Card>
        </ESection>
      </Pad>
    </EditorialScroll>
  );
}

function syncText(configured: boolean, registered: boolean, sync: ReturnType<typeof useSyncState>) {
  if (!configured) return 'Serveur MHÉVORA non configuré dans cette version : tes activités restent sur ce téléphone.';
  if (!registered) return 'Ce téléphone n’est pas encore inscrit auprès du serveur : tes activités sont gardées ici et seront envoyées dès que la connexion sera possible.';
  const pending = sync.pending ? `${sync.pending} activité${sync.pending > 1 ? 's' : ''} en attente d’envoi. ` : 'Tout est sauvegardé. ';
  const last = sync.lastSyncAt ? `Dernière synchronisation : ${new Date(sync.lastSyncAt).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}.` : 'Pas encore synchronisé.';
  return `${sync.failed ? 'Serveur injoignable pour le moment, nouvel essai automatique. ' : ''}${pending}${last} Sur le serveur, ce journal n’est lisible qu’avec la clé secrète de ce téléphone.`;
}

function PrefLabel({ icon, title, text }: { icon: keyof typeof Ionicons.glyphMap; title: string; text: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md, flex: 1 }}>
      <Ionicons name={icon} size={20} color={colors.primaryDark} style={{ marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="caption" color="textSecondary">{text}</AppText>
      </View>
    </View>
  );
}

/** Choix unique en pastilles qui passent à la ligne : aucun libellé n'est jamais coupé. */
function Choices<T extends string>({ items, value, onChange, label }: { items: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {items.map((it) => {
        const on = it.id === value;
        return (
          <PressableScale key={it.id} onPress={() => onChange(it.id)} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={it.label}
            style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: on ? ink.text : palette.beige100 }}>
            <EText variant="rowTitle" tint={on ? palette.white : ink.body} style={{ fontSize: 14, lineHeight: 19 }}>{it.label}</EText>
          </PressableScale>
        );
      })}
    </View>
  );
}

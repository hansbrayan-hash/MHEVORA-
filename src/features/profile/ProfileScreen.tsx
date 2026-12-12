import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Extrapolation, FadeInDown, interpolate, LinearTransition, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RegularityGrid } from '@/components/charts/RegularityGrid';
import { TAB_BAR_HEIGHT } from '@/components/navigation/TabBar';
import { AppText, Card, Chip, PressableScale, SectionHeader, Segmented, Toggle } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { currentStreak, groupByDay, minutesThisWeek, regularityGrid, regularityRate, type ActivityEvent } from '@/features/progress/model';
import { AnimatedNumber, MotionScrollView, Reveal, ScrollReveal, setPreferences, useReduceMotion, usePreferences, WEEKLY_GOAL_CHOICES, type MotionPreference } from '@/motion';
import { CORRECTABLE_FIELDS, useCorrectionRequests, type CorrectableField } from '@/services/accountService';
import { useProgress } from '@/services/progressService';
import { useStudentProfile } from '@/services/studentProfile';
import { API_URL } from '@/services/libraryService';
import { useIdentity } from '@/tracking/identity';
import { useSyncState } from '@/tracking/store';
import { useScrollContext } from '@/motion/MotionScrollView';
import { colors, motion, palette, radius, shadows, spacing } from '@/theme';
import { durationLabel, formatMinutes } from '@/utils/format';
import { CorrectionSheet } from './CorrectionSheet';
import { PROFILE_HEADER_HEIGHT, ProfileHeader } from './ProfileHeader';

const KIND_ICON: Record<ActivityEvent['kind'], keyof typeof Ionicons.glyphMap> = { lesson: 'book-outline', lab: 'flask-outline', challenge: 'trophy-outline', exercise: 'create-outline', question: 'chatbubble-ellipses-outline', document: 'document-attach-outline', correction: 'checkmark-done-outline', flashcards: 'albums-outline', quiz: 'help-circle-outline' };

export function ProfileScreen() {
  const profile = useStudentProfile();
  const student = profile.student;
  const device = useIdentity();
  const sync = useSyncState();
  const insets = useSafeAreaInsets();
  const data = useProgress();
  const prefs = usePreferences();
  const reduced = useReduceMotion();
  const requests = useCorrectionRequests();
  const [sheet, setSheet] = useState<{ open: boolean; field?: CorrectableField }>({ open: false });
  const [showAll, setShowAll] = useState(false);

  const total = data.stats.minutes;
  const activeDays30 = Math.round(regularityRate(data.days, data.today, 30) * 30);
  const week = minutesThisWeek(data.days, data.today);
  const streak = currentStreak(data.days, data.today);
  const acquired = data.competencies.filter((c) => c.acquired);
  const groups = groupByDay(data.events, data.today);
  const visibleGroups = showAll ? groups : groups.slice(0, 2);

  const identity: { field: CorrectableField | 'schoolYear'; value: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { field: 'lastName', value: student.lastName, icon: 'person-outline' },
    { field: 'firstName', value: student.firstName, icon: 'person-outline' },
    { field: 'classLevel', value: student.classLevel, icon: 'school-outline' },
    { field: 'series', value: student.series === 'TI' ? 'TI/E' : student.series, icon: 'git-branch-outline' },
    { field: 'school', value: student.school, icon: 'business-outline' },
    { field: 'educationSystem', value: student.educationSystem, icon: 'flag-outline' },
    { field: 'schoolYear', value: student.schoolYear, icon: 'calendar-outline' },
  ];

  return (
    <View style={styles.root}>
      <MotionScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + TAB_BAR_HEIGHT + spacing.xxl }}
        overlay={(y) => <CompactName y={y} top={insets.top} name={`${student.firstName} ${student.lastName}`} />}
      >
        <HeaderWithScroll student={student} top={insets.top} activities={data.stats.activities} distinct={data.stats.distinct} isDemo={profile.isDemo} />

        <View style={styles.body}>
          <Reveal index={3} style={styles.stats}>
            <StatTile icon="time-outline" tint={colors.primaryDark} bg={colors.primarySoft} label="Temps total">
              <AnimatedNumber value={total} format="minutes" variant="subtitle" delay={400} />
            </StatTile>
            <StatTile icon="today-outline" tint={palette.sky600} bg={palette.sky50} label="Cette semaine">
              <AnimatedNumber value={week} format="minutes" variant="subtitle" delay={450} />
            </StatTile>
            <StatTile icon="flame" tint={palette.orange600} bg={palette.orange50} label="Série en cours">
              <AnimatedNumber value={streak} suffix={streak > 1 ? ' jours' : ' jour'} variant="subtitle" delay={500} />
            </StatTile>
            <StatTile icon="ribbon-outline" tint={colors.success} bg={colors.successSoft} label="Compétences confirmées">
              <AnimatedNumber value={acquired.length} suffix={` / ${data.competencies.length}`} variant="subtitle" delay={550} />
            </StatTile>
          </Reveal>

          <ScrollReveal style={styles.section}>
            <SectionHeader title="Régularité" />
            <Card style={{ gap: spacing.md }}>
              <AppText variant="caption" color="textSecondary">
                {activeDays30} jour{activeDays30 > 1 ? 's' : ''} actif{activeDays30 > 1 ? 's' : ''} sur les 30 derniers · objectif {formatMinutes(prefs.weeklyGoalMinutes)} par semaine
              </AppText>
              <RegularityGrid grid={regularityGrid(data.days, data.today, 12)} cell={15} />
            </Card>
          </ScrollReveal>

          <ScrollReveal style={styles.section}>
            <SectionHeader title="Compétences confirmées" />
            {!acquired.length ? (
              <AppText variant="caption" color="textSecondary">
                Aucune compétence confirmée pour l’instant. Une compétence est confirmée après plusieurs réussites autonomes, dans des situations différentes : continue à t’entraîner, rien n’est compté comme un échec tant que tu ne l’as pas travaillée.
              </AppText>
            ) : null}
            <View style={styles.chips}>
              {acquired.map((c, i) => (
                <Reveal key={c.id} index={i} from="none" scale>
                  <View style={[styles.skill, { borderColor: SUBJECTS[c.subjectId].tintSoft }]}>
                    <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                    <AppText variant="caption" style={{ fontWeight: '600' }}>{c.label}</AppText>
                  </View>
                </Reveal>
              ))}
            </View>
          </ScrollReveal>

          <ScrollReveal style={styles.section}>
            <SectionHeader title="Historique" actionLabel={groups.length > 2 ? (showAll ? 'Réduire' : 'Tout voir') : undefined} onAction={() => setShowAll((s) => !s)} />
            {!groups.length ? (
              <AppText variant="caption" color="textSecondary">Ton historique commencera avec ta première activité : une question, un cours, un questionnaire ou une simulation.</AppText>
            ) : null}
            <Animated.View layout={reduced ? undefined : LinearTransition.duration(motion.duration.base)} style={{ gap: spacing.lg }}>
              {visibleGroups.map((g, gi) => (
                <Animated.View key={g.label} entering={reduced || gi < 2 ? undefined : FadeInDown.duration(motion.duration.base)} style={{ gap: spacing.sm }}>
                  <AppText variant="overline" color="textSecondary">{g.label}</AppText>
                  {g.events.map((e) => {
                    const s = SUBJECTS[e.subjectId];
                    return (
                      <View key={e.id} style={styles.event}>
                        <View style={[styles.eventIcon, { backgroundColor: s.tintSoft }]}>
                          <Ionicons name={KIND_ICON[e.kind]} size={18} color={s.tint} />
                        </View>
                        <View style={{ flex: 1 }}>
                          <AppText variant="bodyStrong" numberOfLines={2}>{e.title}</AppText>
                          <AppText variant="caption" color="textSecondary">
                            {s.shortName} · {e.detail}{e.minutes !== undefined ? ` · ${durationLabel(e.minutes)}${(e.attempts ?? 1) > 1 ? ' au total' : ''}` : ''}{(e.attempts ?? 1) > 1 ? ` · ${e.attempts} tentatives` : ''} · {new Date(e.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </AppText>
                        </View>
                        {e.score !== undefined ? <Chip label={`${e.score}/100`} color={e.score >= 75 ? colors.success : palette.orange600} background={e.score >= 75 ? colors.successSoft : palette.orange50} /> : null}
                      </View>
                    );
                  })}
                </Animated.View>
              ))}
            </Animated.View>
          </ScrollReveal>

          <ScrollReveal style={styles.section}>
            <SectionHeader title="Informations scolaires" />
            {profile.isDemo ? (
              <View style={styles.demoNote}>
                <Ionicons name="flask-outline" size={16} color={palette.orange600} />
                <AppText variant="caption" style={{ flex: 1 }}>
                  Compte de démonstration : ce nom et cet établissement sont fictifs. La classe ({profile.classLabel}) détermine tes matières. Les vrais comptes élèves, vérifiés par l’établissement, ne sont pas encore ouverts.
                </AppText>
              </View>
            ) : null}
            <Card style={{ gap: 0, paddingVertical: spacing.sm }}>
              {identity.map((it, i) => (
                <View key={it.field} style={[styles.idRow, i < identity.length - 1 && styles.idBorder]}>
                  <Ionicons name={it.icon} size={18} color={colors.textMuted} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="caption" color="textSecondary">{it.field === 'schoolYear' ? 'Année scolaire' : CORRECTABLE_FIELDS[it.field]}</AppText>
                    <AppText variant="bodyStrong">{it.value}</AppText>
                  </View>
                  <Ionicons name="lock-closed" size={14} color={colors.textMuted} accessibilityLabel="Non modifiable" />
                </View>
              ))}
            </Card>
            <AppText variant="caption" color="textSecondary" style={{ marginVertical: spacing.md }}>
              {profile.isDemo ? 'Ces informations ne se modifient pas depuis l’application. Avec un vrai compte, une erreur se signale par une demande que l’administration vérifie.' : 'Ces informations sont vérifiées et ne peuvent pas être modifiées depuis l’application. Une erreur ? Fais une demande : l’administration la vérifiera.'}
            </AppText>
            <PressableScale onPress={() => setSheet({ open: true })} style={styles.correctBtn} accessibilityLabel="Demander une correction">
              <Ionicons name="create-outline" size={18} color={colors.primaryDark} />
              <AppText variant="bodyStrong" color="primaryDark">Demander une correction</AppText>
            </PressableScale>
            {requests.length ? (
              <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
                {requests.slice(0, 3).map((r) => (
                  <View key={r.id} style={styles.request}>
                    <Ionicons name={r.delivery === 'sent' ? 'hourglass-outline' : 'cloud-offline-outline'} size={16} color={r.delivery === 'sent' ? colors.primaryDark : palette.orange600} />
                    <AppText variant="caption" style={{ flex: 1 }}>
                      {CORRECTABLE_FIELDS[r.field]} → {r.requestedValue}
                    </AppText>
                    <AppText variant="caption" color="textSecondary">{r.delivery === 'sent' ? 'En attente de validation' : 'Envoi en attente'}</AppText>
                  </View>
                ))}
              </View>
            ) : null}
          </ScrollReveal>

          <ScrollReveal style={styles.section}>
            <SectionHeader title="Préférences" />
            <AppText variant="caption" color="textSecondary" style={{ marginBottom: spacing.md }}>Enregistrées sur ce téléphone uniquement (elles ne sont pas envoyées au serveur).</AppText>
            <Card style={{ gap: spacing.xl }}>
              <View style={{ gap: spacing.sm }}>
                <PrefLabel icon="sparkles-outline" title="Animations" text={prefs.motion === 'system' ? 'Suit le réglage d’accessibilité du téléphone.' : prefs.motion === 'reduced' ? 'Mouvements réduits : fondus courts uniquement.' : 'Toutes les animations, même si le téléphone demande de les réduire.'} />
                <Segmented<MotionPreference>
                  items={[{ id: 'system', label: 'Téléphone' }, { id: 'reduced', label: 'Réduites' }, { id: 'full', label: 'Complètes' }]}
                  value={prefs.motion}
                  onChange={(m) => setPreferences({ motion: m })}
                />
              </View>
              <View style={styles.prefRow}>
                <PrefLabel icon="phone-portrait-outline" title="Vibrations au toucher" text="Retour discret quand tu touches un bouton." />
                <Toggle value={prefs.haptics} onChange={(v) => setPreferences({ haptics: v })} label="Vibrations au toucher" />
              </View>
              <View style={{ gap: spacing.sm }}>
                <PrefLabel icon="flag-outline" title="Objectif hebdomadaire" text="Utilisé par l’accueil et la progression." />
                <Segmented
                  items={WEEKLY_GOAL_CHOICES.map((m) => ({ id: String(m), label: formatMinutes(m) }))}
                  value={String(prefs.weeklyGoalMinutes)}
                  onChange={(v) => setPreferences({ weeklyGoalMinutes: Number(v) })}
                />
              </View>
              <View style={styles.prefRow}>
                <PrefLabel icon="notifications-outline" title="Rappels quotidiens" text="Préférence enregistrée ; les notifications arriveront dans une prochaine version." />
                <Toggle value={prefs.reminders} onChange={(v) => setPreferences({ reminders: v })} label="Rappels quotidiens" />
              </View>
            </Card>
          </ScrollReveal>

          <ScrollReveal style={styles.section}>
            <SectionHeader title="Compte" />
            <Card variant="outline" style={{ gap: spacing.lg }}>
              <PrefLabel icon="flask-outline" title="Compte de démonstration" text="Aucune connexion élève n’existe encore : l’identité affichée est fictive. Ton travail, lui, est réel et enregistré sur ce téléphone." />
              <PrefLabel
                icon={!API_URL ? 'cloud-offline-outline' : sync.failed ? 'cloud-offline-outline' : device.token ? 'cloud-done-outline' : 'cloud-upload-outline'}
                title="Sauvegarde du journal"
                text={syncText(!!API_URL, !!device.token, sync)}
              />
            </Card>
          </ScrollReveal>
        </View>
      </MotionScrollView>

      <CorrectionSheet visible={sheet.open} onClose={() => setSheet({ open: false })} student={student} initialField={sheet.field} />
    </View>
  );
}

/** L'en-tête a besoin de la position de défilement : lue via le contexte du MotionScrollView. */
function HeaderWithScroll(props: { student: ReturnType<typeof useStudentProfile>['student']; top: number; activities: number; distinct: number; isDemo: boolean }) {
  return <ScrollAware render={(y) => <ProfileHeader {...props} y={y} />} />;
}

function ScrollAware({ render }: { render: (y: SharedValue<number>) => React.ReactNode }) {
  const ctx = useScrollContext();
  return ctx ? <>{render(ctx.y)}</> : null;
}

function CompactName({ y, top, name }: { y: SharedValue<number>; top: number; name: string }) {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(y.value, [PROFILE_HEADER_HEIGHT - 140, PROFILE_HEADER_HEIGHT - 80], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateY: interpolate(y.value, [PROFILE_HEADER_HEIGHT - 140, PROFILE_HEADER_HEIGHT - 80], [-10, 0], Extrapolation.CLAMP) }],
  }));
  return (
    <Animated.View pointerEvents="none" style={[styles.compact, { paddingTop: top + spacing.sm }, style]}>
      <AppText variant="bodyStrong" align="center">{name}</AppText>
    </Animated.View>
  );
}

function syncText(configured: boolean, registered: boolean, sync: ReturnType<typeof useSyncState>) {
  if (!configured) return 'Serveur MHÉVORA non configuré dans cette version : tes activités restent sur ce téléphone.';
  if (!registered) return 'Ce téléphone n’est pas encore inscrit auprès du serveur : tes activités sont gardées ici et seront envoyées dès que la connexion sera possible.';
  const pending = sync.pending ? `${sync.pending} activité${sync.pending > 1 ? 's' : ''} en attente d’envoi. ` : 'Tout est sauvegardé. ';
  const last = sync.lastSyncAt ? `Dernière synchronisation : ${new Date(sync.lastSyncAt).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}.` : 'Pas encore synchronisé.';
  return `${sync.failed ? 'Serveur injoignable pour le moment, nouvel essai automatique. ' : ''}${pending}${last} Sur le serveur, ce journal n’est lisible qu’avec la clé secrète de ce téléphone.`;
}

function StatTile({ icon, tint, bg, label, children }: { icon: keyof typeof Ionicons.glyphMap; tint: string; bg: string; label: string; children: React.ReactNode }) {
  return (
    <View style={styles.tile}>
      <View style={[styles.tileIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={18} color={tint} />
      </View>
      {children}
      <AppText variant="caption" color="textSecondary">{label}</AppText>
    </View>
  );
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

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  body: { paddingHorizontal: spacing.xl, marginTop: -spacing.md },
  section: { marginTop: spacing.xxl },
  stats: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.md },
  tile: { width: '48.3%', backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.xs, ...shadows.soft },
  tileIcon: { width: 34, height: 34, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  skill: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, backgroundColor: colors.surface, borderWidth: 1.5, borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  event: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, ...shadows.soft },
  eventIcon: { width: 38, height: 38, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  idRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  idBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  correctBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.primarySoft, borderRadius: radius.pill, paddingVertical: spacing.md },
  request: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: palette.beige100, borderRadius: radius.md, padding: spacing.md },
  demoNote: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, backgroundColor: palette.orange50, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md, borderWidth: 1, borderColor: palette.orange100 },
  prefRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  compact: { position: 'absolute', top: 0, left: 0, right: 0, paddingBottom: spacing.md, backgroundColor: 'rgba(251,248,243,0.97)', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
});

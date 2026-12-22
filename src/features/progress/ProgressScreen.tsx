import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { Disclosure, Em, ERow, ESection, EText } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { SUBJECTS, subjectDisplayName } from '@/constants/curriculum';
import { TERMINALE_C } from '@/constants/subjects';
import { weekSummaryText, weekView } from '@/features/home/homeModel';
import { Reveal, ScrollReveal, usePreferences } from '@/motion';
import { useProgress } from '@/services/progressService';
import { editorial, ink, palette } from '@/theme';
import { ACTIVITY_KIND_LABEL, type Activity } from '@/tracking/types';
import type { SubjectId } from '@/types/education';
import { durationLabel } from '@/utils/format';
import { EditorialScroll, JournalTeaser, Pad, PAD, RegularitySection } from './blocks';
import { chapterCoverage, type Coverage } from './coverage';
import { MAX_POINTS_PER_DAY, pointsSummary } from './points';

/**
 * Progression (décision 1) : une page courte.
 *  1. le résumé de la semaine, mot pour mot celui de l'Accueil ;
 *  2. les 11 matières, chacune avec un cercle : chapitres travaillés / chapitres du plan (avancement, pas maîtrise) ;
 *  3. la régularité sur 12 semaines, avec les points ;
 *  4. l'accès à Mon journal.
 * La maîtrise, les compétences et le détail restent dans le Bilan de chaque matière ; les chiffres détaillés dans Mon journal.
 * L'ancienne page est conservée dans ProgressScreenPhase2.tsx.
 */
const nb = (s: string) => s.replace(/ (h|min)\b/g, ' $1');
const fr = (s: string) => s.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ');
const pts = (n: number) => `${n} ${n > 1 ? 'points' : 'point'}`;

export function ProgressScreen() {
  const { stats, activities, today, days } = useProgress();
  const prefs = usePreferences();
  const insets = useSafeAreaInsets();
  const date = today.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const summary = weekSummaryText(weekView(days, today), prefs.weeklyGoalMinutes, today, (m) => nb(durationLabel(m)));
  const coverage = TERMINALE_C.map((id) => chapterCoverage(id, stats.chapters));
  const points = pointsSummary(days, activities, today);

  return (
    <EditorialScroll>
      <LinearGradient colors={[palette.sky50, palette.sky50, ink.paper]} locations={[0, 0.55, 1]} style={{ paddingTop: insets.top + 18, paddingBottom: 8 }}>
        <Pad>
          <Reveal index={0}>
            <EText variant="overline">Progression · {date}</EText>
            <Text style={[editorial.display, { marginTop: 14 }]} accessibilityRole="header">
              Ta <Em>progression</Em>
            </Text>
            <EText variant="lead" style={{ marginTop: 14 }}>{fr(summary)}</EText>
          </Reveal>
        </Pad>
      </LinearGradient>

      {stats.pendingClassification.length ? (
        <Pad>
          <ESection title="À ranger dans une matière" intro="MHÉVORA n’a pas pu identifier la matière avec certitude : confirme-la pour que ces activités comptent dans une matière.">
            {stats.pendingClassification.map((a, i) => (
              <ERow key={a.id} title={a.title} dot={palette.orange600} meta={`${ACTIVITY_KIND_LABEL[a.kind]} · matière à confirmer`} onPress={() => openActivity(a)} last={i === stats.pendingClassification.length - 1} />
            ))}
          </ESection>
        </Pad>
      ) : null}

      <ScrollReveal>
        <Pad>
          <ESection title="Mes matières" intro="Chaque cercle montre les chapitres déjà travaillés sur ceux du programme. Touche une matière pour voir tous ses chapitres et ce que tu maîtrises.">
            <SubjectCircles items={coverage} />
          </ESection>
        </Pad>
      </ScrollReveal>

      <ScrollReveal>
        <Pad>
          <RegularitySection days={stats.days} today={today}>
            <View style={styles.points}>
              <View style={styles.pointsHead}>
                <Text style={[editorial.figure, { color: palette.sky800 }]}>{pts(points.total)}</Text>
                <EText variant="meta" style={{ flexShrink: 1, textAlign: 'right' }}>{points.thisWeek ? `dont ${pts(points.thisWeek)} cette semaine` : 'aucun cette semaine'}</EText>
              </View>
              <Disclosure title="Comment sont comptés les points ?" last>
                <Rule text="1 point par journée active : une activité terminée, une réponse évaluée ou au moins 1 minute de travail suivi." />
                <Rule text="+1 point bonus si tu termines ce jour-là une activité : cours, exercice, questionnaire, flashcards, simulation ou correction, avec au moins 1 minute de travail ou une réponse évaluée." />
                <Rule text={`${MAX_POINTS_PER_DAY} points au maximum par jour : refaire la même activité n’en rapporte pas davantage.`} />
                <Rule text="Les couleurs du calendrier montrent ton temps de travail, pas tes points." />
              </Disclosure>
            </View>
          </RegularitySection>
        </Pad>
      </ScrollReveal>

      <JournalTeaser />
    </EditorialScroll>
  );
}

const openActivity = (a: Activity) => router.push({ pathname: '/activite/[id]', params: { id: a.id } });
/** Cercle d'une matière → liste complète de ses chapitres (le Bilan reste accessible depuis cette page). */
const openBilan = (id: SubjectId) => router.push({ pathname: '/suivi/[matiere]', params: { matiere: id } });

function Rule({ text }: { text: string }) {
  return (
    <View style={styles.rule}>
      <Text style={styles.ruleDot}>•</Text>
      <EText variant="body" style={{ flex: 1, fontSize: 14, lineHeight: 21 }}>{fr(text)}</EText>
    </View>
  );
}

/** Grille de cercles : 3 par ligne sur un téléphone, nom complet de la matière (2 lignes si besoin). */
function SubjectCircles({ items }: { items: Coverage[] }) {
  const { width } = useWindowDimensions();
  const inner = Math.min(width, 520) - 2 * PAD;
  const perRow = inner >= 440 ? 4 : 3;
  const col = Math.floor(inner / perRow);
  return (
    <View style={styles.grid}>
      {items.map((c) => <SubjectCircle key={c.subjectId} c={c} width={col} />)}
    </View>
  );
}

const SIZE = 68;
const STROKE = 6;

function SubjectCircle({ c, width }: { c: Coverage; width: number }) {
  const s = SUBJECTS[c.subjectId];
  const name = subjectDisplayName(c.subjectId);
  const r = (SIZE - STROKE) / 2;
  const len = 2 * Math.PI * r;
  const started = c.worked > 0;
  const label = `${name} : ${c.worked} ${c.worked > 1 ? 'chapitres travaillés' : 'chapitre travaillé'} sur ${c.total}. Voir ses chapitres.`;
  return (
    <PressableScale onPress={() => openBilan(c.subjectId)} accessibilityLabel={label} pressedScale={0.96} style={[styles.cell, { width }]}>
      <View style={{ width: SIZE, height: SIZE }}>
        <Svg width={SIZE} height={SIZE}>
          <Circle cx={SIZE / 2} cy={SIZE / 2} r={r} stroke={palette.beige100} strokeWidth={STROKE} fill="none" />
          {started ? (
            <Circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={r}
              stroke={s.tint}
              strokeWidth={STROKE}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${c.ratio * len} ${len}`}
              transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            />
          ) : null}
        </Svg>
        <View style={styles.center} pointerEvents="none">
          <Text style={[styles.count, { color: started ? ink.text : ink.faint }]} maxFontSizeMultiplier={1.2}>
            {c.worked}<Text style={styles.total}>/{c.total}</Text>
          </Text>
        </View>
      </View>
      {/* « Mathématiques » mesure 94 px pour une colonne de 106 px à 360 px : agrandissement limité à ×1,1 pour ne jamais couper un mot. */}
      <Text style={styles.name} numberOfLines={2} maxFontSizeMultiplier={1.1}>{name}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16, rowGap: 22 },
  cell: { alignItems: 'center' },
  center: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  count: { fontFamily: 'Inter_700Bold', fontSize: 17, lineHeight: 22, fontVariant: ['tabular-nums'] },
  total: { fontFamily: 'Inter_500Medium', fontSize: 12.5, color: ink.meta },
  name: { marginTop: 8, fontFamily: 'Inter_600SemiBold', fontSize: 12.5, lineHeight: 16, color: ink.text, textAlign: 'center' },
  points: { marginTop: 22, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(19,36,58,0.14)', paddingTop: 14 },
  pointsHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 4 },
  rule: { flexDirection: 'row', gap: 8, marginTop: 8 },
  ruleDot: { fontFamily: 'Inter_700Bold', fontSize: 14, lineHeight: 21, color: palette.sky600 },
});

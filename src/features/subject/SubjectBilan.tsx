import { router } from 'expo-router';
import { View } from 'react-native';
import { ERow, ESection, EText, FactStrip } from '@/components/editorial';
import { SUBJECTS } from '@/constants/curriculum';
import { CompetencySection, ChapterList, DetailDisclosures } from '@/features/progress/blocks';
import { ScrollReveal } from '@/motion';
import { palette } from '@/theme';
import { activityCountText } from '@/tracking/attempts';
import { MIN_EVALUATIONS_FOR_RATE, type Stats } from '@/tracking/stats';
import type { SubjectId } from '@/types/education';
import { formatMinutes } from '@/utils/format';

/**
 * Bilan d'une matière (onglet « Bilan », identifiant `progression`) : mêmes calculs que Progression,
 * limités à la matière. Le détail s'ouvre à la demande ; le journal complet de la matière est un écran à part.
 */
export function SubjectBilan({ subjectId, stats }: { subjectId: SubjectId; stats: Stats }) {
  const subject = SUBJECTS[subjectId];
  const g = stats.goodAnswers;
  if (!stats.activities) {
    return (
      <View style={{ paddingTop: 26 }}>
        <EText variant="body">Ton bilan de {subject.name.toLowerCase()} se construira au fil de ton travail : questionnaires, flashcards, simulations et questions posées ici.</EText>
        <View style={{ marginTop: 30 }}>
          <DetailDisclosures stats={stats} showSubject={false} tint={subject.tint} />
        </View>
      </View>
    );
  }
  const minutes = formatMinutes(stats.minutes).split(' ');
  const exact = stats.minutes > 0 && stats.minutes < 0.5;
  return (
    <View>
      <FactStrip
        style={{ marginTop: 26, borderTopWidth: 0 }}
        items={[
          g.rate === null
            ? { value: '—', label: `bonnes réponses : ${g.total}/${MIN_EVALUATIONS_FOR_RATE} évaluations` }
            : { value: `${Math.round(g.rate * 100)}`, unit: '%', label: `bonnes réponses (${g.correct}\u00a0sur\u00a0${g.total})` },
          { value: `${stats.distinct}`, label: activityCountText(stats.distinct, stats.activities, true).replace(/^\d+\s/, '').replace(/ (\d+) /, ' $1\u00a0') },
          exact ? { value: '< 1', unit: 'min', label: 'de travail' } : { value: minutes[0], unit: minutes.slice(1).join(' '), label: 'de travail' },
        ]}
      />

      <ScrollReveal>
        <CompetencySection stats={stats} />
      </ScrollReveal>

      {stats.chapters.length ? (
        <ScrollReveal>
          <ESection title="Chapitres travaillés">
            <ChapterList chapters={stats.chapters} showSubject={false} />
          </ESection>
        </ScrollReveal>
      ) : null}

      <View style={{ marginTop: 30 }}>
        <DetailDisclosures
          stats={{ ...stats, chapters: [] }}
          showSubject={false}
          tint={subject.tint}
          extra={
            <View style={{ borderBottomWidth: 0.5, borderBottomColor: 'rgba(19,36,58,0.14)' }}>
              <ERow
                title={`Journal de ${subject.shortName.toLowerCase()}`}
                light
                last
                onPress={() => router.push({ pathname: '/journal', params: { subjectId } })}
                end={<EText variant="small" style={{ backgroundColor: palette.beige100, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999, overflow: 'hidden' }}>{stats.activities > 1 ? `${stats.activities} tentatives` : '1 tentative'}</EText>}
              />
            </View>
          }
        />
      </View>
    </View>
  );
}

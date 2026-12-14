import { useLocalSearchParams } from 'expo-router';
import { EmptyState } from '@/components/ui';
import { isStudentSubject } from '@/constants/subjects';
import { findChapter } from '@/content/programme';
import { ChapterScreen } from '@/features/learn/ChapterScreen';
import type { SubjectId } from '@/types/education';

/** Un chapitre d'une matière : /chapitre/suites?matiere=maths (les identifiants de chapitre ne sont uniques que dans une matière). */
export default function ChapterRoute() {
  const { id, matiere } = useLocalSearchParams<{ id: string; matiere?: string }>();
  const subjectId = matiere as SubjectId;
  const chapter = isStudentSubject(subjectId) ? findChapter(subjectId, id) : undefined;
  if (!chapter) return <EmptyState icon="alert-circle-outline" title="Chapitre introuvable" description="Ce chapitre n’existe pas dans les matières proposées par MHÉVORA." />;
  return <ChapterScreen key={`${subjectId}:${id}`} subjectId={subjectId} chapterId={chapter.id} />;
}

import { useLocalSearchParams } from 'expo-router';
import { SUBJECTS } from '@/constants/curriculum';
import { ChapterProgressScreen } from '@/features/suivi/ChapterProgressScreen';
import type { SubjectId } from '@/types/education';

export default function ChapterProgressRoute() {
  const { matiere, chapitre } = useLocalSearchParams<{ matiere: string; chapitre: string }>();
  if (!matiere || !(matiere in SUBJECTS) || !chapitre) return null;
  return <ChapterProgressScreen subjectId={matiere as SubjectId} chapterId={chapitre} />;
}

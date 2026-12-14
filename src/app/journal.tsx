import { useLocalSearchParams } from 'expo-router';
import { isStudentSubject } from '@/constants/subjects';
import { JournalScreen } from '@/features/progress/JournalScreen';
import type { SubjectId } from '@/types/education';

/** Mon journal : tout le travail, jour par jour (toutes matières, ou une seule avec `subjectId`). */
export default function JournalRoute() {
  const { subjectId } = useLocalSearchParams<{ subjectId?: string }>();
  return <JournalScreen subjectId={subjectId && isStudentSubject(subjectId as SubjectId) ? (subjectId as SubjectId) : undefined} />;
}

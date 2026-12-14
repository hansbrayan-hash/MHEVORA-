import { useLocalSearchParams } from 'expo-router';
import { SUBJECTS } from '@/constants/curriculum';
import { SubjectProgressScreen } from '@/features/suivi/SubjectProgressScreen';
import type { SubjectId } from '@/types/education';

export default function SubjectProgressRoute() {
  const { matiere } = useLocalSearchParams<{ matiere: string }>();
  if (!matiere || !(matiere in SUBJECTS)) return null;
  return <SubjectProgressScreen subjectId={matiere as SubjectId} />;
}

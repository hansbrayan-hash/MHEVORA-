import { useLocalSearchParams } from 'expo-router';
import { LessonScreen } from '@/features/learn/LessonScreen';

export default function LessonRoute() {
  const { id, section } = useLocalSearchParams<{ id: string; section?: string }>();
  const n = section !== undefined ? Number(section) : NaN;
  return <LessonScreen id={id} section={Number.isInteger(n) && n >= 0 ? n : undefined} />;
}

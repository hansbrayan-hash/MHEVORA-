import { useLocalSearchParams } from 'expo-router';
import { PracticeScreen } from '@/features/practice/PracticeScreen';

export default function PracticeRoute() {
  const { id, resume } = useLocalSearchParams<{ id: string; resume?: string }>();
  return <PracticeScreen key={`${id}-${resume ?? ''}`} id={id} resume={resume} />;
}

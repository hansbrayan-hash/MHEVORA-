import { useLocalSearchParams } from 'expo-router';
import { SeanceScreen } from '@/features/seance/SeanceScreen';

export default function SeanceRoute() {
  const { id, resume } = useLocalSearchParams<{ id: string; resume?: string }>();
  return <SeanceScreen key={`${id}-${resume ?? ''}`} id={id} resume={resume} />;
}

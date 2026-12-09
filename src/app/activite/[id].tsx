import { useLocalSearchParams } from 'expo-router';
import { ActivityScreen } from '@/features/activity/ActivityScreen';

export default function ActivityRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ActivityScreen id={id} />;
}

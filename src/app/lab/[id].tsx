import { useLocalSearchParams } from 'expo-router';
import { LabScreen } from '@/features/lab/LabScreen';

export default function LabRoute() {
  const { id, mode } = useLocalSearchParams<{ id: string; mode?: string }>();
  return <LabScreen id={id} mode={mode} />;
}

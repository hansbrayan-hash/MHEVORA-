import { useLocalSearchParams } from 'expo-router';
import { EmptyState } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { isWorkspaceTab, SubjectWorkspace } from '@/features/subject/SubjectWorkspace';
import type { SubjectId } from '@/types/education';

export default function SubjectRoute() {
  const { id, tab } = useLocalSearchParams<{ id: string; tab?: string }>();
  if (!(id in SUBJECTS)) return <EmptyState icon="alert-circle-outline" title="Matière inconnue" description="Cet espace n’existe pas." />;
  return <SubjectWorkspace key={id} subjectId={id as SubjectId} initialTab={isWorkspaceTab(tab) ? tab : 'apprendre'} />;
}

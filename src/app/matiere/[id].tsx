import { useLocalSearchParams } from 'expo-router';
import { EmptyState } from '@/components/ui';
import { isStudentSubject, STUDENT_CLASS } from '@/constants/subjects';
import { isWorkspaceTab, SubjectWorkspace } from '@/features/subject/SubjectWorkspace';
import type { SubjectId } from '@/types/education';

export default function SubjectRoute() {
  const { id, tab } = useLocalSearchParams<{ id: string; tab?: string }>();
  // Seules les matières de la configuration centrale ont un espace de travail.
  if (!isStudentSubject(id as SubjectId)) return <EmptyState icon="alert-circle-outline" title="Matière indisponible" description={`Cette matière ne fait pas partie des matières de ${STUDENT_CLASS.label} proposées par MHÉVORA.`} />;
  return <SubjectWorkspace key={id} subjectId={id as SubjectId} initialTab={isWorkspaceTab(tab) ? tab : 'apprendre'} />;
}

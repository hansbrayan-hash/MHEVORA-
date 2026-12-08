import type { SubjectId } from '@/types/education';
import type { SimulationDefinition } from './types';

const registry = new Map<string, SimulationDefinition>();

export function registerSimulation(def: SimulationDefinition) {
  registry.set(def.id, def);
}

export function getSimulation(id: string): SimulationDefinition | undefined {
  return registry.get(id);
}

export function listSimulations(filter?: { subjectId?: SubjectId; chapter?: string; notion?: string; competencyId?: string }) {
  return [...registry.values()].filter((s) => {
    const c = s.curriculum;
    if (filter?.subjectId && c.subjectId !== filter.subjectId) return false;
    if (filter?.chapter && c.chapter !== filter.chapter) return false;
    if (filter?.notion && c.notion !== filter.notion) return false;
    if (filter?.competencyId && !c.competencies.some((k) => k.id === filter.competencyId)) return false;
    return true;
  });
}

import { useEffect, useState } from 'react';
import { getActivities, startActivity, type NewActivity } from './store';
import { useActivityTimer } from './useActivityTimer';

const sameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString();

/**
 * Ouvre (ou reprend) l'activité correspondant à un contenu interne (cours, quiz, flashcards…) et mesure son temps.
 * Une activité du même contenu laissée en cours aujourd'hui est reprise au lieu d'en créer une nouvelle (pas de doublon).
 */
export function useTrackedActivity(input: (NewActivity & { refId: string }) | null) {
  const [id, setId] = useState<string | undefined>();
  const key = input ? `${input.kind}:${input.refId}` : null;
  useEffect(() => {
    if (!input) return;
    const open = getActivities().find((a) => !a.deleted && a.kind === input.kind && a.refId === input.refId && a.status !== 'completed' && a.status !== 'abandoned' && sameDay(a.updatedAt, Date.now()));
    setId(open?.id ?? startActivity(input).id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return { id, onInteraction: useActivityTimer(id) };
}

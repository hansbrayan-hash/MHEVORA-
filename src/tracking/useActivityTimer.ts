import { useCallback, useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { activeDelta } from './merge';
import { addActiveTime, getActivity, pauseActivity, updateActivity } from './store';

const TICK_MS = 15_000;

/**
 * Mesure le temps RÉELLEMENT consacré à une activité : seulement quand l'écran est ouvert,
 * l'application au premier plan et l'élève actif (aucune action depuis 5 minutes = pause).
 * À la sortie de l'écran, l'activité non terminée passe « en pause » : elle pourra être reprise.
 * Renvoie une fonction à appeler à chaque action de l'élève (toucher, saisie, défilement).
 */
export function useActivityTimer(activityId: string | undefined, resumeState?: () => Record<string, unknown> | undefined) {
  const lastTick = useRef(Date.now());
  const lastInteraction = useRef(Date.now());
  const foreground = useRef(AppState.currentState === 'active');
  const resumeRef = useRef(resumeState);
  resumeRef.current = resumeState;

  const flush = useCallback(() => {
    if (!activityId) return;
    const now = Date.now();
    if (foreground.current) addActiveTime(activityId, activeDelta(lastTick.current, now, lastInteraction.current));
    lastTick.current = now;
  }, [activityId]);

  useEffect(() => {
    if (!activityId) return;
    lastTick.current = Date.now();
    lastInteraction.current = Date.now();
    if (getActivity(activityId)?.status === 'paused') updateActivity(activityId, { status: 'in_progress' });
    const timer = setInterval(flush, TICK_MS);
    const sub = AppState.addEventListener('change', (s) => {
      flush();
      foreground.current = s === 'active';
      lastTick.current = Date.now();
      if (s !== 'active') pauseActivity(activityId, resumeRef.current?.());
      else if (getActivity(activityId)?.status === 'paused') updateActivity(activityId, { status: 'in_progress' });
    });
    return () => {
      clearInterval(timer);
      sub.remove();
      flush();
      pauseActivity(activityId, resumeRef.current?.());
    };
  }, [activityId, flush]);

  return useCallback(() => {
    // Retour après une absence : le temps d'absence n'est pas compté.
    if (Date.now() - lastInteraction.current > 300_000) lastTick.current = Date.now();
    lastInteraction.current = Date.now();
  }, []);
}

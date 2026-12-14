import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { storageKey } from '@/config/appEnv';

/** Préférences de l'élève, enregistrées sur l'appareil. */
export type MotionPreference = 'system' | 'reduced' | 'full';

export interface Preferences {
  motion: MotionPreference;
  haptics: boolean;
  /** Objectif hebdomadaire d'apprentissage (minutes). */
  weeklyGoalMinutes: number;
  reminders: boolean;
}

export const DEFAULT_PREFERENCES: Preferences = { motion: 'system', haptics: true, weeklyGoalMinutes: 300, reminders: true };
export const WEEKLY_GOAL_CHOICES = [120, 180, 300, 420, 600] as const;

const KEY = storageKey('mhevora.preferences.v1');
let current: Preferences = DEFAULT_PREFERENCES;
const listeners = new Set<() => void>();

/** Réduit-on les animations ? Le choix explicite de l'élève l'emporte sur le réglage du téléphone. */
export function resolveReducedMotion(pref: MotionPreference, systemReduced: boolean): boolean {
  if (pref === 'reduced') return true;
  if (pref === 'full') return false;
  return systemReduced;
}

/** Valide des préférences lues sur l'appareil (données anciennes ou abîmées → valeurs par défaut). */
export function sanitizePreferences(raw: unknown): Preferences {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Preferences>;
  return {
    motion: r.motion === 'reduced' || r.motion === 'full' || r.motion === 'system' ? r.motion : DEFAULT_PREFERENCES.motion,
    haptics: typeof r.haptics === 'boolean' ? r.haptics : DEFAULT_PREFERENCES.haptics,
    weeklyGoalMinutes: (WEEKLY_GOAL_CHOICES as readonly number[]).includes(r.weeklyGoalMinutes as number) ? (r.weeklyGoalMinutes as number) : DEFAULT_PREFERENCES.weeklyGoalMinutes,
    reminders: typeof r.reminders === 'boolean' ? r.reminders : DEFAULT_PREFERENCES.reminders,
  };
}

let loaded = false;
export function loadPreferences() {
  if (loaded) return;
  loaded = true;
  AsyncStorage.getItem(KEY)
    .then((s) => {
      if (!s) return;
      current = sanitizePreferences(JSON.parse(s));
      listeners.forEach((l) => l());
    })
    .catch(() => {});
}

export function getPreferences() {
  return current;
}

export function setPreferences(patch: Partial<Preferences>) {
  current = sanitizePreferences({ ...current, ...patch });
  listeners.forEach((l) => l());
  AsyncStorage.setItem(KEY, JSON.stringify(current)).catch(() => {});
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribe, getPreferences, getPreferences);
}

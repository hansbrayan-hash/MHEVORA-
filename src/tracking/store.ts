import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { IS_DEMO, storageKey } from '@/config/appEnv';
import type { SubjectId } from '@/types/education';
import { mergeActivities, migrateLegacy, newActivityId } from './merge';
import { getIdentity, onIdentityChange } from './identity';
import { pullActivities, pushActivities } from './api';
import type { Activity, Classification } from './types';

/**
 * Journal d'activités de l'élève : sauvegardé sur le téléphone (fonctionne hors ligne)
 * puis synchronisé avec le serveur MHÉVORA dès que possible.
 */
const KEY = storageKey('mhevora.activities.v1');
const META_KEY = storageKey('mhevora.activities.meta.v1');

let activities: Activity[] = [];
let dirty = new Set<string>();
let lastPull: string | null = null;
let loaded = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

let saveTimer: ReturnType<typeof setTimeout> | null = null;
function persist() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    AsyncStorage.multiSet([
      [KEY, JSON.stringify(activities)],
      [META_KEY, JSON.stringify({ dirty: [...dirty], lastPull })],
    ]).catch(() => {});
  }, 400);
}

function commit(next: Activity[], changedIds: string[]) {
  activities = next;
  for (const id of changedIds) dirty.add(id);
  emit();
  setSyncState({});
  persist();
  scheduleSync();
}

let loading: Promise<void> | null = null;
/** Charge le journal enregistré sur le téléphone (une seule fois ; les appels suivants attendent le même chargement). */
export function loadActivities(): Promise<void> {
  return (loading ??= doLoadActivities());
}

async function doLoadActivities() {
  if (loaded) return;
  loaded = true;
  try {
    const [[, raw], [, meta]] = await AsyncStorage.multiGet([KEY, META_KEY]);
    if (raw) activities = mergeActivities(JSON.parse(raw) as Activity[], activities).merged;
    if (meta) {
      const m = JSON.parse(meta) as { dirty: string[]; lastPull: string | null };
      dirty = new Set([...m.dirty, ...dirty]);
      lastPull = m.lastPull;
    }
    emit();
  } catch {
    /* journal illisible : on repart du journal en mémoire, sans rien écraser sur le serveur */
  }
  onIdentityChange(adoptIdentity);
  migrateAll();
  scheduleSync(1500);
}

/** Conversion des anciennes données (ex. matière « PCT ») : rien n'est supprimé, la conversion est synchronisée. */
function migrateAll() {
  const ids: string[] = [];
  const next = activities.map((a) => {
    const m = migrateLegacy(a);
    if (m) ids.push(a.id);
    return m ?? a;
  });
  if (ids.length) commit(next, ids);
}

/** Les activités créées avant l'inscription du téléphone reviennent à l'élève inscrit. */
function adoptIdentity() {
  const me = getIdentity().studentId;
  const ids = activities.filter((a) => a.studentId !== me && a.studentId.startsWith('local-')).map((a) => a.id);
  if (ids.length) commit(activities.map((a) => (ids.includes(a.id) ? { ...a, studentId: me, updatedAt: Date.now() } : a)), ids);
}

export const getActivities = () => activities;
export const getActivity = (id: string) => activities.find((a) => a.id === id);

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
export function useActivities(): Activity[] {
  return useSyncExternalStore(subscribe, getActivities, getActivities);
}
export function useActivity(id: string | undefined): Activity | undefined {
  const all = useActivities();
  return id ? all.find((a) => a.id === id) : undefined;
}

export type NewActivity = Omit<Activity, 'id' | 'studentId' | 'startedAt' | 'endedAt' | 'activeMs' | 'status' | 'updatedAt' | 'errors' | 'evidence' | 'notions' | 'chapterId'> &
  Partial<Pick<Activity, 'id' | 'startedAt' | 'endedAt' | 'activeMs' | 'status' | 'errors' | 'evidence' | 'notions' | 'chapterId'>>;

export function startActivity(input: NewActivity): Activity {
  const now = Date.now();
  const a: Activity = {
    errors: [],
    evidence: [],
    notions: [],
    chapterId: null,
    activeMs: 0,
    status: 'in_progress',
    endedAt: null,
    startedAt: now,
    ...input,
    id: input.id ?? newActivityId(now),
    studentId: getIdentity().studentId,
    updatedAt: now,
  };
  // Même identifiant déjà présent (double appui, reprise) : pas de doublon.
  if (activities.some((x) => x.id === a.id)) return activities.find((x) => x.id === a.id)!;
  commit([...activities, a], [a.id]);
  return a;
}

export function updateActivity(id: string, patch: Partial<Activity> | ((a: Activity) => Partial<Activity>)) {
  const cur = getActivity(id);
  if (!cur) return;
  const p = typeof patch === 'function' ? patch(cur) : patch;
  const next = { ...cur, ...p, id: cur.id, studentId: cur.studentId, updatedAt: Date.now() };
  commit(activities.map((a) => (a.id === id ? next : a)), [id]);
}

export function addActiveTime(id: string, ms: number) {
  if (ms <= 0) return;
  updateActivity(id, (a) => ({ activeMs: a.activeMs + ms }));
}

export function completeActivity(id: string, patch: Partial<Activity> = {}) {
  updateActivity(id, { ...patch, status: 'completed', endedAt: Date.now(), resume: undefined });
}

export function pauseActivity(id: string, resume?: Record<string, unknown>) {
  updateActivity(id, (a) => ({ status: a.status === 'completed' ? 'completed' : 'paused', resume: resume ?? a.resume }));
}

/** Classement confirmé (ou corrigé) par l'élève. */
export function confirmClassification(id: string, subjectId: SubjectId, chapterId: string | null, notions?: string[]) {
  updateActivity(id, (a) => ({
    subjectId,
    chapterId,
    notions: notions ?? (a.subjectId === subjectId && a.chapterId === chapterId ? a.notions : []),
    classification: { ...a.classification, source: 'student', status: 'confirmed' } satisfies Classification,
  }));
}

export function deleteActivity(id: string) {
  updateActivity(id, { deleted: true });
}

/** Enregistre en une fois une activité déjà terminée (ex. essai MHÉVORA LAB). */
export function recordActivity(input: NewActivity & { startedAt: number; endedAt: number }) {
  return startActivity({ ...input, status: 'completed' });
}

/* ---------- Synchronisation ---------- */

let syncTimer: ReturnType<typeof setTimeout> | null = null;
let syncing = false;

/** État de la sauvegarde serveur, affiché dans le profil (ce qui est sur le téléphone / ce qui est sur le serveur). */
export interface SyncState {
  /** Activités enregistrées sur le téléphone mais pas encore envoyées au serveur. */
  pending: number;
  /** Dernière synchronisation réussie (ms), null si jamais. */
  lastSyncAt: number | null;
  /** La dernière tentative a échoué (serveur injoignable ou appareil non inscrit). */
  failed: boolean;
}
let syncState: SyncState = { pending: 0, lastSyncAt: null, failed: false };
const syncListeners = new Set<() => void>();
function setSyncState(patch: Partial<SyncState>) {
  syncState = { ...syncState, pending: dirty.size, ...patch };
  syncListeners.forEach((l) => l());
}
export const getSyncState = () => syncState;
export function useSyncState(): SyncState {
  return useSyncExternalStore(
    (l) => {
      syncListeners.add(l);
      return () => syncListeners.delete(l);
    },
    getSyncState,
    getSyncState,
  );
}
function scheduleSync(delay = 5000) {
  // Version de démonstration : aucune synchronisation, le journal ne quitte jamais l'appareil.
  if (IS_DEMO) return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => void syncNow(), delay);
}

/** Envoie les activités modifiées puis récupère celles des autres appareils de l'élève. */
export async function syncNow(): Promise<{ pushed: number; pulled: number } | null> {
  if (IS_DEMO || syncing) return null;
  syncing = true;
  try {
    const ids = [...dirty];
    const toPush = activities.filter((a) => ids.includes(a.id));
    let pushed = 0;
    if (toPush.length) {
      const accepted = await pushActivities(toPush);
      if (accepted === null) {
        setSyncState({ failed: true });
        return null;
      }
      for (const id of accepted) {
        // Une activité modifiée pendant l'envoi reste à renvoyer.
        const sent = toPush.find((a) => a.id === id);
        if (sent && getActivity(id)?.updatedAt === sent.updatedAt) dirty.delete(id);
      }
      pushed = accepted.length;
    }
    const pulled = await pullActivities(lastPull);
    if (pulled) {
      const { merged, changed } = mergeActivities(activities, pulled.activities.filter((a) => !dirty.has(a.id)));
      lastPull = pulled.serverTime;
      if (changed) activities = merged;
      emit();
      migrateAll();
    }
    persist();
    setSyncState(pulled ? { lastSyncAt: Date.now(), failed: false } : { failed: true });
    return { pushed, pulled: pulled?.activities.length ?? 0 };
  } finally {
    syncing = false;
  }
}

/**
 * VERSION DE DÉMONSTRATION UNIQUEMENT : remplace tout le journal de l'appareil (clés « mhevora-demo.* »)
 * par l'historique fictif fourni. Refusé dans toute autre version : le journal de développement n'est jamais touché.
 */
export async function replaceJournalForDemo(list: Activity[]): Promise<void> {
  if (!IS_DEMO) throw new Error('Réinitialisation réservée à la version de démonstration');
  if (saveTimer) clearTimeout(saveTimer);
  activities = list;
  dirty = new Set();
  lastPull = null;
  emit();
  setSyncState({ lastSyncAt: null, failed: false });
  await AsyncStorage.multiSet([
    [KEY, JSON.stringify(activities)],
    [META_KEY, JSON.stringify({ dirty: [], lastPull: null })],
  ]);
}

/** Pour les tests et la déconnexion : remet le journal en mémoire à zéro (le stockage n'est pas effacé). */
export function __resetForTests(list: Activity[] = []) {
  activities = list;
  dirty = new Set();
  emit();
}

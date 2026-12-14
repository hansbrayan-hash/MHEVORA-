import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { storageKey } from '@/config/appEnv';
import { API_URL } from '@/services/libraryService';

/**
 * Identité de l'élève pour le suivi pédagogique.
 * Le serveur remet à l'appareil un jeton secret : chaque requête ne donne accès qu'aux données de CET élève.
 * Tant que le serveur n'est pas joignable, un identifiant local est utilisé ; les activités sont rattachées
 * au compte dès l'inscription.
 */
export interface Identity {
  studentId: string;
  token: string | null;
}

const KEY = storageKey('mhevora.identity.v1');
let identity: Identity = { studentId: `local-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`, token: null };
const listeners = new Set<() => void>();

export const getIdentity = () => identity;
export function onIdentityChange(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

let loading: Promise<Identity> | null = null;
export function loadIdentity(): Promise<Identity> {
  loading ??= (async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) identity = JSON.parse(raw) as Identity;
      else await AsyncStorage.setItem(KEY, JSON.stringify(identity));
    } catch {
      /* stockage indisponible : identifiant de session */
    }
    if (!identity.token) void register();
    return identity;
  })();
  return loading;
}

let registering = false;
/** Inscrit l'appareil auprès du serveur MHÉVORA (une seule fois). */
export async function register(): Promise<boolean> {
  if (!API_URL || identity.token || registering) return !!identity.token;
  registering = true;
  try {
    const res = await fetch(`${API_URL}/api/student/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ localId: identity.studentId }),
    });
    if (!res.ok) return false;
    const body = (await res.json()) as { studentId: string; token: string };
    identity = { studentId: body.studentId, token: body.token };
    await AsyncStorage.setItem(KEY, JSON.stringify(identity)).catch(() => {});
    listeners.forEach((l) => l());
    return true;
  } catch {
    return false;
  } finally {
    registering = false;
  }
}

export function authHeaders(): Record<string, string> | null {
  return identity.token ? { Authorization: `Bearer ${identity.token}` } : null;
}

/** Identité de l'appareil (inscrit ou non auprès du serveur), mise à jour en direct. */
export function useIdentity(): Identity {
  return useSyncExternalStore(onIdentityChange, getIdentity, getIdentity);
}

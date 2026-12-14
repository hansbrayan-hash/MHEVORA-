import { IS_DEMO, SERVER_ONLY_TEXT } from '@/config/appEnv';
import { API_URL } from '@/services/libraryService';
import { authHeaders, register } from './identity';
import type { Activity, AttachmentKind } from './types';

/**
 * Échanges avec le serveur MHÉVORA (suivi pédagogique). Toutes les fonctions renvoient null hors connexion :
 * les données restent alors sur le téléphone et seront renvoyées plus tard.
 */
async function authed(path: string, init: RequestInit = {}): Promise<Response | null> {
  if (!API_URL) return null;
  let h = authHeaders();
  if (!h) {
    await register();
    h = authHeaders();
    if (!h) return null;
  }
  try {
    return await fetch(`${API_URL}${path}`, { ...init, headers: { ...(init.headers as Record<string, string>), ...h } });
  } catch {
    return null;
  }
}

export async function pushActivities(list: Activity[]): Promise<string[] | null> {
  const accepted: string[] = [];
  for (let i = 0; i < list.length; i += 100) {
    const res = await authed('/api/student/activities', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ activities: list.slice(i, i + 100) }) });
    if (!res?.ok) return accepted.length ? accepted : null;
    accepted.push(...((await res.json()) as { accepted: string[] }).accepted);
  }
  return accepted;
}

export async function pullActivities(since: string | null): Promise<{ activities: Activity[]; serverTime: string } | null> {
  const res = await authed(`/api/student/activities${since ? `?since=${encodeURIComponent(since)}` : ''}`);
  if (!res?.ok) return null;
  return (await res.json()) as { activities: Activity[]; serverTime: string };
}

/** Résultat de l'analyse d'une pièce envoyée par l'élève (photo, PDF, épreuve). */
export interface SubmissionAnalysis {
  id: string;
  duplicate: boolean;
  text: string;
  readable: boolean;
  ocr: boolean;
  pages: number;
  illegiblePages: number[];
  incomplete: string[];
  exam: { docType: string | null; sequence: number | null; classLevel: string | null; series: string[]; subject: string | null; chapters: string[] };
  warnings: string[];
}

export async function uploadSubmission(input: { activityId: string; kind: AttachmentKind; uri: string; mime: string; name: string }): Promise<SubmissionAnalysis | { error: string }> {
  // Sans serveur (version de démonstration), le fichier n'est même pas lu.
  if (!API_URL) return { error: IS_DEMO ? SERVER_ONLY_TEXT : 'Serveur MHÉVORA non configuré : l’analyse des fichiers n’est pas disponible.' };
  let body: Blob;
  try {
    body = await (await fetch(input.uri)).blob();
  } catch {
    return { error: 'Fichier illisible sur le téléphone.' };
  }
  const res = await authed('/api/student/submissions', {
    method: 'POST',
    headers: { 'Content-Type': input.mime, 'X-Activity-Id': input.activityId, 'X-Kind': input.kind, 'X-Filename': encodeURIComponent(input.name) },
    body,
  });
  if (!res) return { error: API_URL ? 'Serveur MHÉVORA injoignable : réessaie quand tu as une connexion.' : 'Serveur MHÉVORA non configuré : l’analyse des fichiers n’est pas disponible.' };
  if (!res.ok) return { error: ((await res.json().catch(() => ({}))) as { error?: string }).error ?? `Erreur ${res.status}` };
  return (await res.json()) as SubmissionAnalysis;
}

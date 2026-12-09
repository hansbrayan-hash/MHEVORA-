import type { Activity } from './types';

/**
 * Fusion du journal local et du journal serveur (synchronisation, plusieurs appareils).
 * Même identifiant = même activité : jamais de doublon ; la version la plus récente l'emporte,
 * sauf qu'un temps actif ou des preuves déjà enregistrés ne sont jamais perdus.
 */
export function mergeActivity(a: Activity, b: Activity): Activity {
  const [older, newer] = a.updatedAt >= b.updatedAt ? [b, a] : [a, b];
  const evidenceKey = (e: Activity['evidence'][number]) => `${e.competencyId}|${e.at}|${e.outcome}`;
  const evidence = [...new Map([...older.evidence, ...newer.evidence].map((e) => [evidenceKey(e), e])).values()];
  return {
    ...newer,
    activeMs: Math.max(a.activeMs, b.activeMs),
    evidence,
    deleted: newer.deleted || older.deleted,
  };
}

export function mergeActivities(local: Activity[], remote: Activity[]): { merged: Activity[]; changed: boolean } {
  const map = new Map(local.map((a) => [a.id, a]));
  let changed = false;
  for (const r of remote) {
    const l = map.get(r.id);
    if (!l) {
      map.set(r.id, r);
      changed = true;
      continue;
    }
    const m = mergeActivity(l, r);
    if (JSON.stringify(m) !== JSON.stringify(l)) {
      map.set(r.id, m);
      changed = true;
    }
  }
  return { merged: [...map.values()].sort((x, y) => x.startedAt - y.startedAt), changed };
}

/** Durée active à ajouter pour un battement de l'horloge : bornée (veille, appli en arrière-plan, élève absent). */
export function activeDelta(lastTick: number, now: number, lastInteraction: number, opts = { maxTickMs: 30_000, idleMs: 300_000 }): number {
  if (now <= lastTick) return 0;
  if (now - lastInteraction > opts.idleMs) return 0; // aucune action depuis 5 min : l'élève n'est plus là
  return Math.min(now - lastTick, opts.maxTickMs);
}

export const newActivityId = (now = Date.now()) => `act_${now.toString(36)}_${Math.random().toString(36).slice(2, 10)}`;

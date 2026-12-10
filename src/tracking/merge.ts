import type { Activity } from './types';
import type { SubjectId } from '@/types/education';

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

/**
 * Données enregistrées par les premières versions : la « PCT » regroupait physique et chimie.
 * - un dosage acido-basique (LAB, cours, questionnaire) relève sans ambiguïté de la chimie ;
 * - pour le reste, MHÉVORA ne devine pas : l'activité repasse « à ranger » et l'élève choisit entre physique et chimie.
 * Renvoie null si l'activité n'a pas besoin d'être convertie.
 */
export function migrateLegacy(a: Activity): Activity | null {
  // Ancienne matière unique « français / langue française et littérature » : la littérature est désormais
  // une matière à part. Un chapitre littéraire va en Littérature ; le reste en Langue française.
  const OLD_FR = 'francais' as string;
  const LITERARY = ['dissertation-litteraire', 'commentaire-compose', 'oeuvres', 'litterature-africaine'];
  const target = (chapterId: string | null) => (chapterId && LITERARY.includes(chapterId) ? 'litterature' : 'langue-francaise') as SubjectId;
  const candidates = a.classification.candidates;
  const moved = (a.subjectId as string) === OLD_FR || (a.subjectId === 'langue-francaise' && !!a.chapterId && LITERARY.includes(a.chapterId));
  const movedCandidates = candidates?.some((c) => (c.subjectId as string) === OLD_FR || (c.subjectId === 'langue-francaise' && !!c.chapterId && LITERARY.includes(c.chapterId)));
  if (moved || movedCandidates) {
    return {
      ...a,
      subjectId: moved ? target(a.chapterId) : a.subjectId,
      classification: {
        ...a.classification,
        candidates: candidates?.map((c) => ((c.subjectId as string) === OLD_FR || c.subjectId === 'langue-francaise' ? { ...c, subjectId: target(c.chapterId) } : c)),
      },
      updatedAt: Math.max(a.updatedAt + 1, Date.now()),
    };
  }
  if (a.subjectId !== 'pct') return null;
  const ref = `${a.refId ?? ''} ${a.chapterId ?? ''} ${a.title}`.toLowerCase();
  if (/dosage|titrage|acide-base|acido/.test(ref)) return { ...a, subjectId: 'chimie', updatedAt: Math.max(a.updatedAt + 1, Date.now()) };
  return {
    ...a,
    subjectId: null,
    chapterId: null,
    notions: [],
    classification: { source: 'auto', confidence: 0, status: 'pending', candidates: [{ subjectId: 'physique', chapterId: null, score: 1 }, { subjectId: 'chimie', chapterId: null, score: 1 }] },
    updatedAt: Math.max(a.updatedAt + 1, Date.now()),
  };
}

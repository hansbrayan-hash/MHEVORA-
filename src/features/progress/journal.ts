import { attemptKey } from '@/tracking/attempts';
import { minutesOf } from '@/tracking/stats';
import type { Activity, ActivityKind } from '@/tracking/types';
import type { SubjectId } from '@/types/education';
import { isoDay } from './model';

/**
 * Mon journal : tout le travail suivi, jour par jour.
 * Plusieurs tentatives de la même activité le même jour forment UNE entrée (la plus récente), avec leur nombre
 * et leur temps exact cumulé. Rien n'est ajouté ni retiré du journal d'activités : c'est une simple lecture.
 */

export interface JournalEntry {
  /** Tentative la plus récente de la journée : c'est elle qu'on ouvre. */
  activity: Activity;
  at: number;
  attempts: number;
  /** Minutes exactes cumulées (arrondies seulement à l'affichage). */
  minutes: number;
}

export interface JournalDay {
  date: string;
  /** « Aujourd'hui », « Hier » ou la date en toutes lettres. */
  label: string;
  entries: JournalEntry[];
}

/** Activités qui figurent dans le journal : du travail réel (terminé, ou commencé avec du temps actif). */
export function journalActivities(all: Activity[], subjectId?: SubjectId): Activity[] {
  return all.filter((a) => !a.deleted && (a.status === 'completed' || a.activeMs > 0) && (!subjectId || a.subjectId === subjectId));
}

/** Types présents dans la liste, dans un ordre stable (pour n'afficher que des filtres utiles). */
export function journalKinds(list: Activity[]): ActivityKind[] {
  const order: ActivityKind[] = ['quiz', 'flashcards', 'exercise', 'question', 'lab', 'lesson', 'correction', 'document'];
  const present = new Set(list.map((a) => a.kind));
  return order.filter((k) => present.has(k));
}

function dayLabel(date: string, today: Date): string {
  const diff = Math.round((new Date(`${isoDay(today)}T12:00:00`).getTime() - new Date(`${date}T12:00:00`).getTime()) / 86_400_000);
  if (diff === 0) return 'Aujourd’hui';
  if (diff === 1) return 'Hier';
  return new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function journalDays(list: Activity[], today: Date, kind?: ActivityKind): JournalDay[] {
  const at = (a: Activity) => a.endedAt ?? a.startedAt;
  const days: JournalDay[] = [];
  const index = new Map<string, Map<string, JournalEntry>>();
  for (const a of [...list].filter((x) => !kind || x.kind === kind).sort((x, y) => at(y) - at(x))) {
    const date = isoDay(new Date(at(a)));
    let day = days[days.length - 1];
    if (!day || day.date !== date) {
      day = { date, label: dayLabel(date, today), entries: [] };
      days.push(day);
      index.set(date, new Map());
    }
    const byKey = index.get(date)!;
    const key = attemptKey(a);
    const same = byKey.get(key);
    if (same) {
      same.attempts += 1;
      same.minutes += minutesOf(a);
    } else {
      const e: JournalEntry = { activity: a, at: at(a), attempts: 1, minutes: minutesOf(a) };
      byKey.set(key, e);
      day.entries.push(e);
    }
  }
  return days;
}

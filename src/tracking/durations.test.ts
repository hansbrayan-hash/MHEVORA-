import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastDays, minutesThisWeek, totalMinutes } from '@/features/progress/model';
import { computeStats, minutesOf } from './stats';
import type { Activity } from './types';

/**
 * Durées : on additionne les durées EXACTES, l'arrondi n'a lieu qu'à la fin.
 * Bug corrigé : les minutes étaient arrondies jour par jour puis additionnées, d'où « 6 min cette semaine »
 * pour « 5 min » de temps total.
 */
const DAY = 86_400_000;
const MONDAY = new Date(2026, 11, 7, 10, 0).getTime(); // lundi 7 décembre 2026
const WEDNESDAY = new Date(2026, 11, 9, 18, 0); // « aujourd'hui » : mercredi de la même semaine
const confirmed = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };

function act(p: Partial<Activity> & { id: string }): Activity {
  return {
    studentId: 's1', kind: 'quiz', subjectId: 'maths', chapterId: 'suites', notions: [], title: p.id, startedAt: MONDAY, endedAt: MONDAY + 600_000,
    activeMs: 600_000, status: 'completed', classification: confirmed, errors: [], evidence: [], updatedAt: MONDAY, ...p,
  };
}
const ms = (min: number, sec = 0) => (min * 60 + sec) * 1000;

test('durées : la semaine ne dépasse plus le total (cas réel « 6 min » contre « 5 min »)', () => {
  // Deux jours de 2 min 36 s : l'ancien calcul donnait 3 + 3 = 6 min pour la semaine, mais 5 min au total.
  const list = [act({ id: 'lundi', activeMs: ms(2, 36) }), act({ id: 'mardi', activeMs: ms(2, 36), startedAt: MONDAY + DAY })];
  const s = computeStats(list, { today: WEDNESDAY });
  assert.equal(s.minutes, 5, 'total : 5,2 min exactes → 5');
  assert.equal(minutesThisWeek(s.days, WEDNESDAY), 5, 'semaine : 5,2 min exactes → 5');
  assert.equal(totalMinutes(s.days), s.minutes);
});

test('durées : les jours gardent la durée exacte (aucun arrondi intermédiaire)', () => {
  const s = computeStats([act({ id: 'a', activeMs: ms(0, 20) }), act({ id: 'b', activeMs: ms(0, 20) }), act({ id: 'c', activeMs: ms(0, 20) })], { today: WEDNESDAY });
  assert.equal(s.days.length, 1);
  assert.ok(Math.abs(s.days[0].minutes - 1) < 1e-9, '3 × 20 s = 1 min exacte (l’ancien arrondi par activité/jour pouvait la perdre)');
  assert.equal(s.minutes, 1);
});

test('durées : total = arrondi de la somme exacte, semaine ≤ total, matière identique partout (données variées)', () => {
  // Jeu déterministe de durées « difficiles » (secondes non rondes), réparties sur plusieurs jours et matières.
  const subjects = ['maths', 'physique', 'chimie', 'anglais'] as const;
  const list: Activity[] = [];
  for (let i = 0; i < 40; i++) {
    const sec = (i * 37) % 170 + 5;
    list.push(act({
      id: `x${i}`,
      subjectId: subjects[i % subjects.length],
      chapterId: null,
      activeMs: sec * 1000,
      startedAt: MONDAY - (i % 12) * DAY,
      ...(i % 9 === 0 ? { subjectId: null, classification: { source: 'auto' as const, confidence: 0.2, status: 'pending' as const } } : {}),
    }));
  }
  const s = computeStats(list, { today: WEDNESDAY, weeks: 4 });
  const exact = list.reduce((t, a) => t + minutesOf(a), 0);
  assert.equal(s.minutes, Math.round(exact), 'total = arrondi final de la somme exacte');
  assert.equal(totalMinutes(s.days), s.minutes, 'total recalculé depuis les jours = même valeur');
  assert.ok(minutesThisWeek(s.days, WEDNESDAY) <= s.minutes, 'la semaine ne dépasse jamais le total');
  assert.ok(lastDays(s.days, WEDNESDAY, 7).reduce((t, d) => t + d.minutes, 0) <= exact + 1e-9);
  for (const b of s.bySubject) {
    const own = computeStats(list, { subjectId: b.subjectId, today: WEDNESDAY });
    const ownExact = list.filter((a) => a.subjectId === b.subjectId && a.classification.status === 'confirmed').reduce((t, a) => t + minutesOf(a), 0);
    assert.equal(b.minutes, Math.round(ownExact), `${b.subjectId} : arrondi final de sa somme exacte`);
    assert.equal(own.minutes, b.minutes, `${b.subjectId} : même durée dans la vue générale et dans l’espace matière`);
  }
  // Chaque semaine : arrondi de la somme exacte de ses activités.
  const weekSum = s.weeks.reduce((t, w) => t + w.minutes, 0);
  assert.ok(Math.abs(weekSum - Math.round(exact)) <= s.weeks.length, 'écart borné par les arrondis hebdomadaires');
});

test('durées : chapitres arrondis à la fin, sur leur somme exacte', () => {
  const list = [act({ id: 'a', chapterId: 'suites', activeMs: ms(0, 40) }), act({ id: 'b', chapterId: 'suites', activeMs: ms(0, 40) })];
  const s = computeStats(list, { today: WEDNESDAY });
  assert.equal(s.chapters[0].minutes, 1, '40 s + 40 s = 1,33 min → 1');
  assert.equal(s.chapters[0].activities, 2);
});

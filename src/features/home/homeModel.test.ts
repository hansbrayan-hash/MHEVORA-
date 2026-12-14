/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { allocateMinutes, previousWeek, weekView, welcomeLine } from './homeModel';

const monday = new Date(2026, 11, 14, 9);
const friday = new Date(2026, 11, 11, 20);
// Profil de test réel : jeudi 10 = 2,75 min, vendredi 11 = 2,5 min.
const days = [
  { date: '2026-12-10', minutes: 2.75, active: true },
  { date: '2026-12-11', minutes: 2.5, active: true },
];

test('message : aucune activité, puis chaque situation, sans répétition ni reproche', () => {
  assert.match(welcomeLine([], monday, false, 'learn'), /^Commence par un cours/);
  assert.equal(welcomeLine(days, monday, true, 'resume'), 'Ta dernière séance date de vendredi. Voici par où reprendre.');
  assert.equal(welcomeLine(days, monday, true, 'suggestion'), 'Ta dernière séance date de vendredi. Voici une idée pour aujourd’hui.');
  assert.equal(welcomeLine(days, friday, true, 'resume'), 'Tu en es à 2 jours de travail d’affilée. Voici par où reprendre.');
  assert.equal(welcomeLine(days, new Date(2026, 11, 12, 9), true, 'resume'), 'Tu as travaillé 2 jours d’affilée jusqu’à hier. Voici par où reprendre.');
  assert.equal(welcomeLine(days.slice(0, 1), new Date(2026, 11, 10, 9), true, 'learn'), 'Tu as déjà travaillé aujourd’hui. Choisis un chapitre pour avancer.');
  assert.equal(welcomeLine(days, new Date(2026, 11, 22, 9), true, 'learn'), 'Ta dernière séance date du 11 décembre. Choisis un chapitre pour avancer.');
  // Nouvel accueil : sans bloc d'action, le message n'annonce rien qui n'existe pas.
  assert.equal(welcomeLine(days, monday, true, 'none'), 'Ta dernière séance date de vendredi.');
  assert.match(welcomeLine([], monday, false, 'none'), /dans Apprendre/);
  for (const s of [welcomeLine(days, monday, true, 'resume'), welcomeLine(days, new Date(2026, 11, 30), true, 'learn')]) {
    assert.doesNotMatch(s, /\bmin\b|seulement|dommage|perdu|rattrap/i);
  }
});

test('arrondi des cases : la somme affichée égale le total arrondi', () => {
  assert.deepEqual(allocateMinutes([2.75, 2.5]), [3, 2]);
  assert.deepEqual(allocateMinutes([0, 0.3, 0]), [0, 0, 0]);
  assert.deepEqual(allocateMinutes([10, 20.4, 5.4]), [10, 20, 6]);
});

test('semaine du lundi au dimanche, aujourd’hui et jours à venir', () => {
  const w = weekView(days, friday);
  assert.deepEqual(w.boxes.map((b) => b.label), ['—', '—', '—', '3 min', '2 min', '', '']);
  assert.equal(w.boxes[4].isToday, true);
  assert.deepEqual(w.boxes.map((b) => b.future), [false, false, false, false, false, true, true]);
  assert.equal(w.minutes, 5.25);
  assert.equal(w.activeDays, 2);
  const lundi = weekView(days, monday);
  assert.equal(lundi.boxes[0].isToday, true);
  assert.equal(lundi.boxes[0].label, '—');
  assert.equal(lundi.minutes, 0);
  assert.deepEqual(previousWeek(days, monday), { minutes: 5.25, activeDays: 2 });
  const court = weekView([{ date: '2026-12-08', minutes: 0.2, active: true }], friday);
  assert.equal(court.boxes[1].label, '< 1 min', 'quelques secondes ne deviennent jamais « 0 min » ni « 1 min »');
});

test('changement de semaine, de mois et d’année', () => {
  const dimanche = weekView(days, new Date(2026, 11, 13, 22));
  assert.equal(dimanche.boxes[0].date, '2026-12-07', 'dimanche appartient encore à la semaine du lundi 7');
  assert.equal(dimanche.boxes[6].isToday, true);
  assert.equal(dimanche.boxes.some((b) => b.future), false);
  assert.equal(dimanche.minutes, 5.25);
  const lundi = weekView(days, new Date(2026, 11, 14, 0, 5));
  assert.equal(lundi.boxes[0].date, '2026-12-14', 'à minuit, une nouvelle semaine commence');
  assert.equal(lundi.minutes, 0);
  const nouvelAn = weekView([{ date: '2027-01-01', minutes: 12, active: true }], new Date(2026, 11, 31, 12));
  assert.deepEqual(nouvelAn.boxes.map((b) => b.dayOfMonth), [28, 29, 30, 31, 1, 2, 3]);
  assert.equal(nouvelAn.boxes[4].future, true);
  assert.equal(nouvelAn.minutes, 0, 'un jour futur ne compte jamais');
});

test('résumé de la semaine : même phrase pour l’Accueil et Progression', async () => {
  const { weekSummaryText } = await import('./homeModel');
  const fmt = (m: number) => `${Math.round(m)} min`;
  const tue = new Date(2026, 11, 8);
  assert.equal(weekSummaryText({ minutes: 25.4, activeDays: 2 }, 60, tue, fmt), '25 min cette semaine, sur ton objectif de 60 min. 2 jours de travail depuis lundi.');
  assert.equal(weekSummaryText({ minutes: 75, activeDays: 3 }, 60, tue, fmt), '75 min cette semaine, sur ton objectif de 60 min. Objectif atteint. 3 jours de travail depuis lundi.');
  assert.equal(weekSummaryText({ minutes: 0, activeDays: 0 }, 60, tue, fmt), 'Rien encore cette semaine. Ton objectif : 60 min.');
  assert.equal(weekSummaryText({ minutes: 0, activeDays: 0 }, 60, new Date(2026, 11, 7), fmt), 'Ta semaine commence aujourd’hui. Ton objectif : 60 min.');
});

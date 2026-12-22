/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import type { CompetencyGaps, CompetencyState } from '@/tracking/competencies';
import type { Stats } from '@/tracking/stats';
import { byCloseness, competencyAdvice, isAlmostConfirmed, missingShort, missingSentence, progressHeadline, subjectLead } from './headline';

const today = new Date(2026, 11, 8, 15); // mardi 8 décembre 2026
const NOW = today.getTime();
const DAY = 86_400_000;
const name = (id: string) => (id === 'maths' ? 'Maths' : id);
const NO_GAP: CompetencyGaps = { successes: 0, context: false, day: false, last: false, recent: false };

function comp(p: Partial<CompetencyState> & { id: string }): CompetencyState {
  return {
    label: p.id, subjectId: 'maths', status: 'in_progress', level: 1, successes: 0, attempts: 0, contexts: 1, days: 1,
    lastOutcome: 'success', lastAt: NOW - DAY, missing: [], gaps: NO_GAP, ...p,
  };
}

function stats(p: Partial<Stats>): Stats {
  return {
    activities: 3, distinct: 2, minutes: 10, days: [], confirmed: [], inProgress: [], competencies: [],
    recurringErrors: [], resumable: [], ...p,
  } as unknown as Stats;
}

const limite = comp({ id: 'limite', label: 'Étudier la limite d’une suite', successes: 3, attempts: 3, gaps: { ...NO_GAP, context: true, day: true } });
const derivee = comp({ id: 'derivee', label: 'Dériver une fonction', successes: 1, attempts: 2, lastOutcome: 'failure', gaps: { ...NO_GAP, successes: 2, context: true, day: true, last: true } });

test('aucune activité : invitation à commencer, sans chiffre inventé', () => {
  const h = progressHeadline(stats({ activities: 0, distinct: 0 }), today, name);
  assert.equal(h.kind, 'empty');
  assert.deepEqual(h.action?.target, { type: 'learn' });
  assert.doesNotMatch(h.body, /\d/);
});

test('compétence confirmée récemment : elle passe en premier', () => {
  const c = comp({ id: 'c', label: 'Calculer une primitive', status: 'confirmed', successes: 3, lastAt: NOW - DAY });
  const h = progressHeadline(stats({ confirmed: [c], inProgress: [limite] }), today, name);
  assert.equal(h.kind, 'confirmed');
  assert.match(h.title.em, /Calculer une primitive/);
  const old = progressHeadline(stats({ confirmed: [{ ...c, lastAt: NOW - 5 * DAY }], inProgress: [limite] }), today, name);
  assert.equal(old.kind, 'almost', 'une confirmation ancienne n’est plus une nouvelle');
  assert.match(old.title.em, /nouvelle compétence/);
});

test('presque confirmée (cas du profil de test) : 3/3, manque autre situation et autre jour', () => {
  const h = progressHeadline(stats({ inProgress: [derivee, limite] }), today, name);
  assert.equal(h.kind, 'almost');
  assert.match(h.title.em, /ta première compétence/);
  assert.match(h.body, /« Étudier la limite d’une suite » : 3 réussites sur 3/);
  assert.match(h.body, /une réussite dans une autre situation, un autre jour/);
  assert.deepEqual(h.action?.target, { type: 'subject', subjectId: 'maths', tab: 'entrainement' });
  assert.match(h.action!.label, /maths/i);
});

test('erreur récurrente non dépassée, puis activités à reprendre', () => {
  const err = { code: 'signe', label: 'oubli du signe', count: 3, lastAt: NOW, resolved: false };
  const h = progressHeadline(stats({ inProgress: [derivee], recurringErrors: [err] }), today, name);
  assert.equal(h.kind, 'recurring-error');
  assert.match(h.body, /3 fois/);
  const resolved = progressHeadline(stats({ recurringErrors: [{ ...err, resolved: true }], resumable: [{ id: 'a1', title: 'Quiz suites' }] as never }), today, name);
  assert.equal(resolved.kind, 'resume', 'une erreur dépassée ne fait plus le titre');
  assert.deepEqual(resolved.action?.target, { type: 'activity', activityId: 'a1' });
  assert.match(resolved.title.em, /une activité/);
});

test('série interrompue, série en cours, bilan par défaut', () => {
  const broken = progressHeadline(stats({ days: [{ date: '2026-12-04', minutes: 12, active: true }] as never }), today, name);
  assert.equal(broken.kind, 'streak-broken');
  assert.match(broken.body, /4 décembre/);

  const streak = progressHeadline(stats({ days: [{ date: '2026-12-08', minutes: 3, active: true }, { date: '2026-12-07', minutes: 2, active: true }] as never }), today, name);
  assert.equal(streak.kind, 'streak');
  assert.equal(streak.title.em, '2 jours d’affilée.');
  assert.match(streak.body, /5 min de travail cette semaine/);

  const week = progressHeadline(stats({ days: [{ date: '2026-12-08', minutes: 3, active: true }] as never }), today, name);
  assert.equal(week.kind, 'week');
});

test('libellés de ce qui manque', () => {
  assert.equal(missingSentence({ ...NO_GAP, context: true, day: true }), 'une réussite dans une autre situation, un autre jour');
  assert.equal(missingSentence({ ...NO_GAP, successes: 2, day: true }), '2 réussites de plus, un autre jour');
  assert.equal(missingShort({ ...NO_GAP, successes: 1, context: true }), '1 réussite, autre situation');
  assert.equal(missingShort({ ...NO_GAP, last: true }), 'réussir la prochaine');
  assert.equal(isAlmostConfirmed(limite), true);
  assert.equal(isAlmostConfirmed(derivee), false);
  assert.deepEqual(byCloseness([derivee, limite]).map((c) => c.id), ['limite', 'derivee']);
});

test('phrase d’en-tête de l’espace matière', () => {
  assert.match(subjectLead(stats({ activities: 0 })), /Commence/);
  assert.equal(subjectLead(stats({ inProgress: [derivee, limite] })), '« Étudier la limite d’une suite » avance bien : 3 réussites sur 3. « Dériver une fonction » demande encore du travail.');
  assert.match(subjectLead(stats({ confirmed: [comp({ id: 'x', label: 'X', status: 'confirmed' })] })), /1 compétence maîtrisée ici, dont « X »/);
});

test('conseil d’après ce qui manque', () => {
  assert.equal(competencyAdvice({ ...NO_GAP, context: true, day: true }), 'Refais une question sur ce point dans un autre type d’activité (exercice, questionnaire ou simulation LAB), un autre jour que la dernière fois.');
  assert.equal(competencyAdvice({ ...NO_GAP, successes: 1 }), 'Réussis encore une fois ce point.');
  assert.match(competencyAdvice({ ...NO_GAP, successes: 2, last: true }), /n’a pas été réussie/);
});

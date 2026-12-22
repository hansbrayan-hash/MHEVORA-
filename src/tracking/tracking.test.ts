import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TERMINALE_C } from '@/constants/subjects';
import { classifyText } from './classify';
import { evaluateCompetencies } from './competencies';
import { activeDelta, mergeActivities, mergeActivity } from './merge';
import { computeStats } from './stats';
import type { Activity, Evidence } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 10, 2, 10, 0).getTime(); // lundi 2 novembre 2026

function act(p: Partial<Activity> & { id: string }): Activity {
  return {
    studentId: 's1', kind: 'exercise', subjectId: 'maths', chapterId: 'suites', notions: [], title: p.id, startedAt: T0, endedAt: T0 + 600_000,
    activeMs: 600_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: T0, ...p,
  };
}
const ev = (outcome: Evidence['outcome'], at: number, extra: Partial<Evidence> = {}): Evidence => ({ competencyId: 'maths.suites.recurrence', label: 'Récurrence', outcome, independent: true, at, ...extra });

/* ---------- Identification ---------- */

const C = { subjects: TERMINALE_C };

test('question de maths reconnue : matière, chapitre, notions', () => {
  const r = classifyText('Comment démontrer par récurrence que la suite (un) est croissante ? Initialisation et hérédité', C);
  assert.equal(r.subjectId, 'maths');
  assert.equal(r.chapterId, 'suites');
  assert.ok(r.notions.includes('recurrence'));
  assert.equal(r.needsConfirmation, false);
});

test('chimie, physique, philosophie, histoire, anglais, informatique', () => {
  assert.equal(classifyText('Lors du dosage, comment repérer l’équivalence avec l’indicateur coloré et calculer le pH ?', C).chapterId, 'acide-base');
  assert.equal(classifyText('Un projectile est lancé, calculer la portée et la flèche de la trajectoire parabolique', C).subjectId, 'physique');
  assert.equal(classifyText('Comment trouver la problématique d’une dissertation de philosophie sur la liberté ?', C).subjectId, 'philosophie');
  assert.equal(classifyText('Expliquer le rôle des firmes multinationales dans la mondialisation et le commerce international', C).chapterId, 'mondialisation');
  // L'histoire n'est pas au programme de Terminale C : une question d'histoire n'est rattachée à aucun chapitre retiré.
  assert.notEqual(classifyText('Expliquer les causes de la guerre froide et le rôle de l’OTAN', C).chapterId, 'relations-internationales');
  assert.equal(classifyText('Read the text and answer the following questions. Use the present perfect.', C).subjectId, 'anglais');
  assert.equal(classifyText('Écrire un algorithme avec une boucle tant que puis une requête SQL SELECT', C).subjectId, 'informatique');
});

test('configuration centrale : 11 matières de Terminale C (dont la SVTEEHB) ; physique/chimie et langue française/littérature séparées', async () => {
  const { SUBJECTS } = await import('@/constants/curriculum').catch(() => ({ SUBJECTS: null as never }));
  assert.deepEqual(C.subjects, ['maths', 'physique', 'chimie', 'informatique', 'svt', 'philosophie', 'langue-francaise', 'litterature', 'histoire-geo', 'ecm', 'anglais']);
  assert.ok(!C.subjects.includes('pct') && !C.subjects.includes('francais' as never));
  if (SUBJECTS) {
    assert.equal(SUBJECTS['langue-francaise'].name, 'Langue française');
    assert.equal(SUBJECTS.litterature.name, 'Littérature');
    assert.equal(SUBJECTS.svt.name, 'SVTEEHB');
    assert.equal(SUBJECTS['histoire-geo'].name, 'Géographie');
  }
  // Commentaire composé → Littérature ; contraction de texte → Langue française.
  assert.equal(classifyText('Faites le commentaire composé de ce poème : relevez les figures de style (métaphore, anaphore)', C).subjectId, 'litterature');
  assert.equal(classifyText('Faites la contraction de ce texte au quart de sa longueur, puis la discussion', C).subjectId, 'langue-francaise');
  // Une matière hors configuration n'est jamais proposée, même si le texte la nomme (l'ancienne PCT regroupée).
  assert.notEqual(classifyText('Exercice de PCT : physique-chimie-technologie', C).subjectId, 'pct');
  // La SVTEEHB fait désormais partie de la configuration : une question de génétique y est rattachée.
  assert.equal(classifyText('Expliquez le brassage interchromosomique lors de la méiose et le croisement test', C).subjectId, 'svt');
});

test('identification incertaine : confirmation demandée, rien d’inventé', () => {
  const vague = classifyText('Je ne comprends pas cet exercice, aide-moi', C);
  assert.equal(vague.needsConfirmation, true);
  assert.equal(vague.subjectId, null);
  const shared = classifyText('Calculer la vitesse', C);
  assert.equal(shared.needsConfirmation, true);
});

test('l’espace matière est un indice, pas une certitude', () => {
  const r = classifyText('Je ne comprends pas cet exercice', { ...C, hint: 'chimie' });
  assert.equal(r.subjectId, 'chimie');
  assert.equal(r.chapterId, null, 'pas de chapitre inventé');
  const contre = classifyText('Démontrer par récurrence que la suite un est majorée', { ...C, hint: 'chimie' });
  assert.equal(contre.subjectId, 'maths', 'un contenu clairement mathématique l’emporte sur l’espace');
});

/* ---------- Compétences ---------- */

test('poser des questions ou lire un cours ne confirme aucune compétence', () => {
  const s = evaluateCompetencies([
    act({ id: 'q', kind: 'question', evidence: [ev('success', T0)] }),
    act({ id: 'l', kind: 'lesson', evidence: [ev('success', T0)] }),
  ]);
  assert.equal(s.length, 0);
});

test('confirmation : 3 réussites autonomes, 2 situations, 2 jours, dernière réussie', () => {
  const sameDay = evaluateCompetencies([act({ id: 'a', refId: 'quiz1', kind: 'quiz', evidence: [ev('success', T0), ev('success', T0 + 1000), ev('success', T0 + 2000)] })]);
  assert.equal(sameDay[0].status, 'in_progress');
  assert.ok(sameDay[0].missing.some((m) => m.includes('autre situation')));
  assert.ok(sameDay[0].missing.some((m) => m.includes('autre jour')));
  assert.deepEqual(sameDay[0].gaps, { successes: 0, context: true, day: true, last: false, recent: false }, 'gaps = même information que missing');

  const ok = evaluateCompetencies([
    act({ id: 'a', kind: 'quiz', refId: 'quiz1', evidence: [ev('success', T0), ev('success', T0 + 1000)] }),
    act({ id: 'b', kind: 'exercise', refId: 'ex7', evidence: [ev('success', T0 + DAY)] }),
  ]);
  assert.equal(ok[0].status, 'confirmed');
  assert.deepEqual(ok[0].missing, []);
  assert.deepEqual(ok[0].gaps, { successes: 0, context: false, day: false, last: false, recent: false });

  // Hors mathématiques (règles inchangées) : un échec récent empêche la confirmation.
  const pct = (e: Evidence): Evidence => ({ ...e, competencyId: 'pct.dosage.calcul', label: 'Calcul' });
  const fail = evaluateCompetencies([
    act({ id: 'a', kind: 'quiz', refId: 'quiz1', subjectId: 'pct', evidence: [pct(ev('success', T0)), pct(ev('success', T0 + 1000))] }),
    act({ id: 'b', kind: 'exercise', refId: 'ex7', subjectId: 'pct', evidence: [pct(ev('success', T0 + DAY)), pct(ev('failure', T0 + 2 * DAY))] }),
  ]);
  assert.equal(fail[0].status, 'in_progress', 'un échec récent empêche la confirmation');
  assert.equal(fail[0].gaps.last, true);
  assert.equal(fail[0].maitrise, null, 'règles inchangées hors mathématiques');

  // Mathématiques (phase B, R5) : un échec isolé après la confirmation ouvre « à revérifier », sans effacer l'acquis.
  const doute = evaluateCompetencies([
    act({ id: 'a', kind: 'quiz', refId: 'quiz1', evidence: [ev('success', T0), ev('success', T0 + 1000)] }),
    act({ id: 'b', kind: 'exercise', refId: 'ex7', evidence: [ev('success', T0 + DAY), ev('failure', T0 + 2 * DAY)] }),
  ]);
  assert.equal(doute[0].status, 'confirmed');
  assert.equal(doute[0].maitrise?.statut, 'a-reverifier');
  assert.equal(doute[0].maitrise?.etabliLe, T0 + DAY);
});

test('réussites avec aide ou auto-déclarées : pas des preuves suffisantes', () => {
  const s = evaluateCompetencies([
    act({ id: 'a', kind: 'exercise', refId: 'x1', evidence: [ev('success', T0, { selfReported: true }), ev('success', T0 + DAY, { selfReported: true })] }),
    act({ id: 'b', kind: 'lab', refId: 'sim', evidence: [ev('success', T0 + 2 * DAY, { independent: false }), ev('success', T0 + 3 * DAY, { independent: false })] }),
  ]);
  assert.equal(s[0].status, 'in_progress');
  assert.equal(s[0].successes, 0);
});

test('une compétence jamais évaluée n’apparaît pas comme échouée', () => {
  const stats = computeStats([act({ id: 'q', kind: 'question', chapterId: 'complexes' })], { today: new Date(T0) });
  assert.equal(stats.competencies.length, 0);
  assert.equal(stats.goodAnswers.rate, null, 'aucune évaluation : pas de pourcentage, pas 0 %');
  assert.equal(stats.goodAnswers.total, 0);
});

/* ---------- Statistiques ---------- */

test('statistiques : temps, activités, chapitres, notions, erreurs récurrentes, évolution', () => {
  const list = [
    act({ id: 'q1', kind: 'question', activeMs: 5 * 60_000, notions: ['recurrence'] }),
    act({ id: 'd1', kind: 'document', subjectId: 'physique', chapterId: 'cinematique', activeMs: 12 * 60_000, startedAt: T0 + DAY }),
    act({ id: 'e1', kind: 'exercise', refId: 'ex1', notions: ['recurrence'], errors: [{ code: 'init', label: 'Initialisation oubliée', competencyId: 'maths.suites.recurrence' }], evidence: [ev('failure', T0)] }),
    act({ id: 'e2', kind: 'exercise', refId: 'ex2', errors: [{ code: 'init', label: 'Initialisation oubliée', competencyId: 'maths.suites.recurrence' }], evidence: [ev('partial', T0 + DAY)], startedAt: T0 + DAY }),
    act({ id: 'c1', kind: 'correction', followUpOf: 'e2', refId: 'ex2', result: { score: 90 }, evidence: [ev('success', T0 + 2 * DAY)], startedAt: T0 + 2 * DAY }),
    act({ id: 'p', kind: 'question', subjectId: null, chapterId: null, classification: { source: 'auto', confidence: 0.2, status: 'pending' }, activeMs: 60_000 }),
  ];
  list[3].result = { score: 40 };
  const all = computeStats(list, { today: new Date(T0 + 3 * DAY) });
  assert.equal(all.activities, 6);
  assert.equal(all.minutes, 5 + 12 + 10 + 10 + 10 + 1);
  assert.equal(all.byKind.question, 2);
  assert.equal(all.pendingClassification.length, 1);
  assert.equal(all.recurringErrors[0].code, 'init');
  assert.equal(all.recurringErrors[0].count, 2);
  assert.equal(all.recurringErrors[0].resolved, true, 'réussite autonome après les erreurs');
  assert.deepEqual(all.corrections[0], { activityId: 'c1', title: 'c1', before: 40, after: 90 });
  assert.equal(all.notions[0].id, 'recurrence');

  const maths = computeStats(list, { subjectId: 'maths', today: new Date(T0 + 3 * DAY) });
  assert.equal(maths.activities, 4, 'la question non classée et la physique sont exclues');
  assert.equal(maths.chapters[0].chapterId, 'suites');
  assert.equal(maths.chapters[0].title, 'Suites numériques');
  const last = maths.weeks[maths.weeks.length - 1];
  assert.equal(last.activities, 4);
  // Phase 1 : taux BRUT de bonnes réponses (échec, partiel, réussite → 1 correcte sur 3), et non plus pondéré.
  assert.equal(last.successRate, 0.33);
  assert.equal(maths.weeks[0].successRate, null, 'semaine sans évaluation : pas de taux');
});

test('activité interrompue : retrouvée pour reprise', () => {
  const s = computeStats([act({ id: 'r', kind: 'quiz', status: 'paused', resume: { index: 3 }, activeMs: 120_000 })]);
  assert.equal(s.resumable[0].id, 'r');
});

/* ---------- Synchronisation et temps ---------- */

test('fusion : pas de doublon, version récente gagnante, temps et preuves conservés', () => {
  const local = act({ id: 'x', activeMs: 300_000, updatedAt: T0 + 10, evidence: [ev('success', T0)] });
  const remote = act({ id: 'x', activeMs: 200_000, updatedAt: T0 + 20, title: 'renommé', evidence: [ev('failure', T0 + 5)] });
  const m = mergeActivity(local, remote);
  assert.equal(m.title, 'renommé');
  assert.equal(m.activeMs, 300_000);
  assert.equal(m.evidence.length, 2);
  const { merged } = mergeActivities([local], [remote, act({ id: 'y' }), act({ id: 'y' })]);
  assert.equal(merged.length, 2);
});

test('temps actif : veille et absence non comptées', () => {
  assert.equal(activeDelta(0, 15_000, 10_000), 15_000);
  assert.equal(activeDelta(0, 3_600_000, 3_590_000), 30_000, 'un réveil après une heure ne compte que 30 s');
  assert.equal(activeDelta(0, 600_000, 0), 0, 'aucune action depuis 10 min : élève absent');
});

import { SEANCES } from '@/content/seances';
/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { chapterGuide, CHAPTER_GUIDES, dimensionsOf } from '@/content/objectives';
import { DECKS, QUIZZES } from '@/content/practice';
import { chaptersOf } from '@/content/programme';
import { evaluateChapter, evaluateObjective, resolveEvidence, subjectChapters } from './objectives';
import { scoreDeck, scoreQuiz } from './practice';
import type { Activity } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 10).getTime();
let n = 0;
function act(p: Partial<Activity>): Activity {
  const at = p.startedAt ?? T0;
  return {
    id: `a${n++}`, studentId: 's1', kind: 'quiz', subjectId: 'maths', chapterId: 'suites', notions: [], title: 't', startedAt: at, endedAt: at + 300_000,
    activeMs: 300_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at, ...p,
  };
}
const quiz = (id: string) => QUIZZES.find((q) => q.id === id)!;
const deck = (id: string) => DECKS.find((d) => d.id === id)!;
function quizAct(id: string, answers: (number | null)[], at: number, subjectId: Activity['subjectId'], chapterId: string): Activity {
  const qz = quiz(id);
  const r = scoreQuiz(qz, answers, at);
  return act({ kind: 'quiz', refId: id, subjectId, chapterId, startedAt: at, evidence: r.evidence, errors: r.errors, result: { score: r.score, answers: qz.questions.map((x, i) => ({ prompt: x.prompt, answer: answers[i] === null ? '—' : x.choices[answers[i]!], correct: answers[i] === x.answer })) } });
}
const objective = (s: string, c: string, id: string) => chapterGuide(s as never, c)!.objectives.find((o) => o.id === id)!;

test('contenus : objectifs rattachés à des chapitres, notions et éléments existants', () => {
  const items = new Set([
    ...QUIZZES.flatMap((q) => q.questions.map((x) => `${q.id}.${x.id}`)),
    ...DECKS.flatMap((d) => d.cards.map((c) => `${d.id}.${c.id}`)),
    // Questions évaluées des séances du professeur adaptatif (les sondes ne sont pas des éléments).
    ...SEANCES.flatMap((se) => se.questions.filter((x) => x.evaluation).map((x) => `${se.id}.${x.id}`)),
  ]);
  const ids = new Set<string>();
  for (const [key, g] of Object.entries(CHAPTER_GUIDES)) {
    const [s, c] = key.split('/');
    const ch = chaptersOf(s as never).find((x) => x.id === c);
    assert.ok(ch, `chapitre inconnu ${key}`);
    assert.equal(g.review, 'pending', 'contenu provisoire signalé');
    const dims = dimensionsOf(s as never).map((d) => d.id);
    for (const o of g.objectives) {
      assert.ok(!ids.has(o.id), `identifiant en double ${o.id}`);
      ids.add(o.id);
      for (const it of o.items ?? []) assert.ok(items.has(it), `élément inconnu ${it}`);
      for (const nt of o.notions) assert.ok(ch!.notions?.some((x) => x.id === nt), `notion ${nt} hors chapitre ${key}`);
      for (const d of o.dimensions) assert.ok(dims.includes(d), `niveau ${d} hors famille pour ${o.id}`);
    }
  }
});

test('chaque question indique son niveau ; une carte ne prouve que la connaissance', () => {
  const r = scoreQuiz(quiz('quiz-maths-suites-1'), [0, 0, 0, 0, 0], T0);
  assert.deepEqual(r.evidence.map((e) => [e.itemId, e.level]), [['quiz-maths-suites-1.q1', 'comprehension'], ['quiz-maths-suites-1.q2', 'comprehension'], ['quiz-maths-suites-1.q3', 'connaissance'], ['quiz-maths-suites-1.q4', 'comprehension'], ['quiz-maths-suites-1.q5', 'connaissance']]);
  assert.ok(scoreDeck(deck('cards-maths-derivees'), [true, true, true, true, true], T0).evidence.every((e) => e.level === 'connaissance' && e.selfReported));
});

test('anciennes réponses sans élément précis : rattachées seulement quand c’est certain', () => {
  const a = quizAct('quiz-maths-suites-1', [0, null, 1, 0, 0], T0, 'maths', 'suites');
  const old = { ...a, evidence: a.evidence.map(({ itemId: _i, level: _l, ...e }) => e) };
  assert.deepEqual(resolveEvidence(old).map((e) => e.itemId), ['quiz-maths-suites-1.q1', 'quiz-maths-suites-1.q3', 'quiz-maths-suites-1.q4', 'quiz-maths-suites-1.q5']);
  const broken = { ...old, result: undefined, evidence: old.evidence.slice(1) };
  assert.ok(resolveEvidence(broken).every((e) => e.itemId === undefined), 'ordre incertain : rien n’est deviné');
});

test('aucune donnée : « À évaluer », non étudié ; cours lu : découvert', () => {
  const o = objective('maths', 'suites', 'maths.suites.o4');
  const none = evaluateObjective(o, 'maths', []);
  assert.equal(none.toAssess, true);
  assert.equal(none.state, 'not_studied');
  assert.ok(none.dimensions.every((d) => d.status === 'to_assess'));
  const read = evaluateObjective(o, 'maths', [act({ kind: 'lesson', refId: 'maths-suites', evidence: [] })]);
  assert.equal(read.state, 'discovered');
  assert.equal(read.toAssess, true, 'lire un cours n’est pas une preuve');
});

test('flashcards seules : connaissance acquise (auto-évaluation), jamais la maîtrise', () => {
  const d = deck('cards-maths-derivees');
  const acts = [0, 1].map((k) => act({ kind: 'flashcards', refId: d.id, chapterId: 'derivation', startedAt: T0 + k * DAY, evidence: scoreDeck(d, d.cards.map(() => true), T0 + k * DAY).evidence }));
  const p = evaluateObjective(objective('maths', 'derivation', 'maths.derivation.o1'), 'maths', acts);
  const know = p.dimensions.find((x) => x.id === 'connaissance')!;
  // Phase I : « dérivées usuelles » est un objectif de synthèse, travaillé dans les séances « composée » et « dérivées
  // successives ». Les cartes (auto-évaluation) restent des preuves affichées, mais ne suffisent plus seules : la
  // connaissance est « en cours » tant que ces séances ne l'ont pas confirmée.
  assert.equal(know.status, 'in_progress');
  assert.equal(know.selfReportedOnly, false);
  assert.equal(know.successes, 10, 'les cartes des deux jours restent comptées comme réponses');
  assert.equal(p.dimensions.find((x) => x.id === 'application')!.status, 'to_assess');
  assert.notEqual(p.state, 'mastered');
  assert.deepEqual(p.unassessable, [], 'les séances liées évaluent les trois niveaux');
  assert.deepEqual(p.travailleDans.map((x) => x.id), ['maths.derivation.o4', 'maths.derivation.o3']);
  assert.equal(p.succeeded.length, 5, 'les cartes réussies restent affichées');
});

test('erreur réelle : réponse fausse listée sans cause inventée, résolue après une réussite', () => {
  const o = objective('maths', 'suites', 'maths.suites.o4');
  const a1 = quizAct('quiz-maths-suites-1', [0, 0, 1, 0, 0], T0, 'maths', 'suites'); // q3 fausse
  const p1 = evaluateObjective(o, 'maths', [a1]);
  assert.equal(p1.errors.length, 1);
  assert.equal(p1.errors[0].identified, false);
  assert.equal(p1.errors[0].resolved, false);
  assert.deepEqual(p1.notYet.map((r) => r.itemId), ['quiz-maths-suites-1.q3']);
  assert.ok(p1.recommendations.some((r) => r.type === 'lesson' && r.section === 4));
  const a2 = quizAct('quiz-maths-suites-1', [0, 0, 0, 0, 0], T0 + DAY, 'maths', 'suites');
  const p2 = evaluateObjective(o, 'maths', [a1, a2]);
  assert.equal(p2.errors[0].resolved, true);
  assert.equal(p2.notYet.length, 0);
  assert.equal(p2.succeeded.find((r) => r.itemId === 'quiz-maths-suites-1.q3')!.attempts, 2, 'l’historique est conservé');
});

test('maîtrise : connaissance + compréhension + application, avec des situations et des jours différents', () => {
  const o = objective('chimie', 'acide-base', 'chimie.acide-base.o3');
  const ok = [0, 0, 0, 0, 0];
  const quizzes = [0, 1].map((k) => quizAct('quiz-chimie-acide-base-1', ok, T0 + k * DAY, 'chimie', 'acide-base'));
  const p1 = evaluateObjective(o, 'chimie', quizzes);
  assert.equal(p1.dimensions.find((d) => d.id === 'connaissance')!.status, 'acquired');
  assert.equal(p1.dimensions.find((d) => d.id === 'application')!.status, 'in_progress', 'un seul questionnaire refait : une seule situation');
  assert.equal(p1.state, 'consolidating');
  const lab = act({ kind: 'lab', refId: 'titration:practice', subjectId: 'chimie', chapterId: 'acide-base', startedAt: T0 + 2 * DAY, evidence: [{ competencyId: 'pct.dosage.calcul', label: 'calcul', outcome: 'success', independent: true, at: T0 + 2 * DAY, level: 'application' }] });
  const p2 = evaluateObjective(o, 'chimie', [...quizzes, lab]);
  assert.equal(p2.dimensions.find((d) => d.id === 'application')!.status, 'acquired');
  // Compréhension : aucune question de ce niveau dans l'objectif → impossible à déclarer maîtrisé.
  assert.deepEqual(o.dimensions, ['connaissance', 'comprehension', 'application']);
  assert.notEqual(p2.state, 'mastered');
  assert.ok(p2.unassessable.includes('comprehension'));
});

test('erreur détectée par le LAB : cause identifiée par une règle', () => {
  const o = objective('chimie', 'acide-base', 'chimie.acide-base.o2');
  const lab = act({ kind: 'lab', refId: 'titration:practice', subjectId: 'chimie', chapterId: 'acide-base', errors: [{ code: 'lab.titrage.debit', label: 'Débit trop rapide', competencyId: 'pct.dosage.equivalence', severity: 'minor' }], evidence: [{ competencyId: 'pct.dosage.equivalence', label: 'x', outcome: 'failure', independent: true, at: T0, level: 'application' }] });
  const p = evaluateObjective(o, 'chimie', [lab]);
  assert.deepEqual(p.errors.map((e) => [e.label, e.identified]), [['Débit trop rapide', true]]);
  assert.ok(p.recommendations.some((r) => r.type === 'lab'));
});

test('liste des chapitres : tout le programme, dans l’ordre, même non étudié', () => {
  const list = subjectChapters('maths', [quizAct('quiz-maths-suites-1', [0, 0, 0, 0, 0], T0, 'maths', 'suites')]);
  assert.deepEqual(list.map((c) => c.chapter.id), chaptersOf('maths').map((c) => c.id));
  assert.equal(list.find((c) => c.chapter.id === 'suites')!.state, 'consolidating');
  // Chapitre non travaillé : « non étudié », même avec ses objectifs rédigés (phase E : 4 séances).
  assert.equal(list.find((c) => c.chapter.id === 'isometries-espace')!.state, 'not_studied');
  assert.equal(list.find((c) => c.chapter.id === 'isometries-espace')!.objectives.length, 4);
  assert.equal(list.find((c) => c.chapter.id === 'coniques')!.state, 'not_studied');
  assert.equal(list[2].number, 3);
  // Une activité supprimée ou d'un autre élève n'est pas comptée : le journal filtre déjà par élève ; ici les supprimées.
  const del = evaluateChapter('maths', chaptersOf('maths')[2], 3, [{ ...quizAct('quiz-maths-suites-1', [0, 0, 0, 0, 0], T0, 'maths', 'suites'), deleted: true }]);
  assert.equal(del.state, 'not_studied');
});

/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { DECKS, QUIZZES } from '@/content/practice';
import { listSubChapters } from '@/content/referentiel';
import { CORRESPONDANCES } from '@/content/referentiel/correspondances';
import { manquants } from '@/content/parcours/prerequis';
import type { AttemptReport, LabMode } from '@/lab/core/types';
import { CURRICULUM, SIMULATION_ID } from '@/lab/simulations/titration/content';
import { evaluateCompetencies } from './competencies';
import { activityFromLabReport } from './integrations';
import { evaluateNotions } from './notions';
import { subjectChapters } from './objectives';
import { scoreDeck, scoreQuiz } from './practice';
import { simulationDeRefId } from './ressources';
import { deduireEtat, evaluerSousChapitres, sousChapitresAcquis, type PreuveSousChapitre } from './sousChapitres';
import type { Activity, Evidence } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 10).getTime();
let n = 0;
function act(p: Partial<Activity>): Activity {
  const at = p.startedAt ?? T0;
  return {
    id: `sc${n++}`, studentId: 's1', kind: 'quiz', subjectId: 'chimie', chapterId: 'acide-base', notions: [], title: 't', startedAt: at, endedAt: at + 300_000,
    activeMs: 300_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at, ...p,
  };
}
const DOSAGE = 'quiz-chimie-acide-base-1';
function quizAct(id: string, answers: (number | null)[], at: number, p: Partial<Activity> = {}): Activity {
  const qz = QUIZZES.find((q) => q.id === id)!;
  const r = scoreQuiz(qz, answers, at);
  return act({
    kind: 'quiz', refId: id, subjectId: qz.subjectId, chapterId: qz.chapterId, startedAt: at, evidence: r.evidence, errors: r.errors,
    result: { score: r.score, answers: qz.questions.map((x, i) => ({ prompt: x.prompt, answer: answers[i] === null ? '—' : x.choices[answers[i]!], correct: answers[i] === x.answer })) },
    ...p,
  });
}
const bon = (id: string) => QUIZZES.find((q) => q.id === id)!.questions.map((q) => q.answer);
const faux = (id: string) => QUIZZES.find((q) => q.id === id)!.questions.map((q) => (q.answer + 1) % q.choices.length);
const labAct = (at: number, competencyId: string, outcome: Evidence['outcome'], p: Partial<Activity> = {}) =>
  act({ kind: 'lab', refId: SIMULATION_ID, startedAt: at, evidence: [{ competencyId, label: competencyId, outcome, independent: true, at }], ...p });
const etat = (acts: Activity[], key: string) => evaluerSousChapitres(acts).etats.find((e) => e.key === key)!;
const EQ = 'chimie/acide-base/equivalence';

test('sous-chapitres : le journal n’est jamais modifié et les 242 sous-chapitres sont toujours rendus', () => {
  const acts = [quizAct(DOSAGE, bon(DOSAGE), T0), labAct(T0 + DAY, 'pct.dosage.equivalence', 'success'), act({ kind: 'lesson', refId: 'pct-dosage-acide-base' })];
  const avant = JSON.stringify(acts);
  const gel = (o: unknown): unknown => (o && typeof o === 'object' ? Object.freeze(Object.values(o).forEach(gel) ?? o) : o);
  gel(acts);
  const r = evaluerSousChapitres(acts);
  assert.equal(JSON.stringify(acts), avant);
  assert.equal(r.etats.length, 242);
  assert.deepEqual(r.etats.map((e) => e.key), listSubChapters().map((s) => s.key));
  // Sans aucune activité : tout est « non étudié », rien n'est inventé.
  for (const e of evaluerSousChapitres([]).etats) {
    assert.equal(e.etat, 'not_studied');
    assert.equal(e.preuves.length + e.consultations + e.questionsPosees, 0);
  }
});

test('sous-chapitres : consulter n’est pas pratiquer, pratiquer n’est pas maîtriser', () => {
  // Dix lectures du cours : « découvert », jamais plus.
  const lectures = Array.from({ length: 10 }, (_, i) => act({ kind: 'lesson', refId: 'pct-dosage-acide-base', startedAt: T0 + i * DAY }));
  const e = etat(lectures, EQ);
  assert.equal(e.etat, 'discovered');
  assert.equal(e.consultations, 10);
  assert.equal(e.preuves.length, 0);
  // Ouvert dix secondes sans le terminer : pas une consultation (même seuil que les objectifs).
  assert.equal(etat([act({ kind: 'lesson', refId: 'pct-dosage-acide-base', activeMs: 10_000, status: 'abandoned' })], EQ).etat, 'not_studied');
  // Une partie de cours qui ne fait que préparer (lien « prérequis ») n’expose pas le sous-chapitre visé : la partie 1
  // prépare le titrage, mais le titrage est exposé par les parties 2 et 5.
  assert.equal(etat(lectures, 'chimie/acide-base/titrage-ph-metrique').consultations, 10);
  // Une question posée par l'élève : la notion a été rencontrée, rien de plus.
  const q = etat([act({ kind: 'question', subjectId: 'maths', chapterId: 'suites', notions: ['recurrence'] })], 'maths/suites/raisonnement-recurrence');
  assert.equal(q.etat, 'discovered');
  assert.equal(q.questionsPosees, 1);
  // Un questionnaire réussi une fois : en consolidation, pas maîtrisé.
  const une = etat([quizAct(DOSAGE, bon(DOSAGE), T0)], EQ);
  assert.equal(une.etat, 'consolidating');
  assert.ok(une.niveaux.every((x) => x.status !== 'acquired'));
});

test('sous-chapitres : maîtrise réelle = tous les niveaux de la famille, avec les règles de confirmation existantes', () => {
  const j1 = quizAct(DOSAGE, bon(DOSAGE), T0);
  const j2 = quizAct(DOSAGE, bon(DOSAGE), T0 + DAY);
  const avantLab = etat([j1, j2], EQ);
  assert.deepEqual(avantLab.niveaux.map((x) => [x.id, x.status]), [['connaissance', 'acquired'], ['comprehension', 'acquired'], ['application', 'in_progress']]);
  assert.equal(avantLab.etat, 'consolidating', 'application : il manque une réussite dans une autre situation');
  assert.ok(avantLab.manque.some((m) => m.startsWith('application')));

  const lab = labAct(T0 + DAY + 3_600_000, 'pct.dosage.equivalence', 'success');
  const apres = etat([j1, j2, lab], EQ);
  assert.equal(apres.etat, 'mastered');
  assert.deepEqual(apres.manque, []);
  assert.ok(sousChapitresAcquis(evaluerSousChapitres([j1, j2, lab]).etats).has(EQ));
  // Le graphe des prérequis (phase B) reçoit cet acquis : la demi-équivalence ne réclame plus l'équivalence.
  const acquis = sousChapitresAcquis(evaluerSousChapitres([j1, j2, lab]).etats);
  assert.ok(!manquants('chimie/acide-base/demi-equivalence', acquis).includes(EQ));
  // Une démonstration LAB sans évaluation n'est qu'une consultation.
  assert.equal(etat([act({ kind: 'lab', refId: SIMULATION_ID, evidence: [] })], EQ).etat, 'discovered');
});

test('sous-chapitres : cartes « Je savais » (auto-déclarées) seules ne donnent jamais la maîtrise', () => {
  const deck = DECKS.find((d) => d.id === 'cards-maths-derivees')!;
  const acts = [0, 1, 2].map((i) => {
    const r = scoreDeck(deck, deck.cards.map(() => true), T0 + i * DAY);
    return act({ kind: 'flashcards', refId: deck.id, subjectId: 'maths', chapterId: 'derivation', startedAt: T0 + i * DAY, evidence: r.evidence });
  });
  const ln = etat(acts, 'maths/log-exp/logarithme-neperien');
  assert.equal(ln.etat, 'consolidating');
  assert.equal(ln.niveaux.find((x) => x.id === 'connaissance')!.selfReportedOnly, true);
  assert.notEqual(ln.niveaux.find((x) => x.id === 'comprehension')!.status, 'acquired');
});

test('sous-chapitres : une preuve n’est rattachée que si c’est certain (prérequis, compétence ambiguë, matière sans référentiel)', () => {
  // La carte c1 évalue un prérequis (dérivée de xⁿ) : elle n'évalue pas la dérivée d'une composée.
  const deck = DECKS.find((d) => d.id === 'cards-maths-derivees')!;
  const r = scoreDeck(deck, deck.cards.map(() => true), T0);
  const res = evaluerSousChapitres([act({ kind: 'flashcards', refId: deck.id, subjectId: 'maths', chapterId: 'derivation', evidence: r.evidence })]);
  assert.ok(res.nonRattachees.some((x) => x.itemId === 'cards-maths-derivees.c1' && x.motif === 'evalue-un-prerequis'));
  assert.equal(res.etats.find((e) => e.key === 'maths/derivation/derivee-fonction-composee-reciproque')!.preuves.length, 0);

  // Une compétence qui désigne plusieurs sous-chapitres : une preuve sans élément précis n'est pas devinée.
  const ambigue = Object.entries(CORRESPONDANCES).find(([ref, ls]) => ref.startsWith('competence:') && ls.filter((l) => l.nature === 'directe' || l.nature === 'partielle').length > 1)!;
  const competencyId = ambigue[0].slice('competence:'.length);
  const ex = act({ kind: 'exercise', subjectId: 'maths', evidence: [{ competencyId, label: competencyId, outcome: 'success', independent: true, at: T0 }] });
  const r2 = evaluerSousChapitres([ex]);
  assert.deepEqual(r2.nonRattachees.map((x) => x.motif), ['competence-ambigue']);
  assert.ok(r2.etats.every((e) => e.preuves.length === 0));

  // Anglais : pas encore de référentiel. La preuve reste dans le journal, signalée, sans sous-chapitre inventé.
  const en = quizAct('quiz-anglais-grammar-1', bon('quiz-anglais-grammar-1'), T0);
  const r3 = evaluerSousChapitres([en]);
  assert.ok(r3.nonRattachees.length > 0 && r3.nonRattachees.every((x) => x.motif === 'matiere-sans-referentiel'));
  assert.deepEqual(evaluerSousChapitres([en], 'anglais').etats, []);
});

test('sous-chapitres : anciennes données (sans élément précis, sans niveau, matière « PCT ») lues comme avant', () => {
  const recent = quizAct(DOSAGE, bon(DOSAGE), T0);
  const ancien = { ...recent, id: 'ancien', evidence: recent.evidence.map(({ itemId: _i, level: _l, ...e }) => e) };
  const a = etat([recent], EQ);
  const b = etat([ancien], EQ);
  assert.deepEqual(b.niveaux.map((x) => [x.id, x.status, x.attempts]), a.niveaux.map((x) => [x.id, x.status, x.attempts]));
  // Activité LAB enregistrée sous l'ancienne matière « PCT » : le contenu (dosage) la rattache à la chimie.
  const pct = labAct(T0, 'pct.dosage.equivalence', 'success', { subjectId: 'pct', chapterId: 'dosage' });
  assert.equal(etat([pct], EQ).preuves.length, 1);
});

test('sous-chapitres : contenus absents ou non évaluables signalés, jamais présumés acquis', () => {
  const tous = evaluerSousChapitres([]).etats;
  // Sans aucun exercice : chaque niveau est signalé non évaluable (philosophie, sans séance ; l'informatique en a depuis
  // l'étape 78 et la SVTEEHB depuis l'étape 79). Niveaux de la famille « lettres ».
  const securite = tous.find((e) => e.key === 'philosophie/politique/justice')!;
  assert.ok(securite.niveauxSansEvaluation.length > 0 && securite.niveauxSansEvaluation.length === securite.niveaux.length, JSON.stringify(securite.niveauxSansEvaluation));
  assert.ok(securite.manque.every((m) => m.includes('aucun exercice MHÉVORA')));
  // Physique : la séance « Unités SI » rend ses trois niveaux évaluables.
  assert.deepEqual(tous.find((e) => e.key === 'physique/mesures/unites-si')!.niveauxSansEvaluation, []);
  // Phase I : plus aucun sous-chapitre de mathématiques n'est « sans cours » ; la tangente aux coniques est couverte par
  // son complément de cours et reste évaluable par sa séance.
  const tangente = tous.find((e) => e.key === 'maths/coniques/tangente')!;
  assert.equal(tangente.couverture, 'couvert');
  assert.deepEqual(tangente.niveauxSansEvaluation, []);
  assert.ok(!tous.some((e) => e.key.startsWith('maths/') && e.couverture === 'sans-cours'));
  // Philosophie : niveaux de la famille « lettres » ; la dissertation n'a pas encore d'exercice évalué.
  const diss = tous.find((e) => e.key === 'philosophie/methodologie/techniques-dissertation')!;
  assert.deepEqual(diss.niveaux.map((x) => x.id), ['connaissance', 'analyse', 'argumentation', 'expression']);
  assert.ok(diss.niveauxSansEvaluation.includes('expression'));
  // Niveaux évaluables d'après les contenus existants : questions, cartes et compétences du LAB (application).
  assert.deepEqual(tous.find((e) => e.key === EQ)!.niveauxSansEvaluation, []);
  // Chimie (étape 77) : la séance « Choisir un indicateur coloré » rend aussi ses trois niveaux évaluables.
  assert.deepEqual(tous.find((e) => e.key === 'chimie/acide-base/indicateurs-colores')!.niveauxSansEvaluation, []);
  // Un sous-chapitre dont un niveau n'est pas évaluable ne peut jamais être maîtrisé.
  for (const e of tous) if (e.niveauxSansEvaluation.length) assert.notEqual(e.etat, 'mastered');
  // Chaque sous-chapitre porte son type de savoir (phase A).
  assert.ok(tous.every((e) => e.typeSavoir));
});

test('sous-chapitres : évaluation seulement partielle → jamais maîtrisé, même si tous les niveaux sont réussis', () => {
  const key = 'chimie/acide-base/titrage-ph-metrique';
  const preuves: PreuveSousChapitre[] = [];
  for (const [i, level] of (['connaissance', 'comprehension', 'application'] as const).entries())
    for (const d of [0, 1, 2])
      preuves.push({ activityId: `p${i}${d}`, kind: 'quiz', competencyId: 'x', level, outcome: 'success', verified: true, selfReported: false, context: `quiz:c${d}`, at: T0 + d * DAY + i, nature: 'partielle' });
  const partiel = deduireEtat(key, { consultations: 0, questionsPosees: 0, preuves });
  assert.ok(partiel.niveaux.every((x) => x.status === 'acquired'));
  assert.equal(partiel.evaluationPartielle, true);
  assert.equal(partiel.etat, 'consolidating');
  assert.ok(partiel.manque.some((m) => m.includes('partie')));
  const direct = deduireEtat(key, { consultations: 0, questionsPosees: 0, preuves: preuves.map((p) => ({ ...p, nature: 'directe' as const })) });
  assert.equal(direct.etat, 'mastered');
});

test('sous-chapitres : difficulté (règle existante), activités supprimées ou non confirmées ignorées', () => {
  const echecs = [quizAct(DOSAGE, faux(DOSAGE), T0), quizAct(DOSAGE, faux(DOSAGE), T0 + DAY)];
  const e = etat(echecs, EQ);
  assert.equal(e.difficulte, true);
  assert.equal(e.etat, 'consolidating');
  const ignorees = [
    quizAct(DOSAGE, bon(DOSAGE), T0, { deleted: true }),
    quizAct(DOSAGE, bon(DOSAGE), T0, { classification: { source: 'auto', confidence: 0.4, status: 'pending' } }),
  ];
  assert.equal(etat(ignorees, EQ).etat, 'not_studied');
});

test('sous-chapitres : les mécanismes existants donnent les mêmes résultats qu’avant (aucune règle concurrente)', () => {
  const acts = [quizAct(DOSAGE, bon(DOSAGE), T0), quizAct(DOSAGE, faux(DOSAGE), T0 + DAY), labAct(T0 + DAY, 'pct.dosage.equivalence', 'success')];
  const avant = JSON.stringify([evaluateCompetencies(acts), evaluateNotions(acts), subjectChapters('chimie', acts)]);
  evaluerSousChapitres(acts);
  assert.equal(JSON.stringify([evaluateCompetencies(acts), evaluateNotions(acts), subjectChapters('chimie', acts)]), avant);
  // Même jugement de niveau que les objectifs du chapitre (règle partagée judgeDimension).
  const obj = subjectChapters('chimie', acts).find((c) => c.chapter.id === 'acide-base')!.objectives;
  assert.ok(obj.length > 0);
});

/** Activité LAB produite par le VRAI convertisseur du journal (integrations.ts) : refId = `${simulation}:${mode}`. */
function labReel(mode: LabMode, at: number, competencies: AttemptReport['competencies'] = []): Activity {
  const report: AttemptReport = { simulationId: SIMULATION_ID, mode, startedAt: at, finishedAt: at + 10 * 60_000, score: 70, mistakes: [], steps: [], competencies };
  const a = activityFromLabReport(report, { id: SIMULATION_ID, title: 'Dosage acide fort – base forte', curriculum: CURRICULUM });
  return act({ ...a, id: `${a.id}_${n++}`, updatedAt: a.endedAt });
}

test('sous-chapitres : LAB au format réel du journal « simulation:mode » (défaut corrigé en phase 4.0)', () => {
  const demo = labReel('demo', T0);
  assert.equal(demo.refId, `${SIMULATION_ID}:demo`, 'format réel produit par le journal');
  assert.equal(simulationDeRefId(demo.refId!), SIMULATION_ID);
  assert.equal(simulationDeRefId(SIMULATION_ID), SIMULATION_ID, 'format sans mode toujours lu');
  // La démonstration observée compte comme une consultation des sous-chapitres reliés à la simulation.
  const relies = ['chimie/acide-base/titrage-ph-metrique', EQ, 'chimie/acide-base/indicateurs-colores'];
  const apres = evaluerSousChapitres([demo]).etats;
  for (const k of relies) {
    const e = apres.find((x) => x.key === k)!;
    assert.equal(e.consultations, 1, k);
    assert.equal(e.preuves.length, 0, `${k} : observer n'est pas prouver`);
    assert.notEqual(e.etat, 'mastered');
  }
  assert.equal(etat([demo], EQ).etat, 'discovered');
  assert.equal(apres.reduce((t, e) => t + e.consultations, 0), relies.length, 'aucun autre sous-chapitre touché');
  // Même résultat qu'avec l'ancien format sans mode (compatibilité).
  const ancien = { ...demo, refId: SIMULATION_ID };
  assert.deepEqual(evaluerSousChapitres([ancien]).etats.map((e) => e.consultations), apres.map((e) => e.consultations));
  // Dix démonstrations : toujours « découvert », jamais maîtrisé.
  const dix = Array.from({ length: 10 }, (_, i) => labReel('demo', T0 + i * DAY));
  assert.equal(etat(dix, EQ).etat, 'discovered');
  assert.equal(etat(dix, EQ).consultations, 10);
  // Modes guidé et pratique : des preuves (règles existantes), pas une consultation ; seul le mode pratique est vérifié.
  const comp = [{ id: 'pct.dosage.equivalence', label: 'Équivalence', mastered: true }];
  const guide = etat([labReel('guided', T0, comp)], EQ);
  assert.equal(guide.consultations, 0);
  assert.equal(guide.preuves.length, 1);
  assert.equal(guide.preuves[0].verified, false);
  const pratique = etat([labReel('practice', T0, comp)], EQ);
  assert.equal(pratique.consultations, 0);
  assert.equal(pratique.preuves[0].verified, true);
  assert.equal(pratique.preuves[0].level, 'application');
  // Une démonstration de moins d'une minute non terminée ne compte pas (même seuil que les cours).
  assert.equal(etat([{ ...demo, status: 'abandoned', activeMs: 30_000 } as Activity], EQ).consultations, 0);
});

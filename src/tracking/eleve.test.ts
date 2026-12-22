import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getLesson } from '@/content';
import { manquants } from '@/content/parcours/prerequis';
import { QUIZZES } from '@/content/practice';
import { listSubChapters } from '@/content/referentiel';
import type { AttemptReport } from '@/lab/core/types';
import { CURRICULUM, SIMULATION_ID } from '@/lab/simulations/titration/content';
import { diagnostiquerErreurs } from './difficultes';
import {
  calculerEtatEleve,
  etatEleve,
  prerequisFragiles,
  progression,
  remettreAZeroStatistiques,
  situationPrerequis,
  statistiquesCacheEleve,
  viderCacheEleve,
} from './eleve';
import { activityFromLabReport } from './integrations';
import { resolveEvidence } from './objectives';
import { observer } from './observations';
import { orienter } from './orientation';
import { scoreQuiz } from './practice';
import { evaluerSousChapitres, sousChapitresAcquis } from './sousChapitres';
import type { Activity } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 10).getTime();
let n = 0;
function act(p: Partial<Activity>): Activity {
  const at = p.startedAt ?? T0;
  return {
    id: `el${n++}`, studentId: 's1', kind: 'quiz', subjectId: 'chimie', chapterId: 'acide-base', notions: [], title: 't', startedAt: at, endedAt: at + 300_000,
    activeMs: 300_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at, ...p,
  };
}
/** Questionnaire réel ; `rate` : indices des questions manquées (le choix enregistré est celui qui suit la bonne réponse). */
function quizAct(id: string, rate: number[], at: number): Activity {
  const qz = QUIZZES.find((q) => q.id === id)!;
  const answers = qz.questions.map((q, i) => (rate.includes(i) ? (q.answer + 1) % q.choices.length : q.answer));
  const r = scoreQuiz(qz, answers, at);
  return act({
    kind: 'quiz', refId: id, subjectId: qz.subjectId, chapterId: qz.chapterId, startedAt: at, evidence: r.evidence, errors: r.errors,
    result: { score: r.score, answers: qz.questions.map((x, i) => ({ prompt: x.prompt, answer: x.choices[answers[i]], correct: answers[i] === x.answer })) },
  });
}
const lecture = (lessonId: string, at = T0) => {
  const l = getLesson(lessonId)!;
  return act({ kind: 'lesson', refId: lessonId, subjectId: l.subjectId, chapterId: l.chapterId ?? l.chapter, startedAt: at });
};
function labReel(mode: AttemptReport['mode'], at: number, mastered: boolean): Activity {
  const report: AttemptReport = {
    simulationId: SIMULATION_ID, mode, startedAt: at, finishedAt: at + 600_000, score: 60, steps: [],
    mistakes: mastered ? [] : [{ code: 'calcul.inversion', title: 'Inversion', competencyId: 'pct.dosage.calcul', severity: 'major' } as never],
    competencies: [{ id: 'pct.dosage.equivalence', label: 'Équivalence', mastered }],
  };
  const a = activityFromLabReport(report, { id: SIMULATION_ID, title: 'Dosage', curriculum: CURRICULUM });
  return act({ ...a, id: `${a.id}_${n++}`, updatedAt: a.endedAt });
}

const DOSAGE = 'quiz-chimie-acide-base-1';
const COMPLEXES = QUIZZES.find((q) => q.subjectId === 'maths')!.id;
/** Journal varié : cours, questionnaires réussis et manqués, LAB au format réel, question, activité supprimée ou en attente, autre matière. */
function journalVarie(): Activity[] {
  return [
    lecture('pct-dosage-acide-base'),
    lecture('chimie-ph-eau', T0 + 1000),
    lecture('maths-arithmetique', T0 + 2000),
    quizAct(DOSAGE, [], T0 + DAY),
    quizAct(DOSAGE, [0, 1], T0 + 2 * DAY),
    quizAct(DOSAGE, [], T0 + 3 * DAY),
    quizAct(COMPLEXES, [0], T0 + 3 * DAY),
    labReel('demo', T0 + 4 * DAY, true),
    labReel('guided', T0 + 5 * DAY, false),
    labReel('practice', T0 + 6 * DAY, true),
    act({ kind: 'question', subjectId: 'maths', chapterId: null, notions: ['recurrence'], startedAt: T0 + 6 * DAY }),
    { ...quizAct(DOSAGE, [2], T0 + 7 * DAY), deleted: true },
    { ...quizAct(DOSAGE, [3], T0 + 7 * DAY), classification: { source: 'auto', confidence: 0.4, status: 'pending' } },
    quizAct('quiz-anglais-grammar-1', [0], T0 + 8 * DAY),
  ];
}
const MATIERES = ['maths', 'physique', 'chimie', 'informatique', 'svt', 'philosophie', 'anglais'] as const;

test('état central : chaque partie est identique au calcul séparé qu’elle remplace (C, D, E et prérequis)', () => {
  for (const j of [[], journalVarie(), journalVarie().slice(0, 4), [lecture('maths-complexes')]]) {
    const etat = calculerEtatEleve(j);
    // Progression (C), pour tout le référentiel et pour chaque matière.
    assert.deepEqual(progression(etat), evaluerSousChapitres(j));
    for (const m of MATIERES) assert.deepEqual(progression(etat, m), evaluerSousChapitres(j, m), m);
    assert.deepEqual([...etat.acquis], [...sousChapitresAcquis(evaluerSousChapitres(j).etats)]);
    // Erreurs observées et preuves (D).
    assert.deepEqual(etat.observations, observer(j));
    assert.deepEqual(etat.preuves, j.filter((a) => !a.deleted && a.classification.status === 'confirmed').flatMap(resolveEvidence));
    // Prérequis (B, E) : même ordre que `manquants`, mêmes situations, pour les 242 sous-chapitres.
    assert.equal(etat.prerequis.size, 242);
    for (const sc of listSubChapters()) {
      const p = etat.prerequis.get(sc.key)!;
      assert.deepEqual(p.map((x) => x.key), manquants(sc.key, new Set()), sc.key);
      assert.deepEqual(prerequisFragiles(etat, sc.key).map((x) => x.key), manquants(sc.key, etat.acquis), sc.key);
      for (const x of p) assert.equal(x.situation, situationPrerequis(x.key, etat.acquis, etat.parCle.get(x.key)));
    }
  }
});

test('état central : une seule évaluation pour toutes les lectures d’un même journal', () => {
  const j = journalVarie();
  viderCacheEleve();
  remettreAZeroStatistiques();
  orienter(j);
  orienter(j, 'chimie');
  orienter(j, 'maths');
  diagnostiquerErreurs(j);
  diagnostiquerErreurs(j, 'chimie');
  orienter([...j]); // copie du même journal (mêmes activités) : reconnue
  // Une orientation lit l'état deux fois (directement, puis par le bilan des erreurs depuis la phase 4.2) : 4 × 2 + 2 lectures.
  assert.deepEqual(statistiquesCacheEleve(), { calculs: 1, lectures: 10 });
  assert.equal(etatEleve(j), etatEleve([...j]), 'le même état est rendu, sans recopie');
  // Les fonctions publiques donnent toujours le même résultat, avec ou sans cache.
  const avec = JSON.stringify([orienter(j, 'chimie'), diagnostiquerErreurs(j)]);
  viderCacheEleve();
  assert.equal(JSON.stringify([orienter(j, 'chimie'), diagnostiquerErreurs(j)]), avec);
});

test('état central : tout changement du journal (comme le fait le magasin) provoque un nouveau calcul exact', () => {
  const j = journalVarie();
  viderCacheEleve();
  remettreAZeroStatistiques();
  const e1 = etatEleve(j);
  // Le magasin ajoute : nouveau tableau, nouvelle activité.
  const ajout = [...j, labReel('practice', T0 + 9 * DAY, true)];
  const e2 = etatEleve(ajout);
  assert.notEqual(e2, e1);
  assert.equal(e2.preuves.length, e1.preuves.length + 1);
  assert.deepEqual(progression(e2), evaluerSousChapitres(ajout));
  // Le magasin modifie : nouvel objet pour l'activité changée (ici supprimée).
  const supprime = ajout.map((a, i) => (i === 3 ? { ...a, deleted: true, updatedAt: a.updatedAt + 1 } : a));
  const e3 = etatEleve(supprime);
  assert.notEqual(e3, e2);
  assert.deepEqual(progression(e3), evaluerSousChapitres(supprime));
  // Même tableau modifié sur place (ajout ou remplacement) : détecté aussi.
  const surPlace = [...j];
  const avant = etatEleve(surPlace);
  surPlace.push(quizAct(DOSAGE, [], T0 + 10 * DAY));
  assert.notEqual(etatEleve(surPlace), avant);
  assert.deepEqual(progression(etatEleve(surPlace)), evaluerSousChapitres(surPlace));
  surPlace[0] = { ...surPlace[0], deleted: true };
  assert.deepEqual(progression(etatEleve(surPlace)), evaluerSousChapitres(surPlace));
  // Ordre changé : nouveau calcul (le résultat ne doit pas être deviné).
  const avantCalculs = statistiquesCacheEleve().calculs;
  etatEleve([...j].reverse());
  assert.equal(statistiquesCacheEleve().calculs, avantCalculs + 1);
  // Revenir à un journal récent : il est encore en cache.
  etatEleve(j);
  assert.equal(statistiquesCacheEleve().calculs, avantCalculs + 1);
  // Mémoire bornée : seuls les derniers journaux sont gardés pour reconnaître une copie ; le plus récent l'est toujours.
  const suite = Array.from({ length: 6 }, (_, i) => [...j, quizAct(DOSAGE, [i % 4], T0 + (20 + i) * DAY)]);
  for (const x of suite) etatEleve(x);
  const c = statistiquesCacheEleve().calculs;
  etatEleve([...suite[5]]);
  assert.equal(statistiquesCacheEleve().calculs, c, 'copie du dernier journal reconnue');
  etatEleve([...suite[0]]);
  assert.equal(statistiquesCacheEleve().calculs, c + 1, 'un journal ancien (copie) est recalculé : rien n’est gardé indéfiniment');
});

test('état central : lecture seule, journal jamais modifié, réponses indépendantes entre lecteurs', () => {
  const j = journalVarie();
  const avant = JSON.stringify(j);
  viderCacheEleve();
  const etat = etatEleve(j);
  assert.throws(() => {
    (etat.sousChapitres as unknown as unknown[]).push({});
  }, TypeError);
  assert.throws(() => {
    (etat.sousChapitres[0] as { etat: string }).etat = 'mastered';
  }, TypeError);
  assert.throws(() => {
    (etat.prerequis.get('chimie/acide-base/demi-equivalence') as unknown as { situation: string }[])[0].situation = 'maitrise';
  }, TypeError);
  assert.throws(() => {
    (etat.observations as unknown as unknown[]).length = 0;
  }, TypeError);
  // Un lecteur qui abîme sa réponse ne change pas celle du lecteur suivant.
  const o = orienter(j, 'chimie');
  const reference = JSON.stringify(orienter(j, 'chimie'));
  for (const s of o.sousChapitres) {
    s.prerequis.length = 0;
    s.prerequisManquants.push('inventé');
  }
  const d = diagnostiquerErreurs(j);
  for (const x of d.erreurs) x.prerequisFragiles.push('inventé');
  assert.equal(JSON.stringify(orienter(j, 'chimie')), reference);
  assert.ok(!JSON.stringify(diagnostiquerErreurs(j)).includes('inventé'));
  assert.equal(JSON.stringify(j), avant, 'le journal n’est jamais modifié');
});

test('état central : les règles validées restent celles des phases précédentes (aucun seuil, aucune maîtrise inventée)', () => {
  // Lire dix fois un cours ne rend rien « maîtrisé » ; une démonstration LAB au format réel compte comme consultation.
  const lu = Array.from({ length: 10 }, (_, i) => lecture('pct-dosage-acide-base', T0 + i * DAY));
  const etat = etatEleve([...lu, labReel('demo', T0 + 11 * DAY, true)]);
  assert.equal(etat.acquis.size, 0);
  const eq = etat.parCle.get('chimie/acide-base/equivalence')!;
  assert.equal(eq.etat, 'discovered');
  assert.equal(eq.consultations, 11);
  assert.equal(etat.prerequis.get('chimie/acide-base/demi-equivalence')!.find((p) => p.key === 'chimie/acide-base/equivalence')!.situation, 'a-consolider');
  // L'état ne dépend pas de la date du jour : aucun des modules qu'il assemble ne la lit.
  for (const f of ['eleve.ts', 'sousChapitres.ts', 'observations.ts', 'objectives.ts', 'competencies.ts', 'notions.ts', 'ressources.ts']) {
    const texte = fs.readFileSync(path.join(__dirname, f), 'utf8');
    assert.ok(!/Date\.now\(\)|new Date\(\)/.test(texte), `${f} lit la date du jour`);
  }
  // L'orientation et les difficultés lisent l'état central au lieu de recalculer la progression ou les erreurs.
  for (const f of ['orientation.ts', 'difficultes.ts']) {
    const texte = fs.readFileSync(path.join(__dirname, f), 'utf8');
    assert.ok(texte.includes('etatEleve('), `${f} ne lit pas l’état central`);
    assert.ok(!/evaluerSousChapitres\(|observer\(|resolveEvidence\)|manquants\(/.test(texte), `${f} recalcule ce que l’état central fournit`);
  }
});

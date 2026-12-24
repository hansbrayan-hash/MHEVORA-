import { getSeance } from '@/content/seances';
/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { getLesson } from '@/content';
import { CATALOGUE_ERREURS, erreur } from '@/content/parcours/erreurs';
import { QUIZZES } from '@/content/practice';
import { TITRES_SECTIONS } from '@/content/referentiel/correspondances';
import { SIMULATION_ID } from '@/lab/simulations/titration/content';
import { diagnostiquerErreurs, erreursActivesDuSousChapitre, observer, remediation } from './difficultes';
import { orienter } from './orientation';
import { scoreQuiz } from './practice';
import { evaluerSousChapitres } from './sousChapitres';
import { computeStats } from './stats';
import { subjectChapters } from './objectives';
import type { Activity, Evidence } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 10).getTime();
let n = 0;
function act(p: Partial<Activity>): Activity {
  const at = p.startedAt ?? T0;
  return {
    id: `df${n++}`, studentId: 's1', kind: 'quiz', subjectId: 'chimie', chapterId: 'acide-base', notions: [], title: 't', startedAt: at, endedAt: at + 300_000,
    activeMs: 300_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at, ...p,
  };
}
/** Questionnaire enregistré comme l'écran d'entraînement le fait (réponses, preuves, erreurs). */
function quizAct(id: string, answers: (number | null)[], at: number, p: Partial<Activity> = {}): Activity {
  const qz = QUIZZES.find((q) => q.id === id)!;
  const r = scoreQuiz(qz, answers, at);
  return act({
    kind: 'quiz', refId: id, subjectId: qz.subjectId, chapterId: qz.chapterId, startedAt: at, evidence: r.evidence, errors: r.errors,
    result: { score: r.score, correct: r.correct, total: r.total, answers: qz.questions.map((x, i) => ({ prompt: x.prompt, answer: answers[i] === null || answers[i] === undefined ? '—' : x.choices[answers[i]!], correct: answers[i] === x.answer })) },
    ...p,
  });
}
const bonnes = (id: string) => QUIZZES.find((q) => q.id === id)!.questions.map((q) => q.answer);
/** Toutes justes sauf la question `qi`, à laquelle on répond `choix`. */
const sauf = (id: string, qi: number, choix: number | null) => bonnes(id).map((a, i) => (i === qi ? choix : a));
/** Activité LAB enregistrée comme integrations.ts le fait (refId « simulation:mode »). */
function labAct(at: number, codes: { code: string; competencyId?: string }[], evidence: Partial<Evidence>[] = [], refId = `${SIMULATION_ID}:practice`): Activity {
  return act({
    kind: 'lab', refId, startedAt: at,
    errors: codes.map((c) => ({ code: `lab.${c.code}`, label: c.code, competencyId: c.competencyId })),
    evidence: evidence.map((e) => ({ competencyId: 'pct.dosage.calcul', label: 'x', outcome: 'success', independent: true, at, level: 'application', ...e })),
  });
}
const DOSAGE = 'quiz-chimie-acide-base-1';
const COMPLEXES = 'quiz-maths-complexes-1';
const diag = (acts: Activity[], id: string) => diagnostiquerErreurs(acts).erreurs.find((d) => d.erreur.id === id);

test('difficultés : journal jamais modifié ; vide → rien ; activités supprimées ou non confirmées ignorées', () => {
  const acts = [quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0), labAct(T0, [{ code: 'calcul.inversion', competencyId: 'pct.dosage.calcul' }])];
  const avant = JSON.stringify(acts);
  const gel = (o: unknown): unknown => (o && typeof o === 'object' ? Object.freeze(Object.values(o).forEach(gel) ?? o) : o);
  gel(acts);
  diagnostiquerErreurs(acts);
  assert.equal(JSON.stringify(acts), avant);
  assert.deepEqual(diagnostiquerErreurs([]), { erreurs: [], nonClassees: [] });
  const ignorees = [
    quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0, { deleted: true }),
    quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0, { classification: { source: 'auto', confidence: 0.4, status: 'pending' } }),
  ];
  assert.deepEqual(observer(ignorees), []);
});

test('difficultés : un choix de réponse est une hypothèse ; répété dans deux activités, il devient probable', () => {
  const une = diag([quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0)], 'maths.complexes.module-somme')!;
  assert.equal(une.certitude, 'hypothese');
  assert.ok(une.lecture.some((l) => l.startsWith('Hypothèse')));
  const deux = diag([quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0), quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0 + DAY)], 'maths.complexes.module-somme')!;
  assert.equal(deux.certitude, 'probable');
  assert.equal(deux.activites, 2);
});

test('difficultés : une réponse fausse sans indice reste non classée, avec sa raison (jamais rangée de force)', () => {
  // 25 au lieu de 5 : oubli de la racine — aucune erreur documentée pour ce choix.
  const b = diagnostiquerErreurs([quizAct(COMPLEXES, sauf(COMPLEXES, 0, 2), T0)]);
  assert.deepEqual(b.erreurs, []);
  assert.equal(b.nonClassees.length, 1);
  assert.equal(b.nonClassees[0].motif, 'aucun-indice');
  assert.deepEqual(b.nonClassees[0].sousChapitres, ['maths/complexes/module'], 'rattachée au sous-chapitre de la question, comme la progression');
  // Sans réponse, ancienne donnée sans réponses enregistrées, code inconnu, constat LAB sans cause.
  // Question non répondue : le suivi existant n'enregistre aucune erreur (ni réussite ni échec) ; rien n'est inventé.
  assert.deepEqual(diagnostiquerErreurs([quizAct(COMPLEXES, sauf(COMPLEXES, 0, null), T0)]), { erreurs: [], nonClassees: [] });
  // Si une erreur arrive pourtant avec « — » comme réponse (donnée importée) : « sans réponse », jamais devinée.
  const importee = quizAct(COMPLEXES, sauf(COMPLEXES, 0, null), T0, { errors: [{ code: `${COMPLEXES}.q1`, label: 'x' }] });
  assert.equal(diagnostiquerErreurs([importee]).nonClassees[0].motif, 'sans-reponse');
  const ancienne = quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0);
  delete ancienne.result;
  assert.equal(diagnostiquerErreurs([ancienne]).nonClassees[0].motif, 'reponse-inconnue');
  assert.deepEqual(diagnostiquerErreurs([ancienne]).erreurs, []);
  assert.equal(diagnostiquerErreurs([act({ errors: [{ code: 'serveur.xyz', label: 'x' }] })]).nonClassees[0].motif, 'code-inconnu');
  const faux = diagnostiquerErreurs([labAct(T0, [{ code: 'calcul.faux', competencyId: 'pct.dosage.calcul' }])]);
  assert.deepEqual(faux.erreurs, []);
  assert.equal(faux.nonClassees[0].motif, 'constat-non-diagnostique');
  assert.deepEqual(faux.nonClassees[0].sousChapitres, ['chimie/acide-base/equivalence']);
});

test('difficultés : une règle du LAB identifie l’erreur (format réel « simulation:mode » et anciennes données)', () => {
  for (const refId of [`${SIMULATION_ID}:practice`, `${SIMULATION_ID}:guided`, SIMULATION_ID]) {
    const d = diag([labAct(T0, [{ code: 'calcul.inversion', competencyId: 'pct.dosage.calcul' }], [], refId)], 'chimie.dosage.inversion-volumes');
    assert.equal(d?.certitude, 'identifiee', refId);
  }
  // La règle la plus précise l'emporte ; une règle aux causes multiples ne donne qu'une hypothèse.
  const ind = diagnostiquerErreurs([labAct(T0, [{ code: 'solutions.indicateur.aucun', competencyId: 'pct.dosage.indicateur' }])]);
  assert.deepEqual(ind.erreurs.map((d) => d.erreur.id), ['chimie.dosage.indicateur-absent']);
  assert.equal(diag([labAct(T0, [{ code: 'lecture.menisque', competencyId: 'pct.dosage.lecture' }])], 'chimie.dosage.lecture-parallaxe')?.certitude, 'hypothese');
  // Code réservé aux outils de correction futurs.
  assert.equal(diag([act({ kind: 'correction', errors: [{ code: 'erreur:maths.limites.tvi-unicite', label: 'x' }] })], 'maths.limites.tvi-unicite')?.certitude, 'identifiee');
  assert.equal(diagnostiquerErreurs([act({ errors: [{ code: 'erreur:inexistante', label: 'x' }] })]).nonClassees[0].motif, 'code-inconnu');
});

test('difficultés : correction prouvée seulement par des réussites APRÈS la dernière apparition (règle de base existante)', () => {
  const erreurLab = labAct(T0, [{ code: 'calcul.inversion', competencyId: 'pct.dosage.calcul' }]);
  assert.equal(diag([erreurLab], 'chimie.dosage.inversion-volumes')!.correction.etat, 'active');
  // Même jour : deux réussites (q2 et q3), mais un seul jour → en voie de correction.
  const j1 = quizAct(DOSAGE, bonnes(DOSAGE), T0 + DAY);
  const enVoie = diag([erreurLab, j1], 'chimie.dosage.inversion-volumes')!;
  assert.equal(enVoie.correction.etat, 'en-voie-de-correction');
  assert.ok(enVoie.correction.manque.includes('une réussite un autre jour'));
  assert.ok(enVoie.lecture.some((l) => l.includes('inattention')));
  // Un autre jour, LAB réussi en mode pratique (compétence « calcul ») → corrigée.
  const j2 = labAct(T0 + 2 * DAY, [], [{ competencyId: 'pct.dosage.calcul', outcome: 'success' }]);
  assert.equal(diag([erreurLab, j1, j2], 'chimie.dosage.inversion-volumes')!.correction.etat, 'corrigee');
  // Une réussite en mode guidé (non autonome) ne prouve rien.
  const guide = labAct(T0 + 2 * DAY, [], [{ competencyId: 'pct.dosage.calcul', outcome: 'success', independent: false }], `${SIMULATION_ID}:guided`);
  assert.equal(diag([erreurLab, j1, guide], 'chimie.dosage.inversion-volumes')!.correction.etat, 'en-voie-de-correction');
  // Réussites AVANT l'erreur : ne comptent pas. Et une nouvelle apparition remet l'erreur en « active ».
  assert.equal(diag([j1, j2, labAct(T0 + 3 * DAY, [{ code: 'calcul.inversion' }])], 'chimie.dosage.inversion-volumes')!.correction.etat, 'active');
  // Sans élément MHÉVORA pour la vérifier : jamais « corrigée », le critère est donné.
  const philo = diag([quizAct('quiz-philo-methode-1', sauf('quiz-philo-methode-1', 2, 2), T0)], 'philosophie.dissertation.citation-preuve')!;
  assert.equal(philo.correction.etat, 'non-verifiable');
  assert.ok(philo.correction.manque[0].includes('dissertation corrigée'));
});

test('difficultés : remédiation faite uniquement d’activités existantes ; un manque est signalé, jamais comblé', () => {
  for (const e of CATALOGUE_ERREURS) {
    const r = remediation(e);
    assert.equal(r.etapes.length > 0, true);
    for (const et of r.etapes)
      for (const a of et.activites) {
        if (a.kind === 'lesson') assert.ok(getLesson(a.lessonId) && `${a.lessonId}#${a.section}` in TITRES_SECTIONS, `${e.id} : ${a.lessonId}#${a.section}`);
        else if (a.kind === 'quiz') assert.ok(QUIZZES.some((q) => q.id === a.quizId));
        else if (a.kind === 'lab') assert.equal(a.simulationId, SIMULATION_ID);
        else if (a.kind === 'seance') assert.ok(getSeance(a.seanceId), `${e.id} : séance ${a.seanceId}`);
        else assert.fail(`${e.id} : activité inattendue ${a.kind}`);
      }
  }
  // L'erreur est réexpliquée là où le cours en parle.
  const m = remediation(erreur('maths.complexes.module-somme')!);
  assert.deepEqual(m.etapes[0], { type: 'expliquer', activites: [{ kind: 'lesson', lessonId: 'maths-complexes', section: 2 }] });
  // Vérification : le questionnaire, puis la séance du sous-chapitre (une séance réalise aussi « Vérifier sa compréhension »).
  assert.deepEqual(m.etapes.at(-1)!.activites, [{ kind: 'quiz', quizId: COMPLEXES }, { kind: 'seance', seanceId: 'seance-maths-cplx-module' }]);
  // Quand un cours explique l'erreur, c'est cette partie précise qui est proposée (pas toutes les parties du sous-chapitre).
  const par = remediation(erreur('chimie.dosage.lecture-parallaxe')!);
  const parties = par.etapes.flatMap((x) => x.activites).filter((a) => a.kind === 'lesson');
  assert.ok(parties.length > 0 && parties.every((a) => a.kind === 'lesson' && a.section === 4), JSON.stringify(parties));
  // Anglais (pas de cours) : l'explication manque, le questionnaire existe ; la production écrite n'existe pas.
  const en = remediation(erreur('anglais.temps.since-present')!);
  assert.deepEqual(en.etapes.map((x) => [x.type, x.activites.length]), [['expliquer', 0], ['pratique-guidee', 1], ['production', 0]]);
  // Philosophie : la vérification au niveau « argumentation » n'a aucun exercice (le questionnaire n'évalue que la connaissance).
  const ph = remediation(erreur('philosophie.dissertation.citation-preuve')!);
  assert.deepEqual(ph.etapes.find((x) => x.type === 'verification')!.activites, []);
});

test('difficultés : liens avec les prérequis (B), la progression (C) et l’orientation (E), sans les modifier', () => {
  const acts = [labAct(T0, [{ code: 'solutions.indicateur.helianthine', competencyId: 'pct.dosage.indicateur' }]), quizAct(DOSAGE, sauf(DOSAGE, 1, 1), T0 + DAY)];
  const b = diagnostiquerErreurs(acts);
  const ind = b.erreurs.find((d) => d.erreur.id === 'chimie.dosage.indicateur-inadapte')!;
  assert.deepEqual(ind.prerequisFragiles, ['chimie/couples-acide-base/domaines-predominance']);
  assert.ok(erreursActivesDuSousChapitre(b, 'chimie/acide-base/indicateurs-colores').some((d) => d.erreur.id === ind.erreur.id));
  assert.ok(erreursActivesDuSousChapitre(b, 'chimie/acide-base/equivalence').some((d) => d.erreur.id === 'chimie.dosage.inversion-volumes'));
  // Ordre : identifiée avant hypothèse (à état de correction égal).
  assert.deepEqual(b.erreurs.map((d) => d.certitude), ['identifiee', 'hypothese']);
  // Filtre par matière.
  assert.deepEqual(diagnostiquerErreurs(acts, 'maths').erreurs, []);
  assert.equal(diagnostiquerErreurs([...acts, quizAct(COMPLEXES, sauf(COMPLEXES, 0, 1), T0)], 'maths').erreurs.length, 1);
  // Les autres modèles et le suivi existant donnent exactement les mêmes résultats.
  const avant = JSON.stringify([evaluerSousChapitres(acts), orienter(acts), computeStats(acts, { today: new Date(T0 + 2 * DAY) }), subjectChapters('chimie', acts)]);
  diagnostiquerErreurs(acts);
  assert.equal(JSON.stringify([evaluerSousChapitres(acts), orienter(acts), computeStats(acts, { today: new Date(T0 + 2 * DAY) }), subjectChapters('chimie', acts)]), avant);
});

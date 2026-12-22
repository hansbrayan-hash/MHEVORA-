import { getSeance } from '@/content/seances';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getLesson, listLessons } from '@/content';
import { erreur } from '@/content/parcours/erreurs';
import { DECKS, QUIZZES } from '@/content/practice';
import { TITRES_SECTIONS } from '@/content/referentiel/correspondances';
import type { AttemptReport } from '@/lab/core/types';
import { CURRICULUM, SIMULATION_ID } from '@/lab/simulations/titration/content';
import type { ActiviteProposee } from './activites';
import { diagnostiquerErreurs, remediation, verificationDeLErreur } from './difficultes';
import { activityFromLabReport } from './integrations';
import { ORDRE_DES_PRIORITES, orienter, type Orientation, type Proposition } from './orientation';
import { scoreQuiz } from './practice';
import type { Activity } from './types';

/**
 * PHASE 4.2 — les erreurs observées précisent les priorités de l'orientation (seule propriétaire de l'ordre).
 * Journaux construits avec les vrais producteurs du journal (scoreQuiz, activityFromLabReport) et le vrai catalogue.
 */

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 10).getTime();
let n = 0;
function act(p: Partial<Activity>): Activity {
  const at = p.startedAt ?? T0;
  return {
    id: `oe${n++}`, studentId: 's1', kind: 'quiz', subjectId: 'chimie', chapterId: 'acide-base', notions: [], title: 't', startedAt: at, endedAt: at + 300_000,
    activeMs: 300_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at, ...p,
  };
}
/** Questionnaire réel ; `choix` : réponses données (index), le reste juste. */
function quiz(id: string, at: number, choix: Record<number, number> = {}): Activity {
  const qz = QUIZZES.find((q) => q.id === id)!;
  const answers = qz.questions.map((q, i) => (i in choix ? choix[i] : q.answer));
  const r = scoreQuiz(qz, answers, at);
  return act({
    kind: 'quiz', refId: id, subjectId: qz.subjectId, chapterId: qz.chapterId, startedAt: at, evidence: r.evidence, errors: r.errors,
    result: { score: r.score, answers: qz.questions.map((x, i) => ({ prompt: x.prompt, answer: x.choices[answers[i]], correct: answers[i] === x.answer })) },
  });
}
function lab(mode: AttemptReport['mode'], at: number, erreurs: string[], competences: AttemptReport['competencies']): Activity {
  const report: AttemptReport = {
    simulationId: SIMULATION_ID, mode, startedAt: at, finishedAt: at + 600_000, score: 50, steps: [], competencies: competences,
    mistakes: erreurs.map((code) => ({ code, title: code, competencyId: 'pct.dosage.calcul', severity: 'major' }) as never),
  };
  const a = activityFromLabReport(report, { id: SIMULATION_ID, title: 'Dosage', curriculum: CURRICULUM });
  return act({ ...a, id: `${a.id}_${n++}`, updatedAt: a.endedAt });
}
const lecture = (lessonId: string, at = T0) => {
  const l = getLesson(lessonId)!;
  return act({ kind: 'lesson', refId: lessonId, subjectId: l.subjectId, chapterId: l.chapterId ?? l.chapter, startedAt: at });
};

const DOSAGE = 'quiz-chimie-acide-base-1';
const EQ = 'chimie/acide-base/equivalence';
const INVERSION = 'chimie.dosage.inversion-volumes';
const CALCUL_RATE = [{ id: 'pct.dosage.calcul', label: 'Calcul', mastered: false }];
/** L'élève a lu le cours de dosage et pratiqué : de quoi avoir des propositions propres sur l'équivalence. */
const BASE = () => [lecture('pct-dosage-acide-base'), quiz(DOSAGE, T0 + DAY, { 4: 1 })];
/** Erreur IDENTIFIÉE : la règle du LAB « calcul.inversion » (mode guidé). */
const IDENTIFIEE = (at = T0 + 2 * DAY) => lab('guided', at, ['calcul.inversion'], CALCUL_RATE);

/** Une activité proposée désigne-t-elle un contenu qui existe vraiment (cours et partie, questionnaire, cartes, mode LAB) ? */
function existe(a: ActiviteProposee): boolean {
  if (a.kind === 'lesson') return !!getLesson(a.lessonId) && `${a.lessonId}#${a.section}` in TITRES_SECTIONS;
  if (a.kind === 'quiz') return QUIZZES.some((q) => q.id === a.quizId);
  if (a.kind === 'deck') return DECKS.some((d) => d.id === a.deckId);
  if (a.kind === 'seance') return !!getSeance(a.seanceId);
  return listLessons().some((l) => l.blocks.some((b) => b.type === 'lab' && b.simulationId === a.simulationId && b.modes.includes(a.mode)));
}
const avecErreur = (o: Orientation, id: string) => o.propositions.filter((p) => p.erreurs?.some((e) => e.id === id) || p.hypothesesVerifiees?.includes(id));
const sc = (o: Orientation, key: string) => o.sousChapitres.find((s) => s.key === key)!;

/** Garde-fous communs à toute orientation : aucune répétition, aucune contradiction, aucune activité inventée. */
function verifierCoherence(o: Orientation) {
  const vues = new Map<string, number>();
  const perimetre = new Set(o.sousChapitres.map((s) => s.key));
  for (const p of o.propositions) {
    assert.ok(perimetre.has(p.key), `${p.key} : hors du périmètre de cette orientation`);
    assert.ok(p.etape.activites.length > 0, `${p.key} : proposition sans activité`);
    for (const a of p.etape.activites) assert.ok(existe(a), `${p.key} : activité inexistante ${JSON.stringify(a)}`);
    for (const r of p.remediation ?? []) for (const a of r.activites) assert.ok(existe(a), `${p.key} : activité de remédiation inexistante`);
    for (const id of [...(p.erreurs ?? []).map((e) => e.id), ...(p.hypothesesVerifiees ?? [])]) vues.set(id, (vues.get(id) ?? 0) + 1);
    if (p.priorite === 'verifier-hypothese') {
      assert.ok(!p.erreurs && !p.remediation, 'une hypothèse ne déclenche jamais de remédiation');
      assert.ok(p.etape.activites.every((a) => a.kind !== 'lesson' && !(a.kind === 'lab' && a.mode !== 'practice')), 'vérification : seulement des activités sans aide');
    }
    if (p.priorite === 'reprendre-erreur') assert.ok(p.erreurs!.length > 0 && p.erreurs!.every((e) => e.certitude !== ('hypothese' as never)));
  }
  for (const [id, k] of vues) assert.equal(k, 1, `l’erreur ${id} apparaît dans ${k} propositions`);
  // Une même erreur n'est jamais à la fois traitée et « à vérifier ».
  const traitees = new Set(o.propositions.flatMap((p) => (p.erreurs ?? []).map((e) => e.id)));
  for (const p of o.propositions) for (const h of p.hypothesesVerifiees ?? []) assert.ok(!traitees.has(h));
  // Pas deux fois la même proposition.
  const cles = o.propositions.map((p) => JSON.stringify([p.key, p.priorite, p.etape.activites]));
  assert.equal(new Set(cles).size, cles.length, 'propositions répétées');
  // L'ordre des priorités est celui de l'orientation.
  const rangs = o.propositions.map((p) => ORDRE_DES_PRIORITES.indexOf(p.priorite));
  assert.deepEqual(rangs, [...rangs].sort((a, b) => a - b));
  // Une proposition propre d'un sous-chapitre en remédiation (erreur vérifiable non corrigée) est retirée.
  for (const p of o.propositions.filter((x) => x.priorite === 'reprendre-erreur' && x.erreurs!.some((e) => e.correction !== 'non-verifiable')))
    for (const k of erreur(p.erreurs!.find((e) => e.correction !== 'non-verifiable')!.id)!.sousChapitres)
      assert.ok(!o.propositions.some((x) => x.key === k && !x.erreurs && x.priorite !== 'verifier-hypothese'), `${k} : consigne contradictoire avec la remédiation`);
}

test('erreurs → priorités : sans erreur observée, aucune proposition ni aucun champ nouveau, ordre de l’étape 3', () => {
  for (const j of [[], BASE().slice(0, 1), [lecture('pct-dosage-acide-base'), quiz(DOSAGE, T0 + DAY), quiz(DOSAGE, T0 + 2 * DAY)], [lecture('maths-complexes')]]) {
    for (const o of [orienter(j), orienter(j, 'chimie')]) {
      const texte = JSON.stringify(o);
      for (const champ of ['"erreurs"', '"remediation"', '"hypothesesVerifiees"', '"erreursActives"', '"hypothesesAVerifier"', '"erreurId"', 'reprendre-erreur', 'verifier-hypothese'])
        assert.ok(!texte.includes(champ), `${champ} présent sans erreur observée`);
      verifierCoherence(o);
    }
  }
});

test('erreurs → priorités : une erreur identifiée et active passe en tête, et l’on suit sa remédiation', () => {
  const j = [...BASE(), IDENTIFIEE()];
  const d = diagnostiquerErreurs(j).erreurs.find((x) => x.erreur.id === INVERSION)!;
  assert.equal(d.certitude, 'identifiee');
  assert.equal(d.correction.etat, 'active');
  const o = orienter(j, 'chimie');
  verifierCoherence(o);
  const p = o.propositions[0];
  assert.equal(p.priorite, 'reprendre-erreur');
  assert.equal(p.key, EQ);
  assert.deepEqual(p.erreurs, [{ id: INVERSION, certitude: 'identifiee', correction: 'active' }]);
  // Exactement la remédiation du catalogue (difficultés) : première étape qui a une activité réelle, puis la suite.
  const r = remediation(erreur(INVERSION)!);
  assert.deepEqual(p.remediation, r.etapes);
  const premiere = r.etapes.find((x) => x.activites.length)!;
  assert.equal(p.etape.etape.type, premiere.type);
  assert.deepEqual(p.etape.activites, premiere.activites);
  assert.ok(p.raison.includes('règle de vérification'));
  // Le sous-chapitre signale l'erreur ; sa proposition propre (s'entraîner) cède la place à la remédiation.
  assert.deepEqual(sc(o, EQ).erreursActives, [INVERSION]);
  assert.equal(o.propositions.filter((x) => x.key === EQ).length, 1);
  assert.equal(avecErreur(o, INVERSION).length, 1);
});

test('erreurs → priorités : une erreur probable (même indice dans deux activités) est aussi reprise', () => {
  const j = [lecture('pct-dosage-acide-base'), quiz(DOSAGE, T0 + DAY, { 1: 1 }), quiz(DOSAGE, T0 + 2 * DAY, { 1: 1 })];
  const o = orienter(j, 'chimie');
  verifierCoherence(o);
  const p = avecErreur(o, INVERSION);
  assert.equal(p.length, 1);
  assert.equal(p[0].priorite, 'reprendre-erreur');
  assert.equal(p[0].erreurs![0].certitude, 'probable');
  assert.ok(p[0].raison.includes('2 activités distinctes'));
});

test('erreurs → priorités : une simple hypothèse ne déclenche qu’une vérification ciblée, jamais une remédiation', () => {
  const j = [lecture('pct-dosage-acide-base'), quiz(DOSAGE, T0 + DAY, { 1: 1 })];
  const d = diagnostiquerErreurs(j).erreurs.find((x) => x.erreur.id === INVERSION)!;
  assert.equal(d.certitude, 'hypothese');
  const o = orienter(j, 'chimie');
  verifierCoherence(o);
  assert.ok(!o.propositions.some((p) => p.priorite === 'reprendre-erreur'));
  assert.equal(sc(o, EQ).erreursActives, undefined);
  assert.deepEqual(sc(o, EQ).hypothesesAVerifier, [INVERSION]);
  const p = avecErreur(o, INVERSION);
  assert.equal(p.length, 1, 'une seule vérification');
  assert.ok(!p[0].remediation && !p[0].erreurs);
  // La vérification passe par des activités qui attestent l'erreur (règle de correction) : rien d'autre.
  const v = verificationDeLErreur(erreur(INVERSION)!)!;
  for (const a of p[0].etape.activites) assert.ok(p[0].priorite !== 'verifier-hypothese' || v.activites.some((x) => JSON.stringify(x) === JSON.stringify(a)));
  assert.ok(v.activites.every((a) => a.kind === 'quiz' || (a.kind === 'lab' && a.mode === 'practice')));
  if (p[0].priorite === 'verifier-hypothese') assert.ok(p[0].raison.includes('seulement une hypothèse'));
  // L'hypothèse ne retire rien : la proposition propre de l'équivalence reste.
  assert.ok(o.propositions.some((x) => x.key === EQ && !x.erreurs));
  assert.equal(p[0].priorite, 'verifier-hypothese');

  // Récurrence : la proposition propre du sous-chapitre contient déjà le questionnaire qui atteste l'erreur → elle porte
  // la vérification ; pas de proposition en plus, priorité et activités inchangées.
  const REC = 'maths.suites.recurrence-sans-initialisation';
  const om = orienter([quiz('quiz-maths-suites-1', T0, { 3: 1 })], 'maths');
  verifierCoherence(om);
  const porteuse = avecErreur(om, REC);
  assert.equal(porteuse.length, 1);
  assert.notEqual(porteuse[0].priorite, 'verifier-hypothese');
  assert.deepEqual(porteuse[0].hypothesesVerifiees, [REC]);
  assert.ok(!om.propositions.some((x) => x.priorite === 'verifier-hypothese'));
  const { hypothesesVerifiees: _h, ...propre } = porteuse[0];
  assert.equal(propre.etape, sc(om, porteuse[0].key).prochaineEtape, 'c’est la proposition propre du sous-chapitre, intacte');
});

test('erreurs → priorités : correction en cours → seulement la confirmer, sans aide ; corrigée → hors des priorités', () => {
  // Une réussite sans aide sur une question qui atteste l'erreur, après sa dernière apparition : en voie de correction.
  const enVoie = [...BASE(), IDENTIFIEE(), quiz(DOSAGE, T0 + 3 * DAY)];
  assert.equal(diagnostiquerErreurs(enVoie).erreurs.find((x) => x.erreur.id === INVERSION)!.correction.etat, 'en-voie-de-correction');
  const o1 = orienter(enVoie, 'chimie');
  verifierCoherence(o1);
  const p = avecErreur(o1, INVERSION)[0];
  assert.equal(p.priorite, 'reprendre-erreur');
  assert.equal(p.erreurs![0].correction, 'en-voie-de-correction');
  assert.equal(p.remediation, undefined, 'pas de remédiation complète : il reste à confirmer');
  assert.deepEqual(p.etape.activites, verificationDeLErreur(erreur(INVERSION)!)!.activites);
  assert.ok(p.etape.activites.every((a) => a.kind === 'quiz' || (a.kind === 'lab' && a.mode === 'practice')), 'seulement des activités sans aide');
  assert.ok(p.raison.includes('confirme la correction'));
  // Une erreur en voie de correction passe après une erreur active.
  const deux = orienter([...enVoie, lab('guided', T0 + 4 * DAY, ['titrage.depassement'], [])], 'chimie');
  verifierCoherence(deux);
  const rangs = deux.propositions.filter((x) => x.priorite === 'reprendre-erreur').map((x) => x.erreurs![0].correction);
  assert.deepEqual(rangs, [...rangs].sort((a, b) => ['active', 'en-voie-de-correction', 'non-verifiable'].indexOf(a) - ['active', 'en-voie-de-correction', 'non-verifiable'].indexOf(b)));

  // Deux réussites sans aide, deux jours différents, la dernière réussie : corrigée (règle de base existante).
  const corrigee = [...enVoie, quiz(DOSAGE, T0 + 5 * DAY)];
  assert.equal(diagnostiquerErreurs(corrigee).erreurs.find((x) => x.erreur.id === INVERSION)!.correction.etat, 'corrigee');
  const o2 = orienter(corrigee, 'chimie');
  verifierCoherence(o2);
  assert.deepEqual(avecErreur(o2, INVERSION), []);
  assert.equal(sc(o2, EQ).erreursActives, undefined);
  assert.ok(!JSON.stringify(o2).includes(INVERSION));
  // L'équivalence retrouve ses propositions propres.
  assert.ok(o2.propositions.some((x) => x.key === EQ));
});

test('erreurs → priorités : sous-chapitre bloqué, correction non vérifiable, contenu manquant', () => {
  // LAB guidé sans compétence évaluée : l'erreur est identifiée, mais l'équivalence n'est que découverte et ses
  // prérequis manquent → bloquée : pas de remédiation (les prérequis d'abord), l'erreur reste signalée.
  const bloque = orienter([IDENTIFIEE(T0)].map((a) => ({ ...a, evidence: [] })), 'chimie');
  verifierCoherence(bloque);
  assert.equal(sc(bloque, EQ).situation, 'bloque');
  assert.deepEqual(sc(bloque, EQ).erreursActives, [INVERSION]);
  assert.deepEqual(avecErreur(bloque, INVERSION), []);

  // Philosophie : erreur probable que MHÉVORA ne peut pas vérifier (aucun exercice ne l'atteste). Remédiation proposée,
  // signalée comme invérifiable, sans retirer les autres propositions du sous-chapitre (rien ne pourrait les débloquer).
  const PHILO = 'philosophie.dissertation.citation-preuve';
  const SC = erreur(PHILO)!.sousChapitres[0];
  const j = [lecture('philo-methodologie'), quiz('quiz-philo-methode-1', T0 + DAY, { 2: 2 }), quiz('quiz-philo-methode-1', T0 + 2 * DAY, { 2: 2 })];
  const d = diagnostiquerErreurs(j).erreurs.find((x) => x.erreur.id === PHILO)!;
  assert.equal(d.certitude, 'probable');
  assert.equal(d.correction.etat, 'non-verifiable');
  const o = orienter(j, 'philosophie');
  verifierCoherence(o);
  const p = avecErreur(o, PHILO);
  assert.equal(p.length, 1);
  assert.equal(p[0].erreurs![0].correction, 'non-verifiable');
  assert.ok(p[0].raison.includes('ne peut pas encore vérifier'));
  assert.ok(o.propositions.some((x) => x.key === SC && !x.erreurs), 'la proposition propre du sous-chapitre reste');
  // Une hypothèse que rien ne peut vérifier ne produit rien (jamais de remédiation lourde à la place).
  const h = orienter([lecture('philo-methodologie'), quiz('quiz-philo-methode-1', T0 + DAY, { 2: 2 })], 'philosophie');
  verifierCoherence(h);
  assert.deepEqual(avecErreur(h, PHILO), []);
  assert.deepEqual(sc(h, SC).hypothesesAVerifier, [PHILO]);
});

test('erreurs → priorités : journal chargé — ni répétition, ni contradiction, mêmes diagnostics, journal intact', () => {
  const j = [
    ...BASE(),
    IDENTIFIEE(),
    lab('guided', T0 + 3 * DAY, ['titrage.depassement', 'lecture.menisque'], CALCUL_RATE),
    lab('practice', T0 + 4 * DAY, ['lecture.menisque'], [{ id: 'pct.dosage.lecture', label: 'Lecture', mastered: false }]),
    quiz(DOSAGE, T0 + 5 * DAY, { 1: 1, 3: 1 }),
    quiz(DOSAGE, T0 + 6 * DAY, { 3: 2 }),
    quiz('quiz-maths-suites-1', T0 + 6 * DAY, { 3: 1 }),
    quiz('quiz-maths-complexes-1', T0 + 7 * DAY, { 0: 1 }),
    quiz('quiz-maths-complexes-1', T0 + 8 * DAY, { 0: 1 }),
    quiz('quiz-info-algo-1', T0 + 8 * DAY, { 1: 1 }),
    quiz('quiz-anglais-grammar-1', T0 + 9 * DAY, { 0: 1 }),
  ];
  const avant = JSON.stringify(j);
  const bilan = JSON.stringify(diagnostiquerErreurs(j));
  for (const s of [undefined, 'chimie', 'maths', 'informatique', 'philosophie', 'physique', 'anglais'] as const) verifierCoherence(orienter(j, s));
  const o = orienter(j);
  verifierCoherence(o);
  // Chaque erreur non corrigée et rattachée à un sous-chapitre accessible est traitée exactement une fois, ou en attente de contenu.
  for (const d of diagnostiquerErreurs(j).erreurs) {
    if (d.correction.etat === 'corrigee' || !d.erreur.sousChapitres.length) continue;
    const ouverts = d.erreur.sousChapitres.some((k) => sc(o, k) && sc(o, k).situation !== 'bloque');
    const traitee = avecErreur(o, d.erreur.id).length + o.enAttenteDeContenu.filter((x) => x.erreurId === d.erreur.id).length;
    if (d.certitude !== 'hypothese' && ouverts) assert.equal(traitee, 1, d.erreur.id);
    else assert.ok(traitee <= 1, d.erreur.id);
  }
  // Entre erreurs reprises : identifiée avant probable à état de correction égal (ordre décidé par l'orientation).
  const reprises = o.propositions.filter((p): p is Proposition & { erreurs: NonNullable<Proposition['erreurs']> } => p.priorite === 'reprendre-erreur');
  assert.ok(reprises.length >= 2);
  for (let i = 1; i < reprises.length; i++) {
    const a = reprises[i - 1].erreurs[0];
    const b = reprises[i].erreurs[0];
    if (a.correction === b.correction) assert.ok(['identifiee', 'probable'].indexOf(a.certitude) <= ['identifiee', 'probable'].indexOf(b.certitude));
  }
  // L'anglais n'a pas de référentiel : l'erreur reste dans le bilan des difficultés, l'orientation n'invente rien.
  assert.deepEqual(orienter(j, 'anglais').propositions, []);
  // Les diagnostics et le journal ne changent pas ; deux lectures donnent la même orientation.
  assert.equal(JSON.stringify(diagnostiquerErreurs(j)), bilan);
  assert.equal(JSON.stringify(orienter(j)), JSON.stringify(o));
  assert.equal(JSON.stringify(j), avant);
});

test('erreurs → priorités : regroupements sans doublon et place des erreurs dans l’ordre des priorités', () => {
  // Deux erreurs identifiées dont la remédiation commence par la même partie de cours : une seule proposition.
  const deux = orienter([...BASE(), lab('guided', T0 + 2 * DAY, ['calcul.inversion', 'calcul.relation.sum'], CALCUL_RATE)], 'chimie');
  verifierCoherence(deux);
  const commune = avecErreur(deux, INVERSION);
  assert.equal(commune.length, 1);
  assert.deepEqual(commune[0].erreurs!.map((e) => e.id).sort(), [INVERSION, 'chimie.dosage.relation-inconnue'].sort());
  assert.equal(deux.propositions.filter((p) => p.priorite === 'reprendre-erreur').length, 1);

  // Deux hypothèses vérifiées par les mêmes activités (questionnaire du dosage et LAB en mode pratique) : une seule vérification.
  const hyp = orienter([lecture('pct-dosage-acide-base'), quiz(DOSAGE, T0 + DAY, { 1: 1, 3: 1 })], 'chimie');
  verifierCoherence(hyp);
  const verifs = hyp.propositions.filter((p) => p.priorite === 'verifier-hypothese');
  assert.equal(verifs.length, 1);
  assert.deepEqual([...verifs[0].hypothesesVerifiees!].sort(), [INVERSION, 'chimie.dosage.lecture-parallaxe'].sort());

  // Une erreur identifiée passe avant une simple difficulté (sans erreur cataloguée) d'une autre matière.
  const faux = (id: string, at: number) => {
    const qz = QUIZZES.find((q) => q.id === id)!;
    return quiz(id, at, Object.fromEntries(qz.questions.map((q, i) => [i, (q.answer + 3) % q.choices.length])));
  };
  // Deux jours d'échec (phase F de la mission mathématiques : au troisième, le sous-chapitre passerait en pause,
  // « reprendre plus tard » ; ce cas est vérifié dans adaptation.test.ts).
  const j = [...BASE(), IDENTIFIEE(), faux('quiz-maths-suites-1', T0), faux('quiz-maths-suites-1', T0 + DAY)];
  const o = orienter(j);
  verifierCoherence(o);
  const priorites = o.propositions.map((p) => p.priorite);
  assert.ok(priorites.includes('reprendre-difficulte'));
  assert.equal(priorites[0], 'reprendre-erreur');
  assert.ok(priorites.lastIndexOf('reprendre-erreur') < priorites.indexOf('reprendre-difficulte'));
  // Sans l'erreur, les difficultés reprennent la tête, dans le même ordre qu'avant.
  const sans = orienter(j.filter((a) => a.kind !== 'lab'));
  assert.equal(sans.propositions[0].priorite, 'reprendre-difficulte');
  assert.deepEqual(
    sans.propositions.filter((p) => p.priorite === 'reprendre-difficulte').map((p) => p.key),
    o.propositions.filter((p) => p.priorite === 'reprendre-difficulte').map((p) => p.key),
  );
});

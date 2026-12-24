import { getSeance } from '@/content/seances';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getLesson, listLessons } from '@/content';
import { dimensionsOf } from '@/content/objectives';
import { FAMILLE_DE_CONNAISSANCES, METHODES_DE_REVISION, methodeDeRevision, NIVEAUX_DE_VERIFICATION, REVERIFICATION_DES_ERREURS } from '@/content/parcours/revision';
import { DECKS, QUIZZES } from '@/content/practice';
import { TITRES_SECTIONS } from '@/content/referentiel/correspondances';
import type { AttemptReport } from '@/lab/core/types';
import { CURRICULUM, SIMULATION_ID } from '@/lab/simulations/titration/content';
import type { SubjectId } from '@/types/education';
import type { ActiviteProposee } from './activites';
import { diagnostiquerErreurs } from './difficultes';
import { evaluerSousChapitres } from './sousChapitres';
import { activityFromLabReport } from './integrations';
import { ORDRE_DES_PRIORITES, orienter, type Orientation } from './orientation';
import { scoreDeck, scoreQuiz } from './practice';
import { dateDeMaitrise, dateDeReference, planDeRevision, type PlanDeRevision } from './revisions';
import type { Activity } from './types';

/**
 * PHASE 4.3 — révision espacée et vérification de la compréhension (module de révision, seul propriétaire du plan).
 * Journaux construits avec les vrais producteurs du journal (scoreQuiz, scoreDeck, activityFromLabReport) et les vrais
 * contenus ; les dates sont toujours fournies (le plan ne lit jamais l'horloge).
 */

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 10).getTime();
const minuit = (t: number) => new Date(new Date(t).getFullYear(), new Date(t).getMonth(), new Date(t).getDate()).getTime();
const jourPlus = (t: number, n: number) => new Date(new Date(t).getFullYear(), new Date(t).getMonth(), new Date(t).getDate() + n).getTime();
let n = 0;
function act(p: Partial<Activity>): Activity {
  const at = p.startedAt ?? T0;
  return {
    id: `rv${n++}`, studentId: 's1', kind: 'quiz', subjectId: 'chimie', chapterId: 'acide-base', notions: [], title: 't', startedAt: at, endedAt: at + 300_000,
    activeMs: 300_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at, ...p,
  };
}
/** Questionnaire réel ; `choix` : réponses données (index), le reste juste. */
function quiz(id: string, at: number, choix: Record<number, number> = {}): Activity {
  const qz = QUIZZES.find((q) => q.id === id)!;
  const answers = qz.questions.map((q, i) => (i in choix ? choix[i] : q.answer));
  const r = scoreQuiz(qz, answers, at);
  return act({
    kind: 'quiz', refId: id, subjectId: qz.subjectId, chapterId: qz.chapterId, startedAt: at, endedAt: at, updatedAt: at, evidence: r.evidence, errors: r.errors,
    result: { score: r.score, answers: qz.questions.map((x, i) => ({ prompt: x.prompt, answer: x.choices[answers[i]], correct: answers[i] === x.answer })) },
  });
}
const faux = (id: string, at: number) => quiz(id, at, Object.fromEntries(QUIZZES.find((q) => q.id === id)!.questions.map((q, i) => [i, (q.answer + 1) % q.choices.length])));
function lab(mode: AttemptReport['mode'], at: number, erreurs: string[], competences: AttemptReport['competencies']): Activity {
  const report: AttemptReport = {
    simulationId: SIMULATION_ID, mode, startedAt: at, finishedAt: at + 600_000, score: 50, steps: [], competencies: competences,
    mistakes: erreurs.map((code) => ({ code, title: code, competencyId: 'pct.dosage.calcul', severity: 'major' }) as never),
  };
  const a = activityFromLabReport(report, { id: SIMULATION_ID, title: 'Dosage', curriculum: CURRICULUM });
  return act({ ...a, id: `${a.id}_${n++}`, updatedAt: a.endedAt });
}
/** LAB réel en mode pratique (le seul sans aide) : une preuve vérifiée sur l'équivalence. */
const labPratique = (at: number, reussi = true) => lab('practice', at, [], [{ id: 'pct.dosage.equivalence', label: 'Équivalence', mastered: reussi }]);
/** Exercice (ancien format, sans élément précis) : une autre situation d'apprentissage, rattachée par sa compétence. */
const exercice = (at: number, refId = 'exercice-dosage-1') =>
  act({ kind: 'exercise', refId, startedAt: at, endedAt: at, updatedAt: at, evidence: [{ competencyId: 'pct.dosage.equivalence', label: 'Équivalence', outcome: 'success', independent: true, at, level: 'application' }] });
const lecture = (lessonId: string, at = T0) => {
  const l = getLesson(lessonId)!;
  return act({ kind: 'lesson', refId: lessonId, subjectId: l.subjectId, chapterId: l.chapterId ?? l.chapter, startedAt: at });
};

const DOSAGE = 'quiz-chimie-acide-base-1';
const EQ = 'chimie/acide-base/equivalence';
const SEANCE_EQ = 'seance-chimie-dosage-equivalence';
const INVERSION = 'chimie.dosage.inversion-volumes';
const PHILO_ERREUR = 'philosophie.dissertation.recitation-du-cours';
/** Maîtrise réelle de l'équivalence : questionnaire deux jours, puis LAB en pratique (deux situations, deux jours). */
const MAITRISE = () => [quiz(DOSAGE, T0), quiz(DOSAGE, T0 + DAY), labPratique(T0 + DAY + 3_600_000)];
const MAITRISE_LE = T0 + DAY + 3_600_000 + 600_000; // fin du LAB qui établit la maîtrise

function existe(a: ActiviteProposee): boolean {
  if (a.kind === 'lesson') return !!getLesson(a.lessonId) && `${a.lessonId}#${a.section}` in TITRES_SECTIONS;
  if (a.kind === 'quiz') return QUIZZES.some((q) => q.id === a.quizId);
  if (a.kind === 'deck') return DECKS.some((d) => d.id === a.deckId);
  if (a.kind === 'seance') return !!getSeance(a.seanceId);
  return listLessons().some((l) => l.blocks.some((b) => b.type === 'lab' && b.simulationId === a.simulationId && b.modes.includes(a.mode)));
}
/** Une activité dont une réussite PROUVE : questionnaire, séance évaluée, ou LAB en mode pratique. */
const prouve = (a: ActiviteProposee) => a.kind === 'quiz' || a.kind === 'seance' || (a.kind === 'lab' && a.mode === 'practice');
const planDe = (p: PlanDeRevision, key: string) => p.sousChapitres.find((x) => x.key === key);

/** Aucune répétition, aucune contradiction, aucune activité inventée, ordre respecté. */
function verifierCoherence(o: Orientation) {
  const vues = new Set<string>();
  const reverifiees = new Map<string, number>();
  for (const p of o.propositions) {
    assert.ok(p.etape.activites.length > 0 && p.etape.activites.every(existe), `${p.key} : activité absente ou inexistante`);
    const cle = `${p.key}|${JSON.stringify(p.etape.activites)}`; // même sous-chapitre, mêmes activités : une seule proposition
    assert.ok(!vues.has(cle), `proposition répétée : ${cle}`);
    vues.add(cle);
    for (const id of p.erreursReverifiees ?? []) reverifiees.set(id, (reverifiees.get(id) ?? 0) + 1);
    if (p.priorite === 'reviser') assert.ok(p.etape.activites.every(prouve), `${p.key} : une révision ne propose que des activités qui prouvent`);
    if (p.erreursReverifiees) assert.ok(p.etape.activites.some(prouve), `${p.key} : une revérification contient au moins une activité qui prouve`);
    const s = o.sousChapitres.find((x) => x.key === p.key)!;
    if (p.priorite === 'reviser') {
      assert.equal(s.situation, 'maitrise');
      assert.equal(s.revision?.statut, 'due', `${p.key} : révision proposée alors qu’elle n’est pas due`);
      assert.ok(!s.erreursActives?.length, `${p.key} : réviser et remédier en même temps`);
    }
  }
  for (const [id, k] of reverifiees) assert.equal(k, 1, `${id} : revérifiée dans ${k} propositions`);
  assert.equal(o.propositions.filter((p) => p.priorite === 'reviser').length, new Set(o.propositions.filter((p) => p.priorite === 'reviser').map((p) => p.key)).size, 'une seule révision par sous-chapitre');
  const rangs = o.propositions.map((p) => ORDRE_DES_PRIORITES.indexOf(p.priorite));
  assert.deepEqual(rangs, [...rangs].sort((a, b) => a - b));
}

// ─── Méthodes ──────────────────────────────────────────────────────────────────

test('révision : place des priorités — revérifier une erreur juste après les hypothèses ; revérifier un acquis ensuite ; réviser reste en dernier', () => {
  // Phase F (mission mathématiques) : « reprendre plus tard » (pause après des échecs répétés) passe après les débuts.
  assert.deepEqual(ORDRE_DES_PRIORITES, ['reprendre-erreur', 'reprendre-difficulte', 'consolider-prerequis', 'verifier-hypothese', 'reverifier-erreur', 'reverifier-acquis', 'consolider', 'continuer', 'commencer', 'reprendre-plus-tard', 'reviser']);
});

test('révision : une méthode par famille de connaissances, provisoire, à intervalles croissants, niveaux réels', () => {
  for (const s of Object.keys(FAMILLE_DE_CONNAISSANCES) as SubjectId[]) {
    const m = methodeDeRevision(s);
    assert.ok(m && m.provisoire, s);
    assert.ok(m.intervalles.length >= 2 && m.intervalles.every((x, i) => x > 0 && (i === 0 || x > m.intervalles[i - 1])), `${s} : intervalles croissants`);
    // Chaque matière a au moins un niveau pour sa vérification principale ou ses remplaçantes.
    const dims = new Set(dimensionsOf(s).map((d) => d.id));
    assert.ok([m.principale, ...m.repli].some((t) => NIVEAUX_DE_VERIFICATION[t].some((d) => dims.has(d))), s);
  }
  // Pas une méthode unique : les familles diffèrent réellement.
  assert.ok(new Set(Object.values(METHODES_DE_REVISION).map((m) => m.intervalles.join(','))).size >= 3);
  assert.equal(METHODES_DE_REVISION.philosophie.principale, 'production');
  assert.ok(REVERIFICATION_DES_ERREURS.provisoire && REVERIFICATION_DES_ERREURS.intervalles.length >= 1);
});

// ─── Calendrier ────────────────────────────────────────────────────────────────

test('révision : calendrier déterministe — même journal et même date → même plan, sans lire l’horloge', () => {
  const j = MAITRISE();
  const maintenant = Date.now;
  Date.now = () => {
    throw new Error('le plan ne doit pas lire l’horloge');
  };
  try {
    const a = planDeRevision(j, T0 + 10 * DAY);
    const b = planDeRevision([...j], T0 + 10 * DAY);
    assert.deepEqual(a, b);
    assert.deepEqual(orienter(j, 'chimie', T0 + 10 * DAY), orienter([...j], 'chimie', T0 + 10 * DAY));
  } finally {
    Date.now = maintenant;
  }
  // Date par défaut : celle de la dernière activité du journal.
  assert.equal(dateDeReference(j), MAITRISE_LE);
  assert.deepEqual(planDeRevision(j), planDeRevision(j, MAITRISE_LE));
});

test('révision : la maîtrise (et elle seule) ouvre le plan ; intervalles croissants à chaque révision validée', () => {
  const p0 = planDeRevision(MAITRISE(), MAITRISE_LE);
  assert.deepEqual(p0.sousChapitres.map((x) => x.key), [EQ], 'seul le sous-chapitre maîtrisé est planifié');
  const eq = planDe(p0, EQ)!;
  assert.equal(eq.depuis, dateDeMaitrise(evaluerSousChapitres(MAITRISE()).etats.find((e) => e.key === EQ)!));
  assert.equal(eq.famille, 'sciences-experimentales');
  const [i1, i2, i3] = METHODES_DE_REVISION['sciences-experimentales'].intervalles;
  assert.equal(eq.palier, 0);
  assert.equal(eq.echeance, jourPlus(MAITRISE_LE, i1));
  assert.equal(eq.statut, 'a-jour');
  assert.equal(planDeRevision(MAITRISE(), eq.echeance - 1).sousChapitres[0].statut, 'a-jour');
  assert.equal(planDeRevision(MAITRISE(), eq.echeance).sousChapitres[0].statut, 'due');

  // Révision réussie à l'échéance → intervalle suivant, compté depuis cette révision.
  const r1 = jourPlus(MAITRISE_LE, i1) + 9 * 3_600_000;
  const p1 = planDe(planDeRevision([...MAITRISE(), quiz(DOSAGE, r1)], r1), EQ)!;
  assert.equal(p1.palier, 1);
  assert.equal(p1.historique.at(-1)!.resultat, 'validee');
  assert.equal(p1.echeance, jourPlus(r1, i2));
  const r2 = jourPlus(r1, i2) + 3_600_000;
  const p2 = planDe(planDeRevision([...MAITRISE(), quiz(DOSAGE, r1), labPratique(r2)], r2), EQ)!;
  assert.equal(p2.palier, 2);
  assert.equal(p2.echeance, jourPlus(r2, i3));
  // En retard : toujours due, et plus urgente.
  const tard = planDe(planDeRevision(MAITRISE(), jourPlus(MAITRISE_LE, i1 + 4)), EQ)!;
  assert.equal(tard.retard, 4);
  assert.ok(tard.urgence > 1);
});

test('révision : une réussite anticipée ne fait pas avancer et ne déplace pas l’échéance', () => {
  const tot = T0 + 3 * DAY; // le lendemain de la maîtrise, avant l'échéance (3 jours)
  const p = planDe(planDeRevision([...MAITRISE(), quiz(DOSAGE, tot)], tot), EQ)!;
  assert.equal(p.palier, 0);
  assert.equal(p.historique.at(-1)!.resultat, 'anticipee');
  assert.equal(p.echeance, planDe(planDeRevision(MAITRISE()), EQ)!.echeance);
  // Le jour même de la maîtrise ne compte pas comme une révision (rien n'est espacé).
  const memeJour = planDe(planDeRevision([...MAITRISE(), quiz(DOSAGE, MAITRISE_LE + 60_000)]), EQ);
  assert.ok(!memeJour || memeJour.historique.length === 0);
});

test('révision : une révision échouée fait revenir à « à consolider » par les règles existantes, puis le plan repart de la nouvelle maîtrise', () => {
  const due = jourPlus(MAITRISE_LE, 3) + 3_600_000;
  const echec = [...MAITRISE(), faux(DOSAGE, due)];
  // Les règles de la phase C (dernière tentative non réussie) retirent la maîtrise : plus rien à planifier.
  assert.equal(evaluerSousChapitres(echec).etats.find((e) => e.key === EQ)!.etat, 'consolidating');
  assert.equal(planDe(planDeRevision(echec, due), EQ), undefined);
  const o = orienter(echec, 'chimie', due);
  const s = o.sousChapitres.find((x) => x.key === EQ)!;
  assert.equal(s.situation, 'a-consolider');
  assert.equal(s.revision, undefined);
  assert.ok(!o.propositions.some((p) => p.key === EQ && p.priorite === 'reviser'));
  verifierCoherence(o);
  // Maîtrise retrouvée : le plan repart de zéro à partir de ce moment.
  const reprise = [...echec, quiz(DOSAGE, due + DAY), labPratique(due + 2 * DAY), quiz(DOSAGE, due + 2 * DAY + 3_600_000)];
  const p = planDe(planDeRevision(reprise), EQ);
  assert.ok(p, 'de nouveau maîtrisé');
  assert.ok(p!.depuis > due, 'nouvelle date de maîtrise');
  assert.equal(p!.palier, 0);
});

// ─── Preuves seulement ─────────────────────────────────────────────────────────

test('révision : aucune révision sans élément évaluable — lire, découvrir ou réviser des cartes ne planifie rien', () => {
  const lectures = listLessons().slice(0, 20).flatMap((l, i) => [lecture(l.id, T0 + i * DAY), lecture(l.id, T0 + i * DAY + DAY)]);
  assert.deepEqual(planDeRevision(lectures, T0 + 400 * DAY).sousChapitres, []);
  const deck = DECKS[0];
  const cartes = [0, 1, 2, 3].map((k) => act({ kind: 'flashcards', refId: deck.id, subjectId: deck.subjectId, chapterId: deck.chapterId, startedAt: T0 + k * DAY, evidence: scoreDeck(deck, deck.cards.map(() => true), T0 + k * DAY).evidence }));
  assert.deepEqual(planDeRevision(cartes, T0 + 400 * DAY).sousChapitres, [], 'les cartes sont auto-déclarées : elles ne prouvent pas la maîtrise');
  const o = orienter([...lectures, ...cartes], undefined, T0 + 400 * DAY);
  assert.ok(!o.propositions.some((p) => p.priorite === 'reviser' || p.priorite === 'reverifier-erreur'));
  // Un LAB GUIDÉ réussi à l'échéance n'est pas une séance de révision (avec aide, non vérifié) : rien n'avance.
  const due = jourPlus(MAITRISE_LE, 3) + 3_600_000;
  const guide = [...MAITRISE(), lab('guided', due, [], [{ id: 'pct.dosage.equivalence', label: 'Équivalence', mastered: true }])];
  const pg = planDe(planDeRevision(guide, due), EQ)!;
  assert.ok(pg, 'toujours maîtrisé');
  assert.equal(pg.historique.length, 0);
  assert.equal(pg.palier, 0);
  assert.equal(pg.statut, 'due');
});

test('révision : les activités proposées existent et prouvent quelque chose (jamais un cours, des cartes ni un mode guidé)', () => {
  const due = jourPlus(MAITRISE_LE, 3);
  const p = planDe(planDeRevision(MAITRISE(), due), EQ)!;
  const v = p.prochaineVerification!;
  assert.ok(v.activites.length && v.activites.every(existe) && v.activites.every(prouve));
  assert.ok(['revision', 'pratique-autonome'].includes(v.etape.type));
  if (v.activites.some((a) => a.kind === 'lab')) assert.equal(v.etape.type, 'pratique-autonome');
  const o = orienter(MAITRISE(), 'chimie', due);
  const rev = o.propositions.find((x) => x.key === EQ)!;
  assert.equal(rev.priorite, 'reviser');
  assert.deepEqual(rev.etape.activites, v.activites);
  assert.equal(rev.revision!.verification, v.type);
  verifierCoherence(o);
  // Le plan ne modifie pas le journal (aucune donnée historique touchée).
  const j = MAITRISE();
  const avant = JSON.stringify(j);
  for (const a of j) Object.freeze(a);
  Object.freeze(j);
  planDeRevision(j, due);
  orienter(j, undefined, due);
  assert.equal(JSON.stringify(j), avant);
});

// ─── Transfert ─────────────────────────────────────────────────────────────────

test('révision : réussir le même exercice ≠ transfert ; le transfert est cherché à partir de la 2ᵉ révision, dans une situation nouvelle', () => {
  // Apprentissage : questionnaire + exercice (deux situations, deux jours) ; le LAB n'a jamais été utilisé.
  const appr = [quiz(DOSAGE, T0), exercice(T0 + DAY), quiz(DOSAGE, T0 + DAY + 3_600_000)];
  const fin = T0 + DAY + 3_600_000;
  const p0 = planDe(planDeRevision(appr, fin), EQ)!;
  assert.ok(p0, 'maîtrisé');
  assert.equal(p0.transfert.statut, 'a-verifier');
  // Depuis la chimie (étape 77), la séance de l'équivalence est aussi une situation jamais rencontrée.
  assert.deepEqual(p0.transfert.situationsNouvelles, [`exercise:seance:${SEANCE_EQ}`, `lab:${SIMULATION_ID}`]);
  assert.equal(p0.prochaineVerification!.type, 'application', '1re révision : la rétention d’abord');

  // 1re révision validée en refaisant le MÊME questionnaire : pas de transfert.
  const r1 = jourPlus(fin, 3) + 3_600_000;
  const p1 = planDe(planDeRevision([...appr, quiz(DOSAGE, r1)], r1), EQ)!;
  assert.equal(p1.palier, 1);
  assert.equal(p1.transfert.statut, 'a-verifier');
  assert.equal(p1.prochaineVerification!.type, 'transfert');
  assert.deepEqual(p1.prochaineVerification!.activites, [{ kind: 'lab', simulationId: SIMULATION_ID, mode: 'practice' }, { kind: 'seance', seanceId: SEANCE_EQ }], 'seulement les situations jamais rencontrées');
  const o = orienter([...appr, quiz(DOSAGE, r1)], 'chimie', p1.echeance);
  const rev = o.propositions.find((x) => x.key === EQ && x.priorite === 'reviser')!;
  assert.equal(rev.revision!.verification, 'transfert');
  assert.match(rev.raison, /situation que tu n’as pas encore rencontrée/);
  verifierCoherence(o);

  // Réussite au LAB en mode pratique : transfert attesté.
  const r2 = jourPlus(r1, 7) + 3_600_000;
  const p2 = planDe(planDeRevision([...appr, quiz(DOSAGE, r1), labPratique(r2)], r2), EQ)!;
  assert.equal(p2.transfert.statut, 'atteste');
  assert.ok(p2.historique.at(-1)!.transfert);
  assert.notEqual(p2.prochaineVerification!.type, 'transfert');

  // Maîtrise établie par le questionnaire ET le LAB : depuis la chimie (étape 77), la séance de l'équivalence reste une
  // situation jamais rencontrée, donc le transfert devient vérifiable (il était « impossible » sans elle).
  const imp = planDe(planDeRevision(MAITRISE()), EQ)!;
  assert.equal(imp.transfert.statut, 'a-verifier');
  assert.deepEqual(imp.transfert.situationsNouvelles, [`exercise:seance:${SEANCE_EQ}`]);
});

// ─── Erreurs corrigées ─────────────────────────────────────────────────────────

test('révision : une erreur corrigée est revérifiée à ses échéances, une seule fois par proposition, puis considérée durablement corrigée', () => {
  const CALCUL_RATE = [{ id: 'pct.dosage.calcul', label: 'Calcul', mastered: false }];
  // Erreur identifiée (règle du LAB), puis deux réussites sans aide sur les questions qui l'attestent, deux jours.
  const j = [lab('guided', T0, ['calcul.inversion'], CALCUL_RATE), quiz(DOSAGE, T0 + DAY), quiz(DOSAGE, T0 + 2 * DAY)];
  const d = diagnostiquerErreurs(j).erreurs.find((x) => x.erreur.id === INVERSION)!;
  assert.equal(d.correction.etat, 'corrigee');
  const plan = planDeRevision(j);
  const r = plan.erreurs.find((x) => x.erreurId === INVERSION)!;
  assert.equal(r.corrigeeDepuis, T0 + 2 * DAY, 'la correction est établie par la deuxième réussite');
  const [e1, e2] = REVERIFICATION_DES_ERREURS.intervalles;
  assert.equal(r.echeance, jourPlus(T0 + 2 * DAY, e1));
  assert.equal(r.statut, 'a-jour');
  assert.ok(r.verification!.activites.every(prouve));

  // Avant l'échéance : aucune revérification proposée. À l'échéance : une seule proposition la porte.
  const avant = orienter(j, 'chimie', r.echeance - 1);
  assert.ok(!avant.propositions.some((p) => p.erreursReverifiees?.includes(INVERSION)));
  const due = orienter(j, 'chimie', r.echeance);
  const porteuses = due.propositions.filter((p) => p.erreursReverifiees?.includes(INVERSION));
  assert.equal(porteuses.length, 1);
  // Portée par la proposition existante qui contient déjà le questionnaire qui atteste l'erreur ; jamais plus tardive
  // que « revérifier une erreur ».
  assert.ok(ORDRE_DES_PRIORITES.indexOf(porteuses[0].priorite) <= ORDRE_DES_PRIORITES.indexOf('reverifier-erreur'));
  assert.ok(porteuses[0].etape.activites.some((a) => r.verification!.activites.some((v) => JSON.stringify(v) === JSON.stringify(a))));
  const avecLeQuestionnaire = due.propositions.filter((p) => p.etape.activites.some((a) => a.kind === 'quiz' && a.quizId === DOSAGE));
  assert.equal(avecLeQuestionnaire.length, 1, 'le même questionnaire n’est pas proposé deux fois (la proposition existante porte la revérification)');
  assert.ok(!due.propositions.some((p) => p.erreurs?.some((e) => e.id === INVERSION)), 'corrigée : pas de remédiation');
  verifierCoherence(due);

  // Revérifications validées à leurs échéances → terminée ; plus rien n'est proposé.
  const v1 = r.echeance + 10 * 3_600_000;
  const r1 = planDeRevision([...j, quiz(DOSAGE, v1)], v1).erreurs.find((x) => x.erreurId === INVERSION)!;
  assert.equal(r1.palier, 1);
  assert.equal(r1.echeance, jourPlus(v1, e2));
  const v2 = r1.echeance + 10 * 3_600_000;
  const fin = [...j, quiz(DOSAGE, v1), quiz(DOSAGE, v2)];
  assert.equal(planDeRevision(fin, v2 + 400 * DAY).erreurs.find((x) => x.erreurId === INVERSION)!.statut, 'terminee');
  assert.ok(!orienter(fin, 'chimie', v2 + 400 * DAY).propositions.some((p) => p.erreursReverifiees?.includes(INVERSION)));

  // Rechute (le distracteur de l'erreur est choisi à nouveau) : l'erreur redevient active par les règles existantes,
  // elle quitte la revérification et revient en remédiation.
  const q2 = QUIZZES.find((q) => q.id === DOSAGE)!.questions.findIndex((q) => q.id === 'q2');
  const rechute = [...j, quiz(DOSAGE, v1, { [q2]: (QUIZZES.find((q) => q.id === DOSAGE)!.questions[q2].answer + 1) % 4 })];
  const pr = planDeRevision(rechute, v1);
  assert.ok(!pr.erreurs.some((x) => x.erreurId === INVERSION && x.statut === 'due'));
  verifierCoherence(orienter(rechute, 'chimie', v1));
});

test('révision : sans maîtrise ni erreur corrigée, l’orientation ne dépend pas de la date (aucun autre changement)', () => {
  const journaux = [[], [quiz(DOSAGE, T0)], [faux(DOSAGE, T0), faux(DOSAGE, T0 + DAY)], [lecture('pct-dosage-acide-base'), quiz(DOSAGE, T0 + DAY, { 4: 1 })]];
  for (const j of journaux) {
    const ref = orienter(j);
    for (const date of [0, T0 + 30 * DAY, T0 + 900 * DAY]) assert.deepEqual(orienter(j, undefined, date), ref);
  }
});

test('révision : une revérification manquée puis rattrapée le même jour fait repartir du premier intervalle', () => {
  const CALCUL_RATE = [{ id: 'pct.dosage.calcul', label: 'Calcul', mastered: false }];
  const j = [lab('guided', T0, ['calcul.inversion'], CALCUL_RATE), quiz(DOSAGE, T0 + DAY), quiz(DOSAGE, T0 + 2 * DAY)];
  const [e1, e2] = REVERIFICATION_DES_ERREURS.intervalles;
  const v1 = jourPlus(T0 + 2 * DAY, e1) + 10 * 3_600_000;
  const v2 = jourPlus(v1, e2) + 10 * 3_600_000;
  const q3 = QUIZZES.find((q) => q.id === DOSAGE)!.questions.findIndex((q) => q.id === 'q3');
  // Le jour de la 2ᵉ revérification : q3 manquée (réponse qui n'est pas celle de l'erreur), puis tout réussi.
  const jj = [...j, quiz(DOSAGE, v1), quiz(DOSAGE, v2, { [q3]: 3 }), quiz(DOSAGE, v2 + 3_600_000)];
  assert.equal(diagnostiquerErreurs(jj).erreurs.find((x) => x.erreur.id === INVERSION)!.correction.etat, 'corrigee', 'de nouveau corrigée par la règle existante');
  // La règle de correction (dernière tentative réussie) a été rompue par l'échec puis rétablie : la correction date de
  // la réussite qui l'a rétablie, et la revérification repart du premier intervalle.
  const r = planDeRevision(jj, v2 + 3_600_000).erreurs.find((x) => x.erreurId === INVERSION)!;
  assert.equal(r.corrigeeDepuis, v2 + 3_600_000);
  assert.equal(r.palier, 0);
  assert.equal(r.echeance, jourPlus(v2, e1));
  assert.equal(r.statut, 'a-jour');
});

test('révision : pas de revérification d’une erreur corrigée sur un sous-chapitre en remédiation (une erreur active passe d’abord)', () => {
  const CALCUL_RATE = [{ id: 'pct.dosage.calcul', label: 'Calcul', mastered: false }];
  const j = [lab('guided', T0, ['calcul.inversion'], CALCUL_RATE), quiz(DOSAGE, T0 + DAY), quiz(DOSAGE, T0 + 2 * DAY)];
  const r = planDeRevision(j).erreurs.find((x) => x.erreurId === INVERSION)!;
  // Une autre erreur, identifiée par le LAB, sur le même sous-chapitre (sans preuve sur le calcul).
  const jj = [...j, lab('guided', T0 + 3 * DAY, ['titrage.depassement'], [])];
  const due = orienter(jj, 'chimie', r.echeance);
  assert.ok(due.sousChapitres.find((x) => x.key === EQ)!.erreursActives?.length, 'une erreur active sur l’équivalence');
  assert.equal(planDeRevision(jj, r.echeance).erreurs.find((x) => x.erreurId === INVERSION)!.statut, 'due', 'le plan la dit due…');
  assert.ok(!due.propositions.some((p) => p.erreursReverifiees?.includes(INVERSION)), '… mais la remédiation passe d’abord');
  assert.ok(due.propositions.some((p) => p.priorite === 'reprendre-erreur' && p.key === EQ));
  verifierCoherence(due);
});

test('révision : entre deux revérifications dues, la plus urgente d’abord (temps écoulé rapporté à l’intervalle)', () => {
  const ALGO = 'quiz-info-algo-1';
  const idx = (quizId: string, q: string) => QUIZZES.find((x) => x.id === quizId)!.questions.findIndex((x) => x.id === q);
  const corrigee = (quizId: string, q: string, at: number) => [quiz(quizId, at, { [idx(quizId, q)]: 1 }), quiz(quizId, at + DAY), quiz(quizId, at + 2 * DAY)];
  const porte = (o: Orientation, id: string) => o.propositions.findIndex((p) => p.erreursReverifiees?.includes(id));
  const AFF = 'informatique.algo.affectation-liaison';
  // Deux erreurs de matières aux règles inchangées (informatique, philosophie) : l'ordre ne dépend que de l'urgence.
  const PHILO = PHILO_ERREUR;
  for (const [premier, second] of [
    [AFF, PHILO],
    [PHILO, AFF],
  ]) {
    const deb = (id: string) => (id === premier ? T0 : T0 + 10 * DAY);
    const j = [...corrigee(ALGO, 'q2', deb(AFF)), ...corrigee('quiz-philo-methode-1', 'q1', deb(PHILO))];
    const plan = planDeRevision(j, T0 + 40 * DAY);
    for (const id of [AFF, PHILO]) assert.equal(plan.erreurs.find((x) => x.erreurId === id)?.statut, 'due', id);
    const o = orienter(j, undefined, T0 + 40 * DAY);
    assert.ok(porte(o, premier) >= 0 && porte(o, second) >= 0);
    for (const id of [AFF, PHILO]) assert.equal(o.propositions[porte(o, id)].priorite, 'reverifier-erreur');
    assert.notEqual(porte(o, premier), porte(o, second));
    assert.ok(porte(o, premier) < porte(o, second), `${premier} (corrigée plus tôt) avant ${second}`);
    verifierCoherence(o);
  }
  // Mathématiques (phase B, R2) : le même questionnaire refait n'établit pas le sous-chapitre ; la revérification due de
  // l'erreur est portée par la consolidation qui propose déjà ce questionnaire (priorité plus haute, aucun doublon).
  const REC = 'maths.suites.recurrence-sans-initialisation';
  const j = corrigee('quiz-maths-suites-1', 'q4', T0);
  assert.equal(planDeRevision(j, T0 + 40 * DAY).erreurs.find((x) => x.erreurId === REC)?.statut, 'due');
  const o = orienter(j, 'maths', T0 + 40 * DAY);
  const p = o.propositions[porte(o, REC)];
  assert.ok(p, 'revérification portée');
  assert.ok(ORDRE_DES_PRIORITES.indexOf(p.priorite) <= ORDRE_DES_PRIORITES.indexOf('reverifier-erreur'), p.priorite);
  verifierCoherence(o);
});

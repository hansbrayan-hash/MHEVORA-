import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapterGuide, SUBJECT_FAMILY } from '@/content/objectives';
import { erreur } from '@/content/parcours/erreurs';
import { getSeance, objectifDeLaSeance, SEANCES, seancesDuChapitre } from '@/content/seances';
import { SEANCE_MATHS_COMPLEXES_I } from '@/content/seances/maths-complexes-i';
import { SEANCE_MATHS_SUITES_RECURRENCE as S } from '@/content/seances/maths-suites-recurrence';
import { evaluateObjective, uneReussiteParQuestion, type ResolvedEvidence } from '@/tracking/objectives';
import { chaptersOf } from '@/content/programme';
import { evaluateCompetencies } from '@/tracking/competencies';
import { evaluateNotions } from '@/tracking/notions';
import { evaluerSousChapitres } from '@/tracking/sousChapitres';
import type { Activity, Evidence } from '@/tracking/types';
import { PHRASE_DEPART_JUSTE, verifier } from './diagnostic';
import { dejaPoseesDuJournal, dejaPoseesDuResume, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance, resumeDe } from './journal';
import { appliquer, demarrer, etapeDe, rejouer } from './moteur';
import { problemesDeSeance } from './validation';
import type { Action, EtatSeance, Question } from './types';

/**
 * M1, pilote 1 — séance « Le raisonnement par récurrence » : scénarios d'élève.
 * Vérifie les critères de qualité du cahier des charges (docs/maths/m1-cahier-des-charges.md) : progression réelle,
 * compréhension avant évaluation, erreurs diagnostiquées, adaptations ciblées, transfert autonome, réussite assistée
 * distinguée de la maîtrise.
 */

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 20, 9).getTime();
const Q = (id: string) => S.questions.find((q) => q.id === id)!;
const objectif = (id: string) => chapterGuide('maths', 'suites')!.objectives.find((o) => o.id === id)!;

function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  if (f.kind === 'vrai-faux') return f.bonne ? 'vrai' : 'faux';
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  return f.attendu;
}

type Extra = (e: EtatSeance) => Omit<Action, 'at'> | null;
function parcourir(reponses: Record<string, string[]> = {}, extra?: Extra, t0 = T0, dejaPosees?: string[]): EtatSeance {
  const file = Object.fromEntries(Object.entries(reponses).map(([k, v]) => [k, [...v]]));
  let e = demarrer(S, { dejaPosees });
  let t = t0;
  for (let garde = 0; e.courant.kind !== 'fin' && garde < 500; garde++) {
    t += 1000;
    const m = e.courant;
    let a = extra?.(e) ?? null;
    if (!a) {
      if (m.kind === 'explication' || (m.kind === 'question' && m.repondu)) a = { t: 'continuer' };
      else {
        const q = Q((m as { id: string }).id);
        a = { t: 'repondre', valeur: file[q.id]?.length ? file[q.id].shift()! : bonne(q) } as Omit<Action, 'at'>;
      }
    }
    e = appliquer(S, e, { ...a, at: t } as Action);
  }
  assert.equal(e.courant.kind, 'fin', 'la séance se termine');
  return e;
}
const sur = (id: string, a: Omit<Action, 'at'>): Extra => (e) =>
  e.courant.kind === 'question' && e.courant.id === id && !e.courant.repondu && !e.courant.reprise && !(a.t === 'aide' && e.courant.aide) ? a : null;
const poseesEn = (e: EtatSeance, role: string) => e.fil.filter((x) => x.kind === 'question' && x.role === role).map((x) => (x as { id: string }).id);
const textes = (e: EtatSeance) => e.fil.flatMap((x) => (x.kind === 'diagnostic' || x.kind === 'retour' ? [x.texte] : []));

function activite(e: EtatSeance, at: number): Activity {
  return {
    id: `rec${at}`, studentId: 's1', kind: 'exercise', refId: refDeSeance(S), subjectId: 'maths', chapterId: 'suites', notions: S.notions, title: S.titre,
    startedAt: at, endedAt: at + 1200_000, activeMs: 1200_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' },
    evidence: preuvesDeLaSeance(S, e), errors: erreursDeLaSeance(S, e), result: resultatDeLaSeance(S, e), updatedAt: at,
  };
}

test('récurrence : séance inscrite au chapitre Suites, provisoire, valide, rattachée au bon objectif', () => {
  assert.equal(getSeance(S.id), S);
  // Phase E : d'autres séances rejoignent le chapitre ; la récurrence reste la première inscrite.
  assert.equal(seancesDuChapitre('maths', 'suites')[0]?.id, S.id);
  assert.equal(S.review, 'pending', 'à relire par un enseignant');
  assert.deepEqual(problemesDeSeance(S, { erreurExiste: (id) => !!erreur(id) }), []);
  for (const h of S.hypotheses) assert.ok(erreur(h.erreurId), h.erreurId);
  // Les questions évaluées comptent pour l'objectif « structure et étapes clés » (o6), jamais pour « Rédiger » (o4).
  // Sauf les deux questions de calcul sur les puissances (prérequis : voir le test dédié).
  const o6 = objectif('maths.suites.o6');
  for (const q of S.questions.filter((x) => x.evaluation && !['t-pui-1', 't-pui-2'].includes(x.id))) assert.ok(o6.items!.includes(`${S.id}.${q.id}`), q.id);
  assert.equal(objectifDeLaSeance(S), o6, 'le bilan de la séance montre l’objectif qu’elle évalue');
});

test('récurrence : progression — comprendre avant d’évaluer, puis structure, modèle, preuve à compléter, critique, production', () => {
  const d = S.deroule.map((x) => x.id);
  // La première question vient après une explication, et chaque nouvelle idée est expliquée avant d'être évaluée.
  assert.equal(S.deroule[0].kind, 'explication');
  assert.ok(d.indexOf('e-structure') < d.indexOf('q-hypothese') && d.indexOf('e-structure') < d.indexOf('q-ordre'));
  assert.ok(d.indexOf('e-modele') < d.indexOf('q-modele') && d.indexOf('q-modele') < d.indexOf('q-completer'));
  assert.ok(d.indexOf('q-completer') < d.indexOf('q-fausse-preuve') && d.indexOf('q-fausse-preuve') < d.indexOf('q-div-calcul'));
  assert.equal(d.at(-1), 'e-synthese');
  // Formats demandés par le gabarit « raisonnement » : ordre, preuve à compléter (trou « [ … ] »), repérage d'une erreur.
  assert.equal(Q('q-ordre').format.kind, 'ordre');
  assert.match(S.contextes!.find((c) => c.id === Q('q-completer').contexte)!.texte, /\[ … \]/);
  assert.equal(Q('q-fausse-preuve').format.kind, 'choix');
  // Situations variées : au moins six capacités et des contextes de natures différentes (égalité, inégalité, divisibilité, suite).
  const ev = S.questions.filter((q) => q.evaluation);
  assert.ok(new Set(ev.map((q) => q.evaluation!.situation.capacite)).size >= 6);
  for (const c of ['egalite-somme', 'inegalite-puissance', 'divisibilite', 'suite-recurrente']) assert.ok(ev.some((q) => q.evaluation!.situation.contexte === c), c);
  // Aucune vérification numérique présentée comme une preuve : toute proposition juste qui la suggère est fausse.
  for (const q of ev) if (q.format.kind === 'choix') assert.ok(!/vérifi.*valeurs|quelques valeurs/i.test(q.format.choix[q.format.bonne]), q.id);
});

test('récurrence : parcours sans erreur — dix questions, aucune vérification inutile, aucune maîtrise le premier jour', () => {
  const e = parcourir();
  assert.equal(poseesEn(e, 'principale').length, 10);
  assert.deepEqual(poseesEn(e, 'sonde'), []);
  assert.equal(e.diagnostics.length, 0);
  const o6 = objectif('maths.suites.o6');
  assert.notEqual(evaluateObjective(o6, 'maths', [activite(e, T0)]).state, 'mastered', 'une séance parfaite ne suffit pas');
  // Refaire EXACTEMENT les mêmes questions un autre jour n'apporte aucune preuve nouvelle (voir les tests « répétition »).
  const j2 = activite(parcourir({}, undefined, T0 + 2 * DAY), T0 + 2 * DAY);
  const etat = evaluateObjective(o6, 'maths', [activite(e, T0), j2]);
  assert.notEqual(etat.dimensions.find((x) => x.id === 'application')!.status, 'acquired', 'les mêmes questions refaites ne valident rien');
});

test('récurrence : fausse preuve jugée correcte → hypothèse vérifiée, correction différée, explication ciblée, nouveau cas', () => {
  const e = parcourir({ 'q-fausse-preuve': ['1'], 's-init-1': ['1'] });
  assert.deepEqual(poseesEn(e, 'sonde'), ['s-init-1', 's-init-2']);
  assert.deepEqual(poseesEn(e, 'transfert'), ['t-init-1']);
  assert.ok(e.fil.some((x) => x.kind === 'explication' && x.id === 'x-init' && x.ciblee === 'sans-initialisation'));
  // La correction de la question fausse n'est montrée qu'après les vérifications.
  const k = e.fil.findIndex((x) => x.kind === 'question' && x.id === 's-init-2');
  const corr = e.fil.findIndex((x) => x.kind === 'retour' && x.correction && x.id === 'q-fausse-preuve');
  assert.ok(corr > k, 'correction différée');
  assert.deepEqual(e.diagnostics.map((d) => [d.questionId, d.conclusion]), [['q-fausse-preuve', 'travaillee']]);
  assert.ok(erreursDeLaSeance(S, e).some((x) => x.code.includes('maths.suites.recurrence-sans-initialisation')));
});

test('récurrence : chaque hypothèse est déclenchée par une réponse typique et travaillée par son explication', () => {
  const cas: [string, Record<string, string[]>, string][] = [
    ['verif-numerique', { 'q-decouverte': ['1'], 's-verif-1': ['1'] }, 'x-verif'],
    ['hypothese-pour-tout', { 'q-hypothese': ['1'], 's-hyp-1': ['1'] }, 'x-hypothese'],
    ['heredite-sans-hypothese', { 'q-ordre': ['[0,1,3,2,4]'], 's-her-1': ['2'] }, 'x-heredite'],
    ['puissance-produit', { 'q-suite-calcul': ['4^(n+1)-1'], 's-pui-1': ['1024'] }, 'x-puissance'],
  ];
  for (const [h, rep, x] of cas) {
    const e = parcourir(rep);
    assert.ok(e.diagnostics.some((d) => d.hypotheses.includes(h)), h);
    assert.ok(e.fil.some((f) => f.kind === 'explication' && f.id === x && f.ciblee === h), `${h} : explication ciblée`);
    assert.ok(poseesEn(e, 'transfert').length >= 1, `${h} : nouveau cas après l'explication`);
  }
  // Une réponse qui n'oriente vers aucune erreur connue : question de raisonnement, démarche guidée, nouveau cas.
  const inconnue = parcourir({ 'q-decouverte': ['3'] });
  assert.deepEqual(poseesEn(inconnue, 'raisonnement'), ['r-decouverte']);
  assert.ok(inconnue.fil.some((f) => f.kind === 'explication' && f.guidee === 'q-decouverte'));
  assert.deepEqual(poseesEn(inconnue, 'nouveau-cas'), ['t-verif-2']);
});

test('récurrence : réussite aidée ≠ maîtrise — indice, puis nouveau cas sans indice dans une autre situation', () => {
  const e = parcourir({}, sur('q-completer', { t: 'aide' }));
  assert.deepEqual(poseesEn(e, 'autonomie'), ['t-her-1']);
  assert.notDeepEqual(Q('t-her-1').evaluation!.situation, Q('q-completer').evaluation!.situation);
  const preuves = preuvesDeLaSeance(S, e);
  assert.equal(preuves.find((p) => p.itemId === `${S.id}.q-completer`)!.independent, false, 'réussite aidée');
  assert.equal(preuves.find((p) => p.itemId === `${S.id}.t-her-1`)!.independent, true, 'réussite autonome');
  assert.ok(textes(e).some((t) => t.startsWith('Réussi avec de l’aide')));
});

test('récurrence : « Je ne sais pas » → vérification du sens d’une implication, démarche guidée, question reposée', () => {
  const e = parcourir({}, sur('q-hypothese', { t: 'ne-sait-pas' }));
  assert.deepEqual(poseesEn(e, 'prerequis'), ['p-implication']);
  assert.ok(e.fil.some((f) => f.kind === 'explication' && f.id === 'e-structure' && f.guidee === 'q-hypothese'));
  assert.ok(e.fil.some((f) => f.kind === 'question' && f.id === 'q-hypothese' && f.reprise), 'question reposée');
  assert.ok(!erreursDeLaSeance(S, e).length, '« Je ne sais pas » n’est pas une erreur');
});

test('récurrence : calcul d’hérédité — écritures équivalentes acceptées, confusion de puissances refusée', () => {
  for (const v of ['2^(n+2)-1', '2*2^(n+1)-1', '4*2^n-1', '2(2^(n+1)-1)+1']) assert.equal(verifier(Q('q-suite-calcul'), v).verdict, 'juste', v);
  for (const v of ['4^(n+1)-1', '2^(n+1)-1', '2^(n+2)+1']) assert.equal(verifier(Q('q-suite-calcul'), v).verdict, 'faux', v);
  assert.equal(verifier(Q('q-div-calcul'), '3').verdict, 'juste');
  assert.equal(verifier(Q('q-div-calcul'), '-3').verdict, 'faux');
  // Ordre : la seule permutation juste est celle de la rédaction.
  assert.equal(verifier(Q('q-ordre'), '[0,1,2,3,4]').verdict, 'juste');
  assert.equal(verifier(Q('q-ordre'), '[0,2,1,3,4]').verdict, 'faux');
});

// ─── Vérifications demandées après le rapport du pilote 1 ─────────────────────────────────────────────────────────

test('point 1 : après une question de raisonnement réussie, phrase neutre ; la séance des complexes garde la sienne', () => {
  // Récurrence : erreur non reconnue, puis question de raisonnement réussie.
  const e = parcourir({ 'q-decouverte': ['3'], 'r-decouverte': ['0'] });
  assert.ok(textes(e).includes(PHRASE_DEPART_JUSTE));
  assert.ok(!textes(e).some((t) => /étape du calcul/.test(t)), 'plus de référence au calcul dans une séance de raisonnement');
  assert.doesNotMatch(PHRASE_DEPART_JUSTE, /calcul/);
  assert.equal(S.messageDepartJuste, undefined, 'la séance de récurrence utilise la phrase neutre commune');
  // Complexes : même situation, phrase inchangée (comportement identique à avant).
  const C = SEANCE_MATHS_COMPLEXES_I;
  let c = demarrer(C);
  let t = T0;
  const reponses: Record<string, string> = { 'q-pourquoi': '1', 'r-pourquoi': '0' };
  for (let g = 0; c.courant.kind !== 'fin' && g < 60; g++) {
    const m = c.courant;
    t += 1000;
    const action: Action =
      m.kind === 'question' && !m.repondu
        ? { t: 'repondre', valeur: reponses[m.id] ?? bonne(C.questions.find((q) => q.id === m.id)!), at: t }
        : { t: 'continuer', at: t };
    c = appliquer(C, c, action);
  }
  assert.ok(textes(c).includes('Ton point de départ est le bon : l’erreur vient sans doute d’une étape du calcul, mais je ne peux pas dire laquelle.'));
  assert.ok(!textes(c).includes(PHRASE_DEPART_JUSTE));
});

/** Preuve d'une question de la séance, telle que le journal l'enregistre. */
function preuve(qid: string, at: number, opts: { aide?: boolean; outcome?: Evidence['outcome'] } = {}): Evidence {
  const q = Q(qid);
  return { competencyId: S.competencyId, label: S.titre, outcome: opts.outcome ?? 'success', independent: !opts.aide, at, itemId: `${S.id}.${q.id}`, level: q.evaluation!.niveau, situation: `${q.evaluation!.situation.capacite}/${q.evaluation!.situation.contexte}` };
}
function jour(at: number, preuves: Evidence[]): Activity {
  return { ...activite(parcourir(), at), id: `j${at}`, evidence: preuves, errors: [] };
}
const application = (acts: Activity[]) => evaluateObjective(objectif('maths.suites.o6'), 'maths', acts).dimensions.find((d) => d.id === 'application')!;

test('point 2 : maîtrise = 3 réussites autonomes, au moins 2 situations, au moins 2 jours — aucune condition ne suffit seule', () => {
  // q-completer, q-div-calcul et q-suite-calcul : trois questions d'application, dans trois situations différentes.
  for (const q of ['q-completer', 'q-div-calcul', 'q-suite-calcul']) assert.equal(Q(q).evaluation!.niveau, 'application');
  const J1 = T0;
  const J2 = T0 + 2 * DAY;
  // 3 réussites, 3 situations, MÊME jour : non.
  const memeJour = application([jour(J1, [preuve('q-completer', J1), preuve('q-div-calcul', J1 + 1), preuve('q-suite-calcul', J1 + 2)])]);
  assert.equal(memeJour.status, 'in_progress');
  assert.ok(memeJour.missing.some((m) => /autre jour/.test(m)));
  // 3 réussites sur 2 jours, mais toujours la MÊME situation : non.
  const memeSituation = application([jour(J1, [preuve('q-completer', J1), preuve('q-completer', J1 + 1)]), jour(J2, [preuve('q-completer', J2)])]);
  assert.equal(memeSituation.status, 'in_progress');
  assert.ok(memeSituation.missing.some((m) => /autre activité|autre situation/.test(m)));
  // 2 réussites seulement (2 situations, 2 jours) : non — une simple réussite un autre jour ne suffit pas.
  const deux = application([jour(J1, [preuve('q-completer', J1)]), jour(J2, [preuve('q-div-calcul', J2)])]);
  assert.equal(deux.status, 'in_progress');
  assert.ok(deux.missing.some((m) => /réussite/.test(m) && /sans aide/.test(m)));
  // Les trois conditions réunies (3 réussites, 2 situations, 2 jours) : oui.
  const ok = application([jour(J1, [preuve('q-completer', J1), preuve('q-div-calcul', J1 + 1)]), jour(J2, [preuve('q-suite-calcul', J2)])]);
  assert.equal(ok.status, 'acquired');
});

test('point 2 : une réussite aidée (indice, ou « Je ne sais pas » puis aide) n’est jamais comptée comme autonome', () => {
  const J1 = T0;
  const J2 = T0 + 2 * DAY;
  // Même schéma que le cas acquis, mais la réussite du 2ᵉ jour est aidée : non acquis.
  const aidee = application([jour(J1, [preuve('q-completer', J1), preuve('q-div-calcul', J1 + 1)]), jour(J2, [preuve('q-suite-calcul', J2, { aide: true })])]);
  assert.equal(aidee.status, 'in_progress');
  assert.equal(aidee.successes, 2, 'seules les réussites autonomes sont comptées');
  // Trois réussites aidées, dans 3 situations, sur 2 jours : rien n'est acquis.
  const toutAide = application([jour(J1, [preuve('q-completer', J1, { aide: true }), preuve('q-div-calcul', J1 + 1, { aide: true })]), jour(J2, [preuve('q-suite-calcul', J2, { aide: true })])]);
  assert.equal(toutAide.status, 'in_progress');
  assert.equal(toutAide.successes, 0);
  // Dans la séance elle-même : indice demandé → preuve non autonome ; « Je ne sais pas » puis question reposée → idem.
  const indice = preuvesDeLaSeance(S, parcourir({}, sur('q-completer', { t: 'aide' })));
  assert.equal(indice.find((p) => p.itemId === `${S.id}.q-completer`)!.independent, false);
  const nsp = preuvesDeLaSeance(S, parcourir({}, sur('q-div-calcul', { t: 'ne-sait-pas' })));
  assert.equal(nsp.find((p) => p.itemId === `${S.id}.q-div-calcul`)!.independent, false);
});

test('point 3 : la rédaction complète n’est jamais déclarée maîtrisée par la séance (structure et étapes clés seulement)', () => {
  // L'objectif « Rédiger » ne reçoit aucune question de la séance : il est inchangé (questionnaire seulement).
  const o4 = objectif('maths.suites.o4');
  assert.equal(o4.label, 'Rédiger un raisonnement par récurrence');
  assert.deepEqual(o4.items, ['quiz-maths-suites-1.q3', 'quiz-maths-suites-1.q4']);
  // Même après deux séances parfaites, deux jours différents : « Rédiger » n'est pas maîtrisé, son niveau application
  // reste non évaluable par MHÉVORA.
  const deuxJours = [activite(parcourir(), T0), activite(parcourir({}, undefined, T0 + 2 * DAY), T0 + 2 * DAY)];
  const r = evaluateObjective(o4, 'maths', deuxJours);
  assert.notEqual(r.state, 'mastered');
  assert.equal(r.dimensions.find((d) => d.id === 'application')!.status, 'to_assess');
  assert.ok(r.unassessable.includes('application'));
  // L'objectif évalué par la séance dit ce qu'il mesure, sans parler de rédaction.
  const o6 = objectif('maths.suites.o6');
  assert.doesNotMatch(o6.label, /rédig|rédaction/i);
  assert.match(o6.label, /structure/);
  // La limite est dite à l'élève (au début de la séance et dans le bilan).
  assert.match(S.limite!, /pas une rédaction complète/);
  assert.match(S.limite!, /papier/);
  // Séance des complexes : aucune limite ajoutée, même objectif qu'avant dans le bilan.
  assert.equal(SEANCE_MATHS_COMPLEXES_I.limite, undefined);
  assert.equal(objectifDeLaSeance(SEANCE_MATHS_COMPLEXES_I)?.id, 'maths.complexes.o0');
});

// ─── Corrections après le contrôle des niveaux : répétition, nouvelles questions, prérequis ───────────────────────

const PARCOURS = S.deroule.filter((d) => d.kind === 'question').map((d) => d.id);
const niveau = (acts: Activity[], d: string) => evaluateObjective(objectif('maths.suites.o6'), 'maths', acts).dimensions.find((x) => x.id === d)!;
/** Passage `k` (0, 1, 2…) d'un élève sans erreur, k jours après le premier, avec les questions vues aux passages d'avant. */
function passages(n: number): { etats: EtatSeance[]; acts: Activity[] } {
  const etats: EtatSeance[] = [];
  const acts: Activity[] = [];
  for (let k = 0; k < n; k++) {
    const t = T0 + k * 2 * DAY;
    const e = parcourir({}, undefined, t, dejaPoseesDuJournal(S, acts));
    etats.push(e);
    acts.push(activite(e, t));
  }
  return { etats, acts };
}

test('répétition : refaire les MÊMES questions un autre jour ne suffit à maîtriser aucun niveau', () => {
  // Deux passages identiques (même questions : ancienne reprise, ou toutes les variantes déjà vues), deux jours.
  const acts = [activite(parcourir(), T0), activite(parcourir({}, undefined, T0 + 2 * DAY), T0 + 2 * DAY)];
  for (const d of ['connaissance', 'comprehension', 'application']) assert.notEqual(niveau(acts, d).status, 'acquired', d);
  assert.notEqual(evaluateObjective(objectif('maths.suites.o6'), 'maths', acts).state, 'mastered');
  // La connaissance n'a qu'une question dans le parcours (q-hypothese) : réussie deux fois, elle compte une fois.
  assert.equal(niveau(acts, 'connaissance').successes, 1);
  // Même dix passages identiques ne changent rien.
  const dix = Array.from({ length: 10 }, (_, k) => activite(parcourir({}, undefined, T0 + k * DAY), T0 + k * DAY));
  for (const d of ['connaissance', 'comprehension', 'application']) assert.notEqual(niveau(dix, d).status, 'acquired', d);
});

test('répétition : au passage suivant, de nouvelles questions du même niveau sont posées, dans d’autres situations', () => {
  const { etats, acts } = passages(3);
  const [p1, p2, p3] = etats;
  assert.deepEqual(poseesEn(p1, 'principale'), PARCOURS, 'premier passage : le parcours écrit');
  // Deuxième passage : chaque question du parcours est remplacée par sa variante, jamais revue.
  const p2q = poseesEn(p2, 'principale');
  assert.deepEqual(p2q, PARCOURS.map((id) => S.variantes![id][0]));
  assert.ok(p2q.every((id) => !PARCOURS.includes(id)), 'aucune question du premier passage');
  assert.deepEqual(Object.keys(p2.remplacees ?? {}), PARCOURS, 'la progression compte chaque étape remplacée');
  for (const id of PARCOURS) {
    const q = Q(id);
    for (const v of S.variantes![id].map(Q)) {
      assert.equal(v.evaluation!.niveau, q.evaluation!.niveau, `${v.id} : même niveau que ${id}`);
      assert.notDeepEqual(v.evaluation!.situation, q.evaluation!.situation, `${v.id} : autre situation`);
      // Pas un simple changement de nombres : autre énoncé partagé (ou aucun), et une autre situation.
      if (v.contexte || q.contexte) assert.notEqual(v.contexte, q.contexte, `${v.id} : autre énoncé`);
      assert.equal(etapeDe(S, v.id), id);
    }
  }
  // La démarche guidée d'une variante reprend l'explication de sa question d'origine.
  const nsp = parcourir({}, sur('v-hypothese', { t: 'ne-sait-pas' }), T0 + 2 * DAY, dejaPoseesDuJournal(S, acts.slice(0, 1)));
  assert.ok(nsp.fil.some((x) => x.kind === 'question' && x.id === 'v-hypothese' && x.reprise), 'question reposée après aide');
  // Troisième passage : toutes les variantes ont été vues, le parcours écrit revient (il ne comptera qu'une fois).
  assert.deepEqual(poseesEn(p3, 'principale'), PARCOURS);
  // Reprise : les questions vues sont gardées, le passage est rejoué à l'identique.
  const resume = resumeDe(p2);
  assert.deepEqual(dejaPoseesDuResume(resume, S), p2.dejaPosees);
  assert.deepEqual(rejouer(S, p2.actions, { dejaPosees: dejaPoseesDuResume(resume, S) }).fil, p2.fil);
});

test('répétition : de nouvelles questions un autre jour sont de vraies preuves — les seuils communs s’appliquent', () => {
  const { acts } = passages(3);
  // Passage 1 seul : rien d'acquis (un seul jour).
  for (const d of ['connaissance', 'comprehension', 'application']) assert.notEqual(niveau(acts.slice(0, 1), d).status, 'acquired', d);
  // Passages 1 et 2 (questions différentes, deux jours) : les seuils sont atteints, sans aucun seuil modifié.
  for (const d of ['connaissance', 'comprehension', 'application']) assert.equal(niveau(acts.slice(0, 2), d).status, 'acquired', d);
  // Le troisième passage (questions déjà vues) n'ajoute aucune réussite.
  for (const d of ['connaissance', 'comprehension', 'application']) assert.equal(niveau(acts, d).successes, niveau(acts.slice(0, 2), d).successes, d);
});

test('répétition : une réussite par question, mais une réussite aidée n’empêche pas la première réussite autonome', () => {
  const ev = (at: number, verified: boolean, itemId = `${S.id}.q-completer`, outcome: ResolvedEvidence['outcome'] = 'success'): ResolvedEvidence =>
    ({ activityId: 'a', kind: 'exercise', competencyId: S.competencyId, itemId, level: 'application', outcome, verified, selfReported: false, context: 'c', at });
  const garde = uneReussiteParQuestion([ev(3, true), ev(1, false), ev(2, true), ev(4, false, undefined, 'failure'), ev(5, true, `${S.id}.q-div-calcul`)]);
  assert.deepEqual(garde.map((e) => [e.at, e.verified]), [[1, false], [2, true], [3, false], [4, false], [5, true]], 'aidée inchangée, première autonome gardée, la 2ᵉ autonome n’est plus une preuve, rien n’est supprimé');
});

test('prérequis : les questions sur les puissances ne valident pas la connaissance de la récurrence', () => {
  const o6 = objectif('maths.suites.o6');
  for (const id of ['t-pui-1', 't-pui-2']) {
    assert.ok(!o6.items!.includes(`${S.id}.${id}`), id);
    // Toujours disponibles : transferts de l'erreur « a × aⁿ », nouveau cas, et preuve de correction de cette erreur.
    assert.ok(Q(id).evaluation, `${id} reste une question évaluée de la séance`);
    assert.ok(S.hypotheses.find((h) => h.id === 'puissance-produit')!.transferts.includes(id));
    assert.ok(erreur('maths.suites.produit-de-puissances')!.preuveDeCorrection!.attestePar!.includes(`tache:${S.id}.${id}`));
  }
  const jour = (at: number, ids: string[]): Activity => ({
    ...activite(parcourir(), at), id: `p${at}`, errors: [],
    evidence: ids.map((id, k) => ({ competencyId: S.competencyId, label: S.titre, outcome: 'success' as const, independent: true, at: at + k, itemId: `${S.id}.${id}`, level: Q(id).evaluation!.niveau, situation: 'x' })),
  });
  // Réussites sur les puissances seulement, deux jours : la connaissance de la récurrence reste à évaluer.
  const puissances = niveau([jour(T0, ['t-pui-1']), jour(T0 + 2 * DAY, ['t-pui-2'])], 'connaissance');
  assert.equal(puissances.status, 'to_assess');
  assert.equal(puissances.successes, 0);
  // Deux vraies questions de connaissance sur la récurrence, deux jours : acquise (seuil commun inchangé).
  assert.equal(niveau([jour(T0, ['t-hyp-1']), jour(T0 + 2 * DAY, ['t-init-2'])], 'connaissance').status, 'acquired');
});

test('classement : la justification de divisibilité mesure la compréhension, le calcul reste de l’application', () => {
  assert.equal(Q('q-div-conclure').evaluation!.niveau, 'comprehension');
  assert.equal(Q('v-div-conclure').evaluation!.niveau, 'comprehension');
  assert.equal(Q('q-div-calcul').evaluation!.niveau, 'application');
  // Application dans le parcours écrit : trois questions de production, dans trois situations.
  const app = PARCOURS.map(Q).filter((q) => q.evaluation!.niveau === 'application');
  assert.deepEqual(app.map((q) => q.id), ['q-completer', 'q-div-calcul', 'q-suite-calcul']);
  assert.equal(new Set(app.map((q) => JSON.stringify(q.evaluation!.situation))).size, 3);
});

test('autres séances et autres objectifs : règles générales inchangées', () => {
  // Seul l'objectif o6 a la protection « une réussite par question ».
  const proteges: string[] = [];
  for (const subjectId of Object.keys(SUBJECT_FAMILY) as (keyof typeof SUBJECT_FAMILY)[])
    for (const c of chaptersOf(subjectId)) for (const o of chapterGuide(subjectId, c.id)?.objectives ?? []) if (o.uneReussiteParQuestion) proteges.push(o.id);
  assert.deepEqual(proteges, ['maths.suites.o6']);
  // Mission mathématiques, phase B (R2, règle validée) : en mathématiques, une question déjà rencontrée ne fournit plus de
  // nouvelle preuve d'acquisition, quelle que soit l'activité (o4, questionnaire réussi deux jours de suite : une preuve).
  const quiz = (at: number): Activity => ({
    ...activite(parcourir(), at), id: `q${at}`, kind: 'quiz', refId: 'quiz-maths-suites-1', errors: [],
    evidence: [{ competencyId: 'maths.suites.recurrence', label: 'x', outcome: 'success', independent: true, at, itemId: 'quiz-maths-suites-1.q3', level: 'connaissance' }],
  });
  const o4 = evaluateObjective(objectif('maths.suites.o4'), 'maths', [quiz(T0), quiz(T0 + 2 * DAY)]);
  assert.equal(o4.dimensions.find((d) => d.id === 'connaissance')!.status, 'in_progress');
  assert.equal(o4.dimensions.find((d) => d.id === 'connaissance')!.successes, 1);
  assert.equal(o4.state, 'consolidating');
  // Séance des complexes (mission mathématiques, phase B) : elle a maintenant ses variantes ; quand tout a été posé, un
  // élève qui la refait reçoit le parcours d'origine (contenu épuisé : rien n'est inventé).
  const C = SEANCE_MATHS_COMPLEXES_I;
  assert.equal(Object.keys(C.variantes ?? {}).length, 10);
  const toutes = C.questions.map((q) => q.id);
  assert.deepEqual(demarrer(C, { dejaPosees: toutes }).fil, demarrer(C).fil);
  assert.equal(demarrer(C).dejaPosees, undefined, 'premier passage : état inchangé');
});

test('variantes : toute réponse fausse, « Je ne sais pas » ou indice mène la séance à son terme ; écritures équivalentes acceptées', () => {
  const vues = PARCOURS;
  for (const v of Object.values(S.variantes!).flat()) {
    const q = Q(v);
    const fausses = q.format.kind === 'choix' ? q.format.choix.map((_, k) => String(k)).filter((k) => k !== bonne(q)) : ['0'];
    for (const f of fausses) {
      const e = parcourir({ [v]: [f] }, undefined, T0, vues);
      assert.equal(e.reponses[v].premier, 'faux', `${v} ← ${f}`);
      assert.ok(e.diagnostics.some((d) => d.questionId === v && d.conclusion), `${v} ← ${f} : diagnostic conclu`);
    }
    parcourir({}, sur(v, { t: 'ne-sait-pas' }), T0, vues);
    if (q.aide) assert.equal(preuvesDeLaSeance(S, parcourir({}, sur(v, { t: 'aide' }), T0, vues)).find((p) => p.itemId === `${S.id}.${v}`)!.independent, false);
  }
  for (const [v, ok] of [['v-div-calcul', ['3n^2+3n', '3n(n+1)', '3*n*(n+1)']], ['v-suite-calcul', ['(n+1)^2', 'n^2+2n+1']]] as const)
    for (const r of ok) assert.equal(verifier(Q(v), r).verdict, 'juste', `${v} : ${r}`);
  assert.equal(verifier(Q('v-div-calcul'), '3n^2+3n+1').verdict, 'faux');
  assert.equal(verifier(Q('v-suite-calcul'), 'n^2+1').verdict, 'faux');
});

// ─── Compétence « Raisonner par récurrence » : mêmes protections, limitées aux preuves de la séance ────────────────

const SEANCES_PROTEGEES = () => SEANCES.filter((x) => x.preuvesDeCompetence).map((x) => x.id);
const competence = (acts: Activity[], id = S.competencyId) => evaluateCompetencies(acts).find((c) => c.id === id);
const notionRecurrence = (acts: Activity[]) => evaluateNotions(acts).find((n) => n.subjectId === 'maths' && n.notionId === 'recurrence');
/** Questionnaire existant (quiz-maths-suites-1, questions de récurrence q3 et q4) réussi à l'instant `at`. */
const quizRecurrence = (at: number): Activity => ({
  ...activite(parcourir(), at), id: `quiz${at}`, kind: 'quiz', refId: 'quiz-maths-suites-1', errors: [],
  evidence: ['q3', 'q4'].map((q, k) => ({ competencyId: 'maths.suites.recurrence', label: 'Raisonner par récurrence', outcome: 'success' as const, independent: true, at: at + k, itemId: `quiz-maths-suites-1.${q}` })),
});

test('compétence (1) : une même question de la séance ne fournit qu’une preuve, même répétée sur plusieurs jours', () => {
  assert.ok(S.preuvesDeCompetence, 'protection déclarée par la séance');
  const trois = [0, 1, 2].map((k) => activite(parcourir({}, undefined, T0 + k * 2 * DAY), T0 + k * 2 * DAY));
  const c = competence(trois)!;
  assert.equal(c.successes, 10, 'dix questions différentes, comptées une fois chacune (et non 30)');
  assert.equal(c.days, 1, 'les jours suivants n’apportent aucune nouvelle preuve');
  assert.equal(c.status, 'in_progress');
  // Les répétitions restent des tentatives réussies : le dernier résultat reste une réussite, rien n'est perdu.
  assert.equal(c.attempts, 30);
  assert.equal(c.lastOutcome, 'success');
  assert.ok(!c.gaps.last && !c.gaps.recent);
  // Même règle pour la notion « récurrence », jugée sur les mêmes preuves.
  assert.notEqual(notionRecurrence(trois)!.status, 'mastered');
});

test('compétence (2) : les questions sur les puissances ne la valident pas (prérequis et diagnostic seulement)', () => {
  assert.deepEqual(S.preuvesDeCompetence!.prerequis, ['t-pui-1', 't-pui-2']);
  const jour = (at: number, id: string): Activity => ({
    ...activite(parcourir(), at), id: `pui${at}`, errors: [],
    evidence: [{ competencyId: S.competencyId, label: S.titre, outcome: 'success', independent: true, at, itemId: `${S.id}.${id}`, level: 'connaissance', situation: `x/${id}` }],
  });
  const acts = [jour(T0, 't-pui-1'), jour(T0 + 2 * DAY, 't-pui-2'), jour(T0 + 4 * DAY, 't-pui-1')];
  const c = competence(acts)!;
  assert.equal(c.successes, 0);
  assert.equal(c.attempts, 0, 'aucune preuve de la compétence');
  assert.notEqual(c.status, 'confirmed');
  // Les preuves restent dans le journal (diagnostic, preuve de correction de l'erreur a × aⁿ).
  assert.equal(acts.flatMap((a) => a.evidence).length, 3);
});

test('compétence (3) : les nouvelles questions (variantes) sont de nouvelles preuves, car elles évaluent la récurrence', () => {
  for (const v of Object.values(S.variantes!).flat()) {
    assert.ok(!S.preuvesDeCompetence!.prerequis.includes(v), v);
    assert.ok(objectif('maths.suites.o6').items!.includes(`${S.id}.${v}`), `${v} : évalue la structure d’une récurrence`);
  }
  const { acts } = passages(2);
  const c = competence(acts)!;
  assert.equal(c.successes, 20, '10 questions du 1er passage + 10 variantes du 2e');
  assert.equal(c.days, 2);
  assert.equal(c.status, 'confirmed', 'règle commune (3 réussites, 2 situations, 2 jours) atteinte par de vraies preuves');
  assert.equal(notionRecurrence(acts)!.status, 'mastered');
});

test('compétence (4) : preuves historiques conservées, aucune remise à zéro, aucun double comptage', () => {
  // Historique : deux questionnaires (hors séance) à deux jours, puis un passage de la séance, puis le même passage refait.
  const histo = [quizRecurrence(T0 - 10 * DAY), quizRecurrence(T0 - 8 * DAY)];
  const p1 = activite(parcourir({}, undefined, T0), T0);
  const p1bis = activite(parcourir({}, undefined, T0 + 2 * DAY), T0 + 2 * DAY);
  const acts = [...histo, p1, p1bis];
  const avant = JSON.stringify(acts);
  const c = competence(acts)!;
  // Phase B (R2) : q3 et q4, répétées, ne comptent qu'une fois chacune (2) ; séance : 10 une fois. Les réponses restent
  // toutes dans le journal et dans les tentatives.
  assert.equal(c.successes, 2 + 10);
  assert.equal(c.attempts, 4 + 20, 'toutes les réponses restent des tentatives');
  assert.equal(c.days, 2, 'le jour du premier questionnaire et celui du 1er passage');
  assert.equal(c.status, 'confirmed', 'la progression n’est pas remise à zéro');
  assert.equal(competence(histo)!.successes, 2, 'historique seul : une preuve par question');
    // Le journal n'est jamais modifié par le calcul.
  assert.equal(JSON.stringify(acts), avant);
  // Le premier passage, enregistré avant cette protection, compte entièrement : seule la répétition est neutralisée.
  assert.equal(competence([p1])!.successes, 10);
  assert.equal(competence([p1, p1bis])!.successes, 10);
});

test('compétence (5) : seules les preuves de la séance de récurrence sont concernées — autres compétences inchangées', () => {
  // Seule la séance de récurrence déclare cette protection.
  assert.deepEqual(SEANCES_PROTEGEES(), [S.id]);
  // Séance des complexes refaite à l'identique deux jours : chaque réussite compte, comme avant.
  const C = SEANCE_MATHS_COMPLEXES_I;
  const passageC = (at: number): Activity => {
    let e = demarrer(C);
    let t = at;
    for (let g = 0; e.courant.kind !== 'fin' && g < 200; g++) {
      const m = e.courant;
      t += 1000;
      e = appliquer(C, e, m.kind === 'question' && !m.repondu ? { t: 'repondre', valeur: bonne(C.questions.find((q) => q.id === m.id)!), at: t } : { t: 'continuer', at: t });
    }
    return { ...activite(parcourir(), at), id: `c${at}`, refId: refDeSeance(C), notions: C.notions, evidence: preuvesDeLaSeance(C, e), errors: [] };
  };
  const un = competence([passageC(T0)], C.competencyId)!;
  const deux = competence([passageC(T0), passageC(T0 + 2 * DAY)], C.competencyId)!;
  assert.ok(un.successes > 0);
  // Phase B (R2) : en mathématiques, la séance refaite à l'identique n'apporte aucune nouvelle preuve d'acquisition
  // (les complexes n'ont pas encore de variantes : c'est un manque de contenu signalé, pas une faute de l'élève).
  assert.equal(deux.successes, un.successes, 'répétitions : tentatives réussies, pas de nouvelles preuves');
  assert.equal(deux.attempts, 2 * un.attempts);
  // Questionnaires de récurrence répétés : une preuve par question.
  assert.equal(competence([quizRecurrence(T0), quizRecurrence(T0 + DAY)])!.successes, 2);
  // Une preuve de la compétence venant d'une autre activité, même avec un élément au format « x.y », n'est pas touchée.
  const autre: Activity = { ...quizRecurrence(T0), id: 'autre', evidence: [0, 1].map((k) => ({ competencyId: S.competencyId, label: 'x', outcome: 'success' as const, independent: true, at: T0 + k, itemId: 'quiz-maths-suites-1.q3' })) };
  assert.equal(competence([autre])!.successes, 1, 'même question deux fois : une preuve (R2)');
});

// ─── Sous-chapitre « Raisonnement par récurrence » : mêmes protections ; cohérence des quatre suivis ─────────────

const SC = 'maths/suites/raisonnement-recurrence';
const sousChapitre = (acts: Activity[], key = SC) => {
  const r = evaluerSousChapitres(acts, 'maths');
  return { etat: r.etats.find((x) => x.key === key)!, nonRattachees: r.nonRattachees };
};
const niveauSC = (acts: Activity[], d: string, key = SC) => sousChapitre(acts, key).etat.niveaux.find((n) => n.id === d)!;
/** Les quatre suivis d'un même élève : objectif o6, compétence, notion, sous-chapitre. */
function quatreSuivis(acts: Activity[]) {
  return {
    objectif: evaluateObjective(objectif('maths.suites.o6'), 'maths', acts).state === 'mastered',
    competence: competence(acts)?.status === 'confirmed',
    notion: notionRecurrence(acts)?.status === 'mastered',
    sousChapitre: sousChapitre(acts).etat.etat === 'mastered',
  };
}
const preuveSeance = (at: number, id: string, opts: { aide?: boolean } = {}): Activity => ({
  ...activite(parcourir(), at), id: `ps${at}${id}`, errors: [],
  evidence: [{ competencyId: S.competencyId, label: S.titre, outcome: 'success', independent: !opts.aide, at, itemId: `${S.id}.${id}`, level: Q(id).evaluation!.niveau, situation: `${Q(id).evaluation!.situation.capacite}/${Q(id).evaluation!.situation.contexte}` }],
});

test('sous-chapitre (1) : une même question ne compte qu’une fois, même réussie plusieurs jours', () => {
  assert.equal(S.sousChapitre, SC);
  const trois = [0, 1, 2].map((k) => activite(parcourir({}, undefined, T0 + k * 2 * DAY), T0 + k * 2 * DAY));
  const e = sousChapitre(trois).etat;
  assert.notEqual(e.etat, 'mastered');
  for (const d of ['connaissance', 'comprehension', 'application']) assert.notEqual(niveauSC(trois, d).status, 'acquired', d);
  assert.equal(niveauSC(trois, 'connaissance').successes, 1, 'q-hypothese, réussie trois fois, compte une fois');
  assert.equal(niveauSC(trois, 'application').successes, 3, 'trois questions d’application, une fois chacune');
  // Même question isolée, réussie sans aide sur trois jours : une seule preuve.
  const meme = [0, 2, 4].map((k) => preuveSeance(T0 + k * DAY, 'q-completer'));
  assert.equal(niveauSC(meme, 'application').successes, 1);
});

test('sous-chapitre (2) : les questions sur les puissances restent visibles comme prérequis, sans compter', () => {
  const acts = [preuveSeance(T0, 't-pui-1'), preuveSeance(T0 + 2 * DAY, 't-pui-2'), preuveSeance(T0 + 4 * DAY, 't-pui-1')];
  const { etat, nonRattachees } = sousChapitre(acts);
  assert.equal(etat.preuves.length, 0, 'aucune preuve de maîtrise du sous-chapitre');
  assert.notEqual(etat.etat, 'mastered');
  assert.deepEqual(nonRattachees.filter((n) => n.itemId?.startsWith(`${S.id}.t-pui`)).map((n) => n.motif), ['evalue-un-prerequis', 'evalue-un-prerequis', 'evalue-un-prerequis']);
  // Toujours dans la séance pour l'aide et le diagnostic.
  assert.ok(S.hypotheses.some((h) => h.transferts.includes('t-pui-1')) && Q('q-div-calcul').accompagnement!.nouveauxCas.includes('t-pui-2'));
});

test('sous-chapitre (3) : les 10 variantes sont de nouvelles preuves du sous-chapitre', () => {
  const { acts } = passages(2);
  const e = sousChapitre(acts).etat;
  const items = new Set(e.preuves.map((p) => p.itemId));
  for (const v of Object.values(S.variantes!).flat()) assert.ok(items.has(`${S.id}.${v}`), v);
  for (const d of ['connaissance', 'comprehension', 'application']) assert.equal(niveauSC(acts, d).status, 'acquired', d);
  assert.equal(e.etat, 'mastered');
});

test('sous-chapitre (4) : preuves historiques (questionnaires) conservées, aucune progression remise à zéro', () => {
  const histo = [quizRecurrence(T0 - 10 * DAY), quizRecurrence(T0 - 8 * DAY)];
  const avant = sousChapitre(histo).etat;
  // Phase B (R2) : q3 (connaissance) réussie deux fois ne compte qu'une fois ; la réponse reste listée.
  assert.equal(niveauSC(histo, 'connaissance').successes, 1);
  assert.equal(niveauSC(histo, 'connaissance').status, 'in_progress');
  assert.equal(avant.preuves.length, 4, 'les quatre réponses restent listées');
  // Ajouter des passages de la séance (dont une répétition) ne retire rien à l'historique.
  const tout = [...histo, activite(parcourir(), T0), activite(parcourir({}, undefined, T0 + 2 * DAY), T0 + 2 * DAY)];
  const json = JSON.stringify(tout);
  for (const d of ['connaissance', 'comprehension', 'application']) assert.ok(niveauSC(tout, d).successes >= (avant.niveaux.find((n) => n.id === d)?.successes ?? 0), d);
  assert.equal(niveauSC(tout, 'connaissance').status, 'acquired', 'une nouvelle question un autre jour complète la preuve');
  assert.equal(niveauSC(tout, 'connaissance').successes, 1 + 1, 'historique (q3 une fois) + q-hypothese une fois');
  assert.equal(JSON.stringify(tout), json, 'journal intact');
});

test('sous-chapitre (5) : phase B (R2) — en mathématiques, une séance refaite à l’identique n’apporte aucune nouvelle preuve', () => {
  const C = SEANCE_MATHS_COMPLEXES_I;
  const passageC = (at: number): Activity => {
    let e = demarrer(C);
    let t = at;
    for (let g = 0; e.courant.kind !== 'fin' && g < 200; g++) {
      const m = e.courant;
      t += 1000;
      e = appliquer(C, e, m.kind === 'question' && !m.repondu ? { t: 'repondre', valeur: bonne(C.questions.find((q) => q.id === m.id)!), at: t } : { t: 'continuer', at: t });
    }
    return { ...activite(parcourir(), at), id: `cc${at}`, refId: refDeSeance(C), chapterId: C.chapterId, notions: C.notions, evidence: preuvesDeLaSeance(C, e), errors: [] };
  };
  const un = evaluerSousChapitres([passageC(T0)], 'maths').etats;
  const deux = evaluerSousChapitres([passageC(T0), passageC(T0 + 2 * DAY)], 'maths').etats;
  const touches = un.filter((x) => x.preuves.length);
  assert.ok(touches.length > 0);
  for (const x of touches) {
    const y = deux.find((z) => z.key === x.key)!;
    for (const n of x.niveaux) {
      assert.equal(y.niveaux.find((m) => m.id === n.id)!.successes, n.successes, `${x.key} ${n.id} : répétitions sans nouvelle preuve`);
      assert.equal(y.niveaux.find((m) => m.id === n.id)!.attempts, 2 * n.attempts, `${x.key} ${n.id} : tentatives conservées`);
    }
  }
});

test('sous-chapitre (6) : les tentatives répétées restent visibles ; seul leur poids dans la maîtrise est limité', () => {
  const trois = [0, 1, 2].map((k) => activite(parcourir({}, undefined, T0 + k * 2 * DAY), T0 + k * 2 * DAY));
  const e = sousChapitre(trois).etat;
  assert.equal(e.preuves.length, 30, 'les 30 réponses restent listées');
  assert.ok(e.preuves.every((p) => p.verified), 'listées telles qu’enregistrées (sans aide)');
  assert.equal(e.preuves.filter((p) => p.itemId === `${S.id}.q-hypothese`).length, 3);
  assert.equal(trois.flatMap((a) => a.evidence).length, 30, 'journal intact');
  // Phase B (R2) : une réussite aidée reste aidée ; la même question réussie seule ensuite est déjà rencontrée (sa solution
  // a été vue) : ce n'est pas une nouvelle preuve. Une AUTRE question réussie seule, si.
  const aide = [preuveSeance(T0, 'q-completer', { aide: true }), preuveSeance(T0 + 2 * DAY, 'q-completer')];
  assert.equal(niveauSC(aide, 'application').successes, 0);
  assert.equal(niveauSC(aide, 'application').attempts, 2);
  const autre = [preuveSeance(T0, 'q-completer', { aide: true }), preuveSeance(T0 + 2 * DAY, 'q-div-calcul')];
  assert.equal(niveauSC(autre, 'application').successes, 1);
});

test('cohérence : objectif, compétence, notion et sous-chapitre donnent la même conclusion', () => {
  const cas: [string, Activity[], boolean][] = [
    ['un passage', [activite(parcourir(), T0)], false],
    ['trois passages identiques', [0, 1, 2].map((k) => activite(parcourir({}, undefined, T0 + k * 2 * DAY), T0 + k * 2 * DAY)), false],
    ['puissances seulement', [preuveSeance(T0, 't-pui-1'), preuveSeance(T0 + 2 * DAY, 't-pui-2')], false],
    ['passage puis variantes un autre jour', passages(2).acts, true],
    ['trois passages (le 3e répète)', passages(3).acts, true],
  ];
  for (const [nom, acts, attendu] of cas) {
    const s = quatreSuivis(acts);
    assert.deepEqual(s, { objectif: attendu, competence: attendu, notion: attendu, sousChapitre: attendu }, nom);
  }
  // Même nombre de réussites comptées pour la connaissance dans l'objectif et le sous-chapitre (mêmes questions).
  const { acts } = passages(3);
  for (const d of ['connaissance', 'comprehension', 'application']) assert.equal(niveau(acts, d).successes, niveauSC(acts, d).successes, d);
});

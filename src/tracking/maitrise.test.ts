import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SEANCE_MATHS_SUITES_RECURRENCE as R } from '@/content/seances/maths-suites-recurrence';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from '@/tutor/journal';
import { appliquer, demarrer, etapeDe } from '@/tutor/moteur';
import type { Action, EtatSeance, Question } from '@/tutor/types';
import { evaluateCompetencies } from './competencies';
import {
  accelereLaFragilisation,
  estAcquis,
  PARAMETRES_MAITRISE,
  parametresDe,
  qualifierPreuves,
  suivreMaitrise,
  type PreuveBase,
} from './maitrise';
import { evaluateNotions } from './notions';
import { orienter } from './orientation';
import { evaluerSousChapitres } from './sousChapitres';
import type { Activity, Evidence } from './types';

/**
 * ÉTATS DE MAÎTRISE (mission mathématiques, phase B) : règles R1 à R11 sur des journaux produits par le VRAI moteur de
 * séance (pilote 1, récurrence), et sur des preuves isolées pour les cas limites. Aucun journal n'est modifié.
 */

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 9).getTime();
const J = (n: number, h = 0) => T0 + n * DAY + h * 3_600_000;
const SC = 'maths/suites/raisonnement-recurrence';
const conf = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
let seq = 0;

function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  if (f.kind === 'vrai-faux') return f.bonne ? 'vrai' : 'faux';
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  return f.attendu;
}
function fausse(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String((f.bonne + 1) % f.choix.length);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k).reverse());
  if (f.kind === 'vrai-faux') return f.bonne ? 'faux' : 'vrai';
  if (f.kind === 'classement') return JSON.stringify([...f.attendu].reverse());
  return '12345';
}

/** Un passage de la séance de récurrence par le moteur réel ; `faux` : étapes ratées ; `valeurs` : réponses imposées. */
function passage(at: number, prev: Activity[], o: { faux?: string[]; valeurs?: Record<string, string> } = {}): Activity {
  let e: EtatSeance = demarrer(R, { dejaPosees: dejaPoseesDuJournal(R, prev) });
  const faux = new Set(o.faux ?? []);
  const utilisees = new Set<string>();
  let t = at;
  for (let g = 0; e.courant.kind !== 'fin' && g < 600; g++) {
    t += 1000;
    const m = e.courant;
    let a: { t: 'continuer' } | { t: 'repondre'; valeur: string };
    if (m.kind === 'explication' || (m.kind === 'question' && m.repondu)) a = { t: 'continuer' };
    else {
      const q = R.questions.find((x) => x.id === m.id)!;
      if (o.valeurs?.[q.id] !== undefined && !m.reprise && !utilisees.has(q.id)) {
        utilisees.add(q.id);
        a = { t: 'repondre', valeur: o.valeurs[q.id] };
      } else if (faux.has(etapeDe(R, q.id)) && !m.reprise) {
        faux.delete(etapeDe(R, q.id));
        a = { t: 'repondre', valeur: fausse(q) };
      } else a = { t: 'repondre', valeur: bonne(q) };
    }
    e = appliquer(R, e, { ...a, at: t } as Action);
  }
  assert.equal(e.courant.kind, 'fin', 'séance terminée');
  return {
    id: `p${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(R), subjectId: 'maths', chapterId: R.chapterId, notions: R.notions, title: R.titre,
    startedAt: at, endedAt: t, activeMs: t - at, status: 'completed', classification: conf,
    evidence: preuvesDeLaSeance(R, e), errors: erreursDeLaSeance(R, e), result: resultatDeLaSeance(R, e), updatedAt: t,
  };
}

/** Une réponse isolée à une question évaluée de la séance (situation réelle de la question). */
function reponse(id: string, at: number, outcome: Evidence['outcome'], o: { aide?: boolean } = {}): Activity {
  const q = R.questions.find((x) => x.id === id)!;
  return {
    id: `r${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(R), subjectId: 'maths', chapterId: R.chapterId, notions: R.notions, title: R.titre,
    startedAt: at, endedAt: at + 1000, activeMs: 1000, status: 'completed', classification: conf, errors: [], updatedAt: at + 1000,
    evidence: [{ competencyId: R.competencyId, label: R.titre, outcome, independent: !o.aide, at, itemId: `${R.id}.${id}`, level: q.evaluation!.niveau, situation: `${q.evaluation!.situation.capacite}/${q.evaluation!.situation.contexte}` }],
  };
}

const etat = (acts: Activity[]) => evaluerSousChapitres(acts, 'maths').etats.find((x) => x.key === SC)!;
/** Acquis établi par deux passages (parcours puis variantes), deux jours différents. */
function etabli(): Activity[] {
  const p: Activity[] = [];
  p.push(passage(J(0), p));
  p.push(passage(J(3), p));
  return p;
}
const PUI = { 'q-suite-calcul': '4^(n+1)-1', 's-pui-1': '1024', 's-pui-2': '1' };
const VERIF = { 'q-fausse-preuve': '3', 's-verif-1': '1', 's-verif-2': '1' };

// ─── Paramètres et périmètre ───────────────────────────────────────────────────

test('maîtrise : paramètres provisoires réservés aux mathématiques ; autres matières inchangées', () => {
  assert.deepEqual(Object.keys(PARAMETRES_MAITRISE), ['maths']);
  assert.deepEqual(parametresDe('maths'), { retentionJours: 3, fenetreJours: 30 });
  assert.equal(parametresDe('pct'), null);
  for (const e of evaluerSousChapitres([], 'chimie').etats) assert.equal(e.maitrise, null);
  for (const e of evaluerSousChapitres([], 'maths').etats) assert.equal(e.maitrise?.statut, 'non-etabli');
});

test('maîtrise : l’acquisition garde ses seuils ; elle est datée, et rien n’est écrit dans le journal', () => {
  const p = etabli();
  const avant = JSON.stringify(p);
  const e = etat(p);
  assert.equal(e.etat, 'mastered');
  assert.equal(e.maitrise!.statut, 'etabli');
  assert.ok(e.maitrise!.etabliLe! >= J(3), 'établi au 2ᵉ passage (2 jours exigés)');
  assert.deepEqual(e.maitrise!.historique.map((t) => t.regle), ['acquisition']);
  // Un seul passage ne suffit jamais (2 jours).
  assert.equal(etat([p[0]]).maitrise!.statut, 'non-etabli');
  assert.equal(JSON.stringify(p), avant, 'journal intact');
});

// ─── Qualification (R2 à R4) ───────────────────────────────────────────────────

const PARAMS = parametresDe('maths')!;
type O = { act?: string; aide?: boolean; auto?: boolean; kind?: Activity['kind'] };
/** Preuve synthétique : élément, jour, résultat, capacité (raisonnement), contexte (situation). */
function P(item: string, jour: number, outcome: PreuveBase['outcome'], cap: string, ctx: string, o: O = {}): PreuveBase {
  const kind = o.kind ?? 'exercise';
  return { activityId: o.act ?? `a-${item}-${jour}`, kind, competencyId: 'c', itemId: item, outcome, verified: !o.aide && !o.auto, selfReported: !!o.auto, context: `${kind}:x#${cap}/${ctx}`, at: J(jour, seq++ % 8) };
}
const suivi = (ps: PreuveBase[], o: { erreurs?: (a: string) => readonly string[]; partie?: (item: string | undefined) => string | null } = {}) =>
  suivreMaitrise(qualifierPreuves(ps, PARAMS, o.erreurs), {
    params: PARAMS,
    acquiseApres: (k) => k >= 1,
    ...(o.partie ? { partie: (q: { preuve: PreuveBase }) => o.partie!(q.preuve.itemId) } : {}),
  });
const BASE = () => [P('n1', 0, 'success', 'a', 's1'), P('n2', 2, 'success', 'b', 's2')];
const regles = (s: ReturnType<typeof suivi>) => s.historique.map((t) => t.regle);

test('qualification : nouvelle, variante, déjà vue ; rétention après 3 jours ; répétition rapprochée sans valeur (R2, R3, R4)', () => {
  const q = qualifierPreuves([P(`${R.id}.q-ordre`, 0, 'success', 'a', 's'), P(`${R.id}.v-ordre`, 3, 'success', 'a', 't'), P(`${R.id}.q-ordre`, 1, 'success', 'a', 's'), P(`${R.id}.q-ordre`, 5, 'success', 'a', 's')], PARAMS);
  assert.deepEqual(q.map((x) => x.nouveaute), ['nouvelle', 'deja-vue', 'variante', 'deja-vue']);
  assert.deepEqual(q.map((x) => x.acquisition), [true, false, true, false], 'R2 : seules les nouvelles et les variantes');
  assert.deepEqual(q.map((x) => x.repetitionRapprochee), [false, true, false, false], 'R4 : J1 répète J0');
  assert.deepEqual(q.map((x) => x.retention), [false, false, false, true], 'R3 : J5, 4 jours après la dernière rencontre');
  // Hors séance, l'exposition à la correction n'est pas enregistrée : contexte incomplet, rien n'est supposé.
  const quiz = qualifierPreuves([P('qz.1', 0, 'failure', 'a', 's', { kind: 'quiz' }), P('qz.1', 0, 'success', 'a', 's', { kind: 'quiz' })], PARAMS);
  assert.equal(quiz[1].contexteIncomplet, true);
  assert.equal(quiz[1].acquisition, false);
  assert.equal(suivi([...BASE(), P('qz.1', 5, 'failure', 'a', 's', { kind: 'quiz' }), P('qz.1', 5, 'success', 'a', 's', { kind: 'quiz' })]).contextesIncomplets, 1);
});

test('R2 : une même question refaite n’établit jamais l’acquis (moteur réel : rejouer à l’identique ne suffit pas)', () => {
  const p1 = passage(J(0), []);
  const p2 = passage(J(3), []); // sans les variantes : mêmes questions
  assert.equal(etat([p1, p2]).maitrise!.statut, 'non-etabli');
  assert.equal(etat([p1, passage(J(3), [p1])]).maitrise!.statut, 'etabli', 'avec variantes : établi');
});

// ─── Après l'acquisition : doute (R5, R6) ──────────────────────────────────────

test('R5 : un échec isolé ouvre « à revérifier » sans effacer l’acquis ni fragiliser', () => {
  const s = suivi([...BASE(), P('n3', 10, 'failure', 'a', 's1')]);
  assert.equal(s.statut, 'a-reverifier');
  assert.ok(estAcquis(s));
  assert.ok(s.etabliLe !== null && s.etabliLe >= J(2) && s.etabliLe < J(3), 'acquis daté du jour 2, conservé');
  assert.deepEqual(regles(s), ['acquisition', 'R5-echec-isole']);
  // Moteur réel : un échec isolé à J20 laisse le sous-chapitre maîtrisé, avec un doute.
  const p = etabli();
  const e = etat([...p, reponse('q-ordre', J(20), 'failure')]);
  assert.equal(e.etat, 'mastered');
  assert.equal(e.maitrise!.statut, 'a-reverifier');
  assert.equal(e.maitrise!.etabliLe, etat(p).maitrise!.etabliLe);
});

test('R6 : le doute n’est levé que par une réussite autonome, nouvelle, un jour suivant', () => {
  const doute = [...BASE(), P('n3', 10, 'failure', 'a', 's1')];
  assert.equal(suivi([...doute, P('n4', 10, 'success', 'a', 's1')]).statut, 'a-reverifier', 'le même jour : non');
  assert.equal(suivi([...doute, P('n4', 11, 'success', 'a', 's1', { aide: true })]).statut, 'a-reverifier', 'aidée : non');
  const deja = suivi([...doute, P('n1', 14, 'success', 'a', 's1')]);
  assert.equal(deja.statut, 'a-reverifier', 'question déjà vue (rétention) : non');
  assert.equal(deja.signauxFavorables, 1, '… mais signal favorable');
  const leve = suivi([...doute, P('n4', 11, 'success', 'a', 's1')]);
  assert.equal(leve.statut, 'etabli');
  assert.deepEqual(regles(leve), ['acquisition', 'R5-echec-isole', 'R6-doute-leve']);
});

test('R6 : contenu épuisé (moteur réel) : l’état reste « à revérifier », jamais rétabli par une question déjà vue', () => {
  const p = etabli();
  const acts = [...p, reponse('q-ordre', J(20), 'failure'), reponse('q-ordre', J(25), 'success'), reponse('v-ordre', J(26), 'success')];
  const e = etat(acts);
  assert.equal(e.maitrise!.statut, 'a-reverifier');
  assert.ok(e.maitrise!.signauxFavorables >= 1);
});

// ─── Fragilisation (R7 Pc1, R8 Pd-B) ───────────────────────────────────────────

test('R7 (Pc1) : deux épisodes indépendants, raisonnements, situations et jours différents, dans les 30 jours', () => {
  const s = suivi([...BASE(), P('n3', 10, 'failure', 'a', 's1'), P('n4', 12, 'failure', 'b', 's2')]);
  assert.equal(s.statut, 'fragilise');
  assert.deepEqual(regles(s), ['acquisition', 'R5-echec-isole', 'R7-Pc1']);
  assert.ok(!estAcquis(s));
  assert.ok(s.etabliLe !== null, 'l’acquis historique est conservé');
  const non = (ps: PreuveBase[], pourquoi: string) => assert.equal(suivi([...BASE(), ...ps]).statut, 'a-reverifier', pourquoi);
  non([P('n3', 10, 'failure', 'a', 's1'), P('n4', 10, 'failure', 'b', 's2')], 'même jour');
  non([P('n3', 10, 'failure', 'a', 's1'), P('n4', 12, 'failure', 'a', 's2')], 'même raisonnement');
  non([P('n3', 10, 'failure', 'a', 's1'), P('n4', 12, 'failure', 'b', 's1')], 'même situation (un changement de nombres)');
  non([P('n3', 10, 'failure', 'a', 's1'), P('n3', 12, 'failure', 'b', 's2')], 'même question');
  non([P('n3', 10, 'failure', 'a', 's1'), P('n4', 45, 'failure', 'b', 's2')], 'hors de la fenêtre de 30 jours');
  non([P('n3', 10, 'failure', 'a', 's1', { act: 'x' }), P('n4', 12, 'failure', 'b', 's2')].map((p, i) => (i === 1 ? { ...p, selfReported: true, verified: false } : p)), 'auto-déclaré');
  // Deux échecs expliqués par la même erreur confirmée : une seule difficulté, même sur deux jours.
  const memeErreur = (a: string) => (a.startsWith('a-n') ? ['maths.suites.produit-de-puissances'] : []);
  assert.equal(suivi([...BASE(), P('n3', 10, 'failure', 'a', 's1'), P('n4', 12, 'failure', 'b', 's2')], { erreurs: memeErreur }).statut, 'fragilise', 'sans élément révélateur, l’erreur ne relie rien (contrôle)');
});

test('R8 (Pd-B strict) : cas limites sur le vrai moteur de séance ; une sonde n’est jamais une preuve', () => {
  const base = etabli();
  const cas: [string, Activity, boolean][] = [
    ['X1 produit de puissances + échec du même énoncé', passage(J(20), [], { valeurs: PUI, faux: ['q-suite-conclure'] }), false],
    ['X2 produit de puissances + même raisonnement', passage(J(20), [], { valeurs: PUI, faux: ['q-div-calcul'] }), false],
    ['X3 vérification comme preuve + échec indépendant', passage(J(20), [], { valeurs: VERIF, faux: ['q-div-calcul'] }), true],
    ['X4 vérification comme preuve + question qui peut révéler la même erreur', passage(J(20), [], { valeurs: VERIF, faux: ['q-decouverte'] }), false],
    ['X5 erreur seule', passage(J(20), [], { valeurs: VERIF }), false],
    ['X7 la même erreur sur deux énoncés', passage(J(20), [], { valeurs: { 'q-div-conclure': '1', ...PUI } }), false],
  ];
  for (const [nom, a, attendu] of cas) {
    assert.ok(!a.evidence.some((e) => /\.s-/.test(e.itemId ?? '')), `${nom} : aucune preuve issue d’une sonde`);
    const m = etat([...base, a]).maitrise!;
    assert.equal(m.statut, attendu ? 'fragilise' : 'a-reverifier', nom);
    if (attendu) assert.equal(m.historique.at(-1)!.regle, 'R8-Pd-B', nom);
  }
  // Une erreur de calcul (ou de prérequis) ne fait jamais accélérer.
  assert.equal(accelereLaFragilisation('maths.suites.produit-de-puissances'), false);
});

// ─── Retour depuis « fragilisé » (R9) ──────────────────────────────────────────

test('R9 : retour par deux réussites autonomes nouvelles, deux jours, deux situations, après le dernier échec', () => {
  const frag = [...BASE(), P('n3', 10, 'failure', 'a', 's1'), P('n4', 12, 'failure', 'b', 's2')];
  const st = (ps: PreuveBase[]) => suivi([...frag, ...ps]).statut;
  assert.equal(st([P('n5', 13, 'success', 'a', 's1'), P('n6', 16, 'success', 'b', 's1')]), 'fragilise', 'même situation');
  assert.equal(st([P('n5', 13, 'success', 'a', 's1'), P('n6', 13, 'success', 'b', 's2')]), 'fragilise', 'même jour');
  assert.equal(st([P('n1', 16, 'success', 'a', 's1'), P('n6', 18, 'success', 'b', 's2')]), 'fragilise', 'rétention');
  assert.equal(st([P('n5', 13, 'success', 'a', 's1', { aide: true }), P('n6', 16, 'success', 'b', 's2')]), 'fragilise', 'aidée');
  assert.equal(st([P('n5', 13, 'success', 'a', 's1'), P('n7', 14, 'failure', 'c', 's3'), P('n6', 16, 'success', 'b', 's2')]), 'fragilise', 'réussite avant le dernier échec');
  const ok = suivi([...frag, P('n5', 13, 'success', 'a', 's1'), P('n6', 16, 'success', 'b', 's2')]);
  assert.equal(ok.statut, 'etabli');
  assert.equal(ok.historique.at(-1)!.regle, 'R9-retour');
  assert.equal(ok.retabliLe, ok.historique.at(-1)!.at);
});

// ─── Périmètres (R10) et absence de réponse (R11) ──────────────────────────────

test('R10 : unité composée : deux parties distinctes pour fragiliser ; sinon la partie est signalée', () => {
  const partie = (item: string | undefined) => (item?.startsWith('A') ? 'A' : item?.startsWith('B') ? 'B' : null);
  const base = [P('A1', 0, 'success', 'a', 's1'), P('B1', 2, 'success', 'b', 's2')];
  const local = suivi([...base, P('A2', 10, 'failure', 'a', 's1'), P('A3', 12, 'failure', 'b', 's2')], { partie });
  assert.equal(local.statut, 'a-reverifier');
  assert.deepEqual(local.partiesFragiles, ['A']);
  assert.deepEqual(regles(local), ['acquisition', 'R5-echec-isole'], 'le doute était déjà ouvert : la partie est seulement signalée');
  // Doute levé entre les deux échecs : les échecs surmontés ne comptent plus ; le second rouvre un simple doute.
  const leve = suivi([...base, P('A2', 10, 'failure', 'a', 's1'), P('B3', 11, 'success', 'c', 's3'), P('A3', 12, 'failure', 'b', 's2')], { partie });
  assert.equal(leve.statut, 'a-reverifier');
  assert.equal(suivi([...base, P('A2', 10, 'failure', 'a', 's1'), P('B2', 12, 'failure', 'b', 's2')], { partie }).statut, 'fragilise');
});

test('R10 : aucune propagation automatique : le sous-chapitre fragilisé ne fragilise ni les autres sous-chapitres ni l’état des autres matières', () => {
  const acts = [...etabli(), passage(J(20), [], { valeurs: VERIF, faux: ['q-div-calcul'] })];
  const etats = evaluerSousChapitres(acts, 'maths').etats;
  const touches = etats.filter((e) => e.maitrise?.statut === 'fragilise').map((e) => e.key);
  assert.deepEqual(touches, [SC]);
  // Les autres compétences et notions mathématiques gardent leur propre jugement (aucune n'a de preuve ici).
  for (const c of evaluateCompetencies(acts).filter((c) => c.id !== R.competencyId)) assert.notEqual(c.maitrise?.statut, 'fragilise', c.id);
  for (const n of evaluateNotions(acts).filter((n) => !R.notions.includes(n.notionId))) assert.notEqual(n.maitrise?.statut, 'fragilise', n.notionId);
});

test('R11 : ne pas répondre n’est pas oublier ; le temps ne fait jamais changer l’état', () => {
  const s = suivi(BASE());
  assert.equal(s.statut, 'etabli');
  // Les preuves n'ont pas de durée de réponse : le suivi ne peut pas l'utiliser ; une longue absence ne change rien.
  const p = etabli();
  assert.equal(etat(p).maitrise!.statut, 'etabli');
  const tard = evaluerSousChapitres(p, 'maths').etats.find((x) => x.key === SC)!;
  assert.equal(tard.maitrise!.statut, 'etabli');
});

test('suivi : déterministe, indépendant de l’ordre de lecture, auto-déclarations sans effet, rapide', () => {
  const ps = [...BASE(), P('n3', 10, 'failure', 'a', 's1'), P('n4', 12, 'failure', 'b', 's2'), P('n5', 13, 'success', 'a', 's1')];
  assert.deepEqual(suivi(ps), suivi(ps));
  assert.deepEqual(suivi([...ps].reverse()), suivi(ps));
  assert.equal(suivi([...BASE(), P('n3', 10, 'failure', 'a', 's1', { auto: true })]).statut, 'etabli');
  const beaucoup: PreuveBase[] = [];
  for (let k = 0; k < 3000; k++) beaucoup.push(P(`m${k % 400}`, Math.floor(k / 20), k % 7 ? 'success' : 'failure', `c${k % 5}`, `s${k % 3}`));
  const t = Date.now();
  suivi(beaucoup);
  assert.ok(Date.now() - t < 1500, '3000 preuves en moins de 1,5 s');
});

// ─── Orientation (mission, phase B) ────────────────────────────────────────────


test('orientation : un doute propose une question nouvelle ; sinon le manque de contenu est signalé, sans reproche', () => {
  const p = etabli();
  const avant = orienter(p, 'maths');
  assert.equal(avant.sousChapitres.find((o) => o.key === SC)!.maitrise!.statut, 'etabli');
  const doute = [...p, reponse('q-ordre', J(20), 'failure')];
  const o = orienter(doute, 'maths');
  const sc = o.sousChapitres.find((x) => x.key === SC)!;
  assert.equal(sc.situation, 'maitrise', 'l’acquis reste compté');
  assert.equal(sc.maitrise!.statut, 'a-reverifier');
  const props = o.propositions.filter((x) => x.key === SC);
  if (sc.maitrise!.questionsNouvelles > 0) {
    assert.deepEqual(props.map((x) => x.priorite), ['reverifier-acquis']);
    assert.ok(props[0].etape.activites.length > 0);
    assert.match(props[0].raison, /pas effacé/);
  } else {
    assert.ok(o.enAttenteDeContenu.some((x) => x.key === SC && /pas de ton fait/.test(x.raison)), 'manque signalé');
    assert.ok(props.every((x) => x.priorite === 'reverifier-acquis' && x.etape.activites.every((a) => a.kind === 'lesson')), 'seulement la relecture du cours');
  }
  assert.ok(!props.some((x) => x.priorite === 'reviser'), 'pas de révision en double');
});

test('orientation : acquis fragilisé → reprise ; une fois le cours relu, vérification par des questions nouvelles (pas de boucle)', () => {
  const acts = [...etabli(), reponse('q-ordre', J(20), 'failure'), reponse('q-div-calcul', J(23), 'failure')];
  const o = orienter(acts, 'maths');
  const sc = o.sousChapitres.find((x) => x.key === SC)!;
  assert.equal(sc.maitrise!.statut, 'fragilise');
  assert.equal(sc.situation, 'a-consolider');
  const [reprise] = o.propositions.filter((x) => x.key === SC);
  assert.equal(reprise.priorite, 'reprendre-difficulte');
  const lecon = reprise.etape.activites.find((a) => a.kind === 'lesson');
  assert.ok(lecon && lecon.kind === 'lesson', 'la reprise passe par le cours');
  const lu: Activity = { ...acts[0], id: 'lu', kind: 'lesson', refId: lecon.lessonId, evidence: [], errors: [], result: undefined, startedAt: J(24), endedAt: J(24) + 120_000, activeMs: 120_000, updatedAt: J(24) + 120_000 };
  const apres = orienter([...acts, lu], 'maths');
  const ps = apres.propositions.filter((x) => x.key === SC);
  assert.equal(ps.length, 1);
  assert.equal(ps[0].priorite, 'reprendre-difficulte');
  assert.ok(ps[0].etape.activites.length && ps[0].etape.activites.every((a) => a.kind !== 'lesson'), 'pas de relecture en boucle');
  assert.match(ps[0].raison, /deux nouvelles réussites/);
});

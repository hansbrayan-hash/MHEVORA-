import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGUE_ERREURS } from '@/content/parcours/catalogueErreurs';
import { SEANCE_MATHS_INTEGRALES_PARTIES as S } from '@/content/seances/maths-integrales-parties';
import { evaluer, lireExpression } from '@/math/expression';
import { evaluerSousChapitres } from '@/tracking/sousChapitres';
import type { Activity } from '@/tracking/types';
import { verifier } from './diagnostic';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from './journal';
import { appliquer, demarrer } from './moteur';
import type { Action, EtatSeance, Question } from './types';
import { problemesDeSeance } from './validation';

/**
 * PILOTE M1-3 — l'intégration par parties. Chaque intégrale attendue est recalculée ici par intégration NUMÉRIQUE
 * (méthode de Simpson), indépendamment du calcul par parties écrit dans la séance ; chaque primitive est vérifiée en
 * la dérivant ; chaque réponse « piège » est recalculée avec l'erreur qu'elle est censée révéler. Puis la séance est
 * parcourue par le vrai moteur.
 */

const Q = (id: string) => S.questions.find((q) => q.id === id)!;
const attendu = (id: string) => {
  const f = Q(id).format;
  assert.ok(f.kind === 'expression', id);
  return f.attendu;
};
const valeur = (texte: string, x = 0) => {
  const l = lireExpression(texte);
  assert.ok(l.ok, texte);
  return evaluer(l.arbre, x);
};
const simpson = (f: (x: number) => number, a: number, b: number, n = 2000) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2);
  return (s * h) / 3;
};
const proche = (a: number, b: number, eps = 1e-7) => Math.abs(a - b) <= eps;
const { E, PI } = Math;
const crochet = (F: (x: number) => number, a: number, b: number) => F(b) - F(a);

test('intégration par parties : chaque résultat attendu est recalculé par intégration numérique', () => {
  const cas: [string, (x: number) => number, number, number][] = [
    ['q-calcul-1', (x) => x * Math.sin(x), 0, PI],
    ['q-fin', (x) => x * Math.exp(x), 1, 2],
    ['q-calcul-2', (x) => x * Math.log(x), 1, E],
    ['v-calcul-1', (x) => x * Math.cos(x), 0, PI],
    ['v-fin', (x) => x * Math.exp(x), 1, 3],
    ['v-calcul-2', (x) => x * x * Math.log(x), 1, E],
    ['t-sin', (x) => x * Math.sin(x), 0, PI / 2],
    ['t-exp-neg', (x) => x * Math.exp(-x), 0, 1],
    ['t-ln', (x) => Math.log(x), 1, E * E],
    ['t-double', (x) => x * x * Math.exp(x), 0, 1],
    ['t-crochet-2', (x) => x * Math.cos(x), PI / 2, PI],
  ];
  for (const [id, f, a, b] of cas) assert.ok(proche(simpson(f, a, b), valeur(attendu(id))), `${id} : ${simpson(f, a, b)} ≠ ${attendu(id)}`);
  // Crochets.
  const xex = (x: number) => x * Math.exp(x);
  assert.ok(proche(crochet(xex, 1, 2), valeur(attendu('q-crochet'))));
  assert.ok(proche(crochet(xex, 1, 3), valeur(attendu('v-crochet'))));
  // Exemples des explications et énoncés partagés.
  assert.ok(proche(simpson(xex, 0, 1), 1), 'e-decouverte : 1');
  assert.ok(proche(simpson((x) => x * Math.cos(x), 0, PI / 2), PI / 2 - 1), 'e-formule : π/2 − 1');
  assert.ok(proche(simpson(Math.log, 1, E), 1), 'e-calcul : 1');
  assert.ok(proche(simpson((x) => x * Math.exp(2 * x), 0, 1), (E * E + 1) / 4), 'c-etape-2 : bon résultat (e² + 1)/4');
  // Les calculs faux montrés sont cohérents avec l'erreur annoncée (et seulement elle).
  assert.ok(proche(crochet(xex, 0, 1) + simpson(Math.exp, 0, 1), 2 * E - 1), 'c-etape : + au lieu de −');
  assert.ok(proche(crochet((x) => 2 * x * Math.exp(2 * x), 0, 1) - simpson((x) => 2 * Math.exp(2 * x), 0, 1), E * E + 1), 'c-etape-2 : v = 2e²ˣ');
});

test('intégration par parties : chaque primitive attendue se dérive en la fonction de départ', () => {
  const cas: [string, (x: number) => number][] = [
    ['q-primitive', (x) => x * Math.exp(x)],
    ['v-primitive', (x) => x * Math.cos(x)],
    ['t-primitive-2', Math.log],
  ];
  for (const [id, f] of cas) {
    for (const x of [0.4, 1.3, 2.7]) {
      const h = 1e-6;
      const d = (valeur(attendu(id), x + h) - valeur(attendu(id), x - h)) / (2 * h);
      assert.ok(proche(d, f(x), 1e-5), `${id} en ${x}`);
    }
  }
});

test('intégration par parties : chaque réponse piège est bien le résultat de l’erreur qu’elle signale', () => {
  const sinus = (x: number) => Math.sin(x);
  const cosinus = (x: number) => Math.cos(x);
  // v obtenue en dérivant v′ (ou mauvais signe de primitive).
  assert.ok(proche(crochet((x) => x * Math.cos(x), 0, PI) - simpson(cosinus, 0, PI), valeur('-pi')), 'q-calcul-1 : v = cos x');
  assert.ok(proche(crochet((x) => Math.log(x), 1, E) - simpson((x) => 1 / x, 1, E), valeur('0')), 'q-calcul-2 : v = 1 (dérivée de x)');
  assert.ok(proche(crochet((x) => 2 * x * Math.log(x), 1, E) - simpson(() => 2, 1, E), valeur('2')), 'v-calcul-2 : v = 2x');
  assert.ok(proche(crochet((x) => -x * Math.sin(x), 0, PI) + simpson(sinus, 0, PI), valeur('2')), 'v-calcul-1 : v = −sin x');
  assert.ok(proche(crochet((x) => x * Math.cos(x), 0, PI / 2) - simpson(cosinus, 0, PI / 2), valeur('-1')), 't-sin : v = cos x');
  assert.ok(proche(crochet((x) => x * Math.exp(-x), 0, 1) - simpson((x) => Math.exp(-x), 0, 1), valeur('2/e-1')), 't-exp-neg : v = e⁻ˣ');
  // Signe « + » devant la nouvelle intégrale.
  assert.ok(proche(crochet((x) => x * Math.exp(x), 1, 2) + simpson(Math.exp, 1, 2), valeur('3e^2-2e')), 'q-fin');
  assert.ok(proche(crochet((x) => x * Math.exp(x), 1, 3) + simpson(Math.exp, 1, 3), valeur('4e^3-2e')), 'v-fin');
  assert.ok(proche((E * E) / 2 + simpson((x) => x / 2, 1, E), valeur('(3e^2-1)/4')), 'q-calcul-2');
  assert.ok(proche(E ** 3 / 3 + simpson((x) => (x * x) / 3, 1, E), valeur('(4e^3-1)/9')), 'v-calcul-2');
  assert.ok(proche(crochet((x) => x * Math.sin(x), 0, PI) + simpson(sinus, 0, PI), valeur('2')), 'v-calcul-1 : + au lieu de −');
  assert.ok(proche(crochet((x) => x * Math.log(x), 1, E * E) + simpson(() => 1, 1, E * E), valeur('3e^2-1')), 't-ln');
  assert.ok(proche(crochet((x) => x * x * Math.exp(x), 0, 1) + 2 * 1, valeur('e+2')), 't-double');
  // Crochet à une seule borne.
  assert.ok(proche(2 * E * E, valeur('2e^2')) && proche(3 * E ** 3, valeur('3e^3')));
  assert.ok(proche(2 * E * E - simpson(Math.exp, 1, 2), valeur('e^2+e')), 'q-fin');
  assert.ok(proche(3 * E ** 3 - simpson(Math.exp, 1, 3), valeur('2e^3+e')), 'v-fin');
  assert.ok(proche(PI * Math.sin(PI) - simpson(sinus, PI / 2, PI), valeur('-1')), 't-crochet-2');
  // Primitives : signe.
  for (const x of [0.5, 2]) {
    assert.ok(proche(valeur('(x+1)e^x', x), x * Math.exp(x) + Math.exp(x)), 'q-primitive : x eˣ + eˣ');
    assert.ok(proche(valeur('x sin(x)-cos(x)', x), x * Math.sin(x) - Math.cos(x)), 'v-primitive');
  }
});

test('intégration par parties : séance valide, provisoire, conforme au gabarit « technique de calcul »', () => {
  assert.deepEqual(problemesDeSeance(S, { erreurExiste: (id) => CATALOGUE_ERREURS.some((e) => e.id === id) }), []);
  assert.equal(S.review, 'pending');
  const parcours = S.deroule.filter((e) => e.kind === 'question').map((e) => Q(e.id));
  const capacites = new Set(parcours.map((q) => q.evaluation!.situation.capacite));
  for (const c of ['choisir-methode', 'choisir-u', 'mener-calcul', 'reprendre-etape']) assert.ok(capacites.has(c), c);
  // « Le calcul se fait par l'élève, pas par le choix d'une réponse » : tout résultat de calcul est tapé.
  for (const q of S.questions.filter((x) => x.evaluation && /calcul|crochet|primitive/.test(x.evaluation.situation.capacite))) assert.equal(q.format.kind, 'expression', q.id);
  const niveaux = new Set(parcours.map((q) => q.evaluation!.niveau));
  for (const n of ['connaissance', 'comprehension', 'application']) assert.ok(niveaux.has(n as never), n);
  for (const e of CATALOGUE_ERREURS.filter((x) => x.sousChapitres.includes(S.sousChapitre))) {
    assert.ok(S.hypotheses.some((h) => h.erreurId === e.id), e.id);
    for (const d of e.detection) if (d.kind === 'seance') for (const id of d.questionIds) assert.ok(Q(id), `${e.id} : ${id}`);
    for (const ref of e.preuveDeCorrection.attestePar) assert.ok(Q(ref.split('.').pop()!)?.evaluation, ref);
  }
  // Les écritures attendues sont acceptées, sous plusieurs formes.
  assert.equal(verifier(Q('q-calcul-1'), 'π').verdict, 'juste');
  assert.equal(verifier(Q('q-crochet'), 'e(2e-1)').verdict, 'juste');
  assert.equal(verifier(Q('q-calcul-2'), 'e^2/4+1/4').verdict, 'juste');
  assert.equal(verifier(Q('q-primitive'), 'x e^x - e^x + 5').verdict, 'juste', 'à une constante près');
  assert.equal(verifier(Q('t-primitive-2'), 'x ln(x) - x').verdict, 'juste');
  assert.notEqual(verifier(Q('q-fin'), '7.389').verdict, 'juste', 'une valeur approchée n’est pas la valeur exacte');
});

// ─── Parcours par le vrai moteur ──────────────────────────────────────────────

function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  if (f.kind === 'vrai-faux') return f.bonne ? 'vrai' : 'faux';
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  return f.attendu;
}
const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 9).getTime();
let seq = 0;
function passage(at: number, prev: Activity[], valeurs: Record<string, string> = {}): { e: EtatSeance; a: Activity } {
  let e = demarrer(S, { dejaPosees: dejaPoseesDuJournal(S, prev) });
  const utilisees = new Set<string>();
  let t = at;
  for (let g = 0; e.courant.kind !== 'fin' && g < 800; g++) {
    t += 1000;
    const m = e.courant;
    let a: { t: 'continuer' } | { t: 'repondre'; valeur: string };
    if (m.kind === 'explication' || (m.kind === 'question' && m.repondu)) a = { t: 'continuer' };
    else {
      const q = Q(m.id);
      if (valeurs[q.id] !== undefined && !m.reprise && !utilisees.has(q.id)) {
        utilisees.add(q.id);
        a = { t: 'repondre', valeur: valeurs[q.id] };
      } else a = { t: 'repondre', valeur: bonne(q) };
    }
    e = appliquer(S, e, { ...a, at: t } as Action);
  }
  assert.equal(e.courant.kind, 'fin', 'séance terminée');
  const conf = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
  return {
    e,
    a: {
      id: `p${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(S), subjectId: 'maths', chapterId: S.chapterId, notions: S.notions, title: S.titre,
      startedAt: at, endedAt: t, activeMs: t - at, status: 'completed', classification: conf,
      evidence: preuvesDeLaSeance(S, e), errors: erreursDeLaSeance(S, e), result: resultatDeLaSeance(S, e), updatedAt: t,
    },
  };
}
const posees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'question').map((x) => (x as { id: string }).id);
const explications = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'explication').map((x) => (x as { id: string }).id);

test('intégration par parties (moteur) : chaque erreur mène à sa vérification, son explication et un nouveau cas', () => {
  const juste = passage(T0, []);
  assert.deepEqual(posees(juste.e), S.deroule.filter((x) => x.kind === 'question').map((x) => x.id));
  const scenarios: [Record<string, string>, string, string, string][] = [
    [{ 'q-calcul-1': '-pi', 's-primitive': '1' }, 's-primitive', 'x-primitive', 'ipp-v-derivee'],
    [{ 'q-crochet': '2e^2', 's-crochet': '1' }, 's-crochet', 'x-crochet', 'ipp-crochet-une-borne'],
    [{ 'q-fin': '3e^2-2e', 's-signe': '1' }, 's-signe', 'x-signe', 'ipp-signe'],
    [{ 'q-choix-u': '1', 's-choix': '1' }, 's-choix', 'x-choix', 'ipp-choix-u'],
  ];
  for (const [valeurs, sonde, explication, erreur] of scenarios) {
    const p = passage(T0, [], valeurs);
    assert.ok(posees(p.e).includes(sonde), `${sonde} posée`);
    assert.ok(explications(p.e).includes(explication), `${explication} montrée`);
    const h = S.hypotheses.find((x) => x.explication === explication)!;
    assert.ok(h.transferts.some((t) => posees(p.e).includes(t)), `un nouveau cas après ${explication}`);
    assert.ok(p.a.errors.some((x) => x.code.endsWith(erreur)), `${erreur} relevée`);
    assert.ok(!p.a.evidence.some((x) => /\.s-/.test(x.itemId ?? '')), 'une sonde n’est jamais une preuve');
  }
});

test('intégration par parties (moteur) : 2ᵉ passage = les 10 variantes ; acquis sur deux jours ; répéter n’établit rien', () => {
  const p1 = passage(T0, []);
  const p2 = passage(T0 + 3 * DAY, [p1.a]);
  const q2 = posees(p2.e);
  for (const [q, [v]] of Object.entries(S.variantes!)) {
    assert.ok(q2.includes(v), `variante ${v} posée`);
    assert.ok(!q2.includes(q), `${q} n’est pas reposée`);
  }
  const etat = (acts: Activity[]) => evaluerSousChapitres(acts, 'maths').etats.find((x) => x.key === S.sousChapitre)!;
  assert.notEqual(etat([p1.a]).etat, 'mastered');
  assert.equal(etat([p1.a, p2.a]).etat, 'mastered');
  assert.equal(etat([p1.a, p2.a]).maitrise!.statut, 'etabli');
  assert.notEqual(etat([p1.a, passage(T0 + 3 * DAY, []).a]).maitrise!.statut, 'etabli');
});

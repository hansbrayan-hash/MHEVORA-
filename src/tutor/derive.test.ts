import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGUE_ERREURS } from '@/content/parcours/catalogueErreurs';
import { SEANCE_MATHS_DERIVATION_NOMBRE_DERIVE as D } from '@/content/seances/maths-derivation-nombre-derive';
import { evaluer, lireExpression } from '@/math/expression';
import { evaluerSousChapitres } from '@/tracking/sousChapitres';
import type { Activity } from '@/tracking/types';
import { verifier } from './diagnostic';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from './journal';
import { appliquer, demarrer, etapeDe } from './moteur';
import type { Action, EtatSeance, Question } from './types';
import { problemesDeSeance } from './validation';

/**
 * PILOTE M1-2 — le nombre dérivé. Chaque réponse attendue est recalculée ici, indépendamment du texte de la séance,
 * par la DÉFINITION (limite du taux, approchée avec h très petit) ; puis la séance est parcourue par le vrai moteur.
 */

const Q = (id: string) => D.questions.find((q) => q.id === id)!;
const attendu = (id: string) => {
  const f = Q(id).format;
  assert.ok(f.kind === 'nombre' || f.kind === 'expression', id);
  return f.attendu;
};
const nombre = (s: string) => (s.includes('/') ? Number(s.split('/')[0]) / Number(s.split('/')[1]) : Number(s));
const derivee = (f: (x: number) => number, a: number) => {
  const h = 1e-6;
  return (f(a + h) - f(a - h)) / (2 * h);
};
const proche = (a: number, b: number, eps = 1e-5) => Math.abs(a - b) <= eps;

test('nombre dérivé : chaque réponse attendue est recalculée (taux, définition, tangentes, figures)', () => {
  // Taux de variation.
  const taux = (f: (x: number) => number, a: number, b: number) => (f(b) - f(a)) / (b - a);
  assert.equal(taux((x) => x * x, 1, 3), nombre(attendu('q-taux')));
  assert.equal(taux((x) => x ** 3, -1, 2), nombre(attendu('v-taux')));
  assert.equal(taux((t) => 5 * t * t, 2, 4), nombre(attendu('t-moyenne')));
  assert.equal((15000 - 12000) / 6, nombre(attendu('t-taux-2')));
  // Nombres dérivés, par la définition.
  const cas: [string, (x: number) => number, number][] = [
    ['q-limite', (x) => x * x + x, 2],
    ['q-vitesse', (t) => 2 * t * t, 3],
    ['q-inverse', (x) => 1 / x, 2],
    ['v-limite', (x) => Math.sqrt(x), 4],
    ['v-vitesse', (t) => 100 - t * t, 4],
    ['v-inverse', (x) => x / (x + 1), 0],
    ['t-inverse-2', (x) => x * x - 4 * x, 2],
  ];
  for (const [id, f, a] of cas) assert.ok(proche(derivee(f, a), nombre(attendu(id))), `${id} : ${derivee(f, a)} ≠ ${attendu(id)}`);
  // Quotients simplifiés (choix justes) : égaux au taux pour plusieurs h non nuls.
  for (const h of [0.5, -0.3, 2]) {
    assert.ok(proche(((2 + h) ** 2 + (2 + h) - 6) / h, 5 + h), 'q-simplifier');
    assert.ok(proche(((1 + h) ** 3 - 1) / h, 3 + 3 * h + h * h), 'v-simplifier');
    assert.ok(proche((Math.sqrt(4 + h) - 2) / h, 1 / (Math.sqrt(4 + h) + 2)), 'v-limite : quotient admis');
  }
  // Tangentes : y = f'(a)(x − a) + f(a).
  const tangente = (id: string, a: number, fa: number, fpa: number) => {
    const l = lireExpression(attendu(id));
    assert.ok(l.ok, id);
    for (const x of [-2, 0.5, 3]) assert.ok(proche(evaluer(l.arbre, x), fpa * (x - a) + fa), id);
  };
  tangente('q-tangente', 1, 1, 3);
  tangente('v-tangente', 2, 5, -1);
  tangente('t-tangente-2', 2, -1, 4);
  assert.ok(proche(3 * (2.1 - 2) + 5, nombre(attendu('t-approx'))));
  // Figures : la tangente tracée est bien la tangente (pente = nombre dérivé, point de contact sur la courbe).
  assert.ok(proche(derivee((x) => x * x + 2, 1), (7 - 3) / (3 - 1)) && 1 * 1 + 2 === 3, 'q-lecture : y = 2x + 1');
  assert.ok(proche(derivee((x) => 4 - x * x, 1), (1 - 3) / (2 - 1)) && 4 - 1 === 3, 'v-lecture : y = −2x + 5');
  assert.ok(proche(derivee((x) => x * x, 1), (3 - 1) / (2 - 1)), 'figure de la sécante : tangente en A passant par (2 ; 3)');
  // Dérivabilité : |x| en 0 (taux ±1), √x en 0 (taux non borné), point anguleux.
  assert.deepEqual([1e-3, -1e-3].map((h) => Math.abs(h) / h), [1, -1]);
  assert.ok(Math.sqrt(1e-8) / 1e-8 > 1e3);
});

test('nombre dérivé : séance valide, allégée, provisoire ; ce n’est pas une suite de calculs', () => {
  assert.deepEqual(problemesDeSeance(D, { erreurExiste: (id) => CATALOGUE_ERREURS.some((e) => e.id === id) }), []);
  assert.equal(D.review, 'pending');
  const parcours = D.deroule.filter((e) => e.kind === 'question').map((e) => Q(e.id));
  const niveaux = new Set(parcours.map((q) => q.evaluation!.niveau));
  assert.ok(niveaux.has('comprehension') && niveaux.has('application'), 'compréhension ET application');
  // Le sens avant la technique : interprétations (taux, sécante, tangente, dérivabilité, vitesse) au moins autant que calculs.
  const capacites = parcours.map((q) => q.evaluation!.situation.capacite);
  const sens = capacites.filter((c) => /interpreter|lire|juger/.test(c)).length;
  assert.ok(sens >= 4, `au moins 4 questions de sens dans le parcours (${sens})`);
  assert.ok(D.deroule.findIndex((e) => e.id === 'e-decouverte') === 0, 'on commence par la découverte, pas par une formule');
  assert.ok(D.deroule.findIndex((e) => e.id === 'e-definition') > D.deroule.findIndex((e) => e.id === 'q-secante'), 'la définition vient après le sens géométrique');
  // Chaque erreur du catalogue du sous-chapitre est détectée par des questions qui ont bien le diagnostic correspondant.
  for (const e of CATALOGUE_ERREURS.filter((x) => x.sousChapitres.includes(D.sousChapitre))) {
    const h = D.hypotheses.find((x) => x.erreurId === e.id);
    assert.ok(h, `${e.id} : une hypothèse de la séance la désigne`);
    // (Une même erreur peut aussi être suivie par une autre séance : on ne vérifie ici que les références à celle-ci.)
    for (const d of e.detection) if (d.kind === 'seance' && d.seanceId === D.id) for (const id of d.questionIds) assert.ok(Q(id), `${e.id} : ${id} existe`);
    for (const ref of e.preuveDeCorrection.attestePar.filter((r) => r.startsWith(`tache:${D.id}.`))) assert.ok(Q(ref.split('.').pop()!)?.evaluation, `${e.id} : ${ref} est évalué`);
  }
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
  let e = demarrer(D, { dejaPosees: dejaPoseesDuJournal(D, prev) });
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
    e = appliquer(D, e, { ...a, at: t } as Action);
  }
  assert.equal(e.courant.kind, 'fin', 'séance terminée');
  const conf = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
  return {
    e,
    a: {
      id: `d${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(D), subjectId: 'maths', chapterId: D.chapterId, notions: D.notions, title: D.titre,
      startedAt: at, endedAt: t, activeMs: t - at, status: 'completed', classification: conf,
      evidence: preuvesDeLaSeance(D, e), errors: erreursDeLaSeance(D, e), result: resultatDeLaSeance(D, e), updatedAt: t,
    },
  };
}
const posees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'question').map((x) => (x as { id: string }).id);

test('nombre dérivé (moteur) : tout juste → seulement le parcours ; une erreur → diagnostic, explication ciblée, transfert', () => {
  const juste = passage(T0, []);
  assert.deepEqual(posees(juste.e), D.deroule.filter((x) => x.kind === 'question').map((x) => x.id));
  // « 8 » au taux : hypothèse « sans division », sonde, explication ciblée, transfert ; l'erreur est confirmée par la sonde.
  const err = passage(T0, [], { 'q-taux': '8', 's-division': '1' });
  const fil = posees(err.e);
  assert.ok(fil.includes('s-division'), 'la sonde est posée');
  assert.ok(err.e.fil.some((x) => x.kind === 'explication' && x.id === 'x-taux'), 'explication ciblée');
  assert.ok(fil.includes('t-taux-2') || fil.includes('t-moyenne'), 'transfert');
  assert.ok(err.a.errors.some((x) => x.code.endsWith('taux-sans-division')), 'erreur relevée dans le journal');
  assert.ok(!err.a.evidence.some((x) => /\.s-/.test(x.itemId ?? '')), 'une sonde n’est jamais une preuve');
  // Valeur à la place du nombre dérivé, sur la vitesse.
  const pos = passage(T0, [], { 'q-vitesse': '18' });
  assert.ok(posees(pos.e).includes('s-valeur'));
  // Réponse ambiguë ou approchée : redemandée, jamais comptée.
  assert.equal(verifier(Q('q-inverse'), '-0,25').verdict, 'juste', 'décimal exact accepté');
  assert.equal(verifier(Q('q-tangente'), '3x - 2').verdict, 'juste');
  assert.equal(verifier(Q('q-tangente'), '3(x-1)+1').verdict, 'juste', 'forme non développée : même droite');
  assert.equal(verifier(Q('q-tangente'), '3x+1').verdict, 'faux');
});

test('nombre dérivé (moteur) : le 2ᵉ passage pose les variantes ; l’acquis du sous-chapitre s’établit sur deux jours', () => {
  const p1 = passage(T0, []);
  const p2 = passage(T0 + 3 * DAY, [p1.a]);
  const q2 = posees(p2.e);
  for (const [q, [v]] of Object.entries(D.variantes!)) {
    assert.ok(q2.includes(v), `variante ${v} posée`);
    assert.ok(!q2.includes(q), `${q} n’est pas reposée`);
  }
  const etat = (acts: Activity[]) => evaluerSousChapitres(acts, 'maths').etats.find((x) => x.key === D.sousChapitre)!;
  assert.notEqual(etat([p1.a]).etat, 'mastered', 'un seul jour ne suffit pas');
  const e2 = etat([p1.a, p2.a]);

  assert.equal(e2.etat, 'mastered');
  assert.equal(e2.maitrise!.statut, 'etabli');
  // Refaire les mêmes questions (sans variantes) n'aurait rien établi : R2.
  const repete = passage(T0 + 3 * DAY, []);
  assert.notEqual(etat([p1.a, repete.a]).maitrise!.statut, 'etabli');
  void etapeDe;
});

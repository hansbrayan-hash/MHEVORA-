import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGUE_ERREURS } from '@/content/parcours/catalogueErreurs';
import { SEANCE_MATHS_STATISTIQUES_AJUSTEMENT as S, SERIES_AJUSTEMENT } from '@/content/seances/maths-statistiques-ajustement';
import type { Figure } from '@/math/figure';
import { evaluerSousChapitres } from '@/tracking/sousChapitres';
import type { Activity } from '@/tracking/types';
import { verifier } from './diagnostic';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from './journal';
import { appliquer, demarrer } from './moteur';
import type { Action, EtatSeance, Question } from './types';
import { lire } from './reponses/complexe';
import { problemesDeSeance } from './validation';

/**
 * PILOTE M1-6 — nuage de points et ajustement affine. Chaque indicateur (moyennes, variances, covariance, a, b, r) est
 * recalculé ici depuis les séries ET depuis les points dessinés sur les figures (les deux doivent coïncider) ; chaque
 * réponse piège est recalculée avec l'erreur qu'elle signale. Le test vérifie aussi les deux règles du cahier des
 * charges M1 : deux contextes de transfert inédits et différents ; une tolérance seulement si l'énoncé annonce
 * l'arrondi. Puis la séance est parcourue par le vrai moteur.
 */

const Q = (id: string) => S.questions.find((q) => q.id === id)!;
const nombre = (texte: string) => {
  const l = lire(texte);
  assert.ok(l.ok, texte);
  return Number(l.valeur.re.n) / Number(l.valeur.re.d);
};
const attendu = (id: string) => {
  const f = Q(id).format;
  assert.ok(f.kind === 'nombre', id);
  return nombre(f.attendu);
};
const pieges = (id: string) => (Q(id).diagnostics ?? []).flatMap((d) => ('valeur' in d.si ? [nombre(d.si.valeur)] : []));
const proche = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) <= eps;
const vaut = (id: string, v: number) => assert.ok(proche(attendu(id), v), `${id} : ${attendu(id)} ≠ ${v}`);
const piege = (id: string, v: number) => assert.ok(pieges(id).some((p) => proche(p, v)), `${id} : aucun piège ne vaut ${v} (${pieges(id).join(', ')})`);

/** Indicateurs d'une série double, et les valeurs fausses qu'on obtient avec chaque oubli. */
function stats(xs: readonly number[], ys: readonly number[]) {
  const n = xs.length;
  const m = (t: number[]) => t.reduce((s, v) => s + v, 0) / n;
  const mx = m([...xs]);
  const my = m([...ys]);
  const mx2 = m(xs.map((x) => x * x));
  const my2 = m(ys.map((y) => y * y));
  const mxy = m(xs.map((x, k) => x * ys[k]));
  const vx = mx2 - mx * mx;
  const vy = my2 - my * my;
  const cov = mxy - mx * my;
  const a = cov / vx;
  return { mx, my, mx2, mxy, vx, vy, cov, a, b: my - a * mx, r: cov / Math.sqrt(vx * vy), sommeEcarts2: n * vx, sommeProduits: n * cov };
}
/** Points du nuage tels qu'ils sont dessinés (sans le point moyen). */
const pointsDessines = (f: Figure) => f.elements.flatMap((e) => (e.k === 'point' && !e.nom ? [e.en] : []));
const contexte = (id: string) => S.contextes!.find((c) => c.id === id)!;

test('ajustement : chaque valeur attendue est recalculée depuis les séries, et les figures montrent ces séries', () => {
  for (const [cle, ctx] of [['A', 'c-serie-a'], ['B', 'c-serie-b'], ['C', 'c-altitude'], ['D', 'c-spectacle']] as const) {
    const [xs, ys] = SERIES_AJUSTEMENT[cle];
    assert.deepEqual(pointsDessines(contexte(ctx).figure!), xs.map((x, k) => [x, ys[k]]), `figure de la série ${cle}`);
    // Le tableau écrit dans l'énoncé est le même (virgule décimale française).
    const ecrit = (t: readonly number[]) => t.map((v) => String(v).replace('.', ',')).join(' ; ');
    assert.ok(contexte(ctx).texte.includes(`x : ${ecrit(xs)}`) && contexte(ctx).texte.includes(`y : ${ecrit(ys)}`), `tableau de la série ${cle}`);
  }
  const A = stats(...SERIES_AJUSTEMENT.A);
  vaut('q-variance', A.vx);
  vaut('q-covariance', A.cov);
  vaut('q-a', A.a);
  vaut('q-b', A.b);
  vaut('q-estimation', A.a * 3.5 + A.b);
  assert.ok(Math.abs(attendu('q-r') - A.r) < 1e-4);
  assert.ok(proche(A.vy, 8.8) && proche(A.mx, 3) && proche(A.my, 9), 'valeurs données dans les énoncés');
  const B = stats(...SERIES_AJUSTEMENT.B);
  vaut('v-variance', B.vx);
  vaut('v-covariance', B.cov);
  vaut('v-a', B.a);
  vaut('v-b', B.b);
  vaut('v-estimation', B.a * 5 + B.b);
  assert.ok(Math.abs(attendu('v-r') - B.r) < 1e-4);
  assert.ok(proche(B.vy, 4.8) && proche(B.mx, 6) && proche(B.my, 7));
  const C = stats(...SERIES_AJUSTEMENT.C);
  vaut('t-alt-variance', C.vx);
  vaut('t-alt-a', C.a);
  assert.ok(proche(C.vy, 19.2) && proche(C.cov, -3) && proche(C.b, 25), 'valeurs données dans les énoncés de l’altitude');
  vaut('t-alt-estimation', C.a * 1.2 + C.b);
  const D = stats(...SERIES_AJUSTEMENT.D);
  vaut('t-prix-cov', D.cov);
  assert.ok(proche(D.a, -3) && proche(D.b, 22) && proche(D.a * 8 + D.b, -2), 'droite et extrapolation du spectacle');
  assert.equal(Math.round(D.r * 100) / 100, -0.97, 't-prix-cause : r ≈ −0,97');
  // Extrapolations citées.
  assert.ok(proche(A.a * 24 + A.b, 51) && proche(B.a * 20 + B.b, -3.5));
  // La droite dessinée est celle qu'on calcule, et passe par G.
  const fd = S.explications.find((x) => x.id === 'e-ajustement')!.approches[0].figure!;
  const d = fd.elements.find((e) => e.k === 'droite')!;
  assert.ok(d.k === 'droite' && proche((d.vers[1] - d.par[1]) / (d.vers[0] - d.par[0]), A.a) && proche(d.par[1] - A.a * d.par[0], A.b));
  assert.deepEqual(fd.elements.find((e) => e.k === 'point' && e.nom === 'G')!.k === 'point' && (fd.elements.find((e) => e.k === 'point' && e.nom === 'G') as { en: number[] }).en, [A.mx, A.my]);
});

test('ajustement : chaque réponse piège est bien le résultat de l’erreur qu’elle signale', () => {
  const A = stats(...SERIES_AJUSTEMENT.A);
  const B = stats(...SERIES_AJUSTEMENT.B);
  const C = stats(...SERIES_AJUSTEMENT.C);
  const D = stats(...SERIES_AJUSTEMENT.D);
  // Moyenne des carrés / des produits, sans soustraction.
  piege('q-variance', A.mx2);
  piege('q-covariance', A.mxy);
  piege('v-variance', B.mx2);
  piege('v-covariance', B.mxy);
  piege('t-alt-variance', C.mx2);
  piege('t-prix-cov', D.mxy);
  // Somme sans division par n.
  piege('q-variance', A.sommeEcarts2);
  piege('q-covariance', A.sommeProduits);
  piege('v-variance', B.sommeEcarts2);
  piege('v-covariance', B.sommeProduits);
  piege('t-alt-variance', C.sommeEcarts2);
  piege('t-prix-cov', D.sommeProduits);
  // Division par V(y).
  piege('q-a', A.cov / A.vy);
  piege('v-a', B.cov / B.vy);
  piege('t-alt-a', C.cov / C.vy);
});

test('ajustement : cahier des charges M1 — deux contextes de transfert inédits ; tolérance seulement si l’arrondi est annoncé', () => {
  const transferts = S.questions.filter((q) => q.id.startsWith('t-'));
  const contextesTransfert = new Set(transferts.map((q) => q.contexte));
  assert.deepEqual([...contextesTransfert].sort(), ['c-altitude', 'c-spectacle'], 'deux contextes, de domaines différents');
  // Inédits : aucune question du parcours ni des variantes ne les utilise, aucune explication ne cite leurs données.
  for (const q of S.questions.filter((x) => !x.id.startsWith('t-'))) assert.ok(!contextesTransfert.has(q.contexte), q.id);
  const textes = S.explications.flatMap((x) => [...x.approches.map((a) => a.texte), x.exemple?.enonce ?? '', ...(x.exemple?.etapes ?? [])]).join(' ');
  assert.ok(!/altitude|billet|spectateur/i.test(textes));
  // Chaque hypothèse a son nouveau cas dans l'un de ces deux contextes, et les deux contextes servent.
  const parHypothese = S.hypotheses.map((h) => Q(h.transferts[0]).contexte);
  assert.ok(parHypothese.includes('c-altitude') && parHypothese.includes('c-spectacle'));
  // Tolérance : uniquement pour r (valeur irrationnelle), et l'énoncé annonce l'arrondi ; la tolérance est la demi-unité.
  for (const q of S.questions) {
    if (q.format.kind !== 'nombre') continue;
    if (q.format.tolerance !== undefined) {
      assert.match(q.enonce, /arrondi au centième/, q.id);
      assert.equal(q.format.tolerance, 0.005, q.id);
    } else assert.doesNotMatch(q.enonce, /arrondi|près/, `${q.id} : exact, donc pas d’arrondi annoncé`);
  }
  assert.equal(verifier(Q('q-r'), '0,95').verdict, 'juste');
  assert.equal(verifier(Q('q-r'), '0,96').verdict, 'faux');
  assert.equal(verifier(Q('q-r'), '0.95').affichage, '0,95', 'un décimal tapé se relit en décimal, pas en fraction');
  assert.equal(verifier(Q('v-r'), '-0,97').affichage, '−0,97');
  assert.equal(verifier(Q('v-b'), '23/2').affichage, '23/2');
  assert.equal(verifier(Q('v-r'), '-0,97').verdict, 'juste');
  // Une réponse exacte n'a pas de tolérance : 17,8 est accepté, 17,7 non.
  assert.equal(verifier(Q('t-alt-estimation'), '17,8').verdict, 'juste');
  assert.equal(verifier(Q('t-alt-estimation'), '17,7').verdict, 'faux');
  assert.equal(verifier(Q('v-b'), '11,5').verdict, 'juste');
});

test('ajustement : séance valide, provisoire, conforme au gabarit « exploitation de données »', () => {
  assert.deepEqual(problemesDeSeance(S, { erreurExiste: (id) => CATALOGUE_ERREURS.some((e) => e.id === id) }), []);
  assert.equal(S.review, 'pending');
  const parcours = S.deroule.filter((e) => e.kind === 'question').map((e) => Q(e.id));
  // Lire ; calculer un indicateur ; interpréter.
  for (const c of ['lire-donnee', 'calculer-variance', 'calculer-covariance', 'calculer-ajustement', 'calculer-correlation', 'interpreter']) assert.ok(parcours.some((q) => q.evaluation!.situation.capacite === c), c);
  for (const q of S.questions.filter((x) => x.evaluation && /calculer|estimer/.test(x.evaluation.situation.capacite))) assert.equal(q.format.kind, 'nombre', q.id);
  // Données dites fictives (gabarit : « à éviter : des données présentées comme réelles sans source »).
  for (const c of S.contextes!) assert.match(c.titre, /données fictives/, c.id);
  const niveaux = new Set(parcours.map((q) => q.evaluation!.niveau));
  for (const n of ['connaissance', 'comprehension', 'application']) assert.ok(niveaux.has(n as never), n);
  for (const e of CATALOGUE_ERREURS.filter((x) => x.sousChapitres.includes(S.sousChapitre))) {
    assert.ok(S.hypotheses.some((h) => h.erreurId === e.id), e.id);
    // Une même erreur peut aussi être détectée par d'autres séances (phase E) : on ne vérifie ici que celle-ci.
    for (const d of e.detection) if (d.kind === 'seance' && d.seanceId === S.id) for (const id of d.questionIds) assert.ok(Q(id), `${e.id} : ${id}`);
    for (const ref of e.preuveDeCorrection.attestePar) if (ref.startsWith(`tache:${S.id}.`)) assert.ok(Q(ref.split('.').pop()!)?.evaluation, ref);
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
      id: `s${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(S), subjectId: 'maths', chapterId: S.chapterId, notions: S.notions, title: S.titre,
      startedAt: at, endedAt: t, activeMs: t - at, status: 'completed', classification: conf,
      evidence: preuvesDeLaSeance(S, e), errors: erreursDeLaSeance(S, e), result: resultatDeLaSeance(S, e), updatedAt: t,
    },
  };
}
const posees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'question').map((x) => (x as { id: string }).id);
const explications = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'explication').map((x) => (x as { id: string }).id);

test('ajustement (moteur) : chaque erreur mène à sa vérification, son explication et un nouveau cas', () => {
  const juste = passage(T0, []);
  assert.deepEqual(posees(juste.e), S.deroule.filter((x) => x.kind === 'question').map((x) => x.id));
  const scenarios: [Record<string, string>, string, string, string][] = [
    [{ 'q-variance': '11', 's-moyennes': '1' }, 's-moyennes', 'x-moyennes', 'oubli-produit-moyennes'],
    [{ 'q-covariance': '20', 's-effectif': '1' }, 's-effectif', 'x-n', 'oubli-division-effectif'],
    [{ 'q-a': '5/11', 's-variance-y': '1' }, 's-variance-y', 'x-variance-y', 'regression-variance-y'],
    [{ 'q-extrapolation': '1', 's-conclusion': '1' }, 's-conclusion', 'x-conclusion', 'conclusion-abusive'],
    [{ 'q-sens-r': '2', 's-causalite': '1' }, 's-causalite', 'x-causalite', 'correlation-causalite'],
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

test('ajustement (moteur) : 2ᵉ passage = les 10 variantes ; acquis sur deux jours ; répéter n’établit rien', () => {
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

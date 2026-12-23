import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapterGuide } from '@/content/objectives';
import { erreur, PREFIXE_CODE_CATALOGUE as CATALOGUE, PREFIXE_CODE_HYPOTHESE as HYPOTHESE } from '@/content/parcours/erreurs';
import { SEANCES } from '@/content/seances';
import { SEANCE_MATHS_COMPLEXES_I as S } from '@/content/seances/maths-complexes-i';
import { evaluateObjective, resolveEvidence } from '@/tracking/objectives';
import { observer } from '@/tracking/observations';
import { orienter } from '@/tracking/orientation';
import type { Activity } from '@/tracking/types';
import { diagnostiquerErreurs } from '@/tracking/difficultes';
import { PHRASE_A_TOI, PHRASE_CAUSE_INCONNUE, PHRASE_PAS_ATTENDUE, PHRASE_REPONSE_NOTEE, PHRASE_REPRENDRE, PHRASES_CONCLUSION, statut, verifier } from './diagnostic';
import { bilanDeLaSeance, dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, PREFIXE_CODE_CATALOGUE, PREFIXE_CODE_HYPOTHESE, refDeSeance, resultatDeLaSeance, resumeDe, actionsDuResume } from './journal';
import { ActionRefusee, actionsPossibles, appliquer, demarrer, rejouer } from './moteur';
import { egaux, lire, valeurDe } from './reponses/complexe';
import type { Action, EtatSeance, Question, Seance } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 9).getTime();

/** Bonne réponse d'une question, telle que l'écran l'enverrait. */
function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'vrai-faux') return f.bonne ? 'vrai' : 'faux';
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  return f.attendu;
}
const question = (id: string) => S.questions.find((q) => q.id === id)!;

/**
 * Fait la séance comme un élève : « continuer » sur les explications et après chaque réponse ; réponses prises dans
 * `reponses` (une liste par question, consommée dans l'ordre), sinon la bonne réponse. `pas` : écart entre deux actions.
 */
function parcourir(seance: Seance, reponses: Record<string, string[]> = {}, opts: { t0?: number; pas?: (k: number) => number; extra?: (e: EtatSeance) => Omit<Action, 'at'> | null; dejaPosees?: string[] } = {}) {
  const file = Object.fromEntries(Object.entries(reponses).map(([k, v]) => [k, [...v]]));
  let e = demarrer(seance, opts.dejaPosees ? { dejaPosees: opts.dejaPosees } : {});
  let t = opts.t0 ?? T0;
  let k = 0;
  const actions: Action[] = [];
  const jouer = (a: Omit<Action, 'at'>) => {
    t += opts.pas ? opts.pas(k++) : 1000;
    const action = { ...a, at: t } as Action;
    actions.push(action);
    e = appliquer(seance, e, action);
  };
  for (let garde = 0; e.courant.kind !== 'fin' && garde < 500; garde++) {
    const supplement = opts.extra?.(e);
    if (supplement) {
      jouer(supplement);
      continue;
    }
    const m = e.courant;
    if (m.kind === 'explication' || (m.kind === 'question' && m.repondu)) jouer({ t: 'continuer' });
    else if (m.kind === 'question') {
      const q = seance.questions.find((x) => x.id === m.id)!;
      const v = file[q.id]?.length ? file[q.id].shift()! : bonne(q);
      jouer({ t: 'repondre', valeur: v } as Omit<Action, 'at'>);
    }
  }
  assert.equal(e.courant.kind, 'fin', 'la séance se termine');
  return { e, actions };
}

const posees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'question').map((x) => (x as { id: string }).id);
/** Questions posées dans un rôle donné (principale, sonde, transfert, raisonnement, prerequis, nouveau-cas, autonomie). */
const poseesEn = (e: EtatSeance, role: string) => e.fil.filter((x) => x.kind === 'question' && x.role === role).map((x) => (x as { id: string }).id);
/** Injecte « Je ne sais pas » (ou une autre action) la première fois qu'une question donnée est en attente. */
const sur = (id: string, a: Omit<Action, 'at'>, opts: { reprise?: boolean } = {}) => (e: EtatSeance) =>
  e.courant.kind === 'question' && e.courant.id === id && !e.courant.repondu && !!e.courant.reprise === !!opts.reprise && !(a.t === 'aide' && e.courant.aide) ? a : null;
const textes = (e: EtatSeance) => e.fil.flatMap((x) => (x.kind === 'diagnostic' || x.kind === 'retour' ? [x.texte] : []));

function activite(e: EtatSeance, at: number, id = `se${at}`): Activity {
  return {
    id, studentId: 's1', kind: 'exercise', refId: refDeSeance(S), subjectId: 'maths', chapterId: 'complexes', notions: S.notions, title: S.titre,
    startedAt: at, endedAt: at + 1200_000, activeMs: 1200_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' },
    evidence: preuvesDeLaSeance(S, e), errors: erreursDeLaSeance(S, e), result: resultatDeLaSeance(S, e), updatedAt: at,
  };
}

// ─── Contenu ───────────────────────────────────────────────────────────────────

test('séance : contenu cohérent, provisoire, réponses attendues vérifiées par le moteur exact', () => {
  assert.deepEqual(SEANCES.slice(0, 7).map((s) => s.id), ['seance-maths-complexes-i', 'seance-maths-suites-recurrence', 'seance-maths-derivation-nombre-derive', 'seance-maths-integrales-parties', 'seance-maths-coniques-elements', 'seance-maths-graphes-dijkstra', 'seance-maths-statistiques-ajustement'], 'phase 1 : séance pilote des complexes ; M1 : pilotes 1 (récurrence) à 6 (ajustement affine) ; la phase E suit');
  assert.equal(new Set(SEANCES.map((s) => s.id)).size, SEANCES.length, 'identifiants de séance uniques');
  assert.equal(S.review, 'pending', 'contenu provisoire, à relire par un enseignant');
  const ids = new Set<string>();
  for (const q of S.questions) {
    assert.ok(!ids.has(q.id), `question en double ${q.id}`);
    ids.add(q.id);
    assert.equal([!!q.evaluation, !!q.sonde, !!q.appui].filter(Boolean).length, 1, `${q.id} : une question est soit évaluée, soit une sonde, soit un appui`);
    const f = q.format;
    if (f.kind === 'choix') assert.ok(f.bonne >= 0 && f.bonne < f.choix.length && f.choix.length >= 2, q.id);
    if (f.kind === 'classement') assert.ok(f.attendu.length === f.elements.length && f.attendu.every((c) => f.categories.some((x) => x.id === c)), q.id);
    if (f.kind === 'complexe') {
      const l = lire(f.attendu);
      assert.ok(l.ok, `${q.id} : réponse attendue illisible`);
      if (f.forme) assert.ok(l.ok && l.simplifiee, `${q.id} : la réponse attendue doit être sous forme a + bi`);
    }
    // Un motif de diagnostic est toujours une réponse FAUSSE et lisible.
    const motifs = [...(q.diagnostics ?? []).map((d) => d.si), ...(q.sonde?.pour ?? [])];
    for (const m of motifs) {
      if ('choix' in m) assert.ok(f.kind === 'choix' && m.choix !== f.bonne && m.choix < f.choix.length, `${q.id} : motif = bonne réponse`);
      if ('vf' in m) assert.ok(f.kind === 'vrai-faux' && m.vf !== f.bonne, `${q.id} : motif = bonne réponse`);
      if ('valeur' in m) assert.ok(f.kind === 'complexe' && !egaux(valeurDe(m.valeur), valeurDe(f.attendu)), `${q.id} : motif = bonne réponse`);
    }
    for (const d of q.diagnostics ?? []) for (const h of d.hypotheses) assert.ok(S.hypotheses.some((x) => x.id === h), `${q.id} : hypothèse ${h}`);
    for (const t of [q.enonce, q.retourJuste, q.retourFaux]) assert.equal((t.match(/\$/g) ?? []).length % 2, 0, `${q.id} : formule mal fermée`);
  }
  for (const e of S.deroule) assert.ok(e.kind === 'question' ? S.questions.find((q) => q.id === e.id)?.evaluation : S.explications.some((x) => x.id === e.id), e.id);
  for (const ex of S.explications) {
    assert.ok(ex.approches.length >= 2, `${ex.id} : au moins deux façons d'expliquer`);
    assert.ok(ex.exemple.etapes.length > 0);
    for (const a of ex.approches) assert.equal((a.texte.match(/\$/g) ?? []).length % 2, 0, `${ex.id} : formule mal fermée`);
  }
  for (const h of S.hypotheses) {
    assert.ok(erreur(h.erreurId), `${h.id} : erreur ${h.erreurId} absente du catalogue`);
    assert.ok(h.libelle.startsWith('tu as peut-être'), `${h.id} : formulation prudente`);
    for (const s of h.sondes) assert.equal(question(s).sonde?.hypothese, h.id, `${h.id} : ${s}`);
    assert.ok(S.explications.some((x) => x.id === h.explication));
    // Diversité : un transfert est évalué dans une situation différente de chaque question qui suggère l'hypothèse.
    const declencheurs = S.questions.filter((q) => S.deroule.some((d) => d.id === q.id) && q.diagnostics?.some((d) => d.hypotheses.includes(h.id)));
    for (const t of h.transferts) {
      const tq = question(t);
      assert.ok(tq.evaluation && !S.deroule.some((d) => d.id === t), `${h.id} : ${t} doit être un transfert évalué hors du parcours principal`);
      for (const d of declencheurs) assert.notDeepEqual(tq.evaluation!.situation, d.evaluation!.situation, `${h.id} : ${t} répète la situation de ${d.id}`);
    }
  }
  // Questions retirées (vrai/faux réussis par hasard, situations répétées) : gardées pour l'historique, jamais posées.
  const retirees = S.questions.filter((q) => q.retiree).map((q) => q.id);
  const referencees = new Set([
    ...S.deroule.map((d) => d.id),
    ...S.hypotheses.flatMap((h) => [...h.sondes, ...h.transferts]),
    ...S.questions.flatMap((q) => (q.accompagnement ? [q.accompagnement.raisonnement, ...(q.accompagnement.guidage ?? []), q.accompagnement.prerequis?.question, ...q.accompagnement.nouveauxCas] : [])),
  ]);
  for (const id of retirees) assert.ok(!referencees.has(id), `${id} : question retirée encore utilisée`);
  // Point 5 : plus aucune question vrai/faux en usage.
  for (const q of S.questions.filter((x) => !x.retiree)) assert.notEqual(q.format.kind, 'vrai-faux', `${q.id} : vrai/faux encore en usage`);
  for (const q of S.questions.filter((x) => x.appui)) assert.ok(!q.retiree && referencees.has(q.id), `${q.id} : appui inutilisé`);
  // Accompagnement : chaque question du parcours en a un ; ses nouveaux cas sont évalués, hors parcours, dans une autre situation.
  for (const d of S.deroule.filter((x) => x.kind === 'question')) {
    const q = question(d.id);
    const acc = q.accompagnement!;
    assert.ok(acc && acc.nouveauxCas.length >= 1, `${q.id} : accompagnement`);
    if (acc.raisonnement) assert.equal(question(acc.raisonnement).appui, 'raisonnement');
    if (acc.prerequis) {
      assert.equal(question(acc.prerequis.question).appui, 'prerequis');
      assert.ok(S.explications.some((x) => x.id === acc.prerequis!.explication), `${q.id} : explication du prérequis`);
    }
    for (const t of acc.nouveauxCas) {
      const tq = question(t);
      assert.ok(tq.evaluation && !tq.retiree && !S.deroule.some((x) => x.id === t), `${q.id} : ${t} doit être une question évaluée hors parcours`);
      assert.notDeepEqual(tq.evaluation!.situation, q.evaluation!.situation, `${q.id} : ${t} répète la même situation`);
    }
    assert.notEqual(question(acc.nouveauxCas[0]).evaluation!.situation.capacite, q.evaluation!.situation.capacite, `${q.id} : le premier nouveau cas doit demander une autre capacité`);
  }
  // Point 5 : i⁴ et i⁵ (même calcul direct d'une puissance) partagent UNE situation : ils ne comptent pas pour deux.
  assert.deepEqual(question('q-i4').evaluation!.situation, question('q-i5').evaluation!.situation);
  assert.equal(PREFIXE_CODE_CATALOGUE, CATALOGUE);
  assert.equal(PREFIXE_CODE_HYPOTHESE, HYPOTHESE);
});

// ─── Parcours ──────────────────────────────────────────────────────────────────

test('séance réussie : aucune sonde, aucune erreur, une preuve par question évaluée', () => {
  const { e } = parcourir(S);
  assert.ok(!posees(e).some((id) => id.startsWith('s-') || id.startsWith('t-')), 'ni sonde ni transfert');
  assert.deepEqual(erreursDeLaSeance(S, e), []);
  const p = preuvesDeLaSeance(S, e);
  assert.equal(p.length, S.deroule.filter((d) => d.kind === 'question').length);
  assert.ok(p.every((x) => x.outcome === 'success' && x.independent && x.competencyId === 'maths.complexes.algebrique' && x.situation));
});

test('i⁴ = 4i : piste possible → vérifications → difficulté suffisamment confirmée → explication ciblée → transfert', () => {
  const { e } = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'] });
  const ordre = posees(e);
  const i = ordre.indexOf('q-i4');
  assert.deepEqual(ordre.slice(i, i + 4), ['q-i4', 's-puissance-1', 's-puissance-2', 't-puissance-4']);
  assert.equal(statut(e.indices['puissance-produit']), 'confirmee');
  // L'explication ciblée est donnée avant le transfert.
  const k = e.fil.findIndex((x) => x.kind === 'explication' && x.id === 'x-puissance');
  assert.ok(k > 0 && k < e.fil.findIndex((x) => x.kind === 'question' && x.id === 't-puissance-4'));
  assert.deepEqual(erreursDeLaSeance(S, e).map((x) => x.code), [`${CATALOGUE}maths.complexes.puissance-produit`]);
  const p = preuvesDeLaSeance(S, e);
  assert.equal(p.find((x) => x.itemId === 'seance-maths-complexes-i.q-i4')!.outcome, 'failure');
  assert.equal(p.find((x) => x.itemId === 'seance-maths-complexes-i.t-puissance-4')!.outcome, 'success');
  assert.ok(!p.some((x) => x.itemId?.includes('.s-')), 'les sondes ne prouvent rien sur la notion');
  assert.equal(e.diagnostics[0].conclusion, 'travaillee');
});

test('une seule indication ne confirme jamais une cause ; deux indices la renforcent, sans certitude', () => {
  // Réponse typique, puis réponses de vérification fausses mais sans rapport : aucun indice de plus.
  const neutre = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['2'], 's-puissance-2': ['3'] }).e;
  assert.equal(statut(neutre.indices['puissance-produit']), 'possible');
  assert.equal(neutre.diagnostics[0].conclusion, 'indeterminee', 'vérifiée, mais sans conclusion');
  assert.deepEqual(poseesEn(neutre, 'transfert'), [], 'pas de remédiation ciblée sur une simple supposition');
  assert.ok(!neutre.fil.some((x) => x.kind === 'explication' && x.ciblee), 'aucune explication ciblée');
  assert.deepEqual(erreursDeLaSeance(S, neutre).map((x) => x.code), [`${HYPOTHESE}maths.complexes.puissance-produit`]);
  // Deux indices cohérents : renforcée → explication ciblée, mais notée comme hypothèse dans le journal.
  const renf = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['3'] }).e;
  assert.equal(statut(renf.indices['puissance-produit']), 'renforcee');
  assert.deepEqual(poseesEn(renf, 'transfert'), ['t-puissance-4']);
  assert.deepEqual(erreursDeLaSeance(S, renf).map((x) => x.code), [`${HYPOTHESE}maths.complexes.puissance-produit`]);
  for (const t of [...textes(neutre), ...textes(renf)]) assert.ok(!/\bc'est sûr\b|\bcertainement\b|\bforcément\b/i.test(t), t);
});

test('i⁴ = −1 : deux pistes vérifiées séparément ; (−1) × (−1) = −1 confirmé, la piste des puissances paires écartée', () => {
  const { e } = parcourir(S, { 'q-i4': ['-1'], 's-signe-1': ['-1'], 's-signe-2': ['-10'], 's-cycle-3': ['0'] });
  const ordre = posees(e);
  const i = ordre.indexOf('q-i4');
  assert.deepEqual(ordre.slice(i, i + 5), ['q-i4', 's-signe-1', 's-signe-2', 's-cycle-3', 't-signe']);
  assert.equal(statut(e.indices['signe-produit']), 'confirmee');
  assert.equal(statut(e.indices['cycle-puissances']), 'peu-probable');
  assert.ok(!ordre.includes('s-cycle-2'), 'une piste écartée n’est plus sondée');
  assert.ok(!ordre.includes('t-cycle-3') && !ordre.includes('t-cycle-2'), 'aucune remédiation sur une piste écartée');
  assert.deepEqual(erreursDeLaSeance(S, e).map((x) => x.code), [`${CATALOGUE}maths.complexes.signe-produit`]);
});

test('vérifications toutes réussies : la cause est dite inconnue, la réponse fausse reste notée sans cause attribuée', () => {
  const { e } = parcourir(S, { 'q-i4': ['-1'], 's-signe-1': ['1'], 's-cycle-3': ['0'] });
  assert.ok(!textes(e).includes(PHRASE_CAUSE_INCONNUE), 'aucun commentaire inutile sur le diagnostic');
  assert.equal(e.diagnostics[0].conclusion, 'ecartee');
  // M1 : la cause reste inconnue, mais l'élève est accompagné (démarche guidée puis nouveau cas).
  assert.ok(e.fil.some((x) => x.kind === 'explication' && x.guidee === 'q-i4'));
  assert.deepEqual(poseesEn(e, 'nouveau-cas'), ['t-puissance-4']);
  assert.equal(e.diagnostics[0].accompagnement, 'reussi');
  assert.deepEqual(erreursDeLaSeance(S, e).map((x) => x.code), ['seance-maths-complexes-i.q-i4']);
  // Classement par le moteur existant : réponse fausse sans indice.
  const obs = observer([activite(e, T0)]);
  assert.deepEqual(obs.map((o) => o.classement), [{ motif: 'aucun-indice' }]);
});

test('transfert raté : une autre approche et un autre cas (2 cycles au plus), puis on n’insiste pas', () => {
  const { e } = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'], 't-puissance-4': ['1'], 't-puissance-3': ['0'] });
  const expl = e.fil.filter((x) => x.kind === 'explication' && x.id === 'x-puissance') as { approche: number }[];
  assert.deepEqual(expl.map((x) => x.approche), [0, 1], 'la deuxième explication utilise une autre approche');
  assert.deepEqual(poseesEn(e, 'transfert'), ['t-puissance-4', 't-puissance-3']);
  assert.ok(textes(e).some((t) => t.includes('on n’insiste pas')));
  assert.equal(e.diagnostics[0].conclusion, 'travaillee');
  // D2 : la difficulté reste « persistante », jamais présentée comme réglée.
  assert.equal(bilanDeLaSeance(S, e).difficultes.find((d) => d.hypothese === 'puissance-produit')!.etat, 'persistante');
});

test('« Je n’ai pas compris » : une autre façon d’expliquer à chaque fois, jamais la même ; l’exemple une seule fois', () => {
  let e = demarrer(S);
  assert.equal(e.courant.kind, 'explication');
  e = appliquer(S, e, { t: 'pas-compris', at: T0 });
  e = appliquer(S, e, { t: 'pas-compris', at: T0 + 1 });
  const vues = e.fil.filter((x) => x.kind === 'explication').map((x) => (x as { approche: number }).approche);
  assert.deepEqual(vues, [0, 1, 2]);
  e = appliquer(S, e, { t: 'pas-compris', at: T0 + 2 });
  assert.ok(e.fil.at(-1)!.kind === 'retour', 'plus d’approche préparée : il le dit et propose l’exemple');
  e = appliquer(S, e, { t: 'exemple', at: T0 + 3 });
  assert.equal(e.fil.at(-1)!.kind, 'exemple');
  assert.throws(() => appliquer(S, e, { t: 'exemple', at: T0 + 4 }), ActionRefusee);
  assert.throws(() => appliquer(S, e, { t: 'repondre', valeur: '0', at: T0 + 4 }), ActionRefusee, 'pas de réponse pendant une explication');
});

test('le temps et la vitesse ne changent rien : mêmes moments, mêmes diagnostics, mêmes erreurs', () => {
  const reponses = { 'q-i4': ['-1'], 's-signe-1': ['-1'], 's-signe-2': ['-10'], 's-cycle-3': ['1'], 's-cycle-2': ['1'], 'q-im-3-4i': ['-4i'], 'q-equation': ['5'], 'r-equation': ['3'] };
  // Aussi avec « Je ne sais pas » et un indice demandé : rien ne dépend des instants.
  const extra = (e: EtatSeance) => sur('q-pourquoi', { t: 'ne-sait-pas' })(e) ?? sur('q-3i-carre', { t: 'aide' })(e);
  const vite = parcourir(S, reponses, { pas: () => 1, extra }).e;
  const lent = parcourir(S, reponses, { pas: (k) => (k % 3 ? 7 * DAY : 45 * 60_000), extra }).e;
  const irregulier = parcourir(S, reponses, { pas: (k) => (k * 7919) % 100_000, extra }).e;
  for (const autre of [lent, irregulier]) {
    assert.deepEqual(autre.fil, vite.fil);
    const sansInstant = (e: EtatSeance) => JSON.parse(JSON.stringify(e.indices, (k, v) => (k === 'at' ? undefined : v)));
    assert.deepEqual(sansInstant(autre), sansInstant(vite), 'mêmes indices (seules les dates des observations diffèrent)');
    assert.deepEqual(autre.diagnostics, vite.diagnostics);
    assert.deepEqual(bilanDeLaSeance(S, autre), bilanDeLaSeance(S, vite));
    const erreursSansDate = (e: EtatSeance) => erreursDeLaSeance(S, e).map(({ at: _at, ...x }) => x);
    assert.deepEqual(erreursSansDate(autre), erreursSansDate(vite));
    const sansDate = (e: EtatSeance) => preuvesDeLaSeance(S, e).map(({ at: _at, ...p }) => p).sort((a, b) => a.itemId!.localeCompare(b.itemId!));
    assert.deepEqual(sansDate(autre), sansDate(vite));
  }
});

test('indice demandé : la réponse n’est plus « sans aide » ; saisie illisible ou non simplifiée : redemandée, jamais comptée', () => {
  const avecAide = parcourir(S, {}, { extra: (e) => (e.courant.kind === 'question' && e.courant.id === 'q-i4' && !e.courant.aide ? { t: 'aide' } : null) }).e;
  const p = preuvesDeLaSeance(S, avecAide).find((x) => x.itemId === 'seance-maths-complexes-i.q-i4')!;
  assert.equal(p.outcome, 'success');
  assert.equal(p.independent, false);
  assert.ok(avecAide.fil.some((x) => x.kind === 'aide' && x.id === 'q-i4'));

  const { e } = parcourir(S, { 'q-i4': ['i^^', 'i^2*i^2', '1'], 'q-im-3-4i': ['−4'] });
  const rep = e.fil.filter((x) => x.kind === 'reponse' && x.id === 'q-i4') as { verdict: string }[];
  assert.deepEqual(rep.map((x) => x.verdict), ['a-reecrire', 'a-reecrire', 'juste']);
  assert.equal(preuvesDeLaSeance(S, e).find((x) => x.itemId === 'seance-maths-complexes-i.q-i4')!.outcome, 'success');
  assert.equal(e.diagnostics.length, 0, 'aucune erreur comptée');
  assert.equal(preuvesDeLaSeance(S, e).find((x) => x.itemId === 'seance-maths-complexes-i.q-im-3-4i')!.outcome, 'success', 'signe moins typographique accepté');
});

test('reprise : l’état rejoué depuis le journal est identique, aucune preuve n’est comptée deux fois', () => {
  const { e, actions } = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'] });
  const moitie = actions.slice(0, Math.floor(actions.length / 2));
  const repris = rejouer(S, actionsDuResume(JSON.parse(JSON.stringify(resumeDe(rejouer(S, moitie)))), S));
  assert.deepEqual(repris, rejouer(S, moitie));
  assert.deepEqual(rejouer(S, actions), e);
  // Rejouer deux fois les mêmes actions (double envoi) : les actions refusées sont ignorées, rien n'est doublé.
  const double = rejouer(S, [...actions, ...actions.slice(-3)]);
  assert.deepEqual(preuvesDeLaSeance(S, double), preuvesDeLaSeance(S, e));
  const items = preuvesDeLaSeance(S, e).map((p) => p.itemId);
  assert.equal(new Set(items).size, items.length);
  assert.ok(JSON.stringify(resumeDe(e)).length < 16_000, 'reprise compacte (limite serveur : 64 Kio par activité)');
});

// ─── Règles de preuve existantes ───────────────────────────────────────────────

test('preuves : deux questions de même situation ne comptent que pour une situation ; aucune maîtrise en une séance', () => {
  const { e } = parcourir(S);
  const a = activite(e, T0);
  const res = resolveEvidence(a);
  const ctx = (id: string) => res.find((r) => r.itemId === `seance-maths-complexes-i.${id}`)!.context;
  assert.equal(ctx('q-i4'), ctx('q-i5'), 'i⁴ et i⁵ : même capacité, même contexte');
  assert.notEqual(ctx('q-i4'), ctx('q-3i-carre'));
  const o0 = chapterGuide('maths', 'complexes')!.objectives.find((o) => o.id === 'maths.complexes.o0')!;
  const p = evaluateObjective(o0, 'maths', [a]);
  assert.notEqual(p.state, 'mastered', 'une séance parfaite ne suffit pas');
  assert.ok(p.dimensions.every((d) => d.assessable && d.status === 'in_progress'));
  assert.ok(p.dimensions.every((d) => d.missing.some((m) => m.includes('autre jour'))));
});

test('plusieurs jours : la forme algébrique devient maîtrisée et l’orientation débloque le module', () => {
  const FORME = 'maths/complexes/forme-algebrique';
  const MODULE = 'maths/complexes/module';
  const j1 = activite(parcourir(S, {}, { t0: T0 }).e, T0, 'j1');
  const avant = orienter([j1], 'maths', T0 + DAY / 2);
  assert.notEqual(avant.sousChapitres.find((s) => s.key === FORME)!.situation, 'maitrise');
  assert.equal(avant.sousChapitres.find((s) => s.key === MODULE)!.situation, 'bloque');
  const o0 = chapterGuide('maths', 'complexes')!.objectives.find((o) => o.id === 'maths.complexes.o0')!;
  // Phase B (R2) : refaire exactement les mêmes questions n'apporte aucune nouvelle preuve…
  const meme = activite(parcourir(S, {}, { t0: T0 + 2 * DAY }).e, T0 + 2 * DAY, 'meme');
  assert.notEqual(evaluateObjective(o0, 'maths', [j1, meme]).state, 'mastered');
  assert.notEqual(orienter([j1, meme], 'maths', T0 + 3 * DAY).sousChapitres.find((s) => s.key === FORME)!.situation, 'maitrise');
  // … l'application, elle, pose les variantes (questions déjà vues lues dans le journal) : de nouvelles preuves.
  const j2 = activite(parcourir(S, {}, { t0: T0 + 2 * DAY, dejaPosees: dejaPoseesDuJournal(S, [j1]) }).e, T0 + 2 * DAY, 'j2');
  assert.ok(j2.evidence.some((p) => p.itemId === `${S.id}.v-equation`), 'variante posée au 2ᵉ passage');
  assert.equal(evaluateObjective(o0, 'maths', [j1, j2]).state, 'mastered');
  const apres = orienter([j1, j2], 'maths', T0 + 3 * DAY);
  assert.equal(apres.sousChapitres.find((s) => s.key === FORME)!.situation, 'maitrise');
  const m = apres.sousChapitres.find((s) => s.key === MODULE)!;
  assert.ok(!m.prerequisManquants.includes(FORME));
  assert.equal(m.situation, 'peut-commencer');
});

test('journal : hypothèse, difficulté confirmée et cause inconnue classées par le moteur existant', () => {
  const confirmee = activite(parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'] }).e, T0, 'c1');
  const hypothese = activite(parcourir(S, { 'q-im-3-4i': ['-4i'], 's-im-3': ['1'], 's-im-2': ['2'] }).e, T0 + DAY, 'h1');
  const obs = observer([confirmee, hypothese]);
  assert.deepEqual(obs.find((o) => o.activityId === 'c1')!.classement, { erreurId: 'maths.complexes.puissance-produit', certitude: 'identifiee' });
  assert.deepEqual(obs.find((o) => o.activityId === 'h1')!.classement, { erreurId: 'maths.complexes.im-avec-i', certitude: 'hypothese' });
});

test('partie réelle et partie imaginaire : la confusion par la place dans l’écriture est vérifiée avant d’être retenue', () => {
  // z = 2i − 7 : répondre 2 (le nombre écrit en premier) ouvre seulement une piste.
  const une = parcourir(S, { 'q-re-2i-7': ['2'], 's-ordre-1': ['0'], 's-ordre-2': ['0'] }).e;
  assert.equal(statut(une.indices['re-im-ordre']), 'peu-probable', 'les vérifications réussies écartent la piste');
  assert.deepEqual(poseesEn(une, 'transfert'), [], 'aucune remédiation ciblée sur une piste écartée');
  assert.ok(!une.fil.some((x) => x.kind === 'explication' && x.id === 'x-ordre'));
  assert.equal(une.diagnostics[0].conclusion, 'ecartee');
  assert.deepEqual(poseesEn(une, 'nouveau-cas'), ['t-ordre'], 'cause inconnue : accompagnement par un nouveau cas (M1)');
  // Trois indices cohérents (question + 2 vérifications) : difficulté suffisamment confirmée → explication ciblée → nouveau cas.
  const { e } = parcourir(S, { 'q-re-2i-7': ['2'], 's-ordre-1': ['1'], 's-ordre-2': ['1'] });
  assert.equal(statut(e.indices['re-im-ordre']), 'confirmee');
  assert.ok(e.fil.some((x) => x.kind === 'explication' && x.id === 'x-ordre'));
  assert.deepEqual(poseesEn(e, 'transfert'), ['t-ordre']);
  assert.ok(erreursDeLaSeance(S, e).some((x) => x.code === `${CATALOGUE}maths.complexes.re-im-ordre`));
  // La partie imaginaire sans le i : autre piste, distincte.
  const im = parcourir(S, { 'q-im-3-4i': ['-4i'] }).e;
  assert.ok(im.indices['im-avec-i'] && !im.indices['re-im-ordre']);
});

test('réponses équivalentes acceptées dans la séance ; écriture non terminée redemandée, jamais fausse', () => {
  const verdict = (id: string, v: string) => verifier(question(id), v).verdict;
  // Signe moins du clavier du téléphone, ordre des termes, espaces, i écrit avant le coefficient.
  for (const v of ['−7', '-7', ' -7 ']) assert.equal(verdict('q-re-2i-7', v), 'juste', v);
  for (const v of ['-2+3i', '3i-2', '3i − 2', '-2 + 3 i']) assert.equal(verdict('t-ordre', v), 'juste', v);
  for (const v of ['4-i', '-i+4', '4−1i']) assert.equal(verdict('t-im', v), 'juste', v);
  // Égal mais pas terminé, ou ambigu (« i3 ») : redemandé, ni juste ni faux.
  assert.equal(verdict('t-ordre', '-2+i3'), 'a-reecrire');
  // Égal mais pas terminé, ou illisible : redemandé, ni juste ni faux.
  assert.equal(verdict('t-ordre', '-2+3i^5'), 'a-reecrire');
  assert.equal(verdict('t-ordre', '-2+(3i'), 'a-reecrire');
  assert.equal(verdict('t-ordre', '2-3i'), 'faux');
});

// ─── Phase corrective : D1, D2, D3, M1, M2, M3 ─────────────────────────────────

test('D1 : la conclusion dit ce qui s’est passé (non reconnue, non vérifiée, écartée, sans conclusion), sans commentaires inutiles', () => {
  const p = PHRASES_CONCLUSION;
  assert.equal(new Set(Object.values(p)).size, 4, 'quatre situations, quatre messages distincts');
  assert.ok(!/vérif/i.test(p['non-reconnue']), 'erreur inconnue : aucune vérification annoncée');
  assert.ok(/pas pu vérifier/.test(p['non-verifiee']));
  assert.ok(/écartent/.test(p.ecartee) && /ne permettent pas de conclure/.test(p.indeterminee));
  // Erreur inconnue (aucune piste) : jamais « les vérifications… », aucune sonde posée.
  const inconnue = parcourir(S, { 'q-i4': ['7'], 'r-i4': ['0'] }).e;
  assert.deepEqual(poseesEn(inconnue, 'sonde'), []);
  assert.ok(textes(inconnue).every((t) => !/vérifications|vérifié/.test(t)), 'rien ne parle de vérifications qui n’ont pas eu lieu');
  assert.ok(textes(inconnue).includes(PHRASE_REPRENDRE), 'erreur inconnue : on reprend la méthode, étape par étape');
  assert.equal(inconnue.diagnostics[0].conclusion, 'non-reconnue');
  // Piste proposée mais jamais vérifiée (« Je ne sais pas » aux deux vérifications) : dite « pas encore vérifiée ».
  const nonVerifiee = parcourir(S, { 'q-i4': ['4i'] }, { extra: (e) => (e.courant.kind === 'question' && e.courant.role === 'sonde' && !e.courant.repondu ? { t: 'ne-sait-pas' } : null) }).e;
  assert.equal(nonVerifiee.diagnostics[0].conclusion, 'non-verifiee');
  // Retour du propriétaire (23 décembre 2026) : aucun commentaire sur le diagnostic à l'écran, seulement « Ce n'est pas
  // la réponse attendue », le pourquoi, puis la correction.
  for (const t of Object.values(p)) assert.ok(!textes(nonVerifiee).includes(t));
  assert.ok(!textes(nonVerifiee).some((t) => t.startsWith('Piste possible')));
  assert.deepEqual(erreursDeLaSeance(S, nonVerifiee).map((x) => x.code), [`${HYPOTHESE}maths.complexes.puissance-produit`], 'notée comme simple hypothèse');
  assert.equal(bilanDeLaSeance(S, nonVerifiee).difficultes[0].verifiee, false);
  // Vérifiée sans conclusion vs écartée : deux messages différents.
  const sansConclusion = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['2'], 's-puissance-2': ['3'] }).e;
  assert.equal(sansConclusion.diagnostics[0].conclusion, 'indeterminee');
  const ecartee = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['1'], 's-puissance-2': ['0'] }).e;
  assert.equal(ecartee.diagnostics[0].conclusion, 'ecartee');
});

test('M1 : erreur inconnue → on reprend la méthode pas à pas (raisonnement, guidage) → l’élève refait la question ; aucune cause inventée', () => {
  // Retour du propriétaire (23 décembre 2026) : quand l'élève bloque, on reprend avec lui la méthode du cours, une étape
  // à la fois, chaque étape expliquée (avec son pourquoi), puis il refait lui-même la question.
  const { e } = parcourir(S, { 'q-i4': ['7'], 'r-i4': ['0'] });
  const i = posees(e).indexOf('q-i4');
  assert.deepEqual(posees(e).slice(i, i + 4), ['q-i4', 'r-i4', 'g-i4-produit', 'q-i4']);
  assert.ok(e.fil.some((x) => x.kind === 'question' && x.id === 'q-i4' && x.reprise), 'la question du départ est reposée');
  assert.ok(e.fil.some((x) => x.kind === 'retour' && x.id === 'r-i4' && x.texte === question('r-i4').retourJuste), 'étape expliquée aussitôt');
  assert.match(question('r-i4').retourJuste, /Pourquoi/);
  assert.ok(e.fil.some((x) => x.kind === 'retour' && x.id === 'g-i4-produit' && x.texte === question('g-i4-produit').retourJuste));
  assert.ok(textes(e).includes(PHRASE_REPRENDRE) && textes(e).includes(PHRASE_A_TOI));
  assert.equal(e.diagnostics[0].hypotheses.length, 0, 'aucune cause attribuée');
  assert.deepEqual(Object.keys(e.indices), [], 'aucun indice inventé');
  assert.deepEqual(erreursDeLaSeance(S, e).map((x) => x.code), ['seance-maths-complexes-i.q-i4'], 'erreur notée sans cause');
  assert.ok(!preuvesDeLaSeance(S, e).some((x) => x.itemId?.includes('.r-') || x.itemId?.includes('.g-')), 'les étapes guidées ne sont pas des preuves');
  // Étape ratée : le pourquoi de la réponse choisie, puis l'étape expliquée.
  const rate = parcourir(S, { 'q-i4': ['7'], 'r-i4': ['1'], 's-puissance-1': ['1'], 's-puissance-2': ['0'] }).e;
  const retourR = rate.fil.find((x) => x.kind === 'retour' && x.id === 'r-i4') as { texte: string };
  assert.ok(retourR.texte.startsWith('Une puissance n’est pas une multiplication'), retourR.texte);
  // Le raisonnement désigne une piste connue : elle est VÉRIFIÉE avant d'être retenue.
  const piste = parcourir(S, { 'q-i4': ['7'], 'r-i4': ['1'], 's-puissance-1': ['0'], 's-puissance-2': ['1'] }).e;
  assert.deepEqual(piste.diagnostics[0].hypotheses, ['puissance-produit']);
  assert.deepEqual(poseesEn(piste, 'sonde'), ['s-puissance-1', 's-puissance-2']);
  assert.equal(statut(piste.indices['puissance-produit']), 'confirmee');
  assert.deepEqual(poseesEn(piste, 'transfert'), ['t-puissance-4']);
  // Raisonnement faux sans piste connue, puis question du départ encore ratée : correction complète, puis un autre cas.
  const autre = parcourir(S, { 'q-i4': ['7', '7'], 'r-i4': ['2'], 'g-i4-produit': ['1'], 't-puissance-4': ['3'] }).e;
  assert.equal(autre.diagnostics[0].conclusion, 'non-reconnue');
  const dernier = autre.diagnostics[autre.diagnostics.length - 1];
  assert.equal(dernier.accompagnement, 'echoue');
  assert.ok(autre.fil.some((x) => x.kind === 'retour' && x.id === 'q-i4' && x.correction), 'correction complète après le second essai');
});

test('M2 : « Je ne sais pas » n’est ni une réussite ni une erreur ; prérequis, démarche, question reposée (avec aide)', () => {
  const { e } = parcourir(S, {}, { extra: sur('q-i4', { t: 'ne-sait-pas' }) });
  assert.ok(e.fil.some((x) => x.kind === 'ne-sait-pas' && x.id === 'q-i4'));
  assert.equal(e.diagnostics.length, 0, 'aucune erreur, aucun diagnostic');
  assert.deepEqual(Object.keys(e.indices), []);
  assert.deepEqual(erreursDeLaSeance(S, e), []);
  const i = posees(e).indexOf('q-i4');
  assert.deepEqual(posees(e).slice(i, i + 3), ['q-i4', 'p-i2', 'q-i4'], 'base vérifiée, puis question reposée');
  assert.ok(e.fil.some((x) => x.kind === 'explication' && x.guidee === 'q-i4'), 'base acquise : démarche guidée');
  assert.ok(e.fil.some((x) => x.kind === 'question' && x.id === 'q-i4' && x.reprise));
  const p = preuvesDeLaSeance(S, e).find((x) => x.itemId === 'seance-maths-complexes-i.q-i4')!;
  assert.equal(p.outcome, 'success');
  assert.equal(p.independent, false, 'réussie après aide : jamais « sans aide »');
  assert.ok(!preuvesDeLaSeance(S, e).some((x) => x.itemId?.includes('.p-')), 'le prérequis n’est pas une preuve');
  const b = bilanDeLaSeance(S, e);
  assert.deepEqual(b.neSaitPas, ['q-i4']);
  assert.ok(b.apresIndice.includes('q-i4') && !b.autonomes.includes('q-i4'));
  // Base absente : elle est réexpliquée (explication du prérequis), puis la question est reposée.
  const base = parcourir(S, { 'p-i2': ['1'] }, { extra: sur('q-i4', { t: 'ne-sait-pas' }) }).e;
  const k = base.fil.findIndex((x) => x.kind === 'question' && x.id === 'p-i2');
  assert.ok(base.fil.slice(k).some((x) => x.kind === 'explication' && x.id === 'e-i'));
  assert.equal(base.diagnostics.length, 0, 'un prérequis manqué n’est pas une erreur diagnostiquée');
  // Encore « Je ne sais pas » à la question reposée : la démarche est montrée, rien n'est compté.
  const deux = parcourir(S, {}, { extra: (e) => sur('q-i4', { t: 'ne-sait-pas' })(e) ?? sur('q-i4', { t: 'ne-sait-pas' }, { reprise: true })(e) }).e;
  assert.ok(!preuvesDeLaSeance(S, deux).some((x) => x.itemId === 'seance-maths-complexes-i.q-i4'), 'aucune preuve, ni réussite ni échec');
  assert.equal(deux.diagnostics.length, 0);
  // Sur une question de vérification : observation neutre, aucun indice pour ou contre.
  const sonde = parcourir(S, { 'q-i4': ['4i'], 's-puissance-2': ['1'] }, { extra: sur('s-puissance-1', { t: 'ne-sait-pas' }) }).e;
  const h = sonde.indices['puissance-produit'];
  assert.deepEqual([...h.pour].sort(), ['q-i4', 's-puissance-2']);
  assert.deepEqual(h.contre, []);
  assert.ok(h.historique!.some((o) => o.questionId === 's-puissance-1' && o.sens === 'sans-reponse'));
});

test('M3 : réussite avec indice → nouveau cas sans indice, autre situation ; preuve de plus, jamais une maîtrise', () => {
  let refus = 0;
  const { e } = parcourir(S, {}, {
    extra: (x) => {
      if (x.courant.kind === 'question' && x.courant.role === 'autonomie' && !x.courant.repondu) {
        assert.throws(() => appliquer(S, x, { t: 'aide', at: 0 }), ActionRefusee, 'pas d’indice sur le nouveau cas');
        assert.ok(!actionsPossibles(S, x).includes('aide'));
        refus++;
      }
      return sur('q-i4', { t: 'aide' })(x);
    },
  });
  assert.equal(refus, 1);
  assert.deepEqual(poseesEn(e, 'autonomie'), ['t-puissance-4']);
  assert.notDeepEqual(question('t-puissance-4').evaluation!.situation, question('q-i4').evaluation!.situation, 'situation suffisamment différente');
  assert.ok(textes(e).some((t) => t.startsWith('Réussi avec de l’aide')));
  const preuves = preuvesDeLaSeance(S, e);
  assert.equal(preuves.find((x) => x.itemId === 'seance-maths-complexes-i.q-i4')!.independent, false);
  const auto = preuves.find((x) => x.itemId === 'seance-maths-complexes-i.t-puissance-4')!;
  assert.ok(auto.outcome === 'success' && auto.independent, 'la réussite seule compte comme preuve autonome');
  assert.ok(textes(e).some((t) => t.includes('il faudra encore le réussir un autre jour')));
  const o0 = chapterGuide('maths', 'complexes')!.objectives.find((o) => o.id === 'maths.complexes.o0')!;
  assert.notEqual(evaluateObjective(o0, 'maths', [activite(e, T0)]).state, 'mastered', 'une réussite immédiate n’est pas une maîtrise');
  // Sans indice demandé : pas de question d'autonomie ajoutée.
  assert.deepEqual(poseesEn(parcourir(S).e, 'autonomie'), []);
});

test('D2 : une réussite sur un nouveau cas compte dans le suivi, sans effacer la difficulté ; historique conservé', () => {
  const { e } = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'] });
  // La cause reste confirmée ; la difficulté est « en cours de résolution ».
  assert.equal(statut(e.indices['puissance-produit']), 'confirmee');
  const d = bilanDeLaSeance(S, e).difficultes.find((x) => x.hypothese === 'puissance-produit')!;
  assert.equal(d.etat, 'en-cours-de-resolution');
  assert.ok(textes(e).some((t) => t.includes('Une seule réussite ne l’efface pas')));
  // Historique complet des observations, dans l'ordre.
  assert.deepEqual(e.indices['puissance-produit'].historique!.map((o) => `${o.questionId}:${o.sens}`), ['q-i4:pour', 's-puissance-1:pour', 's-puissance-2:pour', 't-puissance-4:reussite']);
  // Suivi existant (tracking) : l'erreur est datée à son observation, la réussite qui suit compte → « en voie de correction »,
  // jamais « corrigée » le jour même (règle inchangée : 2 réussites sur 2 jours).
  const j1 = activite(e, T0, 'j1');
  const err = j1.errors.find((x) => x.code === `${CATALOGUE}maths.complexes.puissance-produit`)!;
  const t4 = j1.evidence.find((x) => x.itemId === 'seance-maths-complexes-i.t-puissance-4')!;
  assert.ok(err.at! < t4.at, 'erreur datée avant la réussite du nouveau cas');
  const suivi = (acts: Activity[]) => diagnostiquerErreurs(acts, 'maths').erreurs.find((x) => x.erreur.id === 'maths.complexes.puissance-produit')!;
  assert.equal(suivi([j1]).correction.etat, 'en-voie-de-correction');
  assert.ok(suivi([j1]).correction.reussitesDepuis >= 1);
  // L'historique d'un jour précédent est conservé : une nouvelle séance n'efface pas la première occurrence.
  const j0 = activite(parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'], 't-puissance-4': ['1'], 't-puissance-3': ['0'] }, { t0: T0 - 3 * DAY }).e, T0 - 3 * DAY, 'j0');
  const deux = suivi([j0, j1]);
  assert.equal(deux.activites, 2);
  assert.ok(deux.premiere < T0 - 2 * DAY, 'première occurrence gardée');
  assert.notEqual(deux.correction.etat, 'corrigee');
  // Une activité ancienne sans date d'erreur garde le comportement d'avant (datée à la fin de l'activité).
  const ancienne = { ...j1, id: 'old', errors: j1.errors.map(({ at: _at, ...x }) => x) };
  assert.equal(suivi([ancienne]).correction.etat, 'active');
});

test('D3 : le bilan distingue sans aide, après un indice, corrigées ensuite, fausses, redemandées, « Je ne sais pas »', () => {
  const reponses = {
    'q-i2': ['i^^', '-1'],
    'q-3i-carre': ['9'], 's-i-carre-3': ['0'], 's-i-carre-2': ['4'], 't-i-carre': ['1'],
    'q-equation': ['5'], 'r-equation': ['3'], 't-equation-2': ['3'],
  };
  const extra = (e: EtatSeance) => sur('q-pourquoi', { t: 'ne-sait-pas' })(e) ?? sur('q-i4', { t: 'aide' })(e);
  const { e } = parcourir(S, reponses, { extra });
  const b = bilanDeLaSeance(S, e);
  assert.ok(b.apresIndice.includes('q-i4') && b.apresIndice.includes('q-pourquoi'));
  assert.ok(!b.autonomes.includes('q-i4') && !b.autonomes.includes('q-pourquoi'), 'après un indice : jamais « du premier coup »');
  assert.ok(b.corrigees.includes('q-3i-carre'), 'fausse puis réussie sur un nouveau cas');
  assert.ok(b.fausses.includes('q-equation'));
  assert.ok(b.autonomes.includes('q-i2'), 'saisie illisible redemandée, puis juste : non comptée comme une erreur');
  assert.deepEqual(b.redemandees, [{ questionId: 'q-i2', fois: 1 }]);
  assert.deepEqual(b.neSaitPas, ['q-pourquoi']);
  assert.equal(b.autonomes.length + b.apresIndice.length + b.corrigees.length + b.fausses.length, b.total);
  assert.equal(new Set([...b.autonomes, ...b.apresIndice, ...b.corrigees, ...b.fausses]).size, b.total, 'chaque réponse dans une seule catégorie');
  // Résultat écrit dans le journal : seules les réponses justes sans aide comptent.
  const r = resultatDeLaSeance(S, e);
  assert.equal(r.correct, b.autonomes.length);
  assert.equal(r.score, Math.round((b.autonomes.length / b.total) * 100));
  const ligne = r.answers.find((x) => x.prompt === question('q-i4').enonce)!;
  assert.ok(!ligne.correct && ligne.answer.endsWith('(après un indice)'));
});

test('diversité réelle : nouveaux cas et transferts changent de situation ; aucune maîtrise sur des cas répétés', () => {
  // Les nouveaux cas posés dans une séance difficile sont tous dans des situations distinctes de leur question d'origine.
  const { e } = parcourir(S, { 'q-i4': ['7'], 'r-i4': ['0'], 'q-im-3-4i': ['-4i'], 's-im-3': ['1'], 's-im-2': ['1'] }, { extra: sur('q-i5', { t: 'ne-sait-pas' }) });
  for (const x of e.fil) {
    if (x.kind !== 'question' || !['nouveau-cas', 'autonomie'].includes(x.role)) continue;
    const r = e.reponses[x.id];
    assert.ok(r?.origine, x.id);
    assert.notDeepEqual(question(x.id).evaluation!.situation, question(r.origine!).evaluation!.situation, x.id);
  }
  // Trois séances parfaites le même jour : pas de maîtrise (il faut deux jours).
  const meme = [0, 1, 2].map((k) => activite(parcourir(S, {}, { t0: T0 + k * 3_600_000 }).e, T0 + k * 3_600_000, `m${k}`));
  const o0 = chapterGuide('maths', 'complexes')!.objectives.find((o) => o.id === 'maths.complexes.o0')!;
  assert.notEqual(evaluateObjective(o0, 'maths', meme).state, 'mastered');
});

// ─── Ordre : réponse fausse → question de diagnostic → analyse → correction → explication → nouveau cas ──────────

/**
 * Pour chaque question du parcours ratée : aucune correction (ni la sienne, ni celle d'une question de diagnostic)
 * avant la fin des questions de diagnostic ; la correction arrive ensuite, avant toute explication ou nouveau cas.
 */
function verifierOrdre(e: EtatSeance) {
  for (const d of e.diagnostics) {
    const debut = e.fil.findIndex((x) => x.kind === 'reponse' && x.id === d.questionId && x.verdict === 'faux');
    const corr = e.fil.findIndex((x, j) => j > debut && x.kind === 'retour' && x.id === d.questionId && x.correction);
    // Erreur inconnue reprise pas à pas : l'élève refait la question ; la correction ne vient que s'il se trompe encore.
    if (d.raisonnement && corr < 0) {
      assert.ok(e.fil.some((x, j) => j > debut && x.kind === 'question' && x.id === d.questionId && x.reprise), `${d.questionId} : question reposée après les étapes`);
      continue;
    }
    assert.ok(debut >= 0 && corr > debut, `${d.questionId} : correction montrée après la réponse`);
    const entre = e.fil.slice(debut + 1, corr);
    for (const x of entre) {
      if (x.kind === 'question') assert.ok(['sonde', 'raisonnement'].includes(x.role) || (x.id === d.questionId && x.reprise), `${d.questionId} : seules des questions de diagnostic avant la correction (${x.id})`);
      // Seule explication permise avant la correction : le rappel du cours (« on clarifie d'abord, puis on questionne »).
      if (x.kind === 'explication') assert.ok(x.rappel && x.approche === 0, `${d.questionId} : pas d'explication avant la correction, sauf le rappel du cours`);
      // Les étapes guidées (raisonnement, guidage) sont expliquées aussitôt : elles montrent la méthode, pas le résultat.
      const etape = ['raisonnement', 'guidage'].includes(question(x.kind === 'retour' ? x.id : '')?.appui ?? '');
      if (x.kind === 'retour' && !etape) assert.ok([PHRASE_PAS_ATTENDUE, PHRASE_REPONSE_NOTEE].includes(x.texte) || (x.id === d.questionId && x.texte.startsWith(PHRASE_PAS_ATTENDUE)), `${d.questionId} : aucune solution avant la correction (« ${x.texte} »)`);
    }
    // Pas de retard inutile : juste après la dernière question de diagnostic, rien d'autre ne s'intercale qu'une réponse et du texte.
    const derniere = Math.max(debut, ...entre.map((x, j) => (x.kind === 'question' ? debut + 1 + j : -1)));
    assert.ok(e.fil.slice(derniere + 1, corr).every((x) => x.kind !== 'question' && x.kind !== 'explication' && x.kind !== 'exemple'));
  }
}

test('ordre : la réponse fausse est signalée sans solution ; la correction vient après les questions de diagnostic', () => {
  // Erreur inconnue : question de raisonnement AVANT toute correction.
  const inconnue = parcourir(S, { 'q-i4': ['7'], 'r-i4': ['1'], 's-puissance-1': ['0'], 's-puissance-2': ['1'] }).e;
  const k = inconnue.fil.findIndex((x) => x.kind === 'reponse' && x.id === 'q-i4');
  assert.deepEqual(inconnue.fil[k + 1], { kind: 'retour', id: 'q-i4', texte: PHRASE_PAS_ATTENDUE, ton: 'faux' });
  assert.ok(!inconnue.fil.some((x) => x.kind === 'retour' && x.id === 'q-i4' && x.texte === question('q-i4').retourFaux && !x.correction), 'la solution n’est jamais montrée d’office');
  verifierOrdre(inconnue);
  // Le diagnostic utilise la réponse initiale ET l'explication de l'élève (puis les vérifications).
  assert.deepEqual(inconnue.indices['puissance-produit'].historique!.map((o) => `${o.questionId}:${o.role}:${o.sens}`), [
    'r-i4:raisonnement:pour', 's-puissance-1:sonde:pour', 's-puissance-2:sonde:pour', 't-puissance-4:transfert:reussite',
  ]);
  assert.equal(inconnue.diagnostics[0].questionId, 'q-i4');
  // Erreur connue : les vérifications avant la correction ; les vérifications ratées sont corrigées ensuite.
  const connue = parcourir(S, { 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'] }).e;
  verifierOrdre(connue);
  const corrections = connue.fil.filter((x) => x.kind === 'retour' && x.correction).map((x) => (x as { id: string }).id);
  assert.deepEqual(corrections, ['q-i4', 's-puissance-1', 's-puissance-2']);
  // Ordre complet : correction → explication ciblée → nouveau cas.
  const c = connue.fil.findIndex((x) => x.kind === 'retour' && x.correction);
  const x = connue.fil.findIndex((y) => y.kind === 'explication' && y.ciblee);
  const t = connue.fil.findIndex((y) => y.kind === 'question' && y.role === 'transfert');
  assert.ok(c < x && x < t);
  // Une réponse JUSTE reçoit son retour tout de suite, comme avant.
  const juste = parcourir(S).e;
  assert.ok(juste.fil.some((y) => y.kind === 'retour' && y.id === 'q-i4' && y.texte === question('q-i4').retourJuste));
});

test('ordre : « Je ne sais pas » à la question de raisonnement n’est pas une erreur de plus ; la correction suit aussitôt', () => {
  const { e } = parcourir(S, { 'q-i4': ['7'] }, { extra: sur('r-i4', { t: 'ne-sait-pas' }) });
  verifierOrdre(e);
  assert.equal(e.diagnostics.length, 1, 'aucun diagnostic de plus');
  assert.deepEqual(erreursDeLaSeance(S, e).map((x) => x.code), ['seance-maths-complexes-i.q-i4'], 'une seule erreur : la réponse initiale');
  assert.deepEqual(Object.keys(e.indices), []);
  assert.equal(e.diagnostics[0].conclusion, 'non-reconnue');
  assert.ok(e.fil.some((x) => x.kind === 'retour' && x.id === 'r-i4' && x.texte === question('r-i4').retourFaux), 'l’étape est montrée, expliquée');
  assert.ok(e.fil.some((x) => x.kind === 'question' && x.id === 'q-i4' && x.reprise), 'on continue ensemble, puis la question est reposée');
  // « Je ne sais pas » à une vérification : la correction attend la fin des vérifications.
  const sonde = parcourir(S, { 'q-i4': ['4i'], 's-puissance-2': ['1'] }, { extra: sur('s-puissance-1', { t: 'ne-sait-pas' }) }).e;
  verifierOrdre(sonde);
});

test('ordre : vérifié sur des parcours variés (aide, « Je ne sais pas », erreurs connues et inconnues, transferts ratés)', () => {
  const cas: [Record<string, string[]>, ((e: EtatSeance) => Omit<Action, 'at'> | null)?][] = [
    [{ 'q-i4': ['-1'], 's-signe-1': ['-1'], 's-signe-2': ['-10'], 's-cycle-3': ['1'], 's-cycle-2': ['1'] }],
    [{ 'q-i4': ['-1'], 's-signe-1': ['1'], 's-cycle-3': ['0'] }],
    [{ 'q-im-3-4i': ['-4i'], 's-im-3': ['1'], 's-im-2': ['2'], 'q-equation': ['5'], 'r-equation': ['3'], 't-equation-2': ['3'] }],
    [{ 'q-re-2i-7': ['2'], 's-ordre-1': ['0'], 's-ordre-2': ['0'], 'q-i4': ['4i'], 's-puissance-1': ['0'], 's-puissance-2': ['1'], 't-puissance-4': ['1'], 't-puissance-3': ['0'] }],
    [{ 'q-3i-carre': ['9'], 's-i-carre-3': ['0'], 's-i-carre-2': ['4'], 'q-i4': ['4i'] }, (e) => sur('q-pourquoi', { t: 'ne-sait-pas' })(e) ?? sur('q-i4', { t: 'aide' })(e)],
  ];
  for (const [reponses, extra] of cas) {
    const { e } = parcourir(S, reponses, { extra });
    verifierOrdre(e);
    // Réussites aidées et autonomes toujours distinguées.
    const b = bilanDeLaSeance(S, e);
    for (const id of b.apresIndice) assert.equal(e.reponses[id].aide, true);
    for (const id of b.autonomes) assert.ok(!e.reponses[id].aide);
  }
});

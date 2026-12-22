import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLesson } from '@/content';
import { chapterGuide } from '@/content/objectives';
import { CATALOGUE_ERREURS } from '@/content/parcours/catalogueErreurs';
import { findSubChapter } from '@/content/referentiel';
import { liensDe } from '@/content/referentiel/correspondances';
import { analyser } from '@/math/parse';
import { SEANCES_E } from '@/content/seances/phaseE';
import { evaluerSousChapitres } from '@/tracking/sousChapitres';
import type { Activity } from '@/tracking/types';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from './journal';
import { appliquer, demarrer } from './moteur';
import type { Action, EtatSeance, Motif, Question, Seance } from './types';

/**
 * Contrôles communs à TOUTES les séances de la phase E (complétion des 94 sous-chapitres). Les contrôles de forme
 * (validation, allègement, gabarit du type de savoir) sont déjà faits pour toutes les séances par formats.test.ts ;
 * ici, on vérifie ce qui fait d'une séance un vrai parcours d'apprentissage dans MHÉVORA :
 * - un acquis est possible : au moins 2 / 2 / 3 éléments distincts par niveau, et 2 situations en application ;
 * - chaque question évaluée est reliée au sous-chapitre (cartographie) et à un objectif du chapitre ;
 * - le vrai moteur : parcours juste, chaque erreur mène à sa sonde, son explication et un nouveau cas ;
 * - deux passages espacés de trois jours (le second avec les variantes) établissent l'acquis ; refaire les mêmes
 *   questions n'établit rien.
 * Les calculs eux-mêmes sont recalculés par les tests de chapitre (arithmetique.test.ts, …).
 */

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 9).getTime();
let seq = 0;

function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  if (f.kind === 'vrai-faux') return f.bonne ? 'vrai' : 'faux';
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  return f.attendu;
}
/** Une réponse qui correspond au motif (réponse fausse prévue par un diagnostic ou une sonde). */
function motif(q: Question, m: Motif): string {
  if ('choix' in m) return String(m.choix);
  if ('valeur' in m) return m.valeur;
  if ('vf' in m) return m.vf ? 'vrai' : 'faux';
  const f = q.format;
  if ('avant' in m && f.kind === 'ordre') {
    // Ordre juste, sauf l'étape « avant » placée juste avant l'étape « apres ».
    const reste = f.etapes.map((_, k) => k).filter((k) => k !== m.avant);
    reste.splice(reste.indexOf(m.apres), 0, m.avant);
    return JSON.stringify(reste);
  }
  if ('element' in m && f.kind === 'classement') return JSON.stringify(f.attendu.map((c, k) => (k === m.element ? m.categorie : c)));
  throw new Error(`${q.id} : motif non pris en charge`);
}

function passage(S: Seance, at: number, prev: Activity[], valeurs: Record<string, string> = {}): { e: EtatSeance; a: Activity } {
  const Q = (id: string) => S.questions.find((q) => q.id === id)!;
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
  assert.equal(e.courant.kind, 'fin', `${S.id} : séance terminée`);
  const conf = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
  return {
    e,
    a: {
      id: `e${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(S), subjectId: 'maths', chapterId: S.chapterId, notions: S.notions, title: S.titre,
      startedAt: at, endedAt: t, activeMs: t - at, status: 'completed', classification: conf,
      evidence: preuvesDeLaSeance(S, e), errors: erreursDeLaSeance(S, e), result: resultatDeLaSeance(S, e), updatedAt: t,
    },
  };
}
const posees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'question').map((x) => (x as { id: string }).id);
const montrees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'explication').map((x) => (x as { id: string }).id);
const evaluees = (S: Seance) => S.questions.filter((q) => q.evaluation && !q.retiree);

test('phase E : séances provisoires, sous-chapitres connus, identifiants uniques', () => {
  assert.ok(SEANCES_E.length > 0);
  for (const S of SEANCES_E) {
    assert.equal(S.review, 'pending', `${S.id} : à relire par un enseignant`);
    assert.equal(S.subjectId, 'maths');
    const sc = findSubChapter(S.sousChapitre);
    assert.ok(sc && sc.chapterId === S.chapterId, `${S.id} : sous-chapitre`);
  }
});

test('phase E : un acquis est possible (2 / 2 / 3 éléments distincts, 2 situations en application)', () => {
  for (const S of SEANCES_E) {
    const par = (n: string) => evaluees(S).filter((q) => q.evaluation!.niveau === n);
    assert.ok(par('connaissance').length >= 2, `${S.id} : connaissance`);
    assert.ok(par('comprehension').length >= 2, `${S.id} : compréhension`);
    assert.ok(par('application').length >= 3, `${S.id} : application`);
    assert.ok(new Set(par('application').map((q) => JSON.stringify(q.evaluation!.situation))).size >= 2, `${S.id} : situations`);
    // Chaque question du parcours a une variante : un 2ᵉ passage ne repose jamais une question déjà vue.
    for (const d of S.deroule.filter((x) => x.kind === 'question')) assert.ok(S.variantes?.[d.id]?.length, `${S.id} : ${d.id} sans variante`);
  }
});

test('phase E : chaque question évaluée est reliée au sous-chapitre et à un objectif du chapitre', () => {
  for (const S of SEANCES_E) {
    const guide = chapterGuide('maths', S.chapterId);
    assert.ok(guide, `${S.id} : guide du chapitre`);
    const items = new Set(guide!.objectives.flatMap((o) => o.items ?? []));
    for (const q of evaluees(S)) {
      assert.ok(liensDe(`tache:${S.id}.${q.id}`).some((l) => l.sousChapitre === S.sousChapitre && l.nature === 'directe'), `${S.id}.${q.id} : cartographie`);
      assert.ok(items.has(`${S.id}.${q.id}`), `${S.id}.${q.id} : objectif`);
    }
    for (const o of guide!.objectives.filter((x) => x.lesson)) {
      const lecon = getLesson(o.lesson!.id);
      const parties = lecon?.blocks.filter((b) => b.type === 'section').length ?? 0;
      assert.ok(o.lesson!.section >= 0 && o.lesson!.section < parties, `${o.id} : partie de cours ${o.lesson!.section} (0 = première)`);
    }
  }
});

test('phase E : chaque hypothèse vise une erreur du catalogue détectée par cette séance', () => {
  for (const S of SEANCES_E)
    for (const h of S.hypotheses) {
      const e = CATALOGUE_ERREURS.find((x) => x.id === h.erreurId);
      assert.ok(e, `${S.id} : ${h.erreurId}`);
      assert.ok(e!.detection.some((d) => d.kind === 'seance' && d.seanceId === S.id), `${h.erreurId} : détection par ${S.id}`);
    }
});

test('phase E (moteur) : parcours juste ; chaque erreur mène à sa sonde, son explication et un nouveau cas', () => {
  for (const S of SEANCES_E) {
    const juste = passage(S, T0, []);
    assert.deepEqual(posees(juste.e), S.deroule.filter((x) => x.kind === 'question').map((x) => x.id), S.id);
    for (const h of S.hypotheses) {
      // Première question du parcours qui diagnostique l'hypothèse ; la sonde reçoit la réponse qu'elle attend.
      const q = S.deroule.map((d) => S.questions.find((x) => x.id === d.id)!).find((x) => x?.diagnostics?.some((d) => d.hypotheses.includes(h.id)));
      assert.ok(q, `${S.id} : ${h.id} n'est déclenchée par aucune question du parcours`);
      const declencheur = q!.diagnostics!.find((d) => d.hypotheses.includes(h.id))!;
      const valeurs: Record<string, string> = { [q!.id]: motif(q!, declencheur.si) };
      for (const s of h.sondes) {
        const sq = S.questions.find((x) => x.id === s)!;
        valeurs[s] = motif(sq, sq.sonde!.pour[0]);
      }
      const p = passage(S, T0, [], valeurs);
      assert.ok(h.sondes.every((s) => posees(p.e).includes(s)), `${S.id} : sonde de ${h.id}`);
      assert.ok(montrees(p.e).includes(h.explication), `${S.id} : explication ${h.explication}`);
      assert.ok(h.transferts.some((t) => posees(p.e).includes(t)), `${S.id} : nouveau cas après ${h.id}`);
      assert.ok(p.a.errors.some((x) => x.code.endsWith(h.erreurId.split('.').pop()!)), `${S.id} : ${h.erreurId} relevée`);
      assert.ok(!p.a.evidence.some((x) => S.questions.find((y) => `${S.id}.${y.id}` === x.itemId)?.sonde), 'une sonde n’est jamais une preuve');
    }
  }
});

test('phase E (moteur) : 2ᵉ passage = variantes ; acquis établi sur deux jours ; répéter n’établit rien', () => {
  for (const S of SEANCES_E) {
    const p1 = passage(S, T0, []);
    const p2 = passage(S, T0 + 3 * DAY, [p1.a]);
    const q2 = posees(p2.e);
    for (const [q, [v]] of Object.entries(S.variantes!)) {
      assert.ok(q2.includes(v), `${S.id} : variante ${v} posée`);
      assert.ok(!q2.includes(q), `${S.id} : ${q} n’est pas reposée`);
    }
    const etat = (acts: Activity[]) => evaluerSousChapitres(acts, 'maths').etats.find((x) => x.key === S.sousChapitre)!;
    assert.notEqual(etat([p1.a]).etat, 'mastered', S.id);
    assert.equal(etat([p1.a, p2.a]).etat, 'mastered', S.id);
    assert.equal(etat([p1.a, p2.a]).maitrise!.statut, 'etabli', S.id);
    assert.notEqual(etat([p1.a, passage(S, T0 + 3 * DAY, []).a]).maitrise!.statut, 'etabli', S.id);
  }
});


test('phase E : chaque formule $…$ des textes affichés est lisible par l’analyseur mathématique', () => {
  const textes = (s: (typeof SEANCES_E)[number]): string[] => [
    ...(s.contextes ?? []).map((c) => c.texte),
    ...s.explications.flatMap((e) => [...e.approches.map((a) => a.texte), e.exemple?.enonce ?? '', ...(e.exemple?.etapes ?? [])]),
    ...s.questions.flatMap((q) => [q.enonce, q.retourJuste, q.retourFaux, q.aide ?? '', ...(q.format.kind === 'choix' ? q.format.choix : [])]),
  ];
  for (const s of SEANCES_E)
    for (const t of textes(s))
      for (const m of t.matchAll(/\$([^$]+)\$/g)) assert.deepEqual(analyser(m[1]).erreurs, [], `${s.id} : « ${m[1]} »`);
});

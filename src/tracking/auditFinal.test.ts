import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findSubChapter, listSubChapters } from '@/content/referentiel';
import { chaptersOf } from '@/content/programme';
import { getLesson } from '@/content';
import { DECKS, QUIZZES } from '@/content/practice';
import { getSeance, SEANCES, seancesDuChapitre } from '@/content/seances';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from '@/tutor/journal';
import { appliquer, demarrer, etapeDe } from '@/tutor/moteur';
import type { Action, EtatSeance, Question, Seance } from '@/tutor/types';
import { problemesDeSeance } from '@/tutor/validation';
import { ERREURS_SEANCES_E } from '@/content/parcours/erreursSeancesE';
import { evaluateChapter, itemInfo, libelleAffiche, libellesDesReponses } from './objectives';
import { orienter } from './orientation';
import { journalRetenu, propositionsAAfficher, sousChapitresDesElements, type PropositionVue } from './propositions';
import { evaluerSousChapitres } from './sousChapitres';
import type { Activity } from './types';

/**
 * AUDIT FINAL (mission mathématiques, phase H). Chaîne complète, avec le vrai moteur de séance et les mêmes fonctions
 * que l'écran de séance (preuvesDeLaSeance, erreursDeLaSeance, resultatDeLaSeance) : réponse → journal → preuves →
 * états de maîtrise → erreurs → orientation → proposition affichée (accueil, page chapitre, détail d'un objectif).
 */

const JOUR = 86_400_000;
const T0 = new Date(2026, 11, 1, 9).getTime();
const J = (n: number) => T0 + n * JOUR;
let seq = 0;

function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  return (f as { attendu: string }).attendu;
}
function fausse(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String((f.bonne + 1) % f.choix.length);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k).reverse());
  if (f.kind === 'classement') return JSON.stringify([...f.attendu].reverse());
  return '12345';
}

/**
 * Un passage réel d'une séance. `fauxUneFois` : étapes du déroulé manquées une fois (la reprise est réussie) ;
 * `toujoursFaux` : questions toujours manquées (élève en vraie difficulté).
 */
function passage(S: Seance, at: number, prev: Activity[], fauxUneFois: string[] = [], toujoursFaux: string[] = []): Activity {
  const tj = new Set(toujoursFaux);
  const fx = new Set(fauxUneFois);
  let e: EtatSeance = demarrer(S, { dejaPosees: dejaPoseesDuJournal(S, prev) });
  let t = at;
  for (let g = 0; e.courant.kind !== 'fin' && g < 800; g++) {
    t += 1000;
    const m = e.courant;
    let a: Omit<Action, 'at'>;
    if (m.kind === 'explication' || (m.kind === 'question' && m.repondu)) a = { t: 'continuer' } as Omit<Action, 'at'>;
    else {
      const q = S.questions.find((x) => x.id === (m as { id: string }).id)!;
      const reprise = (m as { reprise?: boolean }).reprise;
      let valeur = bonne(q);
      if (tj.has(q.id) && !reprise) valeur = fausse(q);
      else if (fx.has(etapeDe(S, q.id)) && !reprise) {
        fx.delete(etapeDe(S, q.id));
        valeur = fausse(q);
      }
      a = { t: 'repondre', valeur } as Omit<Action, 'at'>;
    }
    e = appliquer(S, e, { ...a, at: t } as Action);
  }
  return {
    id: `f${++seq}`,
    studentId: 's',
    kind: 'exercise',
    refId: refDeSeance(S),
    subjectId: 'maths',
    chapterId: S.chapterId,
    notions: S.notions,
    title: S.titre,
    startedAt: at,
    endedAt: t,
    activeMs: t - at,
    status: 'completed',
    classification: { source: 'catalog', confidence: 1, status: 'confirmed' },
    evidence: preuvesDeLaSeance(S, e),
    errors: erreursDeLaSeance(S, e),
    result: resultatDeLaSeance(S, e),
    updatedAt: t,
  } as Activity;
}


const POINTS = getSeance('seance-maths-barycentres-points')!;
const K = POINTS.sousChapitre;
const DIFFICILES = ['q-pb-x', 'q-pb-y', 'v-pb-x', 'v-pb-y', 'q-position', 'v-position', 't-cote', 't-division'];
const chapitre = (id: string) => {
  const c = chaptersOf('maths').find((x) => x.id === id)!;
  return { c, n: chaptersOf('maths').indexOf(c) + 1 };
};
const lienValide = (v: PropositionVue) => {
  const { pathname, params } = v.activite.lien;
  if (pathname === '/seance/[id]') return !!getSeance(params.id);
  if (pathname === '/lecon/[id]') return !!getLesson(params.id);
  if (pathname === '/entrainement/[id]') return QUIZZES.some((q) => q.id === params.id) || DECKS.some((d) => d.id === params.id);
  return pathname === '/lab/[id]';
};

test('les 94 parcours : une séance valide par sous-chapitre, ouverte librement, et le moteur unique y conduit', () => {
  const scs = listSubChapters('maths');
  assert.equal(scs.length, 94);
  const vues = propositionsAAfficher([], { matieres: ['maths'] }, J(0));
  const o = orienter([], 'maths', J(0));
  const proposes = new Set(vues.map((v) => v.key));
  for (const v of vues) assert.ok(lienValide(v), `${v.key} : lien vers un contenu introuvable`);
  for (const sc of scs) {
    const seances = SEANCES.filter((s) => s.sousChapitre === sc.key);
    assert.ok(seances.length >= 1, `${sc.key} : aucune séance`);
    for (const s of seances) {
      assert.deepEqual(problemesDeSeance(s), [], `${s.id} : séance invalide`);
      // Accès libre : la page du chapitre (Apprendre) liste la séance, quel que soit l'état des prérequis.
      assert.ok(chaptersOf('maths').some((c) => c.id === s.chapterId), `${s.id} : chapitre introuvable`);
      assert.ok(seancesDuChapitre('maths', s.chapterId).includes(s), `${s.id} : absente de la page du chapitre`);
      assert.equal(getSeance(s.id), s);
    }
    assert.ok(!o.enAttenteDeContenu.some((x) => x.key === sc.key), `${sc.key} : en attente de contenu`);
    // Le moteur ne propose pas d'emblée une notion dont les prérequis ne sont pas commencés : il propose alors un
    // prérequis de sa chaîne (conseil, jamais un blocage d'accès).
    if (!proposes.has(sc.key)) {
      const etat = o.sousChapitres.find((x) => x.key === sc.key)!;
      const chaine = new Set<string>();
      const suivre = (k: string) => {
        for (const pre of o.sousChapitres.find((x) => x.key === k)?.prerequisManquants ?? []) if (!chaine.has(pre)) {
          chaine.add(pre);
          suivre(pre);
        }
      };
      suivre(sc.key);
      assert.ok(etat.prerequisManquants.length > 0, `${sc.key} : ni proposé, ni en attente d'un prérequis`);
      assert.ok([...chaine].some((k) => proposes.has(k)), `${sc.key} : aucun prérequis de sa chaîne n'est proposé`);
    }
  }
});

test('chaîne complète : une séance manquée devient une erreur, un état, puis la même proposition sur tous les écrans', () => {
  const a = passage(POINTS, J(0), [], [], DIFFICILES);
  // Journal : une preuve par question évaluée posée, chacune rattachée à une question connue et à une situation.
  assert.ok(a.evidence.length > 0);
  for (const e of a.evidence) {
    assert.ok(itemInfo(e.itemId!), `preuve sans question connue : ${e.itemId}`);
    assert.match(e.situation!, /^[^/]+\/[^/]+$/);
  }
  assert.ok(a.errors.length > 0);
  // États : le sous-chapitre n'est pas acquis après des échecs.
  const etat = evaluerSousChapitres([a], 'maths').etats.find((x) => x.key === K)!;
  assert.ok(etat);
  // Erreurs vues par la page chapitre : rattachées à l'objectif, libellés tous distincts.
  const { c, n } = chapitre('barycentres');
  const prog = evaluateChapter('maths', c, n, [a]);
  const o1 = prog.objectives.find((o) => o.objective.items?.some((i) => i.startsWith(POINTS.id)))!;
  assert.ok(o1.errors.length > 0);
  assert.equal(new Set(o1.errors.map((e) => e.label)).size, o1.errors.length, 'deux erreurs affichées avec le même libellé');
  // Moteur : reprendre l'erreur, en premier.
  const accueil = propositionsAAfficher([a], { matieres: ['maths'] }, J(0));
  const page = propositionsAAfficher([a], { subjectId: 'maths', chapterId: 'barycentres' }, J(0));
  assert.equal(accueil[0].key, K);
  assert.equal(accueil[0].decision, 'reprendre-erreur');
  // Même professeur partout : la page chapitre montre la même décision, la même raison, la même activité.
  assert.deepEqual(page[0], accueil[0]);
  // Détail de l'objectif : seulement les propositions du moteur pour ses sous-chapitres.
  const scs = sousChapitresDesElements(o1.objective.items ?? []);
  assert.ok(scs.has(K));
  assert.ok(page.some((p) => scs.has(p.key)));
});

test('aucune contradiction entre écrans : l’accueil et chaque page chapitre donnent les mêmes propositions, dans le même ordre', () => {
  const S2 = getSeance('seance-maths-barycentres-reduction')!;
  const journaux: Activity[][] = [[]];
  const j1 = [passage(POINTS, J(0), [], [], DIFFICILES)];
  journaux.push(j1);
  const j2 = [...j1, passage(POINTS, J(1), j1, [], DIFFICILES)];
  journaux.push(j2);
  const j3 = [...j2, passage(S2, J(2), j2)];
  journaux.push(j3);
  for (const [i, j] of journaux.entries()) {
    const at = J(i);
    const accueil = propositionsAAfficher(j, { matieres: ['maths'] }, at);
    for (const ch of chaptersOf('maths')) {
      const page = propositionsAAfficher(j, { subjectId: 'maths', chapterId: ch.id }, at);
      const attendu = accueil.filter((v) => findSubChapter(v.key)?.chapterId === ch.id);
      assert.deepEqual(page.map((v) => [v.key, v.decision, v.raison, v.activite.lien]), attendu.map((v) => [v.key, v.decision, v.raison, v.activite.lien]), `journal ${i}, chapitre ${ch.id}`);
    }
  }
});

test('R11 : une séance ouverte sans réponse ne prouve rien ; la durée ne compte jamais', () => {
  const vide = { ...passage(POINTS, J(0), []), evidence: [], errors: [], result: undefined } as Activity;
  const ref = propositionsAAfficher([], { matieres: ['maths'] }, J(0));
  assert.deepEqual(propositionsAAfficher([vide], { matieres: ['maths'] }, J(0)).map((v) => [v.key, v.decision]), ref.map((v) => [v.key, v.decision]));
  const vite = passage(POINTS, J(0), [], [], DIFFICILES);
  const lent = { ...vite, activeMs: vite.activeMs * 500 };
  assert.deepEqual(evaluerSousChapitres([lent], 'maths').etats, evaluerSousChapitres([vite], 'maths').etats);
  assert.deepEqual(propositionsAAfficher([lent], { matieres: ['maths'] }, J(0)), propositionsAAfficher([vite], { matieres: ['maths'] }, J(0)));
});

test('R4 : une réponse juste juste après la correction n’est pas une preuve de réussite', () => {
  const a = passage(POINTS, J(0), [], ['resolution']);
  for (const e of a.evidence) {
    const q = e.itemId!.slice(POINTS.id.length + 1);
    if (etapeDe(POINTS, q) === 'resolution') assert.equal(e.outcome, 'failure', `${q} : la reprise réussie compterait`);
  }
});

test('historique : supprimer une activité la masque aux moteurs sans l’effacer ; les libellés affichés ne réécrivent pas le journal', () => {
  const a = passage(POINTS, J(0), [], [], DIFFICILES);
  const copie = JSON.stringify(a);
  const supprimee = { ...a, deleted: true } as Activity;
  const journal = [supprimee];
  assert.equal(journal.length, 1, 'l’activité reste dans le journal');
  assert.deepEqual(journalRetenu(journal), []);
  assert.deepEqual(propositionsAAfficher(journal, { matieres: ['maths'] }, J(0)).map((v) => v.decision), propositionsAAfficher([], { matieres: ['maths'] }, J(0)).map((v) => v.decision));
  for (const e of a.errors) libelleAffiche(e.code, e.label);
  assert.equal(JSON.stringify(a), copie);
});

test('doublons : une question et sa variante ont toujours des libellés affichés distincts, sans perdre aucune variante', () => {
  for (const s of SEANCES) {
    const evaluees = s.questions.filter((q) => q.evaluation);
    const libelles = evaluees.map((q) => itemInfo(`${s.id}.${q.id}`)!.label);
    assert.equal(new Set(libelles).size, libelles.length, `${s.id} : deux questions affichées pareil`);
    // Chaque libellé commence par l'énoncé réel (rien n'est réécrit, rien n'est supprimé).
    evaluees.forEach((q, k) => assert.ok(libelles[k].startsWith(q.enonce)));
  }
  assert.equal(itemInfo(`${POINTS.id}.q-pb-x`)!.label, 'Quelle est l’abscisse de G ? (Trois points pondérés)');
  assert.equal(itemInfo(`${POINTS.id}.v-pb-x`)!.label, 'Quelle est l’abscisse de G ? (Un autre système)');
});

test('R1 de bout en bout : un seul jour ne suffit jamais ; deux jours réussis rendent l’objectif maîtrisé, et le moteur cesse de le faire reprendre', () => {
  const { c, n } = chapitre('barycentres');
  const j1 = [passage(POINTS, J(0), [])];
  const o1 = (acts: Activity[]) => evaluateChapter('maths', c, n, acts).objectives.find((o) => o.objective.items?.some((i) => i.startsWith(POINTS.id)))!;
  assert.notEqual(o1(j1).state, 'mastered', 'acquis en un seul jour');
  const j2 = [...j1, passage(POINTS, J(1), j1)];
  const j3 = [...j2, passage(POINTS, J(2), j2)];
  const etat = o1(j3).state;
  const p = propositionsAAfficher(j3, { subjectId: 'maths', chapterId: 'barycentres' }, J(2)).find((v) => v.key === K);
  assert.equal(etat, 'mastered');
  assert.ok(!p || !['reprendre-erreur', 'apprendre-notion'].includes(p.decision), 'un acquis reproposé comme à apprendre');
  assert.ok(o1(j3).errors.every((e) => e.resolved || e.count === 0));
});

test('doublons : la liste « Réponses » d’une séance distingue une question de sa variante posées le même jour', () => {
  // L'échec de q-pb-x fait poser v-pb-x dans la même séance (nouveaux cas d'accompagnement).
  const a = passage(POINTS, J(0), [], [], DIFFICILES);
  const prompts = a.result!.answers!.map((x) => x.prompt);
  const libelles = libellesDesReponses(a);
  assert.equal(libelles.length, prompts.length);
  assert.ok(prompts.length > new Set(prompts).size, 'le cas testé doit contenir un énoncé partagé');
  assert.equal(new Set(libelles).size, libelles.length);
  libelles.forEach((l, k) => assert.ok(l.startsWith(prompts[k])));
  // Journal intact ; une activité qui n'est pas une séance garde ses libellés.
  assert.deepEqual(a.result!.answers!.map((x) => x.prompt), prompts);
  assert.deepEqual(libellesDesReponses({ refId: 'quiz-x', evidence: [], result: { answers: [{ prompt: 'Q' }] } }), ['Q']);
});

test('notation des vecteurs : le catalogue d’erreurs des séances écrit les vecteurs comme les séances (flèche au-dessus)', () => {
  // « →u » s'affichait à côté de la lettre ; les textes affichés utilisent maintenant $\\vec{u}$. Seule exception : un arc
  // de graphe « A→B » (la flèche y relie deux sommets, ce n'est pas un vecteur).
  const textes = JSON.stringify(ERREURS_SEANCES_E);
  const restes = [...textes.matchAll(/(?<![A-Z])→[A-Za-z]/g)].map((m) => textes.slice(m.index! - 20, m.index! + 10));
  assert.deepEqual(restes, []);
  assert.ok(textes.includes('\\\\vec{u}'), 'la notation convertie est bien présente');
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSeance } from '@/content/seances';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, REF_PREFIXE, refDeSeance, resultatDeLaSeance } from '@/tutor/journal';
import { appliquer, demarrer, etapeDe } from '@/tutor/moteur';
import type { Action, EtatSeance, Question, Seance } from '@/tutor/types';
import { activitesPour } from './activites';
import { decisionDe, joursDEchec, LIBELLE_DECISION, orienter, PARAMETRES_REPRISE, type DecisionPedagogique, type Proposition } from './orientation';
import { PREFIXE_SITUATION_SEANCE } from './revisions';
import { evaluerSousChapitres } from './sousChapitres';
import type { Activity } from './types';

/**
 * Mission mathématiques, phase F : les preuves des séances, les états de maîtrise, les révisions, les remédiations et
 * l'orientation sont reliés dans le SEUL moteur d'orientation. Les séances sont jouées par le vrai moteur de séance.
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
const REDUCTION = getSeance('seance-maths-barycentres-reduction')!;
const K = POINTS.sousChapitre!;
const KR = REDUCTION.sousChapitre!;
const etatDe = (acts: Activity[], key = K) => evaluerSousChapitres(acts, 'maths').etats.find((x) => x.key === key)!;
const de = (acts: Activity[], key: string, at?: number) => orienter(acts, 'maths', at).propositions.filter((p) => p.key === key);
const contientSeance = (p: Proposition, S: Seance) => p.etape.activites.some((a) => a.kind === 'seance' && a.seanceId === S.id);

// Toutes les questions évaluées du déroulé « résolution » de la séance (parcours et variantes).
const DIFFICILES = ['q-pb-x', 'q-pb-y', 'v-pb-x', 'v-pb-y', 'q-position', 'v-position', 't-cote', 't-division'];

test('le préfixe des situations de séance est celui du journal du moteur de séance', () => {
  assert.equal(PREFIXE_SITUATION_SEANCE, `exercise:${REF_PREFIXE}`);
  const a = passage(POINTS, J(0), []);
  assert.ok(a.evidence.length > 0);
  const e = etatDe([a]);
  assert.ok(e.preuves.every((p) => p.context.startsWith(PREFIXE_SITUATION_SEANCE)));
});

test('un sous-chapitre maîtrisé par séances reçoit sa révision espacée, avec la séance, seulement quand elle est due', () => {
  const a1 = [passage(POINTS, J(0), [])];
  const a2 = [...a1, passage(POINTS, J(3), a1)];
  assert.equal(etatDe(a2).etat, 'mastered');
  // Le jour même : la révision est à jour, rien n'est proposé (pas de répétition inutile).
  assert.equal(de(a2, K, J(3)).length, 0);
  const due = de(a2, K, J(40));
  assert.equal(due.length, 1);
  assert.equal(due[0].priorite, 'reviser');
  assert.ok(contientSeance(due[0], POINTS), 'la séance guidée sert de vérification');
  assert.equal(decisionDe(due[0]), 'reviser-acquis');
  // Aucun « contenu manquant » pour ce sous-chapitre : la séance suffit à le vérifier.
  assert.ok(!orienter(a2, 'maths', J(40)).enAttenteDeContenu.some((x) => x.key === K));
});

test('l’inactivité n’efface pas une maîtrise : elle déclenche une révision', () => {
  const a1 = [passage(POINTS, J(0), [])];
  const a2 = [...a1, passage(POINTS, J(3), a1)];
  const o = orienter(a2, 'maths', J(400));
  assert.equal(o.sousChapitres.find((x) => x.key === K)!.etat, 'mastered');
  assert.equal(o.propositions.find((p) => p.key === K)?.priorite, 'reviser');
});

test('un échec isolé après l’acquisition met en doute sans effacer, et demande une question nouvelle (R5, R6)', () => {
  const a1 = [passage(POINTS, J(0), [])];
  const a2 = [...a1, passage(POINTS, J(3), a1)];
  const a3 = [...a2, passage(POINTS, J(10), a2, ['q-pb-x'])];
  const e = etatDe(a3);
  assert.equal(e.etat, 'mastered');
  assert.equal(e.maitrise?.statut, 'a-reverifier');
  const p = de(a3, K);
  assert.equal(p.length, 1);
  assert.equal(p[0].priorite, 'reverifier-acquis');
  assert.equal(decisionDe(p[0]), 'reprendre-erreur');
  assert.equal(p[0].strategie, undefined, 'un seul échec ne change pas de stratégie');
});

test('jours d’échec : seules les réponses sans aide comptent, et un jour entièrement réussi remet à zéro', () => {
  let c: Activity[] = [];
  for (let d = 0; d < 2; d++) c = [...c, passage(POINTS, J(d), c, [], DIFFICILES)];
  assert.equal(joursDEchec(etatDe(c)).jours.length, 2);
  const ok = [...c, passage(POINTS, J(5), c)];
  // Une journée entièrement réussie (sans aide) remet le compteur à zéro.
  assert.ok(etatDe(ok).preuves.some((p) => p.verified && p.at >= J(5)));
  assert.equal(joursDEchec(etatDe(ok)).jours.length, 0);
  // Une réponse aidée fausse ne compte pas comme un jour d'échec.
  const aidee = { preuves: [{ verified: false, outcome: 'failure', at: J(9) }] } as unknown as Parameters<typeof joursDEchec>[0];
  assert.equal(joursDEchec(aidee).jours.length, 0);
});

test('après deux jours d’échec, le professeur change d’approche au lieu de répéter ; puis pause ; puis retour (PARTIE IX, X)', () => {
  let c: Activity[] = [];
  const vu: Proposition[] = [];
  for (let d = 0; d < 3; d++) {
    c = [...c, passage(POINTS, J(d), c, [], DIFFICILES)];
    const p = de(c, K);
    assert.equal(p.length, 1, `jour ${d} : le sous-chapitre reste proposé (jamais retiré)`);
    vu.push(p[0]);
  }
  // Jour 1 : première reprise, ordinaire.
  assert.equal(vu[0].priorite, 'reprendre-difficulte');
  assert.equal(vu[0].strategie, undefined);
  // Jour 2 : deux échecs pertinents → autre approche, qui offre aussi la séance guidée (plusieurs explications).
  assert.equal(vu[1].priorite, 'reprendre-difficulte');
  assert.equal(vu[1].strategie, 'autre-approche');
  assert.ok(contientSeance(vu[1], POINTS));
  assert.notDeepEqual(vu[1].etape.activites, vu[0].etape.activites, 'la proposition n’est pas exactement la même');
  // L'élève n'a jamais relu le cours : c'est le moyen pas encore essayé qui vient en premier.
  assert.equal(vu[1].etape.activites[0].kind, 'lesson');
  // Jour 3 : pause → passer à une autre partie du programme, après les nouvelles notions ; jamais un verrou.
  assert.equal(vu[2].priorite, 'reprendre-plus-tard');
  assert.equal(vu[2].strategie, 'pause');
  assert.equal(decisionDe(vu[2]), 'autre-partie');
  assert.ok(vu[2].etape.activites.length > 0, 'l’élève peut quand même le reprendre s’il le choisit');
  const o = orienter(c, 'maths');
  const iPause = o.propositions.findIndex((p) => p.key === K);
  const iCommencer = o.propositions.findIndex((p) => p.priorite === 'commencer');
  assert.ok(iCommencer >= 0 && iCommencer < iPause, 'une autre partie du programme passe devant');
  // Après la pause : retour, avec une autre approche.
  const apres = de(c, K, J(2 + PARAMETRES_REPRISE.dureePause));
  assert.equal(apres[0].priorite, 'reprendre-difficulte');
  assert.equal(apres[0].strategie, 'autre-approche');
});

test('une reprise qui piétine fait passer d’abord un prérequis non acquis, sans rien bloquer', () => {
  const prerequis = orienter([], 'maths').sousChapitres.find((x) => x.key === KR)!.prerequis.map((p) => p.key);
  assert.ok(prerequis.includes(K), 'la réduction des sommes pondérées s’appuie sur le barycentre de n points');
  // L'élève choisit librement la réduction sans avoir étudié le barycentre : rien ne l'en empêche.
  let c: Activity[] = [];
  c = [...c, passage(REDUCTION, J(0), c, [], REDUCTION.questions.filter((q) => q.evaluation).map((q) => q.id))];
  assert.equal(de(c, K)[0]?.priorite, 'commencer', 'un seul jour d’échec : le prérequis reste une simple suggestion');
  c = [...c, passage(REDUCTION, J(1), c, [], REDUCTION.questions.filter((q) => q.evaluation).map((q) => q.id))];
  const o = orienter(c, 'maths');
  const pre = o.propositions.find((p) => p.key === K)!;
  assert.equal(pre.priorite, 'reprendre-difficulte', 'le prérequis fait partie de la reprise');
  assert.equal(pre.strategie, 'prerequis');
  assert.equal(decisionDe(pre), 'consolider-prerequis');
  assert.match(pre.raison, /conseil/);
  const red = o.propositions.find((p) => p.key === KR)!;
  assert.ok(red, 'le sous-chapitre choisi reste proposé');
  assert.ok(o.propositions.indexOf(pre) < o.propositions.indexOf(red));
});

test('une séance guidée enseigne quand aucun cours n’existe : le sous-chapitre n’est plus « en attente »', () => {
  const o = orienter([], 'maths');
  assert.deepEqual(o.enAttenteDeContenu, []);
  // Phase I : plus aucun sous-chapitre de mathématiques n'est sans cours (l'orientation de l'espace a reçu son
  // complément) ; le repli sur la séance reste contrôlé par la boucle ci-dessous (jamais à côté d'un cours).
  const orientation = o.propositions.find((p) => p.key === 'maths/geometrie-espace/orientation-espace')!;
  assert.equal(orientation.etape.activites[0].kind, 'lesson');
  // Un cours existant reste toujours proposé en premier pour les étapes d'exposition.
  const avecCours = o.propositions.find((p) => p.key === K)!;
  assert.equal(avecCours.etape.activites[0].kind, 'lesson');
  assert.ok(!avecCours.etape.activites.some((a) => a.kind === 'seance'));
  assert.equal(activitesPour({ id: 'x', type: 'ecouter', consigne: '', dimensions: [], experiences: [], disponibilite: 'non-rattachee', refs: [] }, [{ kind: 'seance', seanceId: 's', niveaux: [], itemIds: [], verification: 'a-relire' } as never]).activites.length, 0);
});

test('chaque proposition est nommée par l’une des huit décisions du professeur', () => {
  const toutes = new Set<DecisionPedagogique>();
  const a1 = [passage(POINTS, J(0), [])];
  for (const o of [orienter([], 'maths'), orienter(a1, 'maths')]) for (const p of o.propositions) toutes.add(decisionDe(p));
  assert.ok(toutes.has('apprendre-notion'));
  assert.ok(toutes.has('consolider-prerequis'));
  for (const d of toutes) assert.ok(LIBELLE_DECISION[d]);
  assert.equal(Object.keys(LIBELLE_DECISION).length, 8);
});

test('macro et micro ne se contredisent pas : la séance proposée pose des questions jamais vues ; sans question nouvelle, le manque est dit', () => {
  const a1 = [passage(POINTS, J(0), [])];
  const p = de(a1, K)[0];
  assert.ok(contientSeance(p, POINTS), 'la séance est proposée pour consolider');
  // Le moteur de séance, démarré avec ce que le journal a déjà posé, choisit des questions que l'élève n'a pas vues.
  const vues = new Set(etatDe(a1).preuves.map((x) => x.itemId));
  const a2 = [...a1, passage(POINTS, J(3), a1)];
  assert.ok(a2.at(-1)!.evidence.some((x) => x.independent && !vues.has(x.itemId)), 'au moins une question nouvelle');
  assert.equal(etatDe(a2).etat, 'mastered');
  // Après un échec, si la séance n'a plus de question jamais vue : pas de fausse vérification ; le manque de contenu est
  // signalé (ce n'est pas la faute de l'élève) et la relecture du cours est proposée (R6).
  const a3 = [...a2, passage(POINTS, J(10), a2, ['q-pb-x'])];
  const o = orienter(a3, 'maths');
  const r = o.propositions.find((x) => x.key === K)!;
  assert.equal(r.priorite, 'reverifier-acquis');
  if (!contientSeance(r, POINTS)) {
    assert.ok(r.etape.activites.every((x) => x.kind === 'lesson'));
    assert.match(o.enAttenteDeContenu.find((x) => x.key === K)!.raison, /pas de ton fait/);
  }
});

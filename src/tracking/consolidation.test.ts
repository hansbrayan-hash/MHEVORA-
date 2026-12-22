import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chaptersOf } from '@/content/programme';
import { objectifsDuChapitreDe } from '@/content/objectives';
import { getLesson } from '@/content';
import { lessonOutline } from '@/features/learn/lessonModel';
import { getSeance, SEANCES, seancesDuChapitre } from '@/content/seances';
import { CORRESPONDANCES, niveauCouverture } from '@/content/referentiel/correspondances';
import { listSubChapters } from '@/content/referentiel';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from '@/tutor/journal';
import { appliquer, demarrer, etapeDe } from '@/tutor/moteur';
import type { Action, EtatSeance, Question, Seance } from '@/tutor/types';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { elementsDeLObjectif, evaluateChapter } from './objectives';
import { fondementDe, LIBELLE_FONDEMENT, orienter } from './orientation';
import { conseilAvantSeance, propositionsAAfficher } from './propositions';
import { evaluerSousChapitres } from './sousChapitres';
import type { Activity } from './types';

/**
 * CONSOLIDATION (mission mathématiques, phase I). Un test ciblé, de bout en bout quand c'est possible, par correction :
 * I1 objectifs de synthèse, I2 fondement des remédiations, I3 conseil de prérequis, I4 vocabulaire, I5 bornes des
 * intégrales, I6 compléments de cours. Les passages de séance utilisent le vrai moteur et les fonctions de l'écran.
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
/** Un passage réel d'une séance (même conduite que l'audit final) ; `toujoursFaux` : questions toujours manquées. */
function passage(S: Seance, at: number, prev: Activity[], toujoursFaux: string[] = []): Activity {
  const tj = new Set(toujoursFaux);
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
      a = { t: 'repondre', valeur: tj.has(q.id) && !reprise ? fausse(q) : bonne(q) } as Omit<Action, 'at'>;
    }
    e = appliquer(S, e, { ...a, at: t } as Action);
  }
  void etapeDe;
  return {
    id: `c${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(S), subjectId: 'maths', chapterId: S.chapterId,
    notions: S.notions, title: S.titre, startedAt: at, endedAt: t, activeMs: t - at, status: 'completed',
    classification: { source: 'catalog', confidence: 1, status: 'confirmed' },
    evidence: preuvesDeLaSeance(S, e), errors: erreursDeLaSeance(S, e), result: resultatDeLaSeance(S, e), updatedAt: t,
  } as Activity;
}
const chapitre = (id: string) => {
  const c = chaptersOf('maths').find((x) => x.id === id)!;
  return { c, n: chaptersOf('maths').indexOf(c) + 1 };
};
/** Toutes les séances d'un chapitre réussies sans faute, deux jours distincts (R1 : jamais un seul jour). */
function chapitreReussi(id: string): Activity[] {
  const acts: Activity[] = [];
  for (const jour of [0, 2]) for (const s of seancesDuChapitre('maths', id)) acts.push(passage(s, J(jour), acts));
  return acts;
}
const SYNTHESES = ['maths.complexes.o1', 'maths.complexes.o2', 'maths.derivation.o1', 'maths.derivation.o2'];

// ─── I1 : objectifs de synthèse ────────────────────────────────────────────────────────────────────────────────

test('I1 : les 5 objectifs sans séance sont rattachés à des objectifs frères existants du même chapitre, jamais à une séance inventée', () => {
  for (const id of [...SYNTHESES, 'maths.suites.o4']) {
    const chap = objectifsDuChapitreDe(id);
    const o = chap.find((x) => x.id === id)!;
    assert.ok(o, id);
    assert.ok(o.travailleDans?.length, `${id} : rattachement manquant`);
    for (const t of o.travailleDans!) {
      const frere = chap.find((x) => x.id === t);
      assert.ok(frere && t !== id, `${id} → ${t} : objectif inexistant ou hors du chapitre`);
      assert.ok(!frere!.travailleDans, `${t} : pas de synthèse de synthèse`);
      assert.ok(elementsDeLObjectif(frere!).some((i) => i.startsWith('seance-')), `${t} : aucune séance`);
    }
  }
  // Aucune séance n'a été créée pour l'occasion : chaque séance garde son sous-chapitre du référentiel.
  const cles = new Set(listSubChapters().map((s) => s.key));
  for (const s of SEANCES) assert.ok(cles.has(`maths/${s.sousChapitre}`) || cles.has(s.sousChapitre), s.id);
});

test('I1 de bout en bout : Complexes et Dérivation deviennent « Maîtrisé » quand tout est réussi deux jours distincts ; un seul jour ne suffit jamais', () => {
  for (const id of ['complexes', 'derivation']) {
    const { c, n } = chapitre(id);
    const acts = chapitreReussi(id);
    const unJour = evaluateChapter('maths', c, n, acts.slice(0, acts.length / 2));
    assert.notEqual(unJour.state, 'mastered', `${id} : un seul jour`);
    const p = evaluateChapter('maths', c, n, acts);
    for (const o of p.objectives) assert.equal(o.state, 'mastered', `${id} : ${o.objective.id} ${o.state}`);
    assert.equal(p.state, 'mastered', id);
    assert.equal(p.mastered, p.evaluables);
    // La synthèse suit ses objectifs, elle ne prouve rien par elle-même.
    for (const o of p.objectives.filter((x) => SYNTHESES.includes(x.objective.id))) {
      assert.ok(o.travailleDans.length > 0);
      assert.ok(o.travailleDans.every((t) => t.state === 'mastered'));
    }
  }
});

test('I1 : une synthèse n’est jamais maîtrisée si un seul de ses objectifs ne l’est pas', () => {
  const { c, n } = chapitre('complexes');
  const freres = objectifsDuChapitreDe('maths.complexes.o1');
  const manquant = freres.find((x) => x.id === 'maths.complexes.o1')!.travailleDans![0];
  const acts = chapitreReussi('complexes').filter((a) => {
    const frere = freres.find((x) => x.id === manquant)!;
    return !elementsDeLObjectif(frere).some((i) => a.refId === refDeSeance(getSeance(i.split('.')[0])!));
  });
  const p = evaluateChapter('maths', c, n, acts);
  const synth = p.objectives.find((x) => x.objective.id === 'maths.complexes.o1')!;
  assert.notEqual(synth.state, 'mastered');
  assert.notEqual(p.state, 'mastered');
  assert.ok(synth.travailleDans.some((t) => t.id === manquant && t.state !== 'mastered'));
});

test('I1 : la rédaction d’une récurrence (Suites o4) n’est jamais déclarée maîtrisée et ne bloque pas le chapitre', () => {
  const { c, n } = chapitre('suites');
  const acts = chapitreReussi('suites');
  const p = evaluateChapter('maths', c, n, acts);
  const o4 = p.objectives.find((x) => x.objective.id === 'maths.suites.o4')!;
  assert.notEqual(o4.state, 'mastered', 'jamais maîtrisée par l’application (principe validé)');
  assert.ok(o4.horsApplication && /papier/.test(o4.horsApplication));
  assert.deepEqual(o4.travailleDans.map((t) => t.id), ['maths.suites.o6']);
  assert.equal(p.evaluables, p.objectives.length - 1, 'o4 hors du décompte');
  assert.equal(p.state, 'mastered', p.objectives.map((o) => `${o.objective.id}:${o.state}`).join(' '));
});

test('I1 de bout en bout : chacun des 17 chapitres peut atteindre « Maîtrisé » (sauf ce qui se vérifie sur papier, hors décompte)', () => {
  const chapitres = chaptersOf('maths');
  assert.equal(chapitres.length, 17);
  for (const c of chapitres) {
    const p = evaluateChapter('maths', c, chapitres.indexOf(c) + 1, chapitreReussi(c.id));
    const ko = p.objectives.filter((o) => o.state !== 'mastered' && !o.horsApplication);
    assert.deepEqual(ko.map((o) => o.objective.id), [], `${c.id} : objectif impossible à maîtriser`);
    assert.equal(p.state, 'mastered', c.id);
  }
});

// ─── I2 : fondement des remédiations ──────────────────────────────────────────────────────────────────────────

const MIXTE = getSeance('seance-maths-espace-produit-mixte')!;
const evalues = (S: Seance) => S.questions.filter((q) => q.evaluation && !q.id.startsWith('v-')).map((q) => q.id);

test('I2 de bout en bout : une erreur probable et une simple hypothèse sur la même notion donnent UN conseil, jamais présenté comme une erreur confirmée', () => {
  const a1 = passage(MIXTE, J(0), [], evalues(MIXTE));
  const a2 = passage(MIXTE, J(1), [a1], ['q-definition', 'q-nature', 'v-definition', 'v-nature']);
  const acts = [a1, a2];
  const o = orienter(acts, 'maths', J(1));
  const K = o.sousChapitres.find((s) => s.key.endsWith('produit-mixte'))!.key;
  const props = o.propositions.filter((p) => p.key === K);
  assert.equal(props.length, 1, `une seule proposition pour ${K} : ${props.map((p) => p.priorite).join(', ')}`);
  const p = props[0];
  assert.equal(p.priorite, 'reprendre-erreur');
  assert.ok(p.erreurs!.every((e) => e.certitude !== 'identifiee'));
  assert.equal(fondementDe(p), 'difficulte-probable');
  // L'hypothèse (un seul indice) n'est ni perdue ni promue : elle attend la fin de la reprise, ou la reprise la vérifie.
  const suivies = [...(p.hypothesesEnAttente ?? []), ...(p.hypothesesVerifiees ?? [])];
  assert.ok(suivies.includes('maths.espace.mixte-orthogonalite'), JSON.stringify(p));
  assert.ok(!p.erreurs!.some((e) => e.id === 'maths.espace.mixte-orthogonalite'), 'une hypothèse n’est jamais rangée parmi les erreurs');
  assert.match(p.raison, /difficulté probable, pas encore une certitude/);
  if (p.hypothesesEnAttente?.length) assert.match(p.raison, /encore incertaine/);
  // Affichage : même libellé à l'accueil et sur la page chapitre, jamais « erreur confirmée ».
  const accueil = propositionsAAfficher(acts, { matieres: ['maths'] }, J(1)).filter((v) => v.key === K);
  assert.equal(accueil.length, 1);
  assert.equal(accueil[0].libelleDecision, 'Travailler une difficulté probable');
  assert.doesNotMatch(accueil[0].libelleDecision, /confirm/);
});

test('I2 : sur tout le programme, jamais une reprise et une vérification pour la même notion, et une hypothèse n’est jamais libellée comme une erreur', () => {
  let vu = 0;
  for (const S of SEANCES) {
    const a1 = passage(S, J(0), [], evalues(S));
    const o = orienter([a1], 'maths', J(0));
    // Jamais une reprise (erreur ou difficulté) et une vérification d'hypothèse sur la même notion ; hors reprise, la
    // vérification ciblée s'ajoute à la proposition propre (principe validé en phase 4 : l'hypothèse ne retire rien).
    const cles = o.propositions.filter((p) => p.priorite.startsWith('reprendre') || p.priorite === 'verifier-hypothese').map((p) => p.key);
    assert.equal(new Set(cles).size, cles.length, `${S.id} : deux propositions pour la même notion ${o.propositions.filter((p) => cles.filter((k) => k === p.key).length > 1).map((p) => `${p.key}:${p.priorite}:${p.strategie}`).join(' ')}`);
    for (const p of o.propositions) {
      const f = fondementDe(p);
      if (p.priorite === 'verifier-hypothese') {
        vu++;
        assert.equal(f, 'information-insuffisante');
        assert.doesNotMatch(LIBELLE_FONDEMENT[f!], /erreur/i);
      }
      if (f === 'erreur-confirmee') assert.ok(p.erreurs!.some((e) => e.certitude === 'identifiee'));
    }
  }
  void vu;
  // Une vérification d'hypothèse seule (aucune autre consigne pour la notion) reste « un point encore incertain ».
  assert.equal(fondementDe({ priorite: 'verifier-hypothese' } as never), 'information-insuffisante');
  assert.equal(LIBELLE_FONDEMENT['information-insuffisante'], 'Vérifier un point encore incertain');
  assert.deepEqual(Object.values(LIBELLE_FONDEMENT).filter((l) => /confirm/.test(l)), ['Reprendre une erreur confirmée']);
});

// ─── I3 : conseil de prérequis, jamais bloquant ───────────────────────────────────────────────────────────────

test('I3 : ouvrir directement une séance dont un prérequis manque donne un conseil, sans bloquer ni rien écrire', () => {
  const S = getSeance('seance-maths-integrales-aires-volumes') ?? SEANCES.find((s) => s.sousChapitre.includes('aires-volumes'))!;
  const acts: Activity[] = [];
  const avant = JSON.stringify(acts);
  const etatsAvant = JSON.stringify(evaluerSousChapitres(acts, 'maths').etats);
  const conseils = conseilAvantSeance(acts, S.sousChapitre, J(0));
  assert.ok(conseils.length > 0 && conseils.length <= 2);
  for (const c of conseils) {
    assert.ok(c.titre.length > 0);
    assert.ok(['a-decouvrir', 'a-consolider'].includes(c.situation));
    if (c.seance) assert.ok(getSeance(c.seance.id), c.seance.id);
  }
  // Lecture seule : ni journal, ni états modifiés ; la séance démarre exactement comme sans conseil.
  assert.equal(JSON.stringify(acts), avant);
  assert.equal(JSON.stringify(evaluerSousChapitres(acts, 'maths').etats), etatsAvant);
  assert.deepEqual(demarrer(S, { dejaPosees: [] }), demarrer(S, { dejaPosees: [] }));
  // Et la séance se fait jusqu'au bout sans le prérequis.
  const a = passage(S, J(0), acts);
  assert.equal(a.status, 'completed');
  assert.ok(a.evidence.length > 0);
});

test('I3 : aucun conseil quand les prérequis sont travaillés, ni pour une séance sans prérequis', () => {
  const sansPrerequis = SEANCES.filter((s) => conseilAvantSeance([], s.sousChapitre, J(0)).length === 0);
  assert.ok(sansPrerequis.length > 0, 'les notions de départ s’ouvrent sans conseil');
  // Après avoir travaillé tout le programme (deux jours), plus aucun conseil.
  const acts: Activity[] = [];
  for (const jour of [0, 2]) for (const s of SEANCES) acts.push(passage(s, J(jour), acts));
  for (const s of SEANCES) assert.deepEqual(conseilAvantSeance(acts, s.sousChapitre, J(3)), [], s.id);
});

// ─── I4 : vocabulaire ; I5 : bornes des intégrales (testées dans src/math/math.test.ts) ───────────────────────────

test('I4 : l’élève ne lit plus « compétence confirmée » ; « confirmée » est réservé aux erreurs', () => {
  const fichiers: string[] = [];
  const parcourir = (d: string) => {
    for (const f of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, f.name);
      if (f.isDirectory()) parcourir(p);
      else if (/\.tsx?$/.test(f.name) && !/\.test\.tsx?$/.test(f.name)) fichiers.push(p);
    }
  };
  parcourir(join(__dirname, '..', 'features'));
  for (const f of new Set(fichiers)) {
    // Ce que l'élève lit : le code sans ses commentaires de développeur.
    const t = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    assert.doesNotMatch(t, /comp[ée]tences? confirm[ée]e?s?/i, `${f} : « compétence confirmée » encore affiché`);
  }
  assert.equal(LIBELLE_FONDEMENT['erreur-confirmee'], 'Reprendre une erreur confirmée');
});

// ─── I6 : compléments de cours ────────────────────────────────────────────────────────────────────────────────

test('I6 : les 9 sous-chapitres sans vrai cours ont un complément, relié dans la cartographie ; les autres partiels restent signalés', () => {
  const completes = [
    'maths/integrales/changement-variable-affine', 'maths/coniques/tangente', 'maths/coniques/representation-parametrique',
    'maths/derivation/derivees-successives', 'maths/derivation/theoreme-inegalite-accroissements-finis',
    'maths/geometrie-espace/orientation-espace', 'maths/limites/fonction-reciproque', 'maths/complexes/racines-n-iemes',
  ];
  for (const k of completes) assert.equal(niveauCouverture(k), 'couvert', k);
  assert.equal(niveauCouverture('maths/suites/suites-arith-geo-arithmetico-geo'), 'couvert-par-combinaison');
  const maths = listSubChapters().filter((s) => s.key.startsWith('maths/'));
  assert.equal(maths.length, 94, 'référentiel inchangé');
  assert.ok(maths.every((s) => niveauCouverture(s.key) !== 'sans-cours' && niveauCouverture(s.key) !== 'absent'));
  // Les partiels restants (séance jugée suffisante) restent honnêtement « partiel », pas promus.
  assert.ok(maths.filter((s) => niveauCouverture(s.key) === 'partiel').length >= 5);
  // Chaque référence de section existe vraiment dans son cours.
  for (const ref of Object.keys(CORRESPONDANCES).filter((r) => r.startsWith('section:maths-'))) {
    const [id, n] = ref.slice('section:'.length).split('#');
    const l = getLesson(id)!;
    assert.ok(l && lessonOutline(l.blocks).some((o) => o.number === Number(n)), ref);
  }
});

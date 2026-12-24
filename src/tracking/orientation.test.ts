import { getSeance } from '@/content/seances';
/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { getLesson, listLessons } from '@/content';
import { ETAPES, uniteParDefaut } from '@/content/parcours';
import { dependantsDirects, estBloquant, manquants, prerequisDirects, profondeurs } from '@/content/parcours/prerequis';
import { DECKS, QUIZZES } from '@/content/practice';
import { findSubChapter, listSubChapters } from '@/content/referentiel';
import { TITRES_SECTIONS } from '@/content/referentiel/correspondances';
import { SIMULATION_ID } from '@/lab/simulations/titration/content';
import { activitesPour, EXPOSITION_PAR_SEANCE, type ActiviteProposee } from './activites';
import {
  aConsoliderAvantDePoursuivre,
  etudeLibre,
  orienter,
  peutCommencer,
  prerequisMaitrises,
  prerequisNonVerifies,
  situationPrerequis,
  type Orientation,
  type SituationPrerequis,
} from './orientation';
import { scoreQuiz } from './practice';
import { ressourcesDe } from './ressources';
import { evaluerSousChapitres } from './sousChapitres';
import { suggestQuiz } from './suggest';
import type { Activity, Evidence } from './types';

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 10).getTime();
let n = 0;
function act(p: Partial<Activity>): Activity {
  const at = p.startedAt ?? T0;
  return {
    id: `or${n++}`, studentId: 's1', kind: 'quiz', subjectId: 'chimie', chapterId: 'acide-base', notions: [], title: 't', startedAt: at, endedAt: at + 300_000,
    activeMs: 300_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, errors: [], evidence: [], updatedAt: at, ...p,
  };
}
const DOSAGE = 'quiz-chimie-acide-base-1';
function quizAct(id: string, juste: boolean, at: number): Activity {
  const qz = QUIZZES.find((q) => q.id === id)!;
  const answers = qz.questions.map((q) => (juste ? q.answer : (q.answer + 1) % q.choices.length));
  const r = scoreQuiz(qz, answers, at);
  return act({ kind: 'quiz', refId: id, subjectId: qz.subjectId, chapterId: qz.chapterId, startedAt: at, evidence: r.evidence, errors: r.errors });
}
const labAct = (at: number, competencyId: string, outcome: Evidence['outcome']) =>
  act({ kind: 'lab', refId: SIMULATION_ID, startedAt: at, evidence: [{ competencyId, label: competencyId, outcome, independent: true, at }] });
const lecture = (lessonId: string, at = T0) => {
  const l = getLesson(lessonId)!;
  return act({ kind: 'lesson', refId: lessonId, subjectId: l.subjectId, chapterId: l.chapterId ?? l.chapter, startedAt: at });
};
const sc = (o: Orientation, key: string) => o.sousChapitres.find((s) => s.key === key)!;

const EQ = 'chimie/acide-base/equivalence';
const TITRAGE = 'chimie/acide-base/titrage-ph-metrique';
const DEMI = 'chimie/acide-base/demi-equivalence';
const MAITRISE_EQ = () => [quizAct(DOSAGE, true, T0), quizAct(DOSAGE, true, T0 + DAY), labAct(T0 + DAY + 3_600_000, 'pct.dosage.equivalence', 'success')];

/** Une activité proposée désigne-t-elle un contenu qui existe vraiment (cours et partie, questionnaire, cartes, mode LAB) ? */
function existe(a: ActiviteProposee): boolean {
  if (a.kind === 'lesson') return !!getLesson(a.lessonId) && `${a.lessonId}#${a.section}` in TITRES_SECTIONS;
  if (a.kind === 'quiz') return QUIZZES.some((q) => q.id === a.quizId);
  if (a.kind === 'deck') return DECKS.some((d) => d.id === a.deckId);
  if (a.kind === 'seance') return !!getSeance(a.seanceId);
  const modes = listLessons().flatMap((l) => l.blocks.flatMap((b) => (b.type === 'lab' && b.simulationId === a.simulationId ? b.modes : [])));
  return modes.includes(a.mode);
}

test('orientation : journal vide → seuls les sous-chapitres sans prérequis s’ouvrent ; chaque proposition est une activité réelle', () => {
  const o = orienter([]);
  assert.equal(o.sousChapitres.length, 242);
  assert.deepEqual(o.sousChapitres.map((s) => s.key), listSubChapters().map((s) => s.key));
  const prof = profondeurs();
  for (const s of o.sousChapitres) {
    assert.equal(s.etat, 'not_studied');
    const libre = prerequisDirects(s.key, estBloquant).length === 0;
    assert.equal(s.situation, libre ? 'peut-commencer' : 'bloque', s.key);
    assert.equal(s.acces, libre ? 'libre' : 'prerequis-manquants');
    if (s.situation === 'bloque') assert.equal(s.prochaineEtape, null, `${s.key} : un sous-chapitre bloqué n’a pas d’étape propre`);
  }
  assert.deepEqual(peutCommencer(o), etudeLibre(o));
  assert.deepEqual(prerequisMaitrises(o), []);
  assert.deepEqual(prerequisNonVerifies(o), []);
  // Uniquement des débuts d'apprentissage, sur du contenu qui existe, dans l'ordre du graphe.
  assert.ok(o.propositions.length > 0);
  for (const p of o.propositions) {
    assert.equal(p.priorite, 'commencer');
    assert.ok(['decouvrir', 'expliquer', 'exemple-resolu', 'synthese'].includes(p.etape.etape.type), `${p.key} : on commence par enseigner`);
    assert.ok(p.etape.activites.length > 0);
    for (const a of p.etape.activites) assert.ok(existe(a), `${p.key} : activité inexistante ${JSON.stringify(a)}`);
    // Phase F (mission mathématiques) : à défaut de tout cours, une séance guidée (qui explique avant d'interroger)
    // réalise les étapes d'exposition ; jamais à côté d'un cours.
    const sansCours = !p.etape.activites.some((a) => a.kind === 'lesson');
    assert.ok(
      p.etape.activites.every(
        (a) => ETAPES[p.etape.etape.type].activites.includes(a.kind === 'deck' ? 'flashcards' : a.kind === 'seance' ? 'exercise' : a.kind) || (a.kind === 'seance' && sansCours && EXPOSITION_PAR_SEANCE.includes(p.etape.etape.type)),
      ),
    );
    assert.equal(prof.get(p.key), 0);
  }
  // Tous les cours sont des rédactions MHÉVORA non relues : signalé.
  assert.ok(o.propositions.every((p) => p.etape.contenuProvisoire));
});

test('orientation : contenu manquant → signalé en attente, jamais proposé, jamais remplacé par une activité inventée', () => {
  const o = orienter([]);
  // Phase F (mission mathématiques) : l'orientation de l'espace, sans cours, est désormais enseignée par sa séance guidée
  // (elle explique avant d'interroger) ; le manque de contenu se vérifie donc sur une étape sans aucune ressource.
  const ORIENTATION = 'maths/geometrie-espace/orientation-espace';
  assert.equal(sc(o, ORIENTATION).situation, 'peut-commencer');
  assert.ok(!o.enAttenteDeContenu.some((x) => x.key === ORIENTATION));
  // Phase I : le cours de géométrie de l'espace enseigne maintenant l'orientation (partie 2) : il passe en premier.
  assert.deepEqual(
    o.propositions.find((p) => p.key === ORIENTATION)!.etape.activites.map((a) => a.kind),
    ['lesson'],
  );
  const vide = sc(o, ORIENTATION).prochaineEtape!;
  assert.ok(vide.activites.length > 0);
  const sansRien = activitesPour(uniteParDefaut(findSubChapter(ORIENTATION)!)!.etapes.find((e) => e.type === 'expliquer')!, []);
  assert.deepEqual(sansRien.activites, [], 'sans aucune ressource, rien n’est inventé');
  for (const s of o.sousChapitres) {
    if (s.apprentissage === 'indisponible') {
      assert.deepEqual(ressourcesDe(s.key), []);
      assert.ok(!o.propositions.some((p) => p.key === s.key), `${s.key} : rien n'existe, rien ne doit être proposé`);
    }
    if (s.prochaineEtape && !s.prochaineEtape.activites.length) assert.ok(s.prochaineEtape.manque);
  }
  // Une étape « écouter » (philosophie africaine) n'est jamais réalisée par un cours écrit : aucun audio n'existe.
  for (const p of o.propositions) assert.notEqual(p.etape.etape.type, 'ecouter');
  const key = 'philosophie/philosophie-africaine/evolution-historique';
  const etapes = uniteParDefaut(findSubChapter(key)!)!.etapes;
  const ecouter = etapes.find((e) => e.type === 'ecouter')!;
  const lecons = ressourcesDe(key).filter((r) => r.kind === 'lesson');
  assert.ok(ecouter && lecons.length > 0);
  assert.deepEqual(activitesPour(ecouter, lecons).activites, []);
  const expliquer = etapes.find((e) => e.type === 'expliquer');
  if (expliquer) assert.ok(activitesPour(expliquer, lecons).activites.length > 0, 'le même cours réalise bien l’explication');
});

test('orientation : lire un cours (même dix fois) ne débloque jamais un prérequis vérifiable', () => {
  const lectures = Array.from({ length: 10 }, (_, i) => lecture('pct-dosage-acide-base', T0 + i * DAY));
  const o = orienter(lectures, 'chimie');
  for (const k of [TITRAGE, EQ, DEMI]) {
    assert.equal(sc(o, k).etat, 'discovered');
    assert.notEqual(sc(o, k).situation, 'maitrise');
  }
  // L'équivalence a des niveaux vérifiables : tant qu'ils ne sont pas attestés, elle bloque la demi-équivalence.
  assert.ok(sc(o, DEMI).prerequisManquants.includes(EQ));
  assert.ok(!sc(o, DEMI).prerequisNonVerifiables.includes(EQ));
  assert.equal(sc(o, DEMI).situation, 'bloque');

  // Même règle en mathématiques : lire le cours sur les complexes ne rend pas le module « maîtrisé ».
  const MODULE = 'maths/complexes/module';
  const om = orienter([lecture('maths-complexes')], 'maths');
  assert.ok(ressourcesDe(MODULE).some((r) => r.kind === 'quiz'));
  for (const d of dependantsDirects(MODULE, estBloquant).map((p) => p.de)) {
    assert.ok(sc(om, d).prerequisManquants.includes(MODULE), `${d} : le module n'est pas acquis`);
    assert.ok(!sc(om, d).prerequisNonVerifiables.includes(MODULE));
  }
  // Depuis la séance pilote (19 décembre 2026), la forme algébrique est VÉRIFIABLE : tant qu'elle n'est pas attestée,
  // elle bloque le module (avant, elle n'était qu'enseignée et le module restait accessible « sans vérification »).
  const FORME = 'maths/complexes/forme-algebrique';
  const m = sc(om, MODULE);
  assert.equal(m.etat, 'discovered');
  assert.equal(m.situation, 'bloque');
  assert.ok(m.prerequisManquants.includes(FORME) && !m.prerequisNonVerifiables.includes(FORME));
  // La forme algébrique, découverte et sans prérequis bloquant, peut commencer ; l'étape suivante produit une preuve
  // et propose la séance, seule activité qui l'évalue.
  const f = sc(om, FORME);
  assert.equal(f.situation, 'peut-commencer');
  assert.ok(f.prochaineEtape && ETAPES[f.prochaineEtape.etape.type].preuve !== 'aucune');
  assert.ok(f.prochaineEtape.activites.some((a) => a.kind === 'seance' && a.seanceId === 'seance-maths-complexes-i'), JSON.stringify(f.prochaineEtape.activites));
});

test('orientation : prérequis travaillé mais impossible à vérifier dans MHÉVORA → accès signalé, jamais compté comme maîtrisé', () => {
  // La portée et les limites de la conscience (philosophie), prérequis indispensable des apports critiques de la
  // psychanalyse : seul un cours l'enseigne, aucun exercice ne l'évalue.
  // (Ce test a d'abord utilisé la divisibilité (maths), puis le noyau et la radioprotection (physique), puis Merise
  // (informatique) : ces sous-chapitres ont maintenant une séance, donc ils sont vérifiables.)
  const PRE = 'philosophie/conscience/portee-limites-conscience';
  const CIBLE = 'philosophie/conscience/apports-critiques-psychanalyse';
  assert.ok([PRE, CIBLE].every((k) => ressourcesDe(k).length > 0 && ressourcesDe(k).every((r) => r.kind === 'lesson')));
  const avant = orienter([], 'philosophie');
  assert.equal(sc(avant, CIBLE).situation, 'bloque');

  const o = orienter([lecture('philo-conscience')], 'philosophie');
  const c = sc(o, CIBLE);
  assert.equal(c.acces, 'prerequis-non-verifiables');
  assert.equal(c.situation, 'peut-commencer');
  assert.deepEqual([...c.prerequisNonVerifiables], [PRE]);
  assert.deepEqual(c.prerequisManquants, c.prerequisNonVerifiables, 'ils restent manquants : ce ne sont pas des acquis');
  assert.ok(prerequisNonVerifies(o).includes(CIBLE));
  assert.ok(!prerequisMaitrises(o).includes(CIBLE));
  assert.notEqual(sc(o, PRE).situation, 'maitrise');
  // Le sous-chapitre visé, lu lui aussi, n'a aucun exercice : rien n'est proposé, le manque est dit.
  assert.ok(!o.propositions.some((x) => x.key === CIBLE));
  assert.ok(o.enAttenteDeContenu.some((x) => x.key === CIBLE && x.raison.includes('Aucun contenu MHÉVORA')));
  // Le module des complexes : son prérequis (forme algébrique) est vérifiable depuis la séance pilote ; non attesté,
  // il est manquant, jamais « non vérifiable » (avant la séance, l'accès était signalé comme non vérifiable).
  const om = orienter([lecture('maths-complexes')], 'maths');
  assert.equal(sc(om, 'maths/complexes/module').acces, 'prerequis-manquants');
  assert.ok(!sc(om, 'maths/complexes/module').prerequisNonVerifiables.includes('maths/complexes/forme-algebrique'));
  // Rien n'a été lu : le même sous-chapitre reste bloqué (un prérequis jamais travaillé n'est pas « non vérifiable »).
  assert.equal(sc(orienter([lecture('maths-complexes')], 'philosophie'), CIBLE).situation, 'bloque');
});

test('orientation : les quatre situations d’un prérequis (maîtrisé, non vérifiable, à consolider, à découvrir)', () => {
  // Cas réel : la demi-équivalence et ses prérequis indispensables (directs et transitifs).
  // Journal : équivalence réellement maîtrisée ; cours de dosage et cours sur le pH lus (vérifiables, non maîtrisés) ;
  // mathématiques et couples acide-base jamais travaillés.
  const o = orienter([...MAITRISE_EQ(), lecture('pct-dosage-acide-base'), lecture('chimie-ph-eau')], 'chimie');
  const d = sc(o, DEMI);
  const situation = (k: string) => d.prerequis.find((p) => p.key === k)?.situation;
  assert.equal(situation(EQ), 'maitrise');
  assert.equal(situation('chimie/ph-eau/definition-ph'), 'a-consolider');
  assert.equal(situation(TITRAGE), 'a-consolider');
  assert.equal(situation('maths/log-exp/logarithme-decimal'), 'a-decouvrir');
  assert.deepEqual(new Set(d.prerequis.map((p) => p.situation)), new Set<SituationPrerequis>(['maitrise', 'a-consolider', 'a-decouvrir']));
  // Un prérequis à consolider ou à découvrir bloque ; l'accès existant reste « prérequis manquants ».
  assert.equal(d.acces, 'prerequis-manquants');
  assert.equal(d.situation, 'bloque');
  // Les listes partagent exactement les prérequis indispensables, sans recouvrement, dans le même ordre.
  assert.deepEqual(d.prerequis.map((p) => p.key), manquants(DEMI, new Set()));
  assert.deepEqual(d.prerequis.filter((p) => p.situation !== 'maitrise').map((p) => p.key), d.prerequisManquants);
  assert.ok(d.prerequisAConsolider.includes(TITRAGE) && d.prerequisAConsolider.includes('chimie/ph-eau/definition-ph'));
  assert.ok(d.prerequisADecouvrir.includes('maths/log-exp/logarithme-decimal') && !d.prerequisADecouvrir.includes(TITRAGE));
  assert.deepEqual(
    [...d.prerequisNonVerifiables, ...d.prerequisAConsolider, ...d.prerequisADecouvrir].sort(),
    [...d.prerequisManquants].sort(),
  );
  // Quatrième situation, sur une matière dont aucun exercice ne vérifie encore la maîtrise (philosophie) : la portée
  // de la conscience, cours lu, est « non vérifiable » pour les apports de la psychanalyse.
  // (Exemple précédent : Merise, qui a désormais ses séances.)
  const phi = sc(orienter([lecture('philo-conscience')], 'philosophie'), 'philosophie/conscience/apports-critiques-psychanalyse');
  const sitPhi = (k: string) => phi.prerequis.find((p) => p.key === k)?.situation;
  assert.equal(sitPhi('philosophie/conscience/portee-limites-conscience'), 'non-verifiable');
  assert.deepEqual(phi.prerequisNonVerifiables.includes('philosophie/conscience/portee-limites-conscience'), true);

  // Une notion seulement découverte n'est jamais « maîtrisée » : lue dix fois, l'équivalence reste à consolider.
  const lu = orienter(Array.from({ length: 10 }, (_, i) => lecture('pct-dosage-acide-base', T0 + i * DAY)), 'chimie');
  assert.equal(sc(lu, DEMI).prerequis.find((p) => p.key === EQ)?.situation, 'a-consolider');
  // Jamais travaillé ≠ non vérifiable, même quand aucun exercice n'existe.
  assert.equal(situationPrerequis('chimie/ph-eau/definition-ph', new Set(), undefined), 'a-decouvrir');
  const vide = evaluerSousChapitres([]).etats.find((e) => e.key === 'chimie/ph-eau/definition-ph');
  assert.equal(situationPrerequis('chimie/ph-eau/definition-ph', new Set(), vide), 'a-decouvrir');

  // Les quatre situations ne changent pas l'accès existant : même résultat qu'avant, quel que soit le journal.
  for (const journal of [[], [lecture('maths-arithmetique')], [lecture('maths-complexes')], [lecture('pct-dosage-acide-base')], [...MAITRISE_EQ(), lecture('chimie-ph-eau')]]) {
    const tout = orienter(journal);
    const maitrises = new Set(tout.sousChapitres.filter((x) => x.etat === 'mastered').map((x) => x.key));
    for (const x of tout.sousChapitres) {
      const situations = new Set(x.prerequis.map((p) => p.situation));
      const attendu = !prerequisDirects(x.key, estBloquant).length
        ? 'libre'
        : !x.prerequisManquants.length
          ? 'prerequis-maitrises'
          : situations.has('a-consolider') || situations.has('a-decouvrir')
            ? 'prerequis-manquants'
            : 'prerequis-non-verifiables';
      assert.equal(x.acces, attendu, x.key);
      assert.deepEqual(x.prerequis.filter((p) => p.situation === 'non-verifiable').map((p) => p.key), x.prerequisNonVerifiables, x.key);
      for (const p of x.prerequis) assert.equal(p.situation === 'maitrise', maitrises.has(p.key), `${x.key} ← ${p.key}`);
    }
  }
});

test('orientation : maîtrise réelle → réviser en dernier, et le sous-chapitre cesse d’être un prérequis manquant', () => {
  const o = orienter(MAITRISE_EQ(), 'chimie');
  const eq = sc(o, EQ);
  assert.equal(eq.situation, 'maitrise');
  assert.ok(!sc(o, DEMI).prerequisManquants.includes(EQ));
  // Phase 4.3 : le jour même de la maîtrise, la révision n'est pas due → rien à réviser (pas de répétition inutile).
  assert.equal(eq.revision!.statut, 'a-jour');
  assert.ok(!o.propositions.some((p) => p.key === EQ));
  // À l'échéance du plan (module de révision), la révision est proposée, en dernier, avec des activités qui prouvent.
  const due = orienter(MAITRISE_EQ(), 'chimie', eq.revision!.echeance);
  const rev = due.propositions.find((p) => p.key === EQ)!;
  assert.equal(rev.priorite, 'reviser');
  assert.ok(['revision', 'pratique-autonome'].includes(rev.etape.etape.type));
  assert.ok(rev.etape.activites.length && rev.etape.activites.every(existe));
  assert.ok(rev.etape.activites.every((a) => a.kind === 'quiz' || a.kind === 'seance' || (a.kind === 'lab' && a.mode === 'practice')), 'jamais un cours, des cartes ou un mode guidé');
  assert.equal(due.propositions.at(-1)!.priorite, 'reviser');
  // Le titrage pratiqué (questionnaire) mais pas maîtrisé : il reste à consolider. Depuis la chimie (étape 77), sa
  // compréhension est évaluée par sa séance, proposée à l'étape « Vérifier sa compréhension » (avant le LAB).
  const ti = sc(o, TITRAGE);
  assert.equal(ti.situation, 'a-consolider');
  assert.deepEqual(evaluerSousChapitres(MAITRISE_EQ()).etats.find((e) => e.key === TITRAGE)!.niveauxSansEvaluation, []);
  assert.equal(ti.prochaineEtape!.niveauVise, 'comprehension');
  assert.equal(ti.prochaineEtape!.etape.type, 'verification');
  assert.deepEqual(ti.prochaineEtape!.activites, [{ kind: 'seance', seanceId: 'seance-chimie-dosage-titrage' }]);
  assert.ok(ti.prochaineEtape!.activites.every(existe));
  assert.equal(o.propositions.find((p) => p.key === TITRAGE)!.priorite, 'consolider');
  // Un sous-chapitre maîtrisé n'est jamais « à commencer » ni « bloqué ».
  assert.ok(!peutCommencer(o).includes(EQ));
});

test('orientation : priorités — difficulté d’abord (reprendre l’explication), puis ce dont d’autres dépendent', () => {
  const echecs = orienter([quizAct(DOSAGE, false, T0), quizAct(DOSAGE, false, T0 + DAY)], 'chimie');
  const d = echecs.propositions.filter((p) => p.priorite === 'reprendre-difficulte');
  assert.deepEqual(d.map((p) => p.key).sort(), [EQ, TITRAGE].sort());
  assert.ok(echecs.propositions.slice(0, d.length).every((p) => p.priorite === 'reprendre-difficulte'));
  for (const p of d) {
    assert.ok(['exemple-resolu', 'expliquer'].includes(p.etape.etape.type));
    assert.ok(p.etape.activites.length && p.etape.activites.every((a) => a.kind === 'lesson' && existe(a)), 'on réexplique, on ne réinterroge pas');
  }
  assert.deepEqual(aConsoliderAvantDePoursuivre(echecs).sort(), [EQ, TITRAGE].sort());

  // Une seule réussite : à consolider ; l'équivalence et le titrage débloquent d'autres notions → avant les débuts.
  const une = orienter([quizAct(DOSAGE, true, T0)], 'chimie');
  const premieres = une.propositions.slice(0, 2);
  assert.deepEqual(premieres.map((p) => p.priorite), ['consolider-prerequis', 'consolider-prerequis']);
  for (const p of premieres) {
    assert.equal(p.etape.niveauVise, 'connaissance');
    // Le questionnaire d'abord, puis la séance du sous-chapitre (étape « Vérifier sa compréhension », depuis l'étape 77).
    assert.deepEqual(p.etape.activites[0], { kind: 'quiz', quizId: DOSAGE });
    assert.ok(p.etape.activites.slice(1).every((a) => a.kind === 'seance' && a.seanceId.startsWith('seance-chimie-dosage-')));
  }
  // Difficulté en chimie et pratique commencée sur le module des complexes (dont d'autres dépendent) : la difficulté passe avant.
  const mixte = orienter([quizAct(DOSAGE, false, T0), quizAct(DOSAGE, false, T0 + DAY), quizAct('quiz-maths-complexes-1', true, T0)]);
  assert.ok(mixte.propositions.some((p) => p.priorite === 'consolider-prerequis'));
  assert.equal(mixte.propositions[0].priorite, 'reprendre-difficulte');
  const ordre = ['reprendre-difficulte', 'consolider-prerequis', 'consolider', 'continuer', 'commencer', 'reviser'];
  for (const o of [echecs, une, mixte, orienter(MAITRISE_EQ())]) {
    const rangs = o.propositions.map((p) => ordre.indexOf(p.priorite));
    assert.deepEqual(rangs, [...rangs].sort((a, b) => a - b));
  }
});

test('orientation : prérequis d’une autre matière (mathématiques pour la physique) et arête incertaine jamais bloquante', () => {
  const o = orienter([], 'physique');
  const REPERES = 'physique/newton/reperes-cartesien-frenet';
  assert.ok(sc(o, REPERES).prerequisManquants.includes('maths/derivation/nombre-derive'));
  assert.equal(sc(o, REPERES).situation, 'bloque');
  assert.ok(o.sousChapitres.every((s) => s.subjectId === 'physique'));
  // ln → primitives est incertaine (le programme ne dit pas comment ln est défini) : elle ne bloque pas.
  const ln = sc(orienter([], 'maths'), 'maths/log-exp/logarithme-neperien');
  assert.ok(!ln.prerequisManquants.includes('maths/integrales/primitives'));
});

test('orientation : déterministe, ne modifie pas le journal, ne change rien aux mécanismes existants', () => {
  const acts = [...MAITRISE_EQ(), quizAct('quiz-maths-suites-1', false, T0), lecture('maths-arithmetique')];
  const avant = JSON.stringify(acts);
  const gel = (o: unknown): unknown => (o && typeof o === 'object' ? Object.freeze(Object.values(o).forEach(gel) ?? o) : o);
  gel(acts);
  const sugg = JSON.stringify(suggestQuiz(acts, QUIZZES, ['maths', 'chimie'], new Date(T0 + 3 * DAY)));
  const etats = JSON.stringify(evaluerSousChapitres(acts));
  assert.equal(JSON.stringify(orienter(acts)), JSON.stringify(orienter(acts)));
  assert.equal(JSON.stringify(acts), avant);
  assert.equal(JSON.stringify(suggestQuiz(acts, QUIZZES, ['maths', 'chimie'], new Date(T0 + 3 * DAY))), sugg);
  assert.equal(JSON.stringify(evaluerSousChapitres(acts)), etats);
  // Matière sans référentiel : aucune orientation inventée ; les preuves restent comptées comme non rattachées.
  const en = orienter([quizAct('quiz-anglais-grammar-1', true, T0)], 'anglais');
  assert.deepEqual(en.sousChapitres, []);
  assert.deepEqual(en.propositions, []);
  assert.ok(en.preuvesNonRattachees > 0);
});

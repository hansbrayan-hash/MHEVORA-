import type { Question } from '@/tutor/types';
import { getSeance } from '@/content/seances';
/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TERMINALE_C } from '@/constants/subjects';
import { getLesson, listLessons } from '@/content';
import { dimensionsOf, FAMILY_DIMENSIONS, SUBJECT_FAMILY } from '@/content/objectives';
import { QUIZZES } from '@/content/practice';
import { findSubChapter, REFERENTIELS } from '@/content/referentiel';
import { CORRESPONDANCES } from '@/content/referentiel/correspondances';
import { lessonOutline } from '@/features/learn/lessonModel';
import { CURRICULUM, SIMULATION_ID } from '@/lab/simulations/titration/content';
import { CONSTATS_NON_DIAGNOSTIQUES, NOTES_NON_RETENUES } from './catalogueErreurs';
import {
  CATALOGUE_ERREURS,
  CATEGORIES,
  CATEGORIES_ERREUR,
  categoriesDe,
  erreur,
  erreursDuSousChapitre,
  erreursParChoix,
  erreursParRegleLab,
  etapesDeRemediation,
  NATURES,
  type Erreur,
} from './erreurs';
import { TYPES_ETAPE } from './etapes';
import { estOriente, prerequisTransitifs } from './prerequis';

const REGLES_LAB = fs.readFileSync(path.resolve(__dirname, '..', '..', 'lab', 'simulations', 'titration', 'rules.ts'), 'utf8');
/** Codes d'erreur écrits dans les règles du LAB ; un code construit (`montage.position.${item}`) devient « montage.position.* ». */
const CODES_LAB = [...new Set([...REGLES_LAB.matchAll(/code: (['`])([^'`]+)\1/g)].map((m) => m[2].replace(/\$\{[^}]+\}/g, '*')))];
/**
 * Compétence enregistrée par chaque famille de règles (relevée dans rules.ts : « competencyId: K.… »), pour vérifier
 * qu'une erreur détectée par le LAB est rattachée au sous-chapitre de cette compétence.
 */
const COMPETENCE_DES_REGLES: [string, string][] = [
  ['materiel.', 'pct.dosage.materiel'],
  ['montage.', 'pct.dosage.montage'],
  ['preparation.', 'pct.dosage.protocole'],
  ['solutions.indicateur.', 'pct.dosage.indicateur'],
  ['solutions.', 'pct.dosage.protocole'],
  ['titrage.', 'pct.dosage.equivalence'],
  ['lecture.', 'pct.dosage.lecture'],
  ['calcul.', 'pct.dosage.calcul'],
];
const competenceDeLaRegle = (code: string) => COMPETENCE_DES_REGLES.find(([p]) => code.startsWith(p))?.[1];
/** Un code existe s'il est écrit tel quel, s'il appartient à une famille construite, ou s'il désigne une famille existante. */
const codeExiste = (code: string) =>
  CODES_LAB.includes(code) ||
  CODES_LAB.some((c) => c.endsWith('.*') && code.startsWith(c.slice(0, -1))) ||
  (code.endsWith('.*') && CODES_LAB.some((c) => c.startsWith(code.slice(0, -1))));
/** Détecteurs du catalogue qui couvrent un code du LAB (une famille construite est couverte si l'un de ses codes l'est). */
const codeCouvert = (code: string) =>
  code.endsWith('.*')
    ? CATALOGUE_ERREURS.some((e) => e.detection.some((d) => d.kind === 'regle-lab' && (d.code.startsWith(code.slice(0, -1)) || (d.code.endsWith('.*') && code.startsWith(d.code.slice(0, -1))))))
    : erreursParRegleLab(SIMULATION_ID, code).length > 0;
const questionExiste = (itemId: string) => {
  const [quizId, qId] = itemId.split(/\.(?=q\d+$)/);
  return QUIZZES.find((q) => q.id === quizId)?.questions.find((q) => q.id === qId);
};

/** Notes « attention » de tous les cours : « coursId#partie#rang » → texte. */
function notesAttention(): Map<string, string> {
  const out = new Map<string, string>();
  for (const l of listLessons()) {
    const outline = lessonOutline(l.blocks);
    const rangs = new Map<number, number>();
    l.blocks.forEach((b, i) => {
      if (b.type !== 'note' || b.kind !== 'attention') return;
      const partie = [...outline].reverse().find((o) => o.blockIndex < i)?.number ?? 0;
      const rang = (rangs.get(partie) ?? 0) + 1;
      rangs.set(partie, rang);
      out.set(`${l.id}#${partie}#${rang}`, b.text);
    });
  }
  return out;
}

const textes = (e: Erreur) => [e.description, e.raisonnementErrone, e.difficulte, e.bonneDemarche, e.remediation.strategie, e.preuveDeCorrection.critere];

test('erreurs : quinze catégories, cinq natures, utilisables dans toutes les familles de matières', () => {
  assert.equal(CATEGORIES_ERREUR.length, 15);
  for (const c of CATEGORIES_ERREUR) {
    const i = CATEGORIES[c];
    assert.ok(i.label && i.description && i.question, c);
    assert.ok(i.familles.length > 0);
    assert.ok(i.remediation.length > 0 && i.remediation.every((t) => TYPES_ETAPE.includes(t)), `${c} : étape inconnue`);
  }
  for (const famille of Object.keys(FAMILY_DIMENSIONS) as (keyof typeof FAMILY_DIMENSIONS)[]) {
    const n = CATEGORIES_ERREUR.filter((c) => CATEGORIES[c].familles.includes(famille)).length;
    assert.ok(n >= 8, `famille ${famille} : seulement ${n} catégories`);
  }
  // Les 11 matières (dont celles sans référentiel détaillé) ont leurs catégories.
  for (const s of TERMINALE_C) assert.ok(categoriesDe(s).length >= 8, s);
  assert.ok(categoriesDe('anglais').includes('langue'));
  assert.ok(!categoriesDe('maths').includes('langue'));
  assert.deepEqual(Object.keys(NATURES).sort(), ['conception-erronee', 'inattention', 'interference', 'lacune', 'procedure']);
});

test('erreurs : chaque entrée est complète, cohérente avec le référentiel, le déroulé (phase A) et le graphe (phase B)', () => {
  const ids = new Set<string>();
  for (const e of CATALOGUE_ERREURS) {
    assert.match(e.id, /^[a-z-]+\.[a-z0-9-]+\.[a-z0-9-]+$/, e.id);
    assert.ok(!ids.has(e.id), `${e.id} en double`);
    ids.add(e.id);
    assert.ok(e.id.startsWith(`${e.matiere}.`), `${e.id} : préfixe différent de la matière`);
    for (const t of textes(e)) assert.ok(t && t.trim().length > 10, `${e.id} : texte manquant`);
    assert.ok(e.natures.length > 0 && new Set(e.natures).size === e.natures.length && e.natures.every((n) => n in NATURES));
    assert.ok(CATEGORIES[e.categorie].familles.includes(SUBJECT_FAMILY[e.matiere]), `${e.id} : catégorie hors de la famille de la matière`);
    // Sous-chapitres réels, de la bonne matière ; aucun seulement si la matière n'a pas de référentiel.
    if (REFERENTIELS[e.matiere]) {
      assert.ok(e.sousChapitres.length > 0, `${e.id} : aucun sous-chapitre`);
      for (const k of e.sousChapitres) assert.equal(findSubChapter(k)?.subjectId, e.matiere, `${e.id} : ${k}`);
    } else {
      assert.deepEqual(e.sousChapitres, []);
      assert.ok(e.chapitre, `${e.id} : chapitre du programme manquant`);
    }
    assert.ok(dimensionsOf(e.matiere).some((d) => d.id === e.preuveDeCorrection.niveau), `${e.id} : niveau hors de la famille`);
    assert.ok(etapesDeRemediation(e).every((t) => TYPES_ETAPE.includes(t)));
    // Un prérequis à revoir est un vrai prérequis (graphe de la phase B) d'un des sous-chapitres.
    for (const p of e.remediation.prerequisARevoir ?? [])
      assert.ok(e.sousChapitres.some((k) => prerequisTransitifs(k, estOriente).has(p)), `${e.id} : ${p} n'est pas un prérequis`);
    assert.equal(e.verification, 'redige-mhevora', 'aucune entrée n’a été relue par un enseignant');
    // Aucune prétention d'observation ou de statistique.
    for (const t of textes(e)) assert.ok(!/\d+\s?%|la plupart des élèves|observé chez|souvent observ/i.test(t), `${e.id} : ${t}`);
  }
  assert.equal(erreur('maths.complexes.module-somme')?.categorie, 'generalisation-abusive');
  assert.equal(erreur('inconnue'), undefined);
});

test('erreurs : chaque entrée cite une source MHÉVORA qui existe vraiment (aucune erreur inventée)', () => {
  const notes = notesAttention();
  for (const e of CATALOGUE_ERREURS) {
    assert.ok(e.sources.length > 0, `${e.id} : sans source`);
    for (const s of e.sources) {
      if (s.kind === 'note-cours') {
        assert.ok(getLesson(s.lessonId), `${e.id} : cours ${s.lessonId} introuvable`);
        const textesPartie = [...notes].filter(([k]) => k.startsWith(`${s.lessonId}#${s.section}#`)).map(([, t]) => t);
        assert.ok(textesPartie.some((t) => t.includes(s.extrait)), `${e.id} : extrait introuvable dans ${s.lessonId}#${s.section}`);
      } else if (s.kind === 'regle-lab') {
        assert.equal(s.simulationId, SIMULATION_ID);
        assert.ok(codeExiste(s.code), `${e.id} : règle ${s.code} introuvable`);
      } else if (s.kind === 'seance') {
        // L'explication ciblée existe et c'est bien celle que la séance donne pour cette erreur.
        const se = getSeance(s.seanceId);
        assert.ok(se, `${e.id} : séance ${s.seanceId} introuvable`);
        assert.ok(se!.explications.some((x) => x.id === s.explicationId), `${e.id} : explication ${s.explicationId} introuvable`);
        assert.ok(se!.hypotheses.some((h) => h.erreurId === e.id && h.explication === s.explicationId), `${e.id} : l'explication ne vise pas cette erreur`);
      } else {
        assert.ok(questionExiste(s.itemId)?.explanation, `${e.id} : question ${s.itemId} introuvable`);
      }
    }
  }
});

test('erreurs : toutes les notes « attention » des cours sont examinées (retenues ou écartées avec une raison)', () => {
  const notes = notesAttention();
  assert.equal(notes.size, 41, '36 notes + 3 notes des compléments de cours de la phase I + 2 notes des méthodes détaillées (étape 80)');
  const retenues = new Set(CATALOGUE_ERREURS.flatMap((e) => e.sources.flatMap((s) => (s.kind === 'note-cours' ? [`${s.lessonId}#${s.section}`] : []))));
  for (const k of notes.keys()) {
    const partie = k.split('#').slice(0, 2).join('#');
    const ecartee = k in NOTES_NON_RETENUES;
    assert.ok(retenues.has(partie) !== ecartee, `${k} : ni retenue ni écartée, ou les deux`);
  }
  for (const [k, raison] of Object.entries(NOTES_NON_RETENUES)) {
    assert.ok(notes.has(k), `${k} : note introuvable`);
    assert.ok(raison.length > 20);
  }
});

test('erreurs : rattachement aux sous-chapitres confirmé par la cartographie des contenus (jamais forcé)', () => {
  for (const e of CATALOGUE_ERREURS) {
    const refs = new Set<string>();
    for (const s of e.sources) {
      if (s.kind === 'note-cours') refs.add(`section:${s.lessonId}#${s.section}`);
      if (s.kind === 'explication-question') refs.add(`question:${s.itemId}`);
      if (s.kind === 'regle-lab') refs.add(`competence:${competenceDeLaRegle(s.code)}`);
      if (s.kind === 'seance') refs.add(`competence:${getSeance(s.seanceId)?.competencyId}`);
    }
    for (const d of e.detection) {
      if (d.kind === 'distracteur') refs.add(`question:${d.itemId}`);
      else if (d.kind === 'seance') for (const q of d.questionIds) refs.add(`tache:${d.seanceId}.${q}`);
      else refs.add(`competence:${competenceDeLaRegle(d.code)}`);
    }
    for (const a of e.preuveDeCorrection.attestePar) refs.add(a);
    const lies = new Set([...refs].flatMap((r) => (CORRESPONDANCES[r] ?? []).filter((l) => l.nature !== 'evocation').map((l) => l.sousChapitre)));
    for (const k of e.sousChapitres) assert.ok(lies.has(k), `${e.id} → ${k} : aucun contenu source n'y est lié`);
  }
});

test('erreurs : détecteurs et preuves de correction désignent des éléments réels ; règles du LAB toutes examinées', () => {
  const competencesLab = new Set(CURRICULUM.competencies.map((c) => c.id));
  for (const e of CATALOGUE_ERREURS) {
    for (const d of e.detection) {
      if (d.kind === 'distracteur') {
        const q = questionExiste(d.itemId);
        assert.ok(q, `${e.id} : ${d.itemId}`);
        assert.ok(d.choix.length > 0 && d.choix.every((c) => c >= 0 && c < q.choices.length && c !== q.answer), `${e.id} : choix invalide (ou bonne réponse)`);
        assert.ok(d.justification.length > 15);
      } else if (d.kind === 'seance') {
        // Chaque question citée existe, est évaluée, et une de ses réponses typiques suggère bien cette erreur.
        const se = getSeance(d.seanceId);
        assert.ok(se, `${e.id} : séance ${d.seanceId}`);
        const hyps = new Set(se!.hypotheses.filter((h) => h.erreurId === e.id).map((h) => h.id));
        assert.ok(hyps.size > 0, `${e.id} : aucune hypothèse de la séance ne vise cette erreur`);
        assert.ok(d.questionIds.length > 0 && d.justification.length > 15);
        for (const id of d.questionIds) {
          const tache: Question | undefined = se!.questions.find((x) => x.id === id);
          assert.ok(tache?.evaluation, `${e.id} : ${id} n'est pas une question évaluée de la séance`);
          assert.ok(tache!.diagnostics?.some((dg) => dg.hypotheses.some((h) => hyps.has(h))), `${e.id} : ${id} ne suggère pas cette erreur`);
        }
      } else {
        assert.equal(d.simulationId, SIMULATION_ID);
        assert.ok(codeExiste(d.code), `${e.id} : code ${d.code}`);
        assert.ok(!(d.code in CONSTATS_NON_DIAGNOSTIQUES));
      }
    }
    for (const a of e.preuveDeCorrection.attestePar) {
      if (a.startsWith('question:')) assert.ok(questionExiste(a.slice('question:'.length)), `${e.id} : ${a}`);
      else if (a.startsWith('competence:')) assert.ok(competencesLab.has(a.slice('competence:'.length)), `${e.id} : ${a}`);
      else if (a.startsWith('tache:')) {
        const [seanceId, qid] = a.slice('tache:'.length).split('.');
        assert.ok(getSeance(seanceId)?.questions.find((q) => q.id === qid)?.evaluation, `${e.id} : ${a} n'est pas une question évaluée`);
      }
      else assert.fail(`${e.id} : référence de preuve inconnue ${a}`);
    }
  }
  // Chaque code d'erreur du LAB : rattaché à une erreur du catalogue, ou déclaré sans cause diagnostiquable.
  for (const code of CODES_LAB) {
    const couvert = codeCouvert(code);
    assert.ok(couvert !== code in CONSTATS_NON_DIAGNOSTIQUES, `${code} : ni rattaché ni déclaré non diagnostique (ou les deux)`);
  }
  for (const c of Object.keys(CONSTATS_NON_DIAGNOSTIQUES)) assert.ok(CODES_LAB.includes(c), c);
});

test('erreurs : identification par une règle du LAB (la plus précise) et par un choix de réponse', () => {
  assert.deepEqual(erreursParRegleLab(SIMULATION_ID, 'solutions.indicateur.aucun').map((x) => x.erreur.id), ['chimie.dosage.indicateur-absent']);
  assert.deepEqual(erreursParRegleLab(SIMULATION_ID, 'solutions.indicateur.helianthine').map((x) => x.erreur.id), ['chimie.dosage.indicateur-inadapte']);
  assert.deepEqual(erreursParRegleLab(SIMULATION_ID, 'calcul.inversion').map((x) => [x.erreur.id, x.certitude]), [['chimie.dosage.inversion-volumes', 'identifiee']]);
  assert.deepEqual(erreursParRegleLab(SIMULATION_ID, 'lecture.menisque').map((x) => x.certitude), ['hypothese']);
  assert.deepEqual(erreursParRegleLab(SIMULATION_ID, 'calcul.faux'), []);
  assert.deepEqual(erreursParRegleLab('autre-simulation', 'calcul.inversion'), []);
  assert.deepEqual(erreursParChoix('quiz-maths-complexes-1.q1', 1).map((e) => e.id), ['maths.complexes.module-somme']);
  assert.deepEqual(erreursParChoix('quiz-maths-complexes-1.q1', 2), [], '25 : oubli de la racine, aucune erreur documentée');
  assert.deepEqual(erreursDuSousChapitre('chimie/acide-base/equivalence').length > 3, true);
  // Depuis l'étape 78, l'informatique a ses séances (et leurs erreurs) : le cas « aucune erreur » se lit en SVTEEHB.
  assert.deepEqual(erreursDuSousChapitre('philosophie/politique/justice'), [], 'aucune erreur documentée pour ce sous-chapitre');
  // Matières couvertes : pas seulement les mathématiques et la physique.
  const matieres = new Set(CATALOGUE_ERREURS.map((e) => e.matiere));
  for (const m of ['maths', 'physique', 'chimie', 'informatique', 'philosophie', 'anglais'] as const) assert.ok(matieres.has(m), m);
});

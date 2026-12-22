import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PROGRAMME_TLE } from '../programme';
import { listLessons } from '../index';
import { DECKS, QUIZZES } from '../practice';
import { SEANCES } from '../seances';
import { lessonOutline } from '@/features/learn/lessonModel';
import { CURRICULUM, SIMULATION_ID } from '@/lab/simulations/titration/content';
import { findSubChapter, listSubChapters } from './index';
import {
  CORRESPONDANCES,
  contenusDe,
  contenusMultiples,
  familleDe,
  liensIncertains,
  MATIERE_DE_REFERENCE,
  MATIERES_CARTOGRAPHIEES,
  COUVERTURE_COMBINEE,
  INCERTITUDES_PROGRAMME,
  niveauCouverture,
  PREREQUIS_MOBILISES,
  SANS_CORRESPONDANCE,
  TITRES_SECTIONS,
} from './correspondances';

/** Tous les contenus existants d'une matière, sous forme de références (même écriture que correspondances.ts). */
function contenusExistants(subjectId: string): string[] {
  const refs: string[] = [];
  for (const c of PROGRAMME_TLE[subjectId as keyof typeof PROGRAMME_TLE] ?? []) {
    for (const n of c.notions ?? []) refs.push(`notion:${subjectId}/${n.id}`);
    for (const k of c.competencies ?? []) refs.push(`competence:${k.id}`);
  }
  if (CURRICULUM.subjectId === subjectId) for (const k of CURRICULUM.competencies) refs.push(`competence:${k.id}`);
  for (const l of listLessons().filter((x) => x.subjectId === subjectId)) {
    for (const o of lessonOutline(l.blocks)) refs.push(`section:${l.id}#${o.number}`);
  }
  for (const q of QUIZZES.filter((x) => x.subjectId === subjectId)) for (const x of q.questions) refs.push(`question:${q.id}.${x.id}`);
  for (const d of DECKS.filter((x) => x.subjectId === subjectId)) for (const x of d.cards) refs.push(`carte:${d.id}.${x.id}`);
  if (CURRICULUM.subjectId === subjectId) refs.push(`simulation:${SIMULATION_ID}`);
  for (const se of SEANCES.filter((x) => x.subjectId === subjectId)) for (const x of se.questions) if (x.evaluation) refs.push(`tache:${se.id}.${x.id}`);
  return [...new Set(refs)];
}

const toutesLesRefs = () => [...Object.keys(CORRESPONDANCES), ...Object.keys(SANS_CORRESPONDANCE)];

test('correspondances : chaque lien vise un des 242 sous-chapitres validés, dans la même matière', () => {
  assert.equal(listSubChapters().length, 242, 'les sous-chapitres validés ne changent pas');
  for (const [ref, liens] of Object.entries(CORRESPONDANCES)) {
    assert.ok(liens.length > 0, `${ref} : aucun lien (il devrait alors être dans SANS_CORRESPONDANCE)`);
    const vus = new Set<string>();
    for (const l of liens) {
      const sc = findSubChapter(l.sousChapitre);
      assert.ok(sc, `${ref} → ${l.sousChapitre} : sous-chapitre inconnu`);
      assert.equal(sc!.subjectId, MATIERE_DE_REFERENCE[ref], `${ref} → ${l.sousChapitre} : lien hors de la matière`);
      assert.ok(!vus.has(l.sousChapitre), `${ref} → ${l.sousChapitre} : lien en double`);
      vus.add(l.sousChapitre);
    }
  }
});

test('correspondances : chaque contenu existant des 6 matières est soit relié, soit déclaré sans correspondance (jamais les deux)', () => {
  for (const s of MATIERES_CARTOGRAPHIEES) {
    for (const ref of contenusExistants(s)) {
      const relie = ref in CORRESPONDANCES;
      const sans = ref in SANS_CORRESPONDANCE;
      assert.ok(relie || sans, `${s} : ${ref} n'est pas cartographié`);
      assert.ok(!(relie && sans), `${ref} : à la fois relié et sans correspondance`);
    }
  }
});

test('correspondances : aucune référence inventée (toutes désignent un contenu qui existe)', () => {
  const existants = new Set(MATIERES_CARTOGRAPHIEES.flatMap((s) => contenusExistants(s)));
  for (const ref of toutesLesRefs()) assert.ok(existants.has(ref), `${ref} : ce contenu n'existe pas`);
  const familles = new Set(['notion', 'competence', 'section', 'question', 'carte', 'simulation', 'tache']);
  for (const ref of toutesLesRefs()) assert.ok(familles.has(familleDe(ref)), `${ref} : famille inconnue`);
});

test('correspondances : les parties de cours gardent le numéro et le titre relevés lors de la cartographie', () => {
  const actuels: Record<string, string> = {};
  for (const l of listLessons().filter((x) => (MATIERES_CARTOGRAPHIEES as readonly string[]).includes(x.subjectId))) {
    for (const o of lessonOutline(l.blocks)) actuels[`${l.id}#${o.number}`] = o.title;
  }
  assert.deepEqual(TITRES_SECTIONS, actuels);
});

test('correspondances : toute décision autre qu’un lien direct est justifiée ; un lien incertain dit ce qui manque', () => {
  for (const [ref, liens] of Object.entries(CORRESPONDANCES)) {
    for (const l of liens) {
      if (l.nature !== 'directe') assert.ok(l.justification && l.justification.length > 10, `${ref} → ${l.sousChapitre} (${l.nature}) : justification manquante`);
    }
  }
  for (const { ref, lien } of liensIncertains()) assert.ok(/Manque\s*:/.test(lien.justification ?? ''), `${ref} → ${lien.sousChapitre} : l'information manquante n'est pas dite`);
  for (const [ref, raison] of Object.entries(SANS_CORRESPONDANCE)) assert.ok(raison.length > 10, ref);
});

test('correspondances : prérequis mobilisés par les cours, couvertures combinées et incertitudes de programme cohérents', () => {
  const cours = new Set(listLessons().map((l) => l.id));
  for (const [id, liens] of Object.entries(PREREQUIS_MOBILISES)) {
    assert.ok(cours.has(id), `${id} : cours inconnu`);
    for (const l of liens) {
      assert.ok(findSubChapter(l.sousChapitre), `${id} → ${l.sousChapitre} : sous-chapitre inconnu`);
      assert.equal(l.nature, 'prerequis');
      assert.ok(l.justification && l.justification.length > 10, `${id} → ${l.sousChapitre} : justification manquante`);
    }
  }
  for (const [sc, pourquoi] of Object.entries(COUVERTURE_COMBINEE)) {
    assert.ok(findSubChapter(sc), sc);
    assert.ok(pourquoi.length > 10, sc);
    const ens = contenusDe(sc).filter((c) => ['section', 'simulation'].includes(familleDe(c.ref)));
    assert.ok(!ens.some((c) => c.lien.nature === 'directe'), `${sc} : déjà couvert directement, la combinaison est inutile`);
    assert.ok(ens.filter((c) => c.lien.nature === 'partielle').length >= 2, `${sc} : une combinaison demande au moins deux parties partielles`);
    assert.equal(niveauCouverture(sc), 'couvert-par-combinaison');
  }
  for (const [sc, info] of Object.entries(INCERTITUDES_PROGRAMME)) {
    assert.ok(findSubChapter(sc), sc);
    assert.ok(info.constat.length > 10 && info.manque.length > 10, sc);
  }
});

test('correspondances : cas de contrôle (décisions D et E, MRUV, dénombrement, concepts voisins non confondus)', () => {
  assert.ok(contenusDe('philosophie/methodologie/techniques-etude-texte').some((c) => c.ref === 'section:philo-methodologie#4'));
  assert.deepEqual(
    liensDe('section:philo-politique-liberte#1').map((l) => l.sousChapitre),
    ['philosophie/politique/etat', 'philosophie/politique/droit', 'philosophie/politique/justice', 'philosophie/politique/pouvoir'],
  );
  const sim = liensDe(`simulation:${SIMULATION_ID}`);
  assert.ok(sim.every((l) => l.sousChapitre.startsWith('chimie/acide-base/')));
  // MRUV : prérequis de la chute libre, jamais présenté comme enseignement direct d'un sous-chapitre.
  for (const n of [2, 3, 4]) assert.ok(liensDe(`section:physique-mruv#${n}`).every((l) => l.nature === 'prerequis'));
  // Dénombrement : hors programme reçu, mais prérequis réel de la loi binomiale.
  assert.equal(liensDe('section:maths-probabilites#1')[0].nature, 'prerequis');
  // Recherche dichotomique ≠ recherche séquentielle : aucune correspondance.
  assert.ok('question:quiz-info-algo-1.q3' in SANS_CORRESPONDANCE);
  // Apparaître dans une formule n'est pas être enseigné : f″ ne couvre pas les dérivées successives.
  assert.ok(liensDe('section:maths-derivation#3').some((l) => l.sousChapitre.endsWith('derivees-successives') && l.nature === 'evocation'));
  // Phase I : la partie 2 du cours les enseigne désormais ; l'évocation de la partie 3 reste une évocation.
  assert.equal(niveauCouverture('maths/derivation/derivees-successives'), 'couvert');
  // Phase E : la tangente a une séance mais pas de cours ; une clé sans aucun contenu reste « absent ».
  // Phase I : la tangente a reçu son complément de cours (règle du dédoublement).
  assert.equal(niveauCouverture('maths/coniques/tangente'), 'couvert');
  assert.equal(niveauCouverture('maths/inexistant/rien'), 'absent');
  assert.ok(contenusMultiples().some((c) => c.ref === 'section:maths-statistiques#4'));
});

function liensDe(ref: string) {
  return CORRESPONDANCES[ref] ?? [];
}

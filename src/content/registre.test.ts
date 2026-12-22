import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TERMINALE_C } from '@/constants/subjects';
import { CURRICULUM as DOSAGE, SIMULATION_ID as DOSAGE_ID } from '@/lab/simulations/titration/content';
import { listLessons } from './index';
import { CHAPTER_GUIDES } from './objectives';
import { DECKS, QUIZZES } from './practice';
import { COMPETENCY_NOTIONS, PROGRAMME_TLE, RETIRED_CHAPTERS, RETIRED_NOTIONS } from './programme';
import { listSubChapters } from './referentiel';
import { REGISTRE_2026_12_15, REGISTRE_RETIRES } from './registre.snapshot';

/**
 * Garde-fou : aucun identifiant enregistré dans l'historique des élèves ne doit disparaître.
 * Un identifiant ne peut sortir du programme qu'en étant inscrit dans REGISTRE_RETIRES (avec sa raison).
 */
type Famille = keyof typeof REGISTRE_2026_12_15;

function identifiantsActuels(): Record<Famille, Set<string>> {
  const chapters = new Set<string>();
  const notions = new Set<string>();
  const competencies = new Set<string>(Object.keys(COMPETENCY_NOTIONS));
  for (const [s, list] of Object.entries(PROGRAMME_TLE)) {
    for (const c of list ?? []) {
      chapters.add(`${s}/${c.id}`);
      for (const n of c.notions ?? []) notions.add(`${s}/${n.id}`);
      for (const k of c.competencies ?? []) competencies.add(k.id);
    }
  }
  return {
    subjects: new Set([...TERMINALE_C, ...Object.keys(PROGRAMME_TLE)]),
    chapters,
    notions,
    competencies,
    lessons: new Set(listLessons().map((l) => l.id)),
    quizItems: new Set(QUIZZES.flatMap((q) => [q.id, ...q.questions.map((x) => `${q.id}.${x.id}`)])),
    deckItems: new Set(DECKS.flatMap((d) => [d.id, ...d.cards.map((c) => `${d.id}.${c.id}`)])),
    simulations: new Set([DOSAGE_ID]),
    simulationCompetencies: new Set(DOSAGE.competencies.map((k) => k.id)),
    guides: new Set(Object.keys(CHAPTER_GUIDES)),
    subChapters: new Set(listSubChapters().map((s) => s.key)),
  };
}

test('registre : aucun identifiant existant ne disparaît (sauf retrait volontaire inscrit avec sa raison)', () => {
  const actuels = identifiantsActuels();
  for (const famille of Object.keys(REGISTRE_2026_12_15) as Famille[]) {
    const retires = new Set(REGISTRE_RETIRES[famille]?.ids ?? []);
    for (const id of REGISTRE_2026_12_15[famille]) {
      assert.ok(actuels[famille].has(id) || retires.has(id), `${famille} : l'identifiant « ${id} » a disparu sans être inscrit comme retiré`);
    }
  }
});

test('registre : les retraits sont réels, justifiés, et les chapitres et notions retirés gardent un libellé lisible', () => {
  const actuels = identifiantsActuels();
  for (const [famille, { ids, raison }] of Object.entries(REGISTRE_RETIRES)) {
    assert.ok(raison.length > 10, famille);
    for (const id of ids) {
      assert.ok((REGISTRE_2026_12_15[famille as Famille] as readonly string[]).includes(id), `${id} doit rester dans le registre`);
      assert.ok(!actuels[famille as Famille].has(id), `${id} est inscrit comme retiré mais existe encore`);
    }
  }
  for (const id of REGISTRE_RETIRES.chapters?.ids ?? []) {
    const [s, c] = id.split('/') as [keyof typeof RETIRED_CHAPTERS, string];
    assert.ok(RETIRED_CHAPTERS[s]?.[c], `chapitre retiré sans libellé : ${id}`);
  }
  for (const id of REGISTRE_RETIRES.notions?.ids ?? []) {
    const [s, n] = id.split('/') as [keyof typeof RETIRED_NOTIONS, string];
    assert.ok(RETIRED_NOTIONS[s]?.[n], `notion retirée sans libellé : ${id}`);
  }
});

test('registre : les 242 sous-chapitres validés le 15 décembre 2026 sont tous protégés', () => {
  const inscrits = new Set<string>(REGISTRE_2026_12_15.subChapters);
  assert.equal(inscrits.size, 242);
  for (const s of listSubChapters()) assert.ok(inscrits.has(s.key), `sous-chapitre non inscrit au registre : ${s.key}`);
});

test('registre : une notion est unique dans sa matière (l’historique la retrouve par matière)', () => {
  for (const [s, list] of Object.entries(PROGRAMME_TLE)) {
    const ids = (list ?? []).flatMap((c) => (c.notions ?? []).map((n) => n.id));
    assert.equal(new Set(ids).size, ids.length, `notion en double dans ${s}`);
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subjectCovers, TERMINALE_C } from '@/constants/subjects';
import { DECKS, practiceForChapter, QUIZZES } from './practice';
import { PROGRAMME_TLE } from './programme';

/** Questionnaires et flashcards rattachés à leur VRAI chapitre (chapterId des données), sans invention. */

test('chapitres : chaque questionnaire et chaque série de flashcards a un chapitre réel du programme', () => {
  for (const x of [...QUIZZES, ...DECKS]) {
    const chapters = PROGRAMME_TLE[x.subjectId] ?? [];
    assert.ok(chapters.some((c) => c.id === x.chapterId), `${x.id} → ${x.subjectId}/${x.chapterId} absent du programme`);
  }
});

test('chapitres : chaque activité apparaît dans exactement UN chapitre de sa matière, et nulle part ailleurs', () => {
  // Matières proposées à l'élève (l'ancienne « PCT » regroupée ne sert qu'à relire d'anciennes données).
  for (const x of [...QUIZZES, ...DECKS]) {
    let count = 0;
    for (const subjectId of TERMINALE_C) {
      for (const c of PROGRAMME_TLE[subjectId] ?? []) {
        const p = practiceForChapter(subjectId as never, c.id, subjectCovers);
        const found = [...p.quizzes, ...p.decks].filter((y) => y.id === x.id).length;
        if (found) assert.equal(subjectId, x.subjectId, `${x.id} ne doit pas apparaître en ${subjectId}`);
        count += found;
      }
    }
    assert.equal(count, 1, `${x.id} : ${count} rattachement(s)`);
  }
});

test('chapitres : cas réel « Maths : 0 chapitre avec contenu » → Suites, Nombres complexes et Dérivation ont du contenu', () => {
  const ids = (ch: string) => {
    const p = practiceForChapter('maths', ch, subjectCovers);
    return [...p.quizzes, ...p.decks].map((x) => x.id);
  };
  assert.deepEqual(ids('suites'), ['quiz-maths-suites-1']);
  assert.deepEqual(ids('complexes'), ['quiz-maths-complexes-1']);
  assert.deepEqual(ids('derivation'), ['cards-maths-derivees']);
  assert.deepEqual(ids('integrales'), [], 'un chapitre sans contenu reste vide');
  // Une autre matière n'emprunte jamais le contenu d'un chapitre de même identifiant.
  assert.deepEqual(practiceForChapter('physique', 'suites', subjectCovers).quizzes, []);
});

test('Géographie : les chapitres d’histoire sont retirés, l’historique reste lisible', async () => {
  const { chaptersOf, chapterLabel, findChapter, RETIRED_CHAPTERS } = await import('./programme');
  const ids = chaptersOf('histoire-geo').map((c) => c.id);
  assert.ok(!ids.includes('relations-internationales') && !ids.includes('decolonisation'));
  assert.ok(ids.length > 0);
  assert.equal(findChapter('histoire-geo', 'decolonisation'), undefined);
  // Une activité ancienne rattachée à un chapitre retiré garde un libellé lisible.
  assert.equal(chapterLabel('histoire-geo', 'decolonisation'), RETIRED_CHAPTERS['histoire-geo']!.decolonisation);
  // Aucun identifiant retiré ne réapparaît dans le programme.
  for (const id of Object.keys(RETIRED_CHAPTERS['histoire-geo']!)) assert.ok(!ids.includes(id), id);
});

test('Géographie : les 6 chapitres du programme reçu, anciens identifiants conservés, aucun cours inventé', () => {
  const geo = PROGRAMME_TLE['histoire-geo'] ?? [];
  assert.deepEqual(geo.map((c) => c.id), ['diversite-cameroun', 'activites-traditionnelles', 'economie-moderne', 'mondialisation', 'puissances', 'afrique-developpement']);
  // Les notions déjà suivies chez les élèves gardent leur identifiant.
  const notionIds = geo.flatMap((c) => (c.notions ?? []).map((x) => x.id));
  for (const id of ['mondialisation', 'puissances', 'developpement']) assert.ok(notionIds.includes(id), id);
  for (const c of geo) assert.deepEqual(c.lessonIds, [], `${c.id} : aucun cours n'existe encore`);
});

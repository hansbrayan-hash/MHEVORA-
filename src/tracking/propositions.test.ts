import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findSubChapter } from '@/content/referentiel';
import { orienter } from '@/tracking/orientation';
import type { Activity } from '@/tracking/types';
import { journalRetenu, prerequisConseilles, propositionsAAfficher, vueDActivite } from './propositions';

const AUJ = new Date(2026, 11, 22, 9).getTime();

test('accueil : les propositions viennent du moteur d’orientation, dans son ordre, filtrées par matière', () => {
  const vues = propositionsAAfficher([], { matieres: ['maths'] }, AUJ);
  assert.ok(vues.length > 0);
  assert.ok(vues.every((v) => v.subjectId === 'maths'));
  const moteur = orienter([], undefined, AUJ).propositions.filter((p) => findSubChapter(p.key)?.subjectId === 'maths');
  assert.deepEqual(vues.map((v) => v.key), moteur.map((p) => p.key), 'aucun réordonnancement : un seul professeur');
  // Journal vide : on commence par enseigner.
  assert.equal(vues[0].decision, 'apprendre-notion');
  assert.equal(vues[0].libelleDecision, 'Apprendre une nouvelle notion');
});

test('chapitre : seulement les sous-chapitres du chapitre ; chaque lien mène à un contenu qui existe', () => {
  const vues = propositionsAAfficher([], { subjectId: 'maths', chapterId: 'barycentres' }, AUJ);
  assert.ok(vues.length > 0);
  for (const v of vues) {
    assert.equal(findSubChapter(v.key)?.chapterId, 'barycentres');
    assert.ok(v.activite.titre && v.activite.type);
    assert.ok(['/lecon/[id]', '/entrainement/[id]', '/seance/[id]', '/lab/[id]'].includes(v.activite.lien.pathname));
  }
  // Sur tout le référentiel, aucune proposition affichée ne pointe vers un contenu introuvable.
  for (const v of propositionsAAfficher([], {}, AUJ)) assert.ok(v.activite.lien.params.id);
});

test('une matière sans référentiel n’a pas de proposition (l’accueil garde alors sa suggestion de questionnaire)', () => {
  assert.deepEqual(propositionsAAfficher([], { matieres: ['anglais'] }, AUJ), []);
});

test('les activités supprimées ou à confirmer sont ignorées, comme par les moteurs', () => {
  const a = { id: 'x', deleted: true, classification: { status: 'confirmed' } } as unknown as Activity;
  const b = { id: 'y', classification: { status: 'pending' } } as unknown as Activity;
  assert.deepEqual(journalRetenu([a, b]), []);
});

test('une activité dont le contenu est introuvable n’est jamais affichée', () => {
  assert.equal(vueDActivite({ kind: 'quiz', quizId: 'inexistant' }), null);
  assert.equal(vueDActivite({ kind: 'seance', seanceId: 'inexistante' }), null);
  assert.equal(vueDActivite({ kind: 'lesson', lessonId: 'inexistant', section: 0 }), null);
  assert.equal(vueDActivite({ kind: 'seance', seanceId: 'seance-maths-barycentres-points' })?.lien.pathname, '/seance/[id]');
});

test('prérequis d’un chapitre : de simples conseils, pris hors du chapitre, jamais le chapitre lui-même', () => {
  const conseils = propositionsAAfficher([], { subjectId: 'maths', chapterId: 'barycentres' }, AUJ);
  assert.ok(conseils.length > 0, 'le chapitre reste proposé même sans prérequis acquis');
  for (const c of prerequisConseilles([], 'maths', 'barycentres', AUJ)) assert.notEqual(findSubChapter(c.key)?.chapterId, 'barycentres');
});

test('cours : la partie proposée par le moteur (numérotée à partir de 1) est bien celle qui s’ouvre', () => {
  const v = vueDActivite({ kind: 'lesson', lessonId: 'maths-barycentres', section: 1 })!;
  assert.equal(v.titre, 'Barycentre de points pondérés');
  assert.equal(v.lien.pathname, '/lecon/[id]');
  assert.deepEqual(v.lien.params, { id: 'maths-barycentres', section: '0' });
  assert.equal(vueDActivite({ kind: 'lesson', lessonId: 'maths-barycentres', section: 3 })!.titre, 'Lignes de niveau');
  // Toutes les parties proposées sur le référentiel existent dans leur cours.
  for (const p of propositionsAAfficher([], {}, AUJ)) if (p.activite.lien.pathname === '/lecon/[id]') assert.notEqual(p.activite.type, 'cours', `${p.key} : partie de cours introuvable`);
});

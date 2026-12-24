import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLesson, listLessons } from '@/content';
import { tableauDijkstra } from './dijkstraTableau';
import { lireCellule, problemesTableau } from './tableau';

test('tableau : cellules mises en valeur, à trouver, normales', () => {
  assert.deepEqual(lireCellule('**3 (C)**'), { texte: '3 (C)', ton: 'fort' });
  assert.deepEqual(lireCellule(' ? '), { texte: '?', ton: 'aTrouver' });
  assert.deepEqual(lireCellule('∞'), { texte: '∞', ton: 'normal' });
  assert.deepEqual(problemesTableau({ entetes: ['a', 'b'], lignes: [['1']] }), ['ligne 1 : 1 cellules pour 2 colonnes']);
});

test('tableau de Dijkstra : calculé, case à trouver, mise en valeur du prochain sommet', () => {
  const t = tableauDijkstra(['A', 'B', 'C'], [['A', 'B', 4], ['A', 'C', 1], ['C', 'B', 2]], 'A', { lignes: 2, aTrouver: 'B' });
  assert.deepEqual(t.lignes, [['Départ', '**0**', '∞', '∞'], ['A (0)', '✔', '4 (A)', '**1 (A)**'], ['C (1)', '✔', '?', '✔']]);
});

test('cours : tous les tableaux sont bien formés ; celui de Dijkstra correspond au calcul', () => {
  for (const l of listLessons()) for (const b of l.blocks) if (b.type === 'table') assert.deepEqual(problemesTableau(b.table), [], l.id);
  const t = getLesson('maths-graphes')!.blocks.find((b) => b.type === 'table');
  assert.ok(t && t.type === 'table');
  const calcule = tableauDijkstra(['A', 'B', 'C', 'D', 'E'], [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 2]], 'A');
  assert.deepEqual(t.table.lignes, calcule.lignes);
});

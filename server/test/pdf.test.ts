import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPdf } from './fixtures/pdf.ts';
import { analyzePdf, textFromContentStream } from '../src/extract/pdf.ts';

const LINES = [
  'REPUBLIQUE DU CAMEROUN',
  'Lycee de test - Annee scolaire 2023-2024',
  'Epreuve de mathematiques - Classe de Terminale C',
  'Deuxieme sequence - Duree 4 heures',
  'Exercice 1 : nombres complexes. Exercice 2 : suites numeriques et limites.',
  'Probleme : etude de fonctions, derivation et calcul integral.',
];

test('PDF valide : pages, titre, date, texte (compressé)', () => {
  const r = analyzePdf(buildPdf(LINES, { title: 'Epreuve Tle C', compress: true }));
  assert.equal(r.valid, true);
  assert.equal(r.pages, 1);
  assert.equal(r.truncated, false);
  assert.equal(r.info.title, 'Epreuve Tle C');
  assert.equal(r.info.creationDate, '2023-09-15');
  assert.match(r.text, /Terminale C/);
  assert.match(r.text, /nombres complexes/);
  assert.ok(r.readability > 0.5);
  assert.ok(!r.issues.includes('no_text_layer'));
});

test('PDF tronqué et fichier non PDF détectés', () => {
  assert.ok(analyzePdf(buildPdf(LINES, { truncate: true })).issues.includes('truncated'));
  const notPdf = analyzePdf(Buffer.from('<html>erreur</html>'));
  assert.equal(notPdf.valid, false);
  assert.deepEqual(notPdf.issues, ['not_a_pdf']);
});

test('PDF sans couche texte (scan) signalé', () => {
  assert.ok(analyzePdf(buildPdf([])).issues.includes('no_text_layer'));
});

test('opérateur TJ avec espacement', () => {
  assert.equal(textFromContentStream('BT [(Suites)-300(num)10(eriques)] TJ ET').trim(), 'Suites numeriques');
});

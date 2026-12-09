import test from 'node:test';
import assert from 'node:assert/strict';
import { classify, toMetadata } from '../src/classify/classifier.ts';
import { conflictFlags, fingerprint, provenanceFlags, similarity } from '../src/classify/quality.ts';
import { extractProgramme } from '../src/extract/programme.ts';

const HEADER = `REPUBLIQUE DU CAMEROUN Paix-Travail-Patrie
Lycée Bilingue de Test — Année scolaire 2023-2024
Département de Mathématiques
Deuxième séquence — Épreuve de Mathématiques — Classe : Terminale C — Durée : 4 h
Exercice 1 : nombres complexes. Exercice 2 : suites. Calculer la limite de la suite.
Problème : étude de fonction, dérivée, logarithme ; calcul d'une intégrale et d'une primitive.
Les nombres complexes z1 et z2. La suite (Un). Intégrale de 0 à 1.`;

test('épreuve de séquence de Terminale C : tous les champs détectés', () => {
  const d = classify({ url: 'https://exemple.cm/docs/epreuve.pdf', text: HEADER });
  assert.equal(d.classLevel.value, 'Tle');
  assert.deepEqual(d.series.value, ['C']);
  assert.equal(d.subject.value, 'mathematiques');
  assert.equal(d.schoolYear.value, '2023-2024');
  assert.equal(d.sequence.value, 2);
  assert.equal(d.trimester.value, 1);
  assert.equal(d.docType.value, 'epreuve_sequence');
  assert.ok(d.mentionsOfficialHeader);
  assert.ok(d.chapters.some((c) => c.id === 'complexes'));
  assert.ok(d.issuer.value?.toLowerCase().includes('lycee'));
});

test('épreuve officielle du bac depuis l’URL : classe et séries déduites', () => {
  const d = classify({ url: 'https://sujetexa.com/wp-content/uploads/2021/06/%C3%89preuve-de-Maths-BACC-C-E-2021.pdf', linkText: 'Épreuve de Maths BACC C-E 2021', text: '' });
  assert.equal(d.exam.value, 'bac');
  assert.equal(d.classLevel.value, 'Tle');
  assert.deepEqual(d.series.value, ['C', 'E']);
  assert.equal(d.subject.value, 'mathematiques');
  assert.equal(d.docType.value, 'epreuve_officielle');
});

test('corrigé et épreuve zéro reconnus', () => {
  const d = classify({ url: 'https://x.cm/a.pdf', title: 'Corrigé épreuve zéro de chimie probatoire série C D E 2021', text: '' });
  assert.equal(d.docType.value, 'epreuve_zero');
  assert.equal(d.hasCorrection.value, true);
  assert.equal(d.classLevel.value, '1ere');
  assert.deepEqual(d.series.value, ['C', 'D', 'E']);
});

test('incohérence avec la recherche signalée', () => {
  const meta = toMetadata(classify({ url: 'https://x.cm/a.pdf', title: 'Maths probatoire D 2021', text: '' }), 't');
  const f = conflictFlags(meta, { classLevel: 'Tle', series: 'C', subject: 'mathematiques' });
  assert.equal(f[0]?.code, 'classification_conflict');
});

test('jamais officiel sans source officielle vérifiée', () => {
  const d = classify({ url: 'https://x.com/a.pdf', text: 'MINISTERE DES ENSEIGNEMENTS SECONDAIRES programme officiel de mathématiques' });
  const codes = provenanceFlags('third_party', false, d).map((f) => f.code);
  assert.ok(codes.includes('unverified_official_claim'));
  assert.ok(codes.includes('rights_unknown'));
  assert.ok(!provenanceFlags('official', true, d).some((f) => f.code === 'unverified_official_claim'));
});

test('quasi-doublons détectés, textes différents séparés', () => {
  const a = fingerprint(HEADER.repeat(3))!;
  const b = fingerprint(HEADER.repeat(3).replace('Durée : 4 h', 'Durée : 3 h'))!;
  const c = fingerprint('Philosophie '.repeat(5) + 'La conscience et la liberté sont des notions centrales. '.repeat(10))!;
  assert.ok(similarity(a, b) >= 0.8);
  assert.ok(similarity(a, c) < 0.2);
});

test('structure d’un programme APC extraite avec références', () => {
  const units = extractProgramme([
    'MODULE 1 : Relations et opérations fondamentales dans l’ensemble des nombres\nFamille de situations : Représentation et utilisation des nombres\nChapitre 1 : Nombres complexes\nLeçon 1 : Forme algébrique',
    'Objectifs : Effectuer des calculs dans C\nChapitre 2 : Arithmétique',
  ]);
  assert.deepEqual(units.map((u) => u.kind), ['module', 'famille_situations', 'chapitre', 'lecon', 'objectif', 'chapitre']);
  assert.equal(units[2].label, 'Nombres complexes');
  assert.equal(units[4].page, 2);
  assert.equal(units[5].parentIndex, 1);
});

test('évaluation séquentielle N°2 reconnue', () => {
  const d = classify({ url: 'https://x.cm/Seq2.pdf', title: 'MATHEMATIQUES-LYCEE BILINGUE DE DSCHANG-TERMINALE C-Evaluation Séquentielle N°2-annee scolaire 2022-2023', text: '' });
  assert.equal(d.sequence.value, 2);
  assert.equal(d.docType.value, 'epreuve_sequence');
  assert.equal(d.schoolYear.value, '2022-2023');
});

test('séries collées et baccalauréat blanc', () => {
  const a = classify({ url: 'https://x.cm/a.pdf', title: '(COURS DE MATHS)-TERMINALEC,D-SUITES NUMERIQUES', text: '' });
  assert.deepEqual(a.series.value, ['C', 'D']);
  const b = classify({ url: 'https://x.cm/b.pdf', title: 'Lycée Classique d’Edéa-BACCALAUREAT BLANC-Session : MAI 2021 Série : C', text: '' });
  assert.equal(b.docType.value, 'examen_blanc');
});

test('apostrophe typographique : « Programme d’études » reconnu comme programme', () => {
  const d = classify({ url: 'https://files.minesec.gov.cm/x.pdf', linkText: 'Programme d’études des classes terminales de l’ESG — Histoire', text: '' });
  assert.equal(d.docType.value, 'programme_officiel');
});

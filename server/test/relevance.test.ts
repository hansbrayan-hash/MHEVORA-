import test from 'node:test';
import assert from 'node:assert/strict';
import { relevance } from '../src/search/queries.ts';

const C = { kind: 'documents' as const, classLevel: 'Tle', series: 'C', subject: 'mathematiques' };

test('pertinence : série, classe et matière contradictoires écartées', () => {
  assert.ok(relevance('Corrigé épreuve de maths BAC C-E 2022', C) > 1);
  assert.ok(relevance('Exercices de maths terminales C,D,A,TI probabilités', C) > 1);
  assert.equal(relevance('Fascicule épreuves de maths Terminale D,TI', C), 0);
  assert.equal(relevance('Fascicule anciennes épreuves de maths Terminales A4', C), 0);
  assert.equal(relevance('Cameroun BAC D TI 2019 maths', C), 0);
  assert.equal(relevance('Philosophie Terminale C', C), 0);
  assert.equal(relevance('Maths probatoire C 2021', C), 0);
  assert.ok(relevance('Annales de travaux dirigés de maths terminales CD', C) > 1);
});

test('séquence demandée : une autre séquence est écartée, « 1ère séquence » n’est pas lue comme la classe de Première', () => {
  const S1 = { kind: 'documents' as const, classLevel: 'Tle', series: 'C', subject: 'mathematiques', sequence: 1 };
  assert.ok(relevance('Épreuve de mathématiques séquence 1 Tle C 2024', S1) > 3);
  assert.ok(relevance('1ère séquence mathématiques terminale C', S1) > 3);
  assert.ok(relevance('Maths Tle C S1 2023', S1) > 3);
  assert.equal(relevance('Épreuve de mathématiques séquence 2 Tle C', S1), 0);
  assert.equal(relevance('Deuxième séquence maths terminale C', S1), 0);
  // Séquence non nommée (bac blanc, cours…) : écartée quand une séquence précise est demandée.
  assert.equal(relevance('Épreuve de mathématiques Tle C 2024', S1), 0);
  assert.equal(relevance('MATHEMATIQUES-COLLEGE ADONAÏ-BAC BLANC N°1-TLeC-DECEMBRE 2025', S1), 0);
  // Séries techniques collées écartées ; « TLeCD » contient bien la C.
  assert.equal(relevance('MATHEMATIQUES-COLLEGE MEUKOUONTCHOU-SEQUENCE 1-TLeIH-2025/2026', S1), 0);
  assert.equal(relevance('MATHEMATIQUES-LE PENTAGONE-SEQUENCE 1-TLeF et MVT-OCTOBRE 2025', S1), 0);
  assert.ok(relevance('MATHEMATIQUES-LYCEE DE MOKOLO-SEQUENCE 1-TLeCD-OCTOBRE 2025', S1) > 3);
});

test('séries collées à la classe (« TLeA4 », « TLeC ») reconnues', () => {
  assert.equal(relevance('MATHEMATIQUES-COLLEGE MONGO BETI-SEQUENCE 1-CLASSE DE TLeA4-OCTOBRE 2026', C), 0);
  assert.ok(relevance('MATHEMATIQUES-COLLEGE JEAN TABI-SEQUENCE 1-CLASSE DE TLeC-OCTOBRE 2026', C) > 3);
  assert.ok(relevance('MATHEMATIQUES-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeC/D-OCTOBRE 2026', C) > 3);
});

test('séries collées multiples (« TLeCD », « TLeACD ») : la série C est reconnue', async () => {
  const { classify } = await import('../src/classify/classifier.ts');
  const series = (t: string) => classify({ url: 'https://x.test/a.pdf', title: t, text: t } as never).series.value;
  assert.deepEqual(series('ANGLAIS-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026'), ['A', 'C', 'D']);
  assert.deepEqual(series('LITTERATURE-COLLEGE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2024'), ['C', 'D']);
  assert.deepEqual(series('MATHEMATIQUES-COLLEGE X-SEQUENCE 1-TLeA4-OCTOBRE 2026'), ['A']);
  const S1 = { kind: 'documents' as const, classLevel: 'Tle', series: 'C', subject: 'anglais', sequence: 1 };
  assert.ok(relevance('ANGLAIS-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026', S1) > 3);
  assert.equal(relevance('ANGLAIS-LYCEE-SEQUENCE 1-TLeAD-2026', S1), 0);
});

test('classe : « TLeCD » = Terminale ; « première séquence » ou « la première borne » ne sont pas la classe de Première', async () => {
  const { classify } = await import('../src/classify/classifier.ts');
  const cls = (title: string, text = '') => classify({ url: 'https://x.test/a.pdf', title, text } as never).classLevel.value;
  assert.equal(cls('PHILOSOPHIE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeCD-OCTOBRE 2025', 'Délégation régionale du Mfoundi Epreuve de la Premiere Sequence ! College Mongo Beti'), 'Tle');
  assert.equal(cls('LANGUE FRANÇAISE-COLLEGE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2026', 'pour l Installation de la premiere borne fontaine'), 'Tle');
  assert.equal(cls('Epreuve', 'Classe : Première C. Première séquence.'), '1ere');
  assert.equal(cls('Mathématiques Terminale C séquence 1'), 'Tle');
  assert.equal(cls('Composition', 'Epreuve de la premiere sequence de physique'), null);
});

test('séquence numérotée « N°2 » et évaluation numérotée reconnues', () => {
  const S2 = { kind: 'documents' as const, classLevel: 'Tle', series: 'C', subject: 'ecm', sequence: 2 };
  assert.ok(relevance('ECM-COLLEGE PRIVE LES PHARAONS-SEQUENCE N°2-CLASSE DE TLe ACD-2022-2023', S2) > 1);
  assert.ok(relevance('ECM-COLLEGE PRIVE MONGO BETI-EVALUATION 2-2023/2024-TERMINALE ACD', S2) > 1);
  assert.ok(relevance('ECM-COLLÈGE PRIVÉ MONGO BETI-ÉVALUATION N°2-TERMINALE A/C/D', S2) > 1);
  assert.ok(relevance('ECM-LYCEE X-SEQUENCE N° 02-TLeACD', S2) > 1);
  assert.ok(relevance('ECM-LYCEE X-DEUXIEME EVALUATION-TERMINALE A C D', S2) > 1);
  assert.equal(relevance('ECM-COLLEGE PRIVE MONGO BETI-EVALUATION N°1-TERMINALE ACD', S2), 0);
  assert.equal(relevance('ECM-Institut MESSA-Tle C/D-Evaluation trimestrielle N°2-(Novembre 2021)', S2), 0);
});

test('classement : « Terminale ACD » et « Évaluation 2 » sans « N° »', async () => {
  const { classify } = await import('../src/classify/classifier.ts');
  const doc = (title: string) => classify({ url: 'https://x.test/a.pdf', title, text: '' } as never);
  assert.equal(doc('GÉOGRAPHIE-COLLÈGE PRIVÉ MONGO BETI-TERMINALE ACD-SÉQUENCE N°2-:2021').classLevel.value, 'Tle');
  assert.equal(doc('INFORMATIQUE-GROUPE SCHOOLEXAMS.FR-SEQUENCE N°1-TERMINALE CD-2023/2024').classLevel.value, 'Tle');
  assert.equal(doc('PHYSIQUE-COLLEGE BILINGUE LE PETIT ROUSSEAU-Evaluation 2-TERMINALE C-Nov 2022').sequence.value, 2);
  assert.equal(doc('INFORMATIQUE-COLLEGE BENIGNA-2022-2023-EVALUATION 2-CLASSE DE : TERMINALE C').sequence.value, 2);
  assert.equal(doc('Physique Terminale C durée de l evaluation 2 heures').sequence.value, null);
});

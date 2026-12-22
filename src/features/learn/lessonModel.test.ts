/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import type { Activity } from '@/tracking/types';
import { listLessons } from '@/content';
import { PROGRAMME_TLE } from '@/content/programme';
import { lessonMathsSuites } from '@/content/lessons/maths-suites';
import { lessonPhysiqueMruv } from '@/content/lessons/physique-mruv';
import { lessonDosageAcideBase } from '@/content/lessons/pct-dosage-acide-base';
import { frenchTypo, lessonContents, lessonOutline, lessonStatus, phCurve, phStrongAcid, suiteVers2 } from './lessonModel';

test('typographie : espaces insécables avant « : » et entre nombre et unité', () => {
  assert.equal(frenchTypo('Durée : 5 s'), 'Durée : 5 s');
  assert.equal(frenchTypo('« Je savais »'), '« Je savais »');
  assert.equal(frenchTypo('20 m/s et 9,8 m/s²'), '20 m/s et 9,8 m/s²');
  // Pas d'insécable devant un mot qui commence comme une unité.
  assert.equal(frenchTypo('3 semaines'), '3 semaines');
  // Formules : pas de coupure autour d'une relation ni avant un terme court.
  assert.equal(frenchTypo('0 ≤ uₙ ≤ 2'), '0\u00a0≤\u00a0uₙ\u00a0≤\u00a02');
  assert.equal(frenchTypo('(n − p)·r'), '(n\u00a0−\u00a0p)·r');
  assert.equal(frenchTypo('½ uₙ + 1'), '½\u00a0uₙ\u00a0+\u00a01');
  assert.equal(frenchTypo('premier terme + dernier terme'), 'premier terme + dernier terme');
});

test('sommaire : sections numérotées dans l’ordre', () => {
  const o = lessonOutline(lessonMathsSuites.blocks);
  assert.deepEqual(o.map((e) => e.number), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(o[0].title, 'Qu’est-ce qu’une suite ?');
  assert.equal(lessonMathsSuites.blocks[o[4].blockIndex].type, 'section');
  // Ancien format (heading) toujours pris en charge.
  assert.deepEqual(lessonOutline([{ type: 'heading', text: 'A' }, { type: 'text', text: 'x' }]), [{ number: 1, title: 'A', blockIndex: 0 }]);
});

test('chaque cours : sections, définitions, exemples corrigés, « À retenir » en fin', () => {
  for (const l of [lessonMathsSuites, lessonPhysiqueMruv, lessonDosageAcideBase]) {
    const c = lessonContents(l.blocks);
    assert.ok(lessonOutline(l.blocks).length >= 4, l.id);
    assert.ok(c.definitions >= 2, l.id);
    assert.ok(c.examples >= 1, l.id);
    assert.equal(l.blocks[l.blocks.length - 1].type, 'summary', l.id);
    assert.equal(l.review, 'pending', l.id);
    for (const b of l.blocks) if (b.type === 'example') assert.ok(b.steps.length > 0, `${l.id} ${b.title}`);
  }
  // Le cours de dosage garde ses deux simulations LAB.
  assert.equal(lessonContents(lessonDosageAcideBase.blocks).labs, 2);
});

test('tous les cours : structure complète, provisoires, rattachés à un chapitre du programme', () => {
  for (const l of listLessons()) {
    const c = lessonContents(l.blocks);
    assert.ok(lessonOutline(l.blocks).length >= 3, l.id);
    assert.ok(c.examples >= 1, l.id);
    assert.equal(l.blocks[l.blocks.length - 1].type, 'summary', l.id);
    assert.equal(l.review, 'pending', l.id);
    for (const b of l.blocks) if (b.type === 'example') assert.ok(b.steps.length > 0, `${l.id} ${b.title}`);
    const chapter = (PROGRAMME_TLE[l.subjectId] ?? []).find((ch) => ch.id === l.chapterId);
    assert.ok(chapter, `${l.id} : chapitre ${l.chapterId} introuvable`);
    assert.ok(chapter.lessonIds.includes(l.id), `${l.id} absent des lessonIds`);
    for (const id of l.notionIds ?? []) assert.ok((chapter.notions ?? []).some((n) => n.id === id), `${l.id} : notion ${id}`);
  }
  // Chaque cours annoncé par un chapitre existe vraiment.
  const ids = new Set(listLessons().map((l) => l.id));
  for (const [subject, chapters] of Object.entries(PROGRAMME_TLE)) {
    for (const ch of chapters ?? []) for (const id of ch.lessonIds) assert.ok(ids.has(id), `${subject}/${ch.id} : cours ${id} introuvable`);
  }
  // Chaque chapitre de mathématiques du plan a désormais son cours.
  for (const ch of PROGRAMME_TLE.maths ?? []) assert.ok(ch.lessonIds.length > 0, ch.id);
});

test('état de lecture d’après le journal réel', () => {
  const a = (p: Partial<Activity>) => ({ id: 'x', kind: 'lesson', refId: 'maths-suites', status: 'in_progress', ...p }) as Activity;
  assert.equal(lessonStatus([], 'maths-suites'), 'new');
  assert.equal(lessonStatus([a({})], 'maths-suites'), 'started');
  assert.equal(lessonStatus([a({}), a({ status: 'completed' })], 'maths-suites'), 'read');
  assert.equal(lessonStatus([a({ status: 'completed', deleted: true })], 'maths-suites'), 'new');
  assert.equal(lessonStatus([a({ refId: 'autre', status: 'completed' })], 'maths-suites'), 'new');
});

test('illustrations calculées : suite vers 2 et courbe de dosage', () => {
  const s = suiteVers2(8);
  assert.equal(s[0].u, 0);
  assert.equal(s[1].u, 1);
  assert.ok(s.every((p, i) => i === 0 || p.u > s[i - 1].u));
  assert.ok(s.every((p) => p.u < 2));
  assert.equal(phStrongAcid(15), 7);
  assert.ok(Math.abs(phStrongAcid(0) - -Math.log10(0.075)) < 1e-9);
  assert.ok(phStrongAcid(14.9) < 4 && phStrongAcid(15.1) > 10);
  const c = phCurve(30, 0.25);
  assert.ok(c.every((p, i) => i === 0 || p.ph >= c[i - 1].ph));
});

test('typographie : les formules $…$ ne sont pas modifiées ; un « $ » isolé ne pose pas de problème', () => {
  assert.equal(frenchTypo('À retenir : $\\vec{AG} = \\frac{3}{5}\\vec{AB}$, donc AG = 6.'), 'À retenir\u00a0: $\\vec{AG} = \\frac{3}{5}\\vec{AB}$, donc AG\u00a0=\u00a06.');
  assert.equal(frenchTypo('Prix : 5 $'), 'Prix\u00a0: 5 $');
});

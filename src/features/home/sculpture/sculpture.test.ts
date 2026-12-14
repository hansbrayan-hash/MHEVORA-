/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import type { Activity } from '@/tracking/types';
import { chooseScene, SCENES, SUBJECT_SCENE } from './scenes';
import { ambianceAt, ambianceOpacity, AMBIANCES, cycleAt, CYCLES, phraseOpacity, sample, STILL_LOOP, TRACKS, wordOpacity } from './timeline';

const TC = ['maths', 'physique', 'chimie', 'informatique', 'philosophie', 'langue-francaise', 'litterature', 'histoire-geo', 'ecm', 'anglais'] as const;

const act = (over: Partial<Activity>): Activity => ({
  id: Math.random().toString(36), studentId: 's', kind: 'quiz', subjectId: null, chapterId: null, notions: [], title: 't',
  startedAt: 1000, endedAt: 2000, activeMs: 60_000, status: 'completed', classification: { source: 'catalog', confidence: 1, status: 'confirmed' },
  errors: [], evidence: [], updatedAt: 2000, ...over,
});

test('boucle : chaque piste vaut la même chose au début et à la fin (pas de saut)', () => {
  for (const [name, t] of Object.entries(TRACKS)) {
    assert.equal(sample(t, 0), sample(t, 1), name);
    for (let i = 1; i < t.at.length; i++) assert.ok(t.at[i] > t.at[i - 1], `${name} : instants croissants`);
  }
  // Passage d'un cycle au suivant et fin de boucle : continuité du fond.
  for (const x of [0.25, 0.5, 0.75, 1]) {
    const a = ambianceAt(x - 1e-6), b = ambianceAt(x + 1e-6);
    const d = Math.min(Math.abs(a - b), AMBIANCES - Math.abs(a - b));
    assert.ok(d < 1e-3, `fond continu en ${x}`);
  }
});

test('fond : au plus deux couches visibles, jamais d’image vide', () => {
  for (let i = 0; i <= 400; i++) {
    const pos = ambianceAt(i / 400);
    const ops = Array.from({ length: AMBIANCES }, (_, l) => ambianceOpacity(l, pos));
    assert.ok(ops.filter((o) => o > 0).length <= 2);
    assert.ok(ops.some((o) => o === 1), 'une couche opaque en dessous');
  }
  assert.equal(Math.round(ambianceAt(0)), 0);
  assert.ok(Math.abs(ambianceAt(0.999999) - 0) < 1e-3 || Math.abs(ambianceAt(0.999999) - AMBIANCES) < 1e-3);
});

test('un seul mot et une seule phrase à la fois ; mouvement, transformation puis respiration', () => {
  for (let i = 0; i < 1000; i++) {
    const loop = i / 1000;
    const words = Array.from({ length: CYCLES }, (_, k) => wordOpacity(k, loop));
    assert.ok(words.filter((w) => w > 0).length <= 1);
    const phrases = Array.from({ length: CYCLES }, (_, k) => phraseOpacity(k, loop));
    assert.ok(phrases.filter((w) => w > 0).length <= 1);
  }
  // Pas de mot pendant la phase de mouvement ; la transformation culmine pendant la phase C.
  assert.equal(sample(TRACKS.word, 0.2), 0);
  assert.equal(sample(TRACKS.morph, 0.2), 0);
  assert.equal(sample(TRACKS.morph, 0.6), 1);
  assert.equal(cycleAt(0.3).cycle, 1);
  // Image fixe (animations réduites) : composition stabilisée avec mot et phrase.
  assert.equal(wordOpacity(0, STILL_LOOP), 1);
  assert.equal(phraseOpacity(0, STILL_LOOP), 1);
});

test('scènes : chaque scène a 4 mots et 4 phrases ; les 10 matières sont prévues', () => {
  for (const s of Object.values(SCENES)) {
    assert.equal(s.words.length, 4);
    assert.equal(s.phrases.length, 4);
    for (const w of s.words) assert.equal(w, w.toUpperCase());
  }
  for (const id of TC) assert.ok(id in SUBJECT_SCENE, id);
});

test('choix de la scène : activité en cours → dernière matière → scène générale', () => {
  assert.equal(chooseScene([], undefined, TC).source, 'general');
  const chimie = act({ subjectId: 'chimie', endedAt: 5000, updatedAt: 5000 });
  const maths = act({ subjectId: 'maths', endedAt: 3000, updatedAt: 3000 });
  assert.deepEqual(
    (({ source, subjectId, scene }) => ({ source, subjectId, id: scene.id }))(chooseScene([maths, chimie], undefined, TC)),
    { source: 'last_subject', subjectId: 'chimie', id: 'chimie' },
  );
  const enCours = act({ subjectId: 'physique', status: 'paused', endedAt: null, updatedAt: 1500, resume: { step: 1 } });
  assert.equal(chooseScene([maths, chimie, enCours], enCours, TC).scene.id, 'physique');
  assert.equal(chooseScene([maths, chimie, enCours], enCours, TC).source, 'in_progress');
  assert.equal(chooseScene([act({ subjectId: 'philosophie' })], undefined, TC).scene.id, 'lettres');
});

test('choix de la scène : jamais une matière non confirmée, supprimée, hors programme ou sans scène propre', () => {
  const pending = act({ subjectId: 'maths', classification: { source: 'auto', confidence: 0.4, status: 'pending' } });
  assert.equal(chooseScene([pending], undefined, TC).source, 'general');
  assert.equal(chooseScene([act({ subjectId: 'maths', deleted: true })], undefined, TC).source, 'general');
  assert.equal(chooseScene([act({ subjectId: 'svt' })], undefined, TC).source, 'general');
  const hg = chooseScene([act({ subjectId: 'histoire-geo' })], undefined, TC);
  assert.equal(hg.source, 'general');
  assert.equal(hg.subjectId, null);
});

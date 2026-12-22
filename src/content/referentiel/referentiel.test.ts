import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TERMINALE_C } from '@/constants/subjects';
import { PROGRAMME_TLE } from '../programme';
import { detailsOf, findProgrammeChapter, findSubChapter, listSubChapters, PROGRAMME_A_INTEGRER, rebuildProgrammeLine, REFERENTIELS, subChaptersOf } from './index';

/**
 * Nombres issus du découpage R1 à R5 et des décisions du propriétaire (cas A à E), VALIDÉS par le propriétaire
 * le 15 décembre 2026. Les 242 identifiants sont définitifs et inscrits au registre (src/content/registre.snapshot.ts).
 * SEGMENTS = éléments du texte du programme ; UNITÉS = sous-chapitres (un segment séparé donne plusieurs unités).
 */
const SEGMENTS: Record<string, number> = { maths: 94, physique: 43, chimie: 40, informatique: 25, svt: 26, philosophie: 12 };
const ATTENDU: Record<string, number> = { maths: 94, physique: 43, chimie: 40, informatique: 25, svt: 26, philosophie: 14 };

const allSegments = () => Object.values(REFERENTIELS).flatMap((r) => r!.modules.flatMap((m) => m.chapters.flatMap((c) => c.segments)));
const mots = (t: string) => t.toLowerCase().split(/[^a-zà-ÿ'’]+/).filter((w) => w.length > 0);

/** Chapitres de l'application absents du programme reçu : conservés tels quels (contenu historique). */
const HORS_PROGRAMME_RECU = ['informatique/web', 'philosophie/connaissance'];

test('référentiel : 6 matières détaillées, nombre de sous-chapitres conforme au découpage proposé', () => {
  assert.deepEqual(Object.keys(REFERENTIELS).sort(), Object.keys(ATTENDU).sort());
  for (const [s, n] of Object.entries(ATTENDU)) assert.equal(listSubChapters(s as never).length, n, s);
  for (const [s, n] of Object.entries(SEGMENTS)) {
    const segs = REFERENTIELS[s as keyof typeof REFERENTIELS]!.modules.flatMap((m) => m.chapters.flatMap((c) => c.segments));
    assert.equal(segs.length, n, `${s} : segments`);
  }
  assert.equal(allSegments().length, 240);
  assert.equal(listSubChapters().length, 242);
});

test('référentiel : chaque ligne du programme est reconstituée MOT POUR MOT par ses sous-chapitres (rien d’ajouté, rien de perdu)', () => {
  for (const r of Object.values(REFERENTIELS)) {
    for (const m of r!.modules) {
      for (const c of m.chapters) {
        assert.ok(c.segments.length > 0, `${r!.subjectId}/${c.chapterId}`);
        assert.equal(rebuildProgrammeLine(c), c.programmeLine, `${r!.subjectId}/${c.chapterId}`);
        for (const s of c.segments) assert.ok(!s.text.includes('\\'), `formule LaTeX non convertie : ${s.text}`);
      }
    }
  }
});

test('référentiel : chapitres existants réutilisés, aucun chapitre de l’application oublié ni renommé', () => {
  for (const r of Object.values(REFERENTIELS)) {
    const app = (PROGRAMME_TLE[r!.subjectId] ?? []).map((c) => c.id);
    const ref = r!.modules.flatMap((m) => m.chapters.map((c) => c.chapterId));
    assert.equal(new Set(ref).size, ref.length, `${r!.subjectId} : chapitre en double`);
    for (const id of ref) assert.ok(app.includes(id), `${r!.subjectId}/${id} absent de programme.ts`);
    for (const id of app.filter((x) => !ref.includes(x))) assert.ok(HORS_PROGRAMME_RECU.includes(`${r!.subjectId}/${id}`), `${r!.subjectId}/${id} non classé`);
    // Numérotation du programme reçu : 1, 2, 3… sans trou.
    const numbers = r!.modules.flatMap((m) => m.chapters.map((c) => c.number));
    assert.deepEqual(numbers, numbers.map((_, i) => i + 1), r!.subjectId);
  }
});

test('référentiel : identifiants des sous-chapitres uniques, stables et lisibles', () => {
  const all = listSubChapters();
  assert.equal(new Set(all.map((s) => s.key)).size, all.length);
  for (const s of all) {
    assert.match(s.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, s.key);
    assert.equal(findSubChapter(s.key)?.title, s.title);
  }
  assert.equal(subChaptersOf('maths', 'arithmetique')[0].key, 'maths/arithmetique/divisibilite-z');
});

test('référentiel : un segment est soit une unité (slug), soit séparé par décision du propriétaire, et le texte source est conservé', () => {
  for (const seg of allSegments()) {
    assert.ok(Boolean(seg.slug) !== Boolean(seg.split), `segment ambigu : ${seg.text}`);
    if (!seg.split) continue;
    assert.ok(seg.split.units.length >= 2, seg.text);
    assert.equal(seg.split.decision.by, 'proprietaire');
    for (const u of seg.split.units) {
      // Le titre d'une unité séparée ne contient que des mots du texte source ; ses précisions en sont extraites mot pour mot.
      for (const w of mots(u.title)) assert.ok(mots(seg.text).includes(w), `« ${w} » absent du texte source : ${seg.text}`);
      for (const d of u.details ?? []) assert.ok(seg.text.includes(d), d);
    }
  }
  const units = listSubChapters().filter((s) => s.fromSplit);
  assert.equal(units.length, 4); // D : 1 segment → 2 unités ; E : 1 segment → 2 unités
  for (const u of units) assert.ok(findProgrammeChapter(u.subjectId, u.chapterId)!.programmeLine.includes(u.programmeText));
});

test('référentiel : décisions du propriétaire D et E (Philosophie) appliquées', () => {
  const titres = (chapterId: string) => subChaptersOf('philosophie', chapterId).map((s) => s.title);
  assert.deepEqual(titres('methodologie'), ['Techniques de la dissertation', 'Techniques de l\'étude de texte']);
  assert.deepEqual(subChaptersOf('philosophie', 'methodologie')[0].details, ['introduction, plan dialectique, conclusion, citations']);
  assert.equal(subChaptersOf('philosophie', 'methodologie')[1].programmeText, 'Techniques de la dissertation (introduction, plan dialectique, conclusion, citations) et de l\'étude de texte');
  assert.deepEqual(titres('politique'), ['État', 'droit', 'justice', 'pouvoir', 'exercice de la liberté individuelle']);
});

test('référentiel : décisions A, B, C — un seul sous-chapitre, étapes d’apprentissage distinctes exigées pour le parcours', () => {
  const avecExigence = listSubChapters().filter((s) => s.learning);
  assert.deepEqual(avecExigence.map((s) => s.key).sort(), [
    'chimie/stereochimie/representations-cram-newman-fischer',
    'maths/espaces-vectoriels/familles-libres-generatrices-bases',
    'maths/suites/suites-arith-geo-arithmetico-geo',
  ]);
  for (const s of avecExigence) {
    assert.ok(!s.fromSplit, s.key); // le découpage du programme n'est pas modifié
    assert.ok(s.learning!.parts.length >= 3, s.key);
    assert.equal(s.learning!.decision.by, 'proprietaire');
  }
});

test('référentiel : statut honnête (découpage validé par le propriétaire, texte non encore vérifié sur le texte officiel)', () => {
  for (const r of Object.values(REFERENTIELS)) {
    assert.equal(r!.validation, 'valide');
    assert.equal(r!.validatedOn, '2026-12-15');
    assert.equal(r!.source.verifiedAgainstOfficialText, false);
    assert.equal(r!.structure, 'chapitres-et-sous-chapitres');
  }
});

test('référentiel : les 11 matières sont couvertes, sans sous-chapitre inventé pour les programmes non encore enregistrés', () => {
  const couvertes = [...Object.keys(REFERENTIELS), ...Object.keys(PROGRAMME_A_INTEGRER)].sort();
  assert.deepEqual(couvertes, [...TERMINALE_C].sort());
  for (const s of Object.keys(PROGRAMME_A_INTEGRER)) assert.equal(listSubChapters(s as never).length, 0, s);
});

test('référentiel : les précisions entre parenthèses sont lues mot pour mot, sans confondre une formule', () => {
  assert.deepEqual(detailsOf('requêtes DDL (CREATE, ALTER, DROP)'), ['CREATE, ALTER, DROP']);
  assert.deepEqual(detailsOf('Équations linéaires du 1er ordre (y′ + ay = 0 et y′ + ay = f(x))'), ['y′ + ay = 0 et y′ + ay = f(x)']);
  assert.deepEqual(detailsOf('suites uₙ₊₁ = f(uₙ)'), []);
});

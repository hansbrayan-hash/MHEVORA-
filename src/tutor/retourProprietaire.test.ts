import assert from 'node:assert/strict';
import test from 'node:test';

import { getSeance, SEANCES } from '@/content/seances';
import { appliquer, demarrer } from '@/tutor/moteur';
import { objectifsDeLaSeance } from '@/tutor/objectifsSeance';

/**
 * Retour du test du propriétaire (22 décembre 2026) : page d'ouverture avec objectifs, une notion enseignée avant
 * d'être demandée, et « pourquoi » une réponse fausse ne convient pas.
 */

test('ouverture : chaque séance a une liste d’objectifs non vide, sans « À retenir »', () => {
  for (const s of SEANCES) {
    const o = objectifsDeLaSeance(s);
    assert.ok(o.length >= 1, s.id);
    assert.ok(o.every((t) => t && !/^à retenir$/i.test(t)), s.id);
  }
  assert.equal(objectifsDeLaSeance(getSeance('seance-maths-arith-diophantiennes')!).length, 4);
});

// Théorèmes nommés : une question ne les demande qu'après qu'une explication de la séance (ou un énoncé) les a nommés.
const THEOREMES = /\b(Gauss|Bézout|Fermat|Euclide|Moivre|Euler|Rolle|Dijkstra|bijection|linéaris\w*|accroissements finis|valeurs intermédiaires)\b/gi;
const norm = (t: string) => t.toLowerCase();

test('ordre : aucun théorème demandé avant d’avoir été enseigné dans la séance', () => {
  const pb: string[] = [];
  for (const s of SEANCES) {
    let vu = norm(`${s.titre} ${s.objectif}`);
    for (const d of s.deroule) {
      if (d.kind === 'explication') {
        const e = s.explications.find((x) => x.id === d.id)!;
        vu += norm(` ${e.titre} ${e.approches.map((a) => `${a.titre} ${a.texte}`).join(' ')} ${e.exemple.enonce} ${e.exemple.etapes.join(' ')}`);
        continue;
      }
      const q = s.questions.find((x) => x.id === d.id)!;
      const bonne = q.format.kind === 'choix' ? q.format.choix[q.format.bonne] : q.format.kind === 'ordre' ? q.format.etapes.join(' ') : '';
      const texte = `${q.enonce} ${bonne}`;
      for (const t of new Set((texte.match(THEOREMES) ?? []).map(norm))) if (!vu.includes(t.slice(0, 7))) pb.push(`${s.id} ${q.id} : ${t}`);
      vu += norm(` ${texte} ${q.retourFaux}`);
    }
  }
  assert.deepEqual(pb, []);
});

test('réponse fausse : le « pourquoi » de cette réponse est dit tout de suite, sans la correction', () => {
  const s = getSeance('seance-maths-logexp-croissances')!;
  let e = demarrer(s);
  // Avance jusqu'à q-ln en répondant juste.
  let garde = 0;
  while (!(e.courant.kind === 'question' && e.courant.id === 'q-ln') && garde++ < 40) {
    const c = e.courant;
    if (c.kind === 'question' && !c.repondu) {
      const q = s.questions.find((x) => x.id === c.id)!;
      const v = q.format.kind === 'choix' ? String(q.format.bonne) : q.format.kind === 'nombre' ? q.format.attendu : q.format.kind === 'vrai-faux' ? String(q.format.bonne) : q.format.kind === 'ordre' ? JSON.stringify(q.format.etapes.map((_, k) => k)) : '';
      e = appliquer(s, e, { t: 'repondre', valeur: v, at: 3 });
    } else e = appliquer(s, e, { t: 'continuer', at: 3 });
  }
  assert.equal(e.courant.kind === 'question' && e.courant.id, 'q-ln');
  const avant = e.fil.length;
  e = appliquer(s, e, { t: 'repondre', valeur: '1', at: 4 }); // « +∞ »
  const nouveaux = e.fil.slice(avant).filter((x) => x.kind === 'retour').map((x) => (x as { texte: string }).texte);
  assert.match(nouveaux[0], /Tu as répondu \+∞/);
  assert.match(nouveaux[0], /lequel grandit le plus vite/);
  assert.doesNotMatch(nouveaux[0], /La limite est 0/);
});

test('les « pourquoi » des pilotes portent tous sur des réponses fausses', () => {
  for (const id of ['seance-maths-arith-diophantiennes', 'seance-maths-ev-familles', 'seance-maths-logexp-croissances']) {
    const s = getSeance(id)!;
    const n = s.questions.reduce((k, q) => k + (q.pourquoiFaux?.length ?? 0), 0);
    assert.ok(n >= 3, id);
    for (const q of s.questions) for (const p of q.pourquoiFaux ?? []) if (q.format.kind === 'choix' && 'choix' in p.si) assert.notEqual(p.si.choix, q.format.bonne, `${id} ${q.id}`);
  }
});

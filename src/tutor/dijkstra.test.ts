import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGUE_ERREURS } from '@/content/parcours/catalogueErreurs';
import { SEANCE_MATHS_GRAPHES_DIJKSTRA as S } from '@/content/seances/maths-graphes-dijkstra';
import type { Figure } from '@/math/figure';
import { evaluerSousChapitres } from '@/tracking/sousChapitres';
import type { Activity } from '@/tracking/types';
import { verifier } from './diagnostic';
import { dejaPoseesDuJournal, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance } from './journal';
import { appliquer, demarrer } from './moteur';
import type { Action, EtatSeance, Question } from './types';
import { problemesDeSeance } from './validation';

/**
 * PILOTE M1-5 — l'algorithme de Dijkstra. Les graphes sont RELUS sur les figures (arêtes et poids affichés à l'élève),
 * puis l'algorithme est exécuté ici, indépendamment du texte de la séance, en gardant la trace de chaque étape :
 * chaque valeur attendue (sommet fixé, distance provisoire après une mise à jour, distance finale, chemin) et chaque
 * réponse piège (ancienne distance non remplacée, poids seul, première distance reçue, voisin le plus proche) en sont
 * déduites. Puis la séance est parcourue par le vrai moteur.
 */

const Q = (id: string) => S.questions.find((q) => q.id === id)!;
const attendu = (id: string) => {
  const f = Q(id).format;
  assert.ok(f.kind === 'nombre', id);
  return Number(f.attendu);
};
const pieges = (id: string) => (Q(id).diagnostics ?? []).flatMap((d) => ('valeur' in d.si ? [Number(d.si.valeur)] : []));
const choixJuste = (id: string) => {
  const f = Q(id).format;
  assert.ok(f.kind === 'choix', id);
  return f.choix[f.bonne];
};

type Poids = Map<string, Map<string, number>>;
/** Graphe lu sur la figure : sommets et poids des arêtes (non orientées). */
function lireGraphe(f: Figure): Poids {
  const g: Poids = new Map();
  for (const e of f.elements) {
    if (e.k !== 'graphe') continue;
    for (const s of e.sommets) g.set(s.id, new Map());
    for (const a of e.aretes) {
      const p = Number(a.poids);
      assert.ok(p >= 0, 'poids positifs');
      g.get(a.de)!.set(a.a, p);
      g.get(a.a)!.set(a.de, p);
    }
  }
  assert.ok(g.size > 0, f.description);
  return g;
}
interface Etape { fixe: string; d: number; avant: Map<string, number>; apres: Map<string, number> }
/** Dijkstra avec trace : pour chaque sommet fixé, les distances provisoires avant et après la mise à jour. */
function dijkstra(g: Poids, depart: string) {
  const dist = new Map([...g.keys()].map((s) => [s, Infinity]));
  const prov = new Map<string, string>();
  const premiere = new Map<string, number>();
  const fixes = new Set<string>();
  const trace: Etape[] = [];
  dist.set(depart, 0);
  while (fixes.size < g.size) {
    const libres = [...dist].filter(([s, d]) => !fixes.has(s) && d < Infinity).sort((a, b) => a[1] - b[1]);
    if (!libres.length) break;
    if (libres.length > 1) assert.notEqual(libres[0][1], libres[1][1], `égalité entre ${libres[0][0]} et ${libres[1][0]} : l'ordre ne serait pas unique`);
    const [x, d] = libres[0];
    fixes.add(x);
    const avant = new Map(dist);
    for (const [y, p] of g.get(x)!) {
      if (fixes.has(y)) continue;
      if (!premiere.has(y)) premiere.set(y, d + p);
      if (d + p < dist.get(y)!) {
        dist.set(y, d + p);
        prov.set(y, x);
      }
    }
    trace.push({ fixe: x, d, avant, apres: new Map(dist) });
  }
  const chemin = (t: string) => {
    const c = [t];
    while (c[0] !== depart) c.unshift(prov.get(c[0])!);
    return c.join(' → ');
  };
  const etape = (x: string) => trace.find((e) => e.fixe === x)!;
  return { dist, trace, chemin, premiere, etape, ordre: trace.map((e) => e.fixe) };
}
/** Longueur d'un chemin écrit « A → C → B ». */
const longueur = (g: Poids, c: string) => {
  const s = c.split(' → ');
  return s.slice(1).reduce((t, y, k) => t + g.get(s[k])!.get(y)!, 0);
};
/** Le marcheur naïf : toujours vers le voisin non visité le plus proche. */
function glouton(g: Poids, depart: string, arrivee: string) {
  let x = depart;
  let t = 0;
  const vus = new Set([x]);
  while (x !== arrivee) {
    const [y, p] = [...g.get(x)!].filter(([v]) => !vus.has(v)).sort((a, b) => a[1] - b[1])[0];
    t += p;
    x = y;
    vus.add(y);
  }
  return t;
}

const G = lireGraphe(Q('q-distance').figure!);
const ROUTES = lireGraphe(S.contextes!.find((c) => c.id === 'c-routes')!.figure!);
const LIVRAISONS = lireGraphe(S.contextes!.find((c) => c.id === 'c-livraisons')!.figure!);

test('Dijkstra : chaque valeur attendue est retrouvée en exécutant l’algorithme sur le graphe affiché', () => {
  const a = dijkstra(G, 'A');
  assert.deepEqual(a.ordre, ['A', 'C', 'B', 'E', 'D', 'F']);
  // q-premier / v-premier : le sommet fixé ensuite.
  assert.equal(choixJuste('q-premier'), a.ordre[1]);
  assert.equal(choixJuste('v-premier'), a.ordre[3]);
  assert.equal(a.etape('B').apres.get('D'), 9, 'v-premier : état décrit dans l’énoncé');
  assert.equal(a.etape('B').apres.get('E'), 8);
  // Mises à jour.
  assert.equal(a.etape('C').apres.get('B'), attendu('q-maj-b'));
  assert.equal(a.etape('C').avant.get('B'), 7);
  assert.equal(a.etape('B').apres.get('D'), attendu('q-maj-d'));
  assert.equal(a.etape('B').avant.get('D'), 11);
  assert.equal(a.etape('E').apres.get('F'), attendu('v-maj-b'));
  assert.equal(a.etape('D').apres.get('F'), attendu('v-maj-d'));
  // Distances et chemins.
  assert.equal(a.dist.get('F'), attendu('q-distance'));
  assert.equal(a.dist.get('D'), attendu('v-distance'));
  assert.equal(a.chemin('F'), choixJuste('q-chemin'));
  assert.equal(a.chemin('D'), choixJuste('v-chemin'));
  // Les autres chemins proposés sont tous plus longs.
  for (const [id, cible] of [['q-chemin', 'F'], ['v-chemin', 'D']] as const) {
    const f = Q(id).format;
    assert.ok(f.kind === 'choix');
    f.choix.forEach((c, k) => (k === f.bonne ? assert.equal(longueur(G, c), a.dist.get(cible)) : assert.ok(longueur(G, c) > a.dist.get(cible)!, c)));
  }
  // Problème des routes.
  const r = dijkstra(ROUTES, 'P');
  assert.deepEqual(r.ordre.slice(0, 3), ['P', 'Q', 'R']);
  assert.equal(r.etape('R').apres.get('S'), attendu('q-pb-provisoire'));
  assert.equal(r.dist.get('V'), attendu('q-pb-distance'));
  assert.equal(r.chemin('V'), 'P → Q → R → S → U → V');
  // Problème des livraisons.
  const l = dijkstra(LIVRAISONS, 'W');
  assert.deepEqual(l.ordre.slice(0, 3), ['W', 'L', 'K']);
  assert.equal(l.etape('K').apres.get('M'), attendu('v-pb-provisoire'));
  assert.equal(l.dist.get('O'), attendu('v-pb-distance'));
  assert.equal(l.chemin('O'), 'W → L → N → M → O');
  // Nouveaux cas.
  const rac = lireGraphe(Q('t-raccourci').figure!);
  assert.equal(dijkstra(rac, 'S').dist.get('T'), attendu('t-raccourci'));
  const glo = lireGraphe(Q('t-glouton').figure!);
  assert.equal(dijkstra(glo, 'S').dist.get('T'), attendu('t-glouton'));
  assert.equal(4 + 3, attendu('t-maj'));
  assert.equal(6 + 4, attendu('t-poids'));
});

test('Dijkstra : chaque réponse piège est bien le résultat de l’erreur qu’elle signale', () => {
  const a = dijkstra(G, 'A');
  // Ancienne distance non remplacée.
  assert.ok(pieges('q-maj-b').includes(a.etape('C').avant.get('B')!));
  assert.ok(pieges('q-maj-d').includes(a.etape('B').avant.get('D')!));
  assert.ok(pieges('v-maj-d').includes(a.etape('D').avant.get('F')!));
  // Poids de l'arête seul.
  assert.ok(pieges('q-maj-b').includes(G.get('C')!.get('B')!));
  assert.ok(pieges('q-maj-d').includes(G.get('B')!.get('D')!));
  assert.ok(pieges('v-maj-b').includes(G.get('E')!.get('F')!));
  assert.ok(pieges('v-maj-d').includes(G.get('D')!.get('F')!));
  // Première distance reçue par l'arrivée.
  assert.ok(pieges('q-distance').includes(a.premiere.get('F')!));
  assert.ok(pieges('v-distance').includes(a.premiere.get('D')!));
  const r = dijkstra(ROUTES, 'P');
  assert.ok(pieges('q-pb-distance').includes(r.premiere.get('V')!));
  assert.ok(pieges('q-pb-provisoire').includes(r.etape('R').avant.get('S')!));
  assert.ok(pieges('q-pb-provisoire').includes(ROUTES.get('R')!.get('S')!));
  const l = dijkstra(LIVRAISONS, 'W');
  assert.ok(pieges('v-pb-distance').includes(l.premiere.get('O')!));
  assert.ok(pieges('v-pb-provisoire').includes(l.etape('K').avant.get('M')!));
  assert.ok(pieges('v-pb-provisoire').includes(LIVRAISONS.get('K')!.get('M')!));
  const rac = lireGraphe(Q('t-raccourci').figure!);
  assert.ok(pieges('t-raccourci').includes(dijkstra(rac, 'S').premiere.get('T')!));
  // Le marcheur naïf se trompe là où on le dit (et seulement là).
  const glo = lireGraphe(Q('t-glouton').figure!);
  assert.ok(pieges('t-glouton').includes(glouton(glo, 'S', 'T')));
  assert.notEqual(glouton(glo, 'S', 'T'), attendu('t-glouton'));
  // Le chemin A → C → E → F proposé dans q-chemin est celui de la première distance de F.
  assert.equal(longueur(G, 'A → C → E → F'), a.premiere.get('F'));
});

test('Dijkstra : séance valide, provisoire, conforme au gabarit « algorithme »', () => {
  assert.deepEqual(problemesDeSeance(S, { erreurExiste: (id) => CATALOGUE_ERREURS.some((e) => e.id === id) }), []);
  assert.equal(S.review, 'pending');
  const parcours = S.deroule.filter((e) => e.kind === 'question').map((e) => Q(e.id));
  // Remettre les étapes dans l'ordre ; prévoir l'état après une étape ; donner le résultat sur un nouvel exemple.
  assert.equal(Q('q-ordre').format.kind, 'ordre');
  for (const c of ['ordonner-etapes', 'choisir-sommet', 'mettre-a-jour', 'resultat-final']) assert.ok(parcours.some((q) => q.evaluation!.situation.capacite === c), c);
  const pb = parcours.filter((q) => q.contexte === 'c-routes');
  assert.ok(pb.length >= 2 && pb.every((q) => q.evaluation));
  // Un cas où l'idée naïve échoue (gabarit : diversité).
  assert.ok(S.hypotheses.some((h) => h.transferts.includes('t-glouton')));
  // Les distances sont tapées, jamais choisies.
  for (const q of S.questions.filter((x) => x.evaluation && /mettre-a-jour|resultat-final/.test(x.evaluation.situation.capacite))) assert.equal(q.format.kind, 'nombre', q.id);
  const niveaux = new Set(parcours.map((q) => q.evaluation!.niveau));
  for (const n of ['connaissance', 'comprehension', 'application']) assert.ok(niveaux.has(n as never), n);
  for (const e of CATALOGUE_ERREURS.filter((x) => x.sousChapitres.includes(S.sousChapitre))) {
    assert.ok(S.hypotheses.some((h) => h.erreurId === e.id), e.id);
    for (const d of e.detection) if (d.kind === 'seance') for (const id of d.questionIds) assert.ok(Q(id), `${e.id} : ${id}`);
    for (const ref of e.preuveDeCorrection.attestePar) assert.ok(Q(ref.split('.').pop()!)?.evaluation, ref);
  }
  assert.equal(verifier(Q('q-distance'), '12').verdict, 'juste');
  assert.equal(verifier(Q('q-distance'), '14').verdict, 'faux');
  assert.equal(verifier(Q('q-ordre'), JSON.stringify([0, 1, 2, 3, 4])).verdict, 'juste');
  assert.equal(verifier(Q('q-ordre'), JSON.stringify([0, 2, 1, 3, 4])).verdict, 'faux');
});

// ─── Parcours par le vrai moteur ──────────────────────────────────────────────

function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  if (f.kind === 'vrai-faux') return f.bonne ? 'vrai' : 'faux';
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  return f.attendu;
}
const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 9).getTime();
let seq = 0;
function passage(at: number, prev: Activity[], valeurs: Record<string, string> = {}): { e: EtatSeance; a: Activity } {
  let e = demarrer(S, { dejaPosees: dejaPoseesDuJournal(S, prev) });
  const utilisees = new Set<string>();
  let t = at;
  for (let g = 0; e.courant.kind !== 'fin' && g < 800; g++) {
    t += 1000;
    const m = e.courant;
    let a: { t: 'continuer' } | { t: 'repondre'; valeur: string };
    if (m.kind === 'explication' || (m.kind === 'question' && m.repondu)) a = { t: 'continuer' };
    else {
      const q = Q(m.id);
      if (valeurs[q.id] !== undefined && !m.reprise && !utilisees.has(q.id)) {
        utilisees.add(q.id);
        a = { t: 'repondre', valeur: valeurs[q.id] };
      } else a = { t: 'repondre', valeur: bonne(q) };
    }
    e = appliquer(S, e, { ...a, at: t } as Action);
  }
  assert.equal(e.courant.kind, 'fin', 'séance terminée');
  const conf = { source: 'catalog' as const, confidence: 1, status: 'confirmed' as const };
  return {
    e,
    a: {
      id: `d${++seq}`, studentId: 's', kind: 'exercise', refId: refDeSeance(S), subjectId: 'maths', chapterId: S.chapterId, notions: S.notions, title: S.titre,
      startedAt: at, endedAt: t, activeMs: t - at, status: 'completed', classification: conf,
      evidence: preuvesDeLaSeance(S, e), errors: erreursDeLaSeance(S, e), result: resultatDeLaSeance(S, e), updatedAt: t,
    },
  };
}
const posees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'question').map((x) => (x as { id: string }).id);
const explications = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'explication').map((x) => (x as { id: string }).id);

test('Dijkstra (moteur) : chaque erreur mène à sa vérification, son explication et un nouveau cas', () => {
  const juste = passage(T0, []);
  assert.deepEqual(posees(juste.e), S.deroule.filter((x) => x.kind === 'question').map((x) => x.id));
  const scenarios: [Record<string, string>, string, string, string][] = [
    [{ 'q-maj-b': '7', 's-maj': '1' }, 's-maj', 'x-maj', 'dijkstra-mise-a-jour'],
    [{ 'q-maj-d': '4', 's-poids': '1' }, 's-poids', 'x-poids', 'dijkstra-poids-arete'],
    [{ 'q-distance': '14', 's-provisoire': '1' }, 's-provisoire', 'x-provisoire', 'dijkstra-arret-premature'],
    [{ 'q-premier': '1', 's-choix': '1' }, 's-choix', 'x-choix', 'dijkstra-choix-sommet'],
  ];
  for (const [valeurs, sonde, explication, erreur] of scenarios) {
    const p = passage(T0, [], valeurs);
    assert.ok(posees(p.e).includes(sonde), `${sonde} posée`);
    assert.ok(explications(p.e).includes(explication), `${explication} montrée`);
    const h = S.hypotheses.find((x) => x.explication === explication)!;
    assert.ok(h.transferts.some((t) => posees(p.e).includes(t)), `un nouveau cas après ${explication}`);
    assert.ok(p.a.errors.some((x) => x.code.endsWith(erreur)), `${erreur} relevée`);
    assert.ok(!p.a.evidence.some((x) => /\.s-/.test(x.itemId ?? '')), 'une sonde n’est jamais une preuve');
  }
});

test('Dijkstra (moteur) : 2ᵉ passage = les 9 variantes ; acquis sur deux jours ; répéter n’établit rien', () => {
  const p1 = passage(T0, []);
  const p2 = passage(T0 + 3 * DAY, [p1.a]);
  const q2 = posees(p2.e);
  for (const [q, [v]] of Object.entries(S.variantes!)) {
    assert.ok(q2.includes(v), `variante ${v} posée`);
    assert.ok(!q2.includes(q), `${q} n’est pas reposée`);
  }
  const etat = (acts: Activity[]) => evaluerSousChapitres(acts, 'maths').etats.find((x) => x.key === S.sousChapitre)!;
  assert.notEqual(etat([p1.a]).etat, 'mastered');
  assert.equal(etat([p1.a, p2.a]).etat, 'mastered');
  assert.equal(etat([p1.a, p2.a]).maitrise!.statut, 'etabli');
  assert.notEqual(etat([p1.a, passage(T0 + 3 * DAY, []).a]).maitrise!.statut, 'etabli');
});

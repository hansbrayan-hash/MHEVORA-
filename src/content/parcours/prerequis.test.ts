import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listSubChapters, REFERENTIELS } from '@/content/referentiel';
import { CORRESPONDANCES, PREREQUIS_MOBILISES } from '@/content/referentiel/correspondances';
import type { SubjectId } from '@/types/education';
import {
  accessibles,
  complementaires,
  detecterCycle,
  estBloquant,
  estOriente,
  estSousChapitre,
  manquants,
  CHAINES_VERIFIEES,
  MOBILISES_NON_RETENUS,
  niveaux,
  ordreTopologique,
  PREREQUIS,
  prerequisDirects,
  prerequisTransitifs,
  profondeurs,
} from './prerequis';

/**
 * Graphe des prérequis (phase B). Ces tests vérifient la cohérence du graphe, pas la justesse pédagogique
 * de chaque arête (analyse MHÉVORA, à relire par un enseignant).
 */
const paire = (a: string, b: string) => `${a} → ${b}`;

test('prérequis : chaque arête relie deux sous-chapitres réels, sans doublon ni boucle, avec sa justification', () => {
  const vues = new Set<string>();
  for (const p of PREREQUIS) {
    assert.ok(estSousChapitre(p.de), `sous-chapitre inconnu : ${p.de}`);
    assert.ok(estSousChapitre(p.requiert), `prérequis inconnu : ${p.requiert} (depuis ${p.de})`);
    assert.notEqual(p.de, p.requiert, `boucle sur ${p.de}`);
    assert.ok(!vues.has(paire(p.de, p.requiert)), `arête en double : ${paire(p.de, p.requiert)}`);
    assert.ok(!vues.has(paire(p.requiert, p.de)), `arête dans les deux sens : ${paire(p.de, p.requiert)}`);
    vues.add(paire(p.de, p.requiert));
    assert.ok(p.justification.length >= 10, `${paire(p.de, p.requiert)} : justification absente ou trop courte`);
    if (p.certitude === 'incertaine') {
      assert.ok(p.justification.startsWith('Manque :'), `${paire(p.de, p.requiert)} : une arête incertaine doit dire ce qui manque`);
      assert.notEqual(p.force, 'indispensable', 'une arête incertaine ne peut pas être indispensable');
    }
    // Pas de dépendance « parce que c'est le même chapitre » ou « parce que ça vient après ».
    assert.ok(!/même chapitre|ordre du programme|vient (juste )?après|suite logique/i.test(p.justification), `${paire(p.de, p.requiert)} : justification fondée sur l’ordre`);
  }
});

test('prérequis : aucun cycle (indispensables et utiles), et le détecteur repère bien un cycle', () => {
  assert.equal(detecterCycle(PREREQUIS.filter(estOriente)), null);
  assert.deepEqual(detecterCycle([{ de: 'a', requiert: 'b' }, { de: 'b', requiert: 'c' }, { de: 'c', requiert: 'a' }]), ['a', 'b', 'c', 'a']);
  assert.equal(detecterCycle([{ de: 'a', requiert: 'b' }, { de: 'a', requiert: 'c' }, { de: 'b', requiert: 'c' }]), null);
});

test('prérequis : graphe minimal (pas d’arête déjà impliquée par un intermédiaire indispensable)', () => {
  for (const p of PREREQUIS.filter(estOriente)) {
    const autres = prerequisDirects(p.de, estBloquant).filter((q) => q.requiert !== p.requiert);
    const deja = autres.some((q) => q.requiert === p.requiert || prerequisTransitifs(q.requiert).has(p.requiert));
    assert.ok(!deja, `${paire(p.de, p.requiert)} (${p.force}) est déjà impliquée par un autre prérequis indispensable`);
  }
});

test('prérequis : pas de parcours linéaire mécanique (aucun chapitre enchaîné dans l’ordre du programme)', () => {
  const parChapitre = new Map<string, string[]>();
  for (const sc of listSubChapters()) parChapitre.set(`${sc.subjectId}/${sc.chapterId}`, [...(parChapitre.get(`${sc.subjectId}/${sc.chapterId}`) ?? []), sc.key]);
  for (const [chapitre, cles] of parChapitre) {
    if (cles.length < 3) continue;
    const internes = PREREQUIS.filter((p) => estBloquant(p) && cles.includes(p.de) && cles.includes(p.requiert));
    const chaine = cles.slice(1).every((k, i) => internes.some((p) => p.de === k && p.requiert === cles[i]));
    const simpleChaine = chaine && internes.length === cles.length - 1;
    assert.equal(simpleChaine, chapitre in CHAINES_VERIFIEES, `${chapitre} : ${simpleChaine ? 'simple chaîne dans l’ordre du programme, non vérifiée' : 'déclaré comme chaîne mais ne l’est pas'}`);
  }
  for (const [c, raison] of Object.entries(CHAINES_VERIFIEES)) assert.ok(parChapitre.has(c) && raison.length > 30, `${c} : chaîne vérifiée sans objet ou sans raison`);
  // Liberté : dans chaque matière, plusieurs sous-chapitres peuvent être abordés sans prérequis indispensable.
  for (const s of Object.keys(REFERENTIELS) as SubjectId[]) assert.ok((niveaux(s)[0] ?? []).length >= 3, `${s} : trop peu de points d’entrée`);
});

test('prérequis : niveaux et ordre respectent toutes les arêtes bloquantes et couvrent les 242 sous-chapitres une fois', () => {
  const tous = listSubChapters().map((sc) => sc.key);
  assert.equal(tous.length, 242);
  const ordre = ordreTopologique();
  assert.deepEqual([...ordre].sort(), [...tous].sort());
  const position = new Map(ordre.map((k, i) => [k, i]));
  for (const p of PREREQUIS.filter(estBloquant)) assert.ok(position.get(p.requiert)! < position.get(p.de)!, `ordre violé : ${paire(p.de, p.requiert)}`);
  const prof = profondeurs();
  for (const p of PREREQUIS.filter(estBloquant)) assert.ok(prof.get(p.requiert)! < prof.get(p.de)!);
  // Un même niveau ne contient jamais deux sous-chapitres dont l'un est indispensable à l'autre.
  for (const n of niveaux()) for (const k of n) for (const q of prerequisDirects(k, estBloquant)) assert.ok(!n.includes(q.requiert));
  // Matières sans référentiel : rien n'est inventé.
  assert.deepEqual(niveaux('anglais'), []);
});

test('prérequis : manquants et accessibles (l’acquis est fourni par l’appelant, rien n’est lu dans le suivi)', () => {
  const vide = new Set<string>();
  const departs = accessibles(vide);
  assert.ok(departs.length > 0);
  for (const k of departs) assert.equal(prerequisDirects(k, estBloquant).length, 0);

  const cible = 'chimie/acide-base/demi-equivalence';
  const m = manquants(cible, vide);
  assert.ok(m.includes('chimie/couples-acide-base/ka-pka') && m.includes('maths/log-exp/logarithme-decimal'));
  assert.ok(m.indexOf('maths/log-exp/logarithme-decimal') < m.indexOf('chimie/ph-eau/definition-ph'), 'du plus fondamental au plus proche');
  assert.deepEqual(manquants(cible, new Set(m)), []);
  const sansEquivalence = new Set(m.filter((k) => k !== 'chimie/acide-base/equivalence'));
  assert.equal(accessibles(sansEquivalence, 'chimie').includes(cible), false, 'l’équivalence reste à faire');
  assert.ok(accessibles(sansEquivalence, 'chimie').includes('chimie/acide-base/equivalence'));
  assert.ok(accessibles(new Set(m), 'chimie').includes(cible));

  // Une arête incertaine ne bloque jamais : ln reste accessible sans les primitives.
  const ln = 'maths/log-exp/logarithme-neperien';
  assert.ok(!manquants(ln, vide).includes('maths/integrales/primitives'));
  assert.ok(prerequisDirects(ln).some((p) => p.requiert === 'maths/integrales/primitives' && p.certitude === 'incertaine'));
});

test('prérequis : les prérequis relevés dans les cours (étape 2) sont tous pris en compte ou écartés avec une raison', () => {
  for (const [lecon, liens] of Object.entries(PREREQUIS_MOBILISES)) {
    const couverts = Object.entries(CORRESPONDANCES)
      .filter(([ref]) => ref.startsWith(`section:${lecon}#`))
      .flatMap(([, ls]) => ls.filter((l) => l.nature === 'directe' || l.nature === 'partielle').map((l) => l.sousChapitre));
    for (const l of liens) {
      const raison = MOBILISES_NON_RETENUS[lecon]?.[l.sousChapitre];
      const pris = couverts.some((s) => prerequisTransitifs(s, estOriente).has(l.sousChapitre));
      assert.ok(pris !== !!raison, `${lecon} → ${l.sousChapitre} : ${pris ? 'pris en compte ET écarté' : 'ni pris en compte ni écarté'}`);
      if (raison) assert.ok(raison.length > 20);
    }
  }
  for (const [lecon, cibles] of Object.entries(MOBILISES_NON_RETENUS)) {
    for (const c of Object.keys(cibles)) assert.ok(PREREQUIS_MOBILISES[lecon]?.some((l) => l.sousChapitre === c), `écart sans objet : ${lecon} → ${c}`);
  }
});

test('prérequis : cas de contrôle', () => {
  const force = (de: string, requiert: string) => PREREQUIS.find((p) => p.de === de && p.requiert === requiert)?.force;
  // Indispensable : utilisé dans la définition.
  assert.equal(force('maths/complexes/argument', 'maths/complexes/module'), 'indispensable');
  assert.equal(force('chimie/acide-base/demi-equivalence', 'chimie/couples-acide-base/ka-pka'), 'indispensable');
  assert.equal(force('physique/cinematique/chute-libre-projectile-champ-pesanteur', 'maths/integrales/primitives'), 'indispensable');
  // Utile seulement : la méthode n'est pas requise pour comprendre une notion de philosophie.
  assert.equal(force('philosophie/politique/etat', 'philosophie/methodologie/techniques-dissertation'), 'utile');
  // Indépendants : même chapitre, aucune dépendance.
  assert.equal(prerequisTransitifs('physique/champs/champ-magnetique').size, 0);
  assert.equal(prerequisTransitifs('maths/graphes/chaines-cycles-euleriens').has('maths/graphes/matrice-adjacence'), false);
  assert.equal(prerequisTransitifs('maths/graphes/graphes-ponderes-plus-court-chemin').has('maths/graphes/chaines-cycles-euleriens'), false);
  // Complémentaires : pas d'ordre, mais un rapprochement.
  assert.ok(complementaires('physique/rc-rl/charge-decharge-dipole-rc').includes('physique/rc-rl/etablissement-rupture-courant-dipole-rl'));
  assert.equal(prerequisTransitifs('physique/rc-rl/etablissement-rupture-courant-dipole-rl', estOriente).has('physique/rc-rl/charge-decharge-dipole-rc'), false);
  // Entre matières : mathématiques → physique et chimie.
  assert.ok(prerequisTransitifs('physique/nucleaire/loi-decroissance-radioactive').has('maths/log-exp/logarithme-neperien'));
});

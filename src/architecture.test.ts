import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * ARCHITECTURE DES DÉPENDANCES — mécanisme centralisé (étape 4, phase 4.0).
 *
 * Remplace les cinq vérifications d'isolation qui étaient dispersées dans :
 * - content/referentiel/correspondances.test.ts (« seul le moteur lit la cartographie ») ;
 * - content/parcours/parcours.test.ts (« seuls les moteurs lisent le modèle de parcours ») ;
 * - tracking/sousChapitres.test.ts, tracking/orientation.test.ts, tracking/difficultes.test.ts (« aucun écran ne lit… »).
 * Ces règles sont reprises ci-dessous, adaptées aux deux nouveaux modules neutres (ressources.ts, activites.ts), et
 * complétées par une vérification d'absence de cycle sur tout le code de l'application.
 *
 * Le graphe est construit à partir des instructions d'import réelles (`import … from`, `export … from`, `import '…'`,
 * `import('…')`, `require('…')`), en résolvant l'alias `@/` et les chemins relatifs. Les fichiers de test sont exclus :
 * ils peuvent tout lire pour vérifier.
 */

const SRC = __dirname;
const rel = (f: string) => path.relative(SRC, f).split(path.sep).join('/');

interface Import {
  cible: string; // chemin relatif à src/, sans extension résolue
  typeSeulement: boolean; // `import type` / `export type` : aucun effet à l'exécution
}

function fichiersSource(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return fichiersSource(p);
    return /\.(ts|tsx)$/.test(e.name) && !/\.test\.ts$/.test(e.name) && !e.name.endsWith('.d.ts') ? [p] : [];
  });
}

function resoudre(depuis: string, spec: string): string | null | undefined {
  let base: string;
  if (spec.startsWith('@/')) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(depuis), spec);
  else return null; // paquet externe
  if (/\.(?!tsx?$)[a-z0-9]+$/i.test(spec)) return null; // image, police, son… : pas un module de code
  for (const c of [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return rel(c);
  }
  return undefined; // import interne introuvable
}

const IMPORT = /(?:^|[\s;])(?:import|export)\s+(type\s+)?(?:[\w*{}\s,$]+?\s+from\s+)?['"]([^'"]+)['"]|(?:require|import)\(\s*['"]([^'"]+)['"]\s*\)/g;

function construireGraphe() {
  const graphe = new Map<string, Import[]>();
  const introuvables: string[] = [];
  for (const f of fichiersSource(SRC)) {
    const texte = fs.readFileSync(f, 'utf8');
    const imports: Import[] = [];
    for (const m of texte.matchAll(IMPORT)) {
      const spec = m[2] ?? m[3];
      const cible = resoudre(f, spec);
      if (cible === null) continue;
      if (cible === undefined) {
        introuvables.push(`${rel(f)} → ${spec}`);
        continue;
      }
      imports.push({ cible, typeSeulement: !!m[1] });
    }
    graphe.set(rel(f), imports);
  }
  return { graphe, introuvables };
}

const { graphe: GRAPHE, introuvables: INTROUVABLES } = construireGraphe();
const lecteursDe = (cible: (f: string) => boolean) =>
  [...GRAPHE].filter(([f, imps]) => !cible(f) && imps.some((i) => cible(i.cible))).map(([f]) => f).sort();

/** Composantes fortement connexes de plus d'un fichier (Tarjan), sur les imports qui existent à l'exécution. */
function cycles(): string[][] {
  let index = 0;
  const pile: string[] = [];
  const surPile = new Set<string>();
  const idx = new Map<string, number>();
  const bas = new Map<string, number>();
  const out: string[][] = [];
  const visiter = (v: string) => {
    idx.set(v, index);
    bas.set(v, index++);
    pile.push(v);
    surPile.add(v);
    for (const { cible: w, typeSeulement } of GRAPHE.get(v) ?? []) {
      if (typeSeulement || !GRAPHE.has(w)) continue;
      if (!idx.has(w)) {
        visiter(w);
        bas.set(v, Math.min(bas.get(v)!, bas.get(w)!));
      } else if (surPile.has(w)) bas.set(v, Math.min(bas.get(v)!, idx.get(w)!));
    }
    if (bas.get(v) === idx.get(v)) {
      const c: string[] = [];
      let w: string;
      do {
        w = pile.pop()!;
        surPile.delete(w);
        c.push(w);
      } while (w !== v);
      if (c.length > 1) out.push(c.sort());
    }
  };
  for (const v of GRAPHE.keys()) if (!idx.has(v)) visiter(v);
  return out;
}

// ─── Règles ────────────────────────────────────────────────────────────────────

/** Moteurs pédagogiques recalculés à partir du journal (étapes 3 et 4, dont l'état central de la phase 4.1). Aucun écran ne les lit encore. */
const MOTEURS = ['tracking/ressources.ts', 'tracking/activites.ts', 'tracking/sousChapitres.ts', 'tracking/orientation.ts', 'tracking/difficultes.ts', 'tracking/observations.ts', 'tracking/eleve.ts', 'tracking/revisions.ts', 'tracking/maitrise.ts'];

/**
 * Qui a le droit de lire quoi. Les fichiers situés dans `dossier` (le modèle lui-même) peuvent toujours le lire.
 * La liste est fermée : tout autre lecteur fait échouer le test.
 */
const LECTEURS_AUTORISES: { cible: string; dossier: string; estCible: (f: string) => boolean; lecteurs: string[]; pourquoi: string }[] = [
  {
    cible: 'content/referentiel/correspondances.ts (cartographie de l’étape 2)',
    dossier: 'content/referentiel/',
    estCible: (f) => f === 'content/referentiel/correspondances.ts',
    lecteurs: ['tracking/ressources.ts', 'tracking/maitrise.ts'],
    pourquoi: 'deux lecteurs de la cartographie : l’index des contenus, et le module des états de maîtrise (périmètre de chaque question évaluée, règle R10)',
  },
  {
    cible: 'content/parcours/ (déroulés, prérequis, catalogue des erreurs)',
    dossier: 'content/parcours/',
    estCible: (f) => f.startsWith('content/parcours/'),
    lecteurs: ['tracking/ressources.ts', 'tracking/activites.ts', 'tracking/sousChapitres.ts', 'tracking/orientation.ts', 'tracking/difficultes.ts', 'tracking/observations.ts', 'tracking/eleve.ts', 'tracking/revisions.ts', 'tracking/maitrise.ts'],
    pourquoi: 'seuls les moteurs pédagogiques lisent le modèle de parcours (dont les méthodes de révision, phase 4.3) ; aucun écran',
  },
  {
    cible: 'content/parcours/revision.ts (méthodes de révision, phase 4.3)',
    dossier: 'content/parcours/revision.ts',
    estCible: (f) => f === 'content/parcours/revision.ts',
    lecteurs: ['tracking/revisions.ts'],
    pourquoi: 'un seul mécanisme propriétaire de la planification des révisions : lui seul lit les intervalles et les méthodes',
  },
  {
    cible: 'tracking/ressources.ts (index des contenus)',
    dossier: 'tracking/ressources.ts',
    estCible: (f) => f === 'tracking/ressources.ts',
    lecteurs: ['tracking/activites.ts', 'tracking/sousChapitres.ts', 'tracking/orientation.ts', 'tracking/difficultes.ts', 'tracking/observations.ts', 'tracking/revisions.ts'],
    pourquoi: 'aucun écran ne lit encore l’index',
  },
  {
    cible: 'tracking/activites.ts (choix des activités)',
    dossier: 'tracking/activites.ts',
    estCible: (f) => f === 'tracking/activites.ts',
    lecteurs: ['tracking/orientation.ts', 'tracking/difficultes.ts', 'tracking/revisions.ts'],
    pourquoi: 'module neutre partagé par l’orientation, les difficultés et la révision (type des activités)',
  },
  {
    cible: 'tracking/sousChapitres.ts (progression par sous-chapitre)',
    dossier: 'tracking/sousChapitres.ts',
    estCible: (f) => f === 'tracking/sousChapitres.ts',
    lecteurs: ['tracking/orientation.ts', 'tracking/difficultes.ts', 'tracking/eleve.ts', 'tracking/revisions.ts'],
    pourquoi: 'seules l’orientation, les difficultés et la révision (date de maîtrise rejouée) prolongent la progression',
  },
  {
    cible: 'tracking/observations.ts (erreurs observées dans le journal)',
    dossier: 'tracking/observations.ts',
    estCible: (f) => f === 'tracking/observations.ts',
    lecteurs: ['tracking/eleve.ts', 'tracking/difficultes.ts'],
    pourquoi: 'lu par l’état central ; les difficultés le réexportent pour garder leur interface',
  },
  {
    cible: 'tracking/eleve.ts (état pédagogique central, phase 4.1)',
    dossier: 'tracking/eleve.ts',
    estCible: (f) => f === 'tracking/eleve.ts',
    lecteurs: ['tracking/orientation.ts', 'tracking/difficultes.ts', 'tracking/revisions.ts'],
    pourquoi: 'l’orientation, les difficultés et la révision lisent l’état central ; aucun écran ne le lit encore',
  },
  {
    cible: 'tracking/orientation.ts',
    dossier: 'tracking/orientation.ts',
    estCible: (f) => f === 'tracking/orientation.ts',
    // Mission mathématiques, phase G : un seul lecteur, la couche de lecture des écrans (accueil, page chapitre).
    lecteurs: ['tracking/propositions.ts'],
    pourquoi: 'aucun moteur ne lit l’orientation (les difficultés ne dépendent plus d’elle) ; les écrans la lisent seulement à travers tracking/propositions.ts, qui ne décide rien',
  },
  {
    cible: 'tracking/difficultes.ts',
    dossier: 'tracking/difficultes.ts',
    estCible: (f) => f === 'tracking/difficultes.ts',
    lecteurs: ['tracking/orientation.ts', 'tracking/revisions.ts'],
    pourquoi: 'l’orientation lit le bilan des erreurs pour décider seule de l’ordre (phase 4.2) ; la révision, pour revérifier les erreurs corrigées (phase 4.3) ; aucun écran',
  },
  {
    cible: 'tracking/maitrise.ts (états de maîtrise après l’acquisition, mission mathématiques phase B)',
    dossier: 'tracking/maitrise.ts',
    estCible: (f) => f === 'tracking/maitrise.ts',
    lecteurs: ['tracking/sousChapitres.ts', 'tracking/competencies.ts', 'tracking/objectives.ts', 'tracking/notions.ts', 'tracking/orientation.ts', 'tracking/revisions.ts'],
    pourquoi: 'les règles R1 à R11 sont appliquées par les moteurs d’unités ; aucun écran ne les lit directement',
  },
  {
    cible: 'tracking/revisions.ts (planification des révisions, phase 4.3)',
    dossier: 'tracking/revisions.ts',
    estCible: (f) => f === 'tracking/revisions.ts',
    lecteurs: ['tracking/orientation.ts'],
    pourquoi: 'un seul propriétaire de la planification ; seule l’orientation lit le plan pour proposer « réviser » ; aucun écran',
  },
];

/**
 * Cycles antérieurs à la phase 4.0, connus et documentés. La liste doit rester EXACTE : un nouveau cycle fait échouer
 * le test, et un cycle disparu doit en être retiré.
 * - stats.ts ↔ attempts.ts : attempts.ts n'utilise `minutesOf` qu'à l'appel (commentaire dans attempts.ts) ; ancien,
 *   hors du périmètre des moteurs pédagogiques, laissé tel quel (pas de modification sans nécessité).
 */
const CYCLES_CONNUS = [['tracking/attempts.ts', 'tracking/stats.ts']];

// ─── Tests ─────────────────────────────────────────────────────────────────────

test('architecture : le graphe des imports est complet (aucun import interne introuvable, liens connus détectés)', () => {
  assert.deepEqual(INTROUVABLES, []);
  assert.ok(GRAPHE.size > 100, `trop peu de fichiers analysés : ${GRAPHE.size}`);
  for (const m of MOTEURS) assert.ok(GRAPHE.has(m), `moteur introuvable : ${m}`);
  // Garde-fous contre un analyseur qui ne verrait rien : quelques liens réels doivent être trouvés.
  const lit = (de: string, vers: string) => (GRAPHE.get(de) ?? []).some((i) => i.cible === vers);
  assert.ok(lit('tracking/orientation.ts', 'tracking/sousChapitres.ts'));
  assert.ok(lit('tracking/difficultes.ts', 'tracking/activites.ts'));
  assert.ok(lit('tracking/ressources.ts', 'content/referentiel/correspondances.ts'));
  assert.ok(lit('tracking/orientation.ts', 'content/parcours/prerequis.ts'));
  assert.ok(lit('content/parcours/types.ts', 'tracking/types.ts'), 'les imports « type » sont aussi lus');
});

test('architecture : aucune dépendance circulaire (moteurs pédagogiques sans aucun cycle, cycles anciens listés exactement)', () => {
  const trouves = cycles();
  const cle = (c: string[]) => c.join(' ↔ ');
  assert.deepEqual(trouves.map(cle).sort(), CYCLES_CONNUS.map(cle).sort());
  const pedagogique = (f: string) => MOTEURS.includes(f) || f.startsWith('content/parcours/') || f.startsWith('content/referentiel/');
  for (const c of trouves) assert.ok(!c.some(pedagogique), `cycle dans le moteur pédagogique : ${cle(c)}`);
  // L'état central ne dépend d'aucun de ses lecteurs (phase 4.1).
  for (const lecteur of ['tracking/orientation.ts', 'tracking/difficultes.ts'])
    assert.ok(!(GRAPHE.get('tracking/eleve.ts') ?? []).some((i) => i.cible === lecteur), `eleve.ts ne doit pas lire ${lecteur}`);
  // Le cas que la phase 4.0 a supprimé : les difficultés ne dépendent plus de l'orientation.
  assert.ok(!(GRAPHE.get('tracking/difficultes.ts') ?? []).some((i) => i.cible === 'tracking/orientation.ts'));
});

test('architecture : chaque modèle n’est lu que par ses lecteurs autorisés (aucun écran ne lit les moteurs)', () => {
  for (const r of LECTEURS_AUTORISES) {
    const lus = lecteursDe(r.estCible).filter((f) => !f.startsWith(r.dossier));
    const interdits = lus.filter((f) => !r.lecteurs.includes(f));
    assert.deepEqual(interdits, [], `${r.cible} : lecteurs non autorisés (${r.pourquoi})`);
    for (const l of r.lecteurs) assert.ok(GRAPHE.has(l), `lecteur autorisé introuvable : ${l}`);
  }
  // Aucun écran, composant, service ou hook n'importe un moteur pédagogique, même pour un type.
  for (const [f, imps] of GRAPHE) {
    if (MOTEURS.includes(f) || !/^(app|features|components|hooks|services)\//.test(f)) continue;
    const lus = imps.filter((i) => MOTEURS.includes(i.cible) || i.cible.startsWith('content/parcours/') || i.cible === 'content/referentiel/correspondances.ts');
    assert.deepEqual(lus.map((i) => i.cible), [], `${f} lit un moteur pédagogique`);
  }
});

test('architecture : le contenu ne dépend pas du suivi (seulement des types du journal)', () => {
  for (const [f, imps] of GRAPHE) {
    if (!f.startsWith('content/')) continue;
    const suivi = imps.filter((i) => i.cible.startsWith('tracking/'));
    for (const i of suivi) assert.ok(i.cible === 'tracking/types.ts' && i.typeSeulement, `${f} importe ${i.cible}`);
  }
  // Les moteurs ne dépendent pas des écrans.
  for (const m of MOTEURS) {
    const ui = (GRAPHE.get(m) ?? []).filter((i) => /^(app|features|components|hooks)\//.test(i.cible));
    assert.deepEqual(ui, [], `${m} dépend de l’interface`);
  }
});

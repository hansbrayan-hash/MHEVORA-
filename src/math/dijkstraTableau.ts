import type { Tableau } from './tableau';

/**
 * TABLEAU DE DIJKSTRA calculé à partir des arêtes du graphe (jamais recopié à la main : aucune case ne peut être fausse).
 *
 * Une colonne par sommet, une ligne par étape :
 * - ligne « Départ » : 0 sous le départ, ∞ ailleurs ;
 * - ligne « X (d) » : on vient de FIXER X à la distance d ; sous chaque sommet non fixé, sa distance provisoire et sa
 *   provenance (« 5 (C) » = 5, en venant de C) ; « ✔ » sous les sommets déjà fixés.
 * La plus petite distance provisoire de chaque ligne (le prochain sommet à fixer) est mise en valeur.
 */

export type AreteP = [string, string, number];

export interface EtapeDijkstra {
  /** Sommet fixé à cette étape (null pour la ligne de départ). */
  fixe: string | null;
  d: number;
  /** Distances provisoires et provenances APRÈS la mise à jour des voisins. */
  dist: Map<string, number>;
  prov: Map<string, string>;
  fixes: Set<string>;
}

export function etapesDijkstra(sommets: string[], aretes: AreteP[], depart: string): EtapeDijkstra[] {
  const voisins = new Map(sommets.map((s) => [s, [] as [string, number][]]));
  for (const [a, b, p] of aretes) {
    voisins.get(a)!.push([b, p]);
    voisins.get(b)!.push([a, p]);
  }
  const dist = new Map(sommets.map((s) => [s, s === depart ? 0 : Infinity]));
  const prov = new Map<string, string>();
  const fixes = new Set<string>();
  const etapes: EtapeDijkstra[] = [{ fixe: null, d: 0, dist: new Map(dist), prov: new Map(prov), fixes: new Set(fixes) }];
  while (fixes.size < sommets.length) {
    const libres = sommets.filter((s) => !fixes.has(s) && dist.get(s)! < Infinity);
    if (!libres.length) break;
    const x = libres.reduce((m, s) => (dist.get(s)! < dist.get(m)! ? s : m));
    fixes.add(x);
    for (const [v, p] of voisins.get(x)!) {
      if (fixes.has(v)) continue;
      const nd = dist.get(x)! + p;
      if (nd < dist.get(v)!) {
        dist.set(v, nd);
        prov.set(v, x);
      }
    }
    etapes.push({ fixe: x, d: dist.get(x)!, dist: new Map(dist), prov: new Map(prov), fixes: new Set(fixes) });
  }
  return etapes;
}

export interface OptionsTableau {
  /** Nombre de lignes montrées après « Départ » (par défaut : toutes). */
  lignes?: number;
  /** Case à faire trouver : dernière ligne montrée, colonne de ce sommet, écrite « ? ». */
  aTrouver?: string;
  /** Ne pas mettre en valeur le prochain sommet à fixer (quand c'est justement la question). */
  sansMiseEnValeur?: boolean;
  legende?: string;
}

const cellule = (e: EtapeDijkstra, s: string) => {
  if (e.fixes.has(s)) return '✔';
  const d = e.dist.get(s)!;
  if (d === Infinity) return '∞';
  const p = e.prov.get(s);
  return p ? `${d} (${p})` : String(d);
};

export function tableauDijkstra(sommets: string[], aretes: AreteP[], depart: string, o: OptionsTableau = {}): Tableau {
  const toutes = etapesDijkstra(sommets, aretes, depart);
  const montrees = toutes.slice(0, (o.lignes ?? toutes.length - 1) + 1);
  const lignes = montrees.map((e, i) => {
    const libres = sommets.filter((s) => !e.fixes.has(s) && e.dist.get(s)! < Infinity);
    const min = libres.length ? libres.reduce((m, s) => (e.dist.get(s)! < e.dist.get(m)! ? s : m)) : null;
    const derniere = i === montrees.length - 1;
    return [
      e.fixe ? `${e.fixe} (${e.d})` : 'Départ',
      ...sommets.map((s) => {
        if (derniere && o.aTrouver === s) return '?';
        const c = cellule(e, s);
        return s === min && !(derniere && o.sansMiseEnValeur) ? `**${c}**` : c;
      }),
    ];
  });
  return { entetes: ['Fixé', ...sommets], lignes, legende: o.legende };
}

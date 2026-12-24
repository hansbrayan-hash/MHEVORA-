/**
 * TABLEAUX DÉCLARATIFS : une méthode, une règle ou une loi qu'on comprend mieux en la VOYANT en lignes et colonnes
 * (tableau de Dijkstra, tableau de signes, échiquier de croisement, tableau d'avancement, table de vérité…).
 *
 * Conventions dans les cellules :
 * - « **texte** » : cellule mise en valeur (la valeur qu'on vient de fixer, le résultat) ;
 * - « ? » : cellule à trouver (l'élève la calcule dans la question qui accompagne le tableau) ;
 * - « » (vide) : rien à écrire.
 */

export interface Tableau {
  /** Ligne d'en-tête (noms des colonnes). */
  entetes: string[];
  /** Lignes du tableau ; chacune a autant de cellules que d'en-têtes. */
  lignes: string[][];
  /** Phrase sous le tableau : comment le lire. */
  legende?: string;
}

export type Cellule = { texte: string; ton: 'normal' | 'fort' | 'aTrouver' };

/** Lit une cellule selon les conventions ci-dessus. */
export function lireCellule(c: string): Cellule {
  const t = c.trim();
  if (t === '?') return { texte: '?', ton: 'aTrouver' };
  const m = /^\*\*(.+)\*\*$/.exec(t);
  if (m) return { texte: m[1], ton: 'fort' };
  return { texte: t, ton: 'normal' };
}

/** Problèmes d'écriture d'un tableau (vide si correct). */
export function problemesTableau(t: Tableau): string[] {
  const p: string[] = [];
  if (t.entetes.length < 2) p.push('au moins deux colonnes');
  if (t.lignes.length < 1) p.push('au moins une ligne');
  t.lignes.forEach((l, i) => {
    if (l.length !== t.entetes.length) p.push(`ligne ${i + 1} : ${l.length} cellules pour ${t.entetes.length} colonnes`);
  });
  return p;
}

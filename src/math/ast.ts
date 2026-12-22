/**
 * Arbre d'une expression mathématique (moteur d'écriture MHÉVORA, étape R1).
 *
 * L'arbre est produit par `analyser` (parse.ts) à partir d'une notation proche de LaTeX, puis mis en page par
 * `mettreEnPage` (layout.ts). Il ne dépend d'aucune bibliothèque d'affichage : il est testable sous Node.
 */

/** Classe d'un atome : elle décide des espaces autour de lui (règles de TeX). */
export type ClasseAtome = 'ord' | 'op' | 'bin' | 'rel' | 'open' | 'close' | 'punct' | 'inner';

/** Police d'un glyphe : italique pour les variables, droite pour les chiffres et les noms de fonctions, mathématique pour les symboles. */
export type StylePolice = 'it' | 'rm' | 'math';

export type Noeud =
  | { k: 'sym'; t: string; cls: ClasseAtome; police: StylePolice }
  | { k: 'row'; items: Noeud[] }
  /** `sansBarre` : coefficient binomial (\\binom, entre parenthèses). */
  | { k: 'frac'; num: Noeud; den: Noeud; taille?: 'd' | 't'; sansBarre?: true }
  | { k: 'sqrt'; corps: Noeud; indice?: Noeud }
  | { k: 'scripts'; base: Noeud; sup?: Noeud; sub?: Noeud }
  | { k: 'accent'; type: 'vec' | 'bar' | 'hat' | 'tilde' | 'dot'; corps: Noeud }
  | { k: 'delim'; gauche: string; droite: string; corps: Noeud }
  /** Grand opérateur (∑, ∏, ∫…). `bornes` : bornes au-dessus et au-dessous (true) ou à droite (false). */
  | { k: 'bigop'; t: string; bornes: boolean }
  /** Nom d'opérateur (lim, max, cos…), écrit en romain ; `bornes` comme pour bigop. */
  | { k: 'opname'; t: string; bornes: boolean }
  | { k: 'tableau'; env: Environnement; lignes: Noeud[][]; colonnes: ('l' | 'c' | 'r')[] }
  | { k: 'text'; t: string }
  | { k: 'space'; em: number }
  /** Saut de ligne imposé (`\\` hors d'un tableau). */
  | { k: 'newline' }
  | { k: 'error'; t: string };

export type Environnement = 'matrix' | 'pmatrix' | 'bmatrix' | 'vmatrix' | 'Vmatrix' | 'cases' | 'aligned' | 'array';

export interface ErreurAnalyse {
  message: string;
  position: number;
}

/**
 * Comparaison EXACTE des fractions rationnelles d'une variable (cahier des charges M1, point 2 ; mission
 * mathématiques, phase C).
 *
 * Une expression faite seulement de nombres, de la variable, de + − × ÷ et de puissances entières est une fraction
 * rationnelle P/Q à coefficients rationnels (calculs en BigInt, jamais approchés). Deux fractions sont égales si et
 * seulement si P₁·Q₂ − P₂·Q₁ = 0 (mise au même dénominateur) : c'est une preuve, pas un contrôle en des points.
 *
 * Domaine : la réponse doit être définie partout où l'attendue l'est. Toute racine du dénominateur écrit de la
 * réponse doit donc être une racine du dénominateur écrit de l'attendue : Q_réponse divise Q_attendue^deg(Q_réponse).
 * Inversement, la réponse ne doit pas être définie là où l'attendue ne l'est pas : les deux domaines sont égaux.
 * « (x² − 1)/(x − 1) » et « x + 1 » ne sont donc pas interchangeables (sauf si le contenu restreint l'intervalle).
 *
 * Toute autre expression (ln, exp, √, π, e, fonctions trigonométriques, exposant non entier) n'est pas traitée ici :
 * `enFraction` rend null et la comparaison reste numérique (src/math/expression.ts).
 */
/** Même forme que l'arbre de src/math/expression.ts (déclarée ici pour que ce module n'en dépende pas). */
type Noeud =
  | { k: 'nb'; v: number }
  | { k: 'var' }
  | { k: 'cst'; v: number }
  | { k: 'op'; op: '+' | '-' | '*' | '/' | '^'; g: Noeud; d: Noeud }
  | { k: 'neg'; a: Noeud }
  | { k: 'fn'; f: string; a: Noeud };

interface Q {
  n: bigint;
  d: bigint;
}
const babs = (x: bigint) => (x < 0n ? -x : x);
function pgcd(a: bigint, b: bigint): bigint {
  a = babs(a);
  b = babs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1n;
}
function q(n: bigint, d = 1n): Q {
  if (d === 0n) throw new Error('division par zéro');
  if (d < 0n) [n, d] = [-n, -d];
  const g = pgcd(n, d);
  return { n: n / g, d: d / g };
}
const qadd = (a: Q, b: Q) => q(a.n * b.d + b.n * a.d, a.d * b.d);
const qmul = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
const qneg = (a: Q): Q => ({ n: -a.n, d: a.d });
const qinv = (a: Q) => q(a.d, a.n);
const qzero = (a: Q) => a.n === 0n;

/** Polynôme : coefficients du degré 0 au degré le plus haut, sans zéros de tête (le polynôme nul est []). */
type Poly = Q[];
const DEGRE_MAX = 120;

function net(p: Poly): Poly {
  const r = [...p];
  while (r.length && qzero(r[r.length - 1])) r.pop();
  return r;
}
function padd(a: Poly, b: Poly): Poly {
  const r: Poly = [];
  for (let k = 0; k < Math.max(a.length, b.length); k++) r.push(qadd(a[k] ?? q(0n), b[k] ?? q(0n)));
  return net(r);
}
const pneg = (a: Poly): Poly => a.map(qneg);
function pmul(a: Poly, b: Poly): Poly {
  if (!a.length || !b.length) return [];
  if (a.length + b.length - 2 > DEGRE_MAX) throw new Error('degré trop grand');
  const r: Poly = Array.from({ length: a.length + b.length - 1 }, () => q(0n));
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) r[i + j] = qadd(r[i + j], qmul(a[i], b[j]));
  return net(r);
}
/** Reste de la division euclidienne de a par b (b non nul). */
function preste(a: Poly, b: Poly): Poly {
  let r = net(a);
  const db = b.length - 1;
  const lb = qinv(b[db]);
  while (r.length - 1 >= db && r.length) {
    const c = qmul(r[r.length - 1], lb);
    const decal = r.length - 1 - db;
    const sous: Poly = Array.from({ length: decal }, () => q(0n)).concat(b.map((x) => qmul(x, c)));
    r = padd(r, pneg(sous));
  }
  return r;
}
const constant = (c: Q): Poly => net([c]);

/** Fraction P/Q, avec le dénominateur TEL QU'IL EST ÉCRIT (non simplifié) pour le contrôle du domaine. */
export interface Fraction {
  p: Poly;
  q: Poly;
}

/** Nombre décimal de la saisie, en rationnel exact (« 0,1 » vaut 1/10). Null si l'écriture n'est pas exacte. */
function rationnelDe(v: number): Q | null {
  if (!Number.isFinite(v)) return null;
  const s = String(v);
  if (/e/i.test(s)) return null;
  const [ent, dec = ''] = s.replace('-', '').split('.');
  const r = q(BigInt(ent + dec), 10n ** BigInt(dec.length));
  return v < 0 ? qneg(r) : r;
}

/** La fraction rationnelle d'une expression, ou null si l'expression n'en est pas une (ou si elle est trop grande). */
export function enFraction(n: Noeud): Fraction | null {
  try {
    return rec(n);
  } catch {
    return null;
  }
}

function rec(n: Noeud): Fraction | null {
  switch (n.k) {
    case 'nb': {
      const r = rationnelDe(n.v);
      return r ? { p: constant(r), q: [q(1n)] } : null;
    }
    case 'var':
      return { p: [q(0n), q(1n)], q: [q(1n)] };
    case 'cst':
    case 'fn':
      return null;
    case 'neg': {
      const a = rec(n.a);
      return a && { p: pneg(a.p), q: a.q };
    }
    case 'op': {
      const g = rec(n.g);
      if (!g) return null;
      if (n.op === '^') {
        const e = rec(n.d);
        // Exposant : un entier constant (« x^2 », « x^-1 »).
        if (!e || e.p.length > 1 || e.q.length !== 1) return null;
        const c = e.p.length ? qmul(e.p[0], qinv(e.q[0])) : q(0n);
        if (c.d !== 1n || babs(c.n) > 60n) return null;
        let k = Number(c.n);
        let base = g;
        if (k < 0) {
          if (!g.p.length) throw new Error('division par zéro');
          base = { p: g.q, q: g.p };
          k = -k;
        }
        let r: Fraction = { p: [q(1n)], q: [q(1n)] };
        for (let i = 0; i < k; i++) r = { p: pmul(r.p, base.p), q: pmul(r.q, base.q) };
        return r;
      }
      const d = rec(n.d);
      if (!d) return null;
      switch (n.op) {
        case '+':
          return { p: padd(pmul(g.p, d.q), pmul(d.p, g.q)), q: pmul(g.q, d.q) };
        case '-':
          return { p: padd(pmul(g.p, d.q), pneg(pmul(d.p, g.q))), q: pmul(g.q, d.q) };
        case '*':
          return { p: pmul(g.p, d.p), q: pmul(g.q, d.q) };
        case '/':
          // Diviser par une fraction : son numérateur entre au dénominateur (le domaine le retient).
          if (!d.p.length) return null;
          return { p: pmul(g.p, d.q), q: pmul(g.q, d.p) };
      }
    }
  }
}

export type ComparaisonExacte = 'egales' | 'differentes' | 'domaine-plus-petit' | 'domaine-plus-grand';

/**
 * Compare exactement deux fractions rationnelles. `aUneConstantePres` : primitives (la différence doit être une
 * constante). « domaine-plus-petit » : égales là où les deux sont définies, mais la réponse n'est pas définie en un
 * point où l'attendue l'est.
 */
export function comparerFractions(reponse: Fraction, attendue: Fraction, options: { aUneConstantePres?: boolean } = {}): ComparaisonExacte {
  // Différence (Pr·Qa − Pa·Qr) / (Qr·Qa).
  const num = padd(pmul(reponse.p, attendue.q), pneg(pmul(attendue.p, reponse.q)));
  const den = pmul(reponse.q, attendue.q);
  let egales = !num.length;
  if (!egales && options.aUneConstantePres) {
    // num/den constant ⇔ num·lc(den) = lc(num)·den.
    egales = num.length === den.length && !padd(num.map((c) => qmul(c, den[den.length - 1])), pneg(den.map((c) => qmul(c, num[num.length - 1])))).length;
  }
  if (!egales) return 'differentes';
  // Domaines : mêmes racines des dénominateurs écrits (chacun divise une puissance de l'autre).
  if (!racinesIncluses(reponse.q, attendue.q)) return 'domaine-plus-petit';
  if (!racinesIncluses(attendue.q, reponse.q)) return 'domaine-plus-grand';
  return 'egales';
}

/** Toute racine de `a` est-elle racine de `b` ? ⇔ a divise b^deg(a). */
function racinesIncluses(a: Poly, b: Poly): boolean {
  const m = a.length - 1;
  if (m <= 0) return true;
  let puissance: Poly = [q(1n)];
  for (let i = 0; i < m; i++) puissance = pmul(puissance, b);
  return !preste(puissance, a).length;
}

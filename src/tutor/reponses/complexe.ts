/**
 * Lecture et vérification EXACTES d'une réponse écrite avec i (séances du professeur adaptatif).
 *
 * Ce n'est pas un logiciel de calcul formel : il ne lit que des nombres complexes à coefficients rationnels,
 * écrits avec + − × ÷, des parenthèses, des puissances entières et i. Les calculs sont exacts (fractions en
 * BigInt), jamais approchés : « 0,1 + 0,2 » vaut exactement 3/10.
 *
 * Deux informations sont rendues séparément :
 *  - la VALEUR de ce que l'élève a écrit ;
 *  - la FORME : l'écriture est-elle déjà une forme algébrique simplifiée a + bi ?
 * Une réponse illisible ou non simplifiée n'est jamais comptée comme une erreur : on demande de la réécrire.
 *
 * Audit de la mission mathématiques (phase C) : « 1/2i » se lit (1/2)·i ou 1/(2i) = −i/2. Cette écriture AMBIGUË
 * (division par un nombre suivie d'une multiplication implicite) est refusée avec une demande de parenthèses ; les
 * écritures sans ambiguïté « i/2 », « 3i/2 », « (1/2)i », « (3/2)i » sont des formes algébriques simplifiées, et
 * MHÉVORA écrit lui-même « 1/2 + i/2 », jamais « 1/2 + 1/2i ».
 */

// ─── Rationnels exacts ────────────────────────────────────────────────────────

export interface Rationnel {
  n: bigint;
  d: bigint; // toujours > 0, fraction irréductible
}

const babs = (x: bigint) => (x < 0n ? -x : x);
function pgcd(a: bigint, b: bigint): bigint {
  a = babs(a);
  b = babs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1n;
}
export function rat(n: bigint | number, d: bigint | number = 1n): Rationnel {
  let N = BigInt(n);
  let D = BigInt(d);
  if (D === 0n) throw new Error('division par zéro');
  if (D < 0n) [N, D] = [-N, -D];
  const g = pgcd(N, D);
  return { n: N / g, d: D / g };
}
const radd = (a: Rationnel, b: Rationnel) => rat(a.n * b.d + b.n * a.d, a.d * b.d);
const rsub = (a: Rationnel, b: Rationnel) => rat(a.n * b.d - b.n * a.d, a.d * b.d);
const rmul = (a: Rationnel, b: Rationnel) => rat(a.n * b.n, a.d * b.d);
const req = (a: Rationnel, b: Rationnel) => a.n === b.n && a.d === b.d;
const rzero = (a: Rationnel) => a.n === 0n;

// ─── Complexes exacts ─────────────────────────────────────────────────────────

export interface Complexe {
  re: Rationnel;
  im: Rationnel;
}

const ZERO = rat(0);
const UN = rat(1);
export const complexe = (re: Rationnel | number, im: Rationnel | number = 0): Complexe => ({
  re: typeof re === 'number' ? rat(re) : re,
  im: typeof im === 'number' ? rat(im) : im,
});
const cadd = (a: Complexe, b: Complexe): Complexe => ({ re: radd(a.re, b.re), im: radd(a.im, b.im) });
const csub = (a: Complexe, b: Complexe): Complexe => ({ re: rsub(a.re, b.re), im: rsub(a.im, b.im) });
const cmul = (a: Complexe, b: Complexe): Complexe => ({ re: rsub(rmul(a.re, b.re), rmul(a.im, b.im)), im: radd(rmul(a.re, b.im), rmul(a.im, b.re)) });
function cdiv(a: Complexe, b: Complexe): Complexe {
  const den = radd(rmul(b.re, b.re), rmul(b.im, b.im));
  if (rzero(den)) throw new Error('division par zéro');
  const conj = { re: b.re, im: rmul(b.im, rat(-1)) };
  const num = cmul(a, conj);
  const inv = rat(den.d, den.n);
  return { re: rmul(num.re, inv), im: rmul(num.im, inv) };
}
function cpow(a: Complexe, e: number): Complexe {
  if (e < 0) return cpow(cdiv(complexe(UN), a), -e);
  let r = complexe(UN);
  let b = a;
  while (e > 0) {
    if (e & 1) r = cmul(r, b);
    b = cmul(b, b);
    e >>= 1;
  }
  return r;
}
export const egaux = (a: Complexe, b: Complexe) => req(a.re, b.re) && req(a.im, b.im);

/** Écriture lisible a + bi (« 2 − 3i », « −i », « 0 », « 1/2 + i »). */
export function ecrire(z: Complexe): string {
  const r = (q: Rationnel) => (q.d === 1n ? `${babs(q.n)}` : `${babs(q.n)}/${q.d}`);
  const parts: string[] = [];
  if (!rzero(z.re)) parts.push(`${z.re.n < 0n ? '−' : ''}${r(z.re)}`);
  if (!rzero(z.im)) {
    // « 3i/2 », « i/2 » : jamais « 3/2i », qui se lirait aussi 3/(2i).
    const num = babs(z.im.n) === 1n ? '' : `${babs(z.im.n)}`;
    const terme = z.im.d === 1n ? `${num}i` : `${num}i/${z.im.d}`;
    const signe = z.im.n < 0n ? '−' : '+';
    parts.push(parts.length ? `${signe} ${terme}` : `${signe === '−' ? '−' : ''}${terme}`);
  }
  return parts.length ? parts.join(' ') : '0';
}

// ─── Analyse de la saisie ─────────────────────────────────────────────────────

const EXPOSANTS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };

type Jeton = { t: 'nb'; v: Rationnel; brut: string } | { t: 'i' } | { t: 'op'; v: '+' | '-' | '*' | '/' | '^' } | { t: '(' } | { t: ')' } | { t: 'exp'; v: number };

/** Normalise les écritures courantes du téléphone (signe moins typographique, ×, ·, virgule décimale, espaces). */
export function normaliser(saisie: string): string {
  return saisie
    .normalize('NFC')
    .replace(/[\u2212\u2013\u2014\u2012]/g, '-')
    .replace(/[×·∙⋅]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/\s+/g, '')
    .replace(/I/g, 'i');
}

function lexer(s: string): Jeton[] | null {
  const out: Jeton[] = [];
  let k = 0;
  while (k < s.length) {
    const c = s[k];
    if (/[0-9]/.test(c)) {
      const m = /^[0-9]+([.,][0-9]+)?/.exec(s.slice(k))!;
      const brut = m[0].replace(',', '.');
      const [ent, dec = ''] = brut.split('.');
      out.push({ t: 'nb', v: rat(BigInt(ent + dec), 10n ** BigInt(dec.length)), brut });
      k += m[0].length;
    } else if (c === 'i') {
      out.push({ t: 'i' });
      k++;
    } else if ('+-*/^'.includes(c)) {
      out.push({ t: 'op', v: c as '+' });
      k++;
    } else if (c === '(' || c === ')') {
      out.push({ t: c });
      k++;
    } else if (c in EXPOSANTS) {
      let brut = '';
      while (k < s.length && s[k] in EXPOSANTS) brut += EXPOSANTS[s[k++]];
      if (!/^-?[0-9]+$/.test(brut)) return null;
      out.push({ t: 'exp', v: Number(brut) });
    } else return null;
  }
  return out;
}

const EXPOSANT_MAX = 400;

class Ambigu extends Error {}

/** Analyse descendante : somme → produit (avec multiplication implicite « 2i », « 3(1+i) ») → signe → puissance → atome. */
function evaluer(jetons: Jeton[]): Complexe | null | 'ambigu' {
  let p = 0;
  const voir = () => jetons[p];
  const estOp = (v: string) => voir()?.t === 'op' && (voir() as { v: string }).v === v;

  function somme(): Complexe {
    let g = produit();
    while (estOp('+') || estOp('-')) {
      const plus = estOp('+');
      p++;
      const d = produit();
      g = plus ? cadd(g, d) : csub(g, d);
    }
    return g;
  }
  const debutAtome = () => {
    const j = voir();
    return !!j && (j.t === 'nb' || j.t === 'i' || j.t === '(');
  };
  function produit(): Complexe {
    let g = signe();
    for (;;) {
      if (estOp('*')) {
        p++;
        g = cmul(g, signe());
      } else if (estOp('/')) {
        p++;
        const nu = voir()?.t === 'nb';
        g = cdiv(g, signe());
        // « 1/2i », « 1/2(1+i) » : on ne choisit pas entre (1/2)·i et 1/(2i).
        if (nu && debutAtome()) throw new Ambigu();
      } else if (debutAtome()) g = cmul(g, puissance());
      else return g;
    }
  }
  function signe(): Complexe {
    if (estOp('-')) {
      p++;
      return csub(complexe(ZERO), signe());
    }
    if (estOp('+')) {
      p++;
      return signe();
    }
    return puissance();
  }
  function exposant(): number {
    const j = voir();
    if (j?.t === 'exp') {
      p++;
      return j.v;
    }
    if (estOp('^')) {
      p++;
      let neg = false;
      if (estOp('-')) {
        neg = true;
        p++;
      }
      let paren = false;
      if (voir()?.t === '(') {
        paren = true;
        p++;
        if (estOp('-')) {
          neg = !neg;
          p++;
        }
      }
      const n = voir();
      if (n?.t !== 'nb' || n.v.d !== 1n) throw new Error('exposant non entier');
      p++;
      if (paren) {
        if (voir()?.t !== ')') throw new Error('parenthèse');
        p++;
      }
      return (neg ? -1 : 1) * Number(n.v.n);
    }
    return NaN;
  }
  function puissance(): Complexe {
    let base = atome();
    for (;;) {
      const e = exposant();
      if (Number.isNaN(e)) return base;
      if (Math.abs(e) > EXPOSANT_MAX) throw new Error('exposant trop grand');
      base = cpow(base, e);
    }
  }
  function atome(): Complexe {
    const j = voir();
    if (!j) throw new Error('fin inattendue');
    p++;
    if (j.t === 'nb') return complexe(j.v);
    if (j.t === 'i') return complexe(ZERO, UN);
    if (j.t === '(') {
      const v = somme();
      if (voir()?.t !== ')') throw new Error('parenthèse');
      p++;
      return v;
    }
    throw new Error('jeton inattendu');
  }

  try {
    if (!jetons.length) return null;
    const v = somme();
    return p === jetons.length ? v : null;
  } catch (e) {
    return e instanceof Ambigu ? 'ambigu' : null;
  }
}

/**
 * Forme algébrique simplifiée : au plus une partie réelle et une partie imaginaire, chacune une seule fois,
 * dans n'importe quel ordre (« 2 − 3i », « −3i + 2 », « i », « −7 », « 0 », « 4i », « 1/2 + 3i », « 2 + i·3 » non).
 * Une partie nulle écrite (« 0 + 3i », « 5 + 0i ») n'est pas simplifiée, sauf « 0 » seul.
 */
const COEF = '(?:[0-9]+(?:[.,][0-9]+)?(?:/[0-9]+)?)';
const TERME_REEL = `[+-]?${COEF}`;
const ENTIER = '[0-9]+';
/** Partie imaginaire : « 3i », « 3*i », « i », « 3i/2 », « i/2 », « (3/2)i », « (3/2)*i ». */
const IMAG = `(?:(?:${COEF}\\*?)?i|(?:${ENTIER})?i/${ENTIER}|\\(${ENTIER}/${ENTIER}\\)\\*?i)`;
const TERME_IMAG = `[+-]?${IMAG}`;
const FORME_SIMPLE = new RegExp(`^(?:${TERME_REEL}|${TERME_IMAG}|${TERME_REEL}[+-]${IMAG}|${TERME_IMAG}[+-]${COEF})$`);

function formeSimplifiee(s: string): boolean {
  if (!FORME_SIMPLE.test(s)) return false;
  if (s === '0') return true;
  // Pas de coefficient nul écrit, pas de « 4/2 » non réduit ni de dénominateur 1.
  // « 1i » est accepté : c'est bien une forme a + bi (b = 1), seulement moins usuelle que « i ».
  // « 3i/2 » se contrôle comme la fraction 3/2.
  const t = s.replace(/([0-9]*)i\/([0-9]+)/g, (_, n: string, d: string) => `${n || '1'}/${d}i`);
  for (const m of t.matchAll(new RegExp(COEF, 'g'))) {
    const brut = m[0].replace(',', '.');
    const [num, den] = brut.split('/');
    if (Number(num) === 0) return false;
    if (den !== undefined) {
      if (num.includes('.') || Number(den) <= 1) return false;
      const g = pgcd(BigInt(num), BigInt(den));
      if (g !== 1n) return false;
    }
  }
  return true;
}

/** `ambigu` : l'écriture se lit de deux façons (« 1/2i ») : on demande des parenthèses, sans compter d'erreur. */
export type Lecture = { ok: true; valeur: Complexe; simplifiee: boolean } | { ok: false; ambigu?: true };

/** Lit une saisie. Ne lève jamais d'exception : une saisie illisible donne `{ ok: false }`. */
export function lire(saisie: string): Lecture {
  const s = normaliser(saisie);
  if (!s || s.length > 80) return { ok: false };
  const jetons = lexer(s);
  if (!jetons) return { ok: false };
  const valeur = evaluer(jetons);
  if (valeur === 'ambigu') return { ok: false, ambigu: true };
  if (!valeur) return { ok: false };
  return { ok: true, valeur, simplifiee: formeSimplifiee(s) };
}

/** Lit une valeur ÉCRITE PAR MHÉVORA (contenu des séances). Lève une erreur si le contenu est mal écrit. */
export function valeurDe(texte: string): Complexe {
  const l = lire(texte);
  if (!l.ok) throw new Error(`valeur illisible dans le contenu : « ${texte} »`);
  return l.valeur;
}

export type VerdictComplexe =
  | { kind: 'juste'; valeur: Complexe }
  | { kind: 'faux'; valeur: Complexe }
  /** Valeur juste mais pas encore écrite sous la forme demandée : on demande de terminer, sans compter d'erreur. */
  | { kind: 'a-simplifier'; valeur: Complexe }
  /** Illisible (ou ambiguë) : on demande de réécrire, sans compter d'erreur. */
  | { kind: 'illisible'; ambigu?: true };

export function verifierComplexe(saisie: string, attendu: Complexe, formeExigee: boolean): VerdictComplexe {
  const l = lire(saisie);
  if (!l.ok) return l.ambigu ? { kind: 'illisible', ambigu: true } : { kind: 'illisible' };
  if (!egaux(l.valeur, attendu)) return { kind: 'faux', valeur: l.valeur };
  if (formeExigee && !l.simplifiee) return { kind: 'a-simplifier', valeur: l.valeur };
  return { kind: 'juste', valeur: l.valeur };
}

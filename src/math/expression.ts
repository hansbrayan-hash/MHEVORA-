/**
 * Expressions d'UNE variable, lues et évaluées numériquement (phase M0 du programme de mathématiques).
 *
 * Deux usages, un seul analyseur :
 *  - vérifier une réponse « expression » d'une séance (dérivée, primitive, valeur exacte comme 2 ln 3) en comparant
 *    les valeurs en plusieurs points, sans logiciel de calcul formel ;
 *  - tracer une courbe dans une figure déclarative (src/math/figure.ts).
 *
 * Écritures acceptées : nombres (virgule ou point), la variable (x par défaut), e, π (ou pi), + − × ÷ / ^, exposants
 * du téléphone (x²), parenthèses, multiplication implicite (2x, 3(x+1), x ln x), et les fonctions sqrt (ou √), ln,
 * exp, sin, cos, tan, abs. Rien n'est jamais exécuté comme du code : la saisie est découpée puis analysée ici.
 *
 * Audit de la mission mathématiques (phase C) :
 * - une écriture AMBIGUË n'est jamais lue au hasard : « sin 2x », « ln 2x », « √2x » (fonction sans parenthèses,
 *   suivie d'un nombre puis d'un autre facteur) et « e^2x » (exposant numérique sans parenthèses suivi de la
 *   variable) sont refusées, avec une demande de parenthèses ; une saisie est rendue avec son INTERPRÉTATION
 *   explicite (`interpretation`), pour que l'élève voie ce que MHÉVORA a compris ;
 * - deux chiffres séparés par une espace (« 2 3 ») sont refusés au lieu d'être collés en « 23 » ;
 * - la comparaison par valeurs n'est PAS une preuve d'égalité : c'est un contrôle numérique en des points d'essai,
 *   dans le domaine de l'expression attendue. Une réponse décimale qui n'est qu'une valeur approchée d'une valeur
 *   exacte est reconnue (« approchee ») et n'est pas acceptée comme juste ;
 * - variable entière (suites) : la comparaison se fait sur des entiers, pas entre deux entiers ((−1)ⁿ y est défini) ;
 * - DOMAINES : deux expressions ne sont égales que si elles ont le même domaine de définition sur l'intervalle étudié
 *   (grille fine de l'intervalle) ; « ln|x| » n'est pas « ln x ». Une réponse juste sur une partie seulement de
 *   l'intervalle est signalée comme telle (« partielle »). Un contenu qui ne porte que sur ]0 ; +∞[ le dit (`domaine`) ;
 * - FRACTIONS RATIONNELLES (nombres, variable, + − × ÷, puissances entières) : comparaison EXACTE, par mise au même
 *   dénominateur et contrôle des dénominateurs (src/math/rationnelles.ts) ; le contrôle numérique ne sert qu'aux
 *   autres expressions.
 */

import { comparerFractions, enFraction } from './rationnelles';

export type Fonction = 'sqrt' | 'ln' | 'exp' | 'sin' | 'cos' | 'tan' | 'abs';

export type Noeud =
  | { k: 'nb'; v: number }
  | { k: 'var' }
  | { k: 'cst'; v: number }
  | { k: 'op'; op: '+' | '-' | '*' | '/' | '^'; g: Noeud; d: Noeud }
  | { k: 'neg'; a: Noeud }
  | { k: 'fn'; f: Fonction; a: Noeud };

type Jeton = { t: 'nb'; v: number } | { t: 'var' } | { t: 'cst'; v: number } | { t: 'fn'; f: Fonction } | { t: 'op'; v: '+' | '-' | '*' | '/' | '^' } | { t: '(' } | { t: ')' };

const EXPOSANTS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ⁿ': 'n', 'ˣ': 'x' };

/** Noms reconnus, du plus long au plus court (« exp » avant « e »). */
const NOMS: [string, Jeton][] = [
  ['racine', { t: 'fn', f: 'sqrt' }],
  ['sqrt', { t: 'fn', f: 'sqrt' }],
  ['exp', { t: 'fn', f: 'exp' }],
  ['abs', { t: 'fn', f: 'abs' }],
  ['sin', { t: 'fn', f: 'sin' }],
  ['cos', { t: 'fn', f: 'cos' }],
  ['tan', { t: 'fn', f: 'tan' }],
  ['ln', { t: 'fn', f: 'ln' }],
  ['pi', { t: 'cst', v: Math.PI }],
];

function normaliser(saisie: string): string | null {
  // « 2 3 » : deux nombres séparés par une espace ne sont jamais collés en « 23 ».
  if (/[0-9][.,]?\s+[0-9]/.test(saisie)) return null;
  return saisie
    .normalize('NFC')
    .replace(/[\u2212\u2013\u2014\u2012]/g, '-')
    .replace(/[×·∙⋅]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/\s+/g, '')
    .toLowerCase();
}

function lexer(s: string, variable: string): Jeton[] | null {
  const out: Jeton[] = [];
  let k = 0;
  while (k < s.length) {
    const c = s[k];
    if (/[0-9]/.test(c)) {
      const m = /^[0-9]+([.,][0-9]+)?/.exec(s.slice(k))!;
      out.push({ t: 'nb', v: Number(m[0].replace(',', '.')) });
      k += m[0].length;
      continue;
    }
    if ('+-*/^'.includes(c)) {
      out.push({ t: 'op', v: c as '+' });
      k++;
      continue;
    }
    if (c === '(' || c === ')') {
      out.push({ t: c });
      k++;
      continue;
    }
    if (c === 'π') {
      out.push({ t: 'cst', v: Math.PI });
      k++;
      continue;
    }
    if (c === '√') {
      out.push({ t: 'fn', f: 'sqrt' });
      k++;
      continue;
    }
    if (c in EXPOSANTS) {
      let brut = '';
      while (k < s.length && s[k] in EXPOSANTS) brut += EXPOSANTS[s[k++]];
      if (/^[a-z]$/.test(brut)) {
        if (brut !== variable) return null;
        out.push({ t: 'op', v: '^' }, { t: '(' }, { t: 'var' }, { t: ')' });
        continue;
      }
      if (!/^-?[0-9]+$/.test(brut)) return null;
      out.push({ t: 'op', v: '^' }, { t: '(' }, { t: 'nb', v: Math.abs(Number(brut)) }, { t: ')' });
      if (brut.startsWith('-')) out.splice(out.length - 3, 0, { t: 'op', v: '-' });
      continue;
    }
    if (/[a-z]/.test(c)) {
      const nom = NOMS.find(([n]) => s.startsWith(n, k));
      if (nom) {
        out.push(nom[1]);
        k += nom[0].length;
      } else if (c === variable) {
        out.push({ t: 'var' });
        k++;
      } else if (c === 'e') {
        out.push({ t: 'cst', v: Math.E });
        k++;
      } else return null;
      continue;
    }
    return null;
  }
  return out;
}

class Ambigu extends Error {}
const sansVariable = (n: Noeud): boolean => n.k === 'nb' || n.k === 'cst' || (n.k === 'neg' && sansVariable(n.a)) || (n.k === 'op' && sansVariable(n.g) && sansVariable(n.d));

/** Analyse descendante : somme → produit (multiplication implicite) → signe → puissance (à droite) → atome. */
function arbre(jetons: Jeton[]): Noeud | null | 'ambigu' {
  let p = 0;
  const voir = () => jetons[p];
  const estOp = (v: string) => voir()?.t === 'op' && (voir() as { v: string }).v === v;
  const debutAtome = () => {
    const j = voir();
    return !!j && (j.t === 'nb' || j.t === 'var' || j.t === 'cst' || j.t === 'fn' || j.t === '(');
  };

  function somme(): Noeud {
    let g = produit();
    while (estOp('+') || estOp('-')) {
      const op = estOp('+') ? '+' : '-';
      p++;
      g = { k: 'op', op, g, d: produit() };
    }
    return g;
  }
  function produit(): Noeud {
    let g = signe();
    for (;;) {
      if (estOp('*') || estOp('/')) {
        const op = estOp('*') ? '*' : '/';
        p++;
        g = { k: 'op', op, g, d: signe() };
      } else if (debutAtome()) g = { k: 'op', op: '*', g, d: puissance() };
      else return g;
    }
  }
  function signe(): Noeud {
    if (estOp('-')) {
      p++;
      return { k: 'neg', a: signe() };
    }
    if (estOp('+')) {
      p++;
      return signe();
    }
    return puissance();
  }
  /** Le prochain jeton commencerait un facteur implicite qui rend la lecture ambiguë (variable, parenthèse, fonction, constante). */
  const facteurSuivant = () => {
    const j = voir();
    return !!j && (j.t === 'var' || j.t === '(' || j.t === 'fn' || j.t === 'cst');
  };
  function puissance(): Noeud {
    const base = atome();
    if (estOp('^')) {
      p++;
      const nu = voir()?.t === 'nb';
      const d = signe();
      // « e^2x » : e^(2x) ou e²·x ? On ne choisit pas à la place de l'élève.
      if (nu && d.k === 'nb' && voir()?.t === 'var') throw new Ambigu();
      return { k: 'op', op: '^', g: base, d };
    }
    return base;
  }
  function atome(): Noeud {
    const j = voir();
    if (!j) throw new Error('fin inattendue');
    p++;
    if (j.t === 'nb') return { k: 'nb', v: j.v };
    if (j.t === 'var') return { k: 'var' };
    if (j.t === 'cst') return { k: 'cst', v: j.v };
    if (j.t === 'fn') {
      // « ln x », « ln 3 » : sans parenthèses, la fonction s'applique au facteur qui suit (puissance comprise).
      // « sin 2x », « √2x » : sin(2x) ou sin(2)·x ? Ambigu : on demande des parenthèses.
      const avecParentheses = voir()?.t === '(';
      const a = puissance();
      if (!avecParentheses && sansVariable(a) && facteurSuivant()) throw new Ambigu();
      return { k: 'fn', f: j.f, a };
    }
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

/** `ambigu` : l'écriture se lit de deux façons (parenthèses à ajouter) ; jamais comptée comme une erreur. */
export type LectureExpression = { ok: true; arbre: Noeud; avecVariable: boolean } | { ok: false; ambigu?: true };

const contientVariable = (n: Noeud): boolean =>
  n.k === 'var' || (n.k === 'op' && (contientVariable(n.g) || contientVariable(n.d))) || ((n.k === 'neg' || n.k === 'fn') && contientVariable(n.a));

/** Lit une saisie. Ne lève jamais d'exception : une saisie illisible donne `{ ok: false }`. */
export function lireExpression(saisie: string, variable = 'x'): LectureExpression {
  const s = normaliser(saisie);
  if (!s || s.length > 120) return { ok: false };
  const j = lexer(s, variable);
  if (!j) return { ok: false };
  const a = arbre(j);
  if (a === 'ambigu') return { ok: false, ambigu: true };
  return a ? { ok: true, arbre: a, avecVariable: contientVariable(a) } : { ok: false };
}

const NOM_FONCTION: Record<Fonction, string> = { sqrt: '√', ln: 'ln', exp: 'exp', sin: 'sin', cos: 'cos', tan: 'tan', abs: 'abs' };
const PRIORITE = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 } as const;
const nombre = (v: number) => (Number.isInteger(v) ? String(v) : String(v).replace('.', ','));
const constante = (v: number) => (v === Math.PI ? 'π' : v === Math.E ? 'e' : nombre(v));

/**
 * Ce que MHÉVORA a compris, écrit sans ambiguïté : multiplications explicites (·), parenthèses autour de l'argument
 * de chaque fonction et des exposants composés. « 2x ln x » → « 2·x·ln(x) » ; « x^-1 » → « x^(−1) ».
 */
export function interpretation(n: Noeud, variable = 'x'): string {
  const rec = (m: Noeud, parent: number, droite: boolean): string => {
    switch (m.k) {
      case 'nb':
        return nombre(m.v);
      case 'cst':
        return constante(m.v);
      case 'var':
        return variable;
      case 'neg': {
        const t = `−${rec(m.a, 3, false)}`;
        return parent >= 3 ? `(${t})` : t;
      }
      case 'fn':
        return `${NOM_FONCTION[m.f]}(${rec(m.a, 0, false)})`;
      case 'op': {
        const pr = PRIORITE[m.op];
        if (m.op === '^') {
          const base = rec(m.g, 5, false);
          const d = rec(m.d, 0, false);
          const t = `${base}^${m.d.k === 'nb' || m.d.k === 'var' || m.d.k === 'cst' ? d : `(${d})`}`;
          return parent > pr ? `(${t})` : t;
        }
        const sym = m.op === '*' ? '·' : m.op === '-' ? ' − ' : m.op === '+' ? ' + ' : '/';
        const t = `${rec(m.g, pr, false)}${sym}${rec(m.d, pr, true)}`;
        // Gauche associative : à droite d'un − ou d'un /, une opération de même priorité garde ses parenthèses.
        return parent > pr || (droite && parent === pr) ? `(${t})` : t;
      }
    }
  };
  return rec(n, 0, false);
}

/** La saisie contient-elle un nombre décimal non entier (2,197…) ? */
const contientDecimal = (n: Noeud): boolean =>
  (n.k === 'nb' && !Number.isInteger(n.v)) || (n.k === 'op' && (contientDecimal(n.g) || contientDecimal(n.d))) || ((n.k === 'neg' || n.k === 'fn') && contientDecimal(n.a));

/** Valeur en un point ; NaN hors du domaine de définition (ln d'un négatif, division par zéro…). */
export function evaluer(n: Noeud, x: number): number {
  if (n.k === 'nb' || n.k === 'cst') return n.v;
  if (n.k === 'var') return x;
  if (n.k === 'neg') return -evaluer(n.a, x);
  if (n.k === 'fn') {
    const a = evaluer(n.a, x);
    switch (n.f) {
      case 'sqrt':
        return a < 0 ? NaN : Math.sqrt(a);
      case 'ln':
        return a <= 0 ? NaN : Math.log(a);
      case 'exp':
        return Math.exp(a);
      case 'sin':
        return Math.sin(a);
      case 'cos':
        return Math.cos(a);
      case 'tan':
        return Math.abs(Math.cos(a)) < 1e-12 ? NaN : Math.tan(a);
      case 'abs':
        return Math.abs(a);
    }
  }
  const g = evaluer(n.g, x);
  const d = evaluer(n.d, x);
  switch (n.op) {
    case '+':
      return g + d;
    case '-':
      return g - d;
    case '*':
      return g * d;
    case '/':
      return d === 0 ? NaN : g / d;
    case '^': {
      const v = Math.pow(g, d);
      return Number.isFinite(v) ? v : NaN;
    }
  }
}

/** Points d'essai : irréguliers (évite les coïncidences sur des entiers), répartis dans [min, max]. */
export function pointsDEssai(min = -4, max = 5, n = 12): number[] {
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5 + 0.37 * Math.sin(7.3 * k + 1.1)) / n;
    out.push(min + (max - min) * Math.min(0.999, Math.max(0.001, t)));
  }
  return out;
}

const ecartRelatif = (a: number, b: number) => Math.abs(a - b) / Math.max(1, Math.abs(a), Math.abs(b));
const proches = (a: number, b: number) => ecartRelatif(a, b) <= 1e-7;
/** Écart au-delà duquel une réponse décimale « égale à 10⁻⁷ près » n'est qu'une valeur approchée (arrondi des calculs : ~10⁻¹⁵). */
const EXACTITUDE = 1e-12;

/**
 * - `approchee` : égale seulement à l'arrondi près, avec un nombre décimal : valeur approchée d'une valeur exacte ;
 * - `domaine-different` : mêmes valeurs là où les deux sont définies, mais pas le même domaine de définition sur
 *   l'intervalle étudié (« ln|x| » pour « ln x », « 2 ln x » pour « ln(x²) ») : ce ne sont pas les mêmes fonctions ;
 * - `partielle` : la réponse coïncide avec l'attendue sur une partie seulement de l'intervalle (« x » pour « √(x²) »).
 * Seul `egales` est une réponse juste. Pour comparer sur une partie seulement, le contenu donne `domaine`.
 */
export type Comparaison = 'egales' | 'differentes' | 'indecidable' | 'approchee' | 'domaine-different' | 'partielle';

/** Points entiers du domaine (au moins 10, en prolongeant vers la droite), pour une variable entière (suites). */
function pointsEntiers(min: number, max: number): number[] {
  const a = Math.ceil(min);
  const b = Math.max(Math.floor(max), a + 9);
  const out: number[] = [];
  for (let k = a; k <= b; k++) out.push(k);
  return out;
}

/**
 * Compare deux expressions par leurs valeurs aux points d'essai du domaine de l'expression ATTENDUE.
 * - Un point où l'attendue est définie mais pas la réponse compte comme une différence.
 * - `aUneConstantePres` : la différence doit être la même en tous les points (primitives).
 * - Moins de 4 points utilisables : indécidable (le contenu de la séance doit alors préciser un domaine).
 */
export function comparer(reponse: Noeud, attendue: Noeud, options: { aUneConstantePres?: boolean; domaine?: [number, number]; entier?: boolean } = {}): Comparaison {
  const fr = enFraction(reponse);
  const fa = fr && enFraction(attendue);
  if (fr && fa) {
    const exacte = comparerFractions(fr, fa, options);
    if (exacte === 'egales') return 'egales';
    // Domaines différents : refusé, sauf si le contenu restreint l'intervalle (le contrôle des domaines se fait alors
    // sur cet intervalle seulement).
    if ((exacte === 'domaine-plus-petit' || exacte === 'domaine-plus-grand') && !options.domaine) return 'domaine-different';
    if (exacte === 'differentes') {
      // Une écriture décimale proche d'une fraction (0,3333 pour 1/3) est une valeur approchée, pas une valeur fausse.
      if (!contientDecimal(reponse)) return 'differentes';
      const n = comparerNumeriquement(reponse, attendue, options);
      return n === 'egales' || n === 'approchee' ? 'approchee' : 'differentes';
    }
  }
  return comparerNumeriquement(reponse, attendue, options);
}

/** Points de contrôle des domaines : grille fine et régulière du domaine, bornes comprises, plus les points d'essai. */
function pointsDeDomaine(min: number, max: number): number[] {
  const out = pointsDEssai(min, max);
  const n = 80;
  for (let k = 0; k <= n; k++) out.push(min + ((max - min) * k) / n);
  return out;
}

function comparerNumeriquement(reponse: Noeud, attendue: Noeud, options: { aUneConstantePres?: boolean; domaine?: [number, number]; entier?: boolean }): Comparaison {
  const [min, max] = options.domaine ?? [-4, 5];
  let utiles = 0;
  let accords = 0;
  let desaccords = 0;
  let manque = 0; // l'attendue est définie, pas la réponse
  let exces = 0; // la réponse est définie, pas l'attendue
  let ecart: number | undefined;
  let pire = 0;
  for (const x of options.entier ? pointsEntiers(min, max) : pointsDeDomaine(min, max)) {
    const a = evaluer(attendue, x);
    const r = evaluer(reponse, x);
    const da = Number.isFinite(a);
    const dr = Number.isFinite(r);
    if (!da && !dr) continue;
    if (da !== dr) {
      if (da) manque++;
      else exces++;
      continue;
    }
    utiles++;
    let accord: boolean;
    if (options.aUneConstantePres) {
      if (ecart === undefined) ecart = r - a;
      accord = proches(r - a, ecart) || proches(r, a + ecart);
      if (accord) pire = Math.max(pire, Math.min(ecartRelatif(r - a, ecart), ecartRelatif(r, a + ecart)));
    } else {
      accord = proches(r, a);
      if (accord) pire = Math.max(pire, ecartRelatif(r, a));
    }
    if (accord) accords++;
    else desaccords++;
  }
  if (utiles + manque < 4) return 'indecidable';
  if (desaccords) return accords >= 4 ? 'partielle' : 'differentes';
  if (manque || exces) return 'domaine-different';
  return pire > EXACTITUDE && contientDecimal(reponse) && !contientDecimal(attendue) ? 'approchee' : 'egales';
}

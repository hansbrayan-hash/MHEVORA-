import type { ClasseAtome, Environnement, ErreurAnalyse, Noeud, StylePolice } from './ast';

/**
 * Analyseur de la notation mathématique MHÉVORA : un sous-ensemble de LaTeX, complété par l'Unicode.
 *
 *   \vec{AB}  \frac{a}{b}  \sqrt{x}  \sqrt[3]{x}  x_{A}  e^{i\theta}  \abs{z}  \norm{u}  \conj{z}
 *   \lim_{x \to 0}  \int_{a}^{b}  \sum_{k=0}^{n}  \left( … \right)  \text{si}  \mathbb{R}  \binom{n}{k}
 *   \begin{pmatrix} a & b \\ c & d \end{pmatrix}   \begin{cases} x + y = 3 \\ x - y = 1 \end{cases}
 *
 * Les caractères Unicode (θ, π, →, ≤, ℝ, ², ₙ…) s'écrivent directement. L'analyseur ne lève jamais d'exception :
 * une commande inconnue devient un nœud « error » (affiché en couleur) et une erreur est signalée.
 */

export interface Analyse {
  arbre: Noeud;
  erreurs: ErreurAnalyse[];
}

// ——— Tables de symboles ———

const GREC: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ',
  vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', varpi: 'ϖ', rho: 'ρ',
  sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
};

const SYMBOLES: Record<string, [string, ClasseAtome]> = {
  times: ['×', 'bin'], cdot: ['·', 'bin'], pm: ['±', 'bin'], mp: ['∓', 'bin'], div: ['÷', 'bin'], wedge: ['∧', 'bin'],
  vee: ['∨', 'bin'], cup: ['∪', 'bin'], cap: ['∩', 'bin'], circ: ['∘', 'bin'], setminus: ['∖', 'bin'], ast: ['∗', 'bin'],
  leq: ['≤', 'rel'], le: ['≤', 'rel'], geq: ['≥', 'rel'], ge: ['≥', 'rel'], neq: ['≠', 'rel'], ne: ['≠', 'rel'],
  approx: ['≈', 'rel'], equiv: ['≡', 'rel'], sim: ['∼', 'rel'], simeq: ['≃', 'rel'], to: ['→', 'rel'],
  rightarrow: ['→', 'rel'], longrightarrow: ['⟶', 'rel'], leftarrow: ['←', 'rel'], Rightarrow: ['⇒', 'rel'],
  implies: ['⇒', 'rel'], Leftarrow: ['⇐', 'rel'], Leftrightarrow: ['⇔', 'rel'], iff: ['⇔', 'rel'], mapsto: ['↦', 'rel'],
  in: ['∈', 'rel'], notin: ['∉', 'rel'], ni: ['∋', 'rel'], subset: ['⊂', 'rel'], subseteq: ['⊆', 'rel'], supset: ['⊃', 'rel'],
  perp: ['⊥', 'rel'], parallel: ['∥', 'rel'], propto: ['∝', 'rel'], ll: ['≪', 'rel'], gg: ['≫', 'rel'],
  infty: ['∞', 'ord'], emptyset: ['∅', 'ord'], varnothing: ['∅', 'ord'], partial: ['∂', 'ord'], nabla: ['∇', 'ord'],
  forall: ['∀', 'ord'], exists: ['∃', 'ord'], ldots: ['…', 'inner'], dots: ['…', 'inner'], cdots: ['⋯', 'inner'],
  vdots: ['⋮', 'ord'], ddots: ['⋱', 'ord'], prime: ['′', 'ord'], degree: ['°', 'ord'], angle: ['∠', 'ord'],
  langle: ['⟨', 'open'], rangle: ['⟩', 'close'], lfloor: ['⌊', 'open'], rfloor: ['⌋', 'close'], lceil: ['⌈', 'open'],
  rceil: ['⌉', 'close'], '{': ['{', 'open'], '}': ['}', 'close'], lbrace: ['{', 'open'], rbrace: ['}', 'close'],
  '|': ['‖', 'ord'], '%': ['%', 'ord'], '#': ['#', 'ord'], '&': ['&', 'ord'], _: ['_', 'ord'], neg: ['¬', 'ord'],
};

const GRANDS_OPERATEURS: Record<string, [string, boolean]> = {
  sum: ['∑', true], prod: ['∏', true], int: ['∫', false], iint: ['∬', false], iiint: ['∭', false], oint: ['∮', false],
  bigcup: ['⋃', true], bigcap: ['⋂', true],
};

/** Noms d'opérateurs : `true` = bornes dessous en mode bloc (lim, max…). */
const NOMS_OPERATEURS: Record<string, boolean> = {
  lim: true, max: true, min: true, sup: true, inf: true, limsup: true, liminf: true,
  sin: false, cos: false, tan: false, cot: false, sh: false, ch: false, th: false, sinh: false, cosh: false, tanh: false,
  arcsin: false, arccos: false, arctan: false, ln: false, log: false, exp: false, arg: false, det: false, dim: false,
  ker: false, Ker: false, Im: false, Re: false, card: false, gcd: false, deg: false, mod: false, rg: false, tr: false,
};

const ESPACES: Record<string, number> = { ',': 3 / 18, ':': 4 / 18, '>': 4 / 18, ';': 5 / 18, '!': -3 / 18, ' ': 0.25, quad: 1, qquad: 2 };

const DOUBLE_BARRE: Record<string, string> = { R: 'ℝ', C: 'ℂ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', P: 'ℙ', K: '𝕂', E: '𝔼', D: '𝔻' };

const CALLIGRAPHIE: Record<string, string> = { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ' };

const ENVIRONNEMENTS: Environnement[] = ['matrix', 'pmatrix', 'bmatrix', 'vmatrix', 'Vmatrix', 'cases', 'aligned', 'array'];

const BIN_UNICODE = '+−±∓×·÷∧∨∪∩∘∖∗⊕⊗';
// « ; » et « : » prennent des espaces des deux côtés, comme en typographie française (« (a ; b) », « f : x ↦ … »).
const REL_UNICODE = '=<>≤≥≠≈≡∼≃→←↔⟶⇒⇐⇔↦∈∉∋⊂⊆⊃⊇⊥∥∝≪≫⩽⩾;:';
const OUVRANTES = '([⟨⌊⌈';
const FERMANTES = ')]⟩⌋⌉';
const PONCTUATION = ',';
const SYMBOLES_MATH = 'ℝℂℕℤℚℙ∞∅∂∇∀∃∠¬⋮⋱';

/** Exposants et indices Unicode (ancienne notation) → caractères ordinaires. */
export const EXPOSANTS_UNICODE: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−',
  '⁼': '=', '⁽': '(', '⁾': ')', 'ⁿ': 'n', 'ⁱ': 'i', 'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵈ': 'd', 'ᵉ': 'e', 'ᶠ': 'f', 'ᵍ': 'g',
  'ʰ': 'h', 'ʲ': 'j', 'ᵏ': 'k', 'ˡ': 'l', 'ᵐ': 'm', 'ᵒ': 'o', 'ᵖ': 'p', 'ʳ': 'r', 'ˢ': 's', 'ᵗ': 't', 'ᵘ': 'u', 'ᵛ': 'v',
  'ʷ': 'w', 'ˣ': 'x', 'ʸ': 'y', 'ᶻ': 'z',
};
export const INDICES_UNICODE: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '−',
  '₌': '=', '₍': '(', '₎': ')', 'ₐ': 'a', 'ₑ': 'e', 'ₕ': 'h', 'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n',
  'ₒ': 'o', 'ₚ': 'p', 'ᵣ': 'r', 'ₛ': 's', 'ₜ': 't', 'ᵤ': 'u', 'ᵥ': 'v', 'ₓ': 'x',
};

const BARRES_PRECOMPOSEES: Record<string, string> = { 'Ā': 'A', 'ā': 'a', 'Ē': 'E', 'ē': 'e', 'Ī': 'I', 'ī': 'i', 'Ō': 'O', 'ō': 'o', 'Ū': 'U', 'ū': 'u', 'Ȳ': 'Y', 'ȳ': 'y' };

function estLettreLatine(c: string) {
  return /^[A-Za-z]$/.test(c);
}
function estGrecMinuscule(c: string) {
  return c >= 'α' && c <= 'ω' || 'ϵϑϕϖ'.includes(c);
}

/** Atome pour un caractère Unicode tapé directement. */
export function atome(c: string): Noeud {
  if (c === '-') c = '−';
  if (c === '*') c = '∗';
  if (c === "'") c = '′';
  if (BIN_UNICODE.includes(c)) return { k: 'sym', t: c, cls: 'bin', police: c === '∧' || c === '∨' || c === '∖' || c === '∗' ? 'math' : 'rm' };
  if (REL_UNICODE.includes(c)) return { k: 'sym', t: c, cls: 'rel', police: '∈∉∋⊂⊆⊃⊇⊥∥∝≪≫⩽⩾↦'.includes(c) ? 'math' : 'rm' };
  if (OUVRANTES.includes(c)) return { k: 'sym', t: c, cls: 'open', police: '⟨⌊⌈'.includes(c) ? 'math' : 'rm' };
  if (FERMANTES.includes(c)) return { k: 'sym', t: c, cls: 'close', police: '⟩⌋⌉'.includes(c) ? 'math' : 'rm' };
  if (PONCTUATION.includes(c)) return { k: 'sym', t: c, cls: 'punct', police: 'rm' };
  if (SYMBOLES_MATH.includes(c)) return { k: 'sym', t: c, cls: 'ord', police: 'math' };
  if (estLettreLatine(c) || estGrecMinuscule(c)) return { k: 'sym', t: c, cls: 'ord', police: 'it' };
  if ('∑∏∫∬∭∮⋃⋂'.includes(c)) return { k: 'bigop', t: c, bornes: '∑∏⋃⋂'.includes(c) };
  return { k: 'sym', t: c, cls: 'ord', police: 'rm' };
}

const sym = (t: string, cls: ClasseAtome, police: StylePolice = 'rm'): Noeud => ({ k: 'sym', t, cls, police });
const ligne = (items: Noeud[]): Noeud => (items.length === 1 ? items[0] : { k: 'row', items });

/** Convertit une suite d'exposants/indices Unicode (« ⁿ⁺¹ ») en nœud. */
function depuisScriptsUnicode(s: string, table: Record<string, string>): Noeud {
  return ligne([...s].map((c) => atome(table[c] ?? c)));
}

// ——— Analyseur ———

class Analyseur {
  pos = 0;
  erreurs: ErreurAnalyse[] = [];
  constructor(private s: string) {}

  erreur(message: string, position = this.pos) {
    this.erreurs.push({ message, position });
  }

  fin() {
    return this.pos >= this.s.length;
  }

  espaces() {
    while (!this.fin() && /\s/.test(this.s[this.pos])) this.pos++;
  }

  /** Lit le nom d'une commande après la barre oblique inverse. */
  commande(): string {
    const debut = this.pos;
    if (/[A-Za-z]/.test(this.s[this.pos] ?? '')) {
      while (/[A-Za-z]/.test(this.s[this.pos] ?? '')) this.pos++;
      return this.s.slice(debut, this.pos);
    }
    if (this.fin()) return '';
    // Une commande d'un seul caractère (\, \{ \| \\ …). Attention aux caractères hors du plan de base.
    const c = String.fromCodePoint(this.s.codePointAt(this.pos)!);
    this.pos += c.length;
    return c;
  }

  /** Argument obligatoire : un groupe {…} ou un seul élément. */
  argument(): Noeud {
    this.espaces();
    if (this.s[this.pos] === '{') {
      this.pos++;
      const n = this.liste('}');
      return n;
    }
    if (this.fin()) {
      this.erreur('argument manquant');
      return { k: 'row', items: [] };
    }
    return this.element() ?? { k: 'row', items: [] };
  }

  /** Argument textuel brut {…}, sans analyse (pour \text, \begin…). */
  texteBrut(): string {
    this.espaces();
    if (this.s[this.pos] !== '{') {
      this.erreur('accolade ouvrante attendue');
      return '';
    }
    let profondeur = 0;
    const debut = this.pos + 1;
    for (; this.pos < this.s.length; this.pos++) {
      const c = this.s[this.pos];
      if (c === '\\') {
        this.pos++;
        continue;
      }
      if (c === '{') profondeur++;
      if (c === '}') {
        profondeur--;
        if (profondeur === 0) {
          this.pos++;
          return this.s.slice(debut, this.pos - 1).replace(/\\([{}%&#_$\\])/g, '$1');
        }
      }
    }
    this.erreur('accolade fermante manquante');
    return this.s.slice(debut);
  }

  optionnel(): Noeud | undefined {
    this.espaces();
    if (this.s[this.pos] !== '[') return undefined;
    this.pos++;
    return this.liste(']');
  }

  /** Délimiteur après \left ou \right. */
  delimiteur(): string {
    this.espaces();
    const c = this.s[this.pos];
    if (c === '\\') {
      this.pos++;
      const nom = this.commande();
      const table: Record<string, string> = { '{': '{', '}': '}', '|': '‖', lbrace: '{', rbrace: '}', langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', Vert: '‖', vert: '|' };
      if (table[nom]) return table[nom];
      this.erreur(`délimiteur inconnu \\${nom}`);
      return '.';
    }
    if (c && '()[]|.‖⟨⟩⌊⌋'.includes(c)) {
      this.pos++;
      return c;
    }
    this.erreur('délimiteur attendu après \\left ou \\right');
    return '.';
  }

  /**
   * Liste d'éléments jusqu'à `fin` (« } », « ] », « \right », « &»…). Gère les exposants et indices qui suivent
   * chaque élément.
   */
  liste(fin: string | null, arrets: string[] = []): Noeud {
    const items: Noeud[] = [];
    for (;;) {
      this.espaces();
      if (this.fin()) {
        if (fin) this.erreur(`« ${fin} » manquant`);
        break;
      }
      const c = this.s[this.pos];
      if (fin && c === fin && fin.length === 1) {
        this.pos++;
        break;
      }
      if (arrets.some((a) => this.s.startsWith(a, this.pos))) break;
      if (c === '}' ) {
        this.erreur('accolade fermante en trop');
        this.pos++;
        continue;
      }
      if (c === '^' || c === '_') {
        // Exposant ou indice sans base : base vide.
        this.scripts(items, { k: 'row', items: [] });
        continue;
      }
      const e = this.element(arrets);
      if (e === null) break;
      if (e === undefined) continue;
      this.scripts(items, e);
    }
    return ligne(items);
  }

  /** Après un élément, lit les ^ et _ éventuels (et les exposants Unicode collés). */
  scripts(items: Noeud[], base: Noeud) {
    // eslint-disable-next-line no-param-reassign
    let sup: Noeud | undefined;
    let sub: Noeud | undefined;
    for (;;) {
      const c = this.s[this.pos];
      if (c === '^' && !sup) {
        this.pos++;
        sup = this.argument();
      } else if (c === '_' && !sub) {
        this.pos++;
        sub = this.argument();
      } else if (c === '′' || c === "'" || c === '″') {
        // Primes : f′, f″. Le glyphe ′ est déjà dessiné en hauteur : il reste à la taille du texte, collé à la base.
        let t = '';
        while (this.s[this.pos] === '′' || this.s[this.pos] === "'" || this.s[this.pos] === '″') {
          t += this.s[this.pos] === '″' ? '′′' : '′';
          this.pos++;
        }
        base = { k: 'row', items: [base, sym(t, 'ord')] };
      } else if (c && EXPOSANTS_UNICODE[c] && !sup) {
        let t = '';
        while (this.s[this.pos] && EXPOSANTS_UNICODE[this.s[this.pos]]) t += this.s[this.pos++];
        sup = depuisScriptsUnicode(t, EXPOSANTS_UNICODE);
      } else if (c && INDICES_UNICODE[c] && !sub) {
        let t = '';
        while (this.s[this.pos] && INDICES_UNICODE[this.s[this.pos]]) t += this.s[this.pos++];
        sub = depuisScriptsUnicode(t, INDICES_UNICODE);
      } else break;
    }
    if (sup || sub) items.push({ k: 'scripts', base, sup, sub });
    else items.push(base);
  }

  /**
   * Un élément. Retourne `null` pour arrêter la liste courante (\right, \end, &, \\ dans un tableau), `undefined`
   * quand rien n'est produit (\displaystyle…).
   */
  element(arrets: string[] = []): Noeud | null | undefined {
    const debut = this.pos;
    const cp = this.s.codePointAt(this.pos)!;
    const c = String.fromCodePoint(cp);
    if (c === '{') {
      this.pos++;
      return this.liste('}');
    }
    if (c === '\\') {
      if (arrets.some((a) => this.s.startsWith(a, this.pos))) return null;
      this.pos++;
      const nom = this.commande();
      return this.commandeEnNoeud(nom, debut);
    }
    if (c === '&') {
      this.pos++;
      this.erreur('« & » hors d’un tableau', debut);
      return undefined;
    }
    this.pos += c.length;
    // Nombre : chiffres avec virgule ou point décimal (« 3,5 » ne prend pas d'espace de ponctuation).
    if (/[0-9]/.test(c)) {
      let t = c;
      while (/[0-9]/.test(this.s[this.pos] ?? '') || (/[,.]/.test(this.s[this.pos] ?? '') && /[0-9]/.test(this.s[this.pos + 1] ?? ''))) t += this.s[this.pos++];
      return sym(t, 'ord');
    }
    if (c === '|') return sym('|', 'ord');
    if (c === '‖') return sym('‖', 'ord');
    // Barre de conjugué ou de moyenne écrite en Unicode : « z̄ » (lettre + U+0304/U+0305) ou « Ā », « ȳ » précomposés.
    if (this.s[this.pos] === '\u0304' || this.s[this.pos] === '\u0305') {
      this.pos++;
      return { k: 'accent', type: 'bar', corps: atome(c) };
    }
    if (BARRES_PRECOMPOSEES[c]) return { k: 'accent', type: 'bar', corps: atome(BARRES_PRECOMPOSEES[c]) };
    return atome(c);
  }

  commandeEnNoeud(nom: string, debut: number): Noeud | null | undefined {
    if (GREC[nom]) return nom[0] === nom[0].toUpperCase() ? sym(GREC[nom], 'ord', 'rm') : atome(GREC[nom]);
    if (SYMBOLES[nom]) {
      const [t, cls] = SYMBOLES[nom];
      return sym(t, cls, atome(t).k === 'sym' ? (atome(t) as { police: StylePolice }).police : 'rm');
    }
    if (GRANDS_OPERATEURS[nom]) {
      const [t, bornes] = GRANDS_OPERATEURS[nom];
      return this.bornes({ k: 'bigop', t, bornes });
    }
    if (nom in NOMS_OPERATEURS) return this.bornes({ k: 'opname', t: nom, bornes: NOMS_OPERATEURS[nom] });
    if (nom in ESPACES) return { k: 'space', em: ESPACES[nom] };
    switch (nom) {
      case 'frac':
      case 'dfrac':
      case 'tfrac': {
        const num = this.argument();
        const den = this.argument();
        return { k: 'frac', num, den, taille: nom === 'dfrac' ? 'd' : nom === 'tfrac' ? 't' : undefined };
      }
      case 'binom': {
        const num = this.argument();
        const den = this.argument();
        return { k: 'delim', gauche: '(', droite: ')', corps: { k: 'frac', num, den, sansBarre: true } };
      }
      case 'sqrt': {
        const indice = this.optionnel();
        return { k: 'sqrt', corps: this.argument(), indice };
      }
      case 'vec':
      case 'overrightarrow':
        return { k: 'accent', type: 'vec', corps: this.argument() };
      case 'overline':
      case 'bar':
      case 'conj':
        return { k: 'accent', type: 'bar', corps: this.argument() };
      case 'hat':
      case 'widehat':
        return { k: 'accent', type: 'hat', corps: this.argument() };
      case 'tilde':
      case 'widetilde':
        return { k: 'accent', type: 'tilde', corps: this.argument() };
      case 'dot':
        return { k: 'accent', type: 'dot', corps: this.argument() };
      case 'abs':
        return { k: 'delim', gauche: '|', droite: '|', corps: this.argument() };
      case 'norm':
        return { k: 'delim', gauche: '‖', droite: '‖', corps: this.argument() };
      case 'left': {
        const gauche = this.delimiteur();
        const corps = this.liste(null, ['\\right']);
        let droite = '.';
        if (this.s.startsWith('\\right', this.pos)) {
          this.pos += 6;
          droite = this.delimiteur();
        } else this.erreur('\\right manquant', debut);
        return { k: 'delim', gauche, droite, corps };
      }
      case 'right':
        this.erreur('\\right sans \\left', debut);
        this.delimiteur();
        return undefined;
      case 'text':
      case 'textrm':
      case 'mbox':
        return { k: 'text', t: this.texteBrut() };
      case 'mathrm':
      case 'operatorname': {
        const t = this.texteBrut();
        return nom === 'operatorname' ? this.bornes({ k: 'opname', t, bornes: false }) : sym(t, 'ord', 'rm');
      }
      case 'mathbb': {
        const t = this.texteBrut();
        return sym([...t].map((l) => DOUBLE_BARRE[l] ?? l).join(''), 'ord', 'math');
      }
      case 'mathcal': {
        const t = this.texteBrut();
        return sym([...t].map((l) => CALLIGRAPHIE[l] ?? (/[A-Z]/.test(l) ? String.fromCodePoint(0x1d49c + l.charCodeAt(0) - 65) : l)).join(''), 'ord', 'math');
      }
      case 'mathbf':
      case 'boldsymbol':
        return this.argument();
      case 'begin':
        return this.environnement(debut);
      case 'end':
        this.erreur('\\end sans \\begin', debut);
        this.texteBrut();
        return undefined;
      case '\\':
        return { k: 'newline' };
      case 'displaystyle':
      case 'textstyle':
      case 'limits':
      case 'nolimits':
        return undefined;
      default:
        this.erreur(`commande inconnue \\${nom}`, debut);
        return { k: 'error', t: `\\${nom}` };
    }
  }

  /** \limits / \nolimits après un grand opérateur. */
  bornes(n: Extract<Noeud, { k: 'bigop' | 'opname' }>): Noeud {
    this.espaces();
    if (this.s.startsWith('\\limits', this.pos)) {
      this.pos += 7;
      return { ...n, bornes: true };
    }
    if (this.s.startsWith('\\nolimits', this.pos)) {
      this.pos += 9;
      return { ...n, bornes: false };
    }
    return n;
  }

  environnement(debut: number): Noeud {
    const env = this.texteBrut() as Environnement;
    if (!ENVIRONNEMENTS.includes(env)) {
      this.erreur(`environnement inconnu « ${env} »`, debut);
    }
    let colonnes: ('l' | 'c' | 'r')[] = [];
    if (env === 'array') colonnes = [...this.texteBrut()].filter((c): c is 'l' | 'c' | 'r' => c === 'l' || c === 'c' || c === 'r');
    const fin = `\\end{${env}}`;
    const lignes: Noeud[][] = [];
    let ligneCourante: Noeud[] = [];
    for (;;) {
      const cellule = this.liste(null, ['&', '\\\\', fin]);
      ligneCourante.push(cellule);
      if (this.fin()) {
        this.erreur(`${fin} manquant`, debut);
        break;
      }
      if (this.s[this.pos] === '&') {
        this.pos++;
        continue;
      }
      if (this.s.startsWith('\\\\', this.pos)) {
        this.pos += 2;
        lignes.push(ligneCourante);
        ligneCourante = [];
        continue;
      }
      this.pos += fin.length;
      break;
    }
    // Une ligne finale vide (« \\ » avant \end) n'est pas une ligne.
    const vide = ligneCourante.length === 1 && ligneCourante[0].k === 'row' && ligneCourante[0].items.length === 0;
    if (!vide || lignes.length === 0) lignes.push(ligneCourante);
    if (env !== 'array') {
      const n = Math.max(...lignes.map((l) => l.length));
      colonnes = Array.from({ length: n }, (_, i) => (env === 'cases' ? 'l' : env === 'aligned' ? (i % 2 === 0 ? 'r' : 'l') : 'c'));
    }
    return { k: 'tableau', env: ENVIRONNEMENTS.includes(env) ? env : 'matrix', lignes, colonnes };
  }
}

/** Analyse une expression. Ne lève jamais d'exception. */
export function analyser(source: string): Analyse {
  const a = new Analyseur(source);
  let arbre: Noeud;
  try {
    arbre = a.liste(null);
  } catch (e) {
    a.erreur(`erreur interne : ${(e as Error).message}`);
    arbre = { k: 'text', t: source };
  }
  return { arbre, erreurs: a.erreurs };
}

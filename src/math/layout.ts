import type { ClasseAtome, Noeud, StylePolice } from './ast';
import { METRIQUES } from './metriques.generated';
import { analyser } from './parse';

/**
 * Mise en page d'une expression (moteur d'écriture MHÉVORA, étape R1).
 *
 * Principe (celui de TeX, simplifié) : chaque nœud devient une boîte (largeur, hauteur au-dessus de la ligne de base,
 * profondeur au-dessous). Les boîtes sont placées avec les métriques réelles des polices (fichier généré à partir des
 * fichiers .ttf), donc le calcul est entièrement déterministe, synchrone et testable sous Node. Le résultat est une
 * liste de commandes de dessin (glyphes, filets, tracés) que le composant MathView affiche en SVG.
 *
 * Unités : la mise en page travaille en em (1 = taille du texte), puis convertit en pixels à la fin.
 */

// ——— Polices ———

export const POLICES: Record<StylePolice, string> = { rm: 'Inter_400Regular', it: 'Inter_400Regular_Italic', math: 'NotoSansMath' };
const REPLI: StylePolice[] = ['rm', 'math', 'it'];

/** Constantes typographiques (em), dérivées des métriques d'Inter. */
const MOINS = METRIQUES[POLICES.rm]['−'];
export const AXE = (MOINS[1] + MOINS[2]) / 2000; // hauteur de l'axe mathématique (centre du signe moins)
export const FILET = 0.06; // épaisseur des barres de fraction, des racines, des flèches
const HAUTEUR_X = METRIQUES[POLICES.rm].x[2] / 1000;
const ECHELLE_STYLE = { D: 1, T: 1, S: 0.71, SS: 0.55 } as const;
type Style = keyof typeof ECHELLE_STYLE;
const styleIndice = (s: Style): Style => (s === 'D' || s === 'T' ? 'S' : 'SS');
const styleFraction = (s: Style): Style => (s === 'D' ? 'T' : s === 'T' ? 'S' : 'SS');

// ——— Boîtes et commandes ———

export type Commande =
  | { t: 'glyphe'; x: number; y: number; texte: string; police: string; taille: number; erreur?: boolean }
  | { t: 'rect'; x: number; y: number; w: number; h: number }
  | { t: 'trace'; x: number; y: number; d: string; plein: boolean; epaisseur: number };

interface Boite {
  w: number;
  h: number;
  d: number;
  /** Commandes propres, en coordonnées de la boîte (x vers la droite, y vers le bas, ligne de base en y = 0). */
  cmds: Commande[];
  enfants: { b: Boite; x: number; y: number }[];
  /** Classe pour les espaces ; `null` : transparente (espace explicite). */
  cls: ClasseAtome | null;
  /** Correction italique (décalage de l'exposant après une lettre penchée). */
  ic?: number;
  /** Pour une boîte d'un seul glyphe italique : décalage des accents. */
  penche?: number;
  /** Grand opérateur ou nom d'opérateur à bornes (pour les scripts). */
  bornes?: boolean;
  integrale?: boolean;
  /** Mot d'un texte : une formule longue peut être coupée avant lui. */
  mot?: boolean;
}

const vide = (cls: ClasseAtome | null = 'ord'): Boite => ({ w: 0, h: 0, d: 0, cmds: [], enfants: [], cls });

export interface ContexteMiseEnPage {
  manquants: Set<string>;
}

function metrique(c: string, police: StylePolice, ctx: ContexteMiseEnPage): { m: readonly [number, number, number]; nom: string } {
  const ordre = [police, ...REPLI.filter((p) => p !== police)];
  for (const p of ordre) {
    const m = METRIQUES[POLICES[p]][c];
    if (m) return { m, nom: POLICES[p] };
  }
  ctx.manquants.add(c);
  return { m: [600, 0, 700], nom: POLICES[police] };
}

/** Boîte d'une chaîne de caractères dans une police, glyphe par glyphe (positions exactes). */
function texte(t: string, police: StylePolice, taille: number, ctx: ContexteMiseEnPage, cls: ClasseAtome = 'ord', erreur = false): Boite {
  const b = vide(cls);
  let x = 0;
  let h = 0;
  let d = 0;
  for (const c of t) {
    const { m, nom } = metrique(c, police, ctx);
    b.cmds.push({ t: 'glyphe', x, y: 0, texte: c, police: nom, taille, erreur: erreur || undefined });
    x += (m[0] / 1000) * taille;
    if (c !== ' ') {
      h = Math.max(h, (m[2] / 1000) * taille);
      d = Math.max(d, (-m[1] / 1000) * taille);
    }
  }
  b.w = x;
  b.h = h;
  b.d = d;
  if (police === 'it') {
    b.ic = 0.05 * taille;
    b.penche = 0.06 * taille;
  }
  return b;
}

/** Boîte qui contient d'autres boîtes à des positions données. */
function composer(w: number, enfants: { b: Boite; x: number; y: number }[], cls: ClasseAtome | null, cmds: Commande[] = []): Boite {
  let h = 0;
  let d = 0;
  for (const e of enfants) {
    h = Math.max(h, e.b.h - e.y);
    d = Math.max(d, e.b.d + e.y);
  }
  for (const c of cmds) {
    if (c.t === 'rect') {
      h = Math.max(h, -c.y);
      d = Math.max(d, c.y + c.h);
    }
  }
  return { w, h, d, cmds, enfants, cls };
}

// ——— Espaces entre atomes (table de TeX, en 18es d'em) ———

const ORDRE: ClasseAtome[] = ['ord', 'op', 'bin', 'rel', 'open', 'close', 'punct', 'inner'];
// 0 : aucun, 1 : fin, 2 : moyen, 3 : large ; négatif : seulement en style D ou T.
const TABLE = [
  [0, 1, -2, -3, 0, 0, 0, -1],
  [1, 1, 0, -3, 0, 0, 0, -1],
  [-2, -2, 0, 0, -2, 0, 0, -2],
  [-3, -3, 0, 0, -3, 0, 0, -3],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, -2, -3, 0, 0, 0, -1],
  [-1, -1, 0, -1, -1, -1, -1, -1],
  [-1, 1, -2, -3, -1, 0, -1, -1],
];
const MU = [0, 3, 4, 5];

function espace(a: ClasseAtome, b: ClasseAtome, style: Style): number {
  const v = TABLE[ORDRE.indexOf(a)][ORDRE.indexOf(b)];
  if (v < 0 && (style === 'S' || style === 'SS')) return 0;
  return (MU[Math.abs(v)] / 18) * ECHELLE_STYLE[style];
}

// ——— Mise en page des nœuds ———

interface Element {
  b: Boite;
  x: number;
  /** Espace placé avant cet élément (supprimé s'il commence une ligne). */
  avant: number;
}

/** Place une suite de nœuds sur une ligne, avec les espaces de TeX. */
function rangee(items: Noeud[], style: Style, ctx: ContexteMiseEnPage): Element[] {
  const boites = items.map((n) => noeud(n, style, ctx));
  // Un « bin » en début de liste ou après bin/rel/open/punct devient un « ord » (signe moins unaire).
  let prec: ClasseAtome | null = null;
  for (const b of boites) {
    if (b.cls === null) continue;
    if (b.cls === 'bin' && (prec === null || ['bin', 'op', 'rel', 'open', 'punct'].includes(prec))) b.cls = 'ord';
    prec = b.cls;
  }
  // Un « bin » suivi de rel/close/punct (ou en fin) devient aussi « ord ».
  for (let i = boites.length - 1, suiv: ClasseAtome | null = null; i >= 0; i--) {
    const b = boites[i];
    if (b.cls === null) continue;
    if (b.cls === 'bin' && (suiv === null || ['rel', 'close', 'punct'].includes(suiv))) b.cls = 'ord';
    suiv = b.cls;
  }
  const out: Element[] = [];
  let x = 0;
  prec = null;
  for (const b of boites) {
    const avant = b.cls !== null && prec !== null ? espace(prec, b.cls, style) : 0;
    x += avant;
    out.push({ b, x, avant });
    x += b.w;
    if (b.cls !== null) prec = b.cls;
  }
  return out;
}

function boiteDeRangee(elts: Element[], cls: ClasseAtome | null = 'ord'): Boite {
  const fin = elts.length ? elts[elts.length - 1].x + elts[elts.length - 1].b.w : 0;
  const b = composer(fin, elts.map((e) => ({ b: e.b, x: e.x, y: 0 })), cls);
  // La classe d'une rangée d'un seul élément est celle de cet élément (« {−} » reste un bin…).
  if (elts.length === 1) {
    b.cls = elts[0].b.cls;
    b.ic = elts[0].b.ic;
    b.penche = elts[0].b.penche;
  }
  return b;
}

function noeud(n: Noeud, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  switch (n.k) {
    case 'sym':
      return texte(n.t, n.police, s, ctx, n.cls);
    case 'text': {
      const b = texte(n.t, 'rm', s, ctx, 'ord');
      b.mot = true;
      return b;
    }
    case 'error':
      return texte(n.t, 'rm', s, ctx, 'ord', true);
    case 'space':
      return { ...vide(null), w: n.em * s };
    case 'newline':
      return vide(null);
    case 'row':
      return boiteDeRangee(rangee(n.items, style, ctx), 'ord');
    case 'opname': {
      const b = texte(n.t, 'rm', s, ctx, 'op');
      b.bornes = n.bornes && style === 'D';
      return b;
    }
    case 'bigop':
      return grandOperateur(n.t, n.bornes, style, ctx);
    case 'frac':
      return fraction(n, style, ctx);
    case 'sqrt':
      return racine(n, style, ctx);
    case 'scripts':
      return scripts(n, style, ctx);
    case 'accent':
      return accent(n, style, ctx);
    case 'delim':
      return delimite(n.gauche, n.droite, noeud(n.corps, style, ctx), style, ctx);
    case 'tableau':
      return tableau(n, style, ctx);
  }
}

function grandOperateur(t: string, bornes: boolean, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  const integrale = '∫∬∭∮'.includes(t);
  const facteur = style === 'D' ? (integrale ? 1.75 : 1.5) : integrale ? 1.2 : 1.1;
  const taille = s * facteur;
  const { m, nom } = metrique(t, 'math', ctx);
  // Glyphe centré sur l'axe.
  const centre = ((m[1] + m[2]) / 2000) * taille;
  const y = -AXE * s + centre;
  const w = (m[0] / 1000) * taille;
  const b = vide('op');
  b.cmds.push({ t: 'glyphe', x: 0, y, texte: t, police: nom, taille });
  b.w = integrale ? w * 0.82 : w;
  b.h = (m[2] / 1000) * taille - y;
  b.d = (-m[1] / 1000) * taille + y;
  b.bornes = bornes && style === 'D';
  b.integrale = integrale;
  // Décalage de la borne supérieure : le crochet haut du signe ∫ déborde à droite de sa chasse (réduite ci-dessus).
  // 0,12 faisait toucher la borne et le crochet (constat phase I, à 320 et 360 px) : 0,2 la dégage nettement.
  b.ic = integrale ? 0.2 * taille : 0;
  return b;
}

function fraction(n: Extract<Noeud, { k: 'frac' }>, style: Style, ctx: ContexteMiseEnPage): Boite {
  const ext: Style = n.taille === 'd' ? 'D' : n.taille === 't' && style === 'D' ? 'T' : style;
  const s = ECHELLE_STYLE[ext];
  const interne = styleFraction(ext);
  const num = noeud(n.num, interne, ctx);
  const den = noeud(n.den, interne, ctx);
  const marge = 0.12 * s;
  const w = Math.max(num.w, den.w) + 2 * marge;
  const ecart = ext === 'D' ? 0.16 * s : 0.09 * s;
  const axe = AXE * s;
  const filet = FILET * s;
  const haut = Math.max(ext === 'D' ? 0.7 * s : 0.42 * s, axe + filet / 2 + ecart + num.d);
  const bas = Math.max(ext === 'D' ? 0.7 * s : 0.36 * s, -axe + filet / 2 + ecart + den.h);
  return composer(
    w,
    [
      { b: num, x: (w - num.w) / 2, y: -haut },
      { b: den, x: (w - den.w) / 2, y: bas },
    ],
    'inner',
    n.sansBarre ? [] : [{ t: 'rect', x: marge * 0.5, y: -axe - filet / 2, w: w - marge, h: filet }],
  );
}

function racine(n: Extract<Noeud, { k: 'sqrt' }>, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  const corps = noeud(n.corps, style, ctx);
  const filet = FILET * s;
  const ecart = style === 'D' ? filet + 0.12 * s : filet * 1.5;
  const hc = Math.max(corps.h, 0.72 * s);
  const dc = Math.max(corps.d, 0.05 * s);
  const yHaut = -(hc + ecart + filet / 2);
  const yBas = dc + 0.04 * s;
  const H = yBas - yHaut;
  const sw = (0.5 + 0.08 * Math.min(H / s, 3)) * s;
  let decal = 0;
  let indice: Boite | null = null;
  const yCoude = yBas - 0.42 * H;
  if (n.indice) {
    indice = noeud(n.indice, 'SS', ctx);
    decal = Math.max(0, indice.w - 0.45 * sw);
  }
  const x0 = decal;
  const fin = x0 + sw + corps.w + 0.08 * s;
  const coude = `M0 ${yCoude - (yBas - yCoude) * 0 + 0} L${0.16 * sw} ${yCoude - 0.06 * H}`;
  const descente = `M${0.16 * sw} ${yCoude - 0.06 * H} L${0.45 * sw} ${yBas}`;
  const montee = `M${0.45 * sw} ${yBas} L${sw} ${yHaut} L${fin - x0} ${yHaut}`;
  const cmds: Commande[] = [
    { t: 'trace', x: x0, y: 0, d: coude, plein: false, epaisseur: filet * 0.9 },
    { t: 'trace', x: x0, y: 0, d: descente, plein: false, epaisseur: filet * 1.7 },
    { t: 'trace', x: x0, y: 0, d: montee, plein: false, epaisseur: filet },
  ];
  const enfants = [{ b: corps, x: x0 + sw + 0.04 * s, y: 0 }];
  if (indice) enfants.push({ b: indice, x: x0 + 0.45 * sw - indice.w - 0.02 * s + decal * 0, y: yCoude - 0.1 * H - indice.d });
  const b = composer(fin + 0.04 * s, enfants, 'ord', cmds);
  b.h = Math.max(b.h, -yHaut + filet);
  b.d = Math.max(b.d, yBas + filet);
  return b;
}

function scripts(n: Extract<Noeud, { k: 'scripts' }>, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  const base = noeud(n.base, style, ctx);
  const st = styleIndice(style);
  const sup = n.sup ? noeud(n.sup, st, ctx) : null;
  const sub = n.sub ? noeud(n.sub, st, ctx) : null;
  const cls = base.cls ?? 'ord';

  // Bornes au-dessus et au-dessous (∑, lim… en mode bloc).
  if (base.bornes) {
    const ecart = 0.12 * s;
    const w = Math.max(base.w, sup?.w ?? 0, sub?.w ?? 0);
    const enfants = [{ b: base, x: (w - base.w) / 2, y: 0 }];
    if (sup) enfants.push({ b: sup, x: (w - sup.w) / 2, y: -base.h - ecart - sup.d });
    if (sub) enfants.push({ b: sub, x: (w - sub.w) / 2, y: base.d + ecart + sub.h });
    return composer(w, enfants, cls);
  }

  const xh = HAUTEUR_X * s;
  let u = 0;
  let v = 0;
  if (sup) u = Math.max(base.h - 0.36 * s, style === 'D' ? 0.42 * s : 0.38 * s, sup.d + xh / 4);
  if (sub) v = Math.max(base.d + 0.06 * s, 0.16 * s, sub.h - 0.8 * xh);
  if (sup && sub) {
    v = Math.max(v, 0.24 * s);
    const jeu = u - sup.d - (sub.h - v);
    if (jeu < 4 * FILET * s) v += 4 * FILET * s - jeu;
  }
  if (base.integrale) {
    // Bornes d'intégrale : en haut à droite et en bas, glissée sous la pente.
    if (sup) u = Math.max(u, base.h - sup.h * 0.9);
    if (sub) v = Math.max(v, base.d - sub.d * 0.6);
  }
  const ic = base.ic ?? 0;
  const xSup = base.w + ic;
  // Borne inférieure : glissée sous la pente du signe (même position qu'avant la phase I : 0,108 × taille).
  const xSub = base.w - (base.integrale ? ic * 0.54 : 0);
  const espaceFinal = 0.05 * s;
  const w = Math.max(sup ? xSup + sup.w : 0, sub ? xSub + sub.w : 0, base.w) + espaceFinal;
  const enfants = [{ b: base, x: 0, y: 0 }];
  if (sup) enfants.push({ b: sup, x: xSup, y: -u });
  if (sub) enfants.push({ b: sub, x: xSub, y: v });
  return composer(w, enfants, cls);
}

function accent(n: Extract<Noeud, { k: 'accent' }>, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  const corps = noeud(n.corps, style, ctx);
  const filet = FILET * s;
  const penche = corps.penche ?? (n.corps.k === 'row' && n.corps.items.every((i) => i.k === 'sym' && i.police === 'it') ? 0.05 * s : 0);
  const ecart = 0.08 * s;
  const y = -Math.max(corps.h, 0.68 * s) - ecart;
  const cmds: Commande[] = [];
  let w = corps.w;
  let decal = 0;
  if (n.type === 'vec') {
    const min = 0.55 * s;
    if (w < min) {
      decal = (min - w) / 2;
      w = min;
    }
    const x0 = penche * 0.6 + 0.02 * s;
    const x1 = w + penche - 0.02 * s;
    const pointe = 0.17 * s;
    const demi = 0.085 * s;
    cmds.push({ t: 'trace', x: 0, y: 0, d: `M${x0} ${y} L${x1 - pointe * 0.6} ${y}`, plein: false, epaisseur: filet * 0.95 });
    cmds.push({ t: 'trace', x: 0, y: 0, d: `M${x1} ${y} L${x1 - pointe} ${y - demi} L${x1 - pointe * 0.72} ${y} L${x1 - pointe} ${y + demi} Z`, plein: true, epaisseur: 0 });
    const b = composer(w + Math.max(0, penche - 0.02 * s), [{ b: corps, x: decal, y: 0 }], corps.cls ?? 'ord', cmds);
    b.h = Math.max(b.h, -y + demi + filet / 2);
    return b;
  }
  if (n.type === 'bar') {
    cmds.push({ t: 'rect', x: penche * 0.6, y: y - filet / 2, w: Math.max(w, 0.4 * s), h: filet });
  } else if (n.type === 'hat') {
    const l = Math.min(Math.max(w * 0.9, 0.4 * s), 2 * s);
    const cx = w / 2 + penche;
    cmds.push({ t: 'trace', x: 0, y: 0, d: `M${cx - l / 2} ${y + 0.02 * s} L${cx} ${y - 0.14 * s} L${cx + l / 2} ${y + 0.02 * s}`, plein: false, epaisseur: filet * 0.9 });
  } else if (n.type === 'tilde') {
    const l = Math.max(w * 0.9, 0.4 * s);
    const x0 = w / 2 + penche - l / 2;
    const a = 0.06 * s;
    cmds.push({ t: 'trace', x: 0, y: 0, d: `M${x0} ${y + a} C${x0 + l * 0.3} ${y - 2 * a} ${x0 + l * 0.7} ${y + 2 * a} ${x0 + l} ${y - a}`, plein: false, epaisseur: filet * 0.9 });
  } else {
    const cx = w / 2 + penche;
    const r = 0.05 * s;
    cmds.push({ t: 'trace', x: 0, y: 0, d: `M${cx - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, plein: true, epaisseur: 0 });
  }
  const b = composer(w + penche * 0.6, [{ b: corps, x: 0, y: 0 }], corps.cls ?? 'ord', cmds);
  b.h = Math.max(b.h, -y + 0.16 * s);
  return b;
}

/** Délimiteurs extensibles : glyphe normal si le contenu tient sur une ligne, tracé à la bonne taille sinon. */
function delimite(gauche: string, droite: string, corps: Boite, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  const axe = AXE * s;
  const demi = Math.max(corps.h - axe, corps.d + axe);
  const normal = corps.h <= 0.8 * s && corps.d <= 0.28 * s;
  const H = Math.max(2 * demi + 0.12 * s, 1.0 * s);
  const g = delimiteur(gauche, 'open', normal, H, style, ctx);
  const dr = delimiteur(droite, 'close', normal, H, style, ctx);
  const ecart = (normal ? 0.04 : 0.16) * s;
  const w = g.w + ecart + corps.w + ecart + dr.w;
  return composer(
    w,
    [
      { b: g, x: 0, y: 0 },
      { b: corps, x: g.w + ecart, y: 0 },
      { b: dr, x: g.w + ecart + corps.w + ecart, y: 0 },
    ],
    'inner',
  );
}

function delimiteur(c: string, cote: 'open' | 'close', normal: boolean, H: number, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  if (c === '.') return { ...vide(cote), w: 0.06 * s };
  if (normal && c !== '{' && c !== '}') {
    const b = texte(c, '⟨⟩⌊⌋⌈⌉'.includes(c) ? 'math' : 'rm', s, ctx, cote);
    return b;
  }
  const haut = -AXE * s - H / 2;
  const bas = -AXE * s + H / 2;
  const milieu = (haut + bas) / 2;
  const e = FILET * s;
  const miroir = (w: number, d: (x: (v: number) => number) => string) => d(cote === 'open' ? (v) => v : (v) => w - v);
  let w: number;
  let d: string;
  let plein = true;
  let epaisseur = 0;
  switch (c) {
    case '(':
    case ')': {
      w = (0.3 + 0.03 * Math.min(H / s, 4)) * s;
      const xe = w * 0.88;
      const xm = w * 0.14;
      const tm = Math.min(0.08 * s, 0.03 * H + 0.04 * s);
      d = miroir(w, (x) => `M${x(xe)} ${haut} Q${x(2 * xm - xe)} ${milieu} ${x(xe)} ${bas} L${x(xe + 0.01 * s)} ${bas - 0.005 * s} Q${x(2 * (xm + tm) - xe)} ${milieu} ${x(xe + 0.01 * s)} ${haut + 0.005 * s} Z`);
      break;
    }
    case '[':
    case ']':
    case '⌊':
    case '⌋':
    case '⌈':
    case '⌉': {
      w = 0.3 * s;
      const a = 0.08 * s;
      const r = w - 0.04 * s;
      const t = e * 1.2;
      const hautServe = c !== '⌊' && c !== '⌋';
      const basServe = c !== '⌈' && c !== '⌉';
      d = miroir(w, (x) =>
        `M${x(a)} ${haut} L${x(hautServe ? r : a + t)} ${haut} L${x(hautServe ? r : a + t)} ${haut + (hautServe ? t : 0)} L${x(a + t)} ${haut + (hautServe ? t : 0)} ` +
        `L${x(a + t)} ${bas - (basServe ? t : 0)} L${x(basServe ? r : a + t)} ${bas - (basServe ? t : 0)} L${x(basServe ? r : a + t)} ${bas} L${x(a)} ${bas} Z`);
      break;
    }
    case '{':
    case '}': {
      w = 0.42 * s;
      const r = w * 0.88;
      const m = w * 0.5;
      const l = w * 0.1;
      const q = Math.min(0.12 * H, 0.25 * s);
      plein = false;
      epaisseur = e * 1.15;
      d = miroir(w, (x) =>
        `M${x(r)} ${haut} Q${x(m)} ${haut} ${x(m)} ${haut + q} L${x(m)} ${milieu - q} Q${x(m)} ${milieu} ${x(l)} ${milieu} ` +
        `Q${x(m)} ${milieu} ${x(m)} ${milieu + q} L${x(m)} ${bas - q} Q${x(m)} ${bas} ${x(r)} ${bas}`);
      break;
    }
    case '⟨':
    case '⟩':
      w = 0.32 * s;
      plein = false;
      epaisseur = e;
      d = miroir(w, (x) => `M${x(w * 0.85)} ${haut} L${x(w * 0.15)} ${milieu} L${x(w * 0.85)} ${bas}`);
      break;
    case '‖':
      w = 0.36 * s;
      d = `M${0.1 * s} ${haut} h${e} V${bas} h${-e} Z M${0.1 * s + 0.13 * s} ${haut} h${e} V${bas} h${-e} Z`;
      break;
    default:
      // « | » et tout autre caractère : barre verticale.
      w = 0.24 * s;
      d = `M${0.12 * s - e / 2} ${haut} h${e} V${bas} h${-e} Z`;
  }
  const b = vide(cote);
  b.cmds.push({ t: 'trace', x: 0, y: 0, d, plein, epaisseur });
  b.w = w;
  b.h = -haut;
  b.d = bas;
  return b;
}

function tableau(n: Extract<Noeud, { k: 'tableau' }>, style: Style, ctx: ContexteMiseEnPage): Boite {
  const s = ECHELLE_STYLE[style];
  const st: Style = style === 'D' ? 'T' : style;
  const cellules = n.lignes.map((l) =>
    l.map((c, j) => {
      // Dans un système aligné, une cellule qui commence par une relation garde l'espace devant elle.
      const items = c.k === 'row' ? c.items : [c];
      const avecVide = (n.env === 'aligned' || n.env === 'array') && j > 0 && items[0]?.k === 'sym' && (items[0].cls === 'rel' || items[0].cls === 'bin');
      return noeud({ k: 'row', items: avecVide ? [{ k: 'row', items: [] }, ...items] : items }, st, ctx);
    }),
  );
  const nc = Math.max(...cellules.map((l) => l.length));
  const largeurs = Array.from({ length: nc }, (_, j) => Math.max(0, ...cellules.map((l) => l[j]?.w ?? 0)));
  const ecartCol = n.env === 'aligned' ? 0 : n.env === 'cases' ? 1.0 * s : n.env === 'array' ? 0.5 * s : 0.85 * s;
  const ecartLigne = 0.28 * s;
  const enfants: { b: Boite; x: number; y: number }[] = [];
  let y = 0;
  const hauteurs = cellules.map((l) => ({ h: Math.max(0.72 * s, ...l.map((c) => c.h)), d: Math.max(0.26 * s, ...l.map((c) => c.d)) }));
  const total = hauteurs.reduce((t, r) => t + r.h + r.d, 0) + ecartLigne * (hauteurs.length - 1);
  y = -AXE * s - total / 2;
  cellules.forEach((l, i) => {
    y += hauteurs[i].h;
    let x = 0;
    for (let j = 0; j < nc; j++) {
      const c = l[j];
      const a = n.colonnes[j] ?? 'c';
      if (c) enfants.push({ b: c, x: x + (a === 'l' ? 0 : a === 'r' ? largeurs[j] - c.w : (largeurs[j] - c.w) / 2), y });
      x += largeurs[j] + (j < nc - 1 ? ecartCol : 0);
    }
    y += hauteurs[i].d + ecartLigne;
  });
  const w = largeurs.reduce((a, b) => a + b, 0) + ecartCol * (nc - 1);
  const corps = composer(w, enfants, 'inner');
  corps.h = AXE * s + total / 2;
  corps.d = total / 2 - AXE * s;
  const delims: Record<string, [string, string]> = { pmatrix: ['(', ')'], bmatrix: ['[', ']'], vmatrix: ['|', '|'], Vmatrix: ['‖', '‖'], cases: ['{', '.'] };
  const dl = delims[n.env];
  if (!dl) return corps;
  return delimite(dl[0], dl[1], corps, style, ctx);
}

// ——— Mise en page complète, avec coupure des formules longues ———

export interface OptionsMiseEnPage {
  /** Taille du texte en pixels. */
  taille: number;
  /** Bloc centré (true) ou formule dans une phrase (false). */
  bloc?: boolean;
  /** Largeur disponible en pixels ; au-delà, la formule est coupée, puis réduite (au plus à 70 %). */
  largeurMax?: number;
}

export interface Rendu {
  largeur: number;
  hauteur: number;
  /** Distance du haut à la ligne de base de la première ligne (pour l'alignement dans une phrase). */
  ascendante: number;
  commandes: Commande[];
  lignes: number;
  echelle: number;
  /** Vrai si la formule dépasse encore la largeur après coupure et réduction (défilement horizontal). */
  debordement: boolean;
  erreurs: string[];
  /** Caractères absents de toutes les polices du moteur (affichés avec une police de secours). */
  manquants: string[];
}

const REDUCTION_MIN = 0.7;

interface Ligne {
  elts: Element[];
  w: number;
  h: number;
  d: number;
  retrait: number;
}

/** Profondeur de chaque élément du premier niveau dans les parenthèses et les barres (|…|, ‖…‖) écrites à plat. */
function profondeurs(elts: Element[]): number[] {
  let p = 0;
  let barres = 0;
  let doubles = 0;
  return elts.map((e) => {
    const g = e.b.cmds.length === 1 && e.b.cmds[0].t === 'glyphe' && !e.b.enfants.length ? e.b.cmds[0].texte : null;
    const ici = p;
    if (e.b.cls === 'open') p++;
    else if (e.b.cls === 'close') p = Math.max(0, p - 1);
    else if (g === '|') {
      barres++;
      if (barres % 2 === 1) p++;
      else p = Math.max(0, p - 1);
    } else if (g === '‖') {
      doubles++;
      if (doubles % 2 === 1) p++;
      else p = Math.max(0, p - 1);
    }
    // Les barres, ouvrante comme fermante, appartiennent à l'intérieur.
    return g === '|' || g === '‖' ? Math.max(ici, p) : ici;
  });
}

/**
 * Coupe une ligne trop longue. Ordre de préférence : avant une relation (=, ≤…) hors de toute parenthèse, avant un
 * opérateur (+, −…) ou un mot hors parenthèse, puis seulement en dernier recours à l'intérieur d'une parenthèse.
 */
function couper(elts: Element[], largeur: number, retrait: number, dansParentheses: boolean): Ligne[] {
  const prof = profondeurs(elts);
  const lignes: Ligne[] = [];
  let debut = 0;
  while (debut < elts.length) {
    const r = lignes.length ? retrait : 0;
    const x0 = elts[debut].x;
    let fin = elts.length;
    const candidats: { i: number; rang: number }[] = [];
    for (let i = debut + 1; i < elts.length; i++) {
      const e = elts[i];
      const rel = e.b.cls === 'rel';
      const bin = e.b.cls === 'bin' || !!e.b.mot;
      if ((rel || bin) && !(e.b.cls === 'rel' && e.b.cmds[0]?.t === 'glyphe' && e.b.cmds[0].texte === ';' && prof[i] > 0)) {
        candidats.push({ i, rang: prof[i] === 0 ? (rel ? 0 : 1) : 2 + prof[i] });
      }
      if (e.x + e.b.w - x0 + r > largeur) {
        const utiles = candidats.filter((c) => dansParentheses || c.rang < 2);
        // Meilleur rang ; à rang égal, la coupure la plus à droite (lignes bien remplies). Une relation trop tôt
        // (moins de 40 % de la ligne) cède la place à un opérateur du même niveau.
        const ok = utiles.filter((c) => !(c.rang === 0 && elts[c.i].x - x0 < (largeur - r) * 0.4 && utiles.some((d) => d.rang === 1 && d.i > c.i)));
        ok.sort((a, b) => a.rang - b.rang || b.i - a.i);
        if (ok.length) fin = ok[0].i;
        break;
      }
    }
    const morceau = elts.slice(debut, fin);
    const dx = morceau[0].x;
    const placés = morceau.map((e) => ({ ...e, x: e.x - dx }));
    const der = placés[placés.length - 1];
    lignes.push({
      elts: placés,
      w: der.x + der.b.w + r,
      h: Math.max(0, ...placés.map((e) => e.b.h)),
      d: Math.max(0, ...placés.map((e) => e.b.d)),
      retrait: r,
    });
    debut = fin;
  }
  return lignes;
}

function aplatir(b: Boite, x: number, y: number, k: number, out: Commande[]) {
  for (const c of b.cmds) {
    if (c.t === 'glyphe') out.push({ ...c, x: (x + c.x) * k, y: (y + c.y) * k, taille: c.taille * k });
    else if (c.t === 'rect') out.push({ ...c, x: (x + c.x) * k, y: (y + c.y) * k, w: c.w * k, h: c.h * k });
    else out.push({ ...c, x: (x + c.x) * k, y: (y + c.y) * k, d: echelleTrace(c.d, k), epaisseur: c.epaisseur * k });
  }
  for (const e of b.enfants) aplatir(e.b, x + e.x, y + e.y, k, out);
}

/** Multiplie toutes les coordonnées d'un tracé SVG (commandes M L Q C H V Z, a avec rayons). */
function echelleTrace(d: string, k: number): string {
  return d.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (v) => String(Math.round(parseFloat(v) * k * 1000) / 1000));
}

/** Met en page une expression (texte en notation MHÉVORA ou arbre déjà analysé). */
export function mettreEnPage(source: string | Noeud, options: OptionsMiseEnPage): Rendu {
  const analyse = typeof source === 'string' ? analyser(source) : { arbre: source, erreurs: [] };
  const ctx: ContexteMiseEnPage = { manquants: new Set() };
  const style: Style = options.bloc === false ? 'T' : 'D';
  // Les textes du premier niveau sont découpés en mots, pour pouvoir couper une phrase trop longue.
  const racineItems = (analyse.arbre.k === 'row' ? analyse.arbre.items : [analyse.arbre]).flatMap((n): Noeud[] =>
    n.k === 'text' ? (n.t.match(/\S+\s*|\s+/g) ?? []).map((t) => ({ k: 'text', t })) : [n],
  );
  // Sauts de ligne imposés (\\).
  const segments: Noeud[][] = [[]];
  for (const it of racineItems) {
    if (it.k === 'newline') segments.push([]);
    else segments[segments.length - 1].push(it);
  }
  const taille = options.taille;
  const largeurEm = options.largeurMax ? options.largeurMax / taille : Infinity;
  const retrait = 1.0;
  const construire = (largeur: number, dansParentheses: boolean) => segments.flatMap((seg) => {
    const elts = rangee(seg, style, ctx);
    if (!elts.length) return [{ elts: [], w: 0, h: 0.7, d: 0.25, retrait: 0 } as Ligne];
    return couper(elts, largeur, retrait, dansParentheses);
  });
  const plusLarge = (ls: Ligne[]) => Math.max(...ls.map((l) => l.w));
  // 1. Coupures hors parenthèses ; 2. réduction (au plus à 70 %) ; 3. coupures dans les parenthèses ; 4. défilement.
  let lignes = construire(largeurEm, false);
  let echelle = 1;
  if (plusLarge(lignes) > largeurEm) {
    echelle = Math.max(REDUCTION_MIN, largeurEm / plusLarge(lignes));
    lignes = construire(largeurEm / echelle, false);
    if (plusLarge(lignes) * echelle > largeurEm + 1e-6) {
      const fines = construire(largeurEm, true);
      const reduites = construire(largeurEm / REDUCTION_MIN, true);
      if (plusLarge(fines) <= largeurEm) {
        lignes = fines;
        echelle = 1;
      } else {
        lignes = reduites;
        echelle = REDUCTION_MIN;
      }
    }
    echelle = Math.max(REDUCTION_MIN, Math.min(echelle, largeurEm / plusLarge(lignes), 1));
  }
  const k = taille * echelle;
  const commandes: Commande[] = [];
  const interligne = 0.5;
  let y = 0;
  let largeur = 0;
  lignes.forEach((l, i) => {
    y += i === 0 ? l.h : lignes[i - 1].d + interligne + l.h;
    for (const e of l.elts) aplatir(e.b, l.retrait + e.x, y, 1, commandes);
    largeur = Math.max(largeur, l.w);
  });
  const hauteurEm = y + (lignes.length ? lignes[lignes.length - 1].d : 0);
  const finales = commandes.map((c) => {
    if (c.t === 'glyphe') return { ...c, x: c.x * k, y: c.y * k, taille: c.taille * k };
    if (c.t === 'rect') return { ...c, x: c.x * k, y: c.y * k, w: c.w * k, h: c.h * k };
    return { ...c, x: c.x * k, y: c.y * k, d: echelleTrace(c.d, k), epaisseur: c.epaisseur * k };
  });
  return {
    largeur: largeur * k,
    hauteur: hauteurEm * k,
    ascendante: (lignes[0]?.h ?? 0) * k,
    commandes: finales,
    lignes: lignes.length,
    echelle,
    debordement: largeur * k > (options.largeurMax ?? Infinity) + 0.5,
    erreurs: analyse.erreurs.map((e) => e.message),
    manquants: [...ctx.manquants],
  };
}

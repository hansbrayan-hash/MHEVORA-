import { evaluer, lireExpression, type Noeud } from './expression';

/**
 * FIGURES DÉCLARATIVES (phase M0 du programme de mathématiques).
 *
 * Une figure est DÉCRITE par des données (repère, courbes, points, segments, vecteurs, cercles, polygones, courbes
 * paramétrées pour les coniques, graphes et arbres) au lieu d'être dessinée à la main composant par composant.
 * Ce fichier est pur : il calcule des primitives (chemins, cercles, textes) en pixels ; le composant FigureView les
 * dessine avec react-native-svg. Les anciennes figures dessinées à la main (features/learn/figures.tsx) restent.
 *
 * Toute figure a une DESCRIPTION en texte (lue par les lecteurs d'écran et utile si le dessin ne s'affiche pas).
 */

export type Point = [number, number];
export type Ton = 'principal' | 'second' | 'accent' | 'gris';

export type ElementFigure =
  /** Courbe représentative de y = f(x) ; s'interrompt là où f n'est pas définie ou saute (asymptote). */
  | { k: 'courbe'; f: string; de?: number; a?: number; nom?: string; ton?: Ton }
  /** Courbe paramétrée (x(t), y(t)), t de `de` à `a` : coniques, cercles trigonométriques… */
  | { k: 'parametree'; x: string; y: string; de: number; a: number; nom?: string; ton?: Ton }
  | { k: 'point'; en: Point; nom?: string; ton?: Ton }
  | { k: 'segment'; de: Point; a: Point; pointille?: boolean; ton?: Ton }
  /** Droite passant par deux points, prolongée jusqu'aux bords du cadre. */
  | { k: 'droite'; par: Point; vers: Point; nom?: string; pointille?: boolean; ton?: Ton }
  | { k: 'vecteur'; de: Point; a: Point; nom?: string; ton?: Ton }
  | { k: 'cercle'; centre: Point; rayon: number; ton?: Ton }
  | { k: 'polygone'; sommets: Point[]; ton?: Ton }
  | { k: 'texte'; en: Point; t: string; ton?: Ton }
  /** Graphe (sommets placés, arêtes éventuellement orientées et pondérées) ; un arbre pondéré est un graphe orienté. */
  | { k: 'graphe'; sommets: { id: string; en: Point; nom?: string }[]; aretes: { de: string; a: string; poids?: string; oriente?: boolean }[] };

export interface Figure {
  /** Description en phrases : ce que la figure montre (obligatoire). */
  description: string;
  legende?: string;
  /** Fenêtre affichée, en unités du repère. */
  cadre: { x: [number, number]; y: [number, number] };
  axes?: boolean;
  grille?: boolean;
  /** Même unité sur les deux axes (géométrie) : la hauteur se déduit de la largeur. */
  orthonorme?: boolean;
  elements: ElementFigure[];
}

export type Primitive =
  | { k: 'chemin'; d: string; ton: Ton; pointille?: boolean; epais?: boolean; ferme?: boolean }
  | { k: 'disque'; c: Point; r: number; ton: Ton }
  | { k: 'cercle'; c: Point; r: number; ton: Ton }
  | { k: 'fleche'; de: Point; a: Point; ton: Ton }
  /** `vecteur` : nom de vecteur, à surmonter d'une flèche (écrit « →u » ou « →AB » dans la figure). */
  | { k: 'texte'; en: Point; t: string; ton: Ton; ancre?: 'start' | 'middle' | 'end'; petit?: boolean; vecteur?: boolean };

export interface Trace {
  largeur: number;
  hauteur: number;
  primitives: Primitive[];
}

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Hauteur à donner à une figure pour une largeur donnée (orthonormé : mêmes unités ; sinon 3/4 de la largeur). */
export function hauteurPour(f: Figure, largeur: number): number {
  if (!f.orthonorme) return Math.round(largeur * 0.75);
  const lx = f.cadre.x[1] - f.cadre.x[0];
  const ly = f.cadre.y[1] - f.cadre.y[0];
  return Math.round((largeur * ly) / lx);
}

function lire(texte: string, variable: string): Noeud {
  const l = lireExpression(texte, variable);
  if (!l.ok) throw new Error(`expression illisible dans une figure : « ${texte} »`);
  return l.arbre;
}

/** Calcule les primitives d'une figure pour une largeur en pixels. Lève une erreur si la figure est mal écrite. */
export function tracer(f: Figure, largeur: number): Trace {
  const hauteur = hauteurPour(f, largeur);
  const [x0, x1] = f.cadre.x;
  const [y0, y1] = f.cadre.y;
  const px = (x: number) => ((x - x0) / (x1 - x0)) * largeur;
  const py = (y: number) => hauteur - ((y - y0) / (y1 - y0)) * hauteur;
  const P = ([x, y]: Point): Point => [r1(px(x)), r1(py(y))];
  const dedans = (y: number) => y >= y0 - (y1 - y0) && y <= y1 + (y1 - y0);
  const out: Primitive[] = [];

  if (f.grille) {
    for (let x = Math.ceil(x0); x <= x1; x++) out.push({ k: 'chemin', d: `M${r1(px(x))} 0V${hauteur}`, ton: 'gris' });
    for (let y = Math.ceil(y0); y <= y1; y++) out.push({ k: 'chemin', d: `M0 ${r1(py(y))}H${largeur}`, ton: 'gris' });
  }
  if (f.axes) {
    if (y0 <= 0 && y1 >= 0) out.push({ k: 'fleche', de: P([x0, 0]), a: P([x1, 0]), ton: 'gris' });
    if (x0 <= 0 && x1 >= 0) out.push({ k: 'fleche', de: P([0, y0]), a: P([0, y1]), ton: 'gris' });
    if (x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0) {
      out.push({ k: 'texte', en: [r1(px(0)) - 4, r1(py(0)) + 14], t: 'O', ton: 'gris', ancre: 'end', petit: true });
      if (x1 >= 1) out.push({ k: 'texte', en: [r1(px(1)), r1(py(0)) + 14], t: '1', ton: 'gris', ancre: 'middle', petit: true });
      if (y1 >= 1) out.push({ k: 'texte', en: [r1(px(0)) - 5, r1(py(1)) + 4], t: '1', ton: 'gris', ancre: 'end', petit: true });
    }
  }

  /** Relie des points calculés en coupant le tracé là où la valeur n'existe pas ou saute (asymptote verticale). */
  const relier = (pts: (Point | null)[]): string => {
    let d = '';
    let prec: Point | null = null;
    for (const p of pts) {
      if (!p || !dedans(p[1])) {
        prec = null;
        continue;
      }
      const q = P(p);
      const saut = prec && Math.abs(q[1] - prec[1]) > hauteur * 1.5;
      d += `${prec && !saut ? 'L' : 'M'}${q[0]} ${q[1]}`;
      prec = q;
    }
    return d;
  };

  for (const e of f.elements) {
    const ton = ('ton' in e && e.ton) || 'principal';
    switch (e.k) {
      case 'courbe': {
        const n = lire(e.f, 'x');
        const a = Math.max(x0, e.de ?? x0);
        const b = Math.min(x1, e.a ?? x1);
        const N = 240;
        const pts: (Point | null)[] = [];
        for (let k = 0; k <= N; k++) {
          const x = a + ((b - a) * k) / N;
          const y = evaluer(n, x);
          pts.push(Number.isFinite(y) ? [x, y] : null);
        }
        out.push({ k: 'chemin', d: relier(pts), ton, epais: true });
        if (e.nom) {
          const xn = a + (b - a) * 0.85;
          const yn = evaluer(n, xn);
          if (Number.isFinite(yn) && yn >= y0 && yn <= y1) out.push({ k: 'texte', en: [r1(px(xn)), r1(py(yn)) - 8], t: e.nom, ton });
        }
        break;
      }
      case 'parametree': {
        const nx = lire(e.x, 't');
        const ny = lire(e.y, 't');
        const N = 240;
        const pts: (Point | null)[] = [];
        for (let k = 0; k <= N; k++) {
          const t = e.de + ((e.a - e.de) * k) / N;
          const x = evaluer(nx, t);
          const y = evaluer(ny, t);
          pts.push(Number.isFinite(x) && Number.isFinite(y) ? [x, y] : null);
        }
        out.push({ k: 'chemin', d: relier(pts), ton, epais: true });
        if (e.nom) {
          const t = e.de + (e.a - e.de) * 0.15;
          out.push({ k: 'texte', en: P([evaluer(nx, t), evaluer(ny, t)]), t: e.nom, ton });
        }
        break;
      }
      case 'point': {
        out.push({ k: 'disque', c: P(e.en), r: 3.5, ton });
        if (e.nom) out.push({ k: 'texte', en: [P(e.en)[0] + 6, P(e.en)[1] - 6], t: e.nom, ton });
        break;
      }
      case 'segment':
        out.push({ k: 'chemin', d: `M${P(e.de).join(' ')}L${P(e.a).join(' ')}`, ton, pointille: e.pointille });
        break;
      case 'droite': {
        const [ax, ay] = e.par;
        const [bx, by] = e.vers;
        let d: string;
        if (Math.abs(bx - ax) < 1e-12) d = `M${r1(px(ax))} 0V${hauteur}`;
        else {
          const m = (by - ay) / (bx - ax);
          d = `M${P([x0, ay + m * (x0 - ax)]).join(' ')}L${P([x1, ay + m * (x1 - ax)]).join(' ')}`;
        }
        out.push({ k: 'chemin', d, ton, pointille: e.pointille });
        if (e.nom) out.push({ k: 'texte', en: [P(e.vers)[0] + 6, P(e.vers)[1] - 6], t: e.nom, ton });
        break;
      }
      case 'vecteur': {
        out.push({ k: 'fleche', de: P(e.de), a: P(e.a), ton });
        if (e.nom) {
          const m: Point = [(e.de[0] + e.a[0]) / 2, (e.de[1] + e.a[1]) / 2];
          out.push({ k: 'texte', en: [P(m)[0] + 6, P(m)[1] - 6], t: e.nom, ton });
        }
        break;
      }
      case 'cercle':
        out.push({ k: 'cercle', c: P(e.centre), r: r1((e.rayon / (x1 - x0)) * largeur), ton });
        break;
      case 'polygone':
        out.push({ k: 'chemin', d: e.sommets.map((s, k) => `${k ? 'L' : 'M'}${P(s).join(' ')}`).join('') + 'Z', ton, ferme: true });
        break;
      case 'texte':
        out.push({ k: 'texte', en: P(e.en), t: e.t, ton, ancre: 'middle' });
        break;
      case 'graphe': {
        const ou = new Map(e.sommets.map((s) => [s.id, s.en]));
        for (const a of e.aretes) {
          const p = ou.get(a.de);
          const q = ou.get(a.a);
          if (!p || !q) throw new Error(`arête vers un sommet inconnu : ${a.de} → ${a.a}`);
          const [P1, Q1] = [P(p), P(q)];
          // Raccourcit l'arête pour ne pas recouvrir les sommets (rayon 11 px).
          const L = Math.hypot(Q1[0] - P1[0], Q1[1] - P1[1]) || 1;
          const u: Point = [(Q1[0] - P1[0]) / L, (Q1[1] - P1[1]) / L];
          const de: Point = [r1(P1[0] + 11 * u[0]), r1(P1[1] + 11 * u[1])];
          const vers: Point = [r1(Q1[0] - 11 * u[0]), r1(Q1[1] - 11 * u[1])];
          out.push(a.oriente ? { k: 'fleche', de, a: vers, ton: 'gris' } : { k: 'chemin', d: `M${de.join(' ')}L${vers.join(' ')}`, ton: 'gris' });
          if (a.poids) out.push({ k: 'texte', en: [r1((P1[0] + Q1[0]) / 2 - 7 * u[1]), r1((P1[1] + Q1[1]) / 2 + 7 * u[0])], t: a.poids, ton: 'accent', ancre: 'middle', petit: true });
        }
        for (const s of e.sommets) {
          out.push({ k: 'cercle', c: P(s.en), r: 11, ton: 'principal' });
          out.push({ k: 'texte', en: [P(s.en)[0], P(s.en)[1] + 4.5], t: s.nom ?? s.id, ton: 'principal', ancre: 'middle', petit: true });
        }
        break;
      }
    }
  }
  // Un nom de vecteur « →u » s'affiche « u » surmonté d'une flèche, comme en mathématiques (jamais la flèche à côté).
  const primitives = out.map((p) => (p.k === 'texte' && /^→\S+$/.test(p.t) ? { ...p, t: p.t.slice(1), vecteur: true } : p));
  return { largeur, hauteur, primitives };
}

/** Contrôle d'une figure écrite dans un contenu : renvoie la liste des problèmes (vide si tout va bien). */
export function problemesDeFigure(f: Figure): string[] {
  const p: string[] = [];
  if (!f.description.trim()) p.push('description manquante');
  if (!(f.cadre.x[0] < f.cadre.x[1]) || !(f.cadre.y[0] < f.cadre.y[1])) p.push('cadre invalide');
  if (!f.elements.length) p.push('figure vide');
  if (f.orthonorme) {
    const h = hauteurPour(f, 300);
    if (h > 600 || h < 120) p.push('proportions orthonormées excessives');
  }
  try {
    const t = tracer(f, 320);
    for (const e of t.primitives) if (e.k === 'chemin' && !e.d) p.push('un tracé est vide (courbe hors du cadre ?)');
  } catch (err) {
    p.push((err as Error).message);
  }
  return p;
}

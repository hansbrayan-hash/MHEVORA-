import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { Noeud } from './ast';
import { AXE, mettreEnPage, type Commande, type Rendu } from './layout';
import { depuisAncienneNotation } from './legacy';
import { analyser } from './parse';
import { enParole } from './parole';
import type { Lesson } from '../content/types';

/**
 * Moteur d'écriture mathématique (étape R1) : analyse, mise en page, compatibilité, accessibilité, performances.
 * La mise en page est déterministe (métriques réelles des polices) : on vérifie les positions, pas seulement
 * l'absence d'erreur.
 */

const T = 20; // taille de référence en pixels
const rendu = (tex: string, largeurMax?: number, bloc = true) => mettreEnPage(tex, { taille: T, largeurMax, bloc });
const glyphes = (r: Rendu, c?: string) => r.commandes.filter((x): x is Extract<Commande, { t: 'glyphe' }> => x.t === 'glyphe' && (c === undefined || x.texte === c));
const rects = (r: Rendu) => r.commandes.filter((x): x is Extract<Commande, { t: 'rect' }> => x.t === 'rect');
const traces = (r: Rendu) => r.commandes.filter((x): x is Extract<Commande, { t: 'trace' }> => x.t === 'trace');

function sansErreur(r: Rendu, tex: string) {
  assert.deepEqual(r.erreurs, [], `${tex} : ${r.erreurs.join(', ')}`);
  assert.deepEqual(r.manquants, [], `${tex} : glyphes manquants ${r.manquants.join('')}`);
  for (const c of r.commandes) for (const v of Object.values(c)) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${tex} : valeur non finie`);
  assert.ok(r.largeur > 0 && r.hauteur > 0, `${tex} : boîte vide`);
}

/** Toutes les coordonnées y d'un tracé (en tenant compte de son décalage). */
function ysDuTrace(c: Extract<Commande, { t: 'trace' }>): number[] {
  const nombres = c.d.match(/-?\d*\.?\d+(?:e-?\d+)?/g)!.map(Number);
  // Commandes M/L/Q/C : paires x y. On prend les valeurs d'indice impair.
  return nombres.filter((_, i) => i % 2 === 1).map((y) => y + c.y);
}

/** Expressions représentatives (celles de la page de démonstration et des cas limites). */
const EXEMPLES = [
  String.raw`z = \frac{-b \pm i\sqrt{-\Delta}}{2a}`,
  String.raw`\frac{1}{\sqrt{2}} + \frac{\sqrt{3}}{2} = \frac{\sqrt{2} + \sqrt{6}}{2\sqrt{2}}`,
  String.raw`\frac{1}{1 + \frac{1}{1 + \frac{1}{x}}}`,
  String.raw`\sqrt{1 + \sqrt{1 + \sqrt{x}}} \quad \sqrt[3]{27} = 3`,
  String.raw`\vec{AB} = (x_{B} - x_{A})\,\vec{i} + (y_{B} - y_{A})\,\vec{j}`,
  String.raw`[\vec{u}, \vec{v}, \vec{w}] = (\vec{u} \wedge \vec{v}) \cdot \vec{w}`,
  String.raw`\norm{\vec{u}} = \sqrt{x^{2} + y^{2} + z^{2}}`,
  String.raw`z = r\,e^{i\theta} \qquad (e^{i\theta})^{n} = e^{in\theta}`,
  String.raw`u_{n+1} = \frac{1}{2}u_{n} + 3`,
  String.raw`AB = \abs{z_{B} - z_{A}} \qquad \overline{z + z'} = \bar{z} + \bar{z}'`,
  String.raw`(\vec{AB}, \vec{AC}) = \arg\left(\frac{z_{C} - z_{A}}{z_{B} - z_{A}}\right) \ (2\pi)`,
  String.raw`M = \begin{pmatrix} 1 & 0 & -2 \\ \frac{1}{2} & 3 & 0 \\ 0 & -1 & 4 \end{pmatrix}`,
  String.raw`\det M = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc`,
  String.raw`\begin{cases} x + 2y - z = 1 \\ 2x - y = 0 \\ x + y + z = 6 \end{cases}`,
  String.raw`\begin{cases} x = x_{A} + t\alpha \\ y = y_{A} + t\beta \\ z = z_{A} + t\gamma \end{cases} \quad (t \in \mathbb{R})`,
  String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`,
  String.raw`\lim_{n \to +\infty} \left(1 + \frac{1}{n}\right)^{n} = e`,
  String.raw`\int_{0}^{\pi} \sin x \, dx = \left[-\cos x\right]_{0}^{\pi} = 2`,
  String.raw`\int_{a}^{b} u\,v'\,dx = \left[u\,v\right]_{a}^{b} - \int_{a}^{b} u'\,v\,dx`,
  String.raw`\sum_{k=0}^{n} k = \frac{n(n+1)}{2}`,
  String.raw`\sum_{k=0}^{n} q^{k} = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1)`,
  String.raw`(a + b)^{5} = a^{5} + 5a^{4}b + 10a^{3}b^{2} + 10a^{2}b^{3} + 5ab^{4} + b^{5}`,
  String.raw`\cos^{3}x = \frac{(e^{ix} + e^{-ix})^{3}}{8} = \frac{e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}}{8} = \frac{\cos 3x + 3\cos x}{4}`,
  String.raw`d(M, \mathcal{P}) = \frac{\abs{a x_{0} + b y_{0} + c z_{0} + d}}{\sqrt{a^{2} + b^{2} + c^{2}}}`,
  String.raw`\vec{u} \wedge \vec{v} = \begin{pmatrix} y z' - z y' \\ z x' - x z' \\ x y' - y x' \end{pmatrix}`,
  String.raw`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{R} \subset \mathbb{C} \quad \forall x \in \mathbb{R},\ \exists n \in \mathbb{N} \quad \emptyset \quad \infty`,
  String.raw`\alpha\ \beta\ \gamma\ \delta\ \theta\ \lambda\ \pi\ \omega\ \Delta\ \Omega \quad a \leq b \neq c \approx d \quad P \Rightarrow Q \iff R \quad (D) \parallel (D') \perp (P)`,
  String.raw`f : x \mapsto \frac{e^{x}}{1 + e^{x}} \qquad f'(x) = \frac{e^{x}}{(1 + e^{x})^{2}}`,
  String.raw`\left\{ z \in \mathbb{C} \;:\; \abs{z - 1} = \abs{z + i} \right\}`,
  String.raw`\hat{A} + \tilde{x} + \dot{y} + \widehat{ABC}`,
];

test('chaque exemple représentatif s’analyse et se met en page sans erreur ni glyphe manquant', () => {
  for (const tex of EXEMPLES) sansErreur(rendu(tex), tex);
});

test('analyse : les constructions donnent les bons nœuds', () => {
  const premier = (tex: string) => {
    const a = analyser(tex);
    assert.deepEqual(a.erreurs, [], tex);
    return a.arbre.k === 'row' ? a.arbre.items[0] : a.arbre;
  };
  assert.equal(premier(String.raw`\frac{a}{b}`).k, 'frac');
  assert.equal(premier(String.raw`\sqrt[3]{x}`).k, 'sqrt');
  const v = premier(String.raw`\vec{AB}`) as Extract<Noeud, { k: 'accent' }>;
  assert.equal(v.type, 'vec');
  assert.equal((premier('x_{A}^{2}') as Extract<Noeud, { k: 'scripts' }>).sub?.k, 'sym');
  assert.equal(premier(String.raw`\abs{z}`).k, 'delim');
  assert.equal(premier(String.raw`\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}`).k, 'tableau');
  const m = premier(String.raw`\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}`) as Extract<Noeud, { k: 'tableau' }>;
  assert.equal(m.lignes.length, 2);
  assert.equal(m.lignes[0].length, 2);
  // « \\ » final avant \end n'ajoute pas de ligne vide.
  assert.equal((premier(String.raw`\begin{cases} a \\ b \\ \end{cases}`) as Extract<Noeud, { k: 'tableau' }>).lignes.length, 2);
  // Nombres décimaux à la française : « 3,5 » est un seul nombre.
  assert.deepEqual(premier('3,5'), { k: 'sym', t: '3,5', cls: 'ord', police: 'rm' });
  // Variables en italique, chiffres et noms de fonctions en romain, majuscules grecques droites.
  assert.equal((premier('x') as { police: string }).police, 'it');
  assert.equal((premier(String.raw`\theta`) as { police: string }).police, 'it');
  assert.equal((premier(String.raw`\Delta`) as { police: string }).police, 'rm');
  assert.equal(premier(String.raw`\cos`).k, 'opname');
  // Le tiret « - » devient le vrai signe moins.
  assert.equal((premier('-') as { t: string }).t, '−');
});

test('analyse : une notation erronée ne lève jamais d’exception et l’erreur est signalée', () => {
  for (const tex of [String.raw`\frac{1}{`, String.raw`\inconnue{x}`, '}', String.raw`\left( x`, String.raw`\begin{pmatrix} 1 & 2`, '^', '_{', String.raw`\sqrt[`, String.raw`\end{cases}`, String.raw`\right)`]) {
    const a = analyser(tex);
    assert.ok(a.erreurs.length > 0, `${tex} devrait signaler une erreur`);
    const r = rendu(tex);
    assert.ok(r.commandes.every((c) => Object.values(c).every((v) => typeof v !== 'number' || Number.isFinite(v))), tex);
  }
  // Commande inconnue affichée en couleur d'erreur.
  assert.ok(glyphes(rendu(String.raw`\inconnue`)).every((g) => g.erreur));
  // Chaînes aléatoires : aucune exception, aucune valeur non finie.
  const alphabet = ['\\frac', '\\sqrt', '{', '}', '[', ']', '^', '_', '&', '\\\\', '\\left(', '\\right)', '\\begin{pmatrix}', '\\end{pmatrix}', 'x', '1', '+', '=', '\\vec', '\\int', '\\lim', ' ', '|', '\\abs'];
  let graine = 7;
  const hasard = () => ((graine = (graine * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = 0; i < 400; i++) {
    const tex = Array.from({ length: 1 + Math.floor(hasard() * 14) }, () => alphabet[Math.floor(hasard() * alphabet.length)]).join('');
    const r = mettreEnPage(tex, { taille: T, largeurMax: 300 });
    assert.ok(r.commandes.every((c) => Object.values(c).every((v) => typeof v !== 'number' || Number.isFinite(v))), tex);
  }
});

test('vecteur : la flèche est AU-DESSUS du nom et couvre toute sa largeur', () => {
  const r = rendu(String.raw`\vec{AB}`);
  const lettres = glyphes(r);
  assert.equal(lettres.map((g) => g.texte).join(''), 'AB');
  const [tige, pointe] = traces(r);
  const hautLettres = Math.min(...lettres.map((g) => g.y)) - 0.728 * T; // hauteur des capitales d'Inter
  assert.ok(Math.max(...ysDuTrace(tige)) < hautLettres, 'la flèche doit être au-dessus des lettres');
  const xs = tige.d.match(/-?\d*\.?\d+/g)!.map(Number).filter((_, i) => i % 2 === 0).map((x) => x + tige.x);
  const debutA = lettres[0].x;
  const finB = lettres[1].x + 0.69 * T * 0.9;
  assert.ok(Math.min(...xs) <= debutA + 0.15 * T && Math.max(...xs) + 0.17 * T * 0.6 >= finB, 'la flèche couvre « AB »');
  assert.ok(pointe.plein, 'la pointe est pleine');
  // Aucun glyphe « → » n'est utilisé : la flèche est dessinée.
  assert.equal(glyphes(r, '→').length, 0);
});

test('fraction : numérateur au-dessus du filet, dénominateur au-dessous, filet sur l’axe', () => {
  const r = rendu(String.raw`\frac{a}{b}`);
  const [filet] = rects(r);
  const a = glyphes(r, 'a')[0];
  const b = glyphes(r, 'b')[0];
  assert.ok(a.y < filet.y, 'numérateur au-dessus');
  assert.ok(b.y - 0.75 * b.taille > filet.y + filet.h - 0.01, 'dénominateur au-dessous');
  // Filet centré sur l'axe mathématique de la ligne de base.
  const base = r.ascendante;
  assert.ok(Math.abs(filet.y + filet.h / 2 - (base - AXE * T)) < 0.5);
  // Fractions imbriquées : chaque niveau est plus petit ou égal.
  const imb = rendu(String.raw`\frac{1}{1 + \frac{1}{x}}`);
  const tailles = glyphes(imb, '1').map((g) => g.taille);
  assert.ok(Math.min(...tailles) < Math.max(...tailles));
});

test('racine : le radical couvre la hauteur du contenu et le filet passe au-dessus', () => {
  for (const tex of [String.raw`\sqrt{x}`, String.raw`\sqrt{\frac{a}{b}}`, String.raw`\sqrt{1 + \sqrt{x}}`]) {
    const r = rendu(tex);
    const ys = traces(r).flatMap(ysDuTrace);
    const g = glyphes(r);
    const hautContenu = Math.min(...g.map((x) => x.y - 0.73 * x.taille));
    const basContenu = Math.max(...g.map((x) => x.y));
    assert.ok(Math.min(...ys) < hautContenu, `${tex} : filet au-dessus`);
    assert.ok(Math.max(...ys) >= basContenu - 0.5, `${tex} : le radical descend jusqu'à la ligne de base`);
  }
});

test('indices et exposants : exposant plus haut et plus petit, indice plus bas', () => {
  const r = rendu('x_{A}^{2}');
  const x = glyphes(r, 'x')[0];
  const a = glyphes(r, 'A')[0];
  const deux = glyphes(r, '2')[0];
  assert.ok(deux.y < x.y && a.y > x.y);
  assert.ok(deux.taille < x.taille && a.taille < x.taille);
  // Exposants Unicode de l'ancienne notation : même résultat que la notation explicite.
  const u = rendu('uₙ²');
  const v = rendu('u_{n}^{2}');
  assert.deepEqual(u.commandes, v.commandes);
});

test('délimiteurs extensibles : des parenthèses autour d’une fraction sont plus hautes que la fraction', () => {
  const r = rendu(String.raw`\left(\frac{a}{b}\right)`);
  const ys = traces(r).flatMap(ysDuTrace);
  const g = glyphes(r);
  const hautFraction = Math.min(...g.map((x) => x.y - 0.546 * x.taille));
  const basFraction = Math.max(...g.map((x) => x.y));
  assert.ok(Math.min(...ys) <= hautFraction && Math.max(...ys) >= basFraction);
  // Sans contenu haut : glyphes ordinaires, aucun tracé.
  assert.equal(traces(rendu(String.raw`\left(x\right)`)).length, 0);
});

test('matrice : les colonnes sont alignées et les lignes ordonnées', () => {
  const r = rendu(String.raw`\begin{pmatrix} 1 & 20 \\ 300 & 4 \end{pmatrix}`);
  const un = glyphes(r, '1')[0];
  const trois = glyphes(r, '300')[0] ?? glyphes(r).find((g) => g.texte === '3')!;
  const centreCol1 = [un.x + 0.3 * T, trois.x + 0.9 * T];
  assert.ok(un.y < trois.y, 'première ligne au-dessus');
  // Colonne centrée : le centre de « 1 » et celui de « 300 » coïncident (à la chasse près).
  assert.ok(Math.abs(centreCol1[0] - centreCol1[1]) < 0.35 * T);
  // La matrice est centrée sur l'axe.
  const ys = traces(r).flatMap(ysDuTrace);
  const milieu = (Math.min(...ys) + Math.max(...ys)) / 2;
  assert.ok(Math.abs(milieu - (r.ascendante - AXE * T)) < 0.5);
});

test('système : accolade à gauche, équations alignées à gauche', () => {
  const r = rendu(String.raw`\begin{cases} x + 2y = 1 \\ x - y = 0 \end{cases}`);
  const xs = glyphes(r, 'x').map((g) => g.x);
  assert.equal(xs.length, 2);
  assert.ok(Math.abs(xs[0] - xs[1]) < 0.01, 'les deux équations commencent au même endroit');
  assert.ok(traces(r).length >= 1, 'accolade dessinée');
});

test('limite, somme : bornes sous l’opérateur en bloc, à côté dans le texte', () => {
  const r = rendu(String.raw`\lim_{x \to 0} f(x)`);
  const l = glyphes(r, 'l')[0];
  const fleche = glyphes(r, '→')[0];
  assert.ok(fleche.y > l.y, 'x → 0 sous « lim »');
  const s = rendu(String.raw`\sum_{k=0}^{n} k`);
  const sigma = glyphes(s, '∑')[0];
  const n = glyphes(s, 'n')[0];
  const k0 = glyphes(s, 'k')[0];
  assert.ok(n.y < sigma.y - 0.6 * sigma.taille * 0.7 && k0.y > sigma.y, 'n au-dessus, k = 0 au-dessous');
  const enLigne = rendu(String.raw`\sum_{k=0}^{n} k`, undefined, false);
  const sigmaL = glyphes(enLigne, '∑')[0];
  assert.ok(glyphes(enLigne, 'n')[0].x > sigmaL.x, 'en ligne : bornes à droite');
});

test('intégrale : borne supérieure en haut à droite, borne inférieure en bas', () => {
  const r = rendu(String.raw`\int_{0}^{\pi} f(x)\,dx`);
  const integrale = glyphes(r, '∫')[0];
  const pi = glyphes(r, 'π')[0];
  const zero = glyphes(r, '0')[0];
  assert.ok(pi.y < zero.y && pi.x > integrale.x && zero.x > integrale.x);
  assert.ok(integrale.taille > T, 'signe agrandi en bloc');
  // Phase I : la borne supérieure ne touche plus le crochet haut du signe (elle était trop près, à 320 et 360 px) :
  // elle est nettement plus à droite que la borne inférieure, en bloc comme en ligne.
  assert.ok(pi.x - zero.x >= 0.28 * integrale.taille, `borne supérieure trop près du crochet (${(pi.x - zero.x) / integrale.taille})`);
  const l = rendu(String.raw`\int_{a}^{b} f`, undefined, false);
  const il = glyphes(l, '∫')[0];
  assert.ok(glyphes(l, 'b')[0].x - glyphes(l, 'a')[0].x >= 0.28 * il.taille, 'en ligne : même dégagement');
});

test('formule longue sur 360 px : coupée avant un opérateur, aucune ligne ne dépasse', () => {
  const largeur = 360 - 2 * 16 - 2 * Math.ceil(18 * 0.12);
  for (const tex of [EXEMPLES[21], EXEMPLES[22], EXEMPLES[23]]) {
    const r = mettreEnPage(tex, { taille: 18, largeurMax: largeur });
    assert.ok(r.largeur <= largeur + 0.5, `${tex} : ${r.largeur.toFixed(1)} > ${largeur}`);
    assert.ok(!r.debordement);
    assert.ok(r.echelle >= 0.7);
  }
  assert.ok(mettreEnPage(EXEMPLES[21], { taille: 18, largeurMax: largeur }).lignes >= 2, 'le binôme est coupé');
  // Une formule courte n'est ni coupée ni réduite.
  const court = mettreEnPage('a + b = c', { taille: 18, largeurMax: largeur });
  assert.equal(court.lignes, 1);
  assert.equal(court.echelle, 1);
  // Saut de ligne imposé.
  assert.equal(rendu(String.raw`a = 1 \\ b = 2`).lignes, 2);
});

test('déterminisme : la même expression donne exactement le même dessin', () => {
  for (const tex of EXEMPLES) assert.deepEqual(rendu(tex, 328), rendu(tex, 328));
});

// ——— Compatibilité avec les cours existants ———

function lecons(): Lesson[] {
  const dir = path.join(__dirname, '..', 'content', 'lessons');
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return fs.readdirSync(dir).flatMap((f) => Object.values(require(path.join(dir, f))) as Lesson[]);
}

test('compatibilité : les 151 formules des cours passent dans le moteur (conversion automatique, cours intacts)', () => {
  let n = 0;
  for (const l of lecons()) {
    for (const b of l.blocks) {
      const f = b.type === 'formula' ? b.formula : b.type === 'property' ? b.formula : undefined;
      if (!f) continue;
      n++;
      const tex = depuisAncienneNotation(f);
      const r = mettreEnPage(tex, { taille: 18, largeurMax: 324 });
      sansErreur(r, `${l.id} : ${f} → ${tex}`);
      assert.ok(!r.debordement, `${l.id} : ${f} déborde à 360 px`);
    }
  }
  assert.ok(n >= 150, `seulement ${n} formules trouvées`);
});

test('compatibilité : conversion de l’ancienne écriture', () => {
  assert.equal(depuisAncienneNotation('→AB'), String.raw`\vec{AB}`);
  assert.equal(depuisAncienneNotation('‖→u‖'), String.raw`‖\vec{u}‖`);
  // La flèche-relation (avec espaces) reste une relation.
  assert.equal(depuisAncienneNotation('sin x / x → 1'), String.raw`\sin x / x → 1`);
  assert.equal(depuisAncienneNotation('e^(i(θ + θ′))'), 'e^{i(θ + θ′)}');
  assert.equal(depuisAncienneNotation('√(a² + b²)'), String.raw`\sqrt{a² + b²}`);
  assert.equal(depuisAncienneNotation('√3'), String.raw`\sqrt{3}`);
  assert.equal(depuisAncienneNotation('S = { 1 ; 2 }'), String.raw`S = \{ 1 ; 2 \}`);
  assert.ok(depuisAncienneNotation('Translation de vecteur d’affixe b : z′ = z + b').startsWith(String.raw`\text{Translation de vecteur d’affixe b }`));
  assert.equal(depuisAncienneNotation('a\nb'), String.raw`a \\ b`);
  // L'ancienne notation des cours n'est pas modifiée par la conversion (fonction pure).
  const avant = JSON.stringify(lecons());
  for (const l of lecons()) for (const b of l.blocks) if (b.type === 'formula') depuisAncienneNotation(b.formula);
  assert.equal(JSON.stringify(lecons()), avant);
});

test('accessibilité : chaque formule a une lecture en français', () => {
  const lire = (tex: string) => enParole(analyser(tex).arbre);
  assert.equal(lire(String.raw`\vec{AB}`), 'vecteur A B');
  assert.match(lire(String.raw`\frac{a}{b}`), /fraction a sur b/);
  assert.match(lire('x^{2}'), /x au carré/);
  assert.match(lire(String.raw`\lim_{x \to 0} f(x)`), /^limite quand x tend vers 0 de/);
  assert.match(lire(String.raw`\int_{0}^{1} f`), /intégrale de 0 à 1 de/);
  assert.match(lire(String.raw`\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}`), /matrice de 2 lignes et 2 colonnes/);
  for (const tex of EXEMPLES) assert.ok(lire(tex).length > 0, tex);
});

test('performances : 1 000 mises en page en moins de 2 secondes (téléphone d’entrée de gamme ≈ 5 × plus lent)', () => {
  const debut = performance.now();
  for (let i = 0; i < 1000; i++) mettreEnPage(EXEMPLES[i % EXEMPLES.length], { taille: 18, largeurMax: 324 });
  const duree = performance.now() - debut;
  assert.ok(duree < 2000, `${duree.toFixed(0)} ms`);
});

test('signe dollar littéral « \\$ » (références de tableur) : jamais pris pour une formule', async () => {
  const { protegerDollars, sansEchappement } = await import('./dollar');
  assert.equal(sansEchappement('=B2*(1+\\$E\\$1)'), '=B2*(1+$E$1)');
  assert.equal((protegerDollars('\\$A\\$1 et $x^2$').match(/\$/g) ?? []).length, 2);
});

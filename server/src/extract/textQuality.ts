/**
 * Mesures de qualité d'un texte extrait et préservation des formules.
 * Fonctions pures : testées sans outil externe.
 */

/** Lisibilité 0 → 1 : proportion de lettres et présence de vrais mots (même formule que le lecteur intégré). */
/** Points de conduite (sommaires), traits de soulignement et cadres : ignorés dans les mesures. */
const stripLeaders = (t: string) => t.replace(/[.·…_\-–—=*]{4,}/g, ' ').replace(/[│┃|+]{2,}/g, ' ');

export function readability(text: string): number {
  const sample = stripLeaders(text.slice(0, 20000));
  if (!sample.trim()) return 0;
  const compact = sample.replace(/\s+/g, ' ');
  const letters = (compact.match(/[A-Za-zÀ-ÿ]/g) ?? []).length;
  const words = (compact.match(/\b[a-zà-ÿ]{2,}\b/gi) ?? []).length;
  // Mots français / anglais fréquents : un texte « lisible » mal encodé (lettres aléatoires) n'en contient pas.
  const common = (compact.match(/\b(le|la|les|de|des|du|et|en|un|une|est|que|pour|dans|sur|par|on|the|and|of|to|is|in)\b/gi) ?? []).length;
  const base = Math.min(1, (letters / compact.length) * 1.2 * Math.min(1, words / 50));
  const vocab = words ? Math.min(1, (common / words) * 6) : 0;
  return Math.round(base * (0.55 + 0.45 * vocab) * 100) / 100;
}

/**
 * Lisibilité d'une page, sans pénaliser les pages courtes (titre, sommaire) :
 * part de « vrais mots » (contenant une voyelle) parmi les suites de caractères.
 */
export function pageLegibility(text: string): number {
  const t = stripLeaders(text);
  const tokens = t.split(/\s+/).filter((w) => w.length >= 2);
  if (!tokens.length) return 0;
  const words = (t.match(/\b[a-zà-ÿ]{2,}\b/gi) ?? []).length;
  // Page de prose : mesure globale. Page de calculs : on compte aussi les expressions mathématiques.
  if (words >= 50 && countFormulaLines(text) < 5) return readability(text);
  const valid = tokens.filter((w) => isWordToken(w) || isMathToken(w)).length;
  return Math.round((valid / tokens.length) * 100) / 100;
}

const isWordToken = (w: string) => /^[«"(\[]?[A-Za-zÀ-ÿ'’-]{2,}[»".,;:!?)\]]*$/.test(w) && /[aeiouyàâéèêëîïôöùûüAEIOUYÀÂÉÈÊËÎÏÔÖÙÛÜ]/.test(w);
/** Expression mathématique : chiffres, lettres isolées, opérateurs et symboles usuels, sans caractères parasites. */
const isMathToken = (w: string) =>
  /^[0-9A-Za-zÀ-ÿ.,;:()[\]{}+\-−×÷=<>≤≥≠≈±/^²³⁴ⁿ√∫∑∏∞πλαβγδθωΔΩ′'’ℕℤℚℝℂ∈∉⊂∪∩∅→⇒⇔°%!|]+$/.test(w) && /[0-9=+\-−×÷<>≤≥≠√∫∑∞π()²³]/.test(w);

/** Ligatures et caractères de présentation remplacés ; les symboles mathématiques sont conservés tels quels. */
const LIGATURES: Record<string, string> = { 'ﬀ': 'ff', 'ﬁ': 'fi', 'ﬂ': 'fl', 'ﬃ': 'ffi', 'ﬄ': 'ffl', 'ﬅ': 'st', 'ﬆ': 'st', '­': '', '​': '', '﻿': '' };

/** Symboles de polices « Symbol » ou mal convertis, ramenés à leur caractère Unicode mathématique. */
const MATH_FIXES: [RegExp, string][] = [
  [//g, '×'], [//g, '÷'], [//g, '−'], [//g, '≤'], [//g, '≥'], [//g, '≠'], [//g, '≈'],
  [//g, '∞'], [//g, '√'], [//g, '∫'], [//g, '∑'], [//g, 'π'], [//g, 'α'], [//g, 'β'],
  [//g, 'λ'], [//g, 'δ'], [//g, 'Δ'], [//g, 'ω'], [//g, 'Ω'], [//g, '∈'], [//g, '→'],
  [//g, '⇒'], [//g, '⇔'], [//g, '°'], [//g, '′'], [//g, '∅'], [//g, '∩'], [//g, '∪'],
];

/** Filigranes d'applications de numérisation : ne comptent pas comme du contenu. */
const WATERMARKS = /^\s*(scanned (by|with) camscanner|camscanner|scanné avec camscanner|created by pdfescape.*|powered by tcpdf.*)\s*$/gim;

/**
 * Lettres et chiffres « mathématiques » Unicode (𝒏, 𝟐, ℝ…) ramenés à leur forme simple pour la recherche et le classement.
 * ℕ ℤ ℚ ℝ ℂ sont conservés : ce sont des notations d'ensembles.
 */
export function plainMathAlphanumerics(text: string): string {
  return text.replace(/[\u{1D400}-\u{1D7FF}]/gu, (c) => c.normalize('NFKC'));
}

export function cleanText(text: string): string {
  let t = plainMathAlphanumerics(text).replace(WATERMARKS, '').replace(/[ﬀ-ﬆ­​﻿]/g, (c) => LIGATURES[c] ?? c);
  for (const [re, s] of MATH_FIXES) t = t.replace(re, s);
  // Autres caractères de la zone privée : illisibles, on les marque plutôt que de les perdre en silence.
  t = t.replace(/[-]/g, '□');
  return t.replace(/[ \t]+$/gm, '').replace(/\n{4,}/g, '\n\n\n');
}

const MATH_SYMBOLS = /[=+−×÷√∫∑∏∞≤≥≠≈±→⇒⇔∈∉⊂∪∩∅πλαβγδθωΔΩ′²³⁴ⁿ₀₁₂ⁱ^|]/g;

/** Une ligne « formule » : forte densité de symboles et d'opérateurs, peu de mots. */
export function isFormulaLine(line: string): boolean {
  const t = line.trim();
  if (t.length < 3 || t.length > 160) return false;
  const symbols = (t.match(MATH_SYMBOLS) ?? []).length;
  if (!symbols) return false;
  const words = (t.match(/\b[a-zà-ÿ]{4,}\b/gi) ?? []).length;
  const ops = (t.match(/[=<>]|\b(lim|ln|log|exp|sin|cos|tan|dx|dt)\b/g) ?? []).length;
  return symbols + ops >= 2 && words <= 3;
}

export function countFormulaLines(text: string): number {
  return text.split('\n').filter(isFormulaLine).length;
}

/** Page vide ou quasi vide (pied de page seul, numéro…). */
export function isBlankText(text: string): boolean {
  return text.replace(/\s+/g, '').replace(/^\d+$/, '').length < 15;
}

export interface CompletenessIssue {
  code: 'missing_pages' | 'exercise_gap' | 'continuation_missing' | 'points_incomplete';
  message: string;
}

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Indices d'un document incomplet, déduits de son propre contenu :
 * numérotation « page X sur Y » supérieure au nombre de pages, exercices sautés, « tournez la page » en dernière page,
 * barème annoncé sur 20 mais total des points inférieur.
 */
export function completenessIssues(pageTexts: string[]): CompletenessIssue[] {
  const issues: CompletenessIssue[] = [];
  const all = norm(pageTexts.join('\n'));
  const pages = pageTexts.length;

  let declared = 0;
  for (const m of all.matchAll(/\bpages?\s*(\d{1,2})\s*(?:\/|sur|of)\s*(\d{1,2})\b/g)) {
    const [x, y] = [Number(m[1]), Number(m[2])];
    if (x >= 1 && x <= y && y <= 60) declared = Math.max(declared, y);
  }
  if (declared > pages) issues.push({ code: 'missing_pages', message: `Le document annonce ${declared} pages mais n’en contient que ${pages}.` });

  const nums = [...all.matchAll(/\bexercice\s*(?:n\s*[°o]?\s*)?(\d{1,2})\b/g)].map((m) => Number(m[1])).filter((n) => n >= 1 && n <= 12);
  if (nums.length >= 2) {
    const set = new Set(nums);
    const max = Math.max(...nums);
    const gaps = Array.from({ length: max }, (_, i) => i + 1).filter((n) => !set.has(n));
    if (gaps.length && gaps.length <= 3) issues.push({ code: 'exercise_gap', message: `Exercice(s) ${gaps.join(', ')} absent(s) alors que l’exercice ${max} est présent : pages manquantes ?` });
  }

  const last = norm(pageTexts[pages - 1] ?? '');
  if (/tournez la page|voir au verso|suite au verso|t\.?s\.?v\.?p|\.\.\.\/\.\.\./.test(last.slice(-400))) issues.push({ code: 'continuation_missing', message: 'La dernière page annonce une suite (« tournez la page ») qui est absente.' });

  if (/\/\s*20\b|sur\s*20\b/.test(all)) {
    const pts = [...all.matchAll(/\(\s*(\d{1,2}(?:[.,]\d{1,2})?)\s*(?:pts?|points?)\s*\)/g)].map((m) => Number(m[1].replace(',', '.')));
    const total = pts.reduce((a, b) => a + b, 0);
    if (pts.length >= 2 && total > 0 && total < 20 && total >= 4) issues.push({ code: 'points_incomplete', message: `Barème lu : ${total} points sur 20 annoncés (partie manquante ou barème partiel).` });
  }
  return issues;
}

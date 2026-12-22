import type { Noeud } from './ast';

/**
 * Lecture à voix haute d'une expression (accessibilité : TalkBack, VoiceOver). Le rendu SVG n'est pas lisible par un
 * lecteur d'écran ; cette phrase française le remplace.
 */

const NOMS: Record<string, string> = {
  '+': 'plus', '−': 'moins', '±': 'plus ou moins', '×': 'fois', '·': 'scalaire', '÷': 'divisé par', '∧': 'vectoriel',
  '=': 'égale', '≠': 'différent de', '<': 'inférieur à', '>': 'supérieur à', '≤': 'inférieur ou égal à', '≥': 'supérieur ou égal à',
  '≈': 'environ égal à', '≡': 'congru à', '→': 'tend vers', '⇒': 'implique', '⇔': 'équivaut à', '∈': 'appartient à',
  '∉': 'n’appartient pas à', '⊂': 'inclus dans', '⊥': 'orthogonal à', '∥': 'parallèle à', '∞': 'l’infini', 'ℝ': 'R', 'ℂ': 'C',
  'ℕ': 'N', 'ℤ': 'Z', 'ℚ': 'Q', 'π': 'pi', 'θ': 'thêta', 'α': 'alpha', 'β': 'bêta', 'γ': 'gamma', 'δ': 'delta', 'Δ': 'delta',
  'λ': 'lambda', 'μ': 'mu', 'σ': 'sigma', 'ω': 'oméga', 'Ω': 'oméga', 'φ': 'phi', 'ϕ': 'phi', 'ε': 'epsilon', '′': 'prime',
  '(': '', ')': '', ',': ',', ';': ';', ':': 'tel que', '∂': 'd rond', '∅': 'ensemble vide',
};
const OPERATEURS: Record<string, string> = { '∑': 'somme', '∏': 'produit', '∫': 'intégrale', '∬': 'intégrale double', '∮': 'intégrale curviligne' };

function exposant(n: Noeud): string {
  const t = enParole(n);
  if (t === '2') return 'au carré';
  if (t === '3') return 'au cube';
  return `puissance ${t}`;
}

export function enParole(n: Noeud): string {
  switch (n.k) {
    case 'sym':
      return NOMS[n.t] ?? n.t;
    case 'text':
      return n.t.trim();
    case 'error':
      return n.t;
    case 'space':
    case 'newline':
      return '';
    case 'row':
      return n.items.map(enParole).filter(Boolean).join(' ');
    case 'frac':
      if (n.sansBarre) return `${enParole(n.den)} parmi ${enParole(n.num)}`;
      return `fraction ${enParole(n.num)} sur ${enParole(n.den)}, fin de fraction`;
    case 'sqrt':
      return n.indice ? `racine ${enParole(n.indice)}-ième de ${enParole(n.corps)}` : `racine carrée de ${enParole(n.corps)}`;
    case 'accent':
      return n.type === 'vec' ? `vecteur ${enParole(n.corps)}` : n.type === 'bar' ? `${enParole(n.corps)} barre` : enParole(n.corps);
    case 'delim':
      if (n.gauche === '|' && n.droite === '|') return `valeur absolue de ${enParole(n.corps)}`;
      if (n.gauche === '‖') return `norme de ${enParole(n.corps)}`;
      if (n.corps.k === 'frac' && n.corps.sansBarre) return enParole(n.corps);
      return `parenthèse ${enParole(n.corps)} fin de parenthèse`;
    case 'bigop':
      return OPERATEURS[n.t] ?? n.t;
    case 'opname':
      return n.t === 'lim' ? 'limite' : n.t;
    case 'scripts': {
      const base = n.base;
      if (base.k === 'bigop' && (n.sub || n.sup)) {
        const de = n.sub ? enParole(n.sub) : '';
        const a = n.sup ? enParole(n.sup) : '';
        return base.t === '∑' || base.t === '∏'
          ? `${OPERATEURS[base.t]} pour ${de} jusqu’à ${a} de`
          : `${OPERATEURS[base.t] ?? base.t} de ${de} à ${a} de`;
      }
      if (base.k === 'opname' && base.t === 'lim' && n.sub) return `limite quand ${enParole(n.sub)} de`;
      let t = enParole(base);
      if (n.sub) t += ` indice ${enParole(n.sub)}`;
      if (n.sup) t += ` ${exposant(n.sup)}`;
      return t;
    }
    case 'tableau': {
      if (n.env === 'cases' || n.env === 'aligned') return `système de ${n.lignes.length} équations : ${n.lignes.map((l) => l.map(enParole).join(' ')).join(' ; ')}`;
      return `matrice de ${n.lignes.length} lignes et ${Math.max(...n.lignes.map((l) => l.length))} colonnes : ${n.lignes.map((l) => l.map(enParole).join(', ')).join(' ; ')}`;
    }
  }
}

/**
 * Compatibilité progressive : convertit l'ancienne écriture des cours (texte Unicode simple, « →AB », « z_A »,
 * « e^(iθ) », « √(a² + b²) », phrases en français…) vers la notation du moteur.
 *
 * Cette conversion ne modifie AUCUN cours : elle sert (1) à vérifier que toutes les formules existantes passent dans
 * le moteur, (2) plus tard, à proposer une conversion relue et validée cours par cours. L'ancienne notation reste
 * valable et affichable telle quelle par l'ancien composant.
 */

const FONCTIONS = new Set(['cos', 'sin', 'tan', 'ln', 'log', 'exp', 'arg', 'det', 'dim', 'lim', 'max', 'min', 'sup', 'inf', 'Ker', 'Im', 'Re', 'ch', 'sh', 'th', 'card', 'pgcd', 'ppcm', 'mod']);
const MOTS_COURTS = new Set(['de', 'du', 'si', 'et', 'la', 'le', 'un', 'en', 'ou', 'au', 'on', 'il', 'ne', 'sa', 'se', 'ce', 'à']);
const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿŒœ';

/** Remplace « ouvrant(…) » par « remplacement{…} » en respectant les parenthèses imbriquées. */
function parenthesesVersAccolades(s: string, ouvrant: string, remplacement: string): string {
  let out = '';
  let i = 0;
  while (i < s.length) {
    if (s.startsWith(ouvrant, i)) {
      let p = 0;
      let j = i + ouvrant.length - 1; // position de « ( »
      for (; j < s.length; j++) {
        if (s[j] === '(') p++;
        else if (s[j] === ')') {
          p--;
          if (p === 0) break;
        }
      }
      if (j >= s.length) {
        out += s.slice(i);
        break;
      }
      const interieur = s.slice(i + ouvrant.length, j);
      out += `${remplacement}{${parenthesesVersAccolades(interieur, ouvrant, remplacement)}}`;
      i = j + 1;
    } else out += s[i++];
  }
  return out;
}

function estMotFrancais(m: string): boolean {
  if (FONCTIONS.has(m)) return false;
  if (/[À-ÖØ-öø-ÿŒœ’']/.test(m)) return true;
  if (m.length >= 3) return /[a-z]/.test(m) && !/^[a-z]?[A-Z]+$/.test(m);
  return MOTS_COURTS.has(m);
}

export function depuisAncienneNotation(ancienne: string): string {
  let s = ancienne;
  // 1. Accolades littérales (ensembles « { 1 ; 2 } ») et barres obliques inverses éventuelles.
  s = s.replace(/\\/g, '\\backslash ').replace(/[{}]/g, (c) => `\\${c}`);
  s = parenthesesVersAccolades(s, 'conj(', '\\conj');
  // 2. Phrases et mots français → \text{…} (espaces compris), noms de fonctions → commandes.
  const mot = `[${LETTRE}][${LETTRE}’']*`;
  s = s.replace(new RegExp(`(?<![\\\\${LETTRE}])${mot}(?:[ \\u00a0]+${mot})*[ \\u00a0]?`, 'g'), (bloc, decalage: number, tout: string) => {
    const mots = bloc.trim().split(/[ \u00a0]+/);
    if (!mots.some(estMotFrancais)) {
      // Pas de français : seulement des variables et des noms de fonctions (« sin x »).
      return bloc.replace(new RegExp(`[${LETTRE}]+`, 'g'), (m) => (FONCTIONS.has(m) ? (m === 'pgcd' || m === 'ppcm' ? `\\operatorname{${m}}` : `\\${m}`) : m));
    }
    // Le bloc contient du français : on garde les espaces autour pour la lisibilité.
    const avant = decalage > 0 && /\s/.test(tout[decalage - 1]) ? ' ' : '';
    return `\\text{${avant}${bloc}}`;
  });
  // 3. Vecteurs : « →AB », « →u », « →0 », « →n′ » (flèche collée au nom ; « x → 0 » reste une relation).
  s = s.replace(/→([A-Z]{1,3}[′']?|[a-z][′']?|0)(?![A-Za-z])/g, (_, nom: string) => `\\vec{${nom}}`);
  // 4. Exposants et racines avec parenthèses.
  s = parenthesesVersAccolades(s, '^(', '^');
  s = parenthesesVersAccolades(s, '√(', '\\sqrt');
  s = s.replace(/√([0-9]+(?:,[0-9]+)?|[A-Za-zα-ωΔ])/g, '\\sqrt{$1}');
  // 5. Indices de plusieurs caractères : « x_classe » → « x_{classe} ».
  s = s.replace(/_([A-Za-z0-9]{2,})/g, '_{$1}');
  // 6. Lignes.
  s = s.replace(/\n/g, ' \\\\ ');
  return s;
}

/**
 * Rythme de lecture : chaque texte reste à l'écran assez longtemps pour être lu
 * (réglable : LECT_MOTS mots/s + LECT_MARGE s). Seuls ces moments sont ralentis ; le reste garde sa vitesse.
 * La vitesse est constante par morceau, pour que le son soit ralenti exactement pareil.
 */
const E = process.env;
const MOTS_PAR_S = Number(E.LECT_MOTS || 3.5), MARGE = Number(E.LECT_MARGE || 0.6), PLANCHER = Number(E.LECT_PLANCHER || 0.5);
const HORS_TEXTE = Number(E.LECT_HORS_TEXTE || 1.12); // un peu plus rapide quand aucun texte n'est à lire, pour garder l'énergie
const mots = (s) => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

function construire(fenetres, duree) {
  const bornes = [...new Set([0, duree, ...fenetres.flatMap(([a, b]) => [Math.max(0, a), Math.min(duree, b)])])].sort((x, y) => x - y);
  const segs = []; let R = 0;
  for (let i = 0; i < bornes.length - 1; i++) {
    const t0 = bornes[i], t1 = bornes[i + 1]; if (t1 - t0 < 1e-6) continue;
    let v = 1, texte = false;
    for (const [a, b, txt] of fenetres) if (a <= t0 + 1e-6 && b >= t1 - 1e-6) { texte = true; v = Math.min(v, (b - a) / (MARGE + mots(txt) / MOTS_PAR_S)); }
    v = texte ? Math.max(PLANCHER, Math.min(1, v)) : HORS_TEXTE;
    const prev = segs[segs.length - 1];
    if (prev && Math.abs(prev.v - v) < 1e-9) { prev.t1 = t1; prev.R1 += (t1 - t0) / v; R = prev.R1; continue; }
    segs.push({ t0, t1, v, R0: R, R1: R + (t1 - t0) / v }); R += (t1 - t0) / v;
  }
  const versAnim = (r) => { const s = segs.find((s) => r < s.R1) || segs[segs.length - 1]; return Math.min(s.t1, s.t0 + (r - s.R0) * s.v); };
  return { segs, total: R, versAnim };
}

/** Lit les listes de textes de la page (TITLES, INNER, SUBS, STEPS, READ). */
async function fenetresDeLaPage(page) {
  return page.evaluate(() => {
    const L = [];
    for (const n of ['TITLES', 'INNER', 'SUBS', 'STEPS', 'READ']) { try { const x = eval(n); if (Array.isArray(x)) L.push(...x.map((r) => [r[0], r[1], r[2]])); } catch (e) {} }
    return L;
  });
}
module.exports = { construire, fenetresDeLaPage, mots };

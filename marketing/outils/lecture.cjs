/**
 * Rythme de lecture : chaque texte reste à l'écran assez longtemps pour être lu
 * (0,9 s + 3 mots par seconde). Seuls ces moments sont ralentis ; le reste garde sa vitesse.
 * La vitesse est constante par morceau, pour que le son soit ralenti exactement pareil.
 */
const MOTS_PAR_S = 3.0, MARGE = 0.9, PLANCHER = 0.25;
const mots = (s) => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

function construire(fenetres, duree) {
  const bornes = [...new Set([0, duree, ...fenetres.flatMap(([a, b]) => [Math.max(0, a), Math.min(duree, b)])])].sort((x, y) => x - y);
  const segs = []; let R = 0;
  for (let i = 0; i < bornes.length - 1; i++) {
    const t0 = bornes[i], t1 = bornes[i + 1]; if (t1 - t0 < 1e-6) continue;
    let v = 1;
    for (const [a, b, txt] of fenetres) if (a <= t0 + 1e-6 && b >= t1 - 1e-6) v = Math.min(v, (b - a) / (MARGE + mots(txt) / MOTS_PAR_S));
    v = Math.max(PLANCHER, Math.min(1, v));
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

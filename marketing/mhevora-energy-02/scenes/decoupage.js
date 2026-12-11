// ENERGY 02 — « J'ai pourtant révisé… » · 32,1 s · 120 BPM (1 temps = 0,5 s)
// Histoire : elle a tout révisé et bloque → le problème, c'est la méthode → MHÉVORA explique chaque réponse, dans chaque matière
// → elle applique la méthode à son exercice → S = 728, elle sourit → elle progresse → montée → MHÉVORA.
// Monde : personnage, cahier et feuille de la vidéo 02. Interfaces : captures réelles uniquement.
(() => {
  const W = (t0, t1, f0, f1, c0, c1, x = {}) => ({ k: 'w', t0, t1, f0, f1, c0, c1, ...x });
  const U = (t0, t1, src, i0, i1, c0, c1, x = {}) => ({ k: 'u', t0, t1, src, i0, i1, c0, c1, ...x });
  const SH = (x, y, s) => () => { const p = Eleve.toWorld('sh', x, y); return [p[0], p[1], s, -1]; };
  const Q = (t0, t1, src, i0, i1, x = {}) => U(t0, t1, src, i0, i1, [541, 760, .85, 0, 0], [541, 775, .93, 0, 0], { in: 'cut', at: [540, 1080], ...x });
  const F = (t0, src, i, c, at = [540, 1180]) => U(t0, t0 + .25, src, i, i, c, [c[0], c[1], c[2] * 1.08, 0, 0], { in: 'cut', at });
  NRG.start({
    bpm: 120, drop: 6.0,
    world: (tf, s) => { const nb = supports(tf); const P = character(tf, nb); if (s && s.smile != null) { P.smile = s.smile; P.press = 0; } Eleve.pose(P); },
    shots: [
      // ACTE 1 — elle a tout révisé… et bloque
      W(0.0, 1.0, 0.7, 0.9, [1423, 780, 2.5, 0], [1423, 782, 2.9, 0], { in: 'flash', blur: -13 }),
      W(1.0, 2.0, 1.6, 2.45, [880, 1712, 2.25, -1], [872, 1708, 2.6, -1], { in: 'whipL', rot: -4 }),
      W(2.0, 3.0, 2.6, 3.5, [880, 1712, 1.9, -1], [890, 1716, 2.15, -1], { in: 'whipR', rot: 3 }),
      W(3.0, 4.0, 7.75, 10.4, SH(260, 250, 2.1), SH(260, 270, 2.35), { in: 'cut' }),
      W(4.0, 5.0, 13.25, 15.2, SH(200, 320, 2.9), SH(210, 322, 3.8), { in: 'cut', ease: 'in' }),
      W(5.0, 6.0, 16.9, 18.2, [800, 866, 2.3, 1], [800, 860, 2.9, 1], { in: 'cut', ease: 'in' }),
      // ACTE 2 — découverte : la méthode, expliquée
      U(6.0, 7.0, 'intro', 22, 60, [541, 1201, 1.0, 0, 0], [541, 1170, 1.14, 0, 0], { in: 'flash', at: [540, 960] }),
      W(7.0, 8.5, 18.2, 18.2, [905, 1500, 1.3, 0], [905, 1500, 1.42, 0], { in: 'flash', blur: 26, wash: 1 }),
      Q(8.5, 9.5, 'plus', 270, 300, { in: 'whipL' }),
      Q(9.5, 10.5, 'plus', 316, 346, { in: 'whipL' }),
      Q(10.5, 11.0, 'mat', 124, 139), Q(11.0, 11.5, 'mat', 74, 89), Q(11.5, 12.0, 'mat', 224, 239),
      // ACTE 3 — elle applique la méthode
      W(12.0, 13.0, 21.15, 22.5, SH(470, 330, 2.6), SH(470, 340, 2.9), { in: 'whipR' }),
      W(13.0, 14.0, 22.55, 23.5, SH(250, 388, 2.3), SH(262, 390, 2.55), { in: 'cut' }),
      W(14.0, 15.0, 23.5, 24.3, SH(230, 420, 2.4), SH(232, 422, 2.8), { in: 'cut' }),
      W(15.0, 17.0, 24.3, 24.3, SH(260, 330, 1.5), SH(260, 330, 1.62), { in: 'cut', blur: 22, wash: 1 }),
      // ACTE 4 — satisfaction
      W(17.0, 18.0, 24.3, 24.9, [800, 866, 2.3, 1], [800, 862, 2.65, 1], { in: 'flash', smile: 1 }),
      U(18.0, 19.0, 'plus', 412, 436, [541, 1201, .55, 16, 4], [420, 520, 1.4, -4, 0], { in: 'whipL', at: [540, 1180] }),
      U(19.0, 20.0, 'plus', 469, 469, [541, 1320, .9, -14, 0], [541, 1330, 1.02, 4, 0], { in: 'whipR', at: [540, 1180] }),
      W(20.0, 23.0, 24.3, 24.3, SH(250, 340, 1.25), SH(250, 340, 1.45), { in: 'flash' }),
      // montée
      W(23.0, 23.25, 0.8, 0.8, [1423, 780, 2.7, 0], [1423, 780, 2.9, 0], { in: 'cut', blur: -13 }),
      W(23.25, 23.5, 15.0, 15.0, SH(200, 320, 3.2), SH(200, 320, 3.4), { in: 'cut' }),
      F(23.5, 'plus', 340, [541, 775, .95]),
      F(23.75, 'mat', 139, [541, 775, .95]),
      W(24.0, 24.25, 24.6, 24.7, [800, 864, 2.5, 1], [800, 864, 2.7, 1], { in: 'cut', smile: 1 }),
      W(24.25, 24.5, 24.3, 24.3, SH(230, 420, 2.6), SH(230, 420, 2.8), { in: 'cut' }),
      F(24.5, 'plus', 440, [420, 520, 1.45]),
      U(24.75, 25.0, 'intro', 55, 58, [541, 1201, 1.05, 0, 0], [541, 1201, 1.2, 0, 0], { in: 'cut', at: [540, 960] }),
      W(25.0, 27.0, 24.3, 24.3, [905, 1500, 1.3, 0], [905, 1500, 1.5, 0], { in: 'flash', blur: 26, wash: 1 }),
    ],
    type: [
      [0.0, 1.0, ['<em>23 H 45.</em>'], { size: 190 }],
      [1.0, 2.0, ['TU AS TOUT', '<em>RÉVISÉ.</em>'], { size: 130 }],
      [2.0, 3.0, ['TOUTE LA', '<em>SOIRÉE.</em>'], {}],
      [3.0, 4.0, ['ET POURTANT…'], { size: 120 }],
      [4.0, 5.0, ['<i>n = … ?</i>'], { size: 200 }],
      [5.0, 6.0, ['…TU', '<i>BLOQUES.</i>'], {}],
      [7.0, 8.5, ['LE PROBLÈME', 'N’EST PAS', '<em>LE TRAVAIL.</em>'], { free: 1, y: 800, size: 120, stagger: .3 }],
      [8.5, 9.5, ['C’EST LA <em>MÉTHODE.</em>'], { y: 330, size: 112 }],
      [9.5, 10.5, ['<b>CHAQUE RÉPONSE</b>'], { y: 330, size: 110 }],
      [10.5, 12.0, ['<b>EXPLIQUÉE.</b>'], { y: 330, size: 140 }],
      [12.0, 13.0, ['POURQUOI', '<em>n + 1</em> ?'], {}],
      [13.0, 14.0, ['JE COMPTE :', 'u<sub>0</sub> u<sub>1</sub> u<sub>2</sub> u<sub>3</sub> u<sub>4</sub> u<sub>5</sub>'], { card: 1, size: 104, stagger: .3 }],
      [14.0, 15.0, ['6 TERMES', 'DONC <em>n + 1 = 6</em>'], { card: 1, size: 110, stagger: .3 }],
      [15.0, 16.0, ['S = 2 × (1 − 3<sup>6</sup>)', '÷ (1 − 3)'], { card: 1, size: 100, y: 760, stagger: .25 }],
      [16.0, 17.0, ['S = <em>728</em>'], { card: 1, size: 190, y: 800 }],
      [17.0, 18.0, ['TU AS', '<em>COMPRIS.</em>'], {}],
      [18.0, 19.0, ['TU', '<b>PROGRESSES.</b>'], {}],
      [19.0, 20.0, ['TU SAIS', 'OÙ TU EN ES.'], { size: 120 }],
      [20.0, 21.5, ['LA PROCHAINE', 'FOIS…'], { size: 120 }],
      [21.5, 23.0, ['TU SAURAS', '<em>POURQUOI.</em>'], {}],
      [23.0, 25.0, ['RÉVISER,', 'C’EST BIEN.'], { size: 130, y: 760, stagger: .5 }],
      [25.0, 26.0, ['COMPRENDRE,'], { free: 1, y: 760, size: 150 }],
      [26.0, 27.0, ['<em>C’EST MIEUX.</em>'], { free: 1, y: 800, size: 160 }],
    ],
    impacts: [0.0, 6.0, 16.0, 17.0, 26.0, 27.0],
    build: [23.0, 27.0],
    brand: { t0: 27.0, baseline: '<b>MHÉVORA</b> — Une autre façon d’apprendre.', cta: 'Découvre MHÉVORA' },
    music: { key: 'Am', breaks: [[20.0, 23.0]], dips: [[5.0, 5.5]] },
  });
})();

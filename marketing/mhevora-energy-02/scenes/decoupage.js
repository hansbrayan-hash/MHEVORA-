// ENERGY 02 — « J'ai pourtant révisé… » · découpage au tempo (120 BPM, 1 temps = 0,5 s)
// Monde : personnage, cahier, feuille et gestes de la vidéo 02 (supports / character), rejoués en accéléré.
// Interfaces : captures réelles (film 01 : accueil, Apprendre, Progression ; vidéo 03 : question réussie et explication).
(() => {
  const W = (t0, t1, f0, f1, c0, c1, x = {}) => ({ k: 'w', t0, t1, f0, f1, c0, c1, ...x });
  const U = (t0, t1, src, i0, i1, c0, c1, x = {}) => ({ k: 'u', t0, t1, src, i0, i1, c0, c1, ...x });
  const SH = (x, y, s, dx = 0, dy = 0) => () => { const p = Eleve.toWorld('sh', x, y); return [p[0] + dx, p[1] + dy, s, -1]; };
  NRG.start({
    bpm: 120, drop: 5.0,
    world: (tf) => { const nb = supports(tf); Eleve.pose(character(tf, nb)); },
    shots: [
      W(0.0, 1.0, 0.7, 0.9, [1423, 780, 2.5, 0], [1423, 782, 2.9, 0], { in: 'flash', blur: -13 }),                        // l'horloge : 23 h 45
      W(1.0, 2.0, 1.6, 2.45, [880, 1712, 2.25, -1], [872, 1708, 2.6, -1], { in: 'whipL', rot: -4 }),            // la formule surlignée
      W(2.0, 3.0, 2.6, 3.5, [880, 1712, 1.9, -1], [890, 1716, 2.15, -1], { in: 'whipR', rot: 3 }),              // page tournée
      W(3.0, 4.0, 7.75, 10.4, SH(260, 250, 2.1), SH(260, 270, 2.35), { in: 'cut' }),                            // l'exercice, il écrit vite
      W(4.0, 5.0, 13.25, 15.2, SH(200, 320, 2.9), SH(210, 322, 3.8), { in: 'cut', ease: 'in' }),               // « n = … ? », n + 1 entouré
      W(5.0, 6.0, 15.5, 15.6, [905, 1500, 1.3, 0], [905, 1500, 1.45, 0], { in: 'flash', blur: 26, wash: 1 }),
      W(6.0, 7.0, 16.9, 18.2, [800, 866, 2.3, 1], [800, 862, 2.75, 1], { in: 'whipL' }),                        // son visage
      W(7.0, 8.0, 21.15, 22.5, SH(470, 330, 2.6), SH(470, 340, 2.9), { in: 'whipR' }),                          // « Pourquoi n + 1 ? »
      W(8.0, 9.0, 22.55, 23.5, SH(250, 388, 2.3), SH(262, 390, 2.55), { in: 'cut' }),                           // « Je compte : u0 … u5 »
      W(9.0, 10.0, 23.5, 24.3, SH(230, 420, 2.4), SH(232, 422, 2.8), { in: 'cut' }),                            // « → 6 termes, donc n + 1 = 6 »
      W(10.0, 12.0, 24.3, 24.3, SH(260, 330, 1.5), SH(260, 330, 1.62), { in: 'cut', blur: 22, wash: 1 }),      // le calcul de S
      U(12.0, 13.0, 'intro', 22, 60, [541, 1201, 1.0, 0, 0], [541, 1170, 1.14, 0, 0], { in: 'flash', at: [540, 960] }),
      U(13.0, 14.0, 'film', 105, 129, [541, 1201, .55, -16, 4], [541, 1020, .9, 3, 0], { in: 'whipL' }),
      U(14.0, 15.0, 'app3', 383, 436, [541, 1201, .55, 0, 10], [541, 900, .95, 0, 0], { in: 'whipL' }),
      U(15.0, 16.5, 'app3', 470, 470, [541, 1150, .98, 0, 0], [541, 1290, 1.04, 0, 0], { in: 'cut', at: [540, 1190], hl: [30, 1282, 1052, 1478] }),
      U(16.5, 17.5, 'film', 240, 304, [541, 1201, .55, 16, 4], [380, 520, 1.45, -4, 0], { in: 'whipL' }),
      W(17.5, 20.5, 24.3, 24.3, [905, 1500, 1.3, 0], [905, 1500, 1.4, 0], { in: 'flash', blur: 26, wash: 1 }),
    ],
    type: [
      [0.0, 1.0, ['<em>23 H 45.</em>'], { size: 190 }],
      [1.0, 2.0, ['TU AS TOUT', '<em>RÉVISÉ.</em>'], { size: 130 }],
      [2.0, 3.0, ['TOUTE LA', '<em>SOIRÉE.</em>'], {}],
      [3.0, 4.0, ['ET POURTANT…'], { size: 120 }],
      [4.0, 5.0, ['<i>n = … ?</i>'], { size: 200 }],
      [5.0, 6.0, ['LE PROBLÈME', 'N’EST PAS', '<em>LE TRAVAIL.</em>'], { free: 1, y: 800, size: 120, stagger: .25 }],
      [6.0, 7.0, ['C’EST LA', '<em>MÉTHODE.</em>'], {}],
      [7.0, 8.0, ['POURQUOI', '<em>n + 1</em> ?'], {}],
      [8.0, 9.0, ['JE COMPTE :', 'u<sub>0</sub> u<sub>1</sub> u<sub>2</sub> u<sub>3</sub> u<sub>4</sub> u<sub>5</sub>'], { card: 1, size: 104, stagger: .3 }],
      [9.0, 10.0, ['6 TERMES', 'DONC <em>n + 1 = 6</em>'], { card: 1, size: 110, stagger: .3 }],
      [10.0, 11.0, ['S = 2 × (1 − 3<sup>6</sup>)', '÷ (1 − 3)'], { card: 1, size: 100, y: 760, stagger: .25 }],
      [11.0, 12.0, ['S = <em>728</em>'], { card: 1, size: 190, y: 800 }],
      [13.0, 14.0, ['<b>APPRENDS.</b>'], {}],
      [14.0, 15.0, ['ENTRAÎNE-TOI.'], { size: 130 }],
      [15.0, 16.5, ['COMPRENDS', '<em>POURQUOI.</em>'], {}],
      [16.5, 17.5, ['<b>PROGRESSE.</b>'], {}],
      [17.5, 19.0, ['APPRENDRE', '<em>AUTREMENT.</em>'], { free: 1, y: 800, size: 140 }],
      [19.0, 20.5, ['COMPRENDRE', '<em>DAVANTAGE.</em>'], { free: 1, y: 800, size: 140 }],
    ],
    impacts: [0.0, 5.0, 11.0, 12.0, 19.0],
    brand: { t0: 20.5, baseline: '<b>MHÉVORA</b> — Une autre façon d’apprendre.', cta: 'Suis MHÉVORA' },
    music: { key: 'Am', breaks: [[10.0, 11.0]], half: [[17.5, 19.0]], risers: [5.0, 11.0, 12.0] },
  });
})();

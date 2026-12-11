// ENERGY 04 — « Connaître la formule ne suffit pas » · 32,1 s · 120 BPM (1 temps = 0,5 s)
// Histoire : elle connaît la formule de la tangente par cœur, l'applique… et se trompe → MHÉVORA : revoir les bases
// (vraies cartes de dérivées), des réponses expliquées dans chaque matière → elle reprend avec méthode : (uv)′, f′(1) = 1,
// T : y = x − 1 → elle sourit, elle progresse → montée → MHÉVORA.
// Monde : personnage et feuille de la vidéo 04. Interfaces : captures réelles uniquement.
(() => {
  const W = (t0, t1, f0, f1, c0, c1, x = {}) => ({ k: 'w', t0, t1, f0, f1, c0, c1, ...x });
  const U = (t0, t1, src, i0, i1, c0, c1, x = {}) => ({ k: 'u', t0, t1, src, i0, i1, c0, c1, ...x });
  const SH = (x, y, s) => () => { const p = Eleve.toWorld('sh', x, y); return [p[0], p[1], s, -1]; };
  const AT = { at: [540, 1180] };
  const Q = (t0, t1, src, i0, i1, x = {}) => U(t0, t1, src, i0, i1, [541, 760, .85, 0, 0], [541, 775, .93, 0, 0], { in: 'cut', at: [540, 1080], ...x });
  const CARD = (t0, t1, i0, i1, x = {}) => U(t0, t1, 'plus', i0, i1, [541, 740, 1.0, 0, 0], [541, 740, 1.08, 0, 0], { in: 'cut', at: [540, 900], ...x });
  const F = (t0, src, i, c, at = [540, 1180]) => U(t0, t0 + .25, src, i, i, c, [c[0], c[1], c[2] * 1.08, 0, 0], { in: 'cut', at });
  NRG.start({
    bpm: 120, drop: 5.0,
    world: (tf, s) => { const nb = supports(tf); const P = character(tf, nb); if (s && s.smile != null) { P.smile = s.smile; P.press = 0; } Eleve.pose(P); },
    shots: [
      // ACTE 1 — elle connaît la formule… et se trompe
      W(0.0, 1.0, 1.0, 2.0, SH(200, 60, 2.6), SH(200, 64, 3.0), { in: 'flash' }),
      W(1.0, 2.0, 6.6, 7.6, SH(220, 120, 2.0), SH(220, 130, 2.3), { in: 'whipL', rot: -4 }),
      W(2.0, 3.0, 8.2, 9.5, SH(220, 250, 2.5), SH(230, 252, 2.8), { in: 'whipR', rot: 3 }),
      W(3.0, 4.0, 9.6, 10.55, SH(220, 250, 2.9), SH(225, 250, 3.5), { in: 'cut', shake: 1 }),
      W(4.0, 5.0, 10.6, 12.0, [800, 880, 2.4, 1], [800, 876, 2.9, 1], { in: 'cut', ease: 'in' }),
      // ACTE 2 — découverte : comprendre les bases
      U(5.0, 6.0, 'intro', 22, 60, [541, 1201, 1.0, 0, 0], [541, 1170, 1.14, 0, 0], { in: 'flash', at: [540, 960] }),
      W(6.0, 7.0, 12.0, 12.0, [905, 1500, 1.3, 0], [905, 1500, 1.42, 0], { in: 'flash', blur: 26, wash: 1 }),
      CARD(7.0, 8.0, 120, 152, { in: 'whipL' }),
      CARD(8.0, 9.0, 216, 248),
      Q(9.0, 10.0, 'plus', 316, 346, { in: 'whipL' }),
      Q(10.0, 10.5, 'mat', 74, 89), Q(10.5, 11.0, 'mat', 124, 139), Q(11.0, 11.5, 'mat', 224, 239), Q(11.5, 12.0, 'mat', 174, 189),
      // ACTE 3 — elle reprend, avec méthode
      W(12.0, 13.0, 22.6, 23.3, SH(220, 255, 2.3), SH(220, 262, 2.5), { in: 'whipR' }),
      W(13.0, 14.0, 23.3, 24.5, SH(240, 300, 2.2), SH(250, 302, 2.4), { in: 'cut' }),
      W(14.0, 15.0, 24.65, 26.3, SH(270, 345, 2.0), SH(280, 348, 2.2), { in: 'cut' }),
      W(15.0, 16.0, 26.4, 27.65, SH(220, 390, 2.2), SH(225, 392, 2.4), { in: 'cut' }),
      W(16.0, 17.0, 27.8, 30.25, SH(220, 460, 2.1), SH(225, 462, 2.35), { in: 'cut' }),
      // ACTE 4 — satisfaction
      W(17.0, 18.0, 30.9, 31.6, [800, 880, 2.4, 1], [800, 876, 2.75, 1], { in: 'flash', smile: 1 }),
      U(18.0, 19.0, 'plus', 412, 436, [541, 1201, .55, 16, 4], [420, 520, 1.4, -4, 0], { in: 'whipL', ...AT }),
      W(19.0, 21.0, 31.6, 31.6, SH(260, 330, 1.45), SH(260, 330, 1.62), { in: 'flash' }),
      U(21.0, 22.0, 'plus', 469, 469, [541, 1320, .9, -14, 0], [541, 1330, 1.02, 4, 0], { in: 'whipL', ...AT }),
      U(22.0, 23.0, 'app', 105, 129, [541, 1201, .55, -16, 4], [541, 1020, .9, 3, 0], { in: 'whipR', ...AT }),
      // montée
      W(23.0, 23.25, 10.4, 10.4, SH(220, 250, 3.2), SH(220, 250, 3.4), { in: 'cut' }),
      F(23.25, 'plus', 150, [541, 740, 1.05], [540, 900]),
      F(23.5, 'plus', 340, [541, 775, .95], [540, 1080]),
      F(23.75, 'mat', 89, [541, 775, .95], [540, 1080]),
      W(24.0, 24.25, 30.3, 30.3, SH(220, 470, 2.6), SH(220, 470, 2.8), { in: 'cut' }),
      W(24.25, 24.5, 31.4, 31.5, [800, 878, 2.6, 1], [800, 878, 2.8, 1], { in: 'cut', smile: 1 }),
      F(24.5, 'plus', 440, [420, 520, 1.45]),
      U(24.75, 25.0, 'intro', 55, 58, [541, 1201, 1.05, 0, 0], [541, 1201, 1.2, 0, 0], { in: 'cut', at: [540, 960] }),
      W(25.0, 27.0, 31.6, 31.6, [905, 1500, 1.3, 0], [905, 1500, 1.5, 0], { in: 'flash', blur: 26, wash: 1 }),
    ],
    type: [
      [0.0, 1.0, ['TU CONNAIS', 'LA <em>FORMULE.</em>'], { size: 130 }],
      [1.0, 2.0, ['PAR', '<em>CŒUR.</em>'], {}],
      [2.0, 3.0, ['TU', 'L’APPLIQUES…'], { size: 130 }],
      [3.0, 4.0, ['…ET C’EST', '<i>FAUX.</i>'], {}],
      [4.0, 5.0, ['<i>POURQUOI ?</i>'], { size: 170 }],
      [6.0, 7.0, ['CONNAÎTRE', 'LA FORMULE', '<em>NE SUFFIT PAS.</em>'], { free: 1, y: 800, size: 120, stagger: .25 }],
      [7.0, 8.0, ['REVOIS LES <b>BASES.</b>'], { y: 330, size: 104 }],
      [8.0, 9.0, ['<b>RELIE-LES.</b>'], { y: 330, size: 120 }],
      [9.0, 10.0, ['<b>CHAQUE RÉPONSE</b>'], { y: 330, size: 110 }],
      [10.0, 12.0, ['<b>EXPLIQUÉE.</b>'], { y: 330, size: 140 }],
      [12.0, 13.0, ['TU', '<b>REPRENDS.</b>'], {}],
      [13.0, 14.0, ['f(1) = <em>0</em>'], { card: 1, size: 130, y: 330 }],
      [14.0, 15.0, ['(uv)′ = <em>u′v + uv′</em>'], { card: 1, size: 100, y: 330 }],
      [15.0, 16.0, ['f′(1) = <em>1</em>'], { card: 1, size: 130, y: 330 }],
      [16.0, 17.0, ['T : y = <em>x − 1</em>'], { card: 1, size: 120, y: 330 }],
      [17.0, 18.0, ['TU AS', '<em>COMPRIS.</em>'], {}],
      [18.0, 19.0, ['TU', '<b>PROGRESSES.</b>'], {}],
      [19.0, 20.0, ['CE N’EST PLUS', 'UNE FORMULE.'], { size: 110 }],
      [20.0, 21.0, ['C’EST UNE', '<em>MÉTHODE.</em>'], {}],
      [21.0, 22.0, ['MATHS, HISTOIRE,', 'ECM, INFO…'], { size: 104 }],
      [22.0, 23.0, ['<b>APPRENDS</b>', 'AUTREMENT.'], {}],
      [23.0, 25.0, ['NE RETIENS PAS', 'SEULEMENT.'], { size: 118, y: 760, stagger: .5 }],
      [25.0, 26.0, ['<em>COMPRENDS.</em>'], { free: 1, y: 780, size: 175 }],
      [26.0, 27.0, ['<em>MAÎTRISE.</em>'], { free: 1, y: 780, size: 175 }],
    ],
    impacts: [0.0, 3.0, 5.0, 16.0, 17.0, 26.0, 27.0],
    build: [23.0, 27.0],
    brand: { t0: 27.0, baseline: '<b>MHÉVORA</b> — Une autre façon d’apprendre.', cta: 'Découvre MHÉVORA' },
    music: { key: 'Gm', breaks: [[19.0, 21.0]], dips: [[3.0, 3.45]] },
  });
})();

// ENERGY 03 — « Une semaine avec MHÉVORA » · 33,1 s · 120 BPM (1 temps = 0,5 s)
// Histoire : dimanche soir, tout se mélange → une semaine, une matière par jour, avec les vrais écrans de MHÉVORA
// (maths, philo, chimie au LAB, histoire-géo, physique, anglais, info, ECM) → dimanche, elle reprend son exercice et comprend
// → elle voit sa progression → montée → MHÉVORA.
// Monde : personnage et cahier du film 01. Interfaces : captures réelles uniquement.
(() => {
  const W = (t0, t1, f0, f1, c0, c1, x = {}) => ({ k: 'w', t0, t1, f0, f1, c0, c1, ...x });
  const U = (t0, t1, src, i0, i1, c0, c1, x = {}) => ({ k: 'u', t0, t1, src, i0, i1, c0, c1, ...x });
  const AT = { at: [540, 1180] };
  const Q = (t0, t1, src, i0, i1, x = {}) => U(t0, t1, src, i0, i1, [541, 760, .85, 0, 0], [541, 775, .93, 0, 0], { in: 'cut', at: [540, 1080], ...x });
  const F = (t0, src, i, c, at = [540, 1180]) => U(t0, t0 + .25, src, i, i, c, [c[0], c[1], c[2] * 1.08, 0, 0], { in: 'cut', at });
  NRG.start({
    bpm: 120, drop: 5.0,
    world: (tf) => { const nb = notebook(tf); Eleve.pose(character(tf, nb)); },
    shots: [
      // ACTE 1 — dimanche soir, tout se mélange
      W(0.0, 1.0, 4.95, 6.3, [800, 926, 2.6, 1], [800, 914, 3.0, 1], { in: 'flash' }),
      W(1.0, 2.0, 0.35, 1.85, [760, 1690, 2.5, -1], [748, 1682, 2.9, -1], { in: 'whipL', rot: -4 }),
      W(2.0, 3.0, 2.75, 3.6, [690, 1700, 3.1, -1], [706, 1696, 3.55, -1], { in: 'whipR', rot: 5 }),
      W(3.0, 4.0, 4.05, 5.2, [790, 1696, 2.45, -1], [806, 1700, 2.95, -1], { in: 'cut' }),
      W(4.0, 5.0, 6.0, 6.8, [935, 1360, 1.12, 0], [1180, 1690, 6.2, 0], { in: 'cut', ease: 'in' }),
      // ACTE 2 — une semaine, une matière par jour
      U(5.0, 6.0, 'intro', 22, 60, [541, 1201, 1.0, 0, 0], [541, 1170, 1.14, 0, 0], { in: 'flash', at: [540, 960] }),
      U(6.0, 7.0, 'app', 80, 104, [541, 1150, .6, 22, 6], [541, 1060, .68, -6, 2], { in: 'whipL', ...AT }),
      U(7.0, 8.0, 'app', 340, 386, [541, 1100, .8, 0, 6], [541, 830, 1.05, 0, 0], { in: 'whipL', ...AT }),
      U(8.0, 9.0, 'app', 420, 420, [541, 1150, .98, 0, 0], [541, 1290, 1.04, 0, 0], { in: 'cut', at: [540, 1190], hl: [30, 1282, 1052, 1478] }),
      Q(9.0, 10.0, 'mat', 106, 119, { in: 'whipL' }),
      Q(10.0, 11.0, 'mat', 120, 150),
      U(11.0, 12.0, 'lab', 0, 120, [541, 1260, .7, 16, 4], [541, 1180, .98, -4, 0], { in: 'whipL', at: [540, 1160] }),
      U(12.0, 13.0, 'lab', 120, 186, [541, 1470, 1.7, 0, 0], [541, 1480, 2.25, 0, 0], { in: 'cut', at: [540, 1100] }),
      U(13.0, 14.0, 'mat', 256, 269, [541, 760, .85, 14, 0], [541, 775, .93, 0, 0], { in: 'whipL', at: [540, 1080] }),
      Q(14.0, 15.0, 'mat', 270, 300),
      Q(15.0, 16.0, 'mat', 56, 69, { in: 'whipL' }),
      Q(16.0, 17.0, 'mat', 70, 100),
      Q(17.0, 17.5, 'mat', 170, 185, { in: 'whipL' }), Q(17.5, 18.0, 'mat', 220, 235),
      U(18.0, 19.0, 'plus', 368, 398, [541, 760, .85, 0, 0], [541, 775, .93, 0, 0], { in: 'whipR', at: [540, 1080] }),
      // ACTE 3 — dimanche : elle reprend son exercice
      W(19.0, 21.0, 29.85, 33.95, [1050, 1676, 2.1, -1], [1036, 1662, 2.5, -1], { in: 'flash' }),
      // ACTE 4 — satisfaction
      W(21.0, 22.0, 35.1, 35.8, [810, 985, 1.85, 1], [805, 992, 2.3, 1], { in: 'flash' }),
      U(22.0, 23.0, 'plus', 412, 436, [541, 1201, .55, 16, 4], [420, 520, 1.4, -4, 0], { in: 'whipL', ...AT }),
      U(23.0, 24.0, 'plus', 469, 469, [541, 1320, .9, -14, 0], [541, 1330, 1.02, 4, 0], { in: 'whipR', ...AT }),
      // montée
      F(24.0, 'app', 420, [541, 1290, 1.05], [540, 1190]),
      F(24.25, 'mat', 140, [541, 775, .95], [540, 1080]),
      F(24.5, 'lab', 170, [541, 1470, 1.9], [540, 1100]),
      F(24.75, 'mat', 290, [541, 775, .95], [540, 1080]),
      F(25.0, 'mat', 90, [541, 775, .95], [540, 1080]),
      W(25.25, 25.5, 35.6, 35.7, [805, 990, 2.4, 1], [805, 990, 2.6, 1], { in: 'cut' }),
      F(25.5, 'plus', 440, [420, 520, 1.45]),
      U(25.75, 26.0, 'intro', 55, 58, [541, 1201, 1.05, 0, 0], [541, 1201, 1.2, 0, 0], { in: 'cut', at: [540, 960] }),
      W(26.0, 28.0, 35.8, 35.8, [900, 1250, 1.2, 0], [900, 1250, 1.45, 0], { in: 'flash', blur: 26, wash: 1 }),
    ],
    type: [
      [0.0, 1.0, ['DIMANCHE', '<em>SOIR.</em>'], {}],
      [1.0, 2.0, ['MATHS, PHYSIQUE,', 'PHILO, ANGLAIS…'], { size: 104, stagger: .25 }],
      [2.0, 3.0, ['TOUT SE', '<i>MÉLANGE.</i>'], {}],
      [3.0, 4.0, ['PAR OÙ', 'COMMENCER ?'], { size: 120 }],
      [4.0, 5.0, ['ET SI…'], { free: 1, y: 700, size: 230 }],
      [6.0, 7.0, ['UNE SEMAINE', 'AVEC <b>MHÉVORA.</b>'], { size: 120 }],
      [7.0, 8.0, ['LUNDI.', '<b>MATHS.</b>'], {}],
      [8.0, 9.0, ['TU COMPRENDS', 'TON <em>ERREUR.</em>'], { size: 120 }],
      [9.0, 10.0, ['<b>MARDI. PHILO.</b>'], { y: 330, size: 120 }],
      [10.0, 11.0, ['TU Y VOIS <em>CLAIR.</em>'], { y: 330, size: 110 }],
      [11.0, 12.0, ['MERCREDI.', '<b>LE LAB.</b>'], {}],
      [12.0, 13.0, ['TU <b>MANIPULES.</b>'], { size: 120 }],
      [13.0, 14.0, ['<b>JEUDI. HISTOIRE.</b>'], { y: 330, size: 104 }],
      [14.0, 15.0, ['TU <em>RETIENS.</em>'], { y: 330, size: 130 }],
      [15.0, 16.0, ['<b>VENDREDI. PHYSIQUE.</b>'], { y: 330, size: 92 }],
      [16.0, 17.0, ['ÇA <em>PASSE.</em>'], { y: 330, size: 140 }],
      [17.0, 18.0, ['<b>SAMEDI. ANGLAIS, INFO.</b>'], { y: 330, size: 84 }],
      [18.0, 19.0, ['MÊME <b>L’ECM.</b>'], { y: 330, size: 130 }],
      [19.0, 20.0, ['DIMANCHE.'], { size: 140 }],
      [20.0, 21.0, ['TU REPRENDS', 'TON EXERCICE.'], { size: 104 }],
      [21.0, 22.0, ['ET TU', '<em>COMPRENDS.</em>'], {}],
      [22.0, 23.0, ['UNE SEMAINE', 'DE <b>PROGRÈS.</b>'], { size: 120 }],
      [23.0, 24.0, ['<b>PAS À PAS.</b>'], {}],
      [24.0, 26.0, ['UNE MATIÈRE', 'À LA FOIS.'], { size: 124, y: 760, stagger: .5 }],
      [26.0, 26.9, ['CHAQUE JOUR,'], { free: 1, y: 760, size: 150 }],
      [26.9, 28.0, ['UN PEU', '<em>PLUS LOIN.</em>'], { free: 1, y: 760, size: 150 }],
    ],
    impacts: [0.0, 5.0, 21.0, 26.9, 28.0],
    tag: { t0: 11.0, t1: 13.0, html: 'MHÉVORA LAB · <b>exemple : chimie</b>' },
    build: [24.0, 28.0],
    brand: { t0: 28.0, baseline: '<b>MHÉVORA</b> — Une autre façon d’apprendre.', cta: 'Découvre MHÉVORA' },
    music: { key: 'Em', breaks: [[19.0, 21.0]] },
  });
})();

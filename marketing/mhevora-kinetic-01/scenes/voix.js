// MHÉVORA KINETIC 01 — version AVEC VOIX OFF (30 s).
// Même moteur que la version silencieuse (pub.html) : les scènes sont réutilisées et retimées par « tmap »
// (temps vidéo → temps de scène) pour suivre les 5 séquences de la voix ; les textes sont en temps vidéo.
window.KCFG = {
  dur: 30.0, bpm: 120,
  tmap: [[0, 0], [2.9, 2.9], [4.0, 5.72], [9.0, 10.0], [17.0, 16.0], [17.3, 16.5], [23.0, 21.9], [24.0, 23.0], [24.6, 23.5], [27.6, 25.0], [30.0, 27.0]],
  text: [
    // 0–4 : « Et si apprendre devenait enfin une expérience différente ? »
    [0.32, 1.95, ['ET SI'], { y: 330, size: 150, in: 'drop', out: 'up', st: .09, theme: 'dark' }],
    [0.72, 2.95, ['_APPRENDRE_…'], { y: 520, size: 150, in: 'slice', out: 'scatter', st: .05, grow: [1.9, 2.5], theme: 'dark' }],
    [2.95, 4.25, ['UNE EXPÉRIENCE', '*DIFFÉRENTE* ?'], { y: 250, size: 112, in: 'drop', out: 'scatter', outAt: 4.0, st: .025, theme: 'dark' }],
    // 4–9 : « Découvre un nouvel espace pour comprendre tes cours, explorer tes matières et progresser à ton rythme. »
    [5.35, 6.45, ['COMPRENDS.'], { y: 270, size: 150, in: 'zoom', out: 'cut', theme: 'light' }],
    [6.45, 7.65, ['EXPLORE.'], { y: 270, size: 150, in: 'zoom', out: 'cut', theme: 'light' }],
    [7.65, 9.05, ['*PROGRESSE.*'], { y: 270, size: 150, in: 'zoom', out: 'scatter', outAt: 8.75, theme: 'light' }],
    // 9–17 : « Ne te contente plus de mémoriser. Entraîne-toi, découvre les raisonnements et apprends à résoudre les exercices. »
    [9.95, 11.95, ['NE TE CONTENTE PLUS', 'DE *MÉMORISER.*'], { y: 250, size: 96, size2: 124, in: 'drop', out: 'up', st: .025, theme: 'light' }],
    [11.95, 12.9, ['ENTRAÎNE-TOI.'], { y: 290, size: 128, in: 'zoom', out: 'cut', theme: 'light' }],
    [12.9, 14.0, ['DÉCOUVRE LES', 'RAISONNEMENTS.'], { y: 250, size: 96, size2: 124, in: 'slice', out: 'cut', st: .025, theme: 'light' }],
    [14.0, 16.9, ['APPRENDS À RÉSOUDRE', '*LES EXERCICES.*'], { y: 250, size: 92, size2: 120, in: 'rise', out: 'scatter', outAt: 16.6, st: .025, theme: 'light' }],
    // 17–23 : « Explore, manipule et comprends grâce à des expériences interactives. »
    [17.7, 18.3, ['_EXPLORE._'], { y: 300, size: 160, in: 'zoom', out: 'cut', theme: 'dark' }],
    [18.3, 19.05, ['*MANIPULE.*'], { y: 300, size: 160, in: 'zoom', out: 'cut', theme: 'dark' }],
    [19.05, 22.0, ['COMPRENDS.'], { y: 300, size: 160, in: 'zoom', out: 'scatter', outAt: 21.75, theme: 'dark' }],
    // 23–30 : le logo porte lui-même « MHÉVORA » et « COMPRENDRE. MAÎTRISER. PROGRESSER. »
  ],
  // fonds en temps de scène : bleu nuit pendant toute l'ouverture (0–4 s vidéo)
  bg: [[0, 1, 0, 0], [5.95, 1, 0, 0], [6.05, 0, 1, 0], [9.95, 0, 1, 0], [10.0, 0, 0, 1], [11.95, 0, 0, 1], [12.0, 0, 1, 0], [13.95, 0, 1, 0],
    [14.0, 0, 0, 1], [15.95, 0, 0, 1], [16.0, 1, 0, 0], [21.6, 1, 0, 0], [22.0, 0, 0, 1], [27, 0, 0, 1]],
  impacts: [0.3, 3.0, 6.0, 12.0, 16.0, 22.0, 22.5, 25.25],
  flashes: [6.0, 16.0, 22.0],
  pulseT: [4.33, 22.0],
  // musique en temps vidéo
  music: { key: 'Fm', drop: 4.33, intro: [0, 2.9], tension: [2.9, 4.33], groove: [[4.33, 17.0], [17.0, 21.0]], build: [21.0, 23.0], end: 23.0, final: 27.9 },
  // voix (temps vidéo) : lue par le mixage
  voice: [['v1', 0.32], ['v2', 3.85], ['v3', 9.95], ['v4', 17.7], ['w1', 23.85], ['w2', 25.05], ['w3', 26.05], ['w4', 27.05]],
};

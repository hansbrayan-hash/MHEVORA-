// Captures réelles complémentaires pour les pubs ENERGY 02 à 04 (profil de démonstration fictif « Aïcha », copie).
// Cartes de dérivées (maths), 2 questions de suites (maths), carte ECM, espaces Maths / Chimie / Histoire-Géo / ECM / Langue fr.,
// puis la vraie Progression. Toutes les réponses sont réellement données dans l'application web locale.
// Usage : node complements.cjs <dossier> <profil>
const { chromium } = require('playwright');
const fs = require('fs');
const [out, profile] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
(async () => {
  const ctx = await chromium.launchPersistentContext(profile, { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = ctx.pages()[0] ?? (await ctx.newPage());
  await p.clock.install();
  let n = 0; const marks = {}; const taps = [];
  const shot = async () => { await p.screenshot({ path: `${out}/f${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); };
  const run = async (k) => { for (let i = 0; i < k; i++) { await p.clock.runFor(1000 / 30); await shot(); } };
  const go = async (path) => { await p.goto('http://localhost:8091' + path, { waitUntil: 'networkidle', timeout: 180000 }); await p.clock.runFor(14000); };
  const tap = async (loc, label) => { const b = await loc.boundingBox(); taps.push({ f: n, x: (b.x + b.width / 2) / 412, y: (b.y + b.height / 2) / 915, label }); await loc.click(); };
  for (const id of ['maths', 'chimie', 'histoire-geo', 'ecm', 'langue-francaise']) { await go('/matiere/' + id); marks['m_' + id] = n; await run(14); }
  // cartes : dérivées usuelles (4 cartes)
  await go('/entrainement/cards-maths-derivees');
  for (let c = 1; c <= 4; c++) {
    marks['carte' + c] = n; await run(10);
    marks['retourne' + c] = n; await tap(p.getByLabel('Retourner la carte').first(), 'carte'); await run(30);
    marks['savais' + c] = n; await tap(p.getByText(/^Je savais/).first(), 'Je savais'); await run(8);
  }
  // questions de suites : q1 puis q2 (limite d'une suite géométrique)
  await go('/entrainement/quiz-maths-suites-1'); marks.s_q1 = n; await run(10);
  marks.s_r1 = n; await tap(p.locator('[aria-label="arithmétique de raison 3"]').first(), 'q1'); await run(24);
  marks.s_suiv = n; await tap(p.getByText(/^Question suivante/).first(), 'suivante'); await run(14);
  marks.s_q2 = n; await run(8);
  marks.s_r2 = n; await tap(p.locator('[aria-label="0"]').first(), 'q2'); await run(40);
  // carte ECM
  await go('/entrainement/cards-ecm-institutions'); marks.ecm = n; await run(12);
  marks.ecm_r = n; await tap(p.getByLabel('Retourner la carte').first(), 'carte'); await run(34);
  await go('/'); marks.accueil = n; await run(6);
  marks.progression = n; await tap(p.getByRole('tab', { name: /Progression/ }).first(), 'Progression'); await run(60);
  marks.fin = n;
  fs.writeFileSync(`${out}/marks.json`, JSON.stringify({ marks, taps }, null, 1));
  console.log(JSON.stringify(marks)); await ctx.close(); process.exit(0);
})();

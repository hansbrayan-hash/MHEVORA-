// Capture réelle de l'application web pour ENERGY 01 v2 : plusieurs matières, vrais exercices, vraie progression.
// Profil de démonstration fictif « Aïcha » (copie), rempli par une vraie utilisation : les réponses données ici
// sont réellement enregistrées par l'application et apparaissent ensuite dans « Progression ».
// Usage : node matieres.cjs <dossier> <profil>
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
  for (const id of ['physique', 'philosophie', 'anglais', 'informatique']) { await go('/matiere/' + id); marks['m_' + id] = n; await run(14); }
  const QZ = [['physique', 'quiz-physique-cinematique-1', 'v(t) = a·t + v₀'], ['philo', 'quiz-philo-methode-1', 'la question qui fait apparaître la difficulté du sujet'],
    ['anglais', 'quiz-anglais-grammar-1', 'has lived'], ['info', 'quiz-info-algo-1', '10']];
  for (const [k, id, ok] of QZ) {
    await go('/entrainement/' + id); marks['q_' + k] = n; await run(14);
    marks['r_' + k] = n; await tap(p.locator(`[aria-label="${ok}"]`).first(), k); await run(36);
  }
  await go('/entrainement/cards-hg-dates'); marks.c_hg = n; await run(14);
  marks.r_hg = n; await tap(p.getByLabel('Retourner la carte').first(), 'carte'); await run(36);
  await go('/'); marks.accueil = n; await run(6);
  marks.progression = n; await tap(p.getByRole('tab', { name: /Progression/ }).first(), 'Progression'); await run(60);
  marks.fin = n;
  fs.writeFileSync(`${out}/marks.json`, JSON.stringify({ marks, taps }, null, 1));
  console.log(JSON.stringify(marks)); await ctx.close(); process.exit(0);
})();

// Capture réelle d'un questionnaire (profil de démonstration fictif) : question, réponse touchée, explication.
const { chromium } = require('playwright');
const fs = require('fs');
const [outDir, profile] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
(async () => {
  const ctx = await chromium.launchPersistentContext(profile, { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = ctx.pages()[0] ?? (await ctx.newPage());
  await p.clock.install();
  await p.goto('http://localhost:8091/entrainement/quiz-chimie-acide-base-1', { waitUntil: 'networkidle', timeout: 180000 });
  await p.clock.runFor(20000);
  let n = 0;
  const shot = async () => { await p.screenshot({ path: `${outDir}/f${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); };
  for (let i = 0; i < 45; i++) { await shot(); await p.clock.runFor(1000 / 30); }
  fs.writeFileSync(outDir + '/touche.txt', String(n));
  await p.locator('[aria-label="7"]').first().click();
  for (let i = 0; i < 90; i++) { await shot(); await p.clock.runFor(1000 / 30); }
  console.log('quiz', n, 'images');
  await ctx.close(); process.exit(0);
})();

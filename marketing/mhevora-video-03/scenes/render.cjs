/**
 * Rendu image par image de la vidéo 03 (1080 × 1920, 30 i/s, 40 s = 1200 images).
 * Usage : node render.cjs <captures app v03> <captures pub 1 (intro)> <capture LAB guidée> <captures film 01> <sortie> [début] [fin] [t1,t2,… images clés]
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [app, raw, lab, film, out, from = '0', to = '1200', keys] = process.argv.slice(2);
const FPS = 30;
fs.mkdirSync(out, { recursive: true });
const A = JSON.parse(fs.readFileSync(path.join(app, 'marks.json'), 'utf8'));
const L = JSON.parse(fs.readFileSync(path.join(lab, 'marks.json'), 'utf8'));
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('erreur page :', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.error('console :', m.text()); });
  const q = new URLSearchParams({ app, raw, lab, film, taps: JSON.stringify({ app: A.taps, lab: L.taps }), am: JSON.stringify(A.marks), lm: JSON.stringify(L.marks) });
  await p.goto(`file://${path.join(__dirname, 'video.html')}?${q}`);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => document.fonts.load('600 30px Caveat'));
  const times = keys ? keys.split(',').map(Number) : Array.from({ length: Number(to) - Number(from) }, (_, i) => (Number(from) + i) / FPS);
  for (const t of times) {
    await p.evaluate(async (t) => {
      window.render(t);
      await Promise.all([...document.images].filter((i) => i.style.display !== 'none' && i.src).map((i) => i.decode().catch(() => {})));
    }, t);
    const name = keys ? `k${t.toFixed(2)}.jpg` : `f${String(Math.round(t * FPS)).padStart(4, '0')}.jpg`;
    await p.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 95 });
    if (!keys && Math.round(t * FPS) % 150 === 0) console.log('image', Math.round(t * FPS));
  }
  await b.close();
})();

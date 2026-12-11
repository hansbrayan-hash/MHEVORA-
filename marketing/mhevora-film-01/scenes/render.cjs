/**
 * Rendu image par image du film 01 (1080 × 1920, 30 i/s).
 * Usage : node render.cjs <captures app du film> <captures pub 1 (intro, lab)> <sortie> [début] [fin] [t1,t2,… images clés]
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [app, raw, out, from = '0', to = '1200', keys] = process.argv.slice(2);
const FPS = 30;
fs.mkdirSync(out, { recursive: true });
const labN = Number(fs.readFileSync(path.join(raw, 'lab', 'fin-titrage.txt'), 'utf8'));
const labTotal = fs.readdirSync(path.join(raw, 'lab')).filter((f) => f.endsWith('.jpg')).length;
const taps = JSON.parse(fs.readFileSync(path.join(app, 'marks.json'), 'utf8')).taps;
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('erreur page :', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.error('console :', m.text()); });
  const q = `app=${encodeURIComponent(app)}&raw=${encodeURIComponent(raw)}&lab=${labN}&labTotal=${labTotal}&taps=${encodeURIComponent(JSON.stringify(taps))}`;
  await p.goto(`file://${path.join(__dirname, 'film.html')}?${q}`);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => document.fonts.load("600 30px Caveat"));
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

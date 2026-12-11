/**
 * Rendu image par image de la publicité ENERGY 01 (1080 × 1920, 30 i/s, 26,5 s = 795 images).
 * Usage : node render.cjs <captures app du film 01> <captures pub 1 (intro, lab)> <sortie> [début] [fin] [t1,t2,… images clés]
 * Écrit aussi <sortie>/cues.json (montage : coupes, impacts, touchers) pour caler la musique et les bruitages.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [app, raw, out, from = '0', to = '795', keys] = process.argv.slice(2);
const FPS = 30;
fs.mkdirSync(out, { recursive: true });
(async () => {
  const taps = JSON.parse(fs.readFileSync(path.join(app, 'marks.json'), 'utf8')).taps;
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('erreur page :', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.error('console :', m.text()); });
  const q = new URLSearchParams({ app, raw, taps: JSON.stringify(taps) });
  await p.goto(`file://${path.join(__dirname, 'pub.html')}?${q}`);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => Promise.all(['600 30px Caveat', '700 30px Caveat', '900 100px "Inter Display"'].map((f) => document.fonts.load(f))));
  fs.writeFileSync(path.join(out, 'cues.json'), JSON.stringify(await p.evaluate(() => window.CUES), null, 1));
  const times = keys ? keys.split(',').map(Number) : Array.from({ length: Number(to) - Number(from) }, (_, i) => (Number(from) + i) / FPS);
  for (const t of times) {
    await p.evaluate(async (t) => {
      window.render(t);
      await Promise.all([...document.images].filter((i) => i.src).map((i) => i.decode().catch(() => {})));
    }, t);
    const name = keys ? `k${t.toFixed(2)}.jpg` : `f${String(Math.round(t * FPS)).padStart(4, '0')}.jpg`;
    await p.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 95 });
    if (!keys && Math.round(t * FPS) % 150 === 0) console.log('image', Math.round(t * FPS));
  }
  await b.close();
})();

/**
 * Rendu image par image d'une vidéo ENERGY (1080 × 1920, 30 i/s).
 * Usage : node render.cjs <page .html> <sources .json> <sortie> [début] [fin] [t1,t2,… images clés]
 * sources .json : { "src": { "clé": "dossier de captures" }, "marks": { "clé": "marks.json" } }
 * Écrit <sortie>/cues.json (montage, impacts, touchers) pour caler la musique et les bruitages.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [page, srcFile, out, from = '0', to = '', keys] = process.argv.slice(2);
const FPS = 30;
fs.mkdirSync(out, { recursive: true });
(async () => {
  const S = JSON.parse(fs.readFileSync(srcFile, 'utf8'));
  const taps = {}; for (const [k, f] of Object.entries(S.marks || {})) taps[k] = JSON.parse(fs.readFileSync(f, 'utf8')).taps;
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('erreur page :', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.error('console :', m.text()); });
  const q = new URLSearchParams({ src: JSON.stringify(S.src), taps: JSON.stringify(taps) });
  await p.goto(`file://${path.resolve(page)}?${q}`);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => Promise.all(['600 30px Caveat', '700 30px Caveat', '900 100px "Inter Display"', '600 30px Inter'].map((f) => document.fonts.load(f))));
  if (await p.evaluate(() => typeof window.remeasure === 'function')) await p.evaluate(() => window.remeasure());
  const cues = await p.evaluate(() => window.CUES);
  fs.writeFileSync(path.join(out, 'cues.json'), JSON.stringify(cues, null, 1));
  const n = to ? Number(to) : Math.round(cues.dur * FPS);
  const times = keys ? keys.split(',').map(Number) : Array.from({ length: n - Number(from) }, (_, i) => (Number(from) + i) / FPS);
  for (const t of times) {
    await p.evaluate(async (t) => {
      window.render(t);
      await Promise.all([...document.images].filter((i) => i.src).map((i) => i.decode().catch(() => {})));
    }, t);
    const name = keys ? `k${t.toFixed(2)}.jpg` : `f${String(Math.round(t * FPS)).padStart(4, '0')}.jpg`;
    await p.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 95 });
    if (!keys && Math.round(t * FPS) % 150 === 0) console.log('image', Math.round(t * FPS), '/', n);
  }
  await b.close();
})();

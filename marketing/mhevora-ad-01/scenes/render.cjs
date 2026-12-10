/**
 * Rendu image par image de la composition (1080 × 1920, 30 i/s) puis encodage MP4 avec ffmpeg.
 * Usage : node render.cjs <dossier des captures réelles> <dossier de sortie des images> [début] [fin]
 * Le dossier des captures contient home/, lab/ (avec fin-titrage.txt) et intro/.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [raw, out, from = '0', to = '690'] = process.argv.slice(2);
const FPS = 30;
fs.mkdirSync(out, { recursive: true });
const labN = Number(fs.readFileSync(path.join(raw, 'lab', 'fin-titrage.txt'), 'utf8'));
const labTotal = fs.readdirSync(path.join(raw, 'lab')).filter((f) => f.endsWith('.jpg')).length;
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('erreur page :', e.message));
  await p.goto(`file://${path.join(__dirname, 'ad.html')}?raw=${encodeURIComponent(raw)}&lab=${labN}&labTotal=${labTotal}`);
  await p.evaluate(() => document.fonts.ready);
  for (let f = Number(from); f < Number(to); f++) {
    await p.evaluate(async (t) => {
      window.render(t);
      await Promise.all([...document.images].filter((i) => i.style.display !== 'none' && i.src).map((i) => i.decode().catch(() => {})));
    }, f / FPS);
    await p.screenshot({ path: path.join(out, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 95 });
    if (f % 60 === 0) console.log('image', f);
  }
  await b.close();
})();

/**
 * Rendu image par image de la publicité n°2 (1080 × 1920, 30 i/s).
 * Usage : node render.cjs <captures pub 1 : home, lab, intro> <captures pub 2 : quiz> <sortie> [début] [fin] [t1,t2,… pour des images clés]
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [raw, raw2, out, from = '0', to = '900', keys] = process.argv.slice(2);
const FPS = 30;
fs.mkdirSync(out, { recursive: true });
const labN = Number(fs.readFileSync(path.join(raw, 'lab', 'fin-titrage.txt'), 'utf8'));
const labTotal = fs.readdirSync(path.join(raw, 'lab')).filter((f) => f.endsWith('.jpg')).length;
const quizTap = Number(fs.readFileSync(path.join(raw2, 'quiz', 'touche.txt'), 'utf8'));
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('erreur page :', e.message));
  await p.goto(`file://${path.join(__dirname, 'ad.html')}?raw=${encodeURIComponent(raw)}&raw2=${encodeURIComponent(raw2)}&lab=${labN}&labTotal=${labTotal}&quizTap=${quizTap}`);
  await p.evaluate(() => document.fonts.ready);
  const times = keys ? keys.split(',').map(Number) : Array.from({ length: Number(to) - Number(from) }, (_, i) => (Number(from) + i) / FPS);
  for (const t of times) {
    await p.evaluate(async (t) => {
      window.render(t);
      await Promise.all([...document.images].filter((i) => i.style.display !== 'none' && i.src).map((i) => i.decode().catch(() => {})));
    }, t);
    const name = keys ? `k${t}.jpg` : `f${String(Math.round(t * FPS)).padStart(4, '0')}.jpg`;
    await p.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 95 });
    if (!keys && Math.round(t * FPS) % 90 === 0) console.log('image', Math.round(t * FPS));
  }
  await b.close();
})();

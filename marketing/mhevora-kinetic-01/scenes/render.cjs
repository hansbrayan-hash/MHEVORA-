// Rendu image par image de pub.html. Usage : node render.cjs <sources.json> <dossier> [de] [à] [clés "t1,t2,…"]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [srcFile, out, from = '0', to = '', keys = ''] = process.argv.slice(2);
const SRC = JSON.parse(fs.readFileSync(srcFile, 'utf8'));
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const page = process.env.PAGE || 'pub.html';
  await p.goto('file://' + path.resolve(__dirname, page) + '?src=' + encodeURIComponent(JSON.stringify(SRC)) + (process.env.CFG ? '&cfg=' + process.env.CFG : ''));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const cues = await p.evaluate(() => { window.render(0); return window.CUES; });
  fs.writeFileSync(path.join(out, 'cues.json'), JSON.stringify(cues));
  const settle = () => p.evaluate(() => Promise.all([...document.images].filter((i) => i.src).map((i) => (i.complete ? (i.decode ? i.decode().catch(() => 0) : 0) : new Promise((r) => { i.onload = i.onerror = r; })))));
  const shoot = async (t, file) => { await p.evaluate((x) => window.render(x), t); await settle(); await p.screenshot({ path: file, type: 'jpeg', quality: 93 }); };
  if (keys) { for (const k of keys.split(',')) await shoot(+k, path.join(out, `k${(+k).toFixed(2)}.jpg`)); }
  else {
    const n = to ? +to : Math.round(cues.dur * 30);
    for (let i = +from; i < n; i++) { await shoot(i / 30, path.join(out, `f${String(i).padStart(4, '0')}.jpg`)); if (i % 60 === 0) console.log('image', i, '/', n); }
  }
  if (errs.length) console.log('ERREURS', errs.slice(0, 5));
  await b.close();
})();

const { chromium } = require('playwright');
const fs = require('fs');
const [mode, outDir, profile] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const B = 'http://localhost:8091';
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
(async () => {
  const opts = { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true };
  const ctx = profile ? await chromium.launchPersistentContext(profile, opts) : await (await chromium.launch()).newContext(opts);
  const p = ctx.pages?.()[0] ?? (await ctx.newPage());
  await p.clock.install();
  let n = 0;
  const shot = async () => { await p.screenshot({ path: `${outDir}/f${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); };
  if (mode === 'intro') {
    await p.goto(B + '/', { waitUntil: 'domcontentloaded', timeout: 180000 });
    for (let i = 0; i < 100; i++) { await shot(); await p.clock.runFor(17.5); }
  } else if (mode === 'home') {
    await p.goto(B + '/', { waitUntil: 'networkidle', timeout: 180000 });
    await p.clock.runFor(16000);
    const sel = await p.evaluate(() => {
      let best = null, d = 0;
      document.querySelectorAll('div').forEach((el, i) => { const s = getComputedStyle(el); const k = el.scrollHeight - el.clientHeight; if (/(auto|scroll)/.test(s.overflowY) && k > d) { d = k; best = i; } });
      window.__sc = [...document.querySelectorAll('div')][best]; return d;
    });
    const target = await p.evaluate(() => { const t = [...document.querySelectorAll('div')].find((e) => /^Mes matières/.test(e.innerText || '') && e.children.length < 4); const sc = window.__sc; return t ? t.getBoundingClientRect().top + sc.scrollTop - 90 : 900; });
    console.log('scroll max', sel, 'cible', target);
    // 50 images immobiles, 70 images de défilement, 120 images sur la grille des matières.
    for (let i = 0; i < 240; i++) {
      const k = i < 50 ? 0 : i < 120 ? ease((i - 50) / 70) : 1;
      await p.evaluate((y) => { window.__sc.scrollTop = y; }, k * Math.min(target, sel));
      await p.clock.runFor(1000 / 30); await shot();
    }
  } else if (mode === 'lab') {
    await p.goto(B + '/lab/pct-dosage-acide-fort-base-forte?mode=demo', { waitUntil: 'networkidle', timeout: 180000 });
    let t = 0;
    while (!/ÉTAPE 5\/8/.test(await p.innerText('body'))) { await p.clock.runFor(250); t += 250; }
    console.log('titrage à', t / 1000, 's');
    while (!/ÉTAPE 6\/8/.test(await p.innerText('body'))) { await shot(); await p.clock.runFor(100); }
    fs.writeFileSync(outDir + '/fin-titrage.txt', String(n));
    while (!/ÉTAPE 8\/8/.test(await p.innerText('body'))) await p.clock.runFor(250);
    for (let i = 0; i < 75; i++) { await shot(); await p.clock.runFor(1000 / 30); }
  }
  console.log(mode, n, 'images');
  await ctx.close();
  process.exit(0);
})();

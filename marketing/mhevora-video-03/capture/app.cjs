// Capture réelle de l'application web pour la vidéo 03, dans l'ordre de la vidéo (profil de démonstration fictif « Aïcha »).
// Usage : node app.cjs <dossier> <profil>
const { chromium } = require('playwright');
const fs = require('fs');
const [out, profile] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const ease = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
(async () => {
  const ctx = await chromium.launchPersistentContext(profile, { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = ctx.pages()[0] ?? (await ctx.newPage());
  await p.clock.install();
  await p.goto('http://localhost:8091/', { waitUntil: 'networkidle', timeout: 180000 });
  await p.clock.runFor(20000);
  let n = 0; const marks = {}; const taps = [];
  const shot = async () => { await p.screenshot({ path: `${out}/f${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); };
  const run = async (k) => { for (let i = 0; i < k; i++) { await p.clock.runFor(1000 / 30); await shot(); } };
  const scroller = async (re) => p.evaluate((src) => {
    const r = new RegExp(src);
    const t = [...document.querySelectorAll('div')].find((e) => r.test(e.innerText || '') && e.children.length < 4 && e.offsetParent && e.getClientRects().length);
    let el = t; while (el && !(/(auto|scroll)/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight)) el = el.parentElement;
    window.__sc = el; return el ? el.scrollHeight - el.clientHeight : -1;
  }, re.source);
  const yOf = async (re) => p.evaluate((src) => { const r = new RegExp(src); const t = [...document.querySelectorAll('div')].filter((e) => r.test(e.innerText || '') && e.children.length < 4 && e.offsetParent).find((e) => window.__sc.contains(e)); const sc = window.__sc; return t ? t.getBoundingClientRect().top + sc.scrollTop : null; }, re.source);
  const scrollTo = async (y, k) => { const y0 = await p.evaluate(() => window.__sc.scrollTop); for (let i = 1; i <= k; i++) { await p.evaluate((v) => { window.__sc.scrollTop = v; }, y0 + (y - y0) * ease(i / k)); await p.clock.runFor(1000 / 30); await shot(); } };
  const tapBox = async (b, label, fn) => { taps.push({ f: n, x: (b.x + b.width / 2) / 412, y: (b.y + b.height / 2) / 915, label }); await fn(); };
  const tap = async (loc, label) => { const b = await loc.boundingBox(); await tapBox(b, label, () => loc.click()); };
  const tab = (name) => p.getByRole('tab', { name: new RegExp(name) }).first();
  const visible = async (re) => { // élément texte réellement visible à l'écran
    const all = p.getByText(re); const c = await all.count();
    for (let i = 0; i < c; i++) { const b = await all.nth(i).boundingBox(); if (b && b.y > 80 && b.y + b.height < 830 && b.width > 0) return { loc: all.nth(i), b }; }
    return null;
  };

  marks.homeTop = n; await run(50);
  await scroller(/^Mes matières · Terminale C/); const grid = await yOf(/^Mes matières · Terminale C/);
  marks.homeScroll = n; await scrollTo(grid - 70, 40); await run(30);
  const ch = await visible(/^Chimie$/);
  marks.chimie = n; await tapBox(ch.b, 'Chimie', () => p.mouse.click(ch.b.x + ch.b.width / 2, ch.b.y + ch.b.height / 2)); await run(45);
  await scroller(/^Chapitres/); const chap = await yOf(/^Réactions acido-basiques/);
  marks.chapitres = n; await scrollTo(Math.max(0, chap - 520), 40); await run(60);
  marks.retour = n; await p.goBack(); await run(10);
  marks.apprendre = n; await tap(tab('Apprendre'), 'Apprendre'); await run(55);
  marks.accueil = n; await tap(tab('Accueil'), 'Accueil'); await run(8);
  await scroller(/^Suggestion du jour/); const sug = await yOf(/^Suggestion du jour/);
  await scrollTo(Math.max(0, sug - 330), 25); await run(20);
  marks.commencer = n; await tap(p.getByText(/^Commencer/).first(), 'Commencer'); await run(50);
  marks.reponse = n; await tap(p.locator('[aria-label="arithmétique de raison 3"]').first(), 'réponse'); await run(110);
  marks.progression = n; await tab('Progression').count().then(async (c) => { if (c) await tap(tab('Progression'), 'Progression'); }); await run(10);
  marks.fin = n;
  fs.writeFileSync(`${out}/marks.json`, JSON.stringify({ marks, taps }, null, 1));
  console.log(JSON.stringify(marks)); await ctx.close(); process.exit(0);
})();

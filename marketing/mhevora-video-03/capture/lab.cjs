/**
 * Capture réelle du MHÉVORA LAB (mode « Guidée ») : l'élève fait elle-même le dosage acide fort – base forte.
 * Les étapes 1 à 4 sont réalisées par de vrais touchers (sans capture), puis on filme le titrage :
 * ouverture du robinet par glissement, écoulement, fermeture, ajout goutte à goutte, virage, arrêt et retour de l'application.
 * Usage : node lab.cjs probe            → cherche le nombre de gouttes qui donne l'arrêt au virage
 *         node lab.cjs <dossier> <gouttes>
 */
const { chromium } = require('playwright');
const fs = require('fs');
const [out, drops] = process.argv.slice(2);
const POUR_MS = Number(process.env.POUR || 18000); // robinet ouvert presque en grand : environ 9 mL
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: out === 'probe' ? 1 : 2.625, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); await p.clock.install();
  await p.goto('http://localhost:8091/lab/pct-dosage-acide-fort-base-forte', { waitUntil: 'networkidle', timeout: 240000 });
  await p.clock.runFor(3000);
  let n = 0; const taps = [];
  const rec = out !== 'probe';
  if (rec) fs.mkdirSync(out, { recursive: true });
  const shot = async () => { if (rec) await p.screenshot({ path: `${out}/f${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); };
  const run = async (k, ms = 1000 / 30) => { for (let i = 0; i < k; i++) { await p.clock.runFor(ms); await shot(); } };
  const btn = (name) => p.getByRole('button', { name, exact: true }).first();
  const tap = async (loc, label) => { const bb = await loc.boundingBox(); taps.push({ f: n, x: (bb.x + bb.width / 2) / 412, y: (bb.y + bb.height / 2) / 915, label }); await loc.click(); };
  await p.getByText('Lancer').nth(1).click(); await p.clock.runFor(1500);
  for (const x of ['Burette graduée 25 mL', 'Pipette jaugée 10,0 mL', 'Propipette', 'Erlenmeyer 100 mL', 'Support et pince', 'Agitateur magnétique']) await btn(x).click();
  await btn('Valider le matériel').click(); await p.clock.runFor(800);
  for (const [a, c] of [['Burette', 'Pince du support'], ['Agitateur', 'Socle, sous la burette'], ['Erlenmeyer', 'Plateau de l’agitateur']]) { await btn(a).click(); await btn(c).click(); await p.clock.runFor(300); }
  await p.clock.runFor(800);
  await p.getByRole('button', { name: 'Hydroxyde de sodium' }).nth(0).click(); await p.getByRole('button', { name: 'Acide chlorhydrique' }).nth(1).click();
  await btn('Bleu de bromothymol (BBT)').click(); await btn('Valider les solutions').click(); await p.clock.runFor(800);
  for (const re of [/^Rincer la burette à l’eau distillée puis/, /^Remplir la burette/, /^Rincer la pipette/, /^Prélever 10/, /^Verser l’acide/, /^Placer le barreau/]) { await p.getByRole('button', { name: re }).first().click(); await p.clock.runFor(250); }
  await p.clock.runFor(1500);
  // horloge figée : seul runFor fait avancer le temps (capture déterministe, indépendante de la charge CPU)
  { const now = await p.evaluate(() => Date.now()); await p.clock.pauseAt(now + 500); }
  const marks = { titrage: n };
  await run(20);
  // ouverture du robinet par glissement réel
  const sl = await p.getByRole('slider', { name: 'Robinet de la burette' }).boundingBox();
  const y = sl.y + sl.height / 2; await p.mouse.move(sl.x + 22, y); await p.mouse.down();
  taps.push({ f: n, x: (sl.x + 22) / 412, y: y / 915, label: 'robinet' });
  marks.ouverture = n;
  for (let i = 1; i <= 12; i++) { await p.mouse.move(sl.x + 22 + (sl.width - 30) * i / 12, y); await p.clock.runFor(1000 / 30); await shot(); }
  await p.mouse.up();
  marks.ecoulement = n;
  // écoulement : une image toutes les 0,2 s (accéléré au montage)
  const sv = await p.getByRole('slider', { name: 'Robinet de la burette' }).evaluate(e => { const W = e.getBoundingClientRect().width; const ws = [...e.children].map(c => c.getBoundingClientRect().width); return [W, ws]; });
  console.log('robinet', sv);
  let pourMs = POUR_MS;
  if (process.env.ADAPT) { const W = sv[0], fw = sv[1][1]; const o = Math.min(1, Math.max(0, (fw - 44) / (W - 44))); pourMs = Math.round(9.3 / (0.6 * o * o) * 1000 / 200) * 200; console.log('ouverture', o, 'pourMs', pourMs); }
  const step = 200; for (let tms = 0; tms < pourMs; tms += step) { await p.clock.runFor(step); await shot(); }
  marks.fermeture = n; await tap(btn('Fermer le robinet'), 'fermer'); await run(12);
  marks.gouttes = n;
  // Couleur réelle de la solution dans l'erlenmeyer (comme l'élève qui regarde le virage)
  const color = () => p.evaluate(() => { const r = [...document.querySelectorAll('rect')].find(e => e.getAttribute('width') === '140' && e.getAttribute('opacity') === '0.92'); return r ? (r.getAttribute('fill') || getComputedStyle(r).fill) : null; });
  const c0 = await color(); console.log('couleur après fermeture', c0);
  let k = 0;
  const rgb = c => { if (!c) return [0,0,0]; const m = c.match(/\d+(\.\d+)?/g); if (c[0] === '#') { const h = c.slice(1); return [0,2,4].map(i => parseInt(h.slice(i, i+2), 16)); } return m.slice(0,3).map(Number); };
  const green = c => { const [r, g] = rgb(c); return r < 0.85 * g; };
  console.log('rgb0', rgb(c0), green(c0));
  if (process.env.ADAPT) {
    // goutte à goutte jusqu'au changement de couleur visible, max 60 gouttes
    let prev = c0;
    for (let i = 0; i < 60; i++) { await tap(btn('+ 1 goutte'), 'goutte'); k++; await run(i < 3 ? 12 : 4); const c = await color(); console.log('goutte', k, c); if (green(c)) { console.log('virage à la goutte', k, c0, '->', c); await run(8); break; } prev = c; }
  } else {
    k = drops === undefined ? Number(process.env.K || 0) : Number(drops);
    for (let i = 0; i < k; i++) { await tap(btn('+ 1 goutte'), 'goutte'); await run(i < 3 || i >= k - 3 ? 12 : 4); }
  }
  await run(20);
  marks.arret = n; await tap(btn('J’observe le virage : j’arrête'), 'arret'); await run(60);
  marks.fin = n;
  const txt = (await p.innerText('body')).replace(/\n+/g, ' | ');
  console.log('K', k, txt.match(/Arrêt parfait|Léger dépassement|Équivalence pas encore atteinte|Équivalence dépassée|ÉTAPE \d\/8/g));
  if (rec) fs.writeFileSync(`${out}/marks.json`, JSON.stringify({ marks, taps }, null, 1));
  await b.close(); process.exit(0);
})();

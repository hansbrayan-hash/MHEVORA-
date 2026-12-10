const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [raw, out, ...ts] = process.argv.slice(2);
const labN = Number(fs.readFileSync(path.join(raw, 'lab', 'fin-titrage.txt'), 'utf8'));
const labTotal = fs.readdirSync(path.join(raw, 'lab')).filter((f) => f.endsWith('.jpg')).length;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.error('ERR', e.message));
  await p.goto(`file:///home/user/mhevora/marketing/mhevora-ad-01/scenes/ad.html?raw=${encodeURIComponent(raw)}&lab=${labN}&labTotal=${labTotal}`);
  for (const t of ts) { await p.evaluate(async (t) => { window.render(t); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); }, Number(t)); await p.screenshot({ path: `${out}/k${t}.jpg`, type: 'jpeg', quality: 85 }); }
  await b.close(); process.exit(0);
})();

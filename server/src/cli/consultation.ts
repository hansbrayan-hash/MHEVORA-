/**
 * Génère un dossier de consultation hors ligne (index.html + copies des PDF classées par matière).
 * Lecture seule : la base est ouverte en lecture, les fichiers originaux sont copiés, jamais déplacés ni modifiés.
 *   npm run consultation -- --sequence 1 --class Tle --series C [--verifs ../docs/collecte/verifications-S1-terminale-C.json] [--out data/exports/consultation-S1-terminale-C]
 */
import { parseArgs } from 'node:util';
import { DatabaseSync } from 'node:sqlite';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadConfig } from '../config.ts';

const { values } = parseArgs({ options: { sequence: { type: 'string', default: '1' }, class: { type: 'string', default: 'Tle' }, series: { type: 'string', default: 'C' }, verifs: { type: 'string' }, out: { type: 'string' } } });
const seq = Number(values.sequence);
const cfg = loadConfig();
const label = `S${seq}-${values.class === 'Tle' ? 'terminale' : values.class}-${values.series}`;
const out = resolve(values.out ?? join(cfg.dataDir, 'exports', `consultation-${label}`));
type Verifs = { confirmed?: Record<string, string>; doubtful?: Record<string, string>; duplicates?: { ids: number[]; note: string }[] };
const verifs: Verifs = values.verifs ? JSON.parse(readFileSync(values.verifs, 'utf8')) : {};

const SUBJECTS: Record<string, string> = { mathematiques: 'Mathématiques', physique: 'Physique', chimie: 'Chimie', informatique: 'Informatique', philosophie: 'Philosophie', 'langue-francaise': 'Langue française', litterature: 'Littérature', histoire: 'Histoire-Géographie', geographie: 'Histoire-Géographie', ecm: 'ECM', anglais: 'Anglais' };
const ORDER = [...new Set(Object.values(SUBJECTS))];
const BLUR = new Set(['ocr_low_confidence', 'illegible_pages', 'unreadable_text']);
const GAPS = new Set(['exercise_gap', 'missing_pages', 'points_incomplete']);
const MONTHS: Record<string, number> = { janvier: 1, fevrier: 2, mars: 3, avril: 4, mai: 5, juin: 6, juillet: 7, aout: 8, septembre: 9, octobre: 10, novembre: 11, decembre: 12, oct: 10, nov: 11, sept: 9, dec: 12 };

const db = new DatabaseSync(join(cfg.dataDir, 'mhevora.db'), { readOnly: true });
type Row = { id: number; title: string; storage_path: string; size_bytes: number; pages: number; final_url: string; referrer: string | null; source_domain: string; authority: string; rights_status: string; status: string; metadata: string; flags: string };
const rows = (db.prepare('SELECT id, title, storage_path, size_bytes, pages, final_url, referrer, source_domain, authority, rights_status, status, metadata, flags FROM documents ORDER BY id').all() as Row[])
  .map((r) => ({ ...r, m: JSON.parse(r.metadata), fl: JSON.parse(r.flags) as { code: string; severity: string; message?: string }[] }))
  .filter((r) => SUBJECTS[r.m.subject] && !verifs.doubtful?.[r.id] && (verifs.confirmed?.[r.id] || (r.m.sequence === seq && r.m.classLevel === values.class && (r.m.series as string[]).includes(values.series!))));

const dupOf = new Map<number, { first: number; note: string }>();
const hasDup = new Map<number, number[]>();
for (const g of verifs.duplicates ?? []) {
  hasDup.set(g.ids[0], g.ids.slice(1));
  for (const id of g.ids.slice(1)) dupOf.set(id, { first: g.ids[0], note: g.note });
}

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const cleanTitle = (t: string) => t.replace(/\s*[–-]\s*SUJETEXA\s*$/i, '').replace(/&#8230;/g, '…').trim();
function school(title: string): string {
  const parts = cleanTitle(title).split(/\s*-\s*/);
  const hit = parts.find((p) => /\b(coll[eè]ge|colllege|lyc[eé]e|institut|groupe|ecole|école|complexe|cours du soir|toump|schoolexams|ets\b)/i.test(p));
  if (!hit) return 'Établissement non indiqué';
  // Titre sans tirets (« physique collège jean tabi terminale c … ») : on garde le nom jusqu'à la classe ou au type d'épreuve.
  const m = hit.match(/((?:coll[eè]ge|colllege|lyc[eé]e|institut|groupe|[eé]cole|complexe|cours du soir|toump|schoolexams|ets\b).*?)(?=\s+(?:terminales?|tles?\b|classe|s[eé]q|contr[oô]le|devoir|[eé]valuation|20\d\d)|$)/i);
  const name = (m ? m[1] : hit).replace(/\s+/g, ' ').trim();
  return name.charAt(0).toUpperCase() + name.slice(1);
}
function year(r: (typeof rows)[number]): { value: string; derived: boolean } {
  if (r.m.schoolYear) return { value: r.m.schoolYear, derived: false };
  const t = norm(cleanTitle(r.title));
  const span = t.match(/\b(20\d\d)\s*[-/]\s*(20\d\d)\b/);
  if (span) return { value: `${span[1]}-${span[2]}`, derived: false };
  const my = t.match(/\b(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|sept|oct|nov|dec)\.?\s+(20\d\d)\b/);
  if (my) { const y = Number(my[2]); const start = MONTHS[my[1]] >= 8 ? y : y - 1; return { value: `${start}-${start + 1}`, derived: true }; }
  const single = t.match(/\b(20\d\d)\s*$/) ?? t.match(/[-:]\s*(20\d\d)\b/);
  if (single) return { value: `${single[1]} (année seule)`, derived: false };
  return { value: 'Année non indiquée', derived: false };
}
const safe = (s: string) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

if (existsSync(out)) rmSync(out, { recursive: true });
const items = rows.map((r) => {
  const subject = SUBJECTS[r.m.subject];
  const y = year(r);
  const sch = school(r.title);
  const rel = `pdf/${safe(subject)}/${y.value.replace(/[^0-9-]/g, '').replace(/^-|-$/g, '') || 'sans-annee'}_${safe(sch)}_n${r.id}.pdf`;
  mkdirSync(join(out, rel, '..'), { recursive: true });
  copyFileSync(join(cfg.dataDir, 'files', r.storage_path), join(out, rel));
  const badges: { cls: string; text: string; tip?: string }[] = [];
  const d = dupOf.get(r.id);
  if (d) badges.push({ cls: 'dup', text: `Doublon de n°${d.first}`, tip: d.note });
  if (hasDup.has(r.id)) badges.push({ cls: 'dupmain', text: `Exemplaire retenu (doublons : ${hasDup.get(r.id)!.map((i) => 'n°' + i).join(', ')})` });
  const blur = r.fl.filter((f) => BLUR.has(f.code));
  if (blur.length) badges.push({ cls: 'blur', text: 'Flou / pages difficiles à lire', tip: blur.map((f) => f.message ?? f.code).join(' ; ') });
  const gap = r.fl.filter((f) => GAPS.has(f.code));
  if (gap.length) badges.push({ cls: 'gap', text: 'Pages manquantes ?', tip: gap.map((f) => f.message ?? f.code).join(' ; ') });
  if (verifs.confirmed?.[r.id]) badges.push({ cls: 'human', text: 'Classement confirmé par lecture', tip: verifs.confirmed[r.id] });
  if (r.status === 'pending_review') badges.push({ cls: 'todo', text: 'À valider' });
  else if (r.status === 'accepted') badges.push({ cls: 'human', text: 'Validée (non publiée)' });
  return {
    id: r.id, subject, title: cleanTitle(r.title), school: sch, year: y.value, yearDerived: y.derived, sequence: r.m.sequence ?? seq,
    series: (r.m.series as string[]).join(', ') || '?', pages: r.pages, kb: Math.round(r.size_bytes / 1024), corrige: !!r.m.hasCorrection,
    file: rel, origin: r.referrer, fileUrl: r.final_url, domain: r.source_domain,
    official: r.authority === 'official', rights: r.rights_status, badges, blur: blur.length > 0, dup: !!d,
  };
});
items.sort((a, b) => ORDER.indexOf(a.subject) - ORDER.indexOf(b.subject) || b.year.localeCompare(a.year) || a.school.localeCompare(b.school, 'fr') || a.id - b.id);

const distinct = items.filter((i) => !i.dup).length;
const bySubject = ORDER.map((s) => ({ s, all: items.filter((i) => i.subject === s) })).filter((x) => x.all.length);
const rightsLabel = (r: string) => (r === 'unknown' ? 'droits non vérifiés' : r === 'public_official' ? 'document public officiel' : r);

let html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>MHÉVORA · Consultation ${label}</title>
<style>
:root{--ink:#1d2430;--mute:#5d6778;--line:#e3e6ec;--bg:#f6f7f9;--card:#fff;--accent:#2c5fa8}
*{box-sizing:border-box}body{margin:0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}
header{background:#fff;border-bottom:1px solid var(--line);padding:16px 20px;position:sticky;top:0;z-index:2}
h1{font-size:19px;margin:0 0 4px}.sub{color:var(--mute);font-size:13px}
.tools{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-top:10px}
.tools input[type=search]{flex:1 1 220px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;font:inherit}
.tools label{font-size:13px;color:var(--mute);white-space:nowrap}
nav{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
nav a{font-size:13px;padding:4px 10px;border:1px solid var(--line);border-radius:999px;color:var(--ink);text-decoration:none;background:#fff}
main{max-width:1100px;margin:0 auto;padding:12px 16px 60px}
h2{font-size:17px;margin:26px 0 4px;scroll-margin-top:150px}h3{font-size:14px;color:var(--mute);margin:14px 0 6px;font-weight:600}
.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:8px 0}
.card.dup{opacity:.72}.t{font-weight:600}.meta{color:var(--mute);font-size:13px;margin-top:3px}
.badges{margin-top:6px;display:flex;flex-wrap:wrap;gap:5px}.b{font-size:12px;padding:2px 8px;border-radius:6px;border:1px solid}
.b.dup{background:#fdecea;border-color:#f3b8b2;color:#8e2a1f}.b.dupmain{background:#eef3fb;border-color:#c5d4ee;color:#2c4f86}
.b.blur{background:#fff4e0;border-color:#f0cf8f;color:#7a4b00}.b.gap{background:#fff4e0;border-color:#f0cf8f;color:#7a4b00}
.b.human{background:#e9f6ee;border-color:#b5dcc2;color:#1f6b3a}.b.todo{background:#f1f1f4;border-color:#d6d7de;color:#4a4f5c}
.acts{margin-top:8px;display:flex;flex-wrap:wrap;gap:8px}.acts a{font-size:13px;padding:6px 11px;border-radius:7px;text-decoration:none;border:1px solid var(--line);color:var(--ink);background:#fff}
.acts a.open{background:var(--accent);border-color:var(--accent);color:#fff}
.src{font-size:12px;color:var(--mute);margin-top:6px;word-break:break-all}.src a{color:var(--mute)}
.note{background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 14px;font-size:13px;color:var(--mute);margin-top:12px}
.hidden{display:none}
@media (max-width:700px){header{position:static}h2{scroll-margin-top:10px}}
</style></head><body>
<header><h1>Épreuves S${seq} · Terminale ${esc(values.series!)} (${distinct} épreuves distinctes, ${items.length} fichiers)</h1>
<div class="sub">Consultation hors ligne générée le ${new Date().toLocaleDateString('fr-FR')} · statuts de validation au moment de la génération · copies des fichiers originaux</div>
<div class="tools"><input type="search" id="q" placeholder="Rechercher (établissement, année, titre…)">
<label><input type="checkbox" id="hideDup"> Masquer les doublons</label>
<label><input type="checkbox" id="onlyIssues"> Seulement flous / pages manquantes / doublons</label></div>
<nav>${bySubject.map(({ s, all }) => `<a href="#${safe(s)}">${esc(s)} (${all.filter((i) => !i.dup).length})</a>`).join('')}</nav></header><main>
<div class="note">« Ouvrir » affiche le PDF complet dans un nouvel onglet ; « Télécharger » en enregistre une copie. Provenance : ${[...new Set(items.map((i) => i.domain))].join(', ')} — ${items.some((i) => !i.official) ? 'site tiers, non officiel' : 'source officielle'} ; droits de réutilisation non vérifiés. Les années suivies de « (déduite) » viennent du mois indiqué dans le titre.</div>`;
for (const { s, all } of bySubject) {
  html += `<section data-subject><h2 id="${safe(s)}">${esc(s)} — ${all.filter((i) => !i.dup).length} épreuve(s) distincte(s)${all.some((i) => i.dup) ? `, ${all.filter((i) => i.dup).length} doublon(s)` : ''}</h2>`;
  for (const yv of [...new Set(all.map((i) => i.year))]) {
    html += `<div data-year><h3>${esc(yv)}</h3>`;
    for (const i of all.filter((x) => x.year === yv)) {
      html += `<div class="card${i.dup ? ' dup' : ''}" data-dup="${i.dup ? 1 : 0}" data-issue="${i.dup || i.blur || i.badges.some((b) => b.cls === 'gap') ? 1 : 0}" data-text="${esc(norm(`${i.title} ${i.school} ${i.year} n°${i.id}`))}">
<div class="t">${esc(i.title)}</div>
<div class="meta">n°${i.id} · ${esc(i.subject)} · Séquence ${i.sequence} · Année ${esc(i.year)}${i.yearDerived ? ' (déduite)' : ''} · ${esc(i.school)} · Séries ${esc(i.series)} · ${i.pages} page(s), ${i.kb} Ko${i.corrige ? ' · avec corrigé' : ''}</div>
<div class="badges">${i.badges.map((b) => `<span class="b ${b.cls}"${b.tip ? ` title="${esc(b.tip)}"` : ''}>${esc(b.text)}${b.tip ? ' ⓘ' : ''}</span>`).join('')}</div>
${i.badges.filter((b) => b.tip).map((b) => `<div class="meta">${esc(b.text)} : ${esc(b.tip!)}</div>`).join('')}
<div class="acts"><a class="open" href="${esc(i.file)}" target="_blank" rel="noopener">Ouvrir le PDF</a><a href="${esc(i.file)}" download>Télécharger</a></div>
<div class="src">Provenance : ${esc(i.domain)} (${i.official ? 'officiel' : 'site tiers, non officiel'} ; ${esc(rightsLabel(i.rights))})${i.origin ? ` · <a href="${esc(i.origin)}" target="_blank" rel="noopener noreferrer">page d’origine</a>` : ''} · <a href="${esc(i.fileUrl)}" target="_blank" rel="noopener noreferrer">fichier d’origine en ligne</a> · copie locale : ${esc(i.file)}</div></div>`;
    }
    html += `</div>`;
  }
  html += `</section>`;
}
html += `</main><script>
const q=document.getElementById('q'),hd=document.getElementById('hideDup'),oi=document.getElementById('onlyIssues');
function f(){const v=q.value.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().trim();
document.querySelectorAll('.card').forEach(c=>{const ok=(!v||c.dataset.text.includes(v))&&!(hd.checked&&c.dataset.dup==='1')&&!(oi.checked&&c.dataset.issue!=='1');c.classList.toggle('hidden',!ok)});
document.querySelectorAll('[data-year],[data-subject]').forEach(s=>s.classList.toggle('hidden',!s.querySelector('.card:not(.hidden)')));}
[q,hd,oi].forEach(e=>e.addEventListener('input',f));
</script></body></html>`;
writeFileSync(join(out, 'index.html'), html);
writeFileSync(join(out, 'LISEZ-MOI.txt'), `Consultation hors ligne des épreuves ${label}.\r\n\r\n1. Décompressez tout le dossier (ne pas ouvrir index.html depuis l'intérieur du zip).\r\n2. Ouvrez index.html avec votre navigateur.\r\n3. Les PDF sont aussi rangés par matière dans le dossier "pdf" (utile sur téléphone).\r\n\r\nCopies des fichiers collectés ; statuts de validation affichés sur la page ; droits de réutilisation non vérifiés.\r\n`);
console.log(`${items.length} fichier(s) (${distinct} épreuves distinctes) copiés dans ${out}`);

// Interface d'administration MHÉVORA : aucune donnée externe n'est insérée en HTML brut (textContent uniquement).
const $ = (s) => document.querySelector(s);
let token = sessionStorage.getItem('mhevora_admin') || '';
let taxonomy = null;
let blobUrl = null;

function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c != null && c !== false) el.append(c instanceof Node ? c : String(c));
  return el;
}

async function api(path, opts = {}) {
  const res = await fetch(`/api/admin/${path}`, { ...opts, headers: { Authorization: `Bearer ${token}`, ...(opts.body ? { 'Content-Type': 'application/json' } : {}) } });
  if (res.status === 401) { logout(); throw new Error('Session expirée'); }
  if (opts.raw) return res;
  const j = await res.json();
  if (!res.ok) throw new Error(j.error || `HTTP ${res.status}`);
  return j;
}

const fmtDate = (s) => (s ? new Date(s).toLocaleString('fr-FR') : '—');
const label = (list, id) => list.find((x) => x.id === id)?.label ?? id ?? '—';
const STATUS = { queued: 'En file', running: 'En cours', done: 'Terminée', failed: 'Échec', cancelled: 'Annulée', pending_review: 'À valider', accepted: 'Accepté', rejected: 'Rejeté', published: 'Publié' };
const AUTH = { official: 'Officiel', institution: 'Établissement', third_party: 'Site tiers', reference_only: 'Référence seulement', unknown: 'Inconnue' };
const RIGHTS = { unknown: 'Droits inconnus', public_official: 'Public officiel', authorized: 'Autorisé', restricted: 'Restreint' };

function logout() {
  token = '';
  sessionStorage.removeItem('mhevora_admin');
  $('#nav').hidden = true;
  document.querySelectorAll('.view').forEach((v) => (v.hidden = true));
  $('#login').hidden = false;
}

$('#loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  token = $('#token').value.trim();
  try { await start(); sessionStorage.setItem('mhevora_admin', token); } catch (err) { $('#loginError').textContent = err.message; }
});
$('#logout').addEventListener('click', logout);
document.querySelectorAll('nav button[data-view]').forEach((b) => b.addEventListener('click', () => show(b.dataset.view)));

async function start() {
  taxonomy = await api('taxonomy');
  $('#login').hidden = true;
  $('#nav').hidden = false;
  fillSearchForm();
  show('search');
  refreshPending();
}

function show(view) {
  document.querySelectorAll('nav button[data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  document.querySelectorAll('.view').forEach((v) => (v.hidden = v.id !== `view-${view}`));
  ({ jobs: loadJobs, review: loadDocs, library: loadLibrary, sources: loadSources })[view]?.();
}

async function refreshPending() {
  const docs = await api('documents?status=pending_review');
  $('#pendingCount').textContent = docs.length || '';
}

/* ---------- Nouvelle recherche ---------- */
function fillSearchForm() {
  const f = $('#searchForm');
  f.classLevel.replaceChildren(...taxonomy.classes.map((c) => h('option', { value: c.id, selected: c.id === 'Tle' }, c.label)));
  f.series.replaceChildren(h('option', { value: '' }, 'Toutes'), ...taxonomy.series.map((s) => h('option', { value: s, selected: s === 'C' }, s)));
  f.subject.replaceChildren(...taxonomy.subjects.map((s) => h('option', { value: s.id }, s.label)));
  $('#docTypes').replaceChildren(...Object.entries(taxonomy.docTypes).map(([id, l]) => h('label', {}, h('input', { type: 'checkbox', name: 'docTypes', value: id }), l)));
}

$('#searchForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target;
  const body = { kind: f.kind.value, classLevel: f.classLevel.value, series: f.series.value || undefined, subject: f.subject.value, schoolYear: f.schoolYear.value || undefined, scope: f.scope.value, sequence: f.scope.value === 'sequence' ? f.sequence.value || undefined : undefined, docTypes: [...f.querySelectorAll('input[name=docTypes]:checked')].map((i) => i.value) };
  try {
    const { id } = await api('jobs', { method: 'POST', body: JSON.stringify(body) });
    $('#searchMsg').className = 'ok';
    $('#searchMsg').textContent = `Recherche n° ${id} lancée. Suivez-la dans l’onglet « Recherches ».`;
  } catch (err) { $('#searchMsg').className = 'error'; $('#searchMsg').textContent = err.message; }
});

/* ---------- Recherches ---------- */
let currentJob = null;
async function loadJobs() {
  const jobs = await api('jobs');
  $('#jobList').replaceChildren(...(jobs.length ? jobs.map((j) => h('div', { class: `item ${currentJob === j.id ? 'sel' : ''}`, onclick: () => { currentJob = j.id; loadJobs(); } },
    h('div', { class: 't' }, `#${j.id} · ${label(taxonomy.subjects, j.criteria.subject)} ${label(taxonomy.classes, j.criteria.classLevel)} ${j.criteria.series ?? ''}`),
    h('div', { class: 's' }, `${STATUS[j.status]} · ${j.summary.newDocuments} nouveau(x) document(s) · ${j.criteria.kind === 'programme' ? 'programme' : 'documents'} · ${fmtDate(j.created_at)}`))) : [h('p', { class: 'muted' }, 'Aucune recherche.')]));
  if (currentJob) loadJob(currentJob);
}

async function loadJob(id) {
  const j = await api(`jobs/${id}`);
  const by = (t) => j.tasks.filter((x) => x.type === t);
  const count = (t, s) => by(t).filter((x) => x.status === s).length;
  const taskRow = (t, name) => h('tr', {}, h('td', {}, name), h('td', {}, by(t).length), h('td', {}, count(t, 'done')), h('td', {}, count(t, 'pending') + count(t, 'running')), h('td', {}, count(t, 'failed')), h('td', {}, count(t, 'skipped')));
  $('#jobDetail').replaceChildren(
    h('h2', {}, `Recherche n° ${j.id} — ${STATUS[j.status]}`),
    h('p', { class: 'muted' }, `Créée ${fmtDate(j.created_at)} · terminée ${fmtDate(j.finished_at)}${j.error ? ` · erreur : ${j.error}` : ''}`),
    h('div', { class: 'actions' },
      ['queued', 'running'].includes(j.status) && h('button', { class: 'warn', onclick: async () => { await api(`jobs/${id}/cancel`, { method: 'POST' }); loadJob(id); } }, 'Annuler'),
      ['done', 'failed', 'cancelled'].includes(j.status) && h('button', { onclick: async () => { await api(`jobs/${id}/resume`, { method: 'POST' }); loadJob(id); } }, 'Reprendre / relancer les échecs'),
      h('button', { class: 'ghost', onclick: () => loadJob(id) }, 'Actualiser')),
    h('h3', {}, 'Bilan'),
    h('p', {}, `${j.summary.newDocuments} document(s) réellement téléchargé(s), ${j.summary.alreadyKnown} déjà connu(s), ${j.summary.discoveredLinks} lien(s) référencé(s) sans téléchargement.`),
    h('table', {}, h('tr', {}, ...['Étape', 'Total', 'Faites', 'En attente', 'Échecs', 'Ignorées'].map((x) => h('th', {}, x))),
      taskRow('crawl', 'Pages explorées'), taskRow('search', 'Recherches web'), taskRow('site_search', 'Recherches sur site'), taskRow('fetch', 'Téléchargements')),
    h('h3', {}, 'Liens trouvés mais non téléchargés'),
    h('div', {}, j.discovered.length ? h('table', {}, ...j.discovered.map((d) => h('tr', {}, h('td', {}, h('a', { href: d.url, target: '_blank', rel: 'noopener noreferrer' }, d.title || d.url)), h('td', {}, d.reason)))) : h('p', { class: 'muted' }, 'Aucun.')),
    h('h3', {}, 'Échecs'),
    h('table', {}, ...j.tasks.filter((t) => t.status === 'failed').map((t) => h('tr', {}, h('td', {}, t.type), h('td', {}, t.key), h('td', {}, t.last_error)))),
    h('h3', {}, 'Journal'),
    h('pre', {}, j.logs.map((l) => `${l.at.slice(11, 19)} [${l.level}] ${l.message}`).join('\n')),
  );
  if (j.status === 'running' || j.status === 'queued') setTimeout(() => !$('#view-jobs').hidden && currentJob === id && loadJob(id), 4000);
}

/* ---------- Validation ---------- */
let currentDoc = null;
$('#reviewStatus').addEventListener('change', loadDocs);
async function loadDocs() {
  const st = $('#reviewStatus').value;
  const docs = await api(`documents${st ? `?status=${st}` : ''}`);
  $('#docList').replaceChildren(...(docs.length ? docs.map((d) => h('div', { class: `item ${currentDoc === d.id ? 'sel' : ''}`, onclick: () => { currentDoc = d.id; loadDocs(); } },
    h('div', { class: 't' }, d.metadata.title),
    h('div', { class: 's' }, `#${d.id} · ${d.source_domain} · ${AUTH[d.authority]} · ${STATUS[d.status]}`),
    h('div', {}, ...d.flags.filter((f) => f.severity !== 'info').map((f) => h('span', { class: `pill ${f.severity === 'blocking' ? 'bad' : ''}` }, f.code)), ' '))) : [h('p', { class: 'muted' }, 'Aucun document.')]));
  if (currentDoc) loadDoc(currentDoc);
  refreshPending();
}

async function loadDoc(id) {
  const d = await api(`documents/${id}`);
  const m = d.metadata;
  const pdf = await api(`documents/${id}/file`, { raw: true });
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = URL.createObjectURL(await pdf.blob());
  const sel = (name, opts, value, multiple) => h('select', { name, multiple }, ...(multiple ? [] : [h('option', { value: '' }, '—')]), ...opts.map(([v, l]) => h('option', { value: v, selected: multiple ? (value || []).includes(v) : value === v }, l)));
  const form = h('form', { class: 'grid', onsubmit: async (e) => {
    e.preventDefault();
    const f = e.target;
    const metadata = { title: f.title.value, classLevel: f.classLevel.value || null, series: [...f.series.selectedOptions].map((o) => o.value), subject: f.subject.value || null, schoolYear: f.schoolYear.value || null, sequence: f.sequence.value ? Number(f.sequence.value) : null, trimester: f.sequence.value ? Math.ceil(Number(f.sequence.value) / 2) : null, docType: f.docType.value || null, hasCorrection: f.hasCorrection.checked, chapters: f.chapters.value.split(',').map((x) => x.trim()).filter(Boolean) };
    try { await api(`documents/${id}`, { method: 'PATCH', body: JSON.stringify({ metadata, rights_status: f.rights.value, review_note: f.note.value }) }); loadDocs(); } catch (err) { alert(err.message); }
  } },
    h('label', { class: 'span' }, 'Titre', h('input', { name: 'title', value: m.title })),
    h('label', {}, 'Classe', sel('classLevel', taxonomy.classes.map((c) => [c.id, c.label]), m.classLevel)),
    h('label', {}, 'Séries (Ctrl pour plusieurs)', sel('series', taxonomy.series.map((s) => [s, s]), m.series, true)),
    h('label', {}, 'Matière', sel('subject', taxonomy.subjects.map((s) => [s.id, s.label]), m.subject)),
    h('label', {}, 'Type', sel('docType', Object.entries(taxonomy.docTypes), m.docType)),
    h('label', {}, 'Année scolaire', h('input', { name: 'schoolYear', value: m.schoolYear ?? '' })),
    h('label', {}, 'Séquence', sel('sequence', ['1', '2', '3', '4', '5', '6'].map((s) => [s, s]), m.sequence ? String(m.sequence) : '')),
    h('label', {}, 'Chapitres / notions (séparés par des virgules)', h('input', { name: 'chapters', value: (m.chapters || []).join(', ') })),
    h('label', {}, 'Droits de diffusion', sel('rights', Object.entries(RIGHTS).filter(([k]) => k !== 'public_official' || d.authority === 'official'), d.rights_status)),
    h('label', { class: 'checks' }, h('input', { type: 'checkbox', name: 'hasCorrection', checked: m.hasCorrection }), 'Contient un corrigé'),
    h('label', { class: 'span' }, 'Note de vérification', h('textarea', { name: 'note', rows: 2 }, d.review_note ?? '')),
    h('div', { class: 'span actions' }, h('button', {}, 'Enregistrer le classement')));
  const act = (verb, cls, text) => h('button', { class: cls, type: 'button', onclick: async () => { try { await api(`documents/${id}/${verb}`, { method: 'POST', body: '{}' }); loadDocs(); } catch (err) { alert(err.message); } } }, text);
  const det = d.detected;
  $('#docDetail').replaceChildren(
    h('h2', {}, m.title),
    h('div', {}, h('span', { class: `pill ${d.authority === 'official' ? 'good' : 'off'}` }, AUTH[d.authority]), ' ', h('span', { class: 'pill' }, STATUS[d.status]), ' ', h('span', { class: 'pill off' }, RIGHTS[d.rights_status])),
    h('h3', {}, 'Contrôles'),
    h('div', {}, d.flags.length ? d.flags.map((f) => h('div', { class: `flag ${f.severity}` }, f.message)) : h('p', { class: 'muted' }, 'Aucune alerte.')),
    h('div', { class: 'actions' }, act('accept', 'success', 'Accepter'), act('reject', 'danger', 'Rejeter'), act('publish', '', 'Publier dans la bibliothèque'), d.status === 'published' && act('unpublish', 'ghost', 'Retirer de la bibliothèque')),
    h('h3', {}, 'Source'),
    h('dl', { class: 'kv' },
      h('dt', {}, 'Adresse du fichier'), h('dd', {}, h('a', { href: d.final_url, target: '_blank', rel: 'noopener noreferrer' }, d.final_url)),
      h('dt', {}, 'Page d’origine'), h('dd', {}, d.referrer ? h('a', { href: d.referrer, target: '_blank', rel: 'noopener noreferrer' }, d.referrer) : '—'),
      h('dt', {}, 'Collecté le'), h('dd', {}, fmtDate(d.collected_at)),
      h('dt', {}, 'Dernière modif. (serveur)'), h('dd', {}, d.http_last_modified ?? '—'),
      h('dt', {}, 'Taille / pages'), h('dd', {}, `${Math.round(d.size_bytes / 1024)} Ko · ${d.pages ?? '?'} page(s) · ${d.text_chars} caractères de texte`),
      h('dt', {}, 'Métadonnées PDF'), h('dd', {}, [d.pdf_info?.title, d.pdf_info?.author, d.pdf_info?.creator, d.pdf_info?.creationDate].filter(Boolean).join(' · ') || '—'),
      h('dt', {}, 'Empreinte SHA-256'), h('dd', {}, d.sha256),
      h('dt', {}, 'Autres adresses'), h('dd', {}, d.urls.map((u) => u.url).join(' | '))),
    h('h3', {}, 'Classement (modifiable)'),
    form,
    h('h3', {}, 'Indices de détection'),
    h('table', {}, ...['classLevel', 'series', 'subject', 'schoolYear', 'sequence', 'docType', 'exam', 'issuer'].map((k) => h('tr', {}, h('td', {}, k), h('td', {}, JSON.stringify(det[k].value)), h('td', {}, `${Math.round(det[k].confidence * 100)} %`), h('td', {}, det[k].evidence || '')))),
    h('div', {}, d.programme.length ? [h('h3', {}, 'Structure de programme extraite'), h('table', {}, ...d.programme.map((u) => h('tr', {}, h('td', {}, u.kind), h('td', {}, u.label), h('td', {}, u.page ? `p. ${u.page}` : ''), h('td', {}, u.excerpt))))] : []),
    h('h3', {}, 'Aperçu'),
    h('iframe', { class: 'preview', src: blobUrl, title: 'Aperçu du PDF' }),
  );
}

/* ---------- Bibliothèque & sources ---------- */
async function loadLibrary() {
  const docs = await (await fetch('/api/library')).json();
  $('#libraryList').replaceChildren(h('h2', {}, `Bibliothèque publiée (${docs.length})`), h('p', { class: 'muted' }, 'Seuls les documents acceptés, dont les droits sont établis, apparaissent dans l’application.'),
    h('table', {}, h('tr', {}, ...['Titre', 'Classe', 'Matière', 'Type', 'Source'].map((x) => h('th', {}, x))),
      ...docs.map((d) => h('tr', {}, h('td', {}, d.title), h('td', {}, `${d.metadata.classLevel ?? ''} ${d.metadata.series.join('/')}`), h('td', {}, label(taxonomy.subjects, d.metadata.subject)), h('td', {}, taxonomy.docTypes[d.metadata.docType] ?? '—'), h('td', {}, `${d.source.domain} (${d.official ? 'officiel' : 'non officiel'})`)))));
}

async function loadSources() {
  const sources = await api('sources');
  const row = (s) => {
    const f = h('form', { onsubmit: async (e) => { e.preventDefault(); const x = e.target; await api(`sources/${s.domain}`, { method: 'PUT', body: JSON.stringify({ authority: x.authority.value, access: x.access.value, verified: x.verified.checked }) }); loadSources(); } },
      h('select', { name: 'authority' }, ...Object.entries(AUTH).filter(([k]) => k !== 'unknown').map(([k, l]) => h('option', { value: k, selected: s.authority === k }, l))),
      h('select', { name: 'access' }, ...[['crawl', 'Exploration'], ['wordpress', 'Connecteur WordPress'], ['reference_only', 'Référence seulement'], ['disabled', 'Désactivée']].map(([k, l]) => h('option', { value: k, selected: s.access === k }, l))),
      h('label', { class: 'checks' }, h('input', { type: 'checkbox', name: 'verified', checked: s.verified }), 'Identité vérifiée'),
      h('button', {}, 'Enregistrer'));
    return h('tr', {}, h('td', {}, h('b', {}, s.domain), h('div', { class: 'muted' }, s.label), s.notes && h('div', { class: 'muted' }, s.notes)), h('td', {}, f), h('td', {}, s.health ? h('div', { class: 'flag warning' }, s.health) : h('span', { class: 'muted' }, 'RAS')));
  };
  $('#sourceList').replaceChildren(h('h2', {}, 'Sources'), h('p', { class: 'muted' }, 'Un document n’est présenté comme officiel que s’il provient d’une source « Officiel » dont l’identité est vérifiée.'), h('table', {}, h('tr', {}, h('th', {}, 'Domaine'), h('th', {}, 'Réglages'), h('th', {}, 'État constaté')), ...sources.map(row)));
}

if (token) start().catch(logout);

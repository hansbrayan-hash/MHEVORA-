/**
 * Moteur ENERGY MOTION (MHÉVORA) — montage au tempo, typographie cinétique, cartes 3D des vraies interfaces,
 * transitions, signature de marque, repères sonores (window.CUES).
 * S'ajoute à une page « monde » existante (personnage + décor d'eleve.js) : NRG.start(config) remplace window.render.
 * Les écrans montrés sont toujours des captures réelles de l'application, recadrées et animées, jamais redessinées.
 */
(function () {
  const $ = (id) => document.getElementById(id);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const Ez = {
    out: (x) => 1 - Math.pow(1 - x, 3), in: (x) => x * x * x,
    inOut: (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    back: (x) => { const c1 = 1.3, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  };
  const win = (t, a, b, fi = .3, fo = .3) => clamp((t - a) / fi) * (1 - clamp((t - b) / fo));
  const nz = (t, k) => Math.sin(t * 1.7 + k) * .5 + Math.sin(t * 2.9 + k * 2.1) * .3 + Math.sin(t * 5.3 + k * 3.7) * .2;
  const pad4 = (n) => String(n).padStart(4, '0');
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const Q = new URLSearchParams(location.search);
  const SRC = JSON.parse(Q.get('src') || '{}'), TAPS = JSON.parse(Q.get('taps') || '{}');

  function build(cfg) {
    const body = document.body;
    [...body.children].forEach((el) => { if (el.tagName !== 'SCRIPT' && el.id !== 'world' && el.id !== 'grade') el.style.display = 'none'; });
    const frame = document.createElement('div'); frame.id = 'n-frame';
    body.insertBefore(frame, body.firstChild);
    frame.appendChild($('world')); if ($('grade')) frame.appendChild($('grade'));
    frame.insertAdjacentHTML('beforeend', `
      <div id="n-ui"><div id="n-uibg"><div class="blob" id="n-ub1" style="width:900px;height:900px;left:-300px;top:-100px;background:${cfg.glow1 || '#2A8DD0'}"></div><div class="blob" id="n-ub2" style="width:800px;height:800px;left:520px;top:1200px;background:${cfg.glow2 || '#E9853A'}"></div></div>
      <div id="n-card"><img id="n-cimg" alt=""><div id="n-hl"></div><div id="n-ripple"></div></div></div>
      <div id="n-wash"></div>`);
    frame.insertAdjacentHTML('afterend', `
      <svg width="0" height="0" style="position:absolute"><filter id="n-mb" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="n-mbB" stdDeviation="0 0"/></filter></svg>
      <div id="n-vig"></div><canvas id="n-grain" width="300" height="520"></canvas>
      <div id="n-labTag">${(cfg.tag && cfg.tag.html) || ''}</div>
      <div id="n-type"></div>
      <div id="n-end"><div class="eblob" id="n-eb1" style="width:900px;height:900px;left:-260px;top:-200px;background:#DDEFFC;"></div>
        <div class="eblob" id="n-eb2" style="width:760px;height:760px;left:520px;top:1250px;background:#FFE9D2;"></div>
        ${NRG.LOGO}
        <div id="n-word">MHÉVORA</div>
        <div id="n-words"><div>COMPRENDRE.</div><div>MAÎTRISER.</div><div>PROGRESSER.</div></div>
        <div id="n-baseline">${cfg.brand.baseline}</div><div id="n-cta">${cfg.brand.cta}</div></div>
      <div id="n-wipe"><div id="n-wp1" style="width:400px;left:-20px;background:#13243A"></div><div id="n-wp2" style="width:400px;left:340px;background:#2A8DD0"></div><div id="n-wp3" style="width:420px;left:700px;background:linear-gradient(#FFC48F,#FFAD66)"></div></div>
      <div id="n-flash"></div>`);
    const g = $('n-grain'), c = g.getContext('2d'), d = c.createImageData(300, 520);
    for (let i = 0; i < d.data.length; i += 4) { const v = rnd(i) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    c.putImageData(d, 0, 0); g.style.width = '1200px'; g.style.height = '2080px'; g.style.imageRendering = 'pixelated';
  }

  function start(cfg) {
    const B = 60 / (cfg.bpm || 120), BR = cfg.brand.t0;
    const BT = { wipe: BR, bars: [BR + .35, BR + .6, BR + .85], flame: BR + 1.1, triad: [BR + 1.6, BR + 2.1, BR + 2.6], base: BR + 3.1, cta: BR + 3.6, show: BR + .32 };
    const DUR = cfg.dur || BR + 5.1;
    const IMP = [...cfg.impacts, BT.flame];
    build(cfg);
    const shots = cfg.shots, type = cfg.type;
    const shotAt = (t) => shots.find((s) => t >= s.t0 && t < s.t1) || null;
    const srcOf = (k, i) => `file://${SRC[k]}/f${pad4(i)}.jpg`;
    const quiet = cfg.music.breaks || [];
    function shake(t) {
      let a = 0; for (const it of IMP) if (t >= it && t < it + .35) a = Math.max(a, 1 - (t - it) / .35);
      const s = shotAt(t); if (s && s.shake) a = Math.max(a, .6 * (1 - (t - s.t0) / (s.t1 - s.t0)));
      return [nz(t * 9, 1) * 18 * a, nz(t * 9, 2) * 14 * a, nz(t * 7, 3) * 1.2 * a];
    }
    // montée finale (cfg.build = [a, b]) : pulsations de plus en plus serrées, poussée du cadre, éclat blanc avant le logo
    const BUILD = cfg.build || null;
    function buildK(t) { return BUILD && t >= BUILD[0] && t < BUILD[1] ? (t - BUILD[0]) / (BUILD[1] - BUILD[0]) : -1; }
    function pulse(t) {
      const bk = buildK(t);
      if (bk >= 0) { const step = bk < .5 ? B : bk < .8 ? B / 2 : B / 4; return .012 + bk * .05 + (.02 + bk * .03) * Math.exp(-((t - BUILD[0]) % step) * 14); }
      if (t < cfg.drop || t >= BR || quiet.some(([a, b]) => t >= a && t < b)) return 0;
      return .02 * Math.exp(-((t - cfg.drop) % B) * 11);
    }
    function transition(s, t) {
      let dx = 0, blur = 0, fl = 0;
      const kin = clamp((t - s.t0) / .15);
      if (s.in === 'whipL' || s.in === 'whipR') { const d = s.in === 'whipL' ? 1 : -1; dx += (1 - Ez.out(kin)) * 1100 * d; blur += (1 - kin) * 70; }
      if (s.in === 'flash') fl = Math.max(fl, 1 - clamp((t - s.t0) / .2));
      const nx = shots[shots.indexOf(s) + 1];
      if (nx && nx.t0 === s.t1 && (nx.in === 'whipL' || nx.in === 'whipR')) { const d = nx.in === 'whipL' ? 1 : -1; const ko = clamp((s.t1 - t) / .1); dx -= (1 - ko) * (1 - ko) * 900 * d; blur += (1 - ko) * 60; }
      if (nx && nx.t0 === s.t1 && nx.in === 'flash') fl = Math.max(fl, Ez.in(clamp(1 - (s.t1 - t) / .12)));
      return { dx, blur, fl };
    }
    function worldShot(s, t) {
      const k = clamp((t - s.t0) / (s.t1 - s.t0));
      cfg.world(lerp(s.f0, s.f1, k), s);
      const e = s.ease === 'in' ? Ez.in(k) : k;
      const C0 = typeof s.c0 === 'function' ? s.c0() : s.c0, C1 = typeof s.c1 === 'function' ? s.c1() : s.c1;
      const c = C0.map((v, i) => lerp(v, C1[i], e));
      Eleve.camera(c[0], c[1], c[2], c[3], s.blur || 0);
      $('world').style.transform = `rotate(${(s.rot || 0) * (1 - .4 * k)}deg) scale(${1 + Math.abs(s.rot || 0) * .012})`;
      $('n-wash').style.opacity = s.wash ? clamp((t - s.t0) / .2) : 0;
    }
    function uiShot(s, t) {
      const k = clamp((t - s.t0) / (s.t1 - s.t0)), e = Ez.out(k);
      const i = Math.round(lerp(s.i0, s.i1, s.lin ? k : k)); const src = srcOf(s.src, i);
      const img = $('n-cimg'); if (img.dataset.s !== src) { img.src = src; img.dataset.s = src; }
      const c = s.c0.map((v, j) => lerp(v, s.c1[j], e)); const at = s.at || [540, 1180];
      const card = $('n-card'); card.style.transformOrigin = `${c[0]}px ${c[1]}px`;
      card.style.transform = `translate3d(${at[0] - c[0]}px, ${at[1] - c[1]}px, 0) rotateY(${c[3]}deg) rotateX(${c[4]}deg) scale(${c[2]})`;
      $('n-ub1').style.transform = `translate(${Math.sin(t * .9) * 120}px, ${Math.cos(t * .7) * 90}px)`;
      $('n-ub2').style.transform = `translate(${Math.cos(t * .8) * 120}px, ${Math.sin(t * .6) * 100}px)`;
      const hl = $('n-hl');
      if (s.hl) { const [x0, y0, x1, y1] = s.hl; const kh = Ez.out(clamp((t - s.t0 - .35) / .35)); Object.assign(hl.style, { left: x0 + 'px', top: y0 + 'px', width: (x1 - x0) + 'px', height: (y1 - y0) + 'px', opacity: kh, transform: `scale(${1.08 - .08 * kh})` }); }
      else hl.style.opacity = 0;
      const rp = $('n-ripple'); rp.style.opacity = 0;
      for (const tp of TAPS[s.src] || []) {
        if (tp.f < s.i0 - 2 || tp.f > s.i1) continue;
        const tt = s.i1 > s.i0 ? lerp(s.t0, s.t1, clamp((tp.f - s.i0) / (s.i1 - s.i0))) : s.t0;
        const kk = (t - tt + .05) / .45;
        if (kk > 0 && kk < 1) { rp.style.left = tp.x * 1082 + 'px'; rp.style.top = tp.y * 2402 + 'px'; rp.style.opacity = 1 - kk; rp.style.transform = `scale(${.5 + kk * .9})`; }
      }
    }
    function typeLayer(t) {
      const box = $('n-type');
      const it = type.find(([a, b]) => t >= a && t < b); const key = it ? type.indexOf(it) : -1;
      if (box.dataset.k !== String(key)) {
        box.dataset.k = key; box.innerHTML = '';
        if (it) {
          const [, , lines, o] = it; const size = o.size || 150, gap = size * (o.free ? 1.06 : o.card ? 1.42 : 1.34);
          const y0 = (o.y || 440) - (lines.length - 1) * gap / 2;
          lines.forEach((l, j) => { const d = document.createElement('div'); d.className = 'tl' + (o.free ? ' free' : '') + (o.card ? ' card' : ''); d.style.top = (y0 + j * gap - size * .62) + 'px';
            d.innerHTML = `<span class="w" style="font-size:${size}px">${l}</span>`; box.appendChild(d); });
          [...box.children].forEach((d) => { const w = d.firstChild.getBoundingClientRect().width; if (w > 1000) d.firstChild.style.fontSize = (size * 1000 / w) + 'px'; });
        }
      }
      if (!it) return;
      const [a, b, , o] = it; const st = o.stagger || .12;
      [...box.children].forEach((d, j) => {
        const k = clamp((t - a - j * st) / .2), out = clamp((t - (b - .07)) / .07);
        const sc = k < 1 ? lerp(o.card ? 1.25 : 1.55, 1, Ez.back(k)) : 1;
        d.style.opacity = clamp(k * 3) * (1 - out);
        d.style.transform = `translateY(${(1 - Ez.out(k)) * 30}px) scale(${sc}) skewX(${(1 - k) * -8}deg)`;
        d.style.filter = `blur(${(1 - k) * 10 + out * 8}px)`;
        const sk = d.querySelector('.strike'); if (sk) sk.style.setProperty('--sk', (104 * Ez.out(clamp((t - a - (o.strikeAt || .95)) / .3))) + '%');
      });
    }
    function brand(t) {
      ['n-wp1', 'n-wp2', 'n-wp3'].forEach((id, i) => { const k = clamp((t - BT.wipe - i * .06) / .5); $(id).style.transform = `translateY(${lerp(1950, -2700, Ez.inOut(k))}px)`; $(id).style.display = k > 0 && k < 1 ? 'block' : 'none'; });
      $('n-end').style.opacity = t >= BT.show ? 1 : 0; $('n-frame').style.opacity = t >= BT.show ? 0 : 1;
      if (t < BT.show) return;
      $('n-eb1').style.transform = `translate(${Math.sin(t * .6) * 60}px, ${Math.cos(t * .5) * 40}px)`;
      $('n-eb2').style.transform = `translate(${Math.cos(t * .55) * 60}px, ${Math.sin(t * .45) * 40}px)`;
      const bar = (id, t0) => { const k = Ez.back(clamp((t - t0) / .32)); $(id).setAttribute('transform', `translate(0 780) scale(1 ${Math.max(.001, k)}) translate(0 -780)`); $(id).style.opacity = clamp(k * 4); };
      bar('bar1', BT.bars[0]); bar('bar2', BT.bars[1]); bar('bar3', BT.bars[2]);
      const fk = Ez.back(clamp((t - BT.flame) / .35));
      $('flameIn').setAttribute('transform', `scale(${Math.max(.001, fk * .95 * (1 + Math.sin(t * 9) * .02))})`);
      $('haloC').style.opacity = clamp(fk) * (.65 + .1 * Math.sin(t * 3));
      const lp = t >= BT.flame ? Math.exp(-(t - BT.flame) * 6) : 0; $('n-logo').style.transform = `scale(${1 + .06 * lp})`;
      const w = clamp((t - BT.flame) / .25);
      $('n-word').style.opacity = w; $('n-word').style.transform = `scale(${lerp(1.5, 1, Ez.back(w))})`; $('n-word').style.filter = `blur(${(1 - w) * 10}px)`;
      [...$('n-words').children].forEach((d, i) => { const k = clamp((t - BT.triad[i]) / .2); d.style.opacity = clamp(k * 3); d.style.transform = `scale(${lerp(1.6, 1, Ez.back(k))})`; d.style.filter = `blur(${(1 - k) * 8}px)`; });
      const bl = Ez.out(clamp((t - BT.base) / .3)); $('n-baseline').style.opacity = bl; $('n-baseline').style.transform = `translateY(${(1 - bl) * 24}px)`;
      const ct = Ez.back(clamp((t - BT.cta) / .35)); $('n-cta').style.opacity = clamp(ct * 2); $('n-cta').style.transform = `translateX(-50%) scale(${.8 + .2 * ct})`;
    }
    window.CUES = {
      bpm: cfg.bpm || 120, dur: DUR, drop: cfg.drop, impacts: IMP, music: cfg.music,
      cuts: shots.map((s) => ({ t: s.t0, kind: s.in })),
      taps: shots.filter((s) => s.k === 'u').flatMap((s) => (TAPS[s.src] || []).filter((tp) => tp.f >= s.i0 - 2 && tp.f <= s.i1).map((tp) => (s.i1 > s.i0 ? lerp(s.t0, s.t1, clamp((tp.f - s.i0) / (s.i1 - s.i0))) : s.t0))),
      words: type.map(([a]) => a), wipe: BT.wipe, bars: BT.bars, flame: BT.flame, triad: BT.triad, cta: BT.cta, drops: cfg.dropsAt || [], build: BUILD,
    };
    let measured = false;
    window.render = function (t) {
      if (!measured) { Eleve.nbMeasure(); if (cfg.measure) cfg.measure(); measured = true; }
      const s = shotAt(t);
      if (s) {
        $('world').style.display = s.k === 'w' ? 'block' : 'none'; if ($('grade')) $('grade').style.display = s.k === 'w' ? 'block' : 'none';
        $('n-ui').style.display = s.k === 'u' ? 'block' : 'none';
        if (s.k === 'w') worldShot(s, t); else { uiShot(s, t); $('n-wash').style.opacity = 0; }
        const tr = transition(s, t), [sx, sy, sr] = shake(t), p = pulse(t);
        $('n-frame').style.transform = `translate(${tr.dx + sx}px, ${sy}px) rotate(${sr}deg) scale(${1 + p})`;
        $('n-mbB').setAttribute('stdDeviation', `${tr.blur} 0`);
        $('n-frame').style.filter = tr.blur > .5 ? 'url(#n-mb)' : 'none';
        const bk = buildK(t), white = bk >= 0 ? Math.pow(clamp((bk - .82) / .18), 2) * .9 : 0;
        $('n-flash').style.opacity = Math.max(tr.fl, white, ...(cfg.flashes || []).map((f) => win(t, f, f + .02, .03, .16) * .55));
      }
      $('n-labTag').style.opacity = cfg.tag ? win(t, cfg.tag.t0, cfg.tag.t1, .15, .1) : 0;
      $('n-grain').style.transform = `translate(${-rnd(Math.floor(t * 30)) * 60}px, ${-rnd(Math.floor(t * 30) + 7) * 60}px)`;
      typeLayer(t);
      if (cfg.extra) cfg.extra(t);
      brand(t);
      if (t >= BT.show) $('n-flash').style.opacity = t >= BT.flame ? Math.exp(-(t - BT.flame) * 9) * .35 : 0;
    };
    window.render(0);
  }
  window.NRG = { start, LOGO: `<svg id="n-logo" viewBox="0 0 1024 1024">
    <defs>
      <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC48F"/><stop offset=".55" stop-color="#FFAD66"/><stop offset="1" stop-color="#E9853A"/></linearGradient>
      <linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34475F"/><stop offset="1" stop-color="#22344B"/></linearGradient>
      <linearGradient id="f2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC0F2"/><stop offset="1" stop-color="#2A8DD0"/></linearGradient>
      <linearGradient id="f3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC48F"/><stop offset=".45" stop-color="#FFD9B3"/><stop offset="1" stop-color="#6CC0F2"/></linearGradient>
      <radialGradient id="halo"><stop offset="0" stop-color="#FFAD66" stop-opacity=".55"/><stop offset="1" stop-color="#FFAD66" stop-opacity="0"/></radialGradient>
    </defs>
    <g id="bar1"><rect x="262" y="610" width="120" height="170" rx="60" fill="url(#d1)"/></g>
    <g id="bar2"><rect x="452" y="490" width="120" height="290" rx="60" fill="url(#f2)"/></g>
    <g id="bar3"><rect x="642" y="390" width="120" height="390" rx="60" fill="url(#f3)"/></g>
    <circle id="haloC" cx="702" cy="225" r="170" fill="url(#halo)"/>
    <g transform="translate(702 225)"><g id="flameIn">
      <path d="M0 -100 C 20 -60 62 -30 62 22 C 62 66 34 96 0 96 C -34 96 -62 66 -62 22 C -62 -6 -46 -28 -30 -44 C -28 -18 -16 -6 -2 -2 C 4 -36 -2 -70 0 -100 Z" fill="url(#fl)"/>
      <path d="M0 -6 C 10 14 28 30 28 52 C 28 72 15 84 0 84 C -15 84 -28 72 -28 52 C -28 36 -14 22 0 -6 Z" fill="#FFF1D6" opacity=".9"/>
    </g></g>
  </svg>` };
})();

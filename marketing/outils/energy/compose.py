"""Musique et sound design originaux des publicités ENERGY (120 BPM), entièrement synthétisés :
aucune œuvre existante, aucun échantillon externe. Version générique de mhevora-energy-01/audio/compose.py.
Tout est piloté par cues.json (écrit par outils/energy/render.cjs) : drop, coupes, tapotements, mots,
impacts, signature, et cues.music = {key, breaks, half, risers, dips}.
Usage : python3 -I compose.py <cues.json> <dossier de sortie>  → musique.wav et effets.wav (48 kHz stéréo)
"""
import json, sys, wave
import numpy as np

SR = 48000
C = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
BPM = C['bpm']; B = 60 / BPM; DUR = C['dur']; DROP = C['drop']
N = int(SR * DUR)
rng = np.random.default_rng(7)

# ---------------- outils ----------------
def t_(d): return np.arange(int(SR * d)) / SR
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def spectral(x, fn):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * fn(f), len(x))
def lowpass(x, fc, o=2): return spectral(x, lambda f: 1 / np.sqrt(1 + (f / fc) ** (2 * o)))
def highpass(x, fc, o=2): return spectral(x, lambda f: 1 / np.sqrt(1 + (fc / np.maximum(f, 1e-3)) ** (2 * o)))
def bandpass(x, lo, hi, o=2): return highpass(lowpass(x, hi, o), lo, o)
def norm(x): return x / (np.max(np.abs(x)) + 1e-9)
def bus(): return np.zeros((N, 2))
def add(buf, sig, at, gain=1.0, pan=0.0):
    i = int(round(at * SR))
    if sig.ndim == 1: sig = np.stack([sig * np.sqrt((1 - pan) / 2), sig * np.sqrt((1 + pan) / 2)], 1) * np.sqrt(2)
    if i >= len(buf) or i + len(sig) <= 0: return
    if i < 0: sig = sig[-i:]; i = 0
    s = sig[: len(buf) - i] * gain
    buf[i:i + len(s)] += s
def env(n, a, r):
    e = np.ones(n); na = max(1, min(n // 2, int(a * SR))); nr = max(1, min(n // 2, int(r * SR)))
    e[:na] = np.linspace(0, 1, na) ** 2; e[-nr:] *= np.linspace(1, 0, nr) ** 2; return e

# ---------------- instruments ----------------
def kick(d=.42, punch=1.0):
    tt = t_(d); f = 46 + 120 * np.exp(-tt * 34)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7.5)
    s += punch * .35 * bandpass(rng.standard_normal(len(tt)), 1500, 6000) * np.exp(-tt * 160)
    return np.tanh(s * 1.6) * .8
def clap():
    n = int(.32 * SR); x = bandpass(rng.standard_normal(n), 900, 5200); tt = t_(.32)
    e = sum(np.exp(-np.maximum(0, tt - o) * 200) * (tt >= o) for o in (0, .011, .022)) * .6 + np.exp(-tt * 18) * .5
    return norm(x * e) * .8
def hat(open_=False):
    d = .22 if open_ else .045; tt = t_(d); x = highpass(rng.standard_normal(len(tt)), 7500)
    return norm(x) * np.exp(-tt * (14 if open_ else 95))
def tick(): tt = t_(.03); return np.sin(2 * np.pi * 3900 * tt) * np.exp(-tt * 220)
def saw(f, d, voices=(-.11, 0, .11), top=9000):
    tt = t_(d); s = np.zeros_like(tt)
    for det in voices:
        ff = f * 2 ** (det / 12); kmax = int(min(top, SR / 2.2) / ff)
        ph = rng.uniform(0, 6.28)
        for k in range(1, max(2, kmax)): s += np.sin(2 * np.pi * ff * k * tt + ph * k) / k
    return s / len(voices)
def stab(chord, d=.3, bright=3200):
    s = sum(saw(hz(m), d) for m in chord) / len(chord)
    tt = t_(d); s = lowpass(s, bright, 2) * np.exp(-tt * 6) * env(len(tt), .004, .05)
    return s
def padc(chord, d, fc=1400):
    s = sum(saw(hz(m), d, (-.08, .08), 5000) for m in chord) / len(chord)
    return lowpass(s, fc, 2) * env(int(SR * d), .25, .4)
def pluck(f, d=.22):
    tt = t_(d); s = sum(np.sin(2 * np.pi * f * k * tt) / k for k in (1, 3, 5, 7)) * np.exp(-tt * 16)
    n = int(.002 * SR); s[:n] *= np.linspace(0, 1, n); return lowpass(s, 5000)
def sub(f, d):
    tt = t_(d); s = np.sin(2 * np.pi * f * tt) + .25 * np.sin(4 * np.pi * f * tt)
    return np.tanh(1.8 * s) * env(len(tt), .005, .04) * .7
def whoosh(d=.32, lo=300, hi=6000, up=True):
    n = int(d * SR); x = rng.standard_normal(n); tt = np.linspace(0, 1, n)
    out = np.zeros(n); seg = 2048
    for i in range(0, n, seg):                     # bande qui balaie
        k = tt[i] if up else 1 - tt[i]; c = lo * (hi / lo) ** k
        out[i:i + seg] = bandpass(x[i:i + seg], c * .6, c * 1.6, 1)
    return norm(out) * np.sin(np.pi * tt) ** 1.4
def riser(d):
    n = int(d * SR); tt = np.linspace(0, 1, n)
    nz = whoosh(d, 200, 9000, True) * tt ** 1.5
    f = 180 * (8 ** tt); tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * tt ** 2 * .35
    return nz + tone
def reverb(x, d=1.4, dec=3.2, wet=.25):
    ir = rng.standard_normal(int(d * SR)) * np.exp(-t_(d) * dec); ir = lowpass(ir, 4000); ir = highpass(ir, 180); ir /= np.sqrt((ir ** 2).sum())
    y = np.stack([spectral_conv(x[:, c] if x.ndim == 2 else x, ir) for c in range(2)], 1)
    return y * wet
def spectral_conv(a, b):
    n = len(a) + len(b); m = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(a, m) * np.fft.rfft(b, m), m)[:len(a)]
def impact(big=1.0):
    d = 1.6; tt = t_(d)
    boom = np.sin(2 * np.pi * np.cumsum(38 + 90 * np.exp(-tt * 18)) / SR) * np.exp(-tt * 2.6)
    crack = bandpass(rng.standard_normal(len(tt)), 600, 9000) * np.exp(-tt * 22)
    return np.tanh((boom * 1.2 + crack * .5) * big * 1.4) * .9
def click(): tt = t_(.05); return (np.sin(2 * np.pi * 2600 * tt) * np.exp(-tt * 120) + .5 * np.sin(2 * np.pi * 5200 * tt) * np.exp(-tt * 200))
def thump(): tt = t_(.18); return np.sin(2 * np.pi * np.cumsum(90 + 140 * np.exp(-tt * 40)) / SR) * np.exp(-tt * 22)
def pop(f=880): tt = t_(.16); return np.sin(2 * np.pi * np.cumsum(f * (1 + .5 * np.exp(-tt * 40))) / SR) * np.exp(-tt * 24)
def shimmer(d=2.5):
    s = sum(np.sin(2 * np.pi * hz(m) * t_(d)) * np.exp(-t_(d) * (1.2 + i * .3)) for i, m in enumerate((84, 87, 91, 94, 96)))
    return s / 5

music, drums, fx = bus(), bus(), bus()
M = C.get('music', {})
KEYS = {'Cm': 0, 'C#m': 1, 'Dm': 2, 'D#m': 3, 'Ebm': 3, 'Em': 4, 'Fm': 5, 'F#m': -6, 'Gm': -5, 'G#m': -4, 'Am': -3, 'Bbm': -2, 'Bm': -1}
TR = KEYS.get(M.get('key', 'Cm'), 0)
BREAKS = M.get('breaks', []); HALF = M.get('half', []); RISERS = M.get('risers', []); DIPS = M.get('dips', [])
WIPE = C['wipe']; FLAME = C['flame']
def T(ms): return [m + TR for m in ms]

# ---------------- harmonie : mineur, i – VI – III – VII (1 accord = 1 mesure = 4 temps) ----------------
CH = [(T([60, 63, 67]), 36 + TR), (T([56, 60, 63]), 32 + TR), (T([63, 67, 70]), 39 + TR), (T([58, 62, 65]), 34 + TR)]
def chord_at(t): return CH[int(max(0, t - DROP) // (4 * B)) % 4]
def inside(t, spans): return any(a <= t < b for a, b in spans)

# --- intro 0 → drop : tension (battement, tic-tac, nappe filtrée, montée) ---
add(music, padc(T([48, 55, 60, 63]), DROP, 700), 0.25, .3)
for i in range(int(round(DROP / B))): add(drums, lowpass(kick(.35, .2), 900), i * B, .55 if i % 2 == 0 else .3)
for i in range(int(round(DROP / B * 2))): add(drums, tick(), i * B / 2 + B / 4, .12 if i % 2 else .2, pan=.3 if i % 2 else -.3)
for i, at in enumerate(np.arange(DROP - 2.0, DROP - 1.0, B / 2)): add(drums, clap(), at, .18 + i * .03)
rolls = list(np.arange(DROP - 1.0, DROP - .5, B / 4)) + list(np.arange(DROP - .5, DROP - .125, B / 8))
for i, at in enumerate(rolls): add(drums, clap(), at, .12 + .3 * i / len(rolls))
add(fx, riser(1.0), DROP - 1.1, .55)
for k, m in enumerate((72, 75, 79, 77)):
    if k < DROP - 1: add(music, pluck(hz(m + TR), .5), float(k), .25)

# --- groove ---
def groove(a, b, kick_on=True, half=False, hats=True, light=False):
    t = a
    while t < b - 1e-6:
        beat = int(round((t - DROP) / B))
        ch, root = chord_at(t)
        if kick_on and (not half or beat % 2 == 0): add(drums, kick(), t, .95)
        if beat % 2 == 1 and not half: add(drums, clap(), t, .5)
        if half and beat % 4 == 2: add(drums, clap(), t, .55)
        if hats:
            for j in range(4):
                add(drums, hat(), t + j * B / 4, (.16 if j % 2 else .1) * (.7 if light else 1), pan=.25 if j % 2 else -.15)
            add(drums, hat(True), t + B / 2, .12 * (.7 if light else 1), pan=.2)
        for j in range(2): add(music, sub(hz(root + (12 if j == 1 and beat % 4 == 3 else 0)), B / 2 * .9), t + j * B / 2, .42)
        if not light: add(music, stab([m + 12 for m in ch], .28), t + B / 2, .22)
        for j in range(4):
            m = (ch + [ch[0] + 12])[(beat * 4 + j) % 4] + 12
            add(music, pluck(hz(m)), t + j * B / 4, .09 if light else .12, pan=-.35 if j % 2 else .35)
        t += B
BUILD = C.get('build')                            # montée finale avant le logo (facultative)
GEND = BUILD[0] if BUILD else WIPE + 1.0          # sinon le groove porte encore la première seconde de la signature
t = DROP
while t < GEND - 1e-6:
    if inside(t, BREAKS): groove(t, t + B, kick_on=False, light=True)
    elif inside(t, HALF): groove(t, t + B, half=True)
    else: groove(t, t + B)
    t += B
for a, b in BREAKS:
    ch, _ = chord_at(a); add(music, padc(ch + [ch[0] + 10], b - a + .2, 1800), a, .35)
    if b - a >= 1.5: add(fx, riser(1.0), b - 1.0, .5)
for a, b in HALF:
    ch, _ = chord_at(a); add(music, padc(ch + [ch[0] + 7], b - a, 2200), a, .35)
    for i, at in enumerate(np.arange(b - .5, b, B / 4)): add(drums, clap(), at, .15 + .06 * i)
for r in RISERS:
    if abs(r - DROP) > .01: add(fx, riser(.9), r - 1.0, .45)

# --- montée finale : grosse caisse qui se resserre, roulement qui accélère, nappe qui s'ouvre, riser, silence ---
if BUILD:
    a, b = BUILD; L = b - a; ch, root = chord_at(a)
    add(fx, riser(L), a, .7)
    t = a
    while t < b - .3:
        k = (t - a) / L; step = B if k < .5 else B / 2 if k < .8 else B / 4
        add(drums, kick(.3, .8), t, .55 + .4 * k)
        add(music, sub(hz(root + int(k * 12)), step * .8), t, .32)
        t += step
    t = a
    while t < b - .3:
        k = (t - a) / L; step = B / 2 if k < .5 else B / 4 if k < .8 else B / 8
        add(drums, clap(), t, .12 + .42 * k, pan=.2 if int(t / step) % 2 else -.2)
        for j in range(2): add(drums, hat(), t + j * step / 2, .08 + .1 * k)
        t += step
    for i, t0 in enumerate(np.arange(a, b - .3, B)):
        k = (t0 - a) / L
        add(music, padc([m + 12 + int(k * 7) for m in ch], B * 1.02, 700 + 6000 * k * k), t0, .18 + .2 * k)
        add(music, stab([m + 12 + int(k * 7) for m in ch], .22, 2000 + 5000 * k), t0 + B / 2, .12 + .15 * k)

# --- signature : barres, flamme, mots, accord final ---
add(fx, whoosh(.55, 200, 7000, True), WIPE - .3, .55)
for i, at in enumerate(C['bars']): add(music, pop(hz(72 + TR + 4 * i)), at, .35); add(drums, kick(.3, .5), at, .5)
FIN = T([63, 67, 70, 74, 79])                     # relatif majeur 9 : ouverture lumineuse
add(music, padc(FIN, 4.0, 2600), FLAME, .3)
add(music, sub(hz(39 + TR), 1.6) * np.exp(-t_(1.6) * 2.2), FLAME, .45)
add(music, shimmer(3.5), FLAME + .02, .35)
for i, at in enumerate(C['triad']):
    add(drums, kick(.4), at, .8); add(music, stab([FIN[i % 3] + 12, FIN[(i + 1) % 3] + 12], .35, 4000), at, .3)
t = C['triad'][-1] + B
while t < DUR - .6:
    add(drums, kick(.35, .6), t, .55); add(drums, hat(), t + B / 2, .1); t += B
add(music, pop(hz(84 + TR)), C['cta'], .3)

# ---------------- bruitages calés sur le montage ----------------
BIG = {0.0, DROP, FLAME} | ({WIPE} if BUILD else set())
for it in C['impacts']: add(fx, impact(1.0 if it in BIG else .75), it, 1.0 if it in (0.0, DROP) or it in BIG - {FLAME} else .6)
add(drums, kick(.5, 1.2), 0.0, 1.0)
for c in C['cuts']:
    if c['kind'] in ('whipL', 'whipR'): add(fx, whoosh(.3, 400, 7000, True), c['t'] - .18, .35, pan=.6 if c['kind'] == 'whipL' else -.6)
    elif c['kind'] == 'flash' and c['t'] > 0: add(fx, whoosh(.25, 2000, 10000, True), c['t'] - .22, .2)
for at in C['taps']: add(fx, click(), at, .4)
for at in C['words']: add(fx, thump(), at, .25)
add(fx, whoosh(.6, 150, 3000, False), WIPE + .25, .3)

# ---------------- mixage ----------------
tt = np.arange(N) / SR
duck = np.ones(N)
for k in np.arange(DROP, GEND, B):
    if inside(k, BREAKS): continue
    m = (tt >= k) & (tt < k + B); duck[m] = np.minimum(duck[m], 1 - .55 * np.exp(-(tt[m] - k) * 10))
music *= duck[:, None]
gap = (tt >= DROP - .125) & (tt < DROP); music[gap] *= .05; drums[gap] *= .0
if BUILD:
    g2 = (tt >= BUILD[1] - .25) & (tt < BUILD[1]); music[g2] *= .03; drums[g2] *= 0
for a, b in DIPS:
    dip = (tt >= a) & (tt < b); music[dip] *= .45
music += reverb(music, wet=.18); fx += reverb(fx, d=1.0, dec=4, wet=.2)
end = np.ones(N); ne = int(1.3 * SR); end[-ne:] = np.linspace(1, 0, ne) ** 2
music *= end[:, None]; drums *= end[:, None]; fx *= end[:, None]

def write(path, x, peak=.89):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
write(f'{OUT}/musique.wav', music + drums)
write(f'{OUT}/effets.wav', fx)
print('ok', DUR, 's, tonalité', M.get('key', 'Cm'))

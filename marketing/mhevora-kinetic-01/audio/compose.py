"""Musique et sound design originaux de la publicité KINETIC 01, entièrement synthétisés (aucune œuvre existante,
aucun échantillon externe). Les bruitages sont calés sur l'image : scenes/render.cjs écrit cues.json depuis window.CUES.
Usage : python3 -I compose.py <cues.json> <dossier de sortie>  → musique.wav et effets.wav (48 kHz stéréo)
"""
import json, sys, wave
import numpy as np

SR = 48000
C = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
BPM = C['bpm']; B = 60 / BPM; DUR = C['dur']; 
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
M = C['music']
KEYS = {'Cm': 0, 'Dm': 2, 'Em': 4, 'Fm': 5, 'Gm': -5, 'Am': -3}
TR = KEYS.get(M.get('key', 'Cm'), 0)
def T(ms): return [m + TR for m in ms]
CH = [(T([60, 63, 67]), 36 + TR), (T([56, 60, 63]), 32 + TR), (T([63, 67, 70]), 39 + TR), (T([58, 62, 65]), 34 + TR)]
DROP = M['drop']
def chord_at(t): return CH[int(max(0, t) // (4 * B)) % 4]

def beat_loop(a, b, step, fn):
    t = a
    while t < b - 1e-6: fn(t, int(round((t - a) / step))); t += step

# ---------------- 0 → 3 s : accroche (énergique dès l'impact du téléphone) ----------------
a0, b0 = M['intro']
def hook(t, i):
    ch, root = chord_at(t); k = (t - a0) / (b0 - a0)
    add(drums, kick(), t, .9)
    if i % 2 == 1: add(drums, clap(), t, .35)
    for j in range(2): add(drums, hat(), t + j * B / 2 + B / 4, .1)
    add(music, sub(hz(root), B * .9), t, .4)
    add(music, stab([m + 12 for m in ch], .26, 900 + 3500 * k), t + B / 2, .2)
beat_loop(.3, b0 - .5, B, hook)
add(fx, riser(.6), b0 - .62, .5)
# ---------------- 3 → 6 s : le problème (tension, croches serrées) ----------------
a1, b1 = M['tension']
def tension(t, i):
    ch, root = chord_at(t)
    add(drums, kick(.35, .6), t, .7 if i % 2 == 0 else .45)
    for j in range(4): add(drums, tick(), t + j * B / 4, .14, pan=.3 if j % 2 else -.3)
    for j in range(2): add(music, stab([m + 12 for m in ch[:2]], .12, 2600), t + j * B / 2, .14, pan=-.2 if j else .2)
    add(music, sub(hz(root), B * .45), t, .3)
beat_loop(a1, b1 - .5, B, tension)
rolls = list(np.arange(b1 - 1.0, b1 - .5, B / 4)) + list(np.arange(b1 - .5, b1 - .125, B / 8))
for i, at in enumerate(rolls): add(drums, clap(), at, .1 + .3 * i / len(rolls))
add(fx, riser(1.1), b1 - 1.2, .6)
# ---------------- groove ----------------
def groove(t, i, var=0):
    ch, root = chord_at(t); beat = int(round((t - DROP) / B))
    add(drums, kick(), t, .95)
    if beat % 2 == 1: add(drums, clap(), t, .5)
    for j in range(4): add(drums, hat(), t + j * B / 4, (.16 if j % 2 else .1), pan=.25 if j % 2 else -.15)
    add(drums, hat(True), t + B / 2, .12, pan=.2)
    for j in range(2): add(music, sub(hz(root + (12 if j == 1 and beat % 4 == 3 else 0)), B / 2 * .9), t + j * B / 2, .42)
    add(music, stab([m + 12 for m in ch], .28), t + B / 2, .2)
    arp = (ch + [ch[0] + 12])
    for j in range(4):
        m = arp[(beat * 4 + j) % 4] + (24 if var else 12)
        add(music, pluck(hz(m), .18 if var else .22), t + j * B / 4, .12 if not var else .14, pan=-.35 if j % 2 else .35)
for gi, (a, b) in enumerate(M['groove']): beat_loop(a, b, B, lambda t, i, v=gi: groove(t, i, v))
add(music, padc(T([60, 63, 67, 72]), 4.0, 1600), M['groove'][1][0], .25)
# ---------------- montée finale ----------------
a2, b2 = M['build']; L = b2 - a2
add(fx, riser(L), a2, .75)
t = a2
while t < b2 - .2:
    k = (t - a2) / L; step = B if k < .4 else B / 2 if k < .75 else B / 4
    ch, root = chord_at(a2)
    add(drums, kick(.3, .8), t, .6 + .35 * k); add(music, sub(hz(root + int(k * 12)), step * .8), t, .32)
    add(music, stab([m + 12 + int(k * 7) for m in ch], .16, 1800 + 6000 * k), t, .12 + .14 * k)
    t += step
t = a2
while t < b2 - .2:
    k = (t - a2) / L; step = B / 2 if k < .4 else B / 4 if k < .75 else B / 8
    add(drums, clap(), t, .12 + .4 * k, pan=.2 if int(t / step) % 2 else -.2); add(drums, hat(), t, .08 + .1 * k); t += step
# ---------------- signature ----------------
E0 = M['end']; FIN = T([63, 67, 70, 74, 79])
add(music, padc(FIN, 5.0, 2600), E0 + .5, .3)
add(music, sub(hz(39 + TR), 2.0) * np.exp(-t_(2.0) * 1.6), E0, .5)
add(music, shimmer(4.0), E0 + .5, .35)
for i, at in enumerate([E0 + .2, E0 + .35, E0 + .5]): add(music, pop(hz(72 + TR + 4 * i)), at, .3)
for i, at in enumerate([23.75, 24.25, 24.75]):
    add(drums, kick(.4), at, .75); add(music, stab([FIN[i % 3] + 12, FIN[(i + 1) % 3] + 12], .35, 4000), at, .3)
for at in np.arange(E0 + 1.0, 23.75, B): add(drums, kick(.3, .5), at, .4); add(drums, hat(), at + B / 2, .08)
# coup final fort à 25,25 s : aspiration inversée, puis impact, accord et basse
F = M['final']
sw = riser(.4)[::-1].copy() if False else whoosh(.38, 300, 9000, True)
add(fx, sw, F - .38, .45)
add(fx, impact(1.2), F, 1.0); add(drums, kick(.6, 1.2), F, 1.0)
add(music, stab([m + 12 for m in FIN[:4]], 1.2, 5000) * np.exp(-t_(1.2) * 1.5), F, .45)
add(music, sub(hz(27 + TR), 1.6) * np.exp(-t_(1.6) * 2.0), F, .55)

# ---------------- bruitages calés sur l'image ----------------
for it in C['impacts']:
    if it in (F,): continue
    add(fx, impact(1.0 if it in (C['impacts'][0], DROP, E0) else .7), it, .9 if it in (C['impacts'][0], DROP, E0) else .55)
for c in C['whoosh']: add(fx, whoosh(.32, 400, 8000, True), c['t'] - .1, .4 * c['g'], pan=c['pan'])
for c in C['swish']: add(fx, whoosh(.18, 1500, 9000, True), c['t'] - .05, .25 * c['g'] / .35 * .35, pan=c['pan'])
for c in C['pop']: add(fx, pop(880 + 220 * (hash(round(c['t'], 2)) % 3)), c['t'], .35 * c['g'] / .4, pan=c['pan'])
for c in C['click']: add(fx, click(), c['t'], .45 * c['g'] / .5, pan=c['pan'])
for c in C['thump']: add(fx, thump(), c['t'], .5 * c['g'] / .5, pan=c['pan'])

# ---------------- mixage ----------------
tt = np.arange(N) / SR
duck = np.ones(N)
for k in list(np.arange(.3, b0 - .5, B)) + list(np.arange(DROP, M['groove'][-1][1], B)):
    m = (tt >= k) & (tt < k + B); duck[m] = np.minimum(duck[m], 1 - .5 * np.exp(-(tt[m] - k) * 10))
music *= duck[:, None]
for g0, g1 in [(b1 - .125, b1), (b2 - .2, b2)]:
    g = (tt >= g0) & (tt < g1); music[g] *= .04; drums[g] *= 0
music += reverb(music, wet=.18); fx += reverb(fx, d=1.0, dec=4, wet=.2)
end = np.ones(N); ne = int(1.2 * SR); end[-ne:] = np.linspace(1, 0, ne) ** 2
music *= end[:, None]; drums *= end[:, None]; fx *= end[:, None]
def write(path, x, peak=.89):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
write(f'{OUT}/musique.wav', music + drums)
write(f'{OUT}/effets.wav', fx)
print('ok', DUR)

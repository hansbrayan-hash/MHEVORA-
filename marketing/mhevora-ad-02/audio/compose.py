"""Musique originale de la publicité MHÉVORA n°2 (30 s), entièrement synthétisée : aucune œuvre existante.
Usage : python3 -I compose.py <dossier de sortie>  → musique.wav et effets.wav (48 kHz stéréo).
Acte 1 sombre (la nuit, l'horloge), acte 2 percutant (l'accroche), réveil lumineux, groove clair, fin en cloches.
"""
import sys, wave
import numpy as np
SR = 48000; DUR = 30.0; N = int(SR * DUR)
rng = np.random.default_rng(11)
BEAT = 60 / 100; BAR = 4 * BEAT
def t_(d): return np.arange(int(SR * d)) / SR
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)

def spectral(x, fn):
    """Filtre par masque fréquentiel (fn(freqs) -> gain)."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * fn(f), len(x))

def lowpass(x, fc, order=2): return spectral(x, lambda f: 1 / np.sqrt(1 + (f / fc) ** (2 * order)))
def highpass(x, fc, order=2): return spectral(x, lambda f: 1 / np.sqrt(1 + (fc / np.maximum(f, 1e-3)) ** (2 * order)))
def bandpass(x, lo, hi): return highpass(lowpass(x, hi), lo)

def add(buf, sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= len(buf): return
    s = sig[: len(buf) - i] * gain
    buf[i:i + len(s), 0] += s * np.sqrt((1 - pan) / 2) * np.sqrt(2)
    buf[i:i + len(s), 1] += s * np.sqrt((1 + pan) / 2) * np.sqrt(2)

def env(n, a, r, hold=None):
    e = np.ones(n)
    na = max(1, min(n // 2, int(a * SR))); e[:na] = np.linspace(0, 1, na) ** 2
    nr = max(1, min(n // 2, int(r * SR))); e[-nr:] *= np.linspace(1, 0, nr) ** 1.5
    return e


music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
def pad(chord, start, d, gain, oct=12):
    tt = t_(d); sig = np.zeros_like(tt)
    for m in chord:
        for det in (-0.08, 0.0, 0.08):
            f = hz(m + oct) * 2 ** (det / 12)
            sig += np.sin(2 * np.pi * f * tt + rng.uniform(0, 6.28)) + 0.15 * np.sin(4 * np.pi * f * tt)
    add(music, lowpass(sig, 1800) * env(len(tt), 0.8, 0.8) / 20, start, gain, pan=rng.uniform(-.2, .2))
def kick(dec=9):
    tt = t_(0.4); f = 42 + 80 * np.exp(-tt * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * dec)
def noise_burst(d, lo, hi, dec):
    s = bandpass(rng.standard_normal(int(d * SR)), lo, hi); s /= np.max(np.abs(s)) + 1e-9
    return s * np.exp(-t_(d) * dec)
def kalimba(f, d=1.3):
    tt = t_(d)
    s = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 4.2) + 0.35 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 22) + 0.12 * np.sin(4 * np.pi * f * tt) * np.exp(-tt * 9)
    n = int(0.004 * SR); s[:n] *= np.linspace(0, 1, n); return s
def bell(f, d=4.5):
    tt = t_(d)
    return sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * k) for r, a, k in ((1, 1, 1.1), (2.76, .35, 2.2), (5.4, .18, 4), (8.93, .08, 6)))
def riser(d, lo=300, hi=7000):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = n // 24
    for i in range(24):
        fc = lo * (hi / lo) ** (i / 23)
        out[i * seg:(i + 1) * seg] = bandpass(x[i * seg:(i + 2) * seg], fc * .6, fc * 1.6)[:seg] * (i / 23) ** 1.6
    return out / (np.max(np.abs(out)) + 1e-9)
def whoosh(d=0.7, lo=400, hi=5000):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = n // 30
    for i in range(30):
        fc = lo * (hi / lo) ** np.sin(np.pi * (i / 29) / 2)
        out[i * seg:(i + 1) * seg] = bandpass(x[i * seg:(i + 2) * seg], fc * .5, fc * 1.5)[:seg]
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return out * e / (np.max(np.abs(out * e)) + 1e-9)
def impact():
    tt = t_(1.6)
    sub = np.sin(2 * np.pi * np.cumsum(38 + 70 * np.exp(-tt * 18)) / SR) * np.exp(-tt * 2.6)
    return sub + 0.5 * lowpass(rng.standard_normal(len(tt)), 900) * np.exp(-tt * 14)
def blip(f=1400):
    tt = t_(0.18); return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 30) + 0.5 * np.sin(2 * np.pi * f * 1.5 * tt) * np.exp(-tt * 40)

# ---- Acte 1 (0 → 9,4 s) : nuit, mineur, horloge ----
DARK = [[45, 52, 55, 59, 60], [41, 48, 52, 55, 57], [43, 50, 53, 57, 59], [40, 47, 52, 55, 59]]  # Am9, Fmaj7, G6, Em7
for k in range(4):
    pad(DARK[k], k * BAR, BAR + .6, .5, oct=0)
for b in range(int(9.4 / BEAT)):
    at = b * BEAT
    add(music, noise_burst(.03, 2500, 7000, 160), at, .05 if at < 5.8 else .0, pan=-.3)   # tic-tac
    if b % 4 == 0 and at > 1.2: add(music, kick(12), at, .30)
    if b % 4 == 2 and at > 3.0: add(music, noise_burst(.12, 1200, 5000, 30), at, .05)
for i, m in enumerate([69, 72, 76, 74, 72, 69, 67, 64]):  # petite mélodie de kalimba, mélancolique
    at = 1.2 + i * BEAT * 2 * .5 * 2
    if at < 9.2: add(music, kalimba(hz(m)), at, .10, pan=.3 if i % 2 else -.3)
# l'horloge qui s'emballe (5,8 → 8,4 s)
x = 5.8
while x < 8.4:
    add(sfx, noise_burst(.03, 2500, 7000, 160), x, .10, pan=-.4); x += max(.05, .3 - (x - 5.8) * .1)
# téléphone qui vibre + notifications
for at in np.arange(2.9, 5.4, .55):
    tt = t_(.28); add(sfx, np.sin(2 * np.pi * 160 * tt) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 22 * tt))) * env(len(tt), .01, .05), at, .12, pan=.5)
for i in range(3): add(sfx, blip(1300 + i * 220), 3.0 + i * .55, .10, pan=.5)
# stylo qui tapote, points d'interrogation
for i in range(int((7.6 - 6.0) / .224)): add(sfx, noise_burst(.02, 1500, 4000, 200), 6.0 + i * .224, .06, pan=-.2)
for i in range(3): add(sfx, blip(700 - i * 80), 6.1 + i * .35, .08)

# ---- Acte 2 (9,4 → 13,9 s) : l'accroche ----
add(sfx, impact(), 9.42, .55)
for at in (9.85, 11.25, 12.65): add(sfx, impact(), at, .38); add(sfx, whoosh(.35, 600, 6000), at - .3, .07)
for b in range(int((13.9 - 9.5) / BEAT)):
    at = 9.5 + b * BEAT; tt = t_(BEAT * .9)
    add(music, np.sin(2 * np.pi * hz(33) * tt) * env(len(tt), .01, .2), at, .22)   # pulsation grave
pad([45, 48, 52, 55], 9.5, 4.4, .35, oct=-12)

# ---- Acte 3 : montée, éclair du réveil à 15,1 s ----
add(music, riser(1.6), 13.5, .42); pad([45, 50, 52, 57], 13.6, 1.6, .4)
add(sfx, impact(), 15.1, .45)
for i, m in enumerate([74, 78, 81, 85, 88]): add(music, bell(hz(m), 3), 15.12 + i * .04, .06, pan=(i - 2) * .2)

# ---- Acte 4 (15,1 → 25,4 s) : groove lumineux ----
BRIGHT = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 66], [43, 50, 54, 59, 62], [45, 52, 57, 59, 64]]
T0 = 15.1
for k in range(5):
    pad(BRIGHT[k % 4], T0 + k * BAR, BAR + .6, .42)
PATTERN = [0, 2, 4, 3, 1, 4, 2, 3]
CLAVE = [0, 3, 6, 10, 12]  # motif 3-2 en doubles croches
for k in range(5):
    ci = k % 4; notes = sorted(BRIGHT[ci])[1:]
    for j in range(8):
        at = T0 + k * BAR + j * BEAT / 2
        if at < 25.4: add(music, kalimba(hz(notes[PATTERN[j] % len(notes)] + 12)), at, .2, pan=.35 if j % 2 else -.35)
    for j in (0, 2.5, 3):
        at = T0 + k * BAR + j * BEAT
        if at < 25.4:
            tt = t_(BEAT * 1.4); f = hz(BRIGHT[ci][0] - 12)
            add(music, (np.sin(2 * np.pi * f * tt) + .25 * np.sin(4 * np.pi * f * tt)) * env(len(tt), .01, .3), at, .30)
    for b in range(4):
        at = T0 + k * BAR + b * BEAT
        if at < 25.4: add(music, kick(), at, .40)
    for s16 in range(16):
        at = T0 + k * BAR + s16 * BEAT / 4
        if at >= 25.4: continue
        add(music, noise_burst(.06, 5000, 11000, 50), at, .035 if s16 % 2 else .05, pan=.4)
        if s16 in CLAVE: add(music, np.sin(2 * np.pi * 1850 * t_(.06)) * np.exp(-t_(.06) * 70), at, .05, pan=-.35)
for at in (16.85, 19.3, 21.95, 24.5): add(sfx, whoosh(.6), at - .15, .08)
add(sfx, blip(1000), 20.9, .10)                                                   # toucher
for i, m in enumerate([84, 88, 91]): add(sfx, bell(hz(m), 1.2), 21.0 + i * .07, .05)  # bonne réponse
for i in range(8):
    tt = t_(.25); f = 1500 - 500 * (1 - np.exp(-tt * 30))
    add(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 22), 22.4 + i * .27, .05, pan=.15)  # gouttes

# ---- Acte 5 (25,4 → 30 s) : logo, mission ----
add(music, riser(1.0, 500, 6000), 24.6, .08)
for i, m in enumerate([62, 69, 73, 76, 78]): add(music, bell(hz(m + 12), 5), 25.6 + i * .06, .07, pan=(i - 2) * .2)
pad(BRIGHT[0], 25.5, 4.5, .5)
tt = t_(4.5); add(music, np.sin(2 * np.pi * hz(38) * tt) * env(len(tt), .02, 2.5), 25.5, .3)
add(sfx, impact(), 26.45, .2)
for i, at in enumerate((28.05, 28.43, 28.81)):
    add(sfx, impact(), at, .16); add(music, kalimba(hz([74, 78, 81][i] + 12), 2), at, .22)

fade = np.ones(N); nf = int(1.6 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 2
music *= fade[:, None]; sfx *= fade[:, None]
fi = int(.3 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]

def write(path, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())
out = sys.argv[1]
write(f'{out}/musique.wav', music); write(f'{out}/effets.wav', sfx)
print('ok', DUR, 's')

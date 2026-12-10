"""Musique originale de la publicité MHÉVORA n°1 (23 s), entièrement synthétisée : aucune œuvre existante.
Usage : python3 -I compose.py <dossier de sortie>
Produit musique.wav (lit musical) et effets.wav (effets sonores), 48 kHz stéréo.
"""
import sys, wave
import numpy as np

SR = 48000
DUR = 23.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
BEAT = 60 / 96  # 96 battements par minute
BAR = 4 * BEAT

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

# Accords (notes MIDI) : D maj9, Bm7, Gmaj7, A6/9… progression lumineuse.
CHORDS = [
    [50, 57, 61, 64, 66],   # Dmaj9 (D A C# E F#)
    [47, 54, 57, 62, 66],   # Bm7 add11
    [43, 50, 54, 59, 62],   # Gmaj7
    [45, 52, 57, 59, 64],   # A sus (A E A B E)
]
PROG = [0, 1, 2, 3, 0, 1, 2, 3, 0, 0]

music = np.zeros((N, 2))

# 1. Nappe : sinus désaccordés + harmoniques douces, attaque lente.
for k, ci in enumerate(PROG):
    start = k * BAR
    if start >= DUR: break
    d = min(BAR + 0.8, DUR - start)
    tt = t_(d)
    sig = np.zeros_like(tt)
    for m in CHORDS[ci]:
        for det in (-0.07, 0.0, 0.07):
            f = hz(m + 12) * 2 ** (det / 12)
            sig += np.sin(2 * np.pi * f * tt + rng.uniform(0, 6.28)) + 0.18 * np.sin(4 * np.pi * f * tt)
    sig *= env(len(tt), 0.9, 0.9) / 20
    gain = 0.32 if start < 4 else 0.42 if start < 16 else 0.55
    add(music, sig, start, gain, pan=rng.uniform(-0.2, 0.2))

# 2. Kalimba : arpèges pincés (sinus + partiel inharmonique bref), à partir de 3,8 s.
def kalimba(f, d=1.4):
    tt = t_(d)
    s = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 4.2) + 0.35 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 22)
    s += 0.12 * np.sin(2 * np.pi * f * 2 * tt) * np.exp(-tt * 9)
    n = int(0.004 * SR); s[:n] *= np.linspace(0, 1, n)
    return s

PATTERN = [0, 2, 4, 3, 1, 4, 2, 3]
for k, ci in enumerate(PROG):
    for j in range(8):
        at = k * BAR + j * BEAT / 2
        if at < 3.8 or at > 20.5: continue
        notes = sorted(CHORDS[ci])[1:]
        m = notes[PATTERN[j] % len(notes)] + 12
        g = 0.20 if at < 9 else 0.24
        if at > 15.6 and at < 16.2: continue  # respiration avant le logo
        add(music, kalimba(hz(m)), at, g, pan=0.35 if j % 2 else -0.35)

# 3. Basse ronde (sinus + octave légère), à partir de 9 s.
for k, ci in enumerate(PROG):
    for j in (0, 2.5):
        at = k * BAR + j * BEAT
        if at < 9 or at > 21: continue
        if 15.4 < at < 16.0: continue
        tt = t_(BEAT * 1.8)
        f = hz(CHORDS[ci][0] - 12)
        s = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)) * env(len(tt), 0.01, 0.35)
        add(music, s, at, 0.30)

# 4. Percussions discrètes : grosse caisse feutrée et shaker, de 4 à 15,5 s puis 16 à 20,5 s.
def kick():
    tt = t_(0.35)
    f = 45 + 75 * np.exp(-tt * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
def shaker():
    s = bandpass(rng.standard_normal(int(0.08 * SR)), 5000, 11000)
    return s / np.max(np.abs(s)) * np.exp(-t_(0.08) * 45)
for b in range(int(DUR / BEAT) + 1):
    at = b * BEAT
    if (4 <= at < 15.5) or (16 <= at < 20.5):
        add(music, kick(), at, 0.38 if at >= 9 else 0.26)
    for h in (0.5,):
        a2 = at + h * BEAT
        if (4.5 <= a2 < 15.5) or (16 <= a2 < 20.5): add(music, shaker(), a2, 0.05, pan=0.4)

# 5. Montée (souffle filtré qui s'ouvre) avant le logo : 13,8 → 16 s.
def riser(d, lo=300, hi=6000):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = n // 24
    for i in range(24):
        fc = lo * (hi / lo) ** (i / 23)
        piece = bandpass(x[i * seg:(i + 1) * seg + seg], fc * 0.6, fc * 1.6)[:seg]
        out[i * seg:(i + 1) * seg] = piece * (i / 23) ** 1.5
    return out / (np.max(np.abs(out)) + 1e-9)
add(music, riser(2.2), 13.8, 0.10)

# 6. Accord final scintillant (cloches) au logo.
def bell(f, d=4.5):
    tt = t_(d)
    return sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * k) for r, a, k in ((1, 1, 1.1), (2.76, 0.35, 2.2), (5.4, 0.18, 4), (8.93, 0.08, 6)))
for i, m in enumerate([74, 78, 81, 85, 88]):
    add(music, bell(hz(m)), 16.0 + i * 0.06, 0.07, pan=(i - 2) * 0.2)

# Fondu de sortie.
fade = np.ones(N); nf = int(2.2 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 2
music *= fade[:, None]
fi = int(0.25 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]

# ---------------- Effets sonores ----------------
sfx = np.zeros((N, 2))
def whoosh(d=1.2, lo=250, hi=3500):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = n // 30
    for i in range(30):
        u = i / 29; fc = lo * (hi / lo) ** np.sin(np.pi * u / 2)
        out[i * seg:(i + 1) * seg] = bandpass(x[i * seg:(i + 2) * seg], fc * 0.5, fc * 1.5)[:seg]
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return out * e / (np.max(np.abs(out * e)) + 1e-9)
def soft_hit():
    tt = t_(1.2)
    return (np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 5) + 0.3 * lowpass(rng.standard_normal(len(tt)), 400) * np.exp(-tt * 12))
def tick():
    s = bandpass(rng.standard_normal(int(0.03 * SR)), 2500, 7000) * np.exp(-t_(0.03) * 160)
    return s / np.max(np.abs(s))
def drop():
    tt = t_(0.25)
    f = 1500 - 500 * (1 - np.exp(-tt * 30))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 22)

TIMELINE = {
    'whoosh': [(0.25, 0.16)],           # apparition du téléphone
    'hit': [(1.35, 0.35)],
    'whoosh2': [(3.75, 0.07)],          # passage à l'accueil
    'tick': [(4.25, 0.10), (8.65, 0.12)],
    'whoosh3': [(8.75, 0.07)],          # passage au LAB
    'drop': [(9.9 + i * 0.42, 0.05) for i in range(10)],
    'hit2': [(16.0, 0.25)],             # logo
}
for at, g in TIMELINE['whoosh']: add(sfx, whoosh(1.3), at, g)
for at, g in TIMELINE['hit']: add(sfx, soft_hit(), at, g)
for at, g in TIMELINE['whoosh2'] + TIMELINE['whoosh3']: add(sfx, whoosh(0.7, 400, 5000), at, g)
for at, g in TIMELINE['tick']: add(sfx, tick(), at, g)
for at, g in TIMELINE['drop']: add(sfx, drop(), at, g, pan=0.15)
for at, g in TIMELINE['hit2']: add(sfx, soft_hit(), at, g)

def write(path, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())

out = sys.argv[1]
write(f'{out}/musique.wav', music)
write(f'{out}/effets.wav', sfx)
print('ok', DUR, 's')

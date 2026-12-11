"""Bande son originale du film MHÉVORA 01 (40 s), entièrement synthétisée : aucune œuvre existante.
Usage : python3 -I compose.py <dossier de sortie>
Produit musique.wav (musique douce et progressive), ambiance.wav (nuit, crayon, gomme, téléphone, touchers, LAB, logo),
48 kHz stéréo. Les instants suivent film.html (mêmes repères).
"""
import os
import sys, wave
import numpy as np

SR = 48000
DUR = 40.0
N = int(SR * DUR)
rng = np.random.default_rng(23)

def t_(d): return np.arange(int(SR * d)) / SR
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def spectral(x, fn):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * fn(f), len(x))
def lowpass(x, fc, o=2): return spectral(x, lambda f: 1 / np.sqrt(1 + (f / fc) ** (2 * o)))
def highpass(x, fc, o=2): return spectral(x, lambda f: 1 / np.sqrt(1 + (fc / np.maximum(f, 1e-3)) ** (2 * o)))
def bandpass(x, lo, hi): return highpass(lowpass(x, hi), lo)
def add(buf, sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= len(buf) or i + len(sig) <= 0: return
    if i < 0: sig = sig[-i:]; i = 0
    s = sig[: len(buf) - i] * gain
    buf[i:i + len(s), 0] += s * np.sqrt((1 - pan) / 2) * np.sqrt(2)
    buf[i:i + len(s), 1] += s * np.sqrt((1 + pan) / 2) * np.sqrt(2)
def env(n, a, r):
    e = np.ones(n)
    na = max(1, min(n // 2, int(a * SR))); e[:na] = np.linspace(0, 1, na) ** 2
    nr = max(1, min(n // 2, int(r * SR))); e[-nr:] *= np.linspace(1, 0, nr) ** 1.5
    return e
def norm(x): return x / (np.max(np.abs(x)) + 1e-9)

# ---------------- instruments ----------------
def piano(f, d=3.0, bright=1.0):
    """Piano feutré : partiels légèrement inharmoniques, attaque douce, extinction lente."""
    tt = t_(d); s = np.zeros_like(tt)
    for k, a in ((1, 1), (2, .42 * bright), (3, .18 * bright), (4, .08 * bright), (5, .04 * bright)):
        fk = f * k * (1 + .0004 * k * k)
        s += a * np.sin(2 * np.pi * fk * tt) * np.exp(-tt * (1.1 + k * .9))
    s *= 1 - np.exp(-tt * 180)
    return lowpass(s, 2600)
def pad(chord, d, oct=0):
    tt = t_(d); s = np.zeros_like(tt)
    for m in chord:
        for det in (-.07, 0, .07):
            f = hz(m + oct) * 2 ** (det / 12)
            s += np.sin(2 * np.pi * f * tt + rng.uniform(0, 6.28)) + .12 * np.sin(4 * np.pi * f * tt)
    return lowpass(s, 1500) * env(len(tt), 1.2, 1.2) / (len(chord) * 3)
def kalimba(f, d=1.3):
    tt = t_(d)
    s = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 4.2) + .3 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 22) + .1 * np.sin(4 * np.pi * f * tt) * np.exp(-tt * 9)
    n = int(.004 * SR); s[:n] *= np.linspace(0, 1, n); return s
def bell(f, d=4.0):
    tt = t_(d)
    return sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * k) for r, a, k in ((1, 1, 1.0), (2.76, .3, 2.2), (5.4, .14, 4), (8.93, .06, 6)))
def kick(dec=10):
    tt = t_(.35); f = 48 + 60 * np.exp(-tt * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * dec)
def nburst(d, lo, hi, dec):
    return norm(bandpass(rng.standard_normal(int(d * SR)), lo, hi)) * np.exp(-t_(d) * dec)

music = np.zeros((N, 2))
# Repères : S1 0–8 (nuit, intime), S2 8–11.4 (déclic), S3-S4 11.4–28.2 (découverte, léger mouvement),
# S5 28.2–35.8 (retour, chaleur), S6 35.8–40 (signature).
Am9, Fmaj7, C, G6, Dm9, Cmaj9, Fadd9 = [45, 52, 55, 59, 60], [41, 48, 52, 55, 57], [48, 52, 55, 60], [43, 50, 55, 59, 64], [38, 45, 50, 53, 57, 60], [48, 52, 55, 59, 62], [41, 48, 53, 55, 57]

# S1 : nappe + piano clairsemé, interrogatif
add(music, pad(Am9, 4.6), 0.0, .55); add(music, pad(Fmaj7, 4.2), 4.0, .55)
for at, m in ((0.6, 69), (1.9, 72), (3.2, 71), (4.4, 67), (5.7, 69), (6.9, 64)):
    add(music, piano(hz(m)), at, .16, pan=-.15)
# S2 : le déclic — accord qui s'ouvre, piano qui monte
add(music, pad(C, 3.8), 8.0, .6); add(music, pad(G6, 3.0, 12), 9.6, .35)
for i, m in enumerate((64, 67, 71, 72, 76)):
    add(music, piano(hz(m), 3.5, 1.2), 8.5 + i * .32, .15, pan=(i - 2) * .12)
# S3-S4 : progression F – C – G – Am, pulsation douce, kalimba
BEAT = 60 / 92; BAR = 4 * BEAT
PROG = [Fadd9, C, G6, Am9, Fadd9, C, G6]
T0 = 11.3
for k, ch in enumerate(PROG):
    st = T0 + k * BAR
    if st > 28.0: break
    add(music, pad(ch, BAR + .9), st, .5)
    notes = sorted(ch)[1:]
    for j in range(8):
        at = st + j * BEAT / 2
        if at > 27.9 or 23.4 < at < 24.4: continue
        add(music, kalimba(hz(notes[[0, 2, 3, 1, 2, 3, 1, 2][j] % len(notes)] + 12)), at, .12 if j % 2 else .15, pan=.3 if j % 2 else -.3)
    for b in range(4):
        at = st + b * BEAT
        if at > 27.9 or 23.4 < at < 24.4: continue
        if b in (0, 2): add(music, kick(), at, .22)
        add(music, nburst(.05, 6000, 11000, 60), at + BEAT / 2, .025, pan=.35)
    tt = t_(BAR * .95); add(music, (np.sin(2 * np.pi * hz(ch[0] - 12) * tt) + .2 * np.sin(4 * np.pi * hz(ch[0] - 12) * tt)) * env(len(tt), .05, .6), st, .17)
# plan de coupe visage (23,5) : respiration
add(music, piano(hz(76), 2.5), 23.5, .12)
# S5 : retour au bureau, chaleur, montée jusqu'au sourire
add(music, pad(Fmaj7, 3.4), 28.2, .5); add(music, pad(C, 3.2), 31.2, .55); add(music, pad(G6, 2.4), 33.6, .55)
for at, m in ((28.5, 72), (29.6, 69), (30.7, 72), (31.6, 74), (32.6, 76), (33.6, 79), (34.6, 76), (35.3, 74)):
    add(music, piano(hz(m), 3.0, 1.1), at, .14, pan=.1)
# S6 : signature — accord majeur ouvert, cloches
add(music, pad(Cmaj9, 4.6), 35.6, .6); add(music, pad(Cmaj9, 4.6, 12), 36.0, .25)
for i, m in enumerate((72, 76, 79, 83, 86)):
    add(music, bell(hz(m)), 36.05 + i * .07, .05, pan=(i - 2) * .2)
for i, at in enumerate((37.15, 37.53, 37.91)):
    add(music, piano(hz((72, 76, 79)[i]), 2.5, 1.2), at, .14)
add(music, piano(hz(84), 3), 38.4, .08)

# ---------------- ambiance et bruitages ----------------
amb = np.zeros((N, 2))
# nuit : souffle de pièce + insectes lointains (scènes au bureau)
room = lowpass(rng.standard_normal(N), 500) * .5
mask = np.zeros(N)
for a, b in ((0, 9.9), (23.45, 24.35), (28.2, 36.0)):
    mask[int(a * SR):int(b * SR)] = 1
mask = np.convolve(mask, np.ones(int(.3 * SR)) / int(.3 * SR), 'same')
amb[:, 0] += room * mask * .05; amb[:, 1] += np.roll(room, 900) * mask * .05
tt = t_(DUR); chirp = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 26 * tt) > .6) * (np.sin(2 * np.pi * .7 * tt) > .2)
chirp = bandpass(chirp, 3800, 5000)
amb[:, 0] += chirp * mask * .012; amb[:, 1] += np.roll(chirp, 7000) * mask * .009

def pencil(d):
    n = int(d * SR); x = bandpass(rng.standard_normal(n), 2500, 9000)
    strokes = .55 + .45 * np.abs(np.sin(2 * np.pi * 5.5 * t_(d) + rng.uniform(0, 6))) ** 2
    return x * strokes * env(n, .03, .05)
for a, b, g in ((0.35, 1.85, .05), (4.05, 5.75, .025), (29.85, 30.45, .05), (30.55, 31.05, .05), (31.15, 31.95, .05), (32.05, 32.35, .05), (32.5, 33.15, .05), (33.2, 33.6, .05), (33.62, 33.95, .06)):
    add(amb, pencil(b - a), a, g, pan=-.15)
# gomme : frottement rythmé
n = int(.6 * SR); rub = bandpass(rng.standard_normal(n), 400, 2200) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 4.1 * t_(.6))))
add(amb, rub * env(n, .03, .08), 3.0, .07, pan=-.1)
for at in (2.65, 3.85, 28.7): add(amb, nburst(.05, 1200, 5000, 90), at, .05)       # objet posé
# téléphone : vibration + petite notification, soulevé / reposé
for at in (6.1, 6.45):
    d = .26; tt = t_(d); add(amb, np.sin(2 * np.pi * 170 * tt) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 24 * tt))) * env(len(tt), .01, .04), at, .09, pan=.4)
tt = t_(.4); add(amb, (np.sin(2 * np.pi * 1320 * tt) + .5 * np.sin(2 * np.pi * 1980 * tt)) * np.exp(-tt * 12), 6.12, .025, pan=.4)
add(amb, nburst(.08, 300, 2500, 50), 8.02, .05, pan=.4)
# déclic : souffle doux à l'approche de l'écran
n = int(.9 * SR); w = bandpass(rng.standard_normal(n), 300, 4000) * np.sin(np.pi * np.linspace(0, 1, n)) ** 2
add(amb, w, 9.2, .045)
# touchers réels sur l'écran
def tap(): tt = t_(.06); return np.sin(2 * np.pi * 2300 * tt) * np.exp(-tt * 90) + .4 * nburst(.06, 2000, 7000, 120)
for at in (14.6, 16.4, 19.84, 20.71, 22.0): add(amb, tap(), at, .05)
tt = t_(.35); add(amb, np.sin(2 * np.pi * 330 * tt) * np.exp(-tt * 14), 22.02, .04)        # erreur (discret)
for i, m in enumerate((79, 83)): add(amb, bell(hz(m), 1.0), 22.45 + i * .09, .02)            # explication qui apparaît
# LAB : gouttes, puis léger scintillement au virage
def drop():
    tt = t_(.22); f = 1500 - 500 * (1 - np.exp(-tt * 30))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 24)
for i in range(8): add(amb, drop(), 24.7 + i * .29, .03, pan=.15)
for i, m in enumerate((84, 88, 91)): add(amb, bell(hz(m), 1.4), 26.85 + i * .06, .02)

# ---------------- mixage : la musique s'efface sous la voix ----------------
VO = [(0.8, 7.8), (8.4, 10.35), (11.0, 19.1), (19.9, 27.0), (28.4, 35.0), (36.3, 38.35)]
duck = np.ones(N)
for a, b in ([] if os.environ.get('SANS_VOIX') else VO): duck[int(a * SR):int(b * SR)] = .55  # SANS_VOIX=1 : version sans voix off
k = int(.25 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
music *= duck[:, None]
fade = np.ones(N); nf = int(1.4 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 2
music *= fade[:, None]; amb *= fade[:, None]
fi = int(.4 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]

def write(path, x, peak=.89):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())
out = sys.argv[1]
write(f'{out}/musique.wav', music)
write(f'{out}/ambiance.wav', amb)
print('ok', DUR, 's')

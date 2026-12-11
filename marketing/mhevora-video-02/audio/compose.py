"""Bande son originale de la vidéo MHÉVORA 02 (35 s, sans voix), entièrement synthétisée : aucune œuvre existante.
Usage : python3 -I compose.py <dossier de sortie>  → musique.wav et ambiance.wav (48 kHz stéréo).
Les instants suivent scenes/video.html.
"""
import os
import sys, wave
import numpy as np

SR = 48000
DUR = 35.0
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
# Repères (video.html) : S1 0–6 soir, S2 6–13 blocage, S3 13–21 prise de conscience (silence 13,2–14,7),
# S4 21–29 ouverture (aperçu de l'app 25–29), S5 29–35 signature.
Am9, Fmaj7, C, G6, Dm9, Cmaj9, Em7 = [45, 52, 55, 59, 60], [41, 48, 52, 55, 57], [48, 52, 55, 60], [43, 50, 55, 59, 64], [38, 45, 50, 53, 57, 60], [48, 52, 55, 59, 62], [40, 47, 50, 55]
# S1 : nappe grave, piano lent (intime, tard le soir)
add(music, pad(Am9, 3.6), 0.0, .5); add(music, pad(Fmaj7, 3.4), 3.0, .5)
for at, m in ((0.5, 64), (1.6, 67), (2.7, 69), (3.9, 67), (4.9, 64)):
    add(music, piano(hz(m), 3.2, .9), at, .14, pan=-.1)
# S2 : même motif, plus serré, accord suspendu, puis la tension retombe
add(music, pad(Dm9, 3.6), 6.0, .5); add(music, pad(Em7, 3.6), 9.4, .48)
for at, m in ((6.2, 69), (7.0, 67), (7.8, 65), (8.8, 64), (9.6, 62), (10.6, 64), (11.6, 62)):
    add(music, piano(hz(m), 2.8, .9), at, .13, pan=.1)
# S3 : silence musical bref (13,2–14,7), puis une note seule, et une nappe qui revient doucement
add(music, piano(hz(57), 4.0, .7), 14.7, .12)
add(music, pad(Fmaj7, 4.6), 16.6, .42); add(music, pad(C, 4.4), 19.0, .45)
for at, m in ((17.0, 72), (18.4, 69), (19.6, 71), (20.5, 72)):
    add(music, piano(hz(m), 3.0, 1.0), at, .12)
# S4 : ouverture — progression qui s'éclaire, pulsation très légère
BEAT = 60 / 84
for k, ch in enumerate((C, G6, Am9, Fmaj7, C)):
    st = 21.0 + k * 4 * BEAT * .62
    if st > 28.6: break
    add(music, pad(ch, 2.6), st, .5)
for j in range(16):
    at = 21.2 + j * BEAT * .62
    if at > 28.6: break
    add(music, kalimba(hz((72, 76, 79, 76, 74, 79, 81, 79)[j % 8])), at, .09, pan=.25 if j % 2 else -.25)
for i, m in enumerate((72, 76, 79, 84)):
    add(music, bell(hz(m), 2.5), 25.0 + i * .08, .035, pan=(i - 1.5) * .2)   # passage vers l'application
# S5 : signature
add(music, pad(Cmaj9, 5.6), 28.9, .6); add(music, pad(Cmaj9, 5.6, 12), 29.2, .22)
for i, m in enumerate((72, 76, 79, 83, 86)):
    add(music, bell(hz(m)), 29.3 + i * .07, .05, pan=(i - 2) * .2)
for i, at in enumerate((30.3, 30.65, 31.0)):
    add(music, piano(hz((72, 76, 79)[i]), 2.5, 1.2), at, .14)
add(music, piano(hz(84), 3), 31.6, .09)

# ---------------- ambiance et bruitages ----------------
amb = np.zeros((N, 2))
room = lowpass(rng.standard_normal(N), 500) * .5
mask = np.zeros(N); mask[:int(25.2 * SR)] = 1
mask = np.convolve(mask, np.ones(int(.4 * SR)) / int(.4 * SR), 'same')
amb[:, 0] += room * mask * .06; amb[:, 1] += np.roll(room, 900) * mask * .06
tt = t_(DUR); chirp = bandpass(np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 26 * tt) > .6) * (np.sin(2 * np.pi * .7 * tt) > .2), 3800, 5000)
amb[:, 0] += chirp * mask * .012; amb[:, 1] += np.roll(chirp, 7000) * mask * .009
def pencil(d):
    n = int(d * SR); x = bandpass(rng.standard_normal(n), 2500, 9000)
    return x * (.55 + .45 * np.abs(np.sin(2 * np.pi * 5.5 * t_(d) + rng.uniform(0, 6))) ** 2) * env(n, .03, .05)
for a, b in ((7.8, 8.5), (8.6, 9.2), (9.35, 10.4), (13.3, 13.85), (14.6, 15.2), (21.2, 21.7), (21.8, 22.15), (22.2, 22.45), (22.6, 23.45), (23.55, 24.2)):
    add(amb, pencil(b - a), a, .05, pan=-.15)
# surligneur : frottement feutré
n = int(.55 * SR); add(amb, bandpass(rng.standard_normal(n), 700, 3500) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 3 * t_(.55)))) * env(n, .04, .06), 1.8, .05, pan=-.1)
# page tournée, cahier refermé, cahier poussé, feuille qui glisse
def swish(d, lo, hi):
    n = int(d * SR); return bandpass(rng.standard_normal(n), lo, hi) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
add(amb, swish(.6, 900, 6000), 2.78, .07, pan=.15)
add(amb, swish(.5, 500, 4000), 6.2, .06); add(amb, nburst(.12, 120, 900, 30), 6.72, .12); add(amb, nburst(.05, 1500, 5000, 80), 6.72, .04)
add(amb, swish(.5, 200, 1500), 6.95, .05, pan=.3); add(amb, swish(.55, 1200, 7000), 7.05, .06, pan=-.05)
for at in (10.55, 24.35): add(amb, nburst(.04, 1500, 6000, 110), at, .04)        # crayon posé
for at in (15.55, 15.8, 16.05, 16.3): add(amb, nburst(.03, 1500, 6000, 140), at, .025)   # tapotements
# soupirs et murmure : pas de voix, seulement un souffle discret
add(amb, swish(.7, 250, 1800), 6.8, .03); add(amb, swish(.6, 250, 1800), 12.2, .03)
# passage vers l'application : souffle doux
add(amb, swish(1.0, 300, 4000), 24.6, .05)

fade = np.ones(N); nf = int(1.2 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 2
music *= fade[:, None]; amb *= fade[:, None]
fi = int(.5 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]

def write(path, x, peak=.89):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())
out = sys.argv[1]
write(f'{out}/musique.wav', music)
write(f'{out}/ambiance.wav', amb)
print('ok', DUR, 's')

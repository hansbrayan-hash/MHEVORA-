"""Bande son originale de la vidéo MHÉVORA 04 (35 s, sans voix), entièrement synthétisée : aucune œuvre existante.
Usage : python3 -I compose.py <dossier de sortie>  → musique.wav et ambiance.wav (48 kHz stéréo).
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


def swish(d, lo, hi):
    n = int(d * SR); return bandpass(rng.standard_normal(n), lo, hi) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
def pencil(d):
    n = int(d * SR); x = bandpass(rng.standard_normal(n), 2500, 9000)
    return x * (.55 + .45 * np.abs(np.sin(2 * np.pi * 5.5 * t_(d) + rng.uniform(0, 6))) ** 2) * env(n, .03, .05)
def pop(): tt = t_(.12); return np.sin(2 * np.pi * (900 - 400 * tt / .12) * tt) * np.exp(-tt * 40)
def tap(): tt = t_(.06); return np.sin(2 * np.pi * 2300 * tt) * np.exp(-tt * 90) + .4 * nburst(.06, 2000, 7000, 120)
music = np.zeros((N, 2)); amb = np.zeros((N, 2))
Am9, Fmaj7, C, G6, Dm9, Cmaj9, Em7 = [45, 52, 55, 59, 60], [41, 48, 52, 55, 57], [48, 52, 55, 60], [43, 50, 55, 59, 64], [38, 45, 50, 53, 57, 60], [48, 52, 55, 59, 62], [40, 47, 50, 55]

# Repères (scenes/video.html) : accroche 0–4, piège 4–12, raisonnement 12–22,6, méthode 22,6–31,2, signature 31,2–35.
# accroche : question en suspens
add(music, pad(Am9, 4.2), 0, .45)
for at, m in ((0.5, 69), (1.4, 72), (2.3, 71), (3.2, 67)): add(music, piano(hz(m), 2.8, .9), at, .13)
# le piège : formule (cloche), éléments surlignés, premier essai, blocage
add(music, pad(Dm9, 4.2), 4.0, .45); add(music, pad(Em7, 4.4), 8.0, .42)
for i, m in enumerate((76, 79, 83)): add(music, bell(hz(m), 2.0), 4.2 + i * .3, .03)
for at, m in ((6.4, 65), (7.4, 64), (8.4, 62), (9.4, 64), (10.6, 62)): add(music, piano(hz(m), 2.6, .8), at, .12)
# raisonnement : pulsation légère et claire, une note par étape
BEAT = 60 / 96
for k, ch in enumerate((C, G6, Am9, Fmaj7, C, G6, Fmaj7)):
    st = 12.2 + k * 4 * BEAT * .75
    if st > 22.4: break
    add(music, pad(ch, 2.6), st, .45)
for j in range(40):
    at = 12.3 + j * BEAT * .75 / 2
    if at > 22.2: break
    add(music, kalimba(hz((72, 76, 79, 76, 74, 77, 81, 77)[j % 8])), at, .07, pan=.25 if j % 2 else -.25)
for at in (12.4, 15.6, 18.8): add(music, bell(hz(84), 1.5), at, .04)
# méthode : la musique s'ouvre, progression montante
for k, ch in enumerate((Fmaj7, C, G6, Cmaj9)): add(music, pad(ch, 2.6), 22.6 + k * 2.15, .5)
for i, m in enumerate((72, 74, 76, 79, 81, 79, 84)): add(music, piano(hz(m), 2.6, 1.1), 23.0 + i * 1.05, .12, pan=.1)
# signature
add(music, pad(Cmaj9, 4.2), 31.1, .6); add(music, pad(Cmaj9, 4.0, 12), 31.4, .22)
for i, m in enumerate((72, 76, 79, 83, 86)): add(music, bell(hz(m)), 31.7 + i * .07, .05, pan=(i - 2) * .2)
for i, at in enumerate((32.6, 32.9, 33.2)): add(music, piano(hz((72, 76, 79)[i]), 2.2, 1.2), at, .13)
# bruitages
room = lowpass(rng.standard_normal(N), 500) * .5; mask = np.zeros(N); mask[:int(31.3 * SR)] = 1
mask = np.convolve(mask, np.ones(int(.4 * SR)) / int(.4 * SR), 'same'); amb[:, 0] += room * mask * .05; amb[:, 1] += np.roll(room, 900) * mask * .05
for a, b in ((8.2, 9.5), (9.7, 10.1), (10.15, 10.5), (22.8, 23.15), (23.3, 24.1), (24.15, 24.5), (24.65, 25.55), (25.6, 25.9), (25.95, 26.3), (26.4, 26.8), (26.95, 27.65), (27.8, 28.6), (28.65, 28.95), (29.0, 29.35), (29.5, 30.0), (30.02, 30.25)):
    add(amb, pencil(b - a), a, .05, pan=-.15)
for i in range(3): n = int(.35 * SR); add(amb, bandpass(rng.standard_normal(n), 700, 3500) * env(n, .03, .05), 6.6 + i * .45, .035)
add(amb, swish(.6, 300, 4000), 3.9, .05); add(amb, swish(.7, 300, 4000), 12.0, .05)
for at in (12.4, 15.6, 18.8): add(amb, pop(), at, .05)
add(amb, swish(.6, 250, 1800), 10.7, .03)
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

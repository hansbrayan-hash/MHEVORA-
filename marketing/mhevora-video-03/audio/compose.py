"""Bande son originale de la vidéo MHÉVORA 03 (40 s, sans voix), entièrement synthétisée : aucune œuvre existante.
Usage : TAPS_AT='[…]' DROPS_AT='[…]' python3 -I compose.py <dossier>  (instants des touchers réels, calculés par render.cjs)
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


def swish(d, lo, hi):
    n = int(d * SR); return bandpass(rng.standard_normal(n), lo, hi) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
def pencil(d):
    n = int(d * SR); x = bandpass(rng.standard_normal(n), 2500, 9000)
    return x * (.55 + .45 * np.abs(np.sin(2 * np.pi * 5.5 * t_(d) + rng.uniform(0, 6))) ** 2) * env(n, .03, .05)
def pop(): tt = t_(.12); return np.sin(2 * np.pi * (900 - 400 * tt / .12) * tt) * np.exp(-tt * 40)
def tap(): tt = t_(.06); return np.sin(2 * np.pi * 2300 * tt) * np.exp(-tt * 90) + .4 * nburst(.06, 2000, 7000, 120)
music = np.zeros((N, 2)); amb = np.zeros((N, 2))
Am9, Fmaj7, C, G6, Dm9, Cmaj9, Em7 = [45, 52, 55, 59, 60], [41, 48, 52, 55, 57], [48, 52, 55, 60], [43, 50, 55, 59, 64], [38, 45, 50, 53, 57, 60], [48, 52, 55, 59, 62], [40, 47, 50, 55]

# Repères (scenes/video.html) : question 0–4, espace 4–12, notions 12–21, LAB 21–29, vision 29–35,8, signature 35,6–40.
add(music, pad(Am9, 3.0), 0, .45)
for at, m in ((0.3, 69), (1.1, 72), (1.9, 76)): add(music, piano(hz(m), 2.6, 1.0), at, .12)
for i, m in enumerate((72, 76, 79, 84)): add(music, bell(hz(m), 2.2), 2.35 + i * .07, .035)   # écran qui s'allume
BEAT = 60 / 100
PROG = [C, G6, Am9, Fmaj7] * 4
for k, ch in enumerate(PROG):
    st = 4.0 + k * 4 * BEAT
    if st > 35.2: break
    add(music, pad(ch, 4 * BEAT + .8), st, .45)
    tt = t_(4 * BEAT * .95); add(music, (np.sin(2 * np.pi * hz(ch[0] - 12) * tt) + .2 * np.sin(4 * np.pi * hz(ch[0] - 12) * tt)) * env(len(tt), .05, .5), st, .15)
    for b in range(4):
        at = st + b * BEAT
        if at > 35.2: break
        if b in (0, 2) and at > 12: add(music, kick(), at, .18)
        add(music, nburst(.05, 6000, 11000, 60), at + BEAT / 2, .02, pan=.35)
    notes = sorted(ch)[1:]
    for j in range(8):
        at = st + j * BEAT / 2
        if at > 35.2: break
        add(music, kalimba(hz(notes[[0, 2, 3, 1, 2, 3, 1, 2][j] % len(notes)] + 12)), at, .1 if j % 2 else .12, pan=.3 if j % 2 else -.3)
add(music, pad(Cmaj9, 4.6), 35.5, .6); add(music, pad(Cmaj9, 4.4, 12), 35.9, .22)
for i, m in enumerate((72, 76, 79, 83, 86)): add(music, bell(hz(m)), 36.2 + i * .07, .05, pan=(i - 2) * .2)
for i, at in enumerate((37.15, 37.53, 37.91)): add(music, piano(hz((72, 76, 79)[i]), 2.4, 1.2), at, .13)
# bruitages : bureau, téléphone pris, touchers réels, LAB
room = lowpass(rng.standard_normal(N), 500) * .5; mask = np.zeros(N); mask[:int(2.6 * SR)] = 1
mask = np.convolve(mask, np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); amb[:, 0] += room * mask * .06; amb[:, 1] += np.roll(room, 900) * mask * .06
add(amb, nburst(.08, 300, 2500, 50), 0.95, .05, pan=.3); add(amb, swish(.9, 300, 4000), 1.7, .045)
import json
TAPS = json.loads(os.environ.get('TAPS_AT', '[]'))
for at in TAPS: add(amb, tap(), at, .05)
def drop():
    tt = t_(.22); f = 1500 - 500 * (1 - np.exp(-tt * 30)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 24)
n = int(1.8 * SR); add(amb, bandpass(rng.standard_normal(n), 900, 4000) * env(n, .1, .2), 22.8, .03)   # écoulement
for at in json.loads(os.environ.get('DROPS_AT', '[]')): add(amb, drop(), at, .04)
for i, m in enumerate((84, 88, 91)): add(amb, bell(hz(m), 1.4), 27.05 + i * .06, .025)    # virage observé
for k in range(5): add(amb, swish(.25, 800, 5000), 29.0 + k * 1.2, .03)                     # vues qui défilent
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

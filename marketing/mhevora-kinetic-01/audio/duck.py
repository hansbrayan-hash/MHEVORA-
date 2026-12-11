# Voix + fond : la musique et les effets s'effacent de DUCK dB pendant que la voix parle (enveloppe lissée),
# et la voix est placée VOIX_SUR_FOND dB au-dessus du fond effacé. Usage : duck.py fond.wav voix.wav sortie.wav
import sys, wave, numpy as np
DUCK, VOIX_SUR_FOND = 8.0, 7.0
def rd(f):
    w = wave.open(f); sw = w.getsampwidth(); x = np.frombuffer(w.readframes(w.getnframes()), dtype={2: np.int16, 4: np.int32}[sw]).astype(float)
    return x.reshape(-1, w.getnchannels()) / (2 ** (8 * sw - 1)), w.getframerate()
b, sr = rd(sys.argv[1]); v, sr2 = rd(sys.argv[2]); assert sr == sr2
n = max(len(b), len(v)); b = np.pad(b, ((0, n - len(b)), (0, 0))); v = np.pad(v, ((0, n - len(v)), (0, 0)))
if v.shape[1] == 1: v = np.repeat(v, 2, 1)
# enveloppe de la voix (fenêtres de 10 ms), active au-dessus de −45 dBFS
h = int(sr * .01); m = n // h
e = np.sqrt(np.mean(v[:m * h].mean(1).reshape(m, h) ** 2, 1)); act = (20 * np.log10(e + 1e-9) > -45).astype(float)
# lissage : attaque 60 ms (anticipée de 40 ms), relâchement 300 ms
g = np.zeros(m); s = 0.0
for i in range(m):
    tgt = act[min(m - 1, i + 4)]; k = 1 - np.exp(-1 / (6 if tgt > s else 30)); s += (tgt - s) * k; g[i] = s
gain = 10 ** (-DUCK * np.repeat(g, h) / 20); gain = np.pad(gain, (0, n - len(gain)), constant_values=gain[-1])
bd = b * gain[:, None]
def rms(x, mask): return np.sqrt(np.mean(x[mask] ** 2) + 1e-12)
mask = np.repeat(act, h).astype(bool); mask = np.pad(mask, (0, n - len(mask)))
gv = rms(bd, mask) * 10 ** (VOIX_SUR_FOND / 20) / rms(v, mask)
out = bd + v * gv; out *= .89 / max(1e-9, np.max(np.abs(out)))
print(f'voix ×{gv:.2f}, voix/fond pendant la parole : {20*np.log10(rms(v*gv,mask)/rms(bd,mask)):.1f} dB')
w = wave.open(sys.argv[3], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()

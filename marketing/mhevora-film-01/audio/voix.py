import sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d = sys.argv[1]
v = np.fromfile(f'{d}/m/ff_siwis.bin', dtype=np.float32).reshape(-1, 1, 256)
np.savez(f'{d}/m/voices.npz', ff_siwis=v)
k = Kokoro(f'{d}/m/model.onnx', f'{d}/m/voices.npz')
for name, speed, text in [(a, float(b), c) for a, b, c in (l.split('|', 2) for l in sys.argv[2:])]:
    s, sr = k.create(text, voice='ff_siwis', speed=speed, lang='fr-fr')
    sf.write(f'{d}/{name}.wav', s, sr); print(name, len(s) / sr, 's', sr)

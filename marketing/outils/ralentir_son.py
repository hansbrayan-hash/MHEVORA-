"""Ralentit un fichier son exactement comme l'image (rythme de lecture), sans changer la hauteur.
Usage : python3 -I ralentir_son.py <lecture.json> <entrée.wav> <sortie.wav>
"""
import json, subprocess, sys
segs = json.load(open(sys.argv[1]))['segs']
parts, labels = [], []
for i, s in enumerate(segs):
    v, chain = s['v'], []
    while v < 0.5: chain.append('atempo=0.5'); v /= 0.5
    if abs(v - 1) > 1e-6: chain.append(f'atempo={v:.6f}')
    f = f"[0:a]atrim={s['t0']:.4f}:{s['t1']:.4f},asetpts=PTS-STARTPTS" + (',' + ','.join(chain) if chain else '') + f",apad,atrim=0:{(s['t1'] - s['t0']) / s['v']:.5f},asetpts=PTS-STARTPTS[a{i}]"
    parts.append(f); labels.append(f'[a{i}]')
fc = ';'.join(parts) + ';' + ''.join(labels) + f'concat=n={len(segs)}:v=0:a=1[o]'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', sys.argv[2], '-filter_complex', fc, '-map', '[o]', sys.argv[3]], check=True)
print('ok', sys.argv[3])

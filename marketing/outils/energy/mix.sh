#!/usr/bin/env bash
# Mixage + encodage d'une publicité ENERGY. Usage : mix.sh <dossier images (f%04d.jpg + cues.json)> <sortie.mp4>
set -e
F="$1"; OUT="$2"; HERE="$(cd "$(dirname "$0")" && pwd)"
DUR=$(python3 -c "import json;print(json.load(open('$F/cues.json'))['dur'])")
python3 -I "$HERE/compose.py" "$F/cues.json" "$F"
ffmpeg -v error -y -i "$F/musique.wav" -i "$F/effets.wav" -filter_complex "[0]volume=0dB[m];[1]volume=-2dB[a];[m][a]amix=inputs=2:normalize=0,alimiter=limit=0.7:attack=2:release=60" "$F/pre.wav"
J=$(ffmpeg -hide_banner -i "$F/pre.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i "$F/pre.wav" -af "loudnorm=I=-14:TP=-2:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.708:attack=1:release=50:level=false" -ar 48000 "$F/mix.wav"
ffmpeg -v error -y -framerate 30 -i "$F/f%04d.jpg" -i "$F/mix.wav" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t "$DUR" "$OUT"
echo "ok $OUT"

#!/usr/bin/env bash
# Mixage + encodage KINETIC. Usage : mix.sh <dossier images (f%04d.jpg + cues.json)> <sortie.mp4> [dossier voix]
# Sans voix : musique + effets à −14 LUFS. Avec voix (liste « voice » de cues.json : [nom, début]) :
# chaque phrase est traitée (filtre, égaliseur doux, compression légère, petite pièce), placée à son temps,
# la musique s'efface sous la voix (audio/duck.py), puis l'ensemble est normalisé à −14 LUFS, crête ≤ −2 dBTP.
set -e
F="$1"; OUT="$2"; VO="$3"; HERE="$(cd "$(dirname "$0")" && pwd)"
DUR=$(python3 -c "import json;print(json.load(open('$F/cues.json'))['dur'])")
python3 -I "$HERE/compose.py" "$F/cues.json" "$F"
ffmpeg -v error -y -i "$F/musique.wav" -i "$F/effets.wav" -filter_complex "[0]volume=0dB[m];[1]volume=-2dB[a];[m][a]amix=inputs=2:normalize=0,alimiter=limit=0.7:attack=2:release=60,aresample=48000" "$F/pre.wav"
if [ -n "$VO" ]; then
  # piste voix seule
  ARGS=(); FC=""; n=0
  while read -r name at; do
    ARGS+=(-i "$VO/$name.wav"); ms=$(python3 -c "print(int(round($at*1000)))")
    FC+="[$n]aresample=48000,highpass=f=85,equalizer=f=220:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.4:g=1.5,equalizer=f=7500:t=q:w=2:g=-2,acompressor=threshold=-22dB:ratio=2.5:attack=6:release=90:makeup=2,aecho=0.85:0.5:28|47:0.06|0.04,adelay=${ms}|${ms},aformat=channel_layouts=stereo[v$n];"
    n=$((n+1))
  done < <(python3 -c "import json;[print(a,b) for a,b in json.load(open('$F/cues.json'))['voice']]")
  L=""; for i in $(seq 0 $((n-1))); do L+="[v$i]"; done
  ffmpeg -v error -y "${ARGS[@]}" -filter_complex "${FC}${L}amix=inputs=$n:normalize=0,apad=whole_dur=$DUR,atrim=0:$DUR,loudnorm=I=-16:TP=-3:linear=false" -ar 48000 "$F/voix.wav"
  # la musique et les effets s'effacent sous la voix, voix nettement au-dessus du fond
  python3 -I "$HERE/duck.py" "$F/pre.wav" "$F/voix.wav" "$F/pre2.wav"
  mv "$F/pre2.wav" "$F/pre.wav"
fi
J=$(ffmpeg -hide_banner -i "$F/pre.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i "$F/pre.wav" -af "loudnorm=I=-14:TP=-2:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.708:attack=1:release=50:level=false" -ar 48000 "$F/mix.wav"
ffmpeg -v error -y -framerate 30 -i "$F/f%04d.jpg" -i "$F/mix.wav" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t "$DUR" "$OUT"
echo "ok $OUT"

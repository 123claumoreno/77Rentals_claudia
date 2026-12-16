#!/usr/bin/env bash
# Builds booking-2026.mp4 from the poster PNG, the recorded voice and generated music.
# Usage (from this folder): bash render.sh
set -e
VOZ=voz-lina-botero.mp3; START=1.3; TAIL=3.5
VD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VOZ")
D=$(python3 -c "print(round($START+$VD+$TAIL,2))"); FR=$(python3 -c "print(int($D*30))"); FO=$(python3 -c "print($D-0.7)")
T=$(mktemp -d)
python3 -I musica.py "$T/musica.wav" "$D"
node -e "
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/fondo.html');await p.waitForTimeout(300);await p.screenshot({path:'$T/fondo.png'});await b.close()})()"
ffmpeg -hide_banner -loglevel error -y -loop 1 -framerate 30 -i "$T/fondo.png" -i "$VOZ" -i "$T/musica.wav" -filter_complex "\
[0:v]scale=4320:7680,zoompan=z='1+0.045*on/$FR':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,fade=t=in:st=0:d=0.5,fade=t=out:st=$FO:d=0.7,format=yuv420p[v];\
[1:a]adelay=1300|1300,apad,atrim=0:$D,aformat=channel_layouts=stereo,asplit[vz][sc];\
[2:a]volume=0.55[mu];[mu][sc]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=600[mud];\
[vz][mud]amix=inputs=2:normalize=0,volume=1.45,alimiter=limit=0.95[a]" \
  -map "[v]" -map "[a]" -t "$D" -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 160k -movflags +faststart booking-2026.mp4
rm -rf "$T"; echo "booking-2026.mp4 ($D s)"

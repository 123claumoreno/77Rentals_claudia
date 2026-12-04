#!/usr/bin/env bash
# Reel Equinoccio: rutina de la mañana (14 s, 1080x1920, 30 fps).
# Uso: bash render-reel.sh [musica.mp3]
set -euo pipefail
cd "$(dirname "$0")"
FOTO=../../assets/photos/equinoccio/tablero-manana.jpg
MUSICA=${1:-}
OUT=equinoccio-reel-14s.mp4
SERIF=/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf
SANS=$(fc-match -f '%{file}' 'Inter:style=SemiBold')
D=14; FPS=30; N=$((D*FPS))

# Texto con aparición suave: $1 texto, $2 fuente, $3 tamaño, $4 y, $5 inicio, $6 fin
txt() {
  local a="if(lt(t,$5),0,if(lt(t,$5+0.5),(t-$5)/0.5,if(lt(t,$6-0.5),1,if(lt(t,$6),($6-t)/0.5,0))))"
  printf "drawtext=fontfile=%s:text='%s':fontsize=%s:fontcolor=white:alpha='%s':x=(w-text_w)/2:y=%s:shadowcolor=black@0.55:shadowx=0:shadowy=4," "$2" "$1" "$3" "$a" "$4"
}

V="[0:v]scale=2160:3840:flags=lanczos,setsar=1,"
# Luz: más brillo, contraste suave, tono cálido, nitidez
V+="eq=brightness=0.05:contrast=1.06:saturation=1.15:gamma=1.08,"
V+="curves=r='0/0 0.5/0.54 1/1':b='0/0 0.5/0.47 1/0.96',"
V+="unsharp=5:5:0.7:5:5:0.0,"
# Acercamiento lento hacia el tablero
V+="zoompan=z='1+0.16*on/$N':x='(iw-iw/zoom)*0.62':y='(ih-ih/zoom)*0.45':d=$N:s=1080x1920:fps=$FPS,"
# Brillo suave (bloom) y viñeta ligera
V+="split[a][b];[b]gblur=sigma=18,eq=brightness=0.02[g];[a][g]blend=all_mode=screen:all_opacity=0.18,"
V+="vignette=angle=PI/5,"
# Franja oscura arriba para leer el texto
V+="format=rgba[base];color=black:s=1080x760:r=$FPS,format=rgba,geq=r=0:g=0:b=0:a='150*pow(1-Y/H\\,1.6)'[grad];[base][grad]overlay=0:0:shortest=1,"
V+=$(txt "Good morning" "$SERIF" 104 200 0.4 4.6)
V+=$(txt "from Equinoccio" "$SERIF" 78 320 0.8 4.6)
V+=$(txt "Getting everything ready" "$SERIF" 84 250 5.0 9.4)
V+=$(txt "Come in, the coffee is on" "$SERIF" 80 220 9.8 13.6)
V+=$(txt "Ven y descubre" "$SANS" 50 340 10.3 13.6)
V+="fade=t=in:st=0:d=0.6,fade=t=out:st=13.3:d=0.7,format=yuv420p[v]"

if [[ -n "$MUSICA" ]]; then
  ffmpeg -y -loop 1 -i "$FOTO" -i "$MUSICA" -filter_complex "$V;[1:a]atrim=0:$D,afade=t=in:d=0.4,afade=t=out:st=12.3:d=1.7,loudnorm=I=-14:TP=-1.5[a]" \
    -map "[v]" -map "[a]" -t $D -c:v libx264 -preset slow -crf 15 -profile:v high -r $FPS -c:a aac -b:a 192k -movflags +faststart "$OUT"
else
  ffmpeg -y -loop 1 -i "$FOTO" -filter_complex "$V" -map "[v]" -t $D -c:v libx264 -preset slow -crf 15 -profile:v high -r $FPS -movflags +faststart "$OUT"
fi
echo "Listo: $(pwd)/$OUT"

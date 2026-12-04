#!/usr/bin/env bash
# Versión "espectacular" del reel Equinoccio. Uso: bash render-espectacular.sh
set -euo pipefail
cd "$(dirname "$0")"
TMP=$(mktemp -d)
ffmpeg -v error -y -i ../../assets/photos/equinoccio/tablero-manana.jpg -vf "eq=brightness=0.05:contrast=1.07:saturation=1.18:gamma=1.08,curves=r='0/0 0.5/0.54 1/1':b='0/0 0.5/0.47 1/0.96',unsharp=5:5:0.6" "$TMP/graded.png"
python3 reel_espectacular.py "$TMP/graded.png" ../../assets/music/we-wish-you-a-merry-christmas-usaf-band-dominio-publico.mp3 equinoccio-reel-espectacular-14s.mp4
rm -rf "$TMP"

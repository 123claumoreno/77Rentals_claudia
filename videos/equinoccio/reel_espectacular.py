#!/usr/bin/env python3
"""Reel Equinoccio "espectacular": 14 s, 1080x1920, 30 fps.

Saca varias tomas de una sola foto (plano general, tablero, mano, adornos),
con nieve, destellos dorados, luz cálida, transiciones y textos animados.

Uso: python3 reel_espectacular.py FOTO_GRADUADA.png MUSICA.mp3 SALIDA.mp4
(FOTO_GRADUADA: la foto ya con luz/color; ver render-espectacular.sh)
"""
import math
import random
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS, DUR = 1080, 1920, 30, 14.0
N = int(DUR * FPS)
SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"
SANS = subprocess.run(["fc-match", "-f", "%{file}", "Inter:style=SemiBold"],
                      capture_output=True, text=True).stdout
GOLD = (203, 165, 77)

src_path, music, out = sys.argv[1:4]
SRC = Image.open(src_path).convert("RGB")
SW, SH = SRC.size
random.seed(77)


def ease(t):
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)


# Tomas: (inicio, fin, rect inicial, rect final); rect = (centro x, centro y, ancho) en la foto
SHOTS = [
    (0.0, 3.6, (725, 1288, 1450), (860, 1220, 1220)),   # plano general, acercándose
    (3.1, 6.6, (900, 1180, 900), (900, 1080, 700)),     # el tablero
    (6.1, 9.1, (860, 1380, 820), (860, 1300, 640)),     # la mano dibujando
    (8.6, 11.1, (820, 640, 720), (1060, 640, 720)),     # adornos de Navidad, paneo
    (10.6, 14.0, (820, 1250, 980), (725, 1288, 1450)),  # vuelve al plano general
]
XF = 0.5  # duración de cada transición


def clamp_rect(cx, cy, w):
    h = w * 16 / 9
    w = min(w, SW)
    h = min(h, SH)
    cx = min(max(cx, w / 2), SW - w / 2)
    cy = min(max(cy, h / 2), SH - h / 2)
    return cx - w / 2, cy - h / 2, w, h


def render_shot(shot, t):
    s, e, a, b = shot
    k = ease((t - s) / (e - s))
    cx, cy, w = (a[i] + (b[i] - a[i]) * k for i in range(3))
    x0, y0, w, h = clamp_rect(cx, cy, w)
    sx, sy = w / W, h / H
    img = SRC.transform((W, H), Image.AFFINE, (sx, 0, x0, 0, sy, y0), resample=Image.BICUBIC)
    return np.asarray(img, dtype=np.float32)


def base_frame(t):
    active = [sh for sh in SHOTS if sh[0] <= t < sh[1]] or [SHOTS[-1]]
    if len(active) == 1:
        return render_shot(active[0], t), 0.0
    a, b = active[0], active[1]
    m = ease((t - b[0]) / XF)
    fa, fb = render_shot(a, t), render_shot(b, t)
    # Transición: fundido con un pequeño destello de luz en el medio
    flash = math.sin(m * math.pi)
    return fa * (1 - m) + fb * m, flash


# ---------- partículas ----------
def soft_sprite(r, color, hardness=2.0):
    size = int(r * 2 + 2)
    y, x = np.mgrid[0:size, 0:size].astype(np.float32)
    d = np.sqrt((x - size / 2) ** 2 + (y - size / 2) ** 2) / r
    a = np.clip(1 - d, 0, 1) ** hardness
    return a[..., None] * np.array(color, np.float32)[None, None, :]


class Flake:
    def __init__(self, bokeh=False):
        self.bokeh = bokeh
        if bokeh:
            self.r = random.uniform(14, 46)
            self.x, self.y = random.uniform(0, W), random.uniform(0, H)
            self.vy = random.uniform(-25, -8)
            self.vx = random.uniform(-6, 6)
            self.alpha = random.uniform(0.10, 0.28)
            self.sprite = soft_sprite(self.r, (255, 205, 120), 1.2)
        else:
            depth = random.random()
            self.r = 2 + depth * 7
            self.x, self.y = random.uniform(0, W), random.uniform(-H, H)
            self.vy = 60 + depth * 170
            self.vx = random.uniform(-15, 15)
            self.alpha = 0.35 + depth * 0.5
            self.sprite = soft_sprite(self.r, (255, 255, 255), 1.6)
        self.phase = random.uniform(0, 6.28)
        self.sway = random.uniform(8, 30)

    def draw(self, frame, t):
        if self.bokeh:
            y = (self.y + self.vy * t) % (H + 120) - 60
            x = self.x + self.vx * t + math.sin(t * 0.8 + self.phase) * self.sway
            a = self.alpha * (0.55 + 0.45 * math.sin(t * 2.2 + self.phase))
        else:
            y = (self.y + self.vy * t) % (H + 60) - 30
            x = (self.x + self.vx * t + math.sin(t * 1.5 + self.phase) * self.sway) % W
            a = self.alpha
        sp = self.sprite
        h, w = sp.shape[:2]
        x0, y0 = int(x - w / 2), int(y - h / 2)
        x1, y1 = x0 + w, y0 + h
        cx0, cy0, cx1, cy1 = max(x0, 0), max(y0, 0), min(x1, W), min(y1, H)
        if cx0 >= cx1 or cy0 >= cy1:
            return
        frame[cy0:cy1, cx0:cx1] += sp[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0] * a


SNOW = [Flake() for _ in range(140)]
BOKEH = [Flake(bokeh=True) for _ in range(18)]

# Luz cálida que cruza la imagen (light leak)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)


def light_leak(t):
    cx = -300 + (W + 600) * ((t * 0.09) % 1.0)
    cy = H * 0.25
    d = np.sqrt((xx - cx) ** 2 * 0.6 + (yy - cy) ** 2 * 0.25) / 900
    g = np.clip(1 - d, 0, 1) ** 2
    return g[..., None] * np.array([255, 150, 60], np.float32)[None, None, :]


LEAK_STEP = 6  # se recalcula cada 6 cuadros, es suave y ahorra tiempo
leak_cache = {}

# Degradado arriba para leer los textos
top = np.clip(1 - yy[:, :1] / 820, 0, 1) ** 1.6
TOP_SHADE = (1 - 0.68 * top)[..., None].astype(np.float32)


# ---------- textos ----------
def text_layer(text, font_path, size, color=(255, 255, 255)):
    font = ImageFont.truetype(font_path, size)
    box = font.getbbox(text)
    tw, th = box[2] - box[0], box[3] - box[1]
    pad = 40
    img = Image.new("RGBA", (tw + pad * 2, th + pad * 2), (0, 0, 0, 0))
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((pad - box[0], pad - box[1] + 5), text, font=font, fill=(0, 0, 0, 230))
    sh = sh.filter(ImageFilter.GaussianBlur(12))
    img.alpha_composite(sh)
    ImageDraw.Draw(img).text((pad - box[0], pad - box[1]), text, font=font, fill=color + (255,))
    arr = np.asarray(img, dtype=np.float32)
    return arr[..., :3], arr[..., 3:] / 255.0


# (texto, fuente, tamaño, y, inicio, fin, color)
TEXTS = [
    ("Good morning", SERIF, 112, 170, 0.5, 3.4, (255, 255, 255)),
    ("from Equinoccio", SERIF, 80, 300, 0.9, 3.4, (240, 214, 150)),
    ("Getting everything ready", SERIF, 84, 210, 3.6, 6.4, (255, 255, 255)),
    ("One chalk line at a time", SERIF, 84, 210, 6.6, 8.9, (255, 255, 255)),
    ("Christmas mood: on", SERIF, 92, 210, 9.1, 10.9, (255, 255, 255)),
    ("Come in,", SERIF, 104, 160, 11.1, 14.0, (255, 255, 255)),
    ("the coffee is on", SERIF, 92, 285, 11.4, 14.0, (240, 214, 150)),
    ("¡Ven y descubre!", SANS, 52, 420, 12.0, 14.0, (255, 255, 255)),
]
LAYERS = [text_layer(t[0], t[1], t[2], t[6]) for t in TEXTS]


def draw_texts(frame, t):
    for (txt, _, _, y, s, e, _), (rgb, a) in zip(TEXTS, LAYERS):
        if not (s <= t < e):
            continue
        fin = ease((t - s) / 0.6)
        fout = 1.0 if e >= DUR else ease((e - t) / 0.45)
        op = fin * fout
        dy = int((1 - fin) * 40)
        h, w = rgb.shape[:2]
        x0, y0 = (W - w) // 2, y - 40 + dy
        reg = frame[y0:y0 + h, x0:x0 + w]
        aa = a * op
        reg[:] = reg * (1 - aa) + rgb * aa


def gold_line(frame, t):
    for (txt, _, size, y, s, e, _) in TEXTS:
        if txt not in ("from Equinoccio", "Getting everything ready", "One chalk line at a time",
                       "Christmas mood: on", "the coffee is on") or not (s <= t < e):
            continue
        grow = ease((t - s - 0.3) / 0.7)
        fout = 1.0 if e >= DUR else ease((e - t) / 0.45)
        half = int(150 * grow)
        ly = y + size + 22
        if half > 0:
            frame[ly:ly + 4, W // 2 - half:W // 2 + half] = (
                frame[ly:ly + 4, W // 2 - half:W // 2 + half] * (1 - fout) + np.array(GOLD) * fout)


ff = subprocess.Popen([
    "ffmpeg", "-v", "error", "-y",
    "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
    "-i", music,
    "-filter_complex",
    "[0:v]split[a][b];[b]gblur=sigma=22[g];[a][g]blend=all_mode=screen:all_opacity=0.16,"
    "vignette=angle=PI/5,unsharp=3:3:0.35,"
    f"fade=t=in:st=0:d=0.5,fade=t=out:st={DUR - 0.6}:d=0.6,format=yuv420p[v];"
    f"[1:a]atrim=0:{DUR},afade=t=in:d=0.3,afade=t=out:st={DUR - 1.6}:d=1.6,loudnorm=I=-14:TP=-1.5[a]",
    "-map", "[v]", "-map", "[a]", "-t", str(DUR),
    "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-maxrate", "20M", "-bufsize", "40M", "-profile:v", "high",
    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out,
], stdin=subprocess.PIPE)

for i in range(N):
    t = i / FPS
    frame, flash = base_frame(t)
    frame *= TOP_SHADE
    k = (i // LEAK_STEP) * LEAK_STEP
    if k not in leak_cache:
        leak_cache.clear()
        leak_cache[k] = light_leak(k / FPS)
    frame += leak_cache[k] * (0.16 + 0.35 * flash)
    for f in BOKEH:
        f.draw(frame, t)
    for f in SNOW:
        f.draw(frame, t)
    draw_texts(frame, t)
    gold_line(frame, t)
    ff.stdin.write(np.clip(frame, 0, 255).astype(np.uint8).tobytes())
    if i % 60 == 0:
        print(f"{t:4.1f}s", flush=True)

ff.stdin.close()
ff.wait()
print("Listo:", out)

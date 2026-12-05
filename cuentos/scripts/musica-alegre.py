"""Composes a short, light, cheerful tropical tune (marimba, plucked bass, shaker, little bells)
from scratch, so it is ours and free to use. No credits, no downloads.
Usage: python3 scripts/musica-alegre.py public/musica-alegre.wav [seconds]"""
import sys, wave
import numpy as np

SR = 44100
BPM = 112
BEAT = 60 / BPM
out_path = sys.argv[1] if len(sys.argv) > 1 else 'public/musica-alegre.wav'
total = float(sys.argv[2]) if len(sys.argv) > 2 else 36.0
mix = np.zeros(int(SR * (total + 2)))
rng = np.random.default_rng(7)

def hz(n):  # MIDI note -> Hz
    return 440 * 2 ** ((n - 69) / 12)

def add(sig, t, gain):
    i = int(t * SR)
    if i >= len(mix): return
    sig = sig[: len(mix) - i]
    mix[i : i + len(sig)] += sig * gain

def marimba(n, dur=0.45):
    t = np.arange(int(SR * dur)) / SR
    f = hz(n)
    env = np.exp(-t * 9) * np.minimum(1, t / 0.003)
    return env * (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 30) + 0.08 * np.sin(2 * np.pi * 9.9 * f * t) * np.exp(-t * 60))

def pluck(n, dur=0.6):  # Karplus-Strong
    f = hz(n); p = int(SR / f); N = int(SR * dur)
    buf = rng.uniform(-1, 1, p); out = np.zeros(N)
    for i in range(N):
        out[i] = buf[i % p]
        buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.994
    return out * np.minimum(1, np.arange(N) / (SR * 0.002))

def shaker(dur=0.07):
    N = int(SR * dur); n = rng.uniform(-1, 1, N)
    n = np.diff(n, prepend=0)  # brighter
    return n * np.exp(-np.arange(N) / SR * 60)

def bell(n, dur=1.2):
    t = np.arange(int(SR * dur)) / SR; f = hz(n)
    return np.exp(-t * 4) * (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 6))

# chords as MIDI roots + triad (C major key), one per bar
C, G, Am, F, Dm = (48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (50, [57, 62, 65])
prog = [C, G, Am, F, C, G, F, G]
# bouncy 8th-note pattern: index into chord tones (+12 = octave up), None = rest
pat_a = [0, None, 2, 1, None, 2, 3, 1]
pat_b = [2, 1, None, 0, 1, None, 2, None]
hook = [76, None, 74, 72, None, 74, 76, 79]  # little melody on bars 4 and 8

bars = int(total / (4 * BEAT)) + 1
for b in range(bars):
    t0 = b * 4 * BEAT
    root, tri = prog[b % len(prog)]
    tones = tri + [tri[0] + 12]
    # bass: root on 1, fifth on the "and" of 2, root on 3
    for beat, n in [(0, root), (1.5, root + 7), (2, root), (3.5, root + 12)]:
        add(pluck(n, 0.5), t0 + beat * BEAT, 0.35)
    pat = pat_a if b % 2 == 0 else pat_b
    line = hook if b % 4 == 3 else None
    for k in range(8):
        tt = t0 + k * BEAT / 2 + (0.018 if k % 2 else 0)  # a touch of swing
        if line and line[k] is not None:
            add(marimba(line[k]), tt, 0.32)
        elif pat[k] is not None:
            add(marimba(tones[pat[k]] + 12), tt, 0.22)
        add(shaker(), t0 + k * BEAT / 2, 0.05 if k % 2 else 0.025)
    if b % 4 == 0:
        add(bell(84), t0, 0.08); add(bell(88), t0 + BEAT * 0.5, 0.06)

mix = mix[: int(SR * total)]
fade = int(SR * 1.5)
mix[:int(SR * 0.3)] *= np.linspace(0, 1, int(SR * 0.3))
mix[-fade:] *= np.linspace(1, 0, fade)
mix = mix / np.max(np.abs(mix)) * 0.8
with wave.open(out_path, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('listo:', out_path, f'{total}s')

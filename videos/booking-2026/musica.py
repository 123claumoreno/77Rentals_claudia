# Soft celebration bed: music box arpeggios, warm pad, light bass, shaker, sparkles. Original, generated here.
import numpy as np, wave, sys
SR = 44100; BPM = 104; beat = 60 / BPM; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 21.0
n = int(SR * DUR); L = np.zeros(n); R = np.zeros(n)
rng = np.random.default_rng(3)
def f(m): return 440 * 2 ** ((m - 69) / 12)
def add(sig, t0, pan=0.0, g=1.0):
    i = int(t0 * SR); j = min(n, i + len(sig))
    if j <= i: return
    s = sig[: j - i] * g
    L[i:j] += s * np.sqrt((1 - pan) / 2); R[i:j] += s * np.sqrt((1 + pan) / 2)
def bell(m, d=1.6):
    t = np.arange(int(d * SR)) / SR; fr = f(m)
    s = np.sin(2*np.pi*fr*t) + .35*np.sin(2*np.pi*2*fr*t)*np.exp(-t*6) + .15*np.sin(2*np.pi*3.01*fr*t)*np.exp(-t*9)
    return s * np.exp(-t * 3.2) * np.minimum(1, t / .004)
def pad(ms, d):
    t = np.arange(int(d * SR)) / SR; s = np.zeros_like(t)
    for m in ms:
        for det in (-0.08, 0.08):
            fr = f(m + det); s += np.sin(2*np.pi*fr*t) + .2*np.sin(2*np.pi*2*fr*t)
    env = np.minimum(1, t / .6) * np.minimum(1, (d - t) / .6)
    return s / len(ms) * env
def bass(m, d):
    t = np.arange(int(d * SR)) / SR
    return np.sin(2*np.pi*f(m)*t) * np.exp(-t * 2.5) * np.minimum(1, t / .01)
def shaker():
    t = np.arange(int(.09 * SR)) / SR; x = rng.standard_normal(len(t)); x = np.diff(x, prepend=0)
    return x * np.exp(-t * 45)
# C  G/B  Am  F  (I V vi IV), one bar each
prog = [([60, 64, 67], 48), ([59, 62, 67], 47), ([57, 60, 64], 45), ([57, 60, 65], 41)]
bar = 4 * beat; t = 0.0; k = 0
while t < DUR:
    notes, root = prog[k % 4]
    add(pad(notes, bar + .6), t, 0, .10)
    add(bass(root - 12, bar / 2), t, 0, .22); add(bass(root - 12, bar / 2), t + bar / 2, 0, .16)
    arp = [notes[0]+12, notes[1]+12, notes[2]+12, notes[1]+12+0, notes[0]+24, notes[2]+12, notes[1]+12, notes[2]+12]
    for e, m in enumerate(arp):
        add(bell(m), t + e * beat / 2, -0.35 if e % 2 else 0.35, .085 if e % 2 else .11)
    for e in range(8):
        add(shaker(), t + e * beat / 2 + (beat / 4 if e % 2 else 0), .5, .035 if e % 2 else .02)
    t += bar; k += 1
# sparkle glissandi at start and near the end
for t0 in (0.0, DUR - 4.2):
    for e, m in enumerate([84, 86, 88, 91, 93, 96, 98, 100]):
        add(bell(m, 1.2), t0 + e * .045, -0.6 + e * .15, .05)
# simple reverb: convolve with decaying noise
ir_t = np.arange(int(1.8 * SR)) / SR
for ch in (L, R):
    ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 3.0); ir[0] = 0
    size = 1 << int(np.ceil(np.log2(n + len(ir))))
    wet = np.fft.irfft(np.fft.rfft(ch, size) * np.fft.rfft(ir, size), size)[:n]
    ch += wet / np.max(np.abs(wet) + 1e-9) * np.max(np.abs(ch)) * .35
out = np.stack([L, R], 1)
tt = np.arange(n) / SR; fade = np.minimum(1, tt / .8) * np.minimum(1, (DUR - tt) / 2.5)
out *= fade[:, None]; out /= np.max(np.abs(out)) / .89
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())

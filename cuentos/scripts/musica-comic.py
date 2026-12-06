# Música de fondo original para el cómic (sin derechos de terceros: la compone este script).
# Estilo caribeño suave: marimba, bajo con ritmo de tresillo, steel drum en la melodía y maraca.
# Uso (desde cuentos/):  python3 scripts/musica-comic.py public/musica-comic.mp3 100
import subprocess
import sys
import wave

import numpy as np

SR = 44100
salida = sys.argv[1] if len(sys.argv) > 1 else 'public/musica-comic.mp3'
segundos = float(sys.argv[2]) if len(sys.argv) > 2 else 100
BPM = 104
BEAT = 60 / BPM
N = int(SR * (segundos + 2))
mix = np.zeros((N, 2))
rng = np.random.default_rng(77)


def nota(m):  # número MIDI a frecuencia
    return 440 * 2 ** ((m - 69) / 12)


def poner(señal, t, pan=0.0, vol=1.0):
    i = int(t * SR)
    if i >= N:
        return
    s = señal[: N - i] * vol
    mix[i : i + len(s), 0] += s * (1 - pan) / 2 * 2 ** 0.5
    mix[i : i + len(s), 1] += s * (1 + pan) / 2 * 2 ** 0.5


def env(dur, decay, ataque=0.004):
    t = np.arange(int(dur * SR)) / SR
    return np.minimum(t / ataque, 1) * np.exp(-t / decay), t


def marimba(m, dur=0.6):
    e, t = env(dur, 0.22)
    f = nota(m)
    return e * (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.04))


def bajo(m, dur=0.7):
    e, t = env(dur, 0.35, 0.01)
    f = nota(m)
    return e * (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t))


def steel(m, dur=0.9):
    e, t = env(dur, 0.45, 0.006)
    f = nota(m)
    return e * (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * 2 * f * t) + 0.18 * np.sin(2 * np.pi * 3.01 * f * t))


def maraca(dur=0.06):
    e, t = env(dur, 0.018, 0.002)
    n = rng.standard_normal(len(t))
    n = np.diff(np.concatenate([[0], n]))  # más agudo
    return e * n * 0.5


def palmada():
    e, t = env(0.12, 0.03, 0.001)
    return e * rng.standard_normal(len(t)) * 0.6


# Acordes: Do - Sol - Lam - Fa (2 compases cada uno)
ACORDES = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]
# melodía pentatónica (en corcheas; None = silencio), 4 compases por frase
FRASE_A = [72, None, 76, None, 79, 76, None, 74, 72, None, None, 69, 72, None, None, None,
           71, None, 74, None, 79, None, 77, 76, 74, None, None, None, None, None, None, None]
FRASE_B = [76, None, 77, 76, 74, None, 72, None, 69, None, 72, None, 74, None, None, None,
           72, None, 69, None, 67, None, 69, 72, 72, None, None, None, None, None, None, None]

compas = 4 * BEAT
total_compases = int(segundos / compas) + 1
for c in range(total_compases):
    t0 = c * compas
    raiz, triada = ACORDES[(c // 2) % 4]
    seccion = (c // 8) % 4  # 0 intro suave, 1 con melodía, 2 con palmas, 3 melodía B
    # bajo en tresillo (3-3-2)
    for k, pos in enumerate([0, 1.5, 3]):
        poner(bajo(raiz if k != 1 else raiz + 7), t0 + pos * BEAT, 0, 0.55)
    # marimba en arpegio de corcheas 3-3-2
    patron = [0, 1, 2, 1, 0, 2, 1, 2]
    for k in range(8):
        acento = 1.0 if k in (0, 3, 6) else 0.6
        poner(marimba(triada[patron[k]] + (12 if k == 6 else 0)), t0 + k * BEAT / 2, -0.35, 0.28 * acento)
    # maraca en todas las corcheas
    for k in range(8):
        poner(maraca(), t0 + k * BEAT / 2 + (0.012 if k % 2 else 0), 0.5, 0.22 if k % 2 else 0.12)
    if seccion >= 2:
        for pos in (1, 3):
            poner(palmada(), t0 + pos * BEAT, 0.2, 0.18)
    if seccion in (1, 3):
        frase = FRASE_A if seccion == 1 else FRASE_B
        for k in range(8):
            m = frase[(c % 4) * 8 + k]
            if m:
                poner(steel(m), t0 + k * BEAT / 2, 0.3, 0.22)

mix = mix[: int(SR * segundos)]
# fundido de entrada y de salida
f = np.ones(len(mix))
f[: SR] = np.linspace(0, 1, SR)
f[-3 * SR :] = np.linspace(1, 0, 3 * SR)
mix *= f[:, None]
mix /= np.max(np.abs(mix)) * 1.12
pcm = (mix * 32767).astype('<i2')

wav = salida.rsplit('.', 1)[0] + '.wav'
with wave.open(wav, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', '160k', salida], check=True)
subprocess.run(['rm', wav], check=True)
print(f'Listo: {salida} ({segundos:.0f} s)')

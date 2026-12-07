# Sound effects for /ads/ugc-redhair (no music, no speech), synthesized. Same sounds as tools/sfx4.py, cues for this ad.
# Usage: python3 scripts/cmg/ugc/redhair_sfx.py out.wav public/ads/ugc-redhair/ugc.js
import numpy as np, subprocess, sys, re
from scipy.signal import butter, sosfilt
SR = 48000; TOTAL = float(re.search(r'TOTAL = ([0-9.]+)', open(sys.argv[2]).read()).group(1))
L = np.zeros(int(SR * TOTAL) + SR); R = L.copy()
rng = np.random.default_rng(7)

def env(n, a, d, shape=4.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * shape / max(d, 1e-4)); return e
def put(t, sig, gain=1.0, pan=0.0):
    i = int(t * SR); n = min(len(sig), len(L) - i)
    L[i:i + n] += sig[:n] * gain * (1 - max(0, pan)); R[i:i + n] += sig[:n] * gain * (1 + min(0, pan))
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)

def whoosh(dur=0.42, up=True):
    n = int(dur * SR); t = np.arange(n) / n; x = rng.standard_normal(n); out = np.zeros(n)
    f = (300 + 5200 * t ** 1.6) if up else (5500 - 5000 * t ** 0.7)
    zi = np.zeros((1, 2))
    for k in range(0, n, 256):   # sweep a resonant low-pass through the noise, keeping filter state
        c = float(np.clip(f[min(k, n - 1)], 80, SR / 2 - 500)); sos = butter(1, c, 'low', fs=SR, output='sos')
        y, zi = sosfilt(sos, x[k:k + 256], zi=zi); out[k:k + 256] = y
    out = hp(out, 120)
    e = np.sin(np.pi * t) ** 1.3 if up else np.sin(np.pi * np.minimum(1, t * 1.15)) ** 1.1
    return out * e * 1.2
def slab():   # short low thud when a colour slab lands
    n = int(0.22 * SR); t = np.arange(n) / SR; f = 95 * np.exp(-t * 9) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, 0.12, 5) * 0.9 + lp(rng.standard_normal(n), 900) * env(n, 0.001, 0.03, 6) * 0.25
def pop(pitch=620):
    n = int(0.11 * SR); t = np.arange(n) / SR; f = pitch * (1 + 1.2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.07, 5) * 0.55
def tick(pitch=2200):
    n = int(0.045 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * pitch * t) * 0.6 + hp(rng.standard_normal(n), 3000) * 0.4) * env(n, 0.0008, 0.02, 6) * 0.45
def click():
    n = int(0.06 * SR); t = np.arange(n) / SR
    a = hp(rng.standard_normal(n), 2500) * env(n, 0.0005, 0.008, 6) * 0.9
    b = np.sin(2 * np.pi * 1800 * t) * env(n, 0.0005, 0.02, 6) * 0.35
    c = np.sin(2 * np.pi * 140 * t) * env(n, 0.002, 0.04, 5) * 0.4
    return a + b + c
def thump():
    n = int(0.25 * SR); t = np.arange(n) / SR; f = 70 * np.exp(-t * 6) + 40
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.16, 5) * 0.9
def scan(dur=0.95):   # render sweep: rising tone plus digital crackle
    n = int(dur * SR); t = np.arange(n) / n
    f = 300 + 1500 * t ** 1.5; tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.18
    grains = np.zeros(n)
    for k in rng.integers(0, n - 2000, 70): g = tick(rng.uniform(1500, 4200)); grains[k:k + len(g)] += g[:n - k] * 0.55
    noise = bp(rng.standard_normal(n), 2000, 7000) * 0.12 * t
    return (tone + grains + noise) * np.minimum(1, t * 6) * np.minimum(1, (1 - t) * 12)
def ding(freqs=(1318.5, 1975.5, 2637), dur=1.2, gain=0.5):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for i, f in enumerate(freqs): out += np.sin(2 * np.pi * f * t) * np.exp(-t * (3.2 + i * 1.5)) / (1 + i * 0.6)
    return out * np.minimum(1, t / 0.004) * gain

import re, os
import json
src = open(sys.argv[2]).read()
K = json.loads(re.search(r'const K = (\{[^}]+\})', src).group(1))
T = [float(x) for x in re.search(r'const T = \[([^\]]+)\]', src).group(1).split(',')]
VOICE_END = float(re.search(r'VOICE_END = ([0-9.]+)', src).group(1)); WHAT_AT = float(re.search(r'WHAT_AT = ([0-9.]+)', src).group(1)); LOGO_AT = float(re.search(r'LOGO_AT = ([0-9.]+)', src).group(1)); BOOM_AT = float(re.search(r'BOOM_AT = ([0-9.]+)', src).group(1))
T = [float(x) for x in re.search(r'const T = \[([^\]]+)\]', src).group(1).split(',')]
VOICE_END = float(re.search(r'VOICE_END = ([0-9.]+)', src).group(1)); WHAT_AT = float(re.search(r'WHAT_AT = ([0-9.]+)', src).group(1)); LOGO_AT = float(re.search(r'LOGO_AT = ([0-9.]+)', src).group(1)); BOOM_AT = float(re.search(r'BOOM_AT = ([0-9.]+)', src).group(1))
def boom():
    n = int(0.9 * SR); t = np.arange(n) / SR; f = 60 * np.exp(-t * 3) + 32
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.6, 4) * 1.2
    crack = lp(rng.standard_normal(n), 2500) * env(n, 0.001, 0.25, 5) * 0.9
    return body + crack
def scratch():
    n = int(0.35 * SR); t = np.arange(n) / n; f = 900 * (1 - t) + 200
    return bp(rng.standard_normal(n), 300, 3000) * np.sin(2 * np.pi * np.cumsum(f) / SR * 3) * env(n, 0.005, 0.3, 3) * 0.8
def typing(t0, t1, step=0.05, gain=0.32):
    t = t0
    while t < t1: put(t, tick(rng.uniform(2600, 4200)), gain); t += step
put(0.0, slab(), 0.7); put(K['hook'], pop(640), 0.6)
put(2.68, scratch(), 0.55); put(2.71, slab(), 0.5)                     # the clip's cut to shot 2
put(LOGO_AT, slab(), 0.8); put(LOGO_AT, boom(), 0.5); put(LOGO_AT + 0.05, ding((1318.5, 1975.5, 2637), 1.0, 0.18))
put(T[3] - 0.05, whoosh(0.4, True), 0.45); put(K['use'], click(), 0.95); put(K['use'] + 0.02, pop(800), 0.5)
put(T[4], whoosh(0.4, True), 0.4); put(K['brand'], pop(700), 0.65); put(K['product'], pop(820), 0.65); put(K['render'], click(), 0.95)
put(BOOM_AT, boom(), 1.0); put(BOOM_AT, slab(), 0.8); put(BOOM_AT + 0.05, scan(0.6), 0.45); put(BOOM_AT + 0.12, boom(), 0.4)
put(T[6], whoosh(0.35, True), 0.35); [put(K[k], pop(600 + 100 * i), 0.7) for i, k in enumerate(('logo', 'product2', 'colors'))]
put(T[8], slab(), 0.6); [put(T[8] + 0.05 + i * 0.08, whoosh(0.3, True), 0.25) for i in range(3)]; put(K['video'], pop(640), 0.7)
[put(T[9] + n * 0.03, tick(1600 + (n * 137) % 1400), 0.5) for n in range(28)]; put(T[9] + 0.1, pop(600), 0.6); put(K['under'], pop(760), 0.6); put(K['studio'], pop(680), 0.6)
put(T[9] + WHAT_AT - 0.05, scratch(), 0.8); put(T[9] + WHAT_AT, slab(), 0.8); put(T[9] + WHAT_AT, pop(480), 0.7)
put(T[10], whoosh(0.35, True), 0.35); put(K['free'], pop(640), 0.6); put(K['url'], pop(520), 0.7)
endAt = VOICE_END - 0.6; put(endAt, slab(), 0.6); put(endAt + 0.05, pop(380), 0.8); put(endAt + 0.1, ding((1568, 2349, 3136), 1.4, 0.14)); put(endAt + 0.55, pop(520), 0.7)

mix = np.stack([L, R], 1)[:int(SR * TOTAL)]
mix = mix / np.max(np.abs(mix)) * 0.89
pcm = (mix * 32767).astype('<i2').tobytes()
out = sys.argv[1]
if out.endswith('.wav'):
    import wave
    with wave.open(out,'wb') as wf: wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm)
    print('ok', out); sys.exit(0)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'acompressor=threshold=0.08:ratio=4:attack=1:release=60,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'libmp3lame', '-b:a', '192k', out], input=pcm, check=True)
print('ok', out)

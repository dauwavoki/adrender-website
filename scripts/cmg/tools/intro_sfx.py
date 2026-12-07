# Driving-intro sounds for /ads/ugc-drive, added on top of the normal UGC sound effects.
# Usage: python3 intro_sfx.py base_sfx.wav out.wav
import numpy as np, sys, wave
from scipy.signal import butter, sosfilt
SR = 48000
def rd(p):
    with wave.open(p) as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32).reshape(-1, 2) / 32768
    return x
base = rd(sys.argv[1]); n = len(base); out = np.zeros(n, np.float32)
rng = np.random.default_rng(7)
def put(t, s, v=1.0):
    i = int(t * SR); j = min(n, i + len(s)); out[i:j] += s[:j - i] * v
def env(L, a, r): e = np.ones(L); A = int(a * SR); R = int(r * SR); e[:A] = np.linspace(0, 1, A); e[-R:] = np.linspace(1, 0, R); return e
def lp(x, f): return sosfilt(butter(4, f, 'low', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
# engine: two detuned saws, pitch rising through shot A, high rev in shot B, idle after the skid
def engine(t0, t1, f0, f1, vol):
    L = int((t1 - t0) * SR); tt = np.arange(L) / SR; f = np.linspace(f0, f1, L); ph = np.cumsum(f) / SR
    s = ((ph % 1) * 2 - 1) + 0.7 * (((ph * 1.007) % 1) * 2 - 1) + 0.4 * np.sin(2 * np.pi * ph * 0.5)
    s = lp(s * (1 + 0.25 * np.sin(2 * np.pi * 9 * tt)), 900) * env(L, 0.08, 0.06); put(t0, s, vol)
engine(0.0, 2.4, 55, 80, 0.22); engine(2.4, 4.1, 95, 118, 0.24); engine(4.65, 6.2, 48, 44, 0.12)
# palms whipping past in the side shot
for k in range(8):
    L = int(0.22 * SR); s = bp(rng.standard_normal(L), 300, 2500) * np.hanning(L); put(2.5 + k * 0.2, s, 0.18)
# tyre screech at the stop
L = int(0.7 * SR); tt = np.arange(L) / SR
scr = (np.sin(2 * np.pi * (1750 + 120 * np.sin(2 * np.pi * 23 * tt)) * tt) * 0.5 + bp(rng.standard_normal(L), 1500, 4000) * 0.6) * np.exp(-tt * 2.2) * env(L, 0.02, 0.1)
put(4.1, scr, 0.28)
# title hit: low thump + short noise crash
L = int(0.9 * SR); tt = np.arange(L) / SR
hit = np.sin(2 * np.pi * (70 * np.exp(-tt * 3)) * tt) * np.exp(-tt * 5) + bp(rng.standard_normal(L), 2000, 9000) * np.exp(-tt * 6) * 0.4
put(4.22, hit, 0.6)
mix = base + np.stack([out, out], 1) * 0.55
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()
with wave.open(sys.argv[2], 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)
print('ok', sys.argv[2])

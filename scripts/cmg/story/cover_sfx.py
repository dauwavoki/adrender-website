# Sound effects for the story ads (no voice, no music). Usage: python3 cover_sfx.py <mia|leo|kai> out.mp3
import os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
import json, sys, subprocess, numpy as np
from scipy.signal import butter, sosfilt
SR = 48000
cfg = json.load(open(HERE + '/tl.json')); TL, TOTAL = cfg['TL'], cfg['TOTAL']
ver, outp = sys.argv[1], sys.argv[2]
n = int(TOTAL * SR); out = np.zeros(n, np.float32); rng = np.random.default_rng(3)
def put(t, s, v=1.0):
    i = int(t * SR); j = min(n, i + len(s));
    if i < n: out[i:j] += (s[:j - i] * v).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(4, f, 'low', fs=SR, output='sos'), x)
def pop(f=600):
    x = tt(0.12); return np.sin(2 * np.pi * (f + 900 * np.exp(-x * 40)) * x) * np.exp(-x * 30)
def click():
    x = tt(0.05); return (bp(rng.standard_normal(len(x)), 1500, 6000) * 0.6 + np.sin(2 * np.pi * 2200 * x)) * np.exp(-x * 120)
def whoosh(d=0.6, up=True):
    x = tt(d); e = np.sin(np.pi * x / d) ** 2; s = bp(rng.standard_normal(len(x)), 300, 3500) * e; return s * 0.8
def hit():
    x = tt(0.9); return np.sin(2 * np.pi * (65 * np.exp(-x * 3)) * x) * np.exp(-x * 5) + bp(rng.standard_normal(len(x)), 2000, 9000) * np.exp(-x * 7) * 0.35
def ding(f=1318.5):
    x = tt(0.9); return sum(np.sin(2 * np.pi * f * m * x) * a for m, a in [(1, 1), (2.01, 0.4), (3.02, 0.15)]) * np.exp(-x * 5) * 0.5
def sparkle(d=0.6):
    x = tt(d); s = np.zeros(len(x))
    for k in range(10): i = int(k / 10 * len(x)); f = 2000 + 300 * k; y = tt(0.12); s[i:i + len(y)] += (np.sin(2 * np.pi * f * y) * np.exp(-y * 35))[:len(s) - i]
    return s * 0.35
# cover: panels pop in, the title slams, the badge clicks
for i in range(9): put(i * 0.08 + 0.05, pop(420 + i * 45), 0.5)
put(TL['title'], hit(), 0.9); put(TL['title'] + 0.18, pop(300), 0.7); put(TL['title'] + 0.32, pop(380), 0.7); put(TL['title'] + 0.6, click(), 0.6)
put(TL['zoom'], whoosh(1.0), 0.6)
s1 = TL['s1']; put(s1, hit(), 0.5); put(s1 + 0.15, pop(520), 0.6); put(s1 + 0.75, pop(640), 0.5)
s2 = TL['s2']; put(s2 + 0.25, pop(480), 0.6); put(s2 + 1.0, whoosh(0.7), 0.6); put(s2 + 1.2, pop(260), 0.6)
s3 = TL['s3']; put(s3 + 0.05, pop(560), 0.6); put(s3 + 0.3, whoosh(1.2), 0.35); put(s3 + 1.0, pop(700), 0.7); put(s3 + 1.0, hit(), 0.4); put(s3 + 1.9, click(), 0.9)
s4 = TL['s4']; put(s4, whoosh(0.4), 0.4); put(s4 + 0.5, pop(600), 0.6); put(s4 + 0.9, pop(760), 0.6); put(s4 + 1.3, pop(520), 0.6); put(s4 + 1.7, click(), 1.0)
b = TL['boom']; put(b, hit(), 1.0); put(b + 0.5, pop(640), 0.5)
if ver == 'mia':
    put(b, whoosh(0.3), 0.4); put(b + 0.15, whoosh(0.3), 0.4); put(b + 0.35, pop(600), 0.6); put(b + 0.6, pop(680), 0.6); put(b + 0.7, whoosh(0.4), 0.4); put(b + 1.1, sparkle(0.8), 0.7); put(b + 1.9, ding(), 0.8)
elif ver == 'leo':
    put(b + 0.05, sparkle(0.7), 0.8); put(b + 0.75, ding(), 0.8)
else:
    for i in range(3): put(b + 0.05 + i * 0.08, whoosh(0.3), 0.35)
    put(b + 0.1, pop(700), 0.6)
s6 = TL['s6']
for k in range(28): put(s6 + k * 0.03, pop(500 + (k % 7) * 60), 0.18)
put(s6 + 0.1, pop(600), 0.6); put(s6 + 0.9, pop(720), 0.6); put(s6 + 0.8, whoosh(1.4), 0.25)
s7 = TL['s7']; put(s7, hit(), 0.5)
for i in range(3): put(s7 + 0.25 + i * 0.35, ding(1568 if i % 2 else 1318.5), 0.7)
put(s7 + 1.3, pop(560), 0.7)
e = TL['end']; put(e, hit(), 0.8)
for i in range(3): put(e + 0.1 + i * 0.12, pop(380 + i * 120), 0.5)
put(e + 0.45, click(), 0.6); put(e + 0.7, pop(640), 0.7); put(e + 1.0, pop(760), 0.6)
st = np.stack([out, out], 1); st = st / max(1e-6, np.abs(st).max()) * 0.8
raw = (st * 32767).astype(np.int16).tobytes()
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'alimiter=limit=0.95,volume=-2dB', '-c:a', 'libmp3lame', '-b:a', '192k', outp], input=raw, check=True)
print('ok', outp)

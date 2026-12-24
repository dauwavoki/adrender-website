# Sound effects for the fun ads (match, recipe, forecast). No music, no speech: every sound is synthesized here.
# Usage: python3 scripts/cmg/tools/fun_sfx.py <match|recipe|forecast> public/ads/audio/<slug>-sfx.mp3
import numpy as np, subprocess, sys
from scipy.signal import butter, sosfilt
SR = 48000
AD = sys.argv[1]
TOTAL = {'match': 17.4, 'recipe': 19.8, 'forecast': 18.8}[AD]
L = np.zeros(int(SR * TOTAL) + SR); R = L.copy()
rng = np.random.default_rng(11)

def env(n, a, d, shape=4.0):
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * shape / max(d, 1e-4))
def put(t, sig, gain=1.0, pan=0.0):
    i = int(t * SR); n = min(len(sig), len(L) - i)
    if n <= 0: return
    L[i:i + n] += sig[:n] * gain * (1 - max(0, pan)); R[i:i + n] += sig[:n] * gain * (1 + min(0, pan))
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)

def whoosh(dur=0.42, up=True):
    n = int(dur * SR); t = np.arange(n) / n; x = rng.standard_normal(n); out = np.zeros(n)
    f = (300 + 5200 * t ** 1.6) if up else (5500 - 5000 * t ** 0.7); zi = np.zeros((1, 2))
    for k in range(0, n, 256):
        c = float(np.clip(f[min(k, n - 1)], 80, SR / 2 - 500)); y, zi = sosfilt(butter(1, c, 'low', fs=SR, output='sos'), x[k:k + 256], zi=zi); out[k:k + 256] = y
    return hp(out, 120) * np.sin(np.pi * t) ** 1.3 * 1.2
def slab():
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
    return hp(rng.standard_normal(n), 2500) * env(n, 0.0005, 0.008, 6) * 0.9 + np.sin(2 * np.pi * 1800 * t) * env(n, 0.0005, 0.02, 6) * 0.35 + np.sin(2 * np.pi * 140 * t) * env(n, 0.002, 0.04, 5) * 0.4
def thump(f0=70):
    n = int(0.25 * SR); t = np.arange(n) / SR; f = f0 * np.exp(-t * 6) + 40
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.16, 5) * 0.9
def stamp():   # rubber stamp: thud plus a papery slap
    return thump(110) * 0.8 + np.pad(bp(rng.standard_normal(int(0.08 * SR)), 600, 4000) * env(int(0.08 * SR), 0.001, 0.03, 6) * 0.6, (0, int(0.17 * SR)))
def scan(dur=0.95):
    n = int(dur * SR); t = np.arange(n) / n; tone = np.sin(2 * np.pi * np.cumsum(300 + 1500 * t ** 1.5) / SR) * 0.18; grains = np.zeros(n)
    for k in rng.integers(0, n - 2000, 70): g = tick(rng.uniform(1500, 4200)); grains[k:k + len(g)] += g[:n - k] * 0.55
    return (tone + grains + bp(rng.standard_normal(n), 2000, 7000) * 0.12 * t) * np.minimum(1, t * 6) * np.minimum(1, (1 - t) * 12)
def ding(freqs=(1318.5, 1975.5, 2637), dur=1.2, gain=0.5):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for i, f in enumerate(freqs): out += np.sin(2 * np.pi * f * t) * np.exp(-t * (3.2 + i * 1.5)) / (1 + i * 0.6)
    return out * np.minimum(1, t / 0.004) * gain
def bell(dur=1.6, gain=0.6):   # kitchen timer bell: bright, inharmonic partials
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for f, d, a in ((2093, 2.2, 1), (2093 * 2.76, 4, 0.5), (2093 * 5.4, 7, 0.25), (2093 * 0.5, 2.5, 0.3)): out += np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a
    return out * np.minimum(1, t / 0.002) * gain
def clang():   # metal lid landing
    n = int(0.5 * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for f, d in ((420, 9), (1130, 12), (1870, 16), (2960, 22)): out += np.sin(2 * np.pi * f * t) * np.exp(-t * d)
    return (out * 0.35 + lp(rng.standard_normal(n), 3000) * env(n, 0.001, 0.02, 6) * 0.5) * np.minimum(1, t / 0.001)
def splash():
    n = int(0.45 * SR); out = lp(rng.standard_normal(n), 2500) * env(n, 0.004, 0.2, 4) * 0.7
    for k in rng.integers(int(0.03 * SR), int(0.3 * SR), 7):   # bubbles: short rising blips
        m = int(0.05 * SR); tt = np.arange(m) / SR; b = np.sin(2 * np.pi * np.cumsum(rng.uniform(500, 900) * (1 + 6 * tt)) / SR) * env(m, 0.002, 0.03, 5) * 0.35
        out[k:k + m] += b[:n - k]
    return out
def bubbling(dur):   # simmering pot: many small blips over low noise
    n = int(dur * SR); out = lp(rng.standard_normal(n), 400) * 0.18
    for k in rng.integers(0, n - 3000, int(dur * 22)):
        m = int(0.04 * SR); tt = np.arange(m) / SR; b = np.sin(2 * np.pi * np.cumsum(rng.uniform(250, 600) * (1 + 8 * tt)) / SR) * env(m, 0.002, 0.025, 5) * 0.3
        out[k:k + m] += b
    return out * np.minimum(1, np.arange(n) / (0.15 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.15 * SR))
def rain(dur):
    n = int(dur * SR); x = bp(rng.standard_normal(n), 1500, 9000) * 0.25
    for k in rng.integers(0, n - 2000, int(dur * 60)): d = tick(rng.uniform(3000, 6000)); x[k:k + len(d)] += d * 0.25
    return x * np.minimum(1, np.arange(n) / (0.4 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.3 * SR))
def wind(dur):
    n = int(dur * SR); t = np.arange(n) / n; x = bp(rng.standard_normal(n), 200, 1200) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.3 * t * dur))
    return x * np.sin(np.pi * t) * 0.7
def rumble(dur=1.4):   # distant thunder
    n = int(dur * SR); t = np.arange(n) / SR
    return lp(rng.standard_normal(n), 160) * env(n, 0.08, dur * 0.7, 3) * 2.2
def blip(f1, f2, dur=0.12):   # broadcast two-tone
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f1 * t) * (t < dur / 2) + np.sin(2 * np.pi * f2 * t) * (t >= dur / 2)) * env(n, 0.003, dur, 2) * 0.3

def cut(at): put(at - 0.3, whoosh(0.32, True), 0.3); put(at, slab(), 0.55)
def end(t0):   # shared end card
    put(t0 + 0.08, pop(420), 0.75); put(t0 + 0.35, whoosh(0.35, True), 0.25); put(t0 + 1.15, pop(620), 0.6)
    put(t0 + 1.45, pop(520), 0.4); put(t0 + 2.18, click(), 0.9); put(t0 + 2.22, ding((1568, 2349, 3136), 1.4, 0.16))

if AD == 'match':
    S = [0, 5.2, 8.0, 11.0, 13.6]
    put(0.2, whoosh(0.5, True), 0.35); put(0.65, pop(560), 0.5); put(0.75, pop(700), 0.5)
    for tap, sw in ((1.42, 1.55), (2.62, 2.75)): put(tap, click(), 0.9); put(sw, whoosh(0.45, False), 0.5, -0.4); put(sw + 0.17, stamp(), 0.7)
    put(3.82, click(), 0.9); put(3.84, pop(880), 0.5); put(3.95, whoosh(0.45, False), 0.5, 0.4); put(4.12, stamp(), 0.6); put(4.14, ding((1046.5, 1568), 0.6, 0.15))
    for c in S[1:]: cut(c)
    put(S[1] + 0.08, pop(520), 0.7); put(S[1] + 0.25, pop(660), 0.7); put(S[1] + 0.35, whoosh(0.5, True), 0.3)
    put(S[1] + 0.98, pop(780), 0.8); put(S[1] + 1.0, ding((1318.5, 1975.5, 2637), 1.2, 0.22))
    for i in range(9): put(S[1] + 1.02 + i * 0.12, pop(900 + i * 60), 0.2, (i % 3 - 1) * 0.5)
    put(S[1] + 1.35, pop(600), 0.5); put(S[1] + 2.2, click(), 0.95)
    put(S[2] + 0.02, whoosh(0.45, True), 0.4); [put(S[2] + 0.32 + i * 0.12, pop(640 + i * 90), 0.5) for i in range(3)]
    put(S[2] + 0.7, scan(1.0), 0.55); put(S[2] + 1.75, pop(760), 0.7); put(S[2] + 1.78, ding((1046.5, 1568, 2093), 0.9, 0.18))
    [put(S[3] + 0.1 + n * 0.03, tick(1600 + (n * 137) % 1400), 0.45) for n in range(24)]; put(S[3] + 0.1, pop(600), 0.5); put(S[3] + 0.3, pop(720), 0.5)
    end(S[4])
elif AD == 'recipe':
    S = [0, 2.6, 7.4, 10.4, 13.4, 16.2]
    put(0.0, whoosh(0.5, True), 0.4); put(0.35, pop(520), 0.4); put(0.6, pop(700), 0.75); [put(1.02 + i * 0.25, pop(560 + i * 80), 0.4) for i in range(3)]
    for c in S[1:]: cut(c)
    for i, d in enumerate((0.55, 1.6, 2.55, 3.4)):
        land = S[1] + d + 0.55
        put(S[1] + d, whoosh(0.5, False), 0.3); put(land - 0.02, splash(), 0.8); put(land, pop(640 + i * 90), 0.55); put(land + 0.05, tick(1800), 0.5)
    put(S[2] + 0.2, pop(560), 0.5); put(S[2] + 0.43, clang(), 0.8)
    put(S[2] + 0.62, thump(60), 0.5); put(S[2] + 0.87, thump(60), 0.5); put(S[2] + 1.18, click(), 0.95)
    put(S[2] + 1.3, bubbling(1.5), 0.9); [put(S[2] + 1.35 + i * 0.25, tick(2600), 0.6) for i in range(6)]
    [put(S[2] + 1.4 + i * 0.09, clang()[:int(0.08 * SR)], 0.12, (i % 2) * 0.6 - 0.3) for i in range(15)]
    put(S[3] + 0.02, bell(1.6), 0.55); put(S[3] + 0.05, pop(700), 0.6); put(S[3] + 0.05, whoosh(0.6, True), 0.35)
    put(S[3] + 0.25, whoosh(0.7, True), 0.3); put(S[3] + 1.12, pop(760), 0.6); put(S[3] + 1.15, ding((1046.5, 1568, 2093), 0.9, 0.16))
    t = S[4] + 0.2
    while t < S[5] - 0.4: put(t, tick(900), 0.3); t += 0.3   # conveyor belt clicks
    put(S[4] + 0.1, whoosh(0.5, True), 0.3)
    end(S[5])
else:
    S = [0, 3.0, 12.8, 15.2]; MON, TUE, WED = 3.0, 6.2, 9.4
    put(0.05, pop(520), 0.7); put(0.2, pop(680), 0.75); [put(0.45 + i * 0.07, pop(600 + i * 50), 0.35) for i in range(7)]; put(1.2, whoosh(0.4, True), 0.2)
    for c in S[1:]: cut(c)
    put(MON + 0.02, blip(988, 1319), 0.8); put(MON + 0.2, whoosh(0.4, True), 0.3); put(MON + 0.25, pop(560), 0.6); put(MON + 0.3, wind(1.6), 0.5)
    put(TUE, blip(988, 1319), 0.8); put(TUE + 0.25, pop(620), 0.55); put(TUE + 1.0, click(), 0.95)
    put(TUE + 1.15, whoosh(1.5, True), 0.45); put(TUE + 1.2, rumble(1.6), 0.5); put(TUE + 1.25, scan(1.3), 0.35)
    put(WED, blip(988, 1319), 0.8); put(WED + 0.05, rumble(1.8), 0.7); put(WED + 0.1, rain(3.3), 0.7)
    [put(WED + 0.25 + i * 0.055 + 0.6, thump(90 + (i % 5) * 12), 0.18, (i % 7) / 3.5 - 1) for i in range(44)]
    [put(S[2] + 0.3 + i * 0.08, pop(700 + i * 60), 0.45) for i in range(7)]; put(S[2] + 0.1, ding((1568, 2093), 0.8, 0.14))
    end(S[3])

mix = np.stack([L, R], 1)[:int(SR * TOTAL)]
mix = mix / np.max(np.abs(mix)) * 0.89
pcm = (mix * 32767).astype('<i2').tobytes()
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'acompressor=threshold=0.08:ratio=4:attack=1:release=60,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'libmp3lame', '-b:a', '192k', sys.argv[2]], input=pcm, check=True)
print('ok', sys.argv[2])

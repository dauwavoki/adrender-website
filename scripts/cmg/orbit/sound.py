#!/usr/bin/env python3
"""Sound for /ads/orbit: voice + a small synth track + effects, all timed from src/timeline.js.
Usage: python3 sound.py <voice take> <out.mp3>   (needs numpy, scipy, soundfile, ffmpeg)
The voice take is the raw recording; the gaps in GAPS are added here, exactly as in timeline.js."""
import sys, subprocess, tempfile, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
SR = 44100; LEAD = .25; GAPS = [(17.02, .25), (30.9, .4)]
V = lambda s: s + LEAD + sum(g for a, g in GAPS if s >= a)
TOTAL = V(36.33) + 2.2; N = int(TOTAL * SR); rng = np.random.default_rng(4)
def filt(x, f, kind='low', o=2): return sosfilt(butter(o, np.clip(np.array(f) / (SR / 2), 1e-4, .99), kind, output='sos'), x)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
def T(n): return np.arange(n) / SR
fx = np.zeros((N, 2)); mu = np.zeros((N, 2))
def put(bus, x, t, g=1, pan=0):
    s = int(t * SR); 
    if s < 0: x = x[-s:]; s = 0
    n = min(len(x), N - s)
    if n <= 0: return
    if x.ndim == 1: x = np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * 1.2
    bus[s:s + n] += x[:n] * g
# ---- effects ----
def click(p=1): n = int(.05 * SR); t = T(n); return (rng.standard_normal(n) * np.exp(-t * 900) * .7 + np.sin(2 * np.pi * 2300 * p * t) * np.exp(-t * 420) * .5 + np.sin(2 * np.pi * 420 * p * t) * np.exp(-t * 160) * .5)
def whoosh(d=.4, lo=300, hi=3800, up=True): 
    n = int(d * SR); x = rng.standard_normal(n); k = np.linspace(0, 1, n); e = np.sin(np.pi * k ** (.7 if up else 1.3)) ** 2; out = np.zeros(n); B = 24
    for i in range(B): c = lo * (hi / lo) ** (np.sin(np.pi * (i + .5) / B)); s, e2 = i * n // B, min(n, (i + 2) * n // B); seg = filt(x[max(0, s - 400):e2], [c * .6, min(c * 1.7, 20000)], 'band')[min(400, s):]; w = np.hanning(len(seg)); out[s:e2] += seg * w
    return out * e * .9
def pop(f=520, d=.07): n = int(d * SR); t = T(n); return np.sin(2 * np.pi * (f * t + f * .9 * (1 - np.exp(-t * 45)) / 45)) * np.exp(-t * 52)
def glitch(d=.8): 
    n = int(d * SR); o = np.zeros(n); t = 0
    while t < d - .03: m = int(rng.uniform(.008, .022) * SR); s = int(t * SR); f = rng.choice([1200, 1800, 2400, 3200, 4100, 5200]); q = T(m); o[s:s + m] += np.sign(np.sin(2 * np.pi * f * q)) * np.exp(-q * 170) * rng.uniform(.25, .7) * (1 - .55 * t / d); t += rng.uniform(.018, .04)
    return filt(o, [900, 9000], 'band')
def riser(d): n = int(d * SR); k = np.linspace(0, 1, n); ph = 2 * np.pi * np.cumsum(110 * 2 ** (k * 2.6)) / SR; return (np.sin(ph) * .25 + np.sign(np.sin(ph * 1.005)) * .07 + filt(rng.standard_normal(n), [1200, 9000], 'band') * k * .5) * k ** 2
def boom(): 
    n = int(1.9 * SR); t = T(n); f = 44 + 90 * np.exp(-t * 16); x = np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * 2.2) * np.exp(-t * 3.0); cr = filt(rng.standard_normal(n), [700, 9000], 'band') * np.exp(-t * 15) * .75; return x + cr + filt(rng.standard_normal(n), 260) * np.exp(-t * 4) * .8
def shimmer(d=1.2): n = int(d * SR); t = T(n); return sum(np.sin(2 * np.pi * f * t + p) * np.exp(-t * r) for f, p, r in [(1568, 0, 4), (2093, 1, 5), (2637, 2, 6), (3136, .5, 6.5), (4186, 2.2, 8)]) * .16
clicks = [7.52, 8.08, 9.3, 9.98, 10.12, 10.28, 10.6, 10.76, 11.04]
for t, d, g, up in [(.5, .55, .5, True), (5.38, .3, .28, False), (7.64, .34, .3, True), (8.28, .5, .34, True), (9.54, .4, .3, True), (11.14, .36, .42, True), (14.26, .4, .34, True), (17.2, .5, .26, False), (19.3, .22, .32, False), (20.66, .2, .34, False), (21.8, .22, .3, True), (22.52, .2, .28, True), (23.16, .22, .3, True), (23.98, .3, .3, False), (24.96, .26, .26, True), (26.52, .24, .28, True), (27.12, .24, .28, True)]: put(fx, whoosh(d, 260, 3600, up), V(t) - .05, g, rng.uniform(-.4, .4))
put(fx, whoosh(1.5, 180, 2600), V(28.2), .42); put(fx, whoosh(.95, 120, 1700), V(30.95), .55); put(fx, whoosh(.6, 160, 2400, False), V(33.5), .42)
for a, d in [(1.3, .55), (2.15, .5), (3.0, .5)]:                         # wheel ticks while the page flies by
    for k in range(9): put(fx, click(1.7), V(a) + d * (k / 9) ** 1.6, .07, .2)
for i, c in enumerate(clicks): put(fx, click(), V(c), .55, -.2 + .05 * i); put(fx, pop(380 * 1.06 ** i), V(c) + .05, .34, -.3)
for c in [11.38, 12.0, 12.62, 12.98, 13.3, 13.7]: put(fx, click(.95), V(c), .5, -.3)
put(fx, glitch(.95), V(12.0) + .02, .30, -.2); put(fx, shimmer(.8), V(12.0) + .5, .16)
for i in range(5): put(fx, pop(560 * 1.12 ** i, .06), V(13.86) + i * .09, .30, -.2 + i * .1)
put(fx, click(.7), V(15.0), .9); put(fx, pop(170, .14), V(15.0), .7)
put(fx, riser(1.2), V(16.64) - 1.2, .50); put(fx, boom(), V(16.64), .95); put(fx, shimmer(1.6), V(16.64) + .06, .55)
for i in range(9): put(fx, pop(620 * 1.07 ** i, .05), V(16.64) + .03 + i * .014, .25, -.6 + i * .15)
put(fx, shimmer(.9), V(20.74), .40)
for t0, st in [(25.3, .13), (26.62, .045), (27.22, .045)]:
    for i in range(6): put(fx, pop(500 * 1.09 ** i, .055), V(t0) + i * st, .30, -.5 + i * .2)
for i in range(34): put(fx, click(1.8 + .02 * i), V(28.35) + 1.9 * (i / 34) ** .8, .10, rng.uniform(-.6, .6))
put(fx, pop(330, .12), V(33.86) + .05, .4); put(fx, shimmer(1.8), V(33.86) + .1, .5); put(fx, pop(700, .07), V(33.86) + .4, .3)
# ship: a low hum, louder when we look out of the window
hum = filt(rng.standard_normal(N), 130, o=3) * 3.2 + .22 * np.sin(2 * np.pi * 55 * T(N)) + .1 * np.sin(2 * np.pi * 82.5 * T(N) + 1); k = np.interp(T(N), [0, .7, 1.5, V(30.9), V(31.8), V(33.6), V(34.2), TOTAL], [1, .9, .3, .3, 1.5, 1.4, .5, .5]); put(fx, hum * k, 0, .075)
# ---- music: 112 bpm, the downbeat sits on "boom" ----
BPM = 112; B = 60 / BPM; t0 = V(16.64) - 8 * 4 * B; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def kick(): n = int(.32 * SR); t = T(n); return np.sin(2 * np.pi * np.cumsum(46 + 110 * np.exp(-t * 38)) / SR) * np.exp(-t * 11)
def hat(d=.03): n = int(.12 * SR); return filt(rng.standard_normal(n), 8000, 'high') * np.exp(-T(n) / d)
def clap(): n = int(.22 * SR); t = T(n); x = filt(rng.standard_normal(n), [900, 5200], 'band'); return x * (np.exp(-t * 26) + .7 * np.exp(-np.abs(t - .012) * 300) + .6 * np.exp(-np.abs(t - .024) * 300)) * .8
def pluck(m, d=.42, br=1): n = int(d * SR); t = T(n); f = hz(m); x = sum(np.sin(2 * np.pi * f * h * t * (1 + .0006 * h)) / h ** 1.25 * np.exp(-t * (5 + 2.8 * h / br)) for h in range(1, 9)); return x * np.minimum(1, t / .003) * .5
def bass(m, d): n = int(d * SR); t = T(n); f = hz(m); x = np.tanh((np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t)) * 1.5); return x * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .03) * .6
def pad(ms, d): 
    n = int(d * SR); t = T(n); x = np.zeros((n, 2))
    for m in ms:
        for j, dt in enumerate([-.08, .0, .07]): s = ((hz(m + dt) * t + rng.random()) % 1) * 2 - 1; x[:, j % 2] += s; x[:, (j + 1) % 2] += s * .5
    x = np.stack([filt(x[:, c], 1100) for c in (0, 1)], 1); e = np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6); return x * e[:, None] * .05
CH = [([57, 60, 64, 67], 33), ([53, 57, 60, 64], 29), ([48, 55, 60, 64], 36), ([55, 59, 62, 67], 31)]; ARP = [0, 2, 1, 3, 2, 1, 3, 2]
quiet = (V(15.38), V(16.62)); space = (V(31.0), V(33.8))
for bar in range(-1, 24):
    ch, root = CH[bar % 4]; tb = t0 + bar * 4 * B
    if tb > TOTAL: break
    if tb + 4 * B > 0: put(mu, pad([m + 0 for m in ch], 4 * B + .5), tb, 1.0)
    for s in range(16):
        t = tb + s * B / 4 + (.012 if s % 2 else 0)
        if t < .6 or t > V(35.9): continue
        q = quiet[0] <= t < quiet[1]; sp = space[0] <= t < space[1]; big = t >= V(16.62)
        if s % 2 == 0 and not q: put(mu, pluck(ch[ARP[s // 2]] + 12 + (12 if s in (6, 14) and big else 0), .5, 1.3 if big else .8), t, (.17 if big else .12) * (.6 if sp else 1), .5 * (-1) ** (s // 2)); put(mu, pluck(ch[ARP[s // 2]] + 12, .5, .5), t + B * .75, .045, -.5 * (-1) ** (s // 2))
        if q or sp or t < V(1.2): continue
        if s % 4 == 0: put(mu, kick(), t, .50 if big else .40)
        if s in (4, 12) and t > V(5.2): put(mu, clap(), t, .20 if big else .13)
        if s % 4 == 2: put(mu, hat(.045), t, .13)
        elif big or t > V(5.2): put(mu, hat(.018), t, .05, .3)
        if s in (0, 3, 6, 10, 14): put(mu, bass(root + (12 if s == 14 else 0), B * .42), t, .33 if big else .24)
put(mu, pad([57, 64, 69, 72, 76], TOTAL - V(35.0) + .4), V(35.0), 1.2)
# duck the beat under itself a little, tail out at the very end so it stops clean
# ---- voice ----
take, sr = sf.read(sys.argv[1]); take = take.mean(1) if take.ndim > 1 else take
from math import gcd; g = gcd(SR, sr); take = resample_poly(take, SR // g, sr // g); vo = np.zeros(N); cuts = [0] + [a for a, _ in GAPS] + [len(take) / SR]
for a, b in zip(cuts, cuts[1:]): seg = take[int(a * SR):int(b * SR)].copy(); f = 90; seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f); s = int(V(a if a else 0) * SR); n = min(len(seg), N - s); vo[s:s + n] += seg[:n]
vo = filt(vo, 85, 'high'); vo = vo + .16 * filt(vo, 3800, 'high'); lev = np.sqrt(filt(vo ** 2, 9) .clip(0)); vo = vo / np.sqrt(np.mean(vo[np.abs(vo) > .02] ** 2)) * .17; comp = np.sqrt(filt(np.abs(vo) ** 2, 14).clip(1e-9)); vo = vo * (np.maximum(comp, .10) / .10) ** -.38
act = np.sqrt(filt((np.abs(vo) > .02).astype(float), 4).clip(0, 1)); duck = 1 - .52 * act
early = np.zeros((N, 2)); [early.__iadd__(np.stack([np.roll(vo, int(d * SR)) * a * (1 if k % 2 else .6), np.roll(vo, int(d * SR)) * a * (.6 if k % 2 else 1)], 1)) for k, (d, a) in enumerate([(.011, .10), (.019, .08), (.031, .055), (.047, .035)])]  # small metal room
mix = np.stack([vo, vo], 1) + early + mu * duck[:, None] * .62 + fx * (1 - .25 * act[:, None]) * .62
f = int(.12 * SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]; mix = np.tanh(mix * 1.15)
wav = tempfile.mktemp('.wav'); sf.write(wav, mix, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'loudnorm=I=-15:TP=-1.2:LRA=9', '-ar', '44100', '-b:a', '160k', sys.argv[2]], check=True); os.remove(wav); print('ok', round(TOTAL, 2), 's')

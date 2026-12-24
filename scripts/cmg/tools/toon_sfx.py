# Sound effects for the cartoon ads (match-v2, recipe-v2, forecast-v2). No music; every sound is synthesized here, and voice_mix.py puts the voice on top.
# Usage, from the repo root: python3 scripts/cmg/tools/toon_sfx.py <match|recipe|forecast> public/ads/audio/<name>-v2-sfx.mp3
# Scene times are read from the ad's own script, so a retimed ad only needs this run again.
import os, re, subprocess, sys
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
name, outp = sys.argv[1], sys.argv[2]
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
SRC = open(f'{ROOT}/public/ads/{name}-v2/{name}.js').read()
S = {k: float(v) for k, v in re.findall(r'(\w+): ([\d.]+)', re.search(r'const S = \{([^}]+)\}', SRC).group(1))}
num = lambda k: float(re.search(r'\b' + k + r' = ([\d.]+)', SRC).group(1))
TOTAL = num('TOTAL')
N = int(TOTAL * SR)
dry, wet = np.zeros((N + SR * 3, 2)), np.zeros((N + SR * 3, 2))
rng = np.random.default_rng(11)

# ---------- building blocks ----------
tt = lambda d: np.arange(int(d * SR)) / SR
flt = lambda x, f, kind, o=2: sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
bp = lambda x, a, b: flt(x, [a, b], 'band')
lp = lambda x, f: flt(x, f, 'low')
hp = lambda x, f: flt(x, f, 'high')
noise = lambda d: rng.standard_normal(int(d * SR))
sweep = lambda f: np.sin(2 * np.pi * np.cumsum(f) / SR)
def ad(x, a, d): return np.minimum(1, x / max(a, 1e-4)) * np.exp(-np.maximum(0, x - a) / d)   # attack, then decay
def put(t, s, v=1.0, pan=0.0, rev=0.12):
    i = int(t * SR)
    if i < 0 or i >= N: return
    s = s[:len(dry) - i]; th = (pan + 1) * np.pi / 4; st = np.stack([s * np.cos(th), s * np.sin(th)], 1) * v * 1.414
    dry[i:i + len(s)] += st; wet[i:i + len(s)] += st * rev
def moving(x, f0, f1, q=0.5, n=512):   # noise through a band whose centre slides from f0 to f1
    out, zi, L = np.zeros(len(x)), np.zeros((2, 2)), len(x)
    for k in range(0, L, n):
        c = f0 * (f1 / f0) ** (k / L); sos = butter(2, [c * (1 - q * .7), min(c * (1 + q), SR / 2 - 200)], 'band', fs=SR, output='sos')
        y, zi = sosfilt(sos, x[k:k + n], zi=zi); out[k:k + n] = y
    return out

# ---------- the sounds ----------
def pop(f=520, d=.12): x = tt(d); return sweep(f * (1 + 1.1 * np.exp(-x * 55))) * ad(x, .002, .032) * .7
def whoosh(d=.4, a=400, b=3200): x = tt(d); return moving(noise(d), a, b) * np.sin(np.pi * np.minimum(1, x / d)) ** 1.6 * 2.0
def thud(f=78, d=.3): x = tt(d); return sweep(f * (1 + .9 * np.exp(-x * 30))) * ad(x, .003, .075) + lp(noise(d), 700) * ad(x, .001, .018) * .8
def boom(d=1.1): x = tt(d); return sweep(48 + 60 * np.exp(-x * 9)) * ad(x, .003, .28) * 1.1 + lp(noise(d), 1400) * ad(x, .001, .09) * .8
def click(): x = tt(.07); return bp(noise(.07), 1800, 7000) * ad(x, .0005, .005) * 1.4 + np.sin(2 * np.pi * 1650 * x) * ad(x, .0005, .009) * .4 + np.sin(2 * np.pi * 190 * x) * ad(x, .001, .014) * .6
def bell(f=1046, d=1.4, parts=((1, 1, .5), (2.0, .5, .3), (3.01, .28, .18), (4.2, .16, .1))): x = tt(d); return sum(np.sin(2 * np.pi * f * m * x) * v * np.exp(-x / k) for m, v, k in parts) * np.minimum(1, x / .002) * .42
def sparkle(d=.7, n=12, lo=1800):
    out = np.zeros(int((d + .3) * SR))
    for k in range(n): i = int((k / n) ** .8 * d * SR); b = bell(lo * 2 ** (rng.integers(0, 15) / 12), .26, ((1, 1, .07), (2.7, .3, .03))); out[i:i + len(b)] += b[:len(out) - i] * (.5 + .5 * rng.random())
    return out * .7
def nope(): x = tt(.26); s = np.sign(np.sin(2 * np.pi * 146 * x)) + np.sign(np.sin(2 * np.pi * 155 * x)); return lp(s, 1100) * ((x < .1) | (x > .13)) * np.minimum(1, (.26 - x) / .03) * .34 + np.pad(thud(90, .2), (0, len(x)))[:len(x)] * .7
def slap(): x = tt(.12); return bp(noise(.12), 700, 5200) * ad(x, .0008, .016) * 1.9 + np.sin(2 * np.pi * 210 * x) * ad(x, .001, .02) * .8
def paper(d=.16): x = tt(d); return bp(noise(d), 1500, 7500) * np.sin(np.pi * x / d) * (0.6 + .4 * np.sin(2 * np.pi * 42 * x)) * 1.0
def heartbeat(): return np.concatenate([thud(62, .17), thud(54, .3) * .8])
def blip(up=True): x = tt(.15); f = np.where(x < .06, 660 if up else 880, 990 if up else 660); return sweep(f) * ad(x, .003, .05) * .5
def boing(f=180, d=.6): x = tt(d); return sweep(f * (1 + .55 * np.sin(2 * np.pi * 11 * x) * np.exp(-x * 5) + .5 * x)) * ad(x, .004, .16) * .6
def marker(d=.18): x = tt(d); return bp(noise(d), 2400, 5200) * (.55 + .45 * np.sin(2 * np.pi * 70 * x)) * np.sin(np.pi * x / d) ** .5 * 1.1
def chop(): x = tt(.2); return bp(noise(.2), 900, 6500) * ad(x, .0005, .008) * 1.9 + (np.sin(2 * np.pi * 235 * x) + .7 * np.sin(2 * np.pi * 410 * x)) * ad(x, .001, .03) * .9 + np.sin(2 * np.pi * 3900 * x) * ad(x, .001, .05) * .06
def clang(f=620, d=1.3): return bell(f, d, ((1, .7, .4), (1.52, .8, .5), (2.43, .6, .32), (3.17, .4, .22), (4.6, .3, .12), (6.1, .2, .07))) * .8
def shake(): x = tt(.07); return hp(noise(.07), 4500) * ad(x, .004, .013) * .9 + bp(noise(.07), 1500, 3000) * ad(x, .002, .008) * .4
def plop(): x = tt(.7); return sweep(170 + 520 * np.exp(-((x - .1) / .06) ** 2)) * ad(x, .004, .08) * .8 + moving(noise(.7), 2600, 500, .8) * ad(x, .003, .13) * 2.2 + thud(66, .7)[:len(x)] * .9
def splat(): x = tt(.2); return moving(noise(.2), 1900, 420, .8) * ad(x, .001, .035) * 2.2 + sweep(260 * np.exp(-x * 9) + 70) * ad(x, .002, .03) * .6
def kiss(): x = tt(.2); return moving(noise(.2), 1200, 3600, .4) * np.exp(-((x - .07) / .035) ** 2) * 1.6 + np.pad(pop(980, .1), (int(.1 * SR), 0))[:len(x)] * 1.1
def rattle(d=.5):
    out = np.zeros(int(d * SR))
    for t in np.arange(0, d, .043): c = clang(900 + 90 * rng.random(), .12); i = int(t * SR); out[i:i + len(c)] += c[:len(out) - i] * (.15 + .5 * t / d)
    return out
def wind(d, a=380, b=700, depth=.5): x = tt(d); n = noise(d); c = moving(n, a, b, .28, 1024); return c * (1 - depth + depth * np.sin(2 * np.pi * .7 * x + 1) * np.sin(2 * np.pi * .23 * x)) * np.minimum(1, x / .35) * np.minimum(1, (d - x) / .3) * 1.5
def thunder(): x = tt(2.2); return hp(noise(2.2), 900) * ad(x, .001, .05) * 1.3 + lp(noise(2.2), 210) * ad(x, .02, .55) * 5.5 * (.7 + .3 * np.sin(2 * np.pi * 5.3 * x)) + boom(2.2)[:len(x)] * .8
def beep(f=1200): x = tt(.13); return np.sin(2 * np.pi * f * x) * np.minimum(1, x / .004) * np.minimum(1, (.13 - x) / .02) * .3
def flip(): x = tt(.09); return bp(noise(.09), 900, 4200) * ad(x, .001, .012) * 1.4 + np.sin(2 * np.pi * 320 * x) * ad(x, .001, .014) * .5
def bird(f=2600):
    out = np.zeros(int(.5 * SR))
    for k, t in enumerate((0, .11, .2)): x = tt(.08); s = sweep(f * (1 + .25 * np.sin(np.pi * x / .08) + k * .06)) * np.sin(np.pi * x / .08); i = int(t * SR); out[i:i + len(s)] += s * .22
    return out
def patter(t0, t1, rate0, rate1, v=.3):   # ads landing all around, thicker and thicker
    t = t0
    while t < t1:
        k = (t - t0) / (t1 - t0); r = rng.random()
        put(t, paper(.07 + .09 * rng.random()) if r < .6 else slap() * .6 if r < .85 else pop(300 + 300 * rng.random(), .08), v * (.35 + .65 * rng.random()), rng.uniform(-.9, .9), .2); t += 1 / (rate0 + (rate1 - rate0) * k) * rng.uniform(.5, 1.5)
def end_card(e, drop=0):   # logo, words, button, tap: the same for all three
    put(e - .22, whoosh(.36), .4); put(e + .05, thud(84), .45); put(e + .08, bell(784, 1.5), .3, 0, .3); put(e + .3, whoosh(.24, 600, 2400), .22)
    for i in range(3): put(e + .55 + i * .06, pop(500 + 90 * i), .28)
    put(e + .85, pop(400, .16), .6); put(e + 1.75, click(), 1.0, .2); put(e + 1.84, bell(1568, 1.6), .32, 0, .35); put(e + 1.9, bell(2093, 1.6), .22, 0, .35)
    for i in range(5): put(e + .72 + i * .05, paper(.12), .3, -.6 + i * .3)

# ---------- the three ads ----------
def match():
    D = [(k, float(a), float(b), float(c)) for k, a, b, c in re.findall(r"\['(\w+)', ([\d.]+), ([\d.]+), ([\d.]+)\]", SRC)]; Y = num('YES')
    put(0, pop(420, .16), .7); put(.04, bell(880, 1.2), .2, 0, .3); put(1.1, slap(), .6, .3); put(1.11, pop(640), .4, .3); put(2.55, pop(700), .55, .6)
    put(3.26, bp(noise(.12), 1400, 6000) * ad(tt(.12), .0005, .014), 1.1, .6); put(3.32, boing(150, .5), .35, .6); put(3.8, whoosh(.36, 2600, 400), .5)
    put(S['dates'], thud(90), .5); put(S['dates'] - .04, pop(440), .35)
    for i, (k, a, b, c) in enumerate(D):
        fast = i > 2; put(b - .15, nope(), .62 if fast else .8, .15); put(b, whoosh(max(.18, c - b), 700, 3600), .55, -.4); put(b + .1, pop(330 + 40 * i), .45)
        if i < 3: put(b - .26, click(), .25, .3)
    for t in (6.98, 7.72, 10.05): put(t, pop(400, .14), .5); put(t + .07, pop(520), .4)
    for i in range(9): put(10.02 + i * .1, bell(1200 + 300 * (i % 2), .1, ((1, 1, .04), (2, .5, .02))), .13)
    o = S['one']; put(o - .02, whoosh(.5, 300, 2200), .5); put(o + .12, thud(70), .6); put(o + .45, sparkle(1.1, 16), .45, 0, .45); put(o + 1.15, bell(1175, 1.6), .3, 0, .4); put(o + 1.2, bell(1480, 1.6), .22, 0, .4)
    put(Y - .75, heartbeat(), .8); put(Y - .27, click(), .3, -.2); put(Y - .15, slap(), .7, -.2); put(Y - .1, bell(1568, .9), .35); put(Y, whoosh(.42, 600, 3400), .55, .5)
    for i in range(8): put(Y - .05 + i * .045, pop(620 + 70 * i), .28, .1 + i * .08)
    m = S['match']; put(m, whoosh(.36, 250, 4200), .9); h = m + .34; put(h, boom(), 1.05); put(h, slap(), .9); put(h + .02, clang(1100, .9), .18, 0, .4)
    for i in range(14): put(h + .05 + i * .05, pop(420 + 60 * (i * 5 % 9)), .22, rng.uniform(-.8, .8))
    put(h + .08, marker(.6), .3); put(h + .75, sparkle(.8), .4, 0, .4)
    for i in range(2): put(m + .92 + i * .9, heartbeat(), .5)
    c = S['chat']; put(c - .22, whoosh(.32, 2400, 500), .4)
    for i, (t, p) in enumerate(((.35, -.4), (1.2, .4), (2.0, -.4))):
        for j in range(3): put(c + t - .26 + j * .08, bell(900, .06, ((1, 1, .02),)), .28, p)
        put(c + t, blip(i != 1), 1.35, p)
    for i in range(7): put(c + 2.1 + i * .12, pop(700 + 60 * i, .09), .2, .5)
    put(c + 2.5, pop(360, .18), .7); put(c + 3.2, click(), 1.1, .2); put(c + 3.28, whoosh(.45, 300, 2800), .6)
    b = S['born']; put(b - .08, thud(74), .6); put(b + .62, pop(420, .16), .5); put(b + 1.72, marker(.18), .7, -.1); put(b + 1.86, marker(.16), .7, .1); L = b + num('SW')
    for i in range(4): put(L + .1 + i * .08, boing(260 + 60 * i, .3), .16, (-.7, .7, .8, -.8)[i]); put(L + .02 + i * .05, pop(460 + 50 * i), .25)
    put(L + .12, whoosh(.34, 3000, 500), .45); put(L + .44, boom(.8), .8); put(L + .46, sparkle(.9, 16), .55, 0, .4); put(L + .5, bell(1047, 1.4), .3, 0, .35); put(L + .56, bell(1319, 1.4), .26, 0, .35); put(L + .62, bell(1568, 1.4), .24, 0, .35)
    put(L + 1.6, slap(), .5, -.4); put(L + 2.6, slap(), .5, -.3)
    f = S['family']; put(f, thud(84), .5); put(f + .2, whoosh(1.6, 300, 1700), .35)
    for i in range(46): put(f + .15 + 1.9 * (i / 46) ** .8, pop(330 + rng.integers(0, 10) * 55, .09), .24, rng.uniform(-.9, .9))
    put(f + 1.08, slap(), .6); put(f + 2.15, slap(), .5); put(f + 3.66, slap(), .5); put(f + 3.7, sparkle(.7), .35, 0, .4); end_card(S['end'])

def recipe():
    P, PR, DG, K = num('PLOP'), num('PRESS'), num('DING'), num('KISS'); C = [float(x) for x in re.search(r'CHOPS = \[([^\]]+)\]', SRC).group(1).split(',')]; L = num('LIFT')
    put(0, clang(760, .7), .3); put(.25, rattle(L - .27), .5); put(L, clang(820, 1.6), .7, 0, .3); put(L, whoosh(.45, 500, 4200), .55, .3); put(L + .04, sparkle(1.0, 18), .5, 0, .45); put(L + .05, boing(200, .5), .25)
    for i in range(3): put(2.4 + i * .09, pop(430 + 110 * i), .4)
    s = S['slice']; put(s - .22, whoosh(.34), .4); put(s + .04, slap(), .55); put(s + .1, thud(110), .4); put(s + .14, pop(380, .16), .5); put(C[0] - 1.25, whoosh(.36, 900, 5200), .3, .1); put(C[0] - .95, bell(3300, .5, ((1, 1, .12), (1.5, .6, .08))), .13)
    for i, c in enumerate(C): put(c, chop(), 1.05, -.35 + i * .2); put(c, thud(120, .2), .5)
    put(C[3] + .1, whoosh(.32, 2600, 500), .3); b = S['brand']; put(b - .42, paper(.34), .8); put(b - .38, whoosh(.36, 700, 2800), .35)
    for i in range(5): put(b + .0 + i * .05, splat(), .28, -.3 + i * .15)
    put(b + .15, pop(380, .16), .5); put(b + .25, whoosh(.3), .25, .4)
    for i in range(22): put(b + (.52 + i * .083 if i < 10 else 1.82 + (i - 10) * .078), shake(), (.8 if i % 2 else .55) * (1 if i < 10 else 1.25), .25)
    for i in range(40): put(b + (.96 + i * .045 if i < 12 else 2.22 + (i - 12) * .028), pop(700 + rng.integers(0, 9) * 90, .05), .12, rng.uniform(-.5, .5))
    p = S['product']; put(p + .12, pop(380, .16), .5); put(p + .28, whoosh(.5, 2200, 500), .4)
    for i in range(7): put(p + .95 + i * .62, bp(noise(.22), 500, 1300) * np.sin(np.pi * tt(.22) / .22) * (.5 + .5 * np.sin(2 * np.pi * 31 * tt(.22))), .22)   # the string creaks
    put(P - .24, bell(1700, .2, ((1, 1, .03), (1.6, .7, .02))), .5); put(P - .24, slap(), .5); put(P - .2, whoosh(.2, 2600, 700), .5); put(P, plop(), 1.15, 0, .25)
    for i in range(6): put(P + .06 + i * .035, splat(), .6, (-.7, .8, -.8, .8, -.5, .5)[i])
    m = S['mix']; put(m + .05, pop(380, .16), .45); t, k = m + .1, 0
    while t < S['oven'] - .15: put(t, bp(noise(.09), 2600, 8200) * ad(tt(.09), .02, .02), .5 + .3 * (k % 2), .35 * (-1) ** k); put(t, clang(1900, .1), .06); k += 1; t += max(.06, .2 - .085 * (t - m))
    put(m + .2, whoosh(1.4, 260, 1300), .5); put(m + 1.2, whoosh(.6, 400, 4600), .6); o = S['oven']; put(o + .1, whoosh(.36, 3200, 500), .4); put(o + .44, thud(74), .7); put(o + .46, clang(420, .6), .25)
    for i in range(2): put(o + .4 + i * .08, pop(430 + 90 * i), .4)
    put(PR + .04, click(), 1.1, .2); put(PR + .06, thud(95), .5); d = DG - PR - .1; x = tt(d); put(PR + .1, (np.sin(2 * np.pi * 98 * x) + .5 * np.sin(2 * np.pi * 196 * x) + lp(noise(d), 260) * 1.2) * np.minimum(1, x / .2) * np.minimum(1, (d - x) / .1) * .1, 1)
    t = PR + .2
    while t < DG - .03: put(t, bell(2300, .05, ((1, 1, .012), (1.7, .6, .008))), .42, .1); t += max(.05, .17 - .06 * (t - PR))
    for t in (PR + .1, PR + .36, 23.32):
      for i in range(3): put(t + i * .07, pop(420 + 80 * i), .32)
    for i in range(18): put(PR + .32 + i * .045, bell(1500 + 120 * (i * 5 % 11), .06, ((1, 1, .02),)), .12, rng.uniform(-.5, .5))
    put(DG, bell(2093, 2.0, ((1, 1, .7), (2.01, .6, .4), (2.99, .35, .25), (5.2, .12, .1))), 1.0, 0, .35); put(DG, boing(170, .5), .35); put(DG + .02, thud(70), .6)
    c = S['cake']; put(c - .22, whoosh(.34), .4)
    for i in range(4): h = c - .1 + i * .27 + .22; put(h - .2, whoosh(.22, 3000, 600), .3); put(h, thud(70 + 12 * i), .95); put(h, splat(), .45)
    for i in range(5): put(c + (1.4, 1.5, 2.4, 2.5, 2.6)[i], pop(400 + 80 * i), .35)
    put(c + 1.35, pop(760, .14), .6); put(c + 2.42, slap(), .5); put(c + 2.42, sparkle(1.0, 22), .55, 0, .45)
    for i in range(3): put(c + 2.42 + i * .09, bell((1047, 1319, 1568)[i], 1.4), .24, 0, .35)
    k = S['kiss']; put(k - .2, whoosh(.32, 2600, 500), .4); put(k + .02, pop(340, .16), .4); put(k + .1, whoosh(.3, 500, 1600), .22); put(K - .05, kiss(), 1.3, .1, .2); put(K + .06, whoosh(.35, 700, 4200), .4, .3); put(K + .06, sparkle(1.0, 18), .55, 0, .45); put(K + .1, bell(1568, 1.4), .3, 0, .35); end_card(S['end'])

def forecast():
    H, F, P, M = num('HIT'), num('FIRST'), num('POUR'), num('SMACK')
    put(0, wind(5.2, 420, 640, .6), .5, -.2); put(0, thud(80), .5); put(.02, boing(120, .6), .18)
    for i in range(3): put(.18 + i * .14, flip(), .5)
    for i in range(7): put(.65 + i * .65, paper(.2), .4, -.8 + i * .26); put(.65 + i * .65, thud(140, .12), .16, -.8 + i * .26)
    put(3.75, boing(110, .6), .3)
    s = S['sat']; put(s - .22, whoosh(.34), .45); put(s, wind(5.4, 300, 950, .4), .42, -.4)
    for i in range(6): put(s + .5 + i * .85, beep(1320), .4, .4, .3)
    put(s + .16, whoosh(.3, 500, 2200), .3, .4)
    for i in range(5): put(s + .2 + i * .1, pop(400 + 70 * i), .32)
    put(s + .47, pop(620), .5, .4); put(s + .78, whoosh(.24, 900, 3600), .28, .2); put(s + 1.5, slap(), .5, -.4); put(s + 4.45, beep(1760), .45, .4, .3)
    f = S['front']; put(f, wind(H - f + .1, 420, 1700, .3), .8, -.2); put(f + .15, pop(300, .2), .6, .4); put(f + .4, pop(520), .4, .6)
    for i in range(5): put(f + .06 + (.4, .47, 1.2, 1.27, 1.34)[i], pop(400 + 60 * i), .3)
    put(H - .45, whoosh(.48, 300, 4800), .8); put(H, thunder(), 1.15, 0, .3); put(H + 1.1, thunder() * .7, .6, .5, .3)
    for i in range(20): put(H + .05 + i * .035, paper(.08), .3, rng.uniform(-.8, .8))
    w = S['week']; put(w - .22, whoosh(.32), .45)
    for i in range(3): put(w + .02 + i * .07, pop(400 + 80 * i), .3)
    R = [float(x) for x in re.search(r'FLIP = \[([^\]]+)\]', SRC).group(1).split(',')]
    for i, t in enumerate(R): put(t, flip(), 1.0, -.3 + i * .1); put(t + .07, pop(330 + 55 * i), .32, -.3 + i * .1)
    put(21.72, slap(), .9, .4); put(21.73, bell(1568, 1.0), .3, .4, .3)
    p = S['pour']; put(p - .2, whoosh(.3), .4); put(p + .1, lp(noise(1.6), 170) * np.sin(np.pi * tt(1.6) / 1.6) * 3.4, .5); put(F, whoosh(.33, 3200, 700), .45); put(F + .33, slap(), .9); put(F + .33, boing(210, .6), .6); put(F + .53, pop(460), .45)
    put(P, thunder(), .95, 0, .3); put(P + 1.5, pop(420, .16), .5); put(P + .27, whoosh(.24, 400, 2600), .5); put(P + .4, slap(), .6); L = S['live']; patter(P + .3, L - .05, 14, 42, .5)
    put(P + 2.0, pop(560), .5)
    for i in range(3): put(P + 1.0 + i * .507, boing(230 + 20 * i, .25), .2)
    put(L - .18, whoosh(.3), .4); put(L, wind(S['end'] - L, 700, 1100, .5), .72); patter(L, S['end'] - .15, 12, 14, .34)
    for i in range(4): put(L + .1 + i * .1, pop(400 + 70 * i), .3)
    put(L + .3, whoosh(.3, 500, 2400), .3, -.4); put(M - .34, whoosh(.36, 800, 4600), .8, .4); put(M, slap(), 1.5); put(M, thud(88), .9); put(M + .03, boing(140, .7), .45); put(M + 1.0, pop(640), .6, -.4)
    for i in range(3): put(M + 1.02 + i * .07, pop(430 + 80 * i), .3)
    e = S['end']; put(e + .1, whoosh(.9, 500, 2600), .22)
    for i, t in enumerate((.5, 1.3, 2.35, 3.0)): put(e + t, bird(2500 + 260 * (i % 3)), .55, (-.6, .7, -.3, .5)[i], .3)
    end_card(e)

globals()[name]()

# ---------- small room, then level ----------
x = tt(.9); ir = np.stack([lp(hp(noise(.9), 350), 6500) * np.exp(-x / .16) for _ in range(2)], 1); ir /= np.sqrt((ir ** 2).sum(0))
mix = dry + np.stack([fftconvolve(wet[:, c], ir[:, c])[:len(wet)] for c in range(2)], 1) * 1.6
mix = mix[:N]; mix[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]; mix = np.tanh(mix / np.percentile(np.abs(mix), 99.9) * .9)
raw = (mix / np.abs(mix).max() * .9 * 32767).astype('<i2').tobytes()
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'highpass=f=32,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'libmp3lame', '-b:a', '160k', outp], input=raw, check=True)
print('ok', outp)

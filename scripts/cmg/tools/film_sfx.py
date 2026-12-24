# Sound effects for the film-style ads (tired, founder, ballad). film_mix.py puts the voices and the music on top.
# Usage, from the repo root: python3 scripts/cmg/tools/film_sfx.py <tired|founder|ballad>
# Borrows the building blocks and sounds of toon_sfx.py; scene and word times are read from the ad's own script.
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ad_name = sys.argv[1]
sys.argv = ['toon_sfx.py', ad_name, os.path.join(HERE, '..', '..', '..', 'public', 'ads', 'audio', f'{ad_name}-sfx.mp3')]
code = open(os.path.join(HERE, 'toon_sfx.py')).read().replace("public/ads/{name}-v2/{name}.js", "public/ads/{name}/{name}.js").replace('os.path.abspath(__file__)', f'{os.path.join(HERE, "toon_sfx.py")!r}')
kit, rest = code.split('# ---------- the three ads ----------'); tail = rest.split('globals()[name]()')[1]
exec(kit)
words = lambda key: [float(x) for x in re.findall(r"\[[\"'][^\"'/]*[\"'], ([\d.]+)\]", re.search(r'\b' + key + r': (\[\[.*?\]\])', SRC, re.S).group(1))]
nums = lambda key: [float(x) for x in re.search(r'\b' + key + r' = \[([^\]]+)\]', SRC).group(1).split(',')]

def rain(d): x = tt(d); return (hp(noise(d), 2500) * .16 + bp(noise(d), 500, 1500) * .1) * np.minimum(1, x / .2) * np.minimum(1, (d - x) / .2)
def glass():
    out = np.zeros(int(1.5 * SR)); s = hp(noise(.12), 2500) * ad(tt(.12), .0005, .02) * 1.6; out[:len(s)] += s
    for k in range(46): i = int((rng.random() ** 1.7) * 1.15 * SR); b = bell(2200 + 5200 * rng.random(), .3, ((1, 1, .05 + .06 * rng.random()), (1.53, .5, .03))); out[i:i + len(b)] += b[:len(out) - i] * (.25 + .6 * rng.random())
    return out
def cheer(d):
    x = tt(d); v = sum(bp(noise(d), f, f * 1.35) * (1 + .5 * np.sin(2 * np.pi * (2 + k) * x + k)) for k, f in enumerate((420, 780, 1250, 1900))); return v * .34 * np.minimum(1, x / .35) * np.minimum(1, (d - x) / .6)
def gull(): x = tt(.5); return sweep(1250 + 650 * np.sin(np.pi * np.minimum(1, x / .3)) - 500 * x) * np.sin(np.pi * x / .5) ** .7 * .26
def wave(d=3.2): x = tt(d); return moving(noise(d), 380, 1500, .8) * np.sin(np.pi * x / d) ** 1.5 * .9
def tick(): x = tt(.04); return bp(noise(.04), 2500, 7000) * ad(x, .0004, .004) * 1.2 + np.sin(2 * np.pi * 2300 * x) * ad(x, .0004, .006) * .3
def scribble(d): x = tt(d); return bp(noise(d), 2600, 6800) * (.3 + .7 * np.abs(np.sin(2 * np.pi * 7 * x + 2 * np.sin(5 * x)))) * .5
def hum(d, a=52): x = tt(d); return (np.sin(2 * np.pi * a * x) * .5 + lp(noise(d), 240) * .8) * np.minimum(1, x / .3) * np.minimum(1, (d - x) / .3) * .3
def pills(t0, t1, r): 
    t = t0
    while t < t1: put(t, (paper(.07) if rng.random() < .5 else slap() * .5 if rng.random() < .6 else pop(320 + 300 * rng.random(), .07)), .2 + .25 * rng.random(), rng.uniform(-.9, .9), .2); t += rng.uniform(.4, 1.6) / r

def tom(f): x = tt(.7); return sweep(f * (1 + .7 * np.exp(-x * 22))) * ad(x, .002, .17) * 1.1 + bp(noise(.7), 300, 2600) * ad(x, .001, .05) * .9
def pad(d, notes):   # a warm synth chord that rings out
    x = tt(d); v = sum(np.sin(2 * np.pi * f * q * k * x + k) / k ** 1.3 for f in notes for q in (.9965, 1, 1.0038) for k in range(1, 7)); return lp(v, 2600) * np.minimum(1, x / .03) * np.exp(-x / 2.6) * np.minimum(1, (d - x) / .8) * .07

def ballad():
    put(.03, clang(240, .5), .3); put(.06, thud(70), .5); put(.12, hum(S['headline'] - .1, 60), .5)
    for k in ('headline', 'heart', 'left', 'apart', 'likes'): put(S[k] - .1, whoosh(.3), .28)
    h = S['heart']
    for i in range(3): put(h + .02 + i * .92, heartbeat(), .26)
    put(S['left'], rain(S['likes'] - S['left']), .45); w = words('left'); put(w[3], click(), .5); put(w[-1] + .33, click(), .5)
    b = words('apart')[-1]; put(b, glass(), 1.0, 0, .4); put(b, thunder(), .8, 0, .3)
    for i, t in enumerate(words('likes')[1:4]): put(t, blip(), .8, -.3 + .3 * i); put(t, pop(420 + 120 * i, .14), .6)
    m = words('mom')
    for i, t in enumerate((m[0] - .13, m[1] - .13, m[4] + .1)): put(t, blip(i < 2), .8); put(t, slap(), .3)
    f0 = S['fill']; n = (S['ad1'] - f0) / 8   # the drum fill, down the toms
    for i, (q, h) in enumerate(((0, 190), (1, 190), (2, 160), (3, 160), (4, 130), (5, 130), (6, 100), (6.5, 100), (7, 84), (7.5, 84))): put(f0 + q * n, tom(h), .75 + .03 * i, -.5 + .1 * i, .35)
    for k in ('ad1', 'ad2'):
        t = words(k)[0]; put(t, boom(), .8); put(t, sparkle(.9), .35, 0, .4); put(t, cheer(2.6), .5)
    f = words('winner')[4]; put(f - .05, whoosh(.6, 300, 4200), .6); put(f + .28, sparkle(.9, 16), .5, 0, .4)
    s = S['hundreds']; pills(s, S['under'] - .1, 13); put(s, whoosh(1.2, 200, 1800), .5); put(S['under'], cheer(3.0), .6)
    for i in range(18): put(S['under'] + i / 7, beep(1500), .22)
    e = S['end']; put(e, boom(), .7); put(e, cheer(TOTAL - e - .1), .55); put(e - .02, tom(84), .9, 0, .4); put(e, pad(TOTAL - e - .05, (65.4, 130.8, 196, 261.6, 329.6, 392, 523.3)), 1.9, 0, .4); put(e + .02, sparkle(1.4, 22), .35, 0, .5); put(e + 3.5, click(), 1.0); put(e + 3.6, bell(1568, 1.0), .3, 0, .35)

def tired():
    put(0, hum(S['same'], 58), .5)
    for i in range(int(S['same'])): put(.4 + i, tick(), .5, .5)
    s, d = words('same'), words('day'); put(S['same'] - .05, paper(.2), .8); t = s[0] + .4
    while t < d[0] - .3: put(t, flip(), .9, rng.uniform(-.3, .3)); t += .21
    for t in d: put(t, slap(), .7); put(t, paper(.2), .6)
    for k in ('feel', 'ask', 'bad'): put(S[k] - .02, paper(.1), .25); put(S[k] + .9, scribble(.9), .5, .3); put(S[k], hum(1.8, 58), .4)
    a, b = nums('NUM'); a -= .9; last = 0
    for i in range(400):
        t = a + (b - a) * i / 400; k = (t - a) / (b - a); z = int(46 * k * k * (3 - 2 * k))
        if z > last: put(t, tick(), .55, .3); last = z
    put(b, bell(880, .9), .45); put(b, thud(90), .6)
    w = words('scrolls')[-1]; put(w + .4, boing(260, .5), .35)
    for i in range(7): put(w + .45 + i * .13, plop()[:int(.3 * SR)] * .4, .3, rng.uniform(-.5, .5))
    r = S['rx']; put(r - .1, whoosh(.4), .6); put(r + .2, slap(), .6)
    for i, t in enumerate(nums('RX')): put(t, scribble(.5), .8, -.3); put(t + .32, pop(420 + 90 * i, .15), .7, .3); put(t + .33, slap(), .5, .3)
    put(nums('RX')[1] + .5, pop(620), .5, .4)
    for i in range(3): put(nums('RX')[2] + .4 + i * .35, tick(), .8, .3)
    n = num('NEW'); put(S['mirror'], whoosh(.3), .3); put(n, sparkle(1.1, 20), .7, .3, .5); put(n, pop(300, .2), .6, .3); put(n, bell(1318, 1.4), .35, .3, .4); put(n + 1.5, bell(2093, .7), .3, .4, .4)
    p = S['pour']; put(p, pop(360, .18), .6); put(p + .15, whoosh(.5, 300, 2000), .5); put(p + .6, shake(), .9); pills(p + .5, S['stop'] - .15, 26); put(float(re.search(r'under: ([\d.]+)', SRC).group(1)), slap(), .8)
    e = S['beach']; put(e, wave(3.4), .55, -.3); put(e + 2.6, wave(3.2), .55, .3); put(e + 5.2, wave(3.2), .5)
    for t in (.6, 1.5, 4.4): put(e + t, gull(), .5, rng.uniform(-.7, .7), .4)
    q = num('SHE'); put(q - .75, whoosh(.45), .4); put(q, boing(120, .6), .5, .4); put(q + .36, thud(70, .4), .8); end_card(S['end'])

def cricket(d):   # one cricket, chirping in threes
    x = tt(d); return np.sin(2 * np.pi * 4300 * x) * (np.sin(2 * np.pi * 27 * x) > 0) * ((x % .92) < .32) * np.minimum(1, x / .2) * np.minimum(1, (d - x) / .15) * .12
def night(a, b, v=1): d = b - a; put(a, cricket(d), v, -.6, .3); put(a + .37, cricket(d - .37)[::-1] * .7, v, .6, .4); put(a, wind(d, 200, 420) * .3, v)
def snore(): x = tt(1.0); return bp(noise(1.0), 180, 900) * (.35 + .65 * (np.sin(2 * np.pi * 31 * x) > 0)) * np.sin(np.pi * x) ** 2 * .9
def hoof(v=1): return lp(thud(58 + 26 * rng.random(), .16), 900) * v

def founder():
    night(0, S['close']); night(S['close'], S['wait'], .55); put(0, beep(1650), .5, -.5); put(.16, beep(1650), .5, -.5); put(num('OWNER') - .02, whoosh(.3, 500, 2400), .3)
    put(S['leaves'] - .06, rattle(.6), .5, .4); put(S['leaves'], bird(1150), .4, .6, .5); put(words('soli')[0] - .1, rattle(.4), .35, -.5)
    f = words('ninth')[2]
    for i in range(9): put(S['close'] + .1 + i * (f - S['close'] - .08) / 9, click(), .75, .2)
    put(f, bell(988, .8), .3, .2); put(S['desk'], scribble(.9), .2, .4); put(words('tue')[1], thud(80), .5)
    w = S['watch']; put(w, whoosh(.65, 2400, 300), .5); put(w + .66, click(), .9)
    for k in ('LEFT', 'RIGHT'): a, b = nums(k); put(a - .12, click(), .9); put(a, whoosh(b - a, 260, 700), .3); put(b, click(), .9); put(b + .04, pop(700), .35)
    put(S['wait'], hum(S['win'] - S['wait'], 72), .7); put(words('wait')[1], thud(62, .4), .7); put(19.55, whoosh(.35), .35)
    v = S['win']; put(v, wind(S['joy'] - v, 300, 900), .4); put(v + .02, rattle(.7), .7)
    for i in range(6): put(v + .1 + i * .11, hoof(), .5 - .05 * i, -.5 + i * .1)
    put(v + .7, bird(2700), .5, .6, .4); put(words('win')[2] + .15, bell(784, 1.4), .3, 0, .4)
    for t in (words('logo')[1], words('prod')[1]): put(t - .15, whoosh(.25), .4); put(t, pop(520, .16), .8); put(t + .01, slap(), .4)
    n = num('NEW'); put(n - .3, whoosh(.32, 400, 4200), .6); put(n, sparkle(1.1, 20), .7, 0, .5); put(n, boom(), .5); put(n, bell(1318, 1.4), .35, 0, .4); put(S['joy'], cheer(1.2), .35)
    a, h, e = S['listen'], S['herd'], S['dawn']; put(a, wind(h - a + .3, 260, 700), .45); put(a + .25, bird(2300), .3, .7, .5)
    d = e - a - .5; x = tt(d); put(a + .5, lp(noise(d), 130) * 3.2 * np.minimum(1, (x / 1.6) ** 2) * np.minimum(1, (d - x) / .5), .55)
    t = h - .35
    while t < e - .15:
        g = min(1, (t - h + .4) / 1.2) * min(1, (e - t) / .6); slow = 1 if t < h + 4.3 else 1.7
        put(t, hoof(), .55 * g, rng.uniform(-.8, .8), .15); t += rng.uniform(.018, .05) * slow
    for i in range(5): put(h + .3 + i * 1.1, boing(95 + 30 * rng.random(), .55), .3, rng.uniform(-.7, .7), .4)   # they moo a little
    put(e, wind(S['end'] - e, 260, 520), .25); put(e + .1, bird(2600), .5, -.6, .5); put(e + 1.4, bird(3000), .4, .6, .5); put(e + 2.9, bird(2500), .35, -.2, .5)
    put(e - .02, beep(1650), .4, -.5); s = S['sleep']; put(s + 1.35, snore(), .6, .1, .2); end_card(S['end']); night(S['end'] + .1, TOTAL - .1, .5)

globals()[name]()
exec(tail)

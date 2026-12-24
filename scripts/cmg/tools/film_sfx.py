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

def ballad():
    put(.05, clang(240, .5), .5); put(.1, thud(70), .7); put(.12, hum(S['headline'] - .1, 60), .5)
    for k in ('headline', 'heart', 'left', 'apart', 'likes'): put(S[k] - .1, whoosh(.3), .28)
    h = S['heart']
    for i in range(3): put(h + .02 + i * .92, heartbeat(), .5)
    put(S['left'], rain(S['likes'] - S['left']), .8); w = words('left'); put(w[3], click(), .5); put(w[-1] + .33, click(), .5)
    b = words('apart')[-1]; put(b, glass(), 1.0, 0, .4); put(b, thunder(), .8, 0, .3)
    for i, t in enumerate(words('likes')[1:4]): put(t, blip(), .8, -.3 + .3 * i); put(t, pop(420 + 120 * i, .14), .6)
    m = words('mom')
    for i, t in enumerate((m[0] - .13, m[1] - .13, m[4] + .1)): put(t, blip(i < 2), .8); put(t, slap(), .3)
    for k in ('ad1', 'ad2'):
        t = words(k)[0]; put(t, boom(), .8); put(t, sparkle(.9), .35, 0, .4); put(t, cheer(2.6), .5)
    f = words('winner')[4]; put(f - .05, whoosh(.6, 300, 4200), .6); put(f + .28, sparkle(.9, 16), .5, 0, .4)
    s = S['hundreds']; pills(s, S['under'] - .1, 13); put(s, whoosh(1.2, 200, 1800), .5); put(S['under'], cheer(3.0), .6)
    for i in range(18): put(S['under'] + i / 7, beep(1500), .22)
    e = S['end']; put(e, boom(), .7); put(e, cheer(TOTAL - e - .1), .55); put(e + 2.5, click(), 1.0); put(e + 2.6, bell(1568, 1.4), .3, 0, .35)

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

globals()[name]()
exec(tail)

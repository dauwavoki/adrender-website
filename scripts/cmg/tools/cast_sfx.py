# Sound effects and small played-in-code backing tracks for the third fun set (noir, shopping, thumb). film_mix.py puts the voices on top.
# Usage, from the repo root: python3 scripts/cmg/tools/cast_sfx.py <noir|shopping|thumb>
# Borrows every sound of toon_sfx.py and film_sfx.py; scene and word times are read from the ad's own script.
import os
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'film_sfx.py')).read().rsplit('\nglobals()[name]()\n', 1)[0]
exec(_src)
w0 = lambda key, i=0: words(key)[i]
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
fade = lambda x, d, a=.3, b=.3: np.minimum(1, x / a) * np.minimum(1, (d - x) / b)

# ---------- instruments ----------
def bass(n, d=.7): x = tt(d); f = hz(n); return (np.sin(2 * np.pi * f * x) + .55 * np.sin(4 * np.pi * f * x) * np.exp(-x * 7) + .25 * np.sin(6 * np.pi * f * x) * np.exp(-x * 14)) * ad(x, .006, .26) + bp(noise(d), 700, 2200) * ad(x, .001, .008) * .25
def brush(d=.2, v=1): x = tt(d); return hp(noise(d), 3800) * np.sin(np.pi * x / d) ** 1.4 * .32 * v
def vibes(n, d=1.6): return bell(hz(n), d, ((1, 1, .7), (4.0, .22, .12), (10, .05, .03)))
def organ(n, d): x = tt(d); f = hz(n); return sum(np.sin(2 * np.pi * f * k * x + .3 * np.sin(2 * np.pi * 6.2 * x)) * v for k, v in ((1, 1), (2, .6), (3, .35), (4, .28), (8, .1))) * fade(x, d, .008, .03) * .16
def hat(): x = tt(.06); return hp(noise(.06), 7500) * ad(x, .001, .014) * .6
def snare(): x = tt(.2); return bp(noise(.2), 1200, 8000) * ad(x, .001, .05) * .9 + np.sin(2 * np.pi * 190 * x) * ad(x, .001, .05) * .5
def kick(): x = tt(.3); return sweep(50 + 110 * np.exp(-x * 40)) * ad(x, .002, .1) * 1.1
def clap():
    out = np.zeros(int(.25 * SR))
    for k in (0, .011, .023): i = int(k * SR); s = bp(noise(.2), 900, 4500) * ad(tt(.2), .001, .03); out[i:i + len(s)] += s[:len(out) - i]
    return out * .9
def swipe(): return whoosh(.16, 900, 3800) * .5
def ref_whistle(d=.5): x = tt(d); return (np.sin(2 * np.pi * (2850 + 90 * np.sign(np.sin(2 * np.pi * 34 * x))) * x) * .3 + bp(noise(d), 2400, 3400) * .25) * fade(x, d, .02, .05)
def crowd(d, f=1): x = tt(d); v = sum(bp(noise(d), a * f, a * f * 1.4) * (1 + .35 * np.sin(2 * np.pi * (.7 + k * .4) * x + k)) for k, a in enumerate((300, 520, 860, 1400))); return v * .3 * fade(x, d, .3, .4)
def creak(d=.7): x = tt(d); f = 260 + 190 * np.sin(np.pi * x / d) ** 2; return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (np.sin(2 * np.pi * (24 + 20 * x / d) * x) > .2), 2600) * np.sin(np.pi * x / d) * .22
def flashbulb(): x = tt(.9); return hp(noise(.9), 1500) * ad(x, .0005, .035) * 1.3 + np.sin(2 * np.pi * np.cumsum(6200 + 4200 * x) / SR) * ad(x, .05, .3) * .06

def noir():
    d0 = S['door']; put(0, rain(S['lineup']), .75); put(.1, thunder(), .7, .3, .4); put(S['scene'], rain(S['crowd'] - S['scene']) * .5, .3)
    # a walking bass and brushes under the detective, 92 beats a minute, until the colour comes in
    q = 60 / 92; line = [38, 41, 45, 48, 50, 48, 45, 41, 43, 46, 50, 53, 45, 49, 52, 49]; t, i = .35, 0; mute = lambda t: S['room'] - .1 < t < S['pal'] + 1.2 or w0('one') - .2 < t < S['well']
    while t < S['end'] - .2:
        if not mute(t):
            put(t, bass(line[i % 16]), .8, -.1, .1); put(t + (q * .5 if i % 2 else 0), brush(.24), .7, .25)
            if i % 2: put(t, hat(), .25, .3)
            if i % 8 == 6: put(t + q * .66, vibes(line[(i + 2) % 16] + 36), .12, .4, .5)
        t += q; i += 1
    s = S['scene']; put(s, flashbulb(), .8, -.3); put(s + .85, flashbulb(), .6, .4)
    for k in range(3): put(s + .15 + k * .12, slap(), .4, [-.4, .5, .3][k])
    c = S['crowd']; t = c + .1
    while t < S['lineup'] - .1: put(t, swipe(), rng.uniform(.15, .4), rng.uniform(-.9, .9)); t += rng.uniform(.05, .13)
    l = S['lineup']; put(l, clang(180, 1.0), .5, 0, .4); put(l + .05, thud(60), .6); put(l + .3, whoosh(1.4, 250, 900), .3)
    for k in ('photo', 'head', 'ad'): a = w0(k) - .12; put(a, flashbulb(), .8); put(a, thud(70), .7); put(a + .02, clang(300, .5), .25)
    r = S['room']; put(r, hum(d0 - r, 58), .9); put(r, clang(150, 1.1), .5, 0, .4)
    for k in range(4): put(r + .3 + k * 1.5, creak(.5), .28, .4 * (-1) ** k)
    for k in range(6): put(r + .6 + k * .7, plop()[:int(.3 * SR)] * .35, .35, rng.uniform(-.4, .4))
    p = S['pal']; put(p, thud(52, .5), .9); put(p + .75, bass(38, 1.2), .8)
    put(d0 + .02, creak(.8), .6, -.3, .4)
    for k in range(3): put(d0 + .45 + k * .3, chop() * .5, .5, -.2 + .1 * k, .4)   # heels
    put(w0('she', 3), sparkle(.9, 12), .3, .2, .5)
    for a in (w0('take', 1) - .1, w0('logo', 1), w0('prod', 1)): put(a - .28, whoosh(.3), .35, .4); put(a, slap(), .8); put(a, paper(.12), .4)
    o, w = w0('one'), w0('two'); n = num('NEW')
    for a in (o, w): put(a, thud(64, .4), .8); put(a, tick(), .9)
    x = tt(n - o); put(o, lp(noise(n - o), 300) * 2 * (x / (n - o)) ** 2, .7); put(n, boom(), 1.1); put(n, sparkle(1.4, 26), .8, 0, .5); put(n, bell(1174, 1.6), .4, 0, .5); put(n + .02, clang(520, 1.0), .25)
    e = S['well']; put(e + .1, boing(210, .5), .45, -.2); put(e + .2, boing(260, .5), .4, .2); a = S['alive']; b = w0('breath')
    for k in range(2): put(a + .1 + k * .55, heartbeat(), .9)
    put(b + .35, whoosh(.6, 300, 2600), .5); put(b + .95, pop(420, .2), .8); put(b + 1.35, click(), 1.1); put(b + 1.36, bell(1568, 1.2), .5, 0, .4)
    v = S['night']; h, z = w0('hund'), w0('under', 3) + .7; put(v, wind(S['end'] - v, 220, 480), .35)
    t = h - .1
    while t < z: k = (t - h) / (z - h); put(t, blip(True) if rng.random() < .3 else pop(500 + 700 * max(0, k) + 300 * rng.random(), .08), .22 + .2 * k, rng.uniform(-.9, .9), .3); t += rng.uniform(.02, .07)
    put(z, sparkle(1.2, 20), .45, 0, .5); put(w0('town'), cheer(2.2) * .4, .3); end_card(S['end'])

def shopping():
    n = S['now']; put(0, hum(n, 60), .5)
    for i in range(int(n * 2)): put(i * .5 + .2, tick(), .4, -.5)
    # sad little piano while it is grey
    for i, k in enumerate((60, 63, 58, 62, 56, 60, 55, 59)): put(.25 + i * 1.05, vibes(k, 1.4), .3, -.2, .3)
    for i in range(7): put(.45 + i * .27, pop(300 - 18 * i, .1), .35, rng.uniform(-.5, .5)); put(.95 + i * .25, slap() * .5, .35)
    for i in range(6): put(.3 + i * .35, chop() * .3, .3, -.7)
    p = S['tape']
    for i in range(9): put(p + i / 4.2, rattle(.2) * .3 + bp(noise(.2), 1500, 6500) * np.linspace(.2, 1, int(.2 * SR)) * .7, .6, rng.uniform(-.5, .5))
    for i in range(34): put(p + .6 + i * .055, paper(.07), .35, rng.uniform(-.8, .8))
    f = S['fed']; put(f + .12, whoosh(.25, 2600, 400), .5); put(f + .28, paper(.35), 1.0); put(f + .28, thud(80), .8); put(n - .5, nope(), 1.0); put(n - .5, thud(60, .4), .9)
    put(n - .08, hp(noise(.2), 1200) * .35, .7); put(n, boom(), .9); put(n, sparkle(1.0, 18), .6, 0, .4); put(n + .05, cheer(1.6), .5)
    # the jingle: a bright organ, bass and drums, 124 beats a minute, from the colour to the end
    b = 60 / 124; ch = [(60, 64, 67), (57, 60, 64), (65, 69, 72), (55, 59, 62)]; t, i = n + .1, 0; off = lambda t: num('DING') - .55 < t < num('DING') + .1
    while t < S['end'] - .05:
        bar = (i // 4) % 4; c = ch[bar]
        if not off(t):
            put(t, kick() if i % 2 == 0 else snare(), .55 if i % 2 == 0 else .4); put(t + b / 2, hat(), .4, .3); put(t, hat(), .3, .3); put(t, bass(c[0] - 24, .4), .7)
            for k in c: put(t + b / 2, organ(k + 12, b * .38), .5, -.25, .15)
            if i % 4 in (0, 3): put(t, vibes([84, 81, 77, 79][bar] - (3 if i % 4 else 0), .6), .22, .35, .3)
        t += b; i += 1
    put(w0('its') - .05, boing(150, .4), .4); put(w0('its'), bell(1318, 1.2), .4, 0, .4)
    for k in (w0('drop', 1), w0('logo', 1), w0('prod', 1)): put(k - .42, whoosh(.5, 500, 2600), .45); put(k + .22, clang(900, .5), .3); put(k + .22, thud(120, .2), .7)
    g0 = w0('sec') - .05; d = num('DING'); x = tt(d - g0 + .05); put(g0, click(), 1.1); put(g0 + .03, lp(np.sign(np.sin(2 * np.pi * np.cumsum(90 + 190 * np.minimum(1, x * 3)) / SR)), 1900) * .22 * fade(x, d - g0 + .05, .05, .04) + bp(noise(d - g0 + .05), 1200, 5000) * .2 * fade(x, d - g0 + .05, .1, .04), .9)
    put(d, bell(2093, 1.6), .8, 0, .4); put(d, pop(300, .25), 1.0); put(d + .02, sparkle(1.2, 24), .7, 0, .4); put(d + .05, cheer(1.8), .5)
    j = S['jess']; put(j, whoosh(.25), .4); put(S['wait'], boing(140, .4), .5); m = w0('more') - .1; put(m, boom(), .7); put(m, whoosh(.3), .5)
    s = S['pour']; e = S['pay']; x = tt(e - s); put(s, lp(np.sign(np.sin(2 * np.pi * np.cumsum(230 + 20 * np.sin(9 * x)) / SR)), 1500) * .12 * fade(x, e - s, .1, .1), .8); pills(s + .1, e - .1, 24); put(w0('under'), slap(), .8)
    for i in range(8): put(s + .2 + i * .33, pop(380 + 60 * i, .14), .5, rng.uniform(-.6, .6))
    r = lambda t: (put(t, bell(2637, .7), .5, 0, .3), put(t + .09, bell(3136, .9), .5, 0, .3), put(t, clang(1500, .3), .25))   # till
    r(w0('thou') - .35); put(S['free'] + .05, whoosh(.45), .5); put(S['free'] + .5, thud(70), .5); f = w0('free') - .1; put(f, boom(), .9); r(f); put(f + .05, cheer(2.2), .6); put(f, sparkle(1.2, 22), .5, 0, .4)
    for k in ('side', 'lunch', 'names'): put(S[k], flip(), .7)
    put(S['names'] + .3, pop(700), .5, -.4); put(S['names'] + .55, pop(820), .5, .4); a = S['thanks']; put(a, whoosh(.3), .4); put(words('thanks')[1] + .45, bell(3136, .8), .6, .2, .5); end_card(S['end'])

def thumb():
    e = S['end']; put(0, crowd(e, 1), .5); put(.05, ref_whistle(.28), .5, .2, .3); put(.4, ref_whistle(.55), .5, .2, .3)
    g0 = S['go']; t, k = .15, 0
    while t < g0: put(t, swipe(), .6, .2); put(t, hoof(.7), .8); t += .34 - .22 * t / g0
    t = g0
    while t < S['booth']: put(t, hoof(.8), .75, -.2); t += .175
    # the terrace drum: boom, boom, clap clap clap
    b = .27; t = .3; pat = 'k-k-ccc-k-k-c-c-'; i = 0; quiet = lambda t: S['hang'] < t < S['stop'] or S['cry'] < t < S['bench']
    while t < e - .1:
        c = pat[i % 16]
        if not quiet(t):
            if c == 'k': put(t, tom(92), .65, -.3, .35); put(t, kick(), .5)
            if c == 'c': put(t, clap(), .5, .3, .35)
        t += b; i += 1
    for q in (w0('sofa', 3) + .15, w0('matt', 3) + .15, w0('wed', 3)): put(q - .42, whoosh(.5, 400, 2600), .6); put(q - .42, boing(200, .4), .3); put(q + .12, thud(58, .4), 1.0, -.4); put(q + .12, crowd(1.0, 1.3), .5)
    s = S['stat']; put(s, whoosh(.3), .5)
    for q in (w0('two'), w0('once'), w0('once') + .6): put(q - .1, whoosh(.25), .4, .4); put(q + .05, thud(90), .7, .3)
    for i in range(14): put(w0('two') + i * .045, tick(), .6, .3)
    h = S['hang']; put(h, whoosh(.5, 2400, 260), .6); put(w0('what') - .05, boing(300, .4), .4)
    a, z = S['slow'], S['stop']
    for i in range(5): put(a + .1 + i * (.42 + .1 * i), heartbeat(), .9)
    x = tt(z - a); put(a, lp(noise(z - a), 260) * 2.2 * (x / (z - a)) ** 2 + np.sin(2 * np.pi * np.cumsum(180 + 320 * (x / (z - a)) ** 2) / SR) * .12 * (x / (z - a)) ** 2, .9)
    x = tt(.5); put(z - .1, lp(np.sign(np.sin(2 * np.pi * np.cumsum(1250 - 700 * x) / SR)), 3500) * ad(x, .01, .16) * .3 + bp(noise(.5), 1600, 4200) * ad(x, .01, .12) * .5, .8)   # the skid
    put(z, boom(), 1.1); put(z + .05, cheer(S['replay'] - z), 1.3); put(z + .1, crowd(S['replay'] - z, 1.25), 1.0); put(z + .4, ref_whistle(.7), .4, .3, .4)
    for i in range(3): put(z + .3 + i * .5, sweep(np.linspace(233, 236, int(.45 * SR))) * fade(tt(.45), .45, .02, .04) * .3 + lp(np.sign(sweep(np.full(int(.45 * SR), 233.))), 1400) * .14 * fade(tt(.45), .45, .02, .04), .7, .6 - .5 * i, .3)   # an air horn
    v = S['wild']
    for i in range(9): put(v + .05 + i * .12, paper(.12), .5, rng.uniform(-.7, .7))
    for i in range(6): put(v + .1 + i * .34, thud(74, .2), .5, .3 * (-1) ** i)
    r = S['replay']; put(r, whoosh(.45, 500, 5000), .9); put(r + .3, bell(1046, .8), .4, 0, .4); w = S['win']; put(w, slap(), .8); put(words('win')[1], marker(.38), .8)
    for k in (w0('logo', 1) - .08, w0('prod', 1) - .08): put(k, whoosh(.25), .5); put(k + .12, pop(520, .16), .8); put(k + .13, slap(), .6)
    n = num('NEW'); put(n, boom(), .9); put(n, sparkle(1.2, 24), .7, 0, .5); put(n, bell(1318, 1.4), .4, 0, .4); put(n + .05, crowd(1.2, 1.3), .7)
    c = S['cry']; put(c, lp(crowd(S['bench'] - c), 900), .5)
    for i in range(3): put(c + .35 + i * .8, vibes((76, 72, 69)[i], 1.6), .3, -.2, .5)
    for i in range(4): put(c + .5 + i * .6, plop()[:int(.3 * SR)] * .35, .4, rng.uniform(-.4, .4))
    q = S['bench']; put(q, whoosh(1.7, 300, 1300), .45)
    for i in range(6): put(q + .2 + i * .27, pop(380 + 50 * i, .13), .45, -.6 + .25 * i)
    g1 = S['crowd']; put(g1, cheer(S['round'] - g1 + .3), 1.1); put(g1, boom(), .6); put(w0('under') - .05, slap(), .8)
    u = S['round']; put(u, whoosh(.8, 300, 1800), .6)
    for i in range(12): put(u + .1 + i * .06, thud(100, .12), .4, rng.uniform(-.8, .8))
    for i in range(5): put(u + .5 + i * .35, plop()[:int(.3 * SR)] * .3, .35, rng.uniform(-.5, .5))
    put(e - .05, ref_whistle(.25), .4); put(e + .22, ref_whistle(.7), .4); put(e, crowd(TOTAL - e, 1), .35); end_card(e)

globals()[name]()
exec(tail)

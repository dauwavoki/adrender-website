# Builds /ads/ugc-drive: the Vice heist ad with a driving intro in front and game-trailer style lettering.
# Same voice take as ugc-vice, pushed back by SHIFT seconds.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
import json, os, re
src = open(HERE + '/make.py').read()
exec(src[:src.index('for slug, a in ADS.items():')])
SHIFT = 6.2
a = dict(ADS['ugc-vice'])
sh = lambda x: round(x + SHIFT, 3)
a['T'] = [sh(x) for x in a['T']]   # the intro plays before line 0
for k in ('VOICE_END', 'TOTAL', 'LOGO_AT', 'BOOM_AT'): a[k] = sh(a[k])
a['K'] = {k: sh(v) for k, v in a['K'].items()}
a['words'] = '|'.join(f"{w.rsplit(' ', 1)[0]} {sh(float(w.rsplit(' ', 1)[1]))}" for w in a['words'].split('|'))
env_path = HERE + '/ugc-vice-env.txt'
env = '[' + ','.join(['0'] * int(SHIFT * 30)) + ',' + open(env_path).read() + ']'
slug = 'ugc-drive'
title = 'UGC reaction, driving intro'
head = f"""// AdRender UGC "reaction" ad: {title} (phone only, 1080x1920). A sunset driving intro (drawn, game-trailer feel; no game artwork,
// logos or fonts), then the Vice heist reaction. Lettering: Titan One + Mr Dafoe (both SIL Open Font License, files in /ads/fonts).
// Voice: {a['voice']}, starts at {SHIFT}s. Built by scripts/cmg/ugc/make_drive.py from shared parts.
{common}
const INTRO = {SHIFT};
// ---- voice timing: start of each spoken line (seconds) ----
const T = {json.dumps(a['T'])};
const VOICE_END = {a['VOICE_END']}, TOTAL = {a['TOTAL']};
const WHAT_AT = {a['WHAT_AT']};   // the reaction moment inside line 9 (seconds after T[9])
const LOGO_AT = {a['LOGO_AT']}, BOOM_AT = {a['BOOM_AT']};
const K = {json.dumps(a['K'])};   // when key words are said
const WORDS = {words_js(a['words'])};
// mouth openness, 30 values per second, from the loudness of the voice take (silent through the intro)
const ENV = {env};
const C = {a['C']};
const S = {a['S']};
{assets}
"""
overlay = VICE_OVERLAY.replace('const m = 30.96,', f'const m = {sh(30.96)},')
assert overlay != VICE_OVERLAY
engine2 = engine
for old, new in [("g.font = `900 ${size}px Inter`; const w", "g.font = `400 ${size}px Titan`; const w"),
                 ("g.font = `900 ${size}px Inter`; g.textAlign = 'left'", "g.font = `400 ${size}px Titan`; g.textAlign = 'left'"),
                 ("g.font = '900 92px Inter'", "g.font = '400 86px Titan'"),
                 ("  scene(t);\n}", "  if (t < INTRO) { intro(t); return; }\n  scene(t);\n}"),
                 ("A.start(TOTAL, render, assets);", "const FONTS2 = Promise.all(['400 40px Titan', '400 40px Dafoe'].map(f => document.fonts.load(f).catch(() => {})));\nwindow.ready = FONTS2.then(() => { A.start(TOTAL, render, assets); return window.ready; });")]:
    assert engine2.count(old) == 1, old
    engine2 = engine2.replace(old, new)
overlay = overlay.replace("'900 88px Inter'", "'400 84px Titan'")
intro = open(HERE + '/intro.js').read()
tail = f"\nconst CFG = {a['CFG']};\n"
out = head + helpers + girl + chars + overlay + intro + tail + engine2
R = ROOT + '/public/ads'
os.makedirs(f'{R}/{slug}', exist_ok=True)
open(f'{R}/{slug}/ugc.js', 'w').write(out)
open(f'{R}/{slug}/index.html', 'w').write(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AdRender: {title}</title><meta name="robots" content="noindex">
<script>(function(){{var u=new URL(location.href);if(u.searchParams.get('view')!=='phone'){{u.searchParams.set('view','phone');history.replaceState(null,'',u);}}}})();</script>
<style>@font-face{{font-family:Titan;src:url(/ads/fonts/titan-one.woff2) format('woff2')}}@font-face{{font-family:Dafoe;src:url(/ads/fonts/mr-dafoe.woff2) format('woff2')}}</style>
</head>
<body><canvas id="c"></canvas>
<script>window.AUDIO_SRC = "/ads/audio/{slug}.mp3";</script>
<script src="/ads/lib/core.js"></script>
<script src="/ads/{slug}/ugc.js"></script>
</body></html>
''')
print('built', slug, a['TOTAL'])

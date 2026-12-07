# Builds the UGC ads from shared parts: head (per ad) + helpers + girl + chars + engine.
# Usage: python3 make.py   (writes public/ads/<slug>/ugc.js for each ad)
import os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
import json, os, re
R = ROOT + '/public/ads'
base = open(HERE + '/ugc_head.js').read()
common = base[base.index('const A = AD'):base.index('// ---- voice timing')]
assets = base[base.index('const tpls = '):]
helpers = open(HERE + '/ugc_helpers.js').read()
girl = open(HERE + '/girl.js').read()
chars = open(HERE + '/chars.js').read()
engine = open(HERE + '/engine_main.js').read()

ADS = {
 'ugc-asian': dict(
  title='UGC reaction, Asian creator',
  voice='ElevenLabs "Isabelle Zhang" (one take, eleven_v4, flow xHr96zTajXYgsnx7OtH1)',
  who='A drawn East Asian anime girl (black hair, blunt fringe, two buns) stands in for the creator.',
  T=[0, 3.92, 6.0, 10.32, 12.92, 16.25, 16.92, 22.0, 25.06, 27.28, 30.93], VOICE_END=35.28, TOTAL=37.4, WHAT_AT=2.44, LOGO_AT=5.04, BOOM_AT=16.32,
  K=dict(hook=2.6, n100=6.72, already=9.04, use=12.08, brand=13.6, product=14.16, render=15.2, logo=19.28, product2=20.16, colors=21.28, done=24.48, video=25.68, under=28.48, free=31.76, url=32.88),
  words='Okay, 0.08|stop 0.48|scrolling. 0.8|I 1.6|just 1.92|found 2.28|the 2.48|cheat 2.6|code 2.92|for 3.12|ads. 3.36|It\'s 4.373|called 4.56|AdRender. 5.04|You 6.0|get 6.16|over 6.32|100 6.72|million 6.96|real 8.0|ads 8.4|that 8.64|are 8.84|already 9.04|working… 9.64|pick 10.32|the 10.48|one 10.6|you 10.72|want… 10.88|tap 11.68|Use. 12.08|Drop 12.92|in 13.08|your 13.2|brand, 13.6|your 14.0|product… 14.16|hit 15.04|Render… 15.2|and 16.0|BOOM. 16.32|It\'s 17.467|MY 17.92|ad 18.2|now. 18.4|My 19.12|logo, 19.28|my 20.0|product, 20.16|my 20.92|colors. 21.28|Need 22.0|a 22.16|real 22.24|person 22.56|in 22.76|it? 22.88|Add 23.36|a 23.467|photo. 23.52|Done. 24.48|It 25.177|makes 25.28|VIDEO 25.68|ads 26.16|too. 26.48|Hundreds 27.28|of 27.76|ads 27.92|in 28.24|under 28.48|10 28.8|minutes. 29.04|I\'m 29.72|actually 30.0|shook. 30.56|Free 31.76|to 31.88|start. 32.0|Go 32.6|to 32.72|adrender.app. 32.88|Trust 34.52|me. 34.8',
  C="{ bg: [0, 0, 0, 0, 0, '#FFD166', '#FF7DA8', '#4FB286', '#7C5CFF', '#22A6F2'], b1: '#FF7DA8', b2: '#5ED3A5', s1: '#FFE14D', s2: '#9AF0C8', s3: '#FF7DA8', cap: '#FFE14D' }",
  S="{ hook: 'CHEAT CODE', working: 'ALREADY WORKING', tap: 'TAP USE', brand: 'MY BRAND', product: 'MY PRODUCT', render: 'HIT RENDER', boom: 'BOOM', logo: 'MY LOGO', product2: 'MY PRODUCT', colors: 'MY COLORS', done: 'DONE', video: 'VIDEO ADS TOO', hundreds: 'HUNDREDS OF ADS', under: 'UNDER 10 MIN', what: 'SHOOK', free: 'FREE TO START' }",
  CFG="{ char: girl, room: roomCozy }",
  GS="GS = { hair: '#1C1A24', hair2: '#4A4560', hairD: '#121018', skin: '#FFE6D2', skin2: '#F2C6A8', ln: '#2A1E26', hood: '#9AD9C3', hood2: '#6CC3A6', iris: ['#2A160E', '#6B3A22', '#B07A52'], pupil: '#140A06', bangs: 'blunt', extra: 'buns', blush: '#FFB3BE' };",
 ),
 'ugc-vice': dict(
  title='UGC reaction, Vice heist',
  voice='ElevenLabs "Joe – Cool Presenter" (one take, eleven_v4, flow EqHfAWWCyOTtTwvuAqNS)',
  who='A drawn cool guy in aviator shades and a summer shirt on a sunset balcony stands in for the creator. Heist theme, sunset synthwave colours (an influence only: no game characters, logos or fonts).',
  T=[0, 4.08, 6.0, 10.56, 12.64, 15.78, 16.48, 21.36, 24.72, 26.96, 30.32], VOICE_END=34.8, TOTAL=37.0, WHAT_AT=2.32, LOGO_AT=4.88, BOOM_AT=15.84,
  K=dict(hook=2.16, n100=7.28, already=9.36, use=11.84, brand=13.12, product=14.08, render=15.0, logo=18.64, product2=19.52, colors=20.48, done=23.92, video=24.72, under=27.92, free=32.32, url=33.36),
  words='Alright, 0.343|listen 0.56|up. 0.88|This 1.44|is 1.76|the 2.0|cleanest 2.16|job 2.64|in 2.92|advertising. 3.04|The 4.08|crew? 4.16|AdRender. 4.88|First, 6.0|we 6.56|case 6.76|over 6.96|100 7.28|million 7.52|real 8.4|ads 8.72|that 9.04|are 9.2|already 9.36|working… 9.76|pick 10.56|the 10.72|target… 11.0|tap 11.64|Use. 11.84|Load 12.64|in 12.88|your 12.96|brand, 13.12|your 13.76|product… 14.08|hit 14.72|Render… 15.0|and 15.56|BOOM. 15.84|Clean 17.16|getaway. 17.44|Your 18.4|logo, 18.64|your 19.28|product, 19.52|your 20.28|colors. 20.48|Need 21.36|a 21.547|face 21.6|for 21.88|the 21.96|job? 22.08|Drop 22.64|in 22.92|a 23.0|photo. 23.12|Done. 23.92|Video 24.72|ads? 25.04|We 25.6|got 25.76|those 26.04|too. 26.32|Hundreds 26.96|of 27.36|ads 27.6|in 27.8|under 27.92|10 28.24|minutes. 28.56|Not 29.28|bad, 29.52|right? 29.84|Mission 30.96|complete. 31.36|Free 32.32|to 32.52|start. 32.64|adrender.app. 33.36',
  C="{ bg: [0, 0, 0, 0, 0, '#FF4FA0', '#5B2A86', '#19B5B0', '#FF8A3D', '#2B1055'], b1: '#FFE66D', b2: '#22D3EE', s1: '#FFE66D', s2: '#22D3EE', s3: '#FF4FA0', cap: '#FF7AC2' }",
  S="{ hook: 'THE JOB', working: 'ALREADY WORKING', tap: 'THE TARGET', brand: 'YOUR BRAND', product: 'YOUR PRODUCT', render: 'HIT RENDER', boom: 'BOOM', logo: 'YOUR LOGO', product2: 'YOUR PRODUCT', colors: 'YOUR COLORS', done: 'DONE', video: 'VIDEO ADS TOO', hundreds: 'HUNDREDS OF ADS', under: 'UNDER 10 MIN', what: 'NOT BAD', free: 'FREE TO START' }",
  CFG="{ char: guy, room: roomVice, overlay: viceOverlay }",
  GS="",
 ),
}

VICE_OVERLAY = r'''
// Vice heist extras: a "MISSION COMPLETE" banner and palm silhouettes on the colour scenes
function viceOverlay(t, li) {
  if (li >= 5 && li <= 8) { palm(-40, H + 120, 1.6, 1); palm(W + 40, H + 160, 1.8, -1); }
  const m = 30.96, k = SIG(prog(t, m - 0.05, m + 0.3)), out = t > m + 1.6 ? 1 : 0;
  if (k > 0 && !out) { const y = 330; g.fillStyle = '#120626'; g.fillRect(-60, y - 120 + (1 - k) * 240, W + 120, 240 * k);
    g.save(); g.beginPath(); g.rect(0, y - 120, W, 240); g.clip(); g.font = '900 88px Inter'; g.textAlign = 'center'; g.lineJoin = 'round';
    g.lineWidth = 16; g.strokeStyle = '#FF4FA0'; g.strokeText('MISSION COMPLETE', 540, y + 40 + (1 - k) * 200); g.fillStyle = '#FFE66D'; g.fillText('MISSION COMPLETE', 540, y + 40 + (1 - k) * 200); g.restore(); }
}
'''

def words_js(s):
    out = []
    for item in s.split('|'):
        w, t = item.rsplit(' ', 1); out.append([w, float(t)])
    return json.dumps(out, ensure_ascii=False)

for slug, a in ADS.items():
    env_path = f'{HERE}/{slug}-env.txt'
    env = '[' + open(env_path).read() + ']' if os.path.exists(env_path) else 'null'
    head = f"""// AdRender UGC "reaction" ad: {a['title']} (phone only, 1080x1920). {a['who']}
// Mark films the real creator later; this stand-in makes it play as a reaction. Voice: {a['voice']}.
// Built by scripts/cmg/ugc/make.py from shared parts (helpers, girl, chars, engine). Timings come from the ElevenLabs transcript of the take.
{common}
// ---- voice timing: start of each spoken line (seconds) ----
const T = {json.dumps(a['T'])};
const VOICE_END = {a['VOICE_END']}, TOTAL = {a['TOTAL']};
const WHAT_AT = {a['WHAT_AT']};   // the reaction moment inside line 9 (seconds after T[9])
const LOGO_AT = {a['LOGO_AT']}, BOOM_AT = {a['BOOM_AT']};
const K = {json.dumps(a['K'])};   // when key words are said
const WORDS = {words_js(a['words'])};
// mouth openness, 30 values per second, from the loudness of the voice take (null = a stand-in until the take is in)
const ENV = {env};
const C = {a['C']};
const S = {a['S']};
{assets}
"""
    tail = f"\n{a['GS']}\nconst CFG = {a['CFG']};\n"
    src = head + helpers + girl + chars + (VICE_OVERLAY if slug == 'ugc-vice' else '') + tail + engine
    os.makedirs(f'{R}/{slug}', exist_ok=True)
    open(f'{R}/{slug}/ugc.js', 'w').write(src)
    open(f'{R}/{slug}/index.html', 'w').write(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AdRender: {a['title']}</title><meta name="robots" content="noindex">
<script>(function(){{var u=new URL(location.href);if(u.searchParams.get('view')!=='phone'){{u.searchParams.set('view','phone');history.replaceState(null,'',u);}}}})();</script>
</head>
<body><canvas id="c"></canvas>
<script>window.AUDIO_SRC = "/ads/audio/{slug}.mp3";</script>
<script src="/ads/lib/core.js"></script>
<script src="/ads/{slug}/ugc.js"></script>
</body></html>
''')
    print('built', slug)

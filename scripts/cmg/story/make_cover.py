# Builds the three "cover story" ads: /ads/story-mia, /ads/story-leo, /ads/story-kai (phone only).
import os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
import json, os
base = open(HERE + '/../ugc/ugc_head.js').read()
common = base[base.index('const A = AD'):base.index('// ---- voice timing')]
helpers = open(HERE + '/../ugc/ugc_helpers.js').read()
girl = open(HERE + '/../ugc/girl.js').read()
chars = open(HERE + '/../ugc/chars.js').read()
intro = open(HERE + '/../ugc/intro.js').read()
parts = open(HERE + '/parts.js').read()
engine = open(HERE + '/engine.js').read()
TL = dict(title=1.0, zoom=2.4, s1=3.4, s2=6.0, s3=8.4, s4=11.0, boom=13.2, s6=15.8, s7=18.0, end=20.4)
TOTAL = 23.6
GS_MIA = "{ hair: '#3A2418', hair2: '#7A5238', hairD: '#2A170F', skin: '#F4CFB4', skin2: '#E0AA88', ln: '#2A1E26', hood: '#2EC4C0', hood2: '#1E8F9C', iris: ['#2A160E', '#6B3A22', '#B07A52'], pupil: '#140A06', bangs: 'spiky', extra: 'star', blush: '#FFB3BE' }"
GS_KAI = "{ hair: '#15121C', hair2: '#4A4560', hairD: '#0E0B14', skin: '#E8B48E', skin2: '#CF9470', ln: '#2A1E26', hood: '#FFC83D', hood2: '#E8A21F', iris: ['#1E120A', '#5A3420', '#9A6A48'], pupil: '#120A06', bangs: 'blunt', extra: 'none', blush: '#FF9FAE' }"
VERS = {
 'story-mia': dict(title='Story ad: Mia (girl)', tpl="'/ads/assets/ref-template.webp'", v=f"""{{ hero: 'girl', panel: 'girl', gs: GS_MIA, brand: 'Mia Studio',
  meet: 'MEET MIA.', who: 'She sells streetwear\\nin Palm Bay.', oldAd: ['NEW VEST', '10% off this week'], problem: 'HER ADS?\\nSCROLLED RIGHT PAST.',
  found: 'THEN SHE FOUND ADRENDER.', brandTag: 'HER BRAND', productTag: 'HER VEST', boom: boomPhoto, boomCap: 'Her photo. Her vest. Her ad.',
  bg5: '#FF7DA8', bg6: '#7C5CFF', notifIcon: '#2EC4C0', notifs: [['New order', 'Training Vest · Size M · $48'], ['New order', 'Training Vest · Size S · $48'], ['New order', 'Training Vest × 2 · $96']], win: 'SOLD OUT BY SUNDAY.' }}"""),
 'story-leo': dict(title='Story ad: Leo (guy)', tpl="'/showcase/shoe-template.webp'", v=f"""{{ hero: 'guy', panel: 'guy', gs: GS_MIA, brand: 'Leo Kicks',
  meet: 'MEET LEO.', who: 'He drops sneakers\\nout of his garage.', oldAd: ['SHOES 4 SALE', 'DM for price'], problem: 'HIS ADS?\\nNOBODY STOPPED.',
  found: 'THEN HE FOUND ADRENDER.', brandTag: 'HIS LOGO', productTag: 'HIS KICKS', boom: boomSwap, boomCap: 'His sneakers. His logo. Done.',
  bg5: '#22A6F2', bg6: '#FF4FA0', notifIcon: '#FF4FA0', notifs: [['New order', 'Runner · Size 10 · $120'], ['New order', 'Runner · Size 9 · $120'], ['Low stock', 'Runner · 3 pairs left']], win: 'SOLD OUT IN A DAY.' }}"""),
 'story-kai': dict(title='Story ad: Kai (boat)', tpl="'/showcase/tpl-07.webp'", v=f"""{{ hero: 'boat', panel: 'boat', gs: GS_KAI, brand: 'Kai Boats',
  meet: 'MEET KAI.', who: 'She rents boats\\nin Palm Bay.', oldAd: ['BOAT RENTAL', 'Call now'], problem: 'HER ADS?\\nSTUCK IN THE HARBOR.',
  found: 'THEN SHE FOUND ADRENDER.', brandTag: 'HER BRAND', productTag: 'HER BOATS', boom: boomVideo, boomCap: 'Image ads and video ads.',
  bg5: '#19B5B0', bg6: '#FF8A3D', notifIcon: '#19B5B0', notifs: [['New booking', 'Sat 10:00 · Boat for 6'], ['New booking', 'Sun 14:00 · Sunset trip'], ['New booking', 'Mon 09:00 · Boat for 4']], win: 'BOOKED ALL SUMMER.' }}"""),
}
R = ROOT + '/public/ads'
for slug, a in VERS.items():
    head = f"""// AdRender story ad: {a['title']} (phone only, 1080x1920). Opens on a cover-art style collage of drawn panels (our own art, no game artwork),
// zooms into one panel and tells a short story that ends with AdRender. Sound effects only. Lettering: Titan One + Mr Dafoe (SIL OFL, /ads/fonts).
// Built by scripts/cmg/story/make_cover.py from shared parts.
{common}
const TL = {json.dumps(TL)}, TOTAL = {TOTAL};
const T = [0, 0, 0, 0, 0, 0, 0, 0, TL.boom, TL.s6];   // for the frame renderer (video window)
const tpls = Array.from({{ length: 13 }}, (_, i) => `/showcase/tpl-${{String(i + 1).padStart(2, '0')}}.webp`);
const ads = Array.from({{ length: 13 }}, (_, i) => `/showcase/ad-${{String(i + 1).padStart(2, '0')}}.webp`);
const assets = {{ tpl: {a['tpl']}, out: '/showcase/shoe-output.webp', vest: '/ads/assets/ref-product-vest.webp', logo: '/brand/logo/adrender-logo-1024.png',
  g2: '/ads/assets/ref-girl-2.webp', rtpl: '/ads/assets/ref-template.webp', o7: '/ads/assets/ref-out-price.webp', v0: '/showcase/vad-04.webp', v1: '/showcase/vad-01.webp', v2: '/showcase/vad-05.webp' }};
tpls.forEach((s, i) => assets['t' + i] = s); ads.forEach((s, i) => assets['a' + i] = s);
"""
    tail = f"\nconst GS_MIA = {GS_MIA}, GS_KAI = {GS_KAI};\nconst V = {a['v']};\n"
    out = head + helpers + girl + chars + intro + parts + tail + engine
    os.makedirs(f'{R}/{slug}', exist_ok=True)
    open(f'{R}/{slug}/story.js', 'w').write(out)
    open(f'{R}/{slug}/index.html', 'w').write(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AdRender: {a['title']}</title><meta name="robots" content="noindex">
<script>(function(){{var u=new URL(location.href);if(u.searchParams.get('view')!=='phone'){{u.searchParams.set('view','phone');history.replaceState(null,'',u);}}}})();</script>
<style>@font-face{{font-family:Titan;src:url(/ads/fonts/titan-one.woff2) format('woff2')}}@font-face{{font-family:Dafoe;src:url(/ads/fonts/mr-dafoe.woff2) format('woff2')}}</style>
</head>
<body><canvas id="c"></canvas>
<script>window.AUDIO_SRC = "/ads/audio/{slug}.mp3";</script>
<script src="/ads/lib/core.js"></script>
<script src="/ads/{slug}/story.js"></script>
</body></html>
''')
    print('built', slug)
json.dump(dict(TL=TL, TOTAL=TOTAL), open(HERE + '/tl.json', 'w'))

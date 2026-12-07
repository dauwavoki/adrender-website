# Builds /ads/ugc-redhair: a UGC reaction ad that opens on a drawn red-hair girl acting out Mark's reference clip
# (6.08 s, 2 shots, beat by beat; no footage used), then runs the shared UGC engine (feed, cockpit, BOOM, your ad,
# video ads, hundreds of ads, end card). The girl, her two rooms and her timed poses live in redhair_draw.js.
# Voice: ElevenLabs "Liz – Social Media & Ad" (one take, eleven_v4, flow tn2l4r12toZoCCtK8aWv, 339 credits).
# The take is placed in two parts (see make_redhair_audio.sh): v < 2.0 s at +0.15 s (gasp, "No way."),
# the rest at +0.663 s so "Okay" lands just after the clip's cut (2.71 s).
# Usage: python3 scripts/cmg/ugc/make_redhair.py
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
R = ROOT + '/public/ads'
base = open(HERE + '/ugc_head.js').read()
common = base[base.index('const A = AD'):base.index('// ---- voice timing')]
assets = base[base.index('const tpls = '):]
helpers = open(HERE + '/ugc_helpers.js').read()
engine = open(HERE + '/engine_main.js').read()
# the drawn creator's selfie()/bubble() are replaced by the real clip versions below
engine = engine.replace('function selfie(', 'function selfieDrawn(').replace('function bubble(', 'function bubbleDrawn(')
assert 'selfieDrawn' in engine and 'bubbleDrawn' in engine

SLUG = 'ugc-redhair'
A_OFF, B_OFF, SPLIT = 0.15, 0.663, 2.0   # where the two parts of the take sit on the timeline
def at(v): return round(v + (A_OFF if v < SPLIT else B_OFF), 3)

# Scribe word times from the take (seconds in the take); bracketed tags are skipped
TAKE = [("No", 0.76), ("way.", 1.12), ("Okay,", 2.187), ("you", 2.48), ("guys", 2.6), ("need", 3.04), ("to", 3.36), ("see", 3.52), ("this.", 3.84),
  ("It's", 4.36), ("called", 4.64), ("AdRender.", 4.96), ("You", 6.12), ("pick", 6.24), ("a", 6.4), ("winning", 6.48), ("ad", 6.8), ("template,", 7.04),
  ("drop", 7.8), ("in", 8.0), ("your", 8.12), ("product", 8.24), ("and", 8.6), ("your", 8.72), ("logo,", 9.04), ("hit", 9.6), ("render…", 9.84),
  ("and", 10.76), ("BOOM.", 11.04), ("A", 11.96), ("brand", 12.24), ("new", 12.48), ("ad,", 12.8), ("just", 13.32), ("like", 13.52), ("that.", 13.76),
  ("Images,", 14.8), ("videos,", 15.28), ("hundreds", 16.12), ("of", 16.64), ("them.", 16.84), ("No", 17.4), ("designer.", 17.52), ("No", 18.48), ("studio.", 18.72),
  ("I'm", 20.064), ("actually", 20.32), ("shook.", 20.96), ("It's", 21.92), ("free", 22.2), ("to", 22.4), ("start,", 22.64), ("at", 23.16), ("adrender.app.", 23.4)]
WORDS = [[w, at(v)] for w, v in TAKE]

# Scenes by spoken line (engine line numbers). Lines 2 (scroll) and 7 (photo + template) are skipped (zero length).
T = [0, 2.71, at(5.94), at(5.94), at(7.8), at(11.0), at(11.96), at(14.8), at(14.8), at(16.12), at(21.92)]
LOGO_AT, BOOM_AT = at(4.96), at(11.04)
WHAT_AT = round(at(20.064) - T[9], 3)   # "I'm actually shook" -> her scream again
VOICE_END = at(24.8)
TOTAL = round(VOICE_END + 1.95, 2)
K = dict(hook=0.35, n100=999, already=999, use=at(7.3), brand=at(8.24), product=at(9.04), render=at(9.84),
  logo=at(12.24), product2=at(12.8), colors=at(13.52), done=999, video=at(14.85), under=at(17.52), studio=at(18.72),
  free=at(22.2), url=at(23.4))

C = "{ bg: [0, 0, 0, 0, 0, '#FF5A3C', '#FFB547', '#4FB286', '#7C5CFF', '#22A6F2'], b1: '#FFB547', b2: '#FFD9CC', s1: '#FFE14D', s2: '#9AF0C8', s3: '#FF5A3C', cap: '#FFE14D' }"
S = "{ hook: 'POV: YOU FOUND IT', working: '', tap: 'PICK A WINNER', brand: 'MY PRODUCT', product: 'MY LOGO', render: 'HIT RENDER', boom: 'BOOM', logo: 'MY LOGO', product2: 'MY PRODUCT', colors: 'JUST LIKE THAT', done: '', video: 'IMAGES + VIDEOS', hundreds: 'HUNDREDS OF ADS', under: 'NO DESIGNER', what: 'SHOOK', free: 'FREE TO START' }"

DRAW = open(HERE + '/redhair_draw.js').read()

# the drawn creator replaces the engine's selfie()/bubble() (the engine's own ones are renamed above)
REAL = r'''
function clipTime(t) {   // which moment of the reference performance to show full screen at timeline time t
  const li = lineAt(t);
  if (li <= 1) return Math.min(t, CLIP_END);                                    // the opener: the whole performance, then holds under the logo
  if (li === 9) return Math.min(0.05 + (t - T[9] - WHAT_AT), CLIP_CUT - 0.05);  // "shook": the cafe scream again
  return Math.min(CLIP_CUT + 1.6 + (t - T[10]), CLIP_END);                      // "free to start": glasses up, hand over mouth, hand on chest
}
function selfie(t, zoom = 1) {
  g.save(); g.translate(W / 2, H / 2); g.scale(zoom, zoom); g.translate(-W / 2, -H / 2); drawClip(clipTime(t), t); g.restore();
}
// face bubble over the app: her at the desk, typing
function bubble(t, k = 1, x = 860, y = 1560, r = 170) {
  if (k <= 0) return; const ct = CLIP_CUT + 0.05 + (t % 0.5);
  g.save(); g.translate(x, y); g.scale(k, k);
  g.beginPath(); g.arc(8, 10, r + 10, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(0, 0, r + 10, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  const s = r / 300; g.scale(s, s); g.translate(-600, -800); drawClip(ct, t);
  g.restore();
}
'''

OVERLAY = r'''
// extra sticker on the hundreds-of-ads scene ("No studio.")
function redOverlay(t, li) {
  if (li === 9 && t - T[9] < WHAT_AT) sticker('NO STUDIO', 560, 1805, POP(prog(t, K.studio, K.studio + 0.25)), C.s3, WHITE, 76, -0.05);
}
'''

head = f"""// AdRender UGC "reaction" ad: red-hair creator (phone only, 1080x1920). Opens on Mark's real reaction clip, then the app.
// Voice: ElevenLabs "Liz – Social Media & Ad" (one take, eleven_v4, flow tn2l4r12toZoCCtK8aWv). Built by scripts/cmg/ugc/make_redhair.py.
{common}
// ---- voice timing: start of each spoken line (seconds) ----
const T = {json.dumps(T)};
const VOICE_END = {VOICE_END}, TOTAL = {TOTAL};
const WHAT_AT = {WHAT_AT};   // "I'm actually shook" (seconds after T[9])
const LOGO_AT = {LOGO_AT}, BOOM_AT = {BOOM_AT};
const K = {json.dumps(K)};   // when key words are said
const WORDS = {json.dumps(WORDS, ensure_ascii=False)};
const ENV = null;
const C = {C};
const S = {S};
{assets}
"""
src = head + helpers + DRAW + OVERLAY + "\nconst CFG = { overlay: redOverlay };\n" + engine + REAL
os.makedirs(f'{R}/{SLUG}', exist_ok=True)
open(f'{R}/{SLUG}/ugc.js', 'w').write(src)
open(f'{R}/{SLUG}/index.html', 'w').write(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AdRender: UGC reaction, red-hair creator</title><meta name="robots" content="noindex">
<script>(function(){{var u=new URL(location.href);if(u.searchParams.get('view')!=='phone'){{u.searchParams.set('view','phone');history.replaceState(null,'',u);}}}})();</script>
</head>
<body><canvas id="c"></canvas>
<script>window.AUDIO_SRC = "/ads/audio/{SLUG}.mp3";</script>
<script src="/ads/lib/core.js"></script>
<script src="/ads/{SLUG}/ugc.js"></script>
</body></html>
''')
print('built', SLUG, 'TOTAL', TOTAL, 'T', T)

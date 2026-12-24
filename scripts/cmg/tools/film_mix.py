# Mixes a film-style ad (tired, founder, ballad): voices on top, music that ducks under them, sound effects underneath.
# Usage, from the repo root: python3 scripts/cmg/tools/film_mix.py <name> <folder with the ElevenLabs takes>
# Reads VO and MUSIC from public/ads/<name>/<name>.js and writes public/ads/audio/<name>.mp3.
#   VO    = [[take, from, to, plays at, gain?], ...]      take = file name without .mp3; RATE speeds the voices up
#   FX_LEVEL (0.8 if it is not there) sets how loud the sound effects are
#   MUSIC = [[take, from, to, plays at, gain?, fade in?, fade out?], ...]
import json, os, re, subprocess, sys

name, takes = sys.argv[1], sys.argv[2]
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
SRC = open(f'{ROOT}/public/ads/{name}/{name}.js').read()
TOTAL = float(re.search(r'\bTOTAL = ([\d.]+)', SRC).group(1))
def table(key):
    m = re.search(r'const ' + key + r' = (\[\[.*?\]\]);', SRC, re.S)
    return json.loads(re.sub(r'\s*//[^\n]*', '', m.group(1)).replace("'", '"')) if m else []
VO, MU = table('VO'), table('MUSIC')
rate = float((re.search(r'\bRATE = ([\d.]+)', SRC) or [0, 1])[1])
duck = float((re.search(r'\bDUCK = ([\d.]+)', SRC) or [0, 5])[1])
level = float((re.search(r'\bMUSIC_LEVEL = (-[\d.]+)', SRC) or [0, -19])[1])
fx = float((re.search(r'\bFX_LEVEL = ([\d.]+)', SRC) or [0, .8])[1])
files = sorted({r[0] for r in VO + MU}); idx = {f: i + 1 for i, f in enumerate(files)}
cmd = ['ffmpeg', '-y', '-v', 'error', '-i', f'{ROOT}/public/ads/audio/{name}-sfx.mp3']
for f in files: cmd += ['-i', f'{takes}/{f}.mp3']
F, seen = [], {f: 0 for f in files}; uses = {f: sum(r[0] == f for r in VO + MU) for f in files}
for f in files: F.append(f'[{idx[f]}:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit={uses[f]}' + ''.join(f'[t{idx[f]}_{i}]' for i in range(uses[f])))
def cut(row, tag, fi, fo, pre='', speed=1):
    f, a, b, at, *up = row; i = seen[f]; seen[f] += 1; d = (b - a) / speed
    F.append(f'[t{idx[f]}_{i}]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,{pre}volume={up[0] if up else 1},afade=t=in:d={fi},afade=t=out:st={max(0, d - fo):.3f}:d={fo},adelay={round(at * 1000)}:all=1[{tag}]')
def bus(tags, out, post): F.append(''.join(f'[{t}]' for t in tags) + f'amix=inputs={len(tags)}:normalize=0:duration=longest,{post},aresample=48000,apad,atrim=0:{TOTAL}[{out}]')
for i, r in enumerate(MU): cut(r[:5], f'm{i}', r[5] if len(r) > 5 else .02, r[6] if len(r) > 6 else .05)
if MU: bus([f'm{i}' for i in range(len(MU))], 'mus', f'loudnorm=I={level}:TP=-2:LRA=14')
if VO:
    for i, r in enumerate(VO): cut(r, f'v{i}', .012, .03, f'highpass=f=70,atempo={rate},', rate)
    bus([f'v{i}' for i in range(len(VO))], 'vo', 'acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.6,loudnorm=I=-16:TP=-2:LRA=9')
    if not MU: F.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{TOTAL}[mus]')
    F += ['[vo]asplit=3[v][k1][k2]', f'[mus][k1]sidechaincompress=threshold=0.03:ratio={duck}:attack=30:release=420[mu]', f'[0:a]volume={fx}[fx];[fx][k2]sidechaincompress=threshold=0.05:ratio=3:attack=12:release=260[sf]', '[v][mu][sf]amix=inputs=3:normalize=0:duration=longest[x]']
else: F.append('[0:a]volume=0.7[sf];[mus][sf]amix=inputs=2:normalize=0:duration=longest[x]')
F.append(f'[x]alimiter=limit=0.9,loudnorm=I=-15:TP=-1.5:LRA=12,aresample=48000,asetpts=N/SR/TB,apad=whole_dur={TOTAL + .05}[o]')
out = f'{ROOT}/public/ads/audio/{name}.mp3'
subprocess.run(cmd + ['-filter_complex', ';'.join(F), '-map', '[o]', '-t', str(TOTAL + .05), '-c:a', 'libmp3lame', '-b:a', '160k', out], check=True)
print('ok', out)

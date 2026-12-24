# Puts a recorded voice over the sound effects of a cartoon ad (match-v2, recipe-v2, forecast-v2).
# Usage, from the repo root: python3 scripts/cmg/tools/voice_mix.py <match|recipe|forecast> <recorded take.mp3>
# Reads VO from the ad's own script (which pieces of the take play, and when), and writes public/ads/audio/<name>-v2.mp3.
import json, os, re, subprocess, sys

name, take = sys.argv[1], sys.argv[2]
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
SRC = open(f'{ROOT}/public/ads/{name}-v2/{name}.js').read()
TOTAL = float(re.search(r'\bTOTAL = ([\d.]+)', SRC).group(1))
rate, cuts = re.search(r'const VO = \{ rate: ([\d.]+), cuts: (\[\[.*?\]\])', SRC).groups()
rate, cuts = float(rate), json.loads(cuts)
sfx, out = f'{ROOT}/public/ads/audio/{name}-v2-sfx.mp3', f'{ROOT}/public/ads/audio/{name}-v2.mp3'

f = [f'[0:a]aformat=sample_rates=48000:channel_layouts=mono,highpass=f=70,asplit={len(cuts)}' + ''.join(f'[s{i}]' for i in range(len(cuts)))]
for i, (a, b, at, *up) in enumerate(cuts):
    # a little air on both sides, but never into the neighbouring words
    lead = min(.02, (a - cuts[i - 1][1]) / 2 if i else a, at * rate); tail = min(.05, (cuts[i + 1][0] - b) / 2 if i + 1 < len(cuts) else .05)
    a0, b0 = a - max(0, lead), b + max(0, tail); d = (b0 - a0) / rate
    f.append(f'[s{i}]atrim={a0:.3f}:{b0:.3f},asetpts=PTS-STARTPTS,atempo={rate},volume={up[0] if up else 1},afade=t=in:d=0.012,afade=t=out:st={d - .03:.3f}:d=0.03,adelay={round((at - max(0, lead) / rate) * 1000)}[c{i}]')
f.append(''.join(f'[c{i}]' for i in range(len(cuts))) + f'amix=inputs={len(cuts)}:normalize=0:duration=longest,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.6,loudnorm=I=-16:TP=-2:LRA=9,aresample=48000,apad,atrim=0:{TOTAL},asplit[v][key]')
f.append('[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.95[fx];[fx][key]sidechaincompress=threshold=0.05:ratio=3:attack=12:release=260[duck]')
f.append(f'[v]aformat=channel_layouts=stereo[vs];[vs][duck]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.9,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000,asetpts=N/SR/TB,apad=whole_dur={TOTAL + .05}[o]')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', take, '-i', sfx, '-filter_complex', ';'.join(f), '-map', '[o]', '-t', str(TOTAL + .05), '-c:a', 'libmp3lame', '-b:a', '160k', out], check=True)
print('ok', out)

#!/usr/bin/env bash
# Mixes /ads/audio/ugc-redhair.mp3: the ElevenLabs take (split in two, see make_redhair.py) + synthesized sound effects.
# Usage: bash scripts/cmg/ugc/make_redhair_audio.sh <take.mp3> <sfx.wav> public/ads/audio/ugc-redhair.mp3
# Part A = take 0.00-2.00 s (gasp, "No way.") at 0.15 s; part B = take 2.00 s to the end at 2.663 s ("Okay" lands at 2.85 s).
set -euo pipefail
TAKE="$1"; SFX="$2"; OUT="$3"
ffmpeg -y -loglevel error -i "$TAKE" -i "$SFX" -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[v1][v2];\
[v1]atrim=0:2.0,asetpts=PTS-STARTPTS,afade=t=out:st=1.96:d=0.04,adelay=150|150[a];\
[v2]atrim=start=2.0,asetpts=PTS-STARTPTS,adelay=2663|2663[b];\
[a][b]amix=inputs=2:normalize=0[voice];\
[1:a]aresample=48000,volume=0.42[fx];\
[voice][fx]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.9,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000" \
  -c:a libmp3lame -b:a 192k "$OUT"
echo "ok $OUT"

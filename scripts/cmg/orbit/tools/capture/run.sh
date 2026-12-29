#!/usr/bin/env bash
# Photographs the AdRender app screens (the site's own drawn app, with ad pack pictures) as see-through layers for the laptop screen.
# Works on a copy of the site, never on the site itself. Which templates and ads show up: showcaseData.ts and adslib.tsx in site.patch.
#   ORBIT_WORK=/tmp/orbit-work bash run.sh        ->  public/ads/orbit/ui/*.webp + meta.json
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; SITE="$(cd "$HERE/../../../../.." && pwd)"; export ORBIT_WORK="${ORBIT_WORK:-/tmp/orbit-work}"; C="$ORBIT_WORK/site"
rm -rf "$C"; mkdir -p "$C"; tar -C "$SITE" --exclude=./node_modules --exclude=./dist --exclude=./.git -cf - . | tar -C "$C" -xf -; ln -sfn "$SITE/node_modules" "$C/node_modules"
(cd "$C" && patch -p1 < "$HERE/site.patch"); cp "$HERE/cap.html" "$C/"; cp "$HERE/cap.tsx" "$C/src/"
(cd "$C" && exec npx vite --port 5199 --strictPort > "$ORBIT_WORK/vite.log" 2>&1) &
trap 'pkill -f "vite --port 5199" || true' EXIT; sleep 6
node "$HERE/cap.mjs" all; node "$HERE/cap2.mjs"; python3 "$HERE/pack.py"

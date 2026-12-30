# CMG build scripts (coded motion ads)

Source for the generated motion ads in `public/ads/`. Not shipped with the site. The full map (pages, rules, Mac folders) is the Project doc "AdRender - CMG START HERE (Ads and Tutorials Map)".

Hand-written ads (`trailer`, `trailer-refs`, `sell`, `bf-*`, `affiliate-pitch`, `partners-pitch`, `match`, `recipe`, `forecast`, `match-v2`, `recipe-v2`, `forecast-v2`) have no build step: edit `public/ads/<name>/*.js` directly.

## Generated ads
Run from the repo root. Each script rewrites the ad's page (`index.html` + script) in `public/ads/<slug>/`.

| Ads | Build | Parts |
|---|---|---|
| `ugc-asian`, `ugc-vice` | `python3 scripts/cmg/ugc/make.py` | `ugc/`: `ugc_head.js` (shared top + asset list), `ugc_helpers.js`, `girl.js`, `chars.js` (guy, rooms, palm), `engine_main.js` (all scenes), `*-env.txt` (mouth values from the voice take) |
| `ugc-drive` | `python3 scripts/cmg/ugc/make_drive.py` | same + `intro.js` (driving intro); reuses the Vice config shifted by 6.2 s |
| `ugc-redhair` | `python3 scripts/cmg/ugc/make_redhair.py` | shared `ugc/` engine + `redhair_draw.js` (drawn red-hair girl acting out Mark's reference clip, two rooms, timed poses). Sound: `python3 scripts/cmg/ugc/redhair_sfx.py sfx.wav public/ads/ugc-redhair/ugc.js`, then `bash scripts/cmg/ugc/make_redhair_audio.sh take.mp3 sfx.wav public/ads/audio/ugc-redhair.mp3` |
| `story-mia`, `story-leo`, `story-kai` | `python3 scripts/cmg/story/make_cover.py` | `story/engine.js` (collage, panels, story scenes), `story/parts.js` (feed, stickers from the UGC engine), plus the `ugc/` characters and `intro.js` |

`ugc-reaction` (the first UGC ad) was built before the shared engine; its `public/ads/ugc-reaction/ugc.js` is the source.

## Rendered from space (`orbit`, desktop + phone): a live 3D laptop, filmed like UGC
The full how-to is the Project doc "AdRender - How to Make a Live 3D UGC Ad (Playbook)". In short:
- **Source:** `scripts/cmg/orbit/src/`: `timeline.js` (every spoken word and event time), `ui.js` (the app on the laptop screen), `scene.js` (three.js: laptop, cabin, planet, lens), `main.js` (camera shots: list `wide` = desktop, list `tall` = phone; captions; playback).
- **Build:** `bash scripts/cmg/orbit/build.sh` (three.js and esbuild live outside `package.json`, see the note in the script).
- **Sound:** `python3 scripts/cmg/orbit/sound.py <voice take> public/ads/audio/orbit.mp3` (numpy, scipy, soundfile, ffmpeg).
- **Pictures:** `public/ads/orbit/`: `ui/` app layers, `t/` templates with other brands' names painted out, `hd/` full-size pictures for close-ups (shown straight on the screen by `picAt` in `ui.js`), cabin, planet, sky.

| Tool in `scripts/cmg/orbit/tools/` | What it does |
|---|---|
| `frames.mjs` + `sheet.py` | draw single frames, put them on one sheet. `SAFE=1` shows what TikTok and Reels cover |
| `smooth.mjs` | measures how smooth the camera is (keep `max` under about 8) |
| `stitch.py` | puts close-up screenshots of a full-size render back together |
| `space_tex.py` | paints the planet and the stars |
| `thumbs/make.mjs` | YouTube thumbnails (desktop and Shorts) from the ad's own scene; words and ads are in `thumbs/thumb.html` |
| `capture/run.sh` | photographs the app screens again (which templates and ads show: `capture/site.patch`) |

Playback on a real computer: run `ORBIT()` in the ad's own console after 10 seconds. `perSecond` should be 60, `late` close to 0, `level` 0.
Rules that keep it smooth: no `shadowBlur` per frame in `ui.js` (use `soft()`), no new canvases while it plays, everything drawn once before it starts (the list in `boot()`).

## Sound (sound effects synthesized in Python, no music)
- Fun ads (`match`, `recipe`, `forecast`, hand-written, sharing `public/ads/lib/fun.js`): `python3 scripts/cmg/tools/fun_sfx.py <match|recipe|forecast> public/ads/audio/<slug>-sfx.mp3` (needs numpy + scipy; event times are written in the script).
- Fun ads, second set (`match-v2`, `recipe-v2`, `forecast-v2`, phone only, hand-written, sharing `public/ads/lib/toon.js`): `python3 scripts/cmg/tools/toon_sfx.py <match|recipe|forecast> public/ads/audio/<name>-v2-sfx.mp3` (needs numpy + scipy; scene times are read from the ad's script). Then the voice: `python3 scripts/cmg/tools/voice_mix.py <match|recipe|forecast> <recorded take.mp3>` cuts the take by the `VO` list in the ad's script and writes `public/ads/audio/<name>-v2.mp3`, which the page plays.
- UGC ads: `python3 scripts/cmg/tools/sfx4.py out.wav public/ads/<slug>/ugc.js` (reads the timings from the built script), then mix with the voice MP3 (ffmpeg line in the Project doc). `ugc-drive` adds `tools/intro_sfx.py`.
- Story ads: `python3 scripts/cmg/story/cover_sfx.py <mia|leo|kai> public/ads/audio/story-<name>.mp3` (timings from `story/tl.json`, written by `make_cover.py`).

## Checking and MP4s
- Frames: serve `public/` (`python3 -m http.server 8765` inside `public/`), then `LOOK=/tmp node scripts/cmg/tools/frames4.mjs <slug> phone <t1> <t2> …` (Playwright + Chrome at `/usr/bin/google-chrome`).
- MP4: `npx vite build && npx vite preview --port 4173`, then `node scripts/cmg/tools/render4.mjs <slug> out-silent.mp4` (renders frame by frame at 1080×1920, 30 fps), then add the MP3: `ffmpeg -i out-silent.mp4 -i public/ads/audio/<slug>.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out.mp4`.

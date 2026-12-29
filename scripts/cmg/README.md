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

## Rendered from space (`orbit`, desktop + phone)
`scripts/cmg/orbit/src/`: `timeline.js` (every spoken word and event time), `ui.js` (the app on the laptop screen), `scene.js` (three.js: laptop, cabin, planet, lens), `main.js` (camera shots for both views, captions). Build: `bash scripts/cmg/orbit/build.sh` (three.js and esbuild live outside `package.json`, see the note in the script). Sound: `python3 scripts/cmg/orbit/sound.py <voice take> public/ads/audio/orbit.mp3`. App layers in `public/ads/orbit/ui/` were captured from the site's own drawn app. Full-size (2K) pictures for the close-ups are in `public/ads/orbit/hd/`; the 3D screen shows them directly (`picAt` in `ui.js`), so use one there whenever the camera goes close to a picture. The camera path is smoothed in `main.js` (`SMOOTH`); don't blur (`shadowBlur`) per frame in `ui.js`, use `soft()`. To check playback on a real computer, run `ORBIT()` in the ad's console: `perSecond` should be 60 and `late` close to 0.

## Sound (sound effects synthesized in Python, no music)
- Fun ads (`match`, `recipe`, `forecast`, hand-written, sharing `public/ads/lib/fun.js`): `python3 scripts/cmg/tools/fun_sfx.py <match|recipe|forecast> public/ads/audio/<slug>-sfx.mp3` (needs numpy + scipy; event times are written in the script).
- Fun ads, second set (`match-v2`, `recipe-v2`, `forecast-v2`, phone only, hand-written, sharing `public/ads/lib/toon.js`): `python3 scripts/cmg/tools/toon_sfx.py <match|recipe|forecast> public/ads/audio/<name>-v2-sfx.mp3` (needs numpy + scipy; scene times are read from the ad's script). Then the voice: `python3 scripts/cmg/tools/voice_mix.py <match|recipe|forecast> <recorded take.mp3>` cuts the take by the `VO` list in the ad's script and writes `public/ads/audio/<name>-v2.mp3`, which the page plays.
- UGC ads: `python3 scripts/cmg/tools/sfx4.py out.wav public/ads/<slug>/ugc.js` (reads the timings from the built script), then mix with the voice MP3 (ffmpeg line in the Project doc). `ugc-drive` adds `tools/intro_sfx.py`.
- Story ads: `python3 scripts/cmg/story/cover_sfx.py <mia|leo|kai> public/ads/audio/story-<name>.mp3` (timings from `story/tl.json`, written by `make_cover.py`).

## Checking and MP4s
- Frames: serve `public/` (`python3 -m http.server 8765` inside `public/`), then `LOOK=/tmp node scripts/cmg/tools/frames4.mjs <slug> phone <t1> <t2> …` (Playwright + Chrome at `/usr/bin/google-chrome`).
- MP4: `npx vite build && npx vite preview --port 4173`, then `node scripts/cmg/tools/render4.mjs <slug> out-silent.mp4` (renders frame by frame at 1080×1920, 30 fps), then add the MP3: `ffmpeg -i out-silent.mp4 -i public/ads/audio/<slug>.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out.mp4`.

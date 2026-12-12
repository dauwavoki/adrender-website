---
title: "Video ad file formats and size limits: MP4, MOV, codecs and max sizes by platform"
description: "Which video file to upload for ads: MP4 or MOV, H.264, frame rate, bitrate and max file sizes on Meta, TikTok, YouTube, LinkedIn, X, Pinterest, Reddit and Amazon."
category: Sizes
slug: video-ad-file-format-and-size-limits
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 28
steps:
  - name: "Export an MP4 with H.264 video and AAC audio"
    text: "Every major ad platform accepts MP4, and H.264 with AAC audio is the combination Meta and YouTube recommend."
  - name: "Keep the frame rate fixed at 30 fps or below"
    text: "Reddit caps video at 30 fps, Amazon lists rates up to 30 fps, and LinkedIn and X recommend 30 fps."
  - name: "Use 1080p and a sensible bitrate"
    text: "YouTube recommends about 8 Mbps for 1080p at 30 fps. That keeps a 30-second ad around 30 MB."
  - name: "Check the file against the strictest platform"
    text: "If one file runs everywhere, it must fit the smallest limit, such as 500 MB on TikTok, LinkedIn and Amazon."
  - name: "Check length and shape too"
    text: "File size is not the only limit. Each platform also sets a length range and the aspect ratios it accepts."
faq:
  - q: "What is the best file format for video ads?"
    a: "MP4 with H.264 video and AAC audio. It is accepted by Meta, TikTok, YouTube, LinkedIn, X, Pinterest, Reddit, Snapchat and Amazon Ads, and Meta's ads guide and YouTube's upload settings both name H.264 and AAC."
  - q: "What is the maximum file size for a Facebook or Instagram video ad?"
    a: "Meta's ads guide lists up to 4 GB for video in Facebook Feed, as MP4, MOV or GIF. Most short ads are far smaller, so the limit rarely matters if you export at 1080p."
  - q: "What is the maximum file size for a TikTok video ad?"
    a: "TikTok's specs for auction In-Feed ads list 500 MB or less, with a bitrate of at least 516 kbps, as .mp4, .mov, .mpeg, .3gp or .avi, and up to 10 minutes long."
  - q: "Can I upload a MOV file?"
    a: "Usually, yes. Meta, TikTok, X, Pinterest, Reddit, Snapchat and Amazon Sponsored Brands accept MOV. LinkedIn video ads list MP4 only, and Reddit says ProRes is not supported, so MP4 is the safer default."
  - q: "How do I make a video ad file smaller?"
    a: "Lower the bitrate, not the resolution. File size is roughly bitrate times length, so a 30-second ad at 8 Mbps is about 30 MB. Re-export at 1080p with H.264 and a fixed 30 fps rather than uploading a 4K master."
related:
  - /guides/ad-sizes-cheat-sheet
  - /guides/vertical-video-safe-zones
  - /guides/tiktok-video-ad
  - /guides/facebook-video-ad
  - /guides/linkedin-video-ad
  - /guides/reddit-ad
---

**Export video ads as MP4 files with H.264 video, AAC audio, a fixed frame rate of 30 fps and a resolution of 1080p or higher in the shape the placement needs. That one file is accepted by every major ad platform. The limits that differ are file size and length: Meta allows up to 4 GB, Pinterest 2 GB, X and Reddit 1 GB, and TikTok, LinkedIn and Amazon Sponsored Brands 500 MB.** A 30-second 1080p ad at a normal bitrate is around 30 MB, so most rejections come from the wrong frame rate, length or shape, not size.

This guide covers files. For pixel sizes and aspect ratios by placement, see the [ad sizes cheat sheet](/guides/ad-sizes-cheat-sheet). All figures below come from each platform's own spec pages, checked December 2026. Specs change, so check the platform page before a large launch.

## Before you start

- **Know where the ad will run.** If one file goes to several platforms, it has to fit the strictest limit among them.
- **Keep a high-quality master.** Edit and keep the original at full quality, then export smaller delivery files from it.
- **Know your editor's export settings.** Most editors export H.264 MP4 by default. Some let you set the bitrate, frame rate and audio.

## File limits by platform

| Platform and placement | File types | Max file size | Length |
| --- | --- | --- | --- |
| Meta, Facebook Feed video | MP4, MOV or GIF | 4 GB | 1 second to 241 minutes |
| TikTok, auction In-Feed (non-Spark) | .mp4, .mov, .mpeg, .3gp, .avi | 500 MB | Up to 10 minutes |
| LinkedIn video ads | MP4 | 75 KB to 500 MB | 3 seconds to 30 minutes |
| X video ads | MP4 or MOV | 1 GB (under 30 MB recommended) | Up to 2:20 for most advertisers |
| Pinterest standard video | .MP4, .MOV or .M4V | 2 GB | 4 seconds to 15 minutes |
| Reddit video ads | MP4 or MOV (no ProRes) | 1 GB | 2 seconds to 15 minutes |
| Snapchat single image or video | .mp4, .mov | Not stated on the specs page | 3 to 180 seconds |
| Amazon Sponsored Brands video | .MP4 or .MOV | 500 MB | 6 to 45 seconds |
| YouTube (Google Ads video) | MP4, MOV, WebM and many more | YouTube's upload limit | Depends on campaign type |

A few notes from the same pages:

- **X** says select advertisers can request up to 10 minutes, and recommends 15 seconds or less.
- **Snapchat's** Marketing API docs list 32 MB per upload, with files up to 1 GB sent in parts. If you use Ads Manager, check the size limit shown at upload.
- **Google Ads** video ads play from a video uploaded to YouTube, so YouTube's upload rules apply. The [YouTube in-stream ad guide](/guides/youtube-in-stream-ad) covers length by campaign type.

## Codec, frame rate and bitrate

The container (MP4 or MOV) is the wrapper. The codec is how the picture and sound inside are compressed. Platforms care about both.

| Platform | Video codec | Frame rate | Bitrate | Audio |
| --- | --- | --- | --- | --- |
| Meta | H.264, square pixels, progressive scan | Fixed frame rate | Not stated | Stereo AAC at 128 kbps or more |
| TikTok | Not stated | Not stated | At least 516 kbps | Not stated |
| YouTube | H.264 recommended | Same as recorded, such as 24, 25, 30 or 60 | About 8 Mbps at 1080p, 35 to 45 Mbps at 4K (standard frame rate) | AAC-LC, 384 kbps stereo recommended |
| LinkedIn | Not stated | 30 fps recommended | Not stated | AAC or MPEG4, under 64 kHz |
| X | Not stated | 29.97 or 30 fps, up to 60 supported | 6,000 to 10,000 kbps at 1080p | Not stated |
| Pinterest | H.264 or H.265 | Not stated | Not stated | Not stated |
| Reddit | Not stated | 30 fps maximum | Not stated | Not stated |
| Amazon Sponsored Brands | H.264 or H.265, Main or Baseline profile | 23.976 to 30 fps | At least 1 Mbps, 4 Mbps or more recommended | PCM, AAC or MP3, at least 96 kbps and 44.1 kHz |

What this means in practice:

- **H.264 is the safe codec.** H.265 (HEVC) makes smaller files and is accepted by Pinterest, Amazon and YouTube, but not every platform lists it. Use H.264 unless you have a reason not to.
- **30 fps is the safe frame rate.** Reddit rejects anything above 30 fps, and Amazon lists nothing above 30. If you shot at 60 fps for slow motion, export the ad at 30.
- **Keep the frame rate fixed.** Meta asks for a fixed frame rate. Phone footage is often variable frame rate, which some editors keep unless you set a fixed rate on export.
- **Progressive, not interlaced.** Meta and Amazon both ask for progressive scan. Modern editors export this by default.
- **Avoid ProRes for delivery.** It is an editing format with huge files, and Reddit says it is not supported.

## Work out a file's size before you export

File size is roughly the bitrate multiplied by the length. Divide by 8 to turn megabits into megabytes.

**Size in MB ≈ (video bitrate in Mbps + audio bitrate in Mbps) × seconds ÷ 8**

| Ad | Bitrate | Approximate size |
| --- | --- | --- |
| 15 seconds at 1080p | 8 Mbps video + 0.384 Mbps audio | about 16 MB |
| 30 seconds at 1080p | 8 Mbps + 0.384 Mbps | about 31 MB |
| 30 seconds at 1080p | 6 Mbps + 0.128 Mbps | about 23 MB |
| 45 seconds at 4K | 40 Mbps + 0.384 Mbps | about 227 MB |

These are estimates using YouTube's recommended 1080p bitrate and X's recommended 6,000 kbps. Real files vary with the encoder and how much movement is on screen. Even a 4K ad under a minute stays inside the 500 MB limits in the table above, which is why size alone rarely causes a rejection for short ads.

## How to make a file smaller

1. **Lower the bitrate.** Setting 1080p H.264 to about 6 to 8 Mbps keeps the picture clean for phone screens and shrinks the file most.
2. **Export at 1080p, not 4K.** Platforms process every upload for playback, and feed ads are mostly watched on phones. Keep the 4K master for later.
3. **Fix the frame rate at 30 fps.** A 60 fps file carries twice the frames.
4. **Trim the length.** Size grows in step with seconds.
5. **Re-encode instead of zipping.** Ad platforms need the video file itself, not an archive.

## Why video uploads get rejected

- **Wrong frame rate.** Above 30 fps on Reddit, or a rate not on Amazon's list.
- **Too long or too short.** Amazon Sponsored Brands needs 6 to 45 seconds, LinkedIn at least 3 seconds and Pinterest at least 4.
- **Wrong shape.** Amazon Sponsored Brands takes 16:9 only. LinkedIn accepts shapes between 9:16 and 16:9.
- **Unsupported file.** MOV on LinkedIn, ProRes on Reddit, or an odd container from a screen recorder.
- **Too small.** TikTok asks for at least 540 x 960 for vertical video, and a bitrate of at least 516 kbps.
- **Too big for the placement.** A long 4K export can pass 500 MB on TikTok, LinkedIn or Amazon.

The [TikTok video ad](/guides/tiktok-video-ad), [Facebook video ad](/guides/facebook-video-ad), [LinkedIn video ad](/guides/linkedin-video-ad) and [Reddit ad](/guides/reddit-ad) guides cover each platform's other rules.

## One export that works almost everywhere

If you want one setting to remember:

- **Container:** MP4
- **Video:** H.264, 1080p in the placement's shape (1080 x 1920 for 9:16, 1080 x 1350 for 4:5, 1080 x 1080 for 1:1, 1920 x 1080 for 16:9)
- **Frame rate:** fixed 30 fps, progressive
- **Bitrate:** about 8 Mbps
- **Audio:** AAC stereo, 128 kbps or more
- **Length:** whatever the placement allows. Check Amazon's 6 to 45 seconds and X's 2:20 if you use them.

That file is well under every size limit listed here for any ad up to several minutes long. Meta recommends 1440 x 2560 for Reels and Stories, so export at that size if your footage supports it.

## Where AdRender fits

AdRender makes the video itself; it does not upload files to ad accounts or run campaigns. You pick a real video ad that is already running in your niche, from 100M+ ads searchable by niche and platform, and AdRender remakes it with your brand and product.

- **Shape.** The output matches the reference video's aspect ratio, so pick a 9:16 template for TikTok, Reels and Shorts, or a 16:9 one for YouTube in-stream or Amazon Sponsored Brands.
- **Length.** Output matches the reference clip's length, up to 45 seconds on Pro quality in Saver mode, which sits inside Amazon's 6 to 45 second range if the reference does.
- **Resolution.** Video renders at resolutions up to 4K. Flash mode renders at 480p or 720p for cheap tests, and the Upscale skill takes the winner to 720p, 1080p or 4K. For upload, 1080p is usually enough.
- **Cost.** Video is priced per second and the token cost shows before you render. The Free plan has 12 tokens a month with no card and no watermark; Solo is $19 a month, up to 12 video ads.

Video ads download as MP4. Check the file against the limits above like any other export. If a platform needs a different frame rate or a smaller file, re-export it in your editor. A Clone or Playground render does not keep the reference ad's music, so add a licensed track before you upload.

## Next step

Open the export settings in your editor and save a preset: MP4, H.264, 1080p, fixed 30 fps, about 8 Mbps, AAC audio. Then check your next ad against the strictest platform you plan to run it on. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-video-ad-file-format-and-size-limits)

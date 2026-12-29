---
title: "JPG or PNG for image ads? File formats and size limits by platform"
description: "Which file type to use for image ads: JPG for photos, PNG for text and flat graphics, plus the formats and size limits Meta, Google, TikTok and others accept."
category: Sizes
slug: image-ad-file-formats-jpg-png
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 29
steps:
  - name: "Pick the format by what is in the image"
    text: "Use JPG for photo-heavy ads and PNG for flat colors, logos, sharp text and screenshots."
  - name: "Check the platform's limit"
    text: "Meta allows 30 MB, Pinterest 20 MB, LinkedIn and X 5 MB, Google uploaded display ads 150 KB, and TikTok suggests 100 KB for carousel images."
  - name: "Export at the right pixel size"
    text: "Export at the platform's recommended dimensions, not larger. Extra pixels add file size without adding sharpness on a phone."
  - name: "Flatten transparency and use sRGB"
    text: "Put a solid background behind transparent PNGs and export in the sRGB color space so colors look the way you designed them."
  - name: "Compress, then check at full size"
    text: "Lower JPG quality or run the file through a compressor until it fits, then zoom in on text, edges and gradients before you upload."
faq:
  - q: "Is JPG or PNG better for Facebook and Instagram ads?"
    a: "Both work. Meta's ads guide lists JPG or PNG up to 30 MB for feed images. Use JPG for photos, which keeps files small, and PNG for designs with flat colors and sharp text, where JPG can blur edges."
  - q: "What file size do Google display ads need?"
    a: "Google Ads Help says uploaded image ads must be GIF, JPG or PNG and no larger than 150 KB. Image assets for responsive display, Demand Gen and Performance Max can be JPG or PNG up to 5120 KB."
  - q: "Can I use WebP for ads?"
    a: "Only where the platform lists it. Reddit's ad specs list WEBP, but Meta's ads guide lists JPG or PNG and X recommends PNG or JPEG. Convert WebP to JPG or PNG before you upload to platforms that do not list it."
  - q: "Can I upload a GIF as an image ad?"
    a: "It depends on the platform. Google's uploaded display ads accept animated GIFs that stop within 30 seconds and run slower than 5 frames a second. X shows an uploaded GIF as a still image. LinkedIn single image ads accept GIF."
  - q: "Should image ads have a transparent background?"
    a: "No. Ad specs list the file types they accept but not how a transparent area will be filled, so flatten the image onto a solid color or scene before you export."
related:
  - /guides/ad-sizes-cheat-sheet
  - /guides/google-display-ad-sizes
  - /guides/text-on-ad-images
  - /guides/x-image-ad
  - /guides/tiktok-carousel-ad
  - /lp/every-ad-size
  - /guides/beauty-ad-pack
---

**Use JPG for photo-heavy image ads and PNG for ads built from flat colors, logos and sharp text. Every major ad platform accepts both. The limit that usually decides things is file size: Meta allows 30 MB, Pinterest 20 MB, LinkedIn and X 5 MB, but Google's uploaded display ads must be 150 KB or less and TikTok suggests about 100 KB for carousel images.** Export at the platform's recommended dimensions, flatten any transparency, and check text and edges at full size after you compress.

This guide covers the file itself: which type to pick, what each platform accepts and how to get under a limit. For pixel dimensions and aspect ratios, see the [ad sizes cheat sheet](/guides/ad-sizes-cheat-sheet).

## JPG and PNG in plain terms

| | JPG (also JPEG) | PNG |
| --- | --- | --- |
| Compression | Lossy. Throws away some detail to make the file smaller | Lossless. Keeps every pixel |
| Best for | Photos, lifestyle shots, soft gradients, skin and texture | Flat color, logos, text, icons, screenshots, UI |
| Typical file size | Small, and you choose the trade-off with a quality setting | Larger for photos, often small for simple flat graphics |
| Transparency | No | Yes |
| Common problem | Blocky or fuzzy edges around text at low quality | Very large files when the image is a photo |

A few practical rules follow from this:

- **A product photo with a short headline** is usually best as a high-quality JPG. Keep the text large so slight softening does not matter.
- **A graphic ad with a flat background, big type and a logo** is usually sharper and often smaller as PNG.
- **A screenshot ad,** such as an app screen or a review card, belongs in PNG, because fine text is where JPG compression shows first.
- **Not sure?** Export both and compare file size and sharpness side by side at 100 percent zoom.

### Which format for which ad

Three finished ads. The products belong to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/fra-3.webp | The perfume in wet sand at sunset, a couple dancing out of focus behind it, "Where Evening Meets the shore", only $49
ad: /ad-packs/beauty/ads/hai-1.webp | The orange hair mist, very large, spraying to the left on a warm peach background, "A light mist for smooth, glossy hair."
ad: /ad-packs/beauty/ads/bpk-4.webp | Two white puzzle frames with the body wash and the serum, "Free samples with every order", flat 10% off
caption: The beach and the soft close-up are photos, so save them as JPG. The last one has flat color, frames and text, so PNG keeps its edges clean.
```

## What each platform accepts, as of December 2026

From each platform's own ad specs, checked December 2026:

| Platform and placement | File types | Max file size |
| --- | --- | --- |
| Meta, Facebook Feed image | JPG or PNG | 30 MB (Meta's ads guide) |
| Google, uploaded display ads | GIF, JPG or PNG | 150 KB (Google Ads Help) |
| Google, image assets for responsive display and other asset-based ads | PNG or JPG | 5120 KB (Google Ads policy help) |
| Google, Performance Max image assets | JPG or PNG | 5 MB (Google Ads Help) |
| TikTok, standard carousel images | JPG, JPEG or PNG | 100 KB or less suggested (TikTok ads help) |
| LinkedIn, single image ads | JPG, PNG or GIF | 5 MB (LinkedIn's ad specs) |
| X, image ads | PNG and JPEG recommended. No BMP or TIFF | 5 MB (X's creative ad specs) |
| Pinterest, standard image ads | PNG or JPEG | 20 MB on desktop, 32 MB in the app (Pinterest's product specs) |
| Pinterest, carousel images | PNG or JPEG | 20 MB per image |
| Reddit, image ads | JPG, PNG, WEBP or GIF | 20 MB, or 100 MB for GIF (Reddit's ad specs) |

Two points stand out. First, JPG and PNG are accepted everywhere on this list, so you never need another format for a static ad. Second, the size limits range from 32 MB down to 150 KB, so one export rarely fits every platform. Plan a separate, compressed export for Google's uploaded banners and for TikTok carousels.

Google also has content rules for image assets, separate from the file rules. Its image asset format requirements say text or graphic overlays and logos are not allowed on those images, with Performance Max as an exception where overlays may be used, and they rule out excessive whitespace, collages and blurry, distorted or badly cropped images. Keep a clean version without text for Google's asset-based campaigns.

Platforms may also process what you upload. Microsoft Advertising's developer documentation, for example, says PNG images are converted to JPEG. The [Microsoft Advertising image ads guide](/guides/microsoft-advertising-image-ads) has the details.

## GIF, WebP and other formats

- **GIF.** Useful only where animation is supported. Google Ads Help says animated GIF display ads must stop within 30 seconds and run slower than 5 frames a second. X says an uploaded GIF renders as a static image, so the animation is lost there. LinkedIn accepts GIF for single image ads. For most social placements, a short video does the job of an animated GIF better. See [animated banner ads](/guides/animated-banner-ads) for display.
- **WebP.** Reddit lists it. Meta lists only JPG or PNG for feed images, and X recommends PNG or JPEG. If your design tool or AI generator gives you WebP, convert it before upload.
- **BMP and TIFF.** X says it does not accept them. Neither appears in the other specs above.
- **SVG and PDF.** Vector formats for logos and print, not for ad uploads. Export a PNG instead.

## How to get under a size limit

When a file is too big, work through these in order. Each step costs less quality than the next.

1. **Export at the recommended pixel size.** A 4000-pixel export for a 1080 x 1350 placement mostly adds bytes. Export at the size the platform recommends.
2. **Switch photos to JPG.** A photo saved as PNG is usually much larger than a good JPG of the same image.
3. **Lower JPG quality step by step.** Start high and come down until you see artifacts around text and edges, then go back one step. The right setting depends on the image, so judge by eye rather than by a fixed number.
4. **Run a compressor.** Image compressors can shrink JPG and PNG files further without changing dimensions. PNG files with few colors often shrink a lot.
5. **Simplify the design for tiny limits.** For Google's 150 KB banners, fewer gradients, fewer photos and larger flat areas compress much better. The [Google display ad sizes guide](/guides/google-display-ad-sizes) lists the banner sizes.

After compressing, open the file at 100 percent and check the price, the smallest text and the edge of the product. These are where problems show first.

## Transparency and color

- **Flatten transparent PNGs.** A cutout of your product on a transparent background is useful while you design, but the ad itself should have a background you chose. Ad specs say which file types they accept, not how a transparent area will be filled, so do not leave it to the platform.
- **Export in sRGB.** sRGB is the standard color space for images on the web. Designs exported in a wide-gamut or print profile can look duller or shifted once uploaded. Most design tools have an sRGB or "for web" export option.
- **Keep text away from compression.** Thin, small text on a busy photo is where JPG artifacts are most visible. Bigger, bolder type survives compression and is easier to read on a phone. See [text on ad images](/guides/text-on-ad-images).

## A simple export plan

| Use | Format | Size target |
| --- | --- | --- |
| Meta feed, Reels and Stories images | JPG for photos, PNG for graphics | Under 30 MB |
| LinkedIn and X | JPG or PNG | Under 5 MB |
| Pinterest | PNG or JPEG | Under 20 MB |
| TikTok carousel | Compressed JPG | Around 100 KB per image, as TikTok suggests |
| Google uploaded banners | Compressed JPG, or PNG for flat designs | 150 KB or less |
| Google image assets (responsive display, Performance Max) | JPG or PNG | Under 5 MB |

Name each file with the platform and size, such as `spring-sale_meta_1080x1350.jpg`, so the right file goes to the right place.

## Common mistakes

- **Uploading a photo as PNG.** It works, but the file is far larger than needed and may hit a limit.
- **Compressing text-heavy ads as low-quality JPG.** The headline gets fuzzy. Use PNG or a higher quality setting.
- **One export for every platform.** A file that is fine for Meta can be far over Google's 150 KB banner limit.
- **Leaving a transparent background.** Flatten it first.
- **Uploading WebP where it is not listed.** Convert to JPG or PNG.

## Where AdRender fits

AdRender makes the ad images; you still upload and run them in each ad platform. It helps with the sizing part of this job. Pick a running ad from 100M+ real ads, searchable by niche and platform, and AdRender remakes it with your brand and product in several of 11 sizes from one render: Square (1080 x 1080), Portrait (1080 x 1350), Story/Reel (1080 x 1920), Landscape (1200 x 675), Feed Banner (1200 x 628), Pinterest Pin (1000 x 1500), Medium Rectangle (300 x 250), Half Page (300 x 600), Leaderboard (728 x 90), Wide Skyscraper (160 x 600) and Mobile Banner (320 x 50). You choose 1K, 2K or 4K resolution and Standard or Pro quality, and there is no watermark on any plan. Image ads download as PNG or JPG, so you can pick JPG for photo-style ads and PNG where text needs to stay sharp, then check the file size against the table above.

Before you upload, check each downloaded file against the table above. For the small Google banners and TikTok carousels, run the files through a compressor to get under the limit.

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, Growth is $49 for 400, Pro is $99 for 1,000 and Scale is $299 for 3,500.

## Next step

Take the image ads you run most and check each file's type and size against the platform table. Re-export any photo saved as PNG as a JPG, and any blurry text-heavy JPG as a PNG. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-image-ad-file-formats-jpg-png)

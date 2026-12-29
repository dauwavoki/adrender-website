---
title: "Ad aspect ratios explained: 1:1, 4:5, 9:16, 16:9, 1.91:1 and 2:3"
description: "What an ad aspect ratio is, how to turn a ratio into pixels, which ratios Meta, TikTok, Google and Pinterest use, and what happens when the shape is wrong."
category: Sizes
slug: ad-aspect-ratios-explained
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 27
steps:
  - name: "Read the ratio as width to height"
    text: "4:5 means 4 units wide for every 5 units tall. The first number is always the width."
  - name: "Work out the pixels"
    text: "Divide the width by the ratio to get the height. 1080 wide at 4:5 is 1080 divided by 0.8, which is 1350 tall."
  - name: "Pick the ratio for each placement"
    text: "4:5 for feeds, 9:16 for Stories, Reels, TikTok and Shorts, 1:1 for carousels, 1.91:1 for Google and link ads, 2:3 for Pinterest."
  - name: "Stay inside the tolerance"
    text: "Meta allows 3 percent off the ratio for Facebook Feed images and 1 percent for Stories. Larger gaps get cropped or rejected."
  - name: "Design each ratio, don't crop"
    text: "Lay out the product, headline and call to action again for each shape, or render every size from one template in AdRender."
faq:
  - q: "What is an aspect ratio in ads?"
    a: "It is the shape of the ad, written as width to height. A 1:1 ad is square, 4:5 is slightly taller than wide, 9:16 is a full phone screen, and 16:9 and 1.91:1 are wide. The ratio says nothing about the number of pixels, only the shape."
  - q: "What aspect ratio is 1080 x 1350?"
    a: "4:5. Divide both numbers by 270 and you get 4 and 5. Meta recommends 4:5 for Facebook Feed images, at 1440 x 1800, and 1080 x 1350 is the same shape at a smaller size."
  - q: "Is 1.91:1 the same as 16:9?"
    a: "No. 16:9 is about 1.78:1, so 1.91:1 is a little wider. 1200 x 628 is 1.91:1 and 1200 x 675 is 16:9. Google's Performance Max and responsive display images use 1.91:1, while 16:9 is the usual shape for horizontal video."
  - q: "What aspect ratio works on every platform?"
    a: "None works everywhere. Three shapes cover most placements: 4:5 for feeds, 9:16 for full-screen vertical placements, and 1:1 for carousels. Add 1.91:1 for Google and 2:3 for Pinterest if you run there."
  - q: "What happens if my ad is the wrong aspect ratio?"
    a: "Depending on the platform and how far off it is, the ad is cropped, shown with empty or blurred bars, or rejected. Meta's ads guide gives an aspect ratio tolerance of 3 percent for Facebook Feed images and 1 percent for Stories images."
related:
  - /guides/ad-sizes-cheat-sheet
  - /guides/resize-one-ad-into-every-size
  - /guides/vertical-video-safe-zones
  - /guides/instagram-feed-ad-4x5
  - /guides/shopify-product-image-size-for-ads
  - /lp/every-ad-size
  - /guides/jewelry-ad-examples
---

**An aspect ratio is the shape of an ad, written as width to height: 1:1 is square, 4:5 is a little taller than wide, 9:16 fills a phone screen, and 16:9 and 1.91:1 are wide. To get pixels, divide the width by the ratio: 1080 wide at 4:5 gives 1080 / 0.8 = 1350 tall. Most ads need three shapes: 4:5 for feeds, 9:16 for Stories, Reels, TikTok and Shorts, and 1:1 for carousels, plus 1.91:1 for Google and 2:3 for Pinterest.** The ratio decides the layout. The pixel size only decides how sharp it looks.

This guide explains the shapes and the math. For the full list of sizes per platform, see the [ad sizes cheat sheet](/guides/ad-sizes-cheat-sheet). Specs below come from each platform's own help or spec pages, as read in December 2026.

## How to read an aspect ratio

The first number is the width, the second the height. A 4:5 image is 4 units wide for every 5 units tall, whatever the units. So 4 x 5 inches, 800 x 1000 pixels and 1440 x 1800 pixels are all 4:5.

Ratios are also written as a single number, width divided by height:

| Ratio | As a number | Shape |
| --- | --- | --- |
| 9:16 | 0.5625 | Tall, full phone screen |
| 2:3 | 0.667 | Tall |
| 4:5 | 0.8 | Slightly tall |
| 1:1 | 1 | Square |
| 16:9 | 1.78 | Wide, standard video |
| 1.91:1 | 1.91 | Wide, link and display images |

Under 1 is portrait, 1 is square, over 1 is landscape. The decimal form makes ratios easy to compare: 1.91:1 is wider than 16:9 because 1.91 is bigger than 1.78.

## How to turn a ratio into pixels

Two formulas cover every case:

- **Height = width / ratio**
- **Width = height x ratio**

Use the decimal from the table above. Some worked examples:

| You have | Ratio | Calculation | Result |
| --- | --- | --- | --- |
| 1080 wide | 4:5 | 1080 / 0.8 | 1080 x 1350 |
| 1080 wide | 9:16 | 1080 / 0.5625 | 1080 x 1920 |
| 1200 wide | 1.91:1 | 1200 / 1.91 | 1200 x 628 (rounded) |
| 1000 wide | 2:3 | 1000 / 0.667 | 1000 x 1500 |
| 1920 wide | 16:9 | 1920 / 1.78 | 1920 x 1080 |

To find the ratio of a size you already have, divide the width by the height. 1200 / 628 = 1.91, so 1200 x 628 is 1.91:1. 300 / 250 = 1.2, so a 300 x 250 banner is 6:5.

## Ratio is not resolution

The same ratio can be small or large. 1080 x 1350 and 1440 x 1800 are both 4:5. Platforms give a minimum size so the ad isn't blurry and a recommended size for the best quality. Meta's ads guide, for example, recommends 1440 x 1800 for a Facebook Feed image and sets a minimum of 600 x 750, both 4:5.

So when you get a size wrong, check which part is wrong. A 4:5 image that is too small looks soft. A 1:1 image placed where 4:5 is expected keeps its sharpness but shows at a different shape.

## Which ratio each placement uses

From each platform's own pages, as of December 2026:

| Ratio | Where it is used | Source and size |
| --- | --- | --- |
| 4:5 | Facebook Feed images | Meta ads guide: 1440 x 1800, minimum 600 x 750 |
| 4:5 | Performance Max vertical images (optional) | Google Ads Help: 960 x 1200, minimum 480 x 600 |
| 9:16 | Facebook and Instagram Stories, Reels | Meta ads guide: 1440 x 2560 |
| 9:16 | TikTok In-Feed video (recommended) | TikTok Ads help: minimum 540 x 960 |
| 1:1 | Facebook carousel cards | Meta ads guide: at least 1080 x 1080 |
| 1:1 | Performance Max square images (required) | Google Ads Help: 1200 x 1200, minimum 300 x 300 |
| 1:1 | TikTok In-Feed video | TikTok Ads help: minimum 640 x 640 |
| 1.91:1 | Performance Max landscape images (required) | Google Ads Help: 1200 x 628, minimum 600 x 314 |
| 16:9 | TikTok In-Feed horizontal video, Performance Max horizontal video | TikTok minimum 960 x 540; Google lists 16:9 video |
| 2:3 | Pinterest standard image Pins | Pinterest: 1000 x 1500 recommended |
| 4:1 | Google horizontal logo | Google Ads Help: 1200 x 300 |

LinkedIn and X also take 1.91:1 and 1:1 images. Our [LinkedIn single image ad](/guides/linkedin-single-image-ad) and [X image ad](/guides/x-image-ad) guides list their exact sizes.

### The three that do most of the work

If you only make three shapes, make these:

1. **4:5** for feed placements. It takes more of the screen on a phone than a square.
2. **9:16** for full-screen placements: Stories, Reels, TikTok and YouTube Shorts.
3. **1:1** for carousels and anywhere that wants a square.

Then add **1.91:1** if you run Google Performance Max, Demand Gen or display, and **2:3** if you run Pinterest.

## What happens when the shape is wrong

Platforms deal with a mismatch in one of four ways:

- **Small mismatch, accepted.** Meta's ads guide lists an aspect ratio tolerance of 3 percent for Facebook Feed images and 1 percent for Facebook Stories images. A file a few pixels off is fine. More than that is not.
- **Cropped.** Pinterest says Pins taller than 2:3 may be cut off in people's feeds. On your own store, Shopify notes that banners and slideshows crop images that don't match the section's shape.
- **Bars.** YouTube Shorts shows horizontal video with blurred bars above and below, and a square ad in a 9:16 slot leaves empty space.
- **Rejected.** Pinterest video must be between 1:2 and 1.91:1, so anything outside that range can't run.

Cropping is the worst of these for an ad, because the platform decides what gets cut. That is usually the headline at the top or the call to action at the bottom.

## Why you can't just crop one ad into every ratio

Going from 1:1 to 9:16 means adding 78 percent more height, or cutting 44 percent of the width. Going from 4:5 to 1.91:1 removes more than half of the height. Either way, the layout breaks: text gets cut off, the product shrinks or moves, or there are empty bands.

Each ratio needs its own arrangement of the same parts: product, headline, proof and call to action. For vertical ratios, also keep text out of the areas that buttons and captions cover. The [vertical video safe zones guide](/guides/vertical-video-safe-zones) gives Meta's margins, and the [resize guide](/guides/resize-one-ad-into-every-size) shows how to rebuild a layout by hand.

## Video aspect ratios

Video follows the same shapes. TikTok's In-Feed specs list 9:16 (recommended), 16:9 and 1:1. Google's Performance Max takes 16:9, 1:1 and 9:16 videos of 10 seconds or more, and says that if you don't add videos, Google may make them from your other assets. Pinterest recommends square or vertical video: 1:1, 2:3, 4:5 or 9:16.

One difference from images: Meta's Instagram API docs note that, for Stories, videos can't be cropped the way images can, so shoot or render video in the shape you plan to run.

## Every ratio from one template in AdRender

AdRender's 11 image sizes map to these ratios:

| AdRender size | Pixels | Ratio |
| --- | --- | --- |
| Square | 1080 x 1080 | 1:1 |
| Portrait | 1080 x 1350 | 4:5 |
| Story/Reel | 1080 x 1920 | 9:16 |
| Landscape | 1200 x 675 | 16:9 |
| Feed Banner | 1200 x 628 | 1.91:1 |
| Pinterest Pin | 1000 x 1500 | 2:3 |
| Medium Rectangle | 300 x 250 | 6:5 |
| Half Page | 300 x 600 | 1:2 |
| Leaderboard | 728 x 90 | about 8:1 |
| Wide Skyscraper | 160 x 600 | 1:3.75 |
| Mobile Banner | 320 x 50 | 6.4:1 |

1. **Add your brand.** In Brands & Campaigns, scan your website, upload assets or connect your Shopify store. This works on every plan, including Free.
2. **Pick a template.** Search 100M+ real running ads by niche and platform, and press Use. Clone remakes it with your brand and product.
3. **Choose several sizes.** In Settings, tick the ratios you need, and choose 1K, 2K or 4K and Standard or Pro quality.
4. **Press Render.** Each size is laid out for its own shape, not stretched or cropped. The token cost shows before you render, and there is no watermark on any plan.

For video, AdRender matches the aspect ratio of the reference video you pick, so a 9:16 reference gives a 9:16 ad, up to 45 seconds on Pro quality in Saver mode. AdRender makes the creative. It does not upload ads to the platforms or choose placements for you.

### What each ratio looks like

The same ad in every shape from the table. The necklace belongs to an example label we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/fashion/sizes/160x600.webp | Two stone pendants on violet with "Crafted For The Bold", skyscraper | 160 x 600 | 160x600
ad: /ad-packs/fashion/sizes/300x600.webp | Two stone pendants on violet with "Crafted For The Bold", half page | 300 x 600 | 300x600
ad: /ad-packs/fashion/sizes/9x16.webp | Two stone pendants on violet with "Crafted For The Bold", tall Story size | 9:16 | 1080x1920
ad: /ad-packs/fashion/sizes/2x3.webp | Two stone pendants on violet with "Crafted For The Bold", Pinterest Pin size | 2:3 | 1000x1500
ad: /ad-packs/fashion/sizes/4x5.webp | Two stone pendants on violet with "Crafted For The Bold", portrait | 4:5 | 1080x1350
row: 1
ad: /ad-packs/fashion/sizes/1x1.webp | Two stone pendants on violet with "Crafted For The Bold", square | 1:1 | 1080x1080
ad: /ad-packs/fashion/sizes/300x250.webp | Two stone pendants on violet with "Crafted For The Bold", medium rectangle | 300 x 250 | 300x250
ad: /ad-packs/fashion/sizes/16x9.webp | Two stone pendants on violet with "Crafted For The Bold", wide landscape | 16:9 | 1200x675
row: 1
ad: /ad-packs/fashion/sizes/1200x628.webp | Two stone pendants on violet with "Crafted For The Bold", wide feed banner | 1200 x 628 | 1200x628
row: 1
ad: /ad-packs/fashion/sizes/728x90.webp | Two stone pendants on violet with "Crafted For The Bold", leaderboard | 728 x 90 | 728x90
row: 1
ad: /ad-packs/fashion/sizes/320x50.webp | Two stone pendants on violet with "Crafted For The Bold", mobile banner | 320 x 50 | 320x50
caption: From 160 x 600 to 320 x 50, all from one template and one product.
```

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. Video is priced per second.

## Common mistakes

- **Reading the ratio backwards.** 9:16 is tall, 16:9 is wide. Width comes first.
- **Treating 16:9 and 1.91:1 as the same.** They differ by about 7 percent, and Google's image specs ask for 1.91:1.
- **Mixing up ratio and size.** A 4:5 image at 400 x 500 is the right shape and too small.
- **Letting the platform crop.** Give every placement its own shape.

## Next step

List the placements you actually run, write the ratio next to each, and render one template in all of them at once. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-ad-aspect-ratios-explained)

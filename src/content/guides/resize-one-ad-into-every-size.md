---
title: "How to resize one ad into every platform size without breaking it"
description: "Turn one ad design into feed, story, banner and pin sizes: plan a master layout, respect safe zones, avoid what breaks when cropping, or render 11 sizes in AdRender."
category: Sizes
slug: resize-one-ad-into-every-size
date: 2026-12-11
checked: December 2026
review: false
batch: 3
order: 30
steps:
  - name: "Split the ad into parts"
    text: "Separate the product, headline, proof, call to action and logo, and rank them by importance."
  - name: "Design the hardest shape first"
    text: "Lay out the tall 9:16 version and the smallest banner before the easy square."
  - name: "Re-arrange for each shape, do not crop"
    text: "Resize the canvas, then move and scale each part so nothing is cut off or too small to read."
  - name: "Check safe zones and small sizes"
    text: "Keep text out of the areas platform buttons cover and drop lower-priority parts in tiny banners."
  - name: "Or render every size at once"
    text: "In AdRender, pick the sizes in Settings before you press Render and each one comes out laid out for its shape."
faq:
  - q: "Can I just crop one image into every size?"
    a: "Only for a few shapes. Cropping a square into a 9:16 story cuts off or pads the top and bottom, and shrinking a feed ad into a 728 x 90 banner makes the text unreadable. Each shape needs its parts moved, not just trimmed."
  - q: "Does Canva resize designs automatically?"
    a: "Canva's help center describes a Resize option in the editor that can copy a design into several sizes at once. It lists the feature for Pro, Business, Enterprise, Education, Nonprofits and Teams plans, so check yours. You still need to check and fix each layout afterwards."
  - q: "Which size should I design first?"
    a: "The hardest one, usually the 9:16 story or the smallest banner. A layout that works there is easy to open up into a square or 4:5. Going the other way means cramming."
  - q: "What sizes does AdRender make?"
    a: "Eleven static sizes: Square 1080 x 1080, Portrait 1080 x 1350, Story/Reel 1080 x 1920, Landscape 1200 x 675, Feed Banner 1200 x 628, Pinterest Pin 1000 x 1500, Medium Rectangle 300 x 250, Half Page 300 x 600, Leaderboard 728 x 90, Wide Skyscraper 160 x 600 and Mobile Banner 320 x 50. Video matches the reference video's aspect ratio."
related:
  - /guides/ad-sizes-cheat-sheet
  - /lp/every-ad-size
  - /solutions/too-many-tools
  - /guides/instagram-story-ad-9x16
  - /guides/jewelry-ad-examples
---

**To turn one ad into every platform size, split it into parts (product, headline, proof, call to action, logo), design the hardest shape first, then resize the canvas for each placement and re-arrange the parts so nothing is cropped, covered by platform buttons or too small to read.** Cropping alone breaks most layouts. In AdRender you skip the re-layout: you start from one of 100M+ real ads that are already running, searchable by niche and platform, tick the sizes you need in Settings, and press Render, so each size comes out laid out for its own shape with your brand and product.

For the exact pixel sizes each platform recommends, see the [ad sizes cheat sheet](/guides/ad-sizes-cheat-sheet). This guide is about how to get one design into all of them.

## Before you start

- **The list of placements you actually run.** Most stores need 4:5 for feeds, 9:16 for Stories and Reels, and 1:1 for carousels. Add Pinterest or Google display sizes only if you use them.
- **Your parts as separate files.** A product cut-out on a clear background, the logo, and the text as live text, not baked into an image.
- **A ranking of the parts.** Decide what goes first when space runs out. Usually: product, call to action, headline, logo, then proof such as a review line or badge.
- **A design tool that resizes canvases**, such as Canva, Figma or Photoshop.

## What breaks when you just crop

- **The product gets cut.** A square cropped to 9:16 loses the sides, and a centered product near the edge loses half of itself.
- **Text lands under platform buttons.** As of December 2026, Meta's ads guide asks you to keep roughly the top 14 percent, the bottom 35 percent and 6 percent on each side of a 9:16 Story or Reel free of text, logos and other key elements.
- **Text becomes unreadable.** A headline sized for 1080 x 1080 is a few pixels tall in a 320 x 50 mobile banner.
- **Empty space appears.** Padding a square to a tall format leaves bands of plain color that look unfinished.
- **The image goes soft.** Scaling a small file up to a 1440 x 2560 story blurs it. Start from the largest version of each asset.

## How to resize one ad by hand

1. **Design the tall version first.** Build the 9:16 layout with the product in the middle third, the headline above the bottom safe area and the call to action clear of the side margins.
2. **Make copies at each size.** In Canva, the Resize option in the editor lets you pick several sizes at once and choose Copy & resize to keep the original. As of December 2026, Canva's help center lists up to 5 new sizes per design and lists the feature on its paid, education and nonprofit plans. In Figma or Photoshop, duplicate the frame or canvas and change its size.
3. **Re-arrange, do not stretch.** For each copy, move the product, headline and call to action to fit the shape. Wide formats such as 1200 x 628 put text beside the product. Tall formats stack them.
4. **Drop parts as space shrinks.** A 728 x 90 leaderboard fits a logo, a short line and a button. A 300 x 250 rectangle fits a product, a headline and a button. Leave the proof for larger sizes.
5. **Resize text by hand.** Set a minimum size for each format and check it at 100 percent zoom, not zoomed in.
6. **Check every safe zone.** Overlay the platform's safe area on each tall version before you export.
7. **Export and name consistently.** Use the same base name with the size at the end, such as serum-problem-hook_9x16, so files match ads in Ads Manager.

## Practical tips

- **Keep one source file.** Change the headline once, then update every size from it, rather than editing eleven files.
- **Use a short headline.** Five or six words survive every size. A two-line headline only fits the large ones.
- **Keep the product shot square-ish.** A product with room around it re-frames into tall and wide shapes more easily.
- **Check video separately.** A 9:16 video reframed to 1:1 loses the top and bottom of every shot, so plan the framing before filming or pick the right shape at the start.

## Every size from one render in AdRender

AdRender has eleven static sizes: Square (1080 x 1080), Portrait (1080 x 1350), Story/Reel (1080 x 1920), Landscape (1200 x 675), Feed Banner (1200 x 628), Pinterest Pin (1000 x 1500), Medium Rectangle (300 x 250), Half Page (300 x 600), Leaderboard (728 x 90), Wide Skyscraper (160 x 600) and Mobile Banner (320 x 50).

1. **Set up your brand.** In Brands & Campaigns press Add, type your website and press Scan, or connect your Shopify store on any plan, including Free.
2. **Pick a template.** Open Templates, search 100M+ real running ads by niche and platform, and press Use.
3. **Choose brand and product** in the cockpit.
4. **Choose your sizes in Settings before you press Render.** Select every size you need, or filter by platform, such as Facebook, Instagram, LinkedIn, Google or TikTok, or select all. Images can be 1K, 2K or 4K.
5. **Press Render.** AdRender has a system that chooses and calibrates the right setup for each size, so each one is laid out for its shape rather than stretched or cropped.
6. **Download the set** from the Ready tab or My Ads Library. To make a finished ad bigger and sharper later, the Upscale icon takes it to 2K or 4K and keeps your original.

Video works differently: a video ad comes out in the same aspect ratio as the reference video, with no cropping. For a 9:16 TikTok or Reels ad, pick a 9:16 video template. For a square feed video, pick a square one.

| | Resizing by hand | AdRender |
| --- | --- | --- |
| Starting point | Your own master design | One of 100M+ real running ads, in your brand |
| How sizes are made | Copy, then re-arrange each one | Pick sizes in Settings before Render |
| Sizes available | Whatever you build | 11 static sizes; video matches the reference |
| Time per new ad | Repeat the re-layout for every size | One render for the whole set |

### All eleven sizes from one template

One template, one product photo and one line of text. We ticked all eleven sizes and pressed Render. Ten were right the first time, and we rendered the wide 16:9 one again. The necklace belongs to an example label we set up with our own logo.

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
caption: The pendants move, the line moves and the logo moves. In the banners AdRender added a small button as well.
```

Compare the skyscraper with the leaderboard. No crop of one could ever give you the other.

## What it costs in AdRender

The Free plan has 12 tokens a month and needs no card. Solo is $19 a month for 150 tokens, enough for up to 150 image ads, and Growth is $49 for 400. There is no watermark on any plan.

## Next step

Take your best current ad, list the placements you really run, and either rebuild it tall-first by hand or render the same idea in every size from one template. The [every ad size page](/lp/every-ad-size) shows a full set side by side. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-resize-one-ad-into-every-size)

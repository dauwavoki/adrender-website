---
title: "Instagram feed ad size: why 4:5 works best and how to make one"
description: "The Instagram feed ad sizes Meta accepts, why 4:5 at 1440 x 1800 is the one to build, how to lay it out for the crop in the profile grid, and how to render it in AdRender."
category: Platform and format guides
slug: instagram-feed-ad-4x5
date: 2026-12-11
checked: December 2026
review: false
batch: 2
order: 5
steps:
  - name: "Set the canvas to 1440 x 1800"
    text: "Build the Instagram feed image at 4:5, the size Meta recommends."
  - name: "Keep the key message in the middle"
    text: "Leave some room at the edges so the ad still reads if it is shown square in a grid or preview."
  - name: "Write short text"
    text: "Keep primary text near 125 characters and the headline near 40."
  - name: "Export as JPG or PNG"
    text: "Stay under 30 MB and check the file on a phone before you upload."
faq:
  - q: "What is the best Instagram feed ad size?"
    a: "Meta's ads guide recommends 4:5 at 1440 x 1800 pixels for an Instagram Feed image ad. It takes up the most screen space of the shapes the feed accepts."
  - q: "What ratios does Instagram feed accept?"
    a: "Meta lists a range from 4:5 (tallest) to 1.91:1 (widest) for Instagram Feed, with a 1 percent tolerance. Square 1:1 sits in that range too."
  - q: "What is the minimum size?"
    a: "Meta lists a minimum width of 500 pixels for Instagram Feed images. Instagram's own API asks for at least 600 pixels wide, so building at 1440 wide avoids both limits."
  - q: "Can I use the same image for Facebook and Instagram feed?"
    a: "Yes. Meta recommends 4:5 at 1440 x 1800 for both. The text limits differ a little: about 125 characters of primary text and a 40-character headline on Instagram, against 50 to 150 characters and 27 on Facebook."
related:
  - /solutions/instagram-ad-maker
  - /lp/instagram-ad-maker
  - /lp/every-ad-size
  - /guides/fashion-ad-pack
---

**Build Instagram feed ads at 4:5, 1440 x 1800 pixels. Meta accepts shapes from 4:5 down to 1.91:1, but 4:5 takes up the most of the screen in the feed, so it gives your ad the most room to stop the scroll.** Keep the key message away from the top and bottom edges, keep primary text near 125 characters, and render a 9:16 version for Stories and Reels alongside it.

## Instagram feed image specs

From Meta's ads guide in December 2026:

| Spec | Instagram Feed image |
| --- | --- |
| Recommended ratio | 4:5 |
| Recommended size | 1440 x 1800 pixels |
| Ratio range | 4:5 to 1.91:1, 1 percent tolerance |
| Minimum width | 500 pixels |
| File | JPG or PNG, up to 30 MB |
| Primary text | About 125 characters |
| Headline | About 40 characters |
| Hashtags | Up to 30 |

Instagram's API documentation lists slightly stricter minimums for content published through it: 600 pixels wide for every image, so 600 x 750 at 4:5. If you build at 1440 x 1800 you clear every limit.

## Why 4:5 and not square

A phone screen is tall. In the feed, a square image leaves space above and below it for the next post. A 4:5 image is 25 percent taller than a square of the same width, so it fills more of the screen while someone scrolls.

The wide 1.91:1 shape is accepted, but it is the smallest on a phone. Use it only when you are reusing a landscape asset and have nothing better.

The trade-off with 4:5 is that some previews and grids show a square crop. Design for that by keeping the product and the headline in the middle square of the image, and use the extra height above and below for supporting detail.

## Lay out a 4:5 feed ad

1. **Start with a 1440 x 1800 canvas.**
2. **Place the product in the center.** It should be clear at a glance, even at the small size people see while scrolling.
3. **Put the hook near the top of the middle area.** Five to eight words. A benefit, a result or a question.
4. **Add proof or the offer below the product.** A rating, a short review line, or the price.
5. **Keep the logo small.** People will see your name above the ad anyway.
6. **Check it at phone size.** Shrink the preview to around 400 pixels wide. If you cannot read the headline, the text is too small.

## Write the caption to match

The image carries the hook. The primary text, shown below the image, carries the detail. Meta suggests about 125 characters before the text is cut off with a More link. Put the most important line first, since many people never tap More. The headline, about 40 characters, often appears near the call-to-action button, so make it a short reason to tap.

## Two finished 4:5 feed ads

Both ads on the right are Portrait 4:5. The template next to each one is a real ad from AdRender's catalogue, and the product belongs to an example label we set up with our own logo.

### One row, a lot of white space

```pair
id: KID-4
template: /ad-packs/fashion/templates/kid-4.webp | Eight children in a row on white, each in the same hoodie set in a different color, brand name above
product: /ad-packs/fashion/products/kids-front.webp | Violet dino hoodie and joggers, front
output: /ad-packs/fashion/ads/kid-4.webp | Eight kids in a row on white, each in the dino set in a different color
```

Eight colors in one line across the middle, with the name above and one line below. The empty space makes it stand out in a busy feed.

### Four pictures in one

```pair
id: SWI-3
template: /ad-packs/fashion/templates/swi-3.webp | Four-part layout: model, wide shot, product cut-out and detail, with a sale headline in blue
product: /ad-packs/fashion/products/bikini-front.webp | Wave print bikini, front
product: /ad-packs/fashion/products/bikini-back.webp | Wave print bikini, back
output: /ad-packs/fashion/ads/swi-3.webp | The wave print bikini in four views with the headline "The Wave, now 60% off"
```

The tall shape has room for a model, a wide shot, a cut-out and a close-up, plus the offer. People see the product from every side without swiping.

All 54 ads in the [fashion ad pack](/guides/fashion-ad-pack) and its pages are in this 4:5 shape.

## Render it in AdRender

AdRender renders the 4:5 feed ad and the other shapes from one setup, starting from a real Instagram ad that is already running. The template library holds 100M+ of them.

1. **Scan your brand.** In Brands & Campaigns press Add, type your website and press Scan. AdRender reads your logo, colors, voice and products.
2. **Pick an Instagram template.** In Templates, search 100M+ real ads and filter by niche and platform. Press Use on a feed ad you like.
3. **Choose brand, product and sizes.** In the cockpit pick your brand and product. In Settings choose the 4:5 portrait size, and add 9:16 and 1:1 if you want matching versions. Set the number of variations.
4. **Add a note if you want.** For example, the offer you are running this week. You can press Improve prompt to tidy it, but no prompt is needed.
5. **Press Render** and download from My Ads Library.

Each size is rendered for its own shape rather than cropped from one image, so the 4:5 feed ad and the 9:16 story both keep the product and headline in a sensible place.

## Feed ads that tend to work on Instagram

- **Product in use.** A hand holding the product, or the product in a real setting.
- **Before and after**, where the claim is honest and allowed for your category.
- **A single review quote** with the product beside it.
- **A clear offer** with a short deadline, when the offer is real.

Rendering two or three of these as separate ads, and letting them run in the same ad set, shows you which angle your audience responds to. The [Instagram ad maker page](/solutions/instagram-ad-maker) has more examples.

## What it costs

Each AdRender plan includes monthly tokens: Free has 12, Solo ($19 a month) has 150, Growth ($49) has 400, Pro ($99) has 1,000 and Scale ($299) has 3,500. Solo's 150 tokens cover up to 150 image ads. Annual plans carry unused tokens forward up to twice the monthly amount.

## Next step

Render one product as a 4:5 feed ad and a 9:16 story in the same run, then upload both to the same ad. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup)

---
title: "TikTok carousel ad specs and how to make an image ad on TikTok"
description: "TikTok carousel ad specs: 2 to 35 images, sizes, file limits and the music rule, how to set one up in Ads Manager, and how to render the image set in AdRender."
category: Platform and format guides
slug: tiktok-carousel-ad
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 12
steps:
  - name: "Plan the image sequence"
    text: "Pick one idea for the set, such as a product range, steps or features, and decide the order."
  - name: "Make 2 to 35 images in one shape"
    text: "Use vertical 720 x 1280 or larger for a full-screen look, as JPG or PNG, and keep files small."
  - name: "Pick music"
    text: "Music is required because the carousel loops. Use a track from TikTok's library or upload an MP3 of at least 2 seconds."
  - name: "Set up the ad in Ads Manager"
    text: "Choose a supported objective, set the identity, pick Carousel ad as the format, add images, music, caption and call to action."
  - name: "Render the set in AdRender"
    text: "Use the Carousel Gallery skill or render one template per product in the Story/Reel size, then download the set."
faq:
  - q: "How many images can a TikTok carousel ad have?"
    a: "TikTok's specs allow 2 to 35 images for a standard carousel. Catalog-powered video shopping carousels show 2 to 20."
  - q: "What size are TikTok carousel images?"
    a: "TikTok recommends 1200 x 628 for horizontal, 640 x 640 for square and 720 x 1280 for vertical images, as JPG or PNG. It suggests keeping each image at 100 KB or less."
  - q: "Do TikTok carousel ads need music?"
    a: "Yes. TikTok says music is required because the carousel loops. The track must be at least 2 seconds, MP3, up to 10 MB. On the TikTok Ad Network, library music is not available, so upload your own track to avoid a silent ad."
  - q: "Can each carousel image link to a different page?"
    a: "In a standard carousel, no. TikTok says it has one caption, one call to action and one URL for all images. Catalog-powered carousels can link each product image to its own product page."
  - q: "Which objectives support TikTok carousel ads?"
    a: "TikTok's creation guide lists Traffic, Web Conversions and App Promotion, and its overview also lists Lead generation, Product sales and Reach. Check the current list in Ads Manager when you build the campaign."
related:
  - /guides/tiktok-video-ad
  - /guides/facebook-carousel-ad
  - /solutions/full-catalog-scale
  - /lp/tiktok-ad-maker
  - /guides/ai-product-shots
---

**A TikTok carousel ad is a set of 2 to 35 images that play in order in the For You feed, with one caption, one call to action, one link and a music track that loops. TikTok recommends 720 x 1280 for vertical, 640 x 640 for square and 1200 x 628 for horizontal images, as JPG or PNG, and suggests keeping each file at 100 KB or less.** It is TikTok's main image format in the feed, useful when you have product images but no video, or want to reuse a set of stills from another platform.

For video ads on TikTok, see the [TikTok video ad guide](/guides/tiktok-video-ad). This guide is about images.

## TikTok carousel ad specs

From TikTok's help center, checked December 2026:

| Spec | Standard carousel |
| --- | --- |
| Images | 2 to 35 |
| File types | JPG, JPEG or PNG |
| File size | 100 KB or less suggested |
| Vertical | 720 x 1280 recommended |
| Square | 640 x 640 recommended |
| Horizontal | 1200 x 628 recommended |
| Music | Required. At least 2 seconds, MP3, up to 10 MB |
| Text and link | One caption, one call to action and one URL for all images |
| Placements | TikTok, and the TikTok Ad Network (formerly TikTok Pangle) |

TikTok also has a catalog-powered video shopping (VSA) carousel that shows 2 to 20 images, each linking to its own product page, and supports only uploaded music. It is set up through a product catalog, so this guide focuses on the standard carousel.

## Where carousel ads fit

TikTok's overview describes carousels as an image format for In-Feed ads, for advertisers without video or who want to reuse assets from other platforms. TikTok lists these points as of December 2026:

- **Objectives.** Its overview lists Traffic, Web Conversions, App promotion, Lead generation, Product sales (catalog) and Brand auction reach. Its step-by-step guide names Traffic, Web Conversions and App Promotion, so check the current options in Ads Manager.
- **Spark or not.** Standard carousels can run as Spark Ads or non-Spark Ads. Catalog carousels run as non-Spark Ads only.
- **Placements.** Automatic placement or TikTok-only placement.

## Plan the image sequence

A carousel is closer to a short slideshow than a single ad. Pick one idea and let each image move it forward.

1. **Product range.** One product per image, best seller first. Since a standard carousel has one link, send it to a collection page that shows them all.
2. **Steps.** Image one shows the result, the next images show how, the last one shows the offer.
3. **Features.** One benefit per image, each with a close-up that proves it.
4. **Problem to fix.** The problem, the product, the result, the offer.

Keep the shape the same across the set. Mixing vertical and square images makes the carousel jump between frames.

### Three images, one shape

The perfume belongs to an example brand we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/beauty/products/perfume.webp | Orange triangle perfume bottle with a gold cap on white | Image 1 | 1080x1080
ad: /ad-packs/beauty/products/perfume-podium.webp | The perfume bottle on a stone podium in violet light | Image 2 | 1080x1080
ad: /ad-packs/beauty/products/perfumes.webp | Five perfume bottles in orange, red, rose, magenta and violet | Image 3 | 1080x1080
caption: The best seller, the same bottle in a setting, and the whole range. All square, so nothing jumps.
```

## Design each image for TikTok

- **Go vertical.** TikTok's feed is full screen, so 720 x 1280 or a larger 9:16 image fills it. Square and horizontal images leave empty space.
- **Leave the edges clear.** TikTok puts the caption and account name at the bottom and buttons on the right. Keep prices and headlines in the upper middle of each image.
- **Large, short text.** A few words per image. People swipe or watch the loop quickly.
- **Check file size.** TikTok suggests 100 KB or less per image. Export as compressed JPG and check the files before you upload.
- **Pick music that suits the pace.** Music is required, and on the TikTok Ad Network you have to upload your own, because TikTok's library music is not available there.

## How to set up a carousel ad in TikTok Ads Manager

From TikTok's creation guide:

1. **Start a new campaign** and choose the objective, such as Traffic or Web Conversions.
2. **Choose the promotion type** that matches the objective.
3. **Set the identity.** For a non-Spark carousel, turn off "Use TikTok account to deliver Spark Ads". For a Spark carousel, turn it on.
4. **Choose Carousel ad** as the ad format.
5. **Add images** from your computer or the image library.
6. **Preview and edit.** Use the preview on the left, and the buttons beside each image to edit or remove it.
7. **Cover image.** Smart Cover Image Selection is on by default and picks the cover based on performance. Turn it off if you want to choose the first image yourself.
8. **Add music** from TikTok's library or upload your own.
9. **Add the caption, call to action and link**, then publish.

To reuse a carousel later, TikTok says you can pick it from the Carousels tab in the Creative Library when you add creatives.

## Common mistakes

- **A one-image idea split into pieces.** Each image should make sense on its own.
- **Text at the bottom.** The caption and account name cover it.
- **Mixed shapes.** Pick one size for the whole set.
- **Large files.** Uncompressed PNGs are well over TikTok's suggested size.
- **No music on the Ad Network.** Upload a track so the ad is not silent there.

## Render a TikTok carousel set in AdRender

AdRender's Story/Reel size is 1080 x 1920, the same 9:16 shape as TikTok's 720 x 1280 recommendation and larger. Its Square (1080 x 1080) and Feed Banner (1200 x 628) sizes cover the square and horizontal options. The layout comes from one of 100M+ real ads that are already running.

1. **Add your brand and products.** In Brands & Campaigns press Add, type your website and press Scan. Import products from a URL, or connect your Shopify store so the catalog syncs on any plan. Each product gets ad copy lines with a score and a safety check, useful for short image text and the caption.
2. **Choose the Carousel Gallery skill** in the cockpit for carousel and gallery ads, then pick the brand and the products.
3. **Or render one template per product.** Search Templates by niche and filter by TikTok, press Use on one ad, then render it once for each product. Every image comes from the same template, so the set looks consistent.
4. **Choose the size.** In Settings pick Story/Reel for a full-screen carousel, and the number of variations if you want options for each image.
5. **Press Render** and download the set from My Ads Library. There is no watermark on any plan.
6. **Compress before upload.** Run the files through an image compressor to get close to TikTok's suggested 100 KB.

Several renders run at once, from 10 concurrent renders on Free to unlimited on Scale, so a 10-image set does not take ten times as long. If you would rather run video, press Use on a 9:16 video template; the [TikTok ad maker page](/lp/tiktok-ad-maker) shows both.

## What it costs in AdRender

The token cost is shown before you render. The Free plan has 12 tokens a month with no card, enough for a small carousel test. Solo is $19 a month for 150 tokens, up to 150 image ads, Growth is $49 for 400 tokens, up to 400 image ads, and Pro ($99) and Scale ($299) cover larger catalogs.

## Next step

Pick five best sellers, render one vertical image for each from the same template, and run them as one carousel against your current TikTok video. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-tiktok-carousel-ad)

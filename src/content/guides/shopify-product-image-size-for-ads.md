---
title: "Shopify product image size for ads: one photo size that works for Google, Meta, TikTok and Pinterest"
description: "The Shopify product image size that passes Google, Meta, TikTok and Pinterest catalog rules, Shopify's limits, and why ads still need 4:5 and 9:16 versions."
category: Sizes
slug: shopify-product-image-size-for-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 26
steps:
  - name: "Upload square product photos at 2048 x 2048"
    text: "Shopify recommends 2048 x 2048 for square product images. It clears every catalog minimum we checked, including Pinterest's 1000 x 1500."
  - name: "Save as JPEG or PNG under 8 MB"
    text: "Meta's catalog takes JPEG or PNG up to 8 MB, and TikTok asks for JPG or PNG, even though Shopify itself accepts more formats and up to 20 MB."
  - name: "Keep the first image clean"
    text: "No text, prices, badges, borders or added logos on the main photo, so Google and the other catalogs accept it."
  - name: "Leave room around the product"
    text: "Let the product fill about 75 to 90 percent of the frame, which matches Google's guidance and leaves space for other shapes."
  - name: "Make separate ad sizes"
    text: "Build 4:5, 9:16 and 1.91:1 ads from the photo instead of cropping the square, or render them in AdRender."
faq:
  - q: "What size should Shopify product images be for ads?"
    a: "Square 2048 x 2048 pixels is a safe default. Shopify recommends it for square product images, and it clears Google Merchant Center's 1500 x 1500 recommendation, Meta's and TikTok's 500 x 500 catalog minimums and Pinterest's 1000 x 1500 minimum."
  - q: "What is the largest image Shopify accepts?"
    a: "Shopify's help center says product images can be up to 5000 x 5000 pixels and 25 megapixels, and under 20 MB. Larger files are rejected even if the file size is small, because the megapixel limit also applies."
  - q: "Can I use my Shopify product photo as a Facebook feed ad?"
    a: "You can, but it is not ideal. A square photo is accepted, but Meta's ads guide recommends 4:5 at 1440 x 1800 for Facebook Feed images and 9:16 at 1440 x 2560 for Stories. A product photo also has no headline or offer, which an ad usually needs."
  - q: "Should Shopify product images be JPEG or PNG?"
    a: "Shopify suggests JPEG for product photos and PNG for logos and images with transparency. Meta's catalog accepts JPEG or PNG up to 8 MB, and TikTok's catalog asks for JPG or PNG links, so stick to those two formats for catalog ads."
  - q: "Do I need different images for Google Shopping and Meta catalog ads?"
    a: "Usually not. One clean square photo of at least 1500 x 1500 and under 8 MB meets both. Google is stricter about overlays, so keep the main image free of text, and add any ad text in separate creative."
related:
  - /guides/google-merchant-center-image-requirements
  - /guides/facebook-product-catalog-from-shopify
  - /guides/pinterest-catalog-from-shopify
  - /guides/ad-aspect-ratios-explained
  - /guides/product-photo-to-ad
  - /guides/ad-sizes-cheat-sheet
  - /guides/jewelry-ad-examples
---

**Upload Shopify product photos as square 2048 x 2048 pixel JPEGs (PNG if you need transparency), under 8 MB, with the product filling about 75 to 90 percent of the frame and no text on the image. That one size meets Shopify's own recommendation and clears every catalog rule we checked for Google Merchant Center, Meta, TikTok and Pinterest. It does not make your ads: feed and story ads want 4:5 and 9:16 versions with a headline and offer, built from that photo.** So think of the store photo as the source, and the ad sizes as what you make from it.

This guide uses Shopify's Help Center and the catalog specs published by Google, Meta, TikTok and Pinterest, as read in December 2026.

## Shopify's own limits

Shopify's help center for product media and theme images sets these limits:

| Limit | Shopify (December 2026) |
| --- | --- |
| Recommended | 2048 x 2048 pixels, which Shopify says "usually displays best" for square images |
| Maximum dimensions | 5000 x 5000 pixels |
| Maximum megapixels | 25 MP |
| Maximum file size | Under 20 MB |
| Formats | JPEG, PNG, GIF, HEIC and WebP. TIFF and BMP are converted on upload |
| Best format | JPEG for product photos, PNG for logos and transparency |

Two details matter for ads. First, the megapixel cap applies even to small files: Shopify's example is a 6000 x 6000 image (36 MP) that must be reduced to 5000 x 5000. Second, Shopify says not to compress images before uploading, because it does not compress them on upload and themes may compress them when they are shown. Upload the best quality you have.

For the store itself, Shopify also advises one consistent aspect ratio for featured images so products line up on collection pages.

## What each ad catalog asks for

When you connect Shopify to Google, Meta, TikTok or Pinterest, your product photos become the images in their catalog ads. Here is what each one publishes:

| Catalog | Minimum | Recommended | Format and file size | Extra images |
| --- | --- | --- | --- | --- |
| Google Merchant Center | 100 x 100 (250 x 250 apparel) until January 31, 2027, then 500 x 500 | About 1500 x 1500 or larger | JPEG, WebP, PNG, GIF, BMP, TIFF; up to 64 MP and 16 MB | Up to 10 |
| Meta catalog | 500 x 500 | 1080 x 1080 in Meta's dynamic ads guide | JPEG or PNG, up to 8 MB | Up to 50 |
| TikTok catalog | 500 x 500 for square carousel images | Not stated | JPG or PNG | Up to 10 |
| Pinterest catalog | 1000 x 1500 for the main image | Not stated | Not stated | Up to 10, at least 75 x 75 |

Sources: Google Merchant Center Help (image_link and "Image too small"), Meta for Developers catalog fields and Meta's dynamic ads guide, TikTok Ads catalog product parameters, Pinterest's retail catalog specification. Meta's Business Help page on catalog image specs did not load for us, so the Meta figures come from its developer docs and ads guide.

### What the table means for your photo size

- **Pinterest sets the floor.** Its main image must be at least 1000 x 1500. A 1000 x 1000 square fails on height. A 2048 x 2048 square passes on both sides.
- **Google sets the quality bar.** About 1500 x 1500 or more, product filling 75 to 90 percent of the frame, no overlays.
- **Meta sets the file size.** 8 MB is less than Shopify's 20 MB limit. A 2048 x 2048 JPEG is usually well under 8 MB, but a large PNG may not be, so check heavy files.
- **TikTok wants JPG or PNG links.** Its catalog page says image links should end with JPG or PNG, so avoid uploading HEIC or WebP as your main product images if you run TikTok catalog ads.

That is why 2048 x 2048 JPEG works as the one default: it is Shopify's own recommendation and it clears all four.

## Keep the main photo clean

All four catalogs treat the main image as a picture of the product, not an ad. Google is the strictest: it disapproves promotional overlays such as prices, calls to action, shipping details, watermarks and added logos, as well as borders and placeholder images. Pinterest rejects template and placeholder images.

So keep your Shopify product photos plain and put the selling in the ad. Meta lets you add frames, badges and price tags to catalog images inside its own tools, as the [dynamic product ads guide](/guides/dynamic-product-ads-for-shopify) explains, so you don't need to bake them into the photo. Google's rules are in the [Merchant Center image requirements guide](/guides/google-merchant-center-image-requirements).

## Why your ads need other sizes

A square product photo is the right shape for a catalog. It is not the shape most ad placements use. Meta's ads guide recommends:

| Placement | Ratio | Recommended size |
| --- | --- | --- |
| Facebook Feed image | 4:5 | 1440 x 1800 (minimum 600 x 750) |
| Facebook Stories image | 9:16 | 1440 x 2560 |
| Carousel card | 1:1 | At least 1080 x 1080 |

Google's Performance Max asks for 1.91:1 and 1:1 images, with 4:5 optional. Pinterest recommends 2:3 at 1000 x 1500 for standard Pins.

Cropping your square photo into those shapes either cuts the product or leaves empty bands. The [ad aspect ratios guide](/guides/ad-aspect-ratios-explained) explains the math. Two habits help when you shoot:

1. **Leave space around the product.** If the product fills 75 to 90 percent of a square, as Google suggests, there is room to extend the background upward for 4:5 or 9:16 without squeezing it.
2. **Shoot a few vertical frames too.** A 4:5 or 9:16 lifestyle shot from the same session saves rebuilding a scene later.

### One product photo, four ad shapes

The product photo stayed one square file. The ads around it were laid out for each shape. The necklace belongs to an example label we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/fashion/sizes/9x16.webp | Two stone pendants on violet with "Crafted For The Bold", tall Story size | 9:16 | 1080x1920
ad: /ad-packs/fashion/sizes/4x5.webp | Two stone pendants on violet with "Crafted For The Bold", portrait | 4:5 | 1080x1350
ad: /ad-packs/fashion/sizes/1x1.webp | Two stone pendants on violet with "Crafted For The Bold", square | 1:1 | 1080x1080
row: 1
ad: /ad-packs/fashion/sizes/1200x628.webp | Two stone pendants on violet with "Crafted For The Bold", wide feed banner | 1200 x 628 | 1200x628
caption: Stories, feed, square and a wide link ad.
```

## Product video

Shopify accepts product videos up to 10 minutes, 1 GB and 4K (4096 x 2160) as MP4, MOV or WebM, according to its help center. Meta's catalog takes video links up to 200 MB, so a long 4K product video may be too heavy for catalog video. For video ads, build short 9:16 and 4:5 cuts rather than reusing the product page video.

## Turn the product photo into ads in AdRender

AdRender takes the clean photos you already have in Shopify and builds the ad sizes around them.

1. **Connect your store.** In Brands & Campaigns, enter your store domain and click Connect Shopify Store. Your catalog syncs, on every plan including Free. The [AdRender Shopify app](/blog/adrender-shopify-app) is optional if you prefer to install and be billed inside Shopify.
2. **Pick a template.** Search 100M+ real running ads by niche and platform, and press Use on one that fits the product.
3. **Choose the product and sizes.** Pick Portrait (1080 x 1350) for feed, Story/Reel (1080 x 1920) for Stories and Reels, Square (1080 x 1080) for carousels, and Feed Banner (1200 x 628) for Google. There are 11 sizes in all, rendered at 1K, 2K or 4K.
4. **Press Render.** Each size is laid out for its own shape, not cropped from the square. The token cost shows before you render, and there is no watermark on any plan.

AdRender makes the ad images and videos. It does not change your Shopify product photos or your catalog feeds, and it does not publish ads, so your catalogs keep their clean images while the ads carry the message.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500.

## Common mistakes

- **1000 x 1000 photos.** Fine for most catalogs, but below Pinterest's 1000 x 1500 main image minimum and below Google's recommendation.
- **Huge PNGs.** Under Shopify's 20 MB limit but over Meta's 8 MB catalog limit.
- **Mixed shapes in one collection.** Your collection page and your carousels look uneven.
- **Sale text on the product photo.** Every catalog then shows it, and Google disapproves it.
- **Running the square product photo as a Story ad.** It shows small, with empty space above and below.

## Next step

Check the main photo of each Shopify product, replace anything under 1500 pixels on the short side with a 2048 x 2048 JPEG, then render 4:5 and 9:16 ads for your three best sellers. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-shopify-product-image-size-for-ads)

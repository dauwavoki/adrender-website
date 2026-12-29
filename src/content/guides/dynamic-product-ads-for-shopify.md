---
title: "Dynamic product ads for Shopify: how Meta catalog ads work"
description: "What Meta catalog ads (formerly dynamic product ads) need from a Shopify store, how templates and overlays work, and where custom ads fit next to them."
category: Shopify
slug: dynamic-product-ads-for-shopify
date: 2026-12-11
checked: December 2026
review: false
batch: 3
order: 21
steps:
  - name: "Sync the catalog and connect the pixel"
    text: "Sync your Shopify products to a Meta catalog and send ViewContent, AddToCart and Purchase events with product IDs that match it."
  - name: "Start a Sales campaign with the catalog"
    text: "In Ads Manager, choose the Sales objective and select your catalog under Product data."
  - name: "Pick the products for each ad set"
    text: "Use product sets so each ad set shows the right group of products."
  - name: "Choose Products from your catalog"
    text: "At the ad level, set the creative source to Products from your catalog, then apply a template and text tags if you want them."
  - name: "Add custom creative alongside"
    text: "Render hook-led image and video ads for prospecting and for formats that show a hero creative with products."
faq:
  - q: "Are dynamic product ads still called that?"
    a: "Many sellers still say dynamic product ads. Meta's own pages now describe the feature as formerly known as Advantage+ catalog ads, and the ad-level creative source is called Products from your catalog, as of December 2026."
  - q: "Which pixel events do catalog ads need?"
    a: "Meta's developer docs list ViewContent, AddToCart and Purchase, each with content_ids or contents. The product IDs in those events must match the IDs in your catalog. Shopify lists all three among the events its Facebook & Instagram channel tracks."
  - q: "Can I put price tags or badges on catalog images?"
    a: "Yes. Meta's docs describe image templates that layer backgrounds, badges, price tags and overlays on your product images when the ad is shown. You make them in Commerce Manager under the catalog's Image templates tab; Ads Manager can apply one but cannot create it."
  - q: "Why is my catalog ad not delivering?"
    a: "Meta's FAQ names a few causes: an audience of fewer than 20 people, inclusion and exclusion rules that cancel each other out, or a product set from a different catalog than the one linked to the pixel."
related:
  - /guides/facebook-product-catalog-from-shopify
  - /guides/meta-pixel-on-shopify
  - /guides/make-ads-with-meta-advantage-plus-creative
  - /solutions/full-catalog-scale
  - /lp/meta-ads-maker
  - /guides/fragrance-ad-examples
---

**Dynamic product ads, now Meta catalog ads, show products from your Shopify catalog to people based on what they viewed, added to cart or are likely to want. They need three things: a Meta catalog synced from Shopify, a pixel or Conversions API sending product events whose IDs match that catalog, and product sets that decide which items each ad set can show.** Meta builds the ad from your product photos, so the creative is only as good as your feed. That is where custom ads come in. In AdRender, each one begins as a real ad that is already running, picked from 100M+ ads you can search by niche and platform, and remade with your brand and the product you choose.

## What changed in the name

The ads many Shopify sellers know as dynamic product ads became Advantage+ catalog ads. Meta's current pages describe the feature as formerly known as Advantage+ catalog ads and say the catalog now works across sales campaigns, with the ad-level choice called Products from your catalog, as of December 2026. The mechanics are the same: a catalog, product events and product sets.

## Before you start

- **A Meta catalog synced from Shopify.** The guide to the [Facebook catalog from Shopify](/guides/facebook-product-catalog-from-shopify) covers the channel setup, product requirements and fixing products with issues. This guide does not repeat it.
- **The pixel, with the Conversions API if you can.** The guide to the [Meta pixel on Shopify](/guides/meta-pixel-on-shopify) covers data-sharing levels and removing old code.
- **Product Catalog Admin permission**, or similar access. Meta's FAQ says people need it to see or choose a catalog.
- **Enough traffic to build audiences.** Meta's FAQ says ads do not deliver to audiences under 20 people, and low-traffic sites may need longer retention windows.

## What catalog ads need, per Meta's docs

**Events with matching IDs.** Meta's developer docs list ViewContent, AddToCart and Purchase as the events catalog ads need, each sent with content_ids or contents. The product ID in each event must match the ID in your catalog exactly. Shopify lists these among the events its Facebook & Instagram channel tracks, and the same channel syncs the catalog, so set up both through the channel and then confirm in Events Manager that the IDs line up.

**The pixel linked to the catalog.** Meta's FAQ says the pixel must be associated with the catalog, and the product set an ad set uses must belong to that catalog.

**Product sets.** Each ad set points to one product set, so its ads only show those products. Common splits for a Shopify store:

- **Best sellers**, for broad audiences.
- **One collection or category**, such as a single product line.
- **In-stock items only.** Meta says items marked out of stock in the availability field stop serving.

**Clean product data.** Meta asks for accurate titles, quality images, and prices and availability that match your website.

## Build a catalog ad in Ads Manager

From Meta's pages, checked December 2026:

1. **Choose the Sales objective** and, at the campaign level, select your catalog under Product data.
2. **Set the ad sets.** Choose the product set for each one and the audience: people who viewed or added products, or a broad audience Meta finds for you.
3. **At the ad level, choose Products from your catalog** as the creative source.
4. **Write the text with template tags if you want them.** Meta's developer docs show tags such as `{{product.name}}` and `{{product.price}}` that are filled in from your feed when the ad is shown.
5. **Pick a format.** Meta's docs describe a carousel as the default, with options for a single product, several images per product, slideshows and catalog product video when products have video in the catalog.
6. **Apply an image template, if you made one** (see below), then review the preview and publish.

## How templates and overlays work

Meta's developer docs describe an image template as a saved, reusable design layered on top of your product images when the ad is delivered. It can include backgrounds, badges, price tags and other overlays.

- **Where you make it:** in Commerce Manager, under the catalog's Image templates tab.
- **Where you use it:** Ads Manager can apply an existing template, but it cannot create or edit one.
- **What it changes:** every product in the set gets the same frame, so one template restyles the whole catalog at once.

Templates help catalog ads look less like a plain product grid, but they are still your product photo with a frame. They do not add a hook, a story or a new angle.

## Where custom creative fits

Catalog ads are good at one job: showing the right product to someone who already looked at it, or to someone Meta thinks is likely to want it. Custom ads do the other jobs.

- **Prospecting.** People who have never seen your store need a reason to stop. A hook-led image or video ad does that better than a product photo.
- **Hero creative next to products.** Meta's catalog page describes Product showcase, where a brand's hero image or video appears alongside product recommendations with shoppable product cards. That hero slot needs a custom ad.
- **Carousel openers.** Meta's developer docs mention static cards that sit alongside product cards in a catalog carousel, a place for a branded intro.
- **Offers and launches**, where the message matters more than the product grid.

A common setup runs catalog ads for retargeting and custom ads for new audiences, then refreshes the custom ads when results drop.

### A picture for the top slot

One picture for the whole range leaves the product cards below it to do the selling. The perfumes belong to an example brand we set up with our own logo.

```pair
id: FRA-6
template: /ad-packs/beauty/templates/fra-6.webp | Five perfume bottles in different colors on dark marble steps, one line above, an offer and a button below
product: /ad-packs/beauty/products/perfumes.webp | The same perfume bottle in orange, red, rose, magenta and violet
output: /ad-packs/beauty/ads/fra-6.webp | The perfume in five colors on dark marble steps, "5 scents for the new year." and "Any 3 for $99"
```

## Make the custom ads in AdRender

1. **Connect the same store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs into the brand, with ad copy written for each product. This works on every plan, including Free.
2. **Find templates.** Open Templates and search real running ads by niche and platform. Press Use on image or video ads that fit the product.
3. **Pick brand and product in the cockpit.** Add references with + if you want a specific photo used.
4. **Choose sizes and variations in Settings,** such as Square (1080 x 1080) for carousels and feeds, Portrait (1080 x 1350) and Story/Reel (1080 x 1920), then press Render.
5. **Download from the Ready tab or My Ads Library** and use the files in your prospecting ads and hero slots.

Because the whole catalog syncs, you can give each product its own custom ads, not only the few you had time to design. The page on [full catalog scale](/solutions/full-catalog-scale) shows that approach.

## What it costs in AdRender

The Free plan has 12 tokens a month and needs no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. There is no watermark on any plan.

## Next step

Check that your pixel events carry product IDs that match your catalog, launch one catalog ad set for people who viewed products, and render a set of custom ads for new audiences next to it. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-dynamic-product-ads-for-shopify)

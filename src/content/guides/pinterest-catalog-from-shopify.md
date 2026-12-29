---
title: "How to sync a Shopify catalog to Pinterest and run shopping ads"
description: "Sync your Shopify products to Pinterest with Pinterest's own app, turn them into product Pins, build product groups, run shopping ads and fix catalog errors."
category: Shopify
slug: pinterest-catalog-from-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 18
steps:
  - name: "Meet Pinterest's catalog requirements"
    text: "A business account, a claimed website, the Pinterest tag, and a store with contact details, a shipping policy and a refund policy."
  - name: "Install the Pinterest app and sync"
    text: "The app connects your Shopify product feed and turns it into product Pins. Feeds update every 24 hours and collections every 48."
  - name: "Check catalog diagnostics"
    text: "In Catalogs and product groups, open Diagnostics for your catalog and work through Ingestion issues and Distribution issues."
  - name: "Build product groups"
    text: "Use your synced collections, suggested groups or filters such as product type, price and custom labels, and keep groups from overlapping."
  - name: "Launch a shopping ad campaign"
    text: "Create a campaign with the Sales objective, choose your product groups, set budget and targeting, and publish."
faq:
  - q: "Does the Pinterest app sync my whole Shopify catalog?"
    a: "Pinterest's help center says its Shopify app connects your product feed and turns it into product Pins, and that Shopify feeds update every 24 hours. Products also have to be active in the Pinterest sales channel in Shopify, or Pinterest reports an error and does not publish them."
  - q: "Do synced products run as ads automatically?"
    a: "No. Pinterest says your products sync as long as the app is active, but it will not advertise them until you create ads."
  - q: "How do my Shopify collections show up on Pinterest?"
    a: "As product groups. Pinterest says collections sync every 48 hours, and that up to 100 collections can be linked, with up to 1,000 products per collection."
  - q: "Where do I see why products are missing?"
    a: "In your Pinterest business account, go to Catalogs and product groups, click the chevron next to your catalog and select Diagnostics. Pinterest says this needs a desktop computer."
related:
  - /guides/pinterest-tag-on-shopify
  - /guides/pinterest-ad
  - /guides/facebook-product-catalog-from-shopify
  - /guides/tiktok-catalog-from-shopify
  - /guides/dynamic-product-ads-for-shopify
  - /lp/shopify-ad-maker
  - /guides/jewelry-ad-examples
---

**To get your Shopify products onto Pinterest, install Pinterest's own app from the Shopify App Store. It connects your product feed, turns your products into product Pins and syncs your collections as product groups. Then check Catalog diagnostics for errors, build product groups, and create a campaign with the Sales objective to run shopping ads.** Syncing is free. Pinterest says it charges only when you buy ads, and that it will not advertise your products until you create ads yourself.

The app also installs the Pinterest tag and the Conversions API. That part, and removing old tag code before you install, is covered in the [Pinterest tag on Shopify guide](/guides/pinterest-tag-on-shopify). This guide picks up from the catalog.

## What the catalog gives you

From Pinterest's help center, checked December 2026:

- **Product Pins.** Pinterest describes them as shoppable Pins that show accurate product information such as price and availability.
- **Product groups.** Sets of catalog items that you promote with shopping ads. Your Shopify collections arrive as product groups.
- **Shopping ads.** Ads built from your product groups. Pinterest lists standard (one image), video, collections (one large image or video with three smaller ones) and carousel formats.

Pinterest notes that Catalogs is not available in every region, so check that your business account has it.

## Before you sync

Pinterest's catalog page lists these requirements:

- **A Pinterest business account.**
- **A claimed website.** The Shopify app claims it for you.
- **The Pinterest tag.** Also installed by the app.
- **Merchant guidelines.** Your site needs easy-to-find contact details, a shipping policy and a refund policy. Pinterest says it may remove products or accounts that break its merchant guidelines.
- **Product data.** Every product needs an ID, title, description, link, main image, price and availability, plus a group ID for products with variants. On Shopify, these come from your product pages.

**About images:** Pinterest's catalog page asks for a main product image of at least 1000 x 1500 pixels with no template or placeholder images, and up to 10 additional images of at least 75 x 75. It also says that to change an image, the image needs a new link, or Pinterest will not pick up the change.

## Sync the catalog

1. **Install the Pinterest app** from the Shopify App Store while logged in as the Pinterest account owner, and follow its setup screens. The [tag guide](/guides/pinterest-tag-on-shopify) has the full install steps.
2. **Make sure products are published to Pinterest.** Pinterest's error list includes Shopify items that are not active in the Pinterest sales channel, items without an online store URL, and items without a translation into the store's default language. Each is fixed in Shopify.
3. **Wait for the first sync.** Pinterest says Shopify feeds update every 24 hours and collections every 48 hours.
4. **If nothing arrives,** open the Pinterest app under Sales channels in Shopify, go to Settings, and under Account click Reset. Pinterest says this starts a new feed ingestion without reinstalling.

## Check Catalog diagnostics

Pinterest's diagnostics page, checked December 2026, gives this route, on desktop only:

1. Open the menu at the top left of your business account.
2. Under Manage business, select Catalogs and product groups.
3. Click the chevron next to your catalog and select Diagnostics.
4. Choose your data source and open the Ingestion issues or Distribution issues tab.

Each issue shows a summary, steps to fix it and how many products it affects. Click Export details to download the list.

## Common catalog errors

From Pinterest's data source error list, checked December 2026. The numbers are Pinterest's own error codes.

| Error | What it means | Fix |
| --- | --- | --- |
| 4057, 4058, 4059 | Shopify items not active in the Pinterest sales channel, missing an online store URL, or missing a default-language translation | Fix in Shopify, then wait for the next sync |
| 151, 113 | Price missing or badly formatted | Add the price in Shopify |
| 112 | Availability missing | Check inventory settings for the product |
| 1001, 1007 | Image files not found or invalid | Replace the product image |
| 139, 140 | Links do not match your claimed domain, or the domain is not claimed | Claim your domain, or fix the links |
| 123 | Duplicate items with the same ID | Remove duplicates |
| 4023, 4042 | Items break Pinterest's merchant guidelines | Remove or correct the items |
| 114, 115 | Title over 511 characters or description over 10,000 | Shorten them; Pinterest truncates them |

Pinterest's Shopify troubleshooting page adds three account-level problems:

- **Accounts show as disconnected,** often after a password change. Reconnect your Pinterest account from the app.
- **Your domain is claimed by another store or account.** Find which account holds it and unclaim it there.
- **Products sync but are not promoted.** Expected: products only run as ads once you create ads.

## Build product groups

Pinterest's product group page lists four ways to make them, from Catalogs and product groups on desktop:

- **Your Shopify collections.** They sync as groups. Pinterest says up to 100 collections can be linked, with up to 1,000 products per collection.
- **Suggested product groups,** made from your feed and refreshed every 24 hours, such as Top Sellers or New Arrivals, each up to 1,000 products. Pinterest says Top Sellers ranks products by conversion rate, so it needs the tag sending conversions.
- **Filters,** on attributes such as product type, availability, brand, category, price and custom labels.
- **Hand-picked products.**

Two notes from Pinterest. Products that are out of stock are not shown organically or in shopping ads. And products that sit in more than one promoted group can cause bidding problems, so you can exclude products already in other groups with the Product Group filter set to "is not".

A simple starting structure is one group for best sellers and one per main collection, with no product in two groups.

## Launch shopping ads

From Pinterest's shopping ads page, checked December 2026:

1. In your business account, under Manage campaigns, click Create campaign.
2. Under Choose a campaign objective, select Sales.
3. Enter your campaign details and click Continue.
4. Name the ad group, then choose your product groups, targeting, budget and schedule, and optimization and delivery settings.
5. Review and click Publish.

Pinterest says keyword and interest targeting are not needed for sales campaigns, and suggests trying Performance+ bidding. The Pinterest app listing in the Shopify App Store also mentions launching Pinterest Performance+ campaigns from inside Shopify.

If a product has both an image and a video, Pinterest says the video is promoted. For video shopping ads, the video comes from a video link field in the data source.

## Common mistakes

- **Expecting ads without creating them.** Sync puts products on Pinterest. Ads need a campaign.
- **Products not published to the Pinterest channel in Shopify.** They never leave your store.
- **Overlapping product groups.** The same product in two promoted groups competes with itself.
- **Missing store policies.** No shipping or refund policy can put your products against the merchant guidelines.
- **Checking too soon.** Feeds sync daily and collections every two days.

## Where AdRender fits

AdRender does not manage your catalog, product Pins or product groups. Those come from Shopify through Pinterest's app. Shopping ads show your own product photos from the feed.

Where AdRender helps is everything around the catalog: standard image and video Pins for prospecting, seasonal campaigns, or a single hero product.

The same necklace in both jobs. It belongs to an example brand we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/fashion/products/necklace.webp | Gold chain necklace with a pendant of violet, magenta and orange stones, on white | Product photo | 1080x1080
ad: /ad-packs/fashion/sizes/2x3.webp | Two stone pendants on violet with "Crafted For The Bold", in the tall 2:3 Pin shape | Rendered Pin, 2:3 | 1000x1500
caption: Left: what a shopping ad takes from the catalog. Right: an image Pin made in AdRender.
```

1. **Connect your store.** In Brands & Campaigns, enter your store address and press Connect Shopify Store. Your catalog syncs on every plan, including Free, and each product gets hooks, headlines and calls to action, each with a performance score and a safety check.
2. **Find templates.** Search 100M+ real ads already running, by niche and platform, and press Use on ones that fit a vertical feed.
3. **Pick brand and product in the cockpit.**
4. **Choose Pinterest Pin (1000 x 1500)** in Settings, which is Pinterest's recommended 2:3 shape, and press Render. For video, pick a vertical reference clip. Videos match the reference length, up to 45 seconds, and its aspect ratio.
5. **Download** and upload the Pins in Pinterest Ads Manager yourself.

The [Pinterest ad guide](/guides/pinterest-ad) has Pinterest's specs for standard and video Pins.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. No plan adds a watermark.

## Next step

Install the Pinterest app, wait a day, then open Catalog diagnostics and clear every Shopify error. Build one best-sellers product group and launch a small Sales campaign, with two or three AdRender Pins in a separate campaign beside it. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-pinterest-catalog-from-shopify)

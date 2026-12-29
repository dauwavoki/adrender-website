---
title: "How to sync your Shopify catalog to TikTok for catalog ads"
description: "Sync Shopify products to a TikTok catalog with the TikTok app, check product status, fix common sync errors and run Catalog Ads to your store, with video that sells."
category: Shopify
slug: tiktok-catalog-from-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 17
steps:
  - name: "Install the TikTok app and connect Business Center"
    text: "Add the TikTok channel from the Shopify App Store, connect your TikTok for Business account, Business Center and Ads Manager account, and set up the pixel."
  - name: "Let the catalog build"
    text: "TikTok creates a marketing catalog from your store's primary market once Business Center is connected."
  - name: "Check product status"
    text: "In the TikTok app on Shopify, go to Settings, then Product Catalog, and look for approved, pending and disapproved products."
  - name: "Fix sync errors in Shopify"
    text: "Correct images, prices, links, IDs and missing fields at the source in Shopify so the next sync picks them up."
  - name: "Create Catalog Ads"
    text: "In Ads Manager, choose Sales, then Website, turn on Use catalog, pick a product set and an ad format, and add your own videos to the catalog."
faq:
  - q: "Does the TikTok app on Shopify sync my products automatically?"
    a: "Yes. TikTok's setup guide says catalog setup begins automatically after you set up TikTok on Shopify and connect your Business Center, using the primary market in your Shopify settings. The catalog is owned by you through that Business Center."
  - q: "Is the ads catalog the same as TikTok Shop?"
    a: "No. The marketing catalog feeds Catalog Ads that send people to your website. TikTok Shop lists products for sale inside TikTok and syncs catalog, inventory, fulfillment and orders through the same TikTok channel in Shopify. TikTok Shop ads run through GMV Max."
  - q: "How many products do I need for Catalog Ads?"
    a: "TikTok's help center says manual Catalog Ads for the website sales destination need at least 4 products in the catalog that are in stock, approved and activated."
  - q: "Why did my TikTok catalog stop reviewing products?"
    a: "TikTok's list of catalog issues says a catalog is frozen after 28 days without advertising activity. Its suggested action is to create a new ad campaign to resume product review."
  - q: "Where do I see why a product was disapproved?"
    a: "For the ads catalog, check Settings, then Product Catalog, in the TikTok app on Shopify, and the catalog's diagnostics in TikTok. For TikTok Shop, Shopify's help center says to go to Sales channels, then TikTok, and click the number next to Disapproved in Product status."
related:
  - /guides/tiktok-pixel-on-shopify
  - /guides/tiktok-gmv-max-video-ads
  - /guides/facebook-product-catalog-from-shopify
  - /guides/pinterest-catalog-from-shopify
  - /guides/dynamic-product-ads-for-shopify
  - /solutions/full-catalog-scale
  - /guides/bath-and-body-ad-examples
---

**To sync your Shopify catalog to TikTok, install the TikTok app from the Shopify App Store, connect your TikTok for Business account, Business Center and Ads Manager account, and set up the pixel. TikTok then builds a marketing catalog from your store's primary market, and you can check each product's status under Settings, then Product Catalog, in the TikTok app.** Fix any disapproved products in Shopify, then use the catalog in Catalog Ads that send people to your website. The catalog supplies titles, prices and photos. Short videos that show the product in use are still yours to make, and TikTok lets you add them to the catalog.

This guide covers the setup, the two kinds of TikTok catalog a Shopify store can have, the most common sync errors from TikTok's own list, how Catalog Ads use the catalog, and where AdRender fits.

## Two catalogs, one app

The TikTok channel in Shopify does two separate jobs, and it helps to know which one you are working on:

| | Marketing catalog (ads) | TikTok Shop |
| --- | --- | --- |
| What it is for | Catalog Ads that send people to your Shopify website | Selling inside TikTok, with checkout on TikTok |
| How it starts | Automatically after you connect Business Center in the TikTok app | Set up TikTok Shop in the same channel and verify the business |
| What syncs | Product information from your primary market | Catalog, inventory, fulfillment and orders, per Shopify's help center |
| Where status shows | Settings, then Product Catalog, in the TikTok app on Shopify | Product status on the channel's Overview page in Shopify |
| Ads that use it | Catalog Ads, including Smart+ Catalog Ads | GMV Max, covered in the [GMV Max guide](/guides/tiktok-gmv-max-video-ads) |

This guide is about the marketing catalog. If you sell through TikTok Shop, the product side is covered in Shopify's TikTok Shop help pages, and Shopify lists which countries can set it up.

## Before you start

- **The TikTok app with the pixel set up.** The [TikTok pixel on Shopify guide](/guides/tiktok-pixel-on-shopify) covers installing the app, connecting accounts and choosing a data-sharing level. TikTok's list of catalog issues includes "This catalog is not bound to pixel or app", so the pixel matters for catalog ads too.
- **Your primary market set in Shopify.** TikTok builds the catalog from the primary market in your Shopify settings.
- **Clean product data.** Sharp images, real titles, correct prices and stock, and product type and category filled in. Most sync errors trace back to one of these.
- **Availability.** TikTok's FAQ notes that TikTok on Shopify is not available in all markets, and points you to the Shopify App Store listing to check.

## Set up the catalog sync

From TikTok's Shopify setup guide, checked December 2026:

1. **Add the app.** In Shopify admin, go to Settings, then Sales channels, open the Shopify App Store, search for TikTok and add the channel.
2. **Connect your accounts.** Open TikTok under Sales channels and connect or create your TikTok for Business account, Business Center and TikTok Ads Manager account.
3. **Set up the pixel.** Choose a data-sharing level and create or select a pixel.
4. **Let the catalog build.** TikTok's guide says: "After you set up TikTok on Shopify and connect your Business Center, the catalog setup process will begin automatically." The catalog is owned by you and sits in the connected Business Center.
5. **Check product status.** In the TikTok app on Shopify, go to Settings, then Product Catalog. Products show as approved, pending or disapproved.

TikTok's guide does not give a sync interval for the marketing catalog, so give a new catalog time to review before you judge it. We could not find a TikTok page that lists which Shopify product types are left out of the sync, so check your counts against your Shopify product list.

## Common sync errors and how to fix them

TikTok publishes a list of catalog product issues with suggested actions. These are the ones Shopify stores run into most, checked December 2026:

| Issue TikTok shows | What to do in Shopify |
| --- | --- |
| Image is less than 500x500 pixels | Upload a larger main image, at least 500 by 500 pixels |
| Image link is invalid | Replace the image. TikTok says the link must end in .jpeg or .png |
| Invalid or inaccurate product link | Check the product is published and the URL works |
| Product price and page price are inconsistent | Make sure the catalog price matches the product page, including sale prices |
| Product inventory and page inventory are inconsistent | Correct stock levels in Shopify |
| IDs cannot be duplicated | Give every variant a unique SKU |
| "Item group ID", "Product type", "GTIN" or "Google product category" missing | Fill in the matching Shopify field where there is one, such as product type, category or barcode. If there is none, ask TikTok support |
| Emojis and control characters are not allowed | Remove emojis from titles and descriptions |
| Product was disapproved due to prohibited content | Check the product and its text against TikTok's advertising policies |

Two catalog-level issues are worth knowing too:

- **"This product feed hasn't been updated in the last 7 days."** TikTok suggests updating the feed or scheduling regular updates. With the Shopify app, check that the app is still connected.
- **"This catalog is frozen due to a lack of advertising activity in the last 28 days."** TikTok's fix is to create a new ad campaign to resume product review.

Fix errors at the source, in Shopify, not by editing the catalog in TikTok, so the next sync does not undo your change. For TikTok Shop products, Shopify's help center says to go to Sales channels, then TikTok, click the number next to Disapproved in Product status and update each product. If they stay disapproved, it says TikTok manages the sync and to contact TikTok Support or use Get Support in the TikTok app.

## Run Catalog Ads from the catalog

TikTok's help center describes Catalog Ads as ads that use "images, videos, and product information from your Catalog" and send people to your website or an Instant Page. The formats it lists include carousel, single video, catalog video and, for some Traffic campaigns, an image catalog carousel and AI-enhanced catalog creative.

To create a manual Catalog Ads campaign for website sales, TikTok's steps are, in short:

1. **Campaign.** Click Campaign, then +Create, choose the Sales objective and the Website destination, and choose Manual campaign.
2. **Product source.** Turn on Use catalog and choose your Shopify catalog.
3. **Products.** Choose All products, a Product set or Specific products (up to 20).
4. **Format.** Choose Dynamic format, Single video or image, or Carousel.
5. **Creative.** Use catalog creative, add your own videos, create new ones, or autoselect from the catalog. For Dynamic and Single video or image, you can turn on Add videos to catalog and link products.
6. **Finish.** Add the destination URL and publish.

TikTok says you need at least 4 products in the catalog that are in stock, approved and activated. A TikTok Shop is not required when the catalog is your product source. Smart+ Catalog Ads are the automated version.

## Catalog images are not enough on TikTok

A catalog carousel shows your product photos and prices. That works well for people who already viewed a product. People scrolling TikTok for the first time usually need a video: a hook in the first seconds, the product in use, and a reason to tap. That is why TikTok lets you add your own videos to the catalog and link them to products.

| | Catalog images | Product videos added to the catalog |
| --- | --- | --- |
| Source | Your Shopify product photos | Videos you make for each product |
| Best for | Retargeting people who browsed | Reaching new people in the feed |
| Upkeep | Follows the sync | New versions when results drop |

### What an ad adds to the photo

The picture in the middle shows the bottle. The ad adds a person, a question and a price. The body wash belongs to an example brand we set up with our own logo.

```pair
id: BAT-4
template: /ad-packs/beauty/templates/bat-4.webp | Wide ad with a woman holding a torn photo of her own face with dull skin, a tube, a question, a price
product: /ad-packs/beauty/products/wash.webp | Marbled violet, magenta and orange body wash bottle with a white pump
output: /ad-packs/beauty/ads/bat-4.webp | A woman holding the body wash and a torn photo of herself just out of bed, 7:00 am and 7:15 am, $24 crossed out and $18
```

This is an image, so it also works in a carousel. A video does the same job with movement.

## Make catalog videos in AdRender

AdRender connects to the same Shopify store and makes the videos and images you add to TikTok. It does not publish to TikTok or edit your catalog.

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free. Each product gets hooks, headlines and calls to action with a performance score and a safety check.
2. **Find TikTok templates.** Open Templates and search 100M+ real ads already running by niche and platform. Press Use on 9:16 product videos you like.
3. **Pick the product in the cockpit.** It comes straight from your synced catalog. Add photos or clips with + if you want more references.
4. **Render.** Clone remakes the template video for your brand, up to 45 seconds, matched to the reference clip's length and aspect ratio. The token cost shows before you render.
5. **Add the videos to TikTok.** Download them with no watermark, then in Catalog Ads add them as your own videos and link each one to its product.

Because the same cockpit makes image ads in 11 sizes, you can render square and vertical product images for the same products at the same time. The page on [scaling across a full catalog](/solutions/full-catalog-scale) shows the approach.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 12 video ads or 150 image ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. Shopify sync works on every plan, and the separate AdRender app on the Shopify App Store is optional and billed through Shopify.

## Next step

Open Settings, then Product Catalog, in the TikTok app on Shopify, fix every disapproved product in Shopify, and make sure at least four in-stock products are approved. Then render one 9:16 video for each of your top five products and add them to the catalog for your first Catalog Ads campaign. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-tiktok-catalog-from-shopify)

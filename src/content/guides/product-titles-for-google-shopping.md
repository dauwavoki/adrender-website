---
title: "How to write product titles and descriptions for Google Shopping from Shopify"
description: "Google Merchant Center's rules for product titles and descriptions, how to front-load the first 70 characters, and how to send a Google-only title from Shopify."
category: Shopify
slug: product-titles-for-google-shopping
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 16
steps:
  - name: "Put the most important words first"
    text: "Google allows 150 characters but says shoppers usually notice only the first 70 or fewer, so lead with what the product is."
  - name: "Add the details shoppers search for"
    text: "Brand when it sets the product apart, then the attributes that matter, such as size, color, material or count."
  - name: "Leave out what Google bans"
    text: "No promotional text, prices, sale dates, shipping, company name, capital letters for emphasis or symbols."
  - name: "Write a description of 500 to 1,000 characters"
    text: "Google allows 5,000, but recommends around 500 to 1,000 with the key details in the first 160 to 500."
  - name: "Send a Google-only title from Shopify if needed"
    text: "Store the Google title in a metafield and map it to the title field in the Google & YouTube channel mapping."
faq:
  - q: "How long should a Google Shopping product title be?"
    a: "Google Merchant Center allows up to 150 characters. Its title page says shoppers usually notice only the first 70 or fewer, and its Text too long page strongly encourages 70 or fewer whenever possible. Put the words that identify the product in the first 70 and use the rest for useful detail."
  - q: "Can I put 'sale' or 'free shipping' in a product title?"
    a: "No. Google's title rules say not to include promotional text, price, sale price, sale dates, shipping or your company's name. Those go in their own attributes, such as sale price and shipping."
  - q: "Can I change my Google title without changing my Shopify product title?"
    a: "Yes. Shopify's channel mapping lets you send a title stored in a metafield to the Google & YouTube channel. The mapping applies to every product on that channel, and products with an empty metafield use the default source."
  - q: "Do AI-written titles need special handling?"
    a: "Google says all titles created with generative AI must be sent in the structured title attribute, marked as trained_algorithmic_media. We could not confirm from Shopify's help pages whether the Google & YouTube channel can send that attribute, so check before you bulk-replace titles with AI-written ones."
  - q: "Does AdRender write product titles for my feed?"
    a: "No. AdRender writes ad copy for each product, meaning hooks, headlines and calls to action for image and video ads. Feed titles follow different rules, so write them separately."
related:
  - /guides/google-shopping-ads-from-shopify
  - /guides/google-performance-max-image-assets
  - /guides/google-responsive-search-ad-headlines
  - /guides/bundle-ads-for-shopify
  - /guides/ads-for-every-product-in-your-shopify-store
  - /lp/shopify-ad-maker
---

**A Google Shopping product title can be up to 150 characters, but Google says shoppers usually notice only the first 70 or fewer, so start with what the product is and the detail people search for, then add brand, size, color, material or count. Leave out promotional text, prices, shipping and your store name, and do not use capital letters for emphasis. Descriptions can run to 5,000 characters, and Google recommends around 500 to 1,000.** On Shopify, your product title and description sync to Google Merchant Center through the Google & YouTube app. If you want a different title on Google than on your store, map a metafield to the title field.

This guide covers what to write. For installing the app, connecting Merchant Center and launching Performance Max, see [how to run Google Shopping ads from Shopify](/guides/google-shopping-ads-from-shopify).

## Why the title matters

In Shopping ads and free listings, the title is most of the text a shopper reads next to your photo and price. Google's title page says keywords "help connect your product with a person's search", so the title also decides which searches your product can show for. A title like "The Everyday One" tells nobody what it is.

## Google's title rules

From Google Merchant Center Help, checked December 2026:

| Rule | What Google says |
| --- | --- |
| Length | 1 to 150 characters. Longer titles are cut off. |
| Visible part | "Users will usually notice only the first 70 or fewer characters of your title, depending on screen size." |
| Order | "Put the most important details first." |
| Match | Describe the product shown on your landing page. |
| Brand | Add it if it is a differentiating factor. |
| Variants | Add the distinguishing details of each variant, such as color or size, and send them in their own attributes too. |
| Not allowed | Promotional text, price, sale price, sale dates, shipping, your company's name, capital letters for emphasis, extra spaces, symbols and gimmicky characters. |

Google gives two pieces of length advice that look different. The title page says to "use all 150 characters". The Text too long page says Google only displays up to 70 characters in Shopping ads and free listings and strongly encourages 70 or fewer whenever possible. Read together: the first 70 characters must work alone, and anything after that is extra detail that may help matching but will often be cut off.

## Title examples from Google

Google's title page gives an example for several kinds of product:

| Kind of product | Google's example |
| --- | --- |
| Phone | Google Pixel 3 64 GB - Midnight Blue - unlocked |
| Clothing with variants | Sleeveless Polka Dot Skater Dress, Small, Black |
| Flavor or other unsupported variant | Organic dark chocolate, with the flavor in the title |
| Subscription | Google Chrome (1-year subscription) |
| Bundle | Camera - black + 18-55mm lens and charger |

The pattern behind them: what the product is, then the details that separate it from similar products, then the variant. Google also suggests product-area words that shoppers use, such as "maternity" for clothing or "waterproof" for mascara.

## Rewrite a Shopify title for Google

A worked example, not taken from a real store. A candle shop's product page is titled:

> Midnight Garden !! NEW !!

For Google, that title has three problems: it does not say what the product is, it has symbols, and "NEW" is promotional and in capitals. A Google version could be:

> Soy Wax Candle, Jasmine and Vetiver, 8 oz Amber Jar, Midnight Garden

The first 70 characters say what it is, the scent, size and jar. The product's name comes last, because only existing customers search for it. If your brand is well known and people search for it, put the brand first instead.

## Descriptions

From Google Merchant Center Help, checked December 2026:

- **Required** for every product, as plain text up to 5,000 characters.
- **Recommended length:** around 500 to 1,000 characters, with key details such as size, material, age range or special features in the first 160 to 500.
- **Describe only this product** and match the description on your landing page.
- **Leave out** promotional text such as free-shipping claims, capital letters for emphasis, links to your store, sales information, and details about competitors, other products or accessories.

Shopify's help center lists "Missing description" as one of the errors that stops a product syncing to Google, so every product needs at least a basic description.

## Short titles and variant group titles

Google has two optional title attributes worth knowing:

- **Short title.** Google says it is used for Demand Gen campaigns and visual formats in Performance Max, such as YouTube and Discover, and does not affect Search or Shopping listings. It allows 1 to 150 characters, recommends 5 to 65, and says under 40 works best.
- **Item group title.** For products sold in several variants, a shared title for the group, while each variant keeps its own title. All variants in a group must use the same one, and it should differ from the variant titles.

We could not confirm from Shopify's help pages whether the Google & YouTube channel lets you map these two fields, so check your channel mapping screen.

## AI-written titles

Google says all titles created with generative AI must be sent in the structured title attribute, with the source type set to trained_algorithmic_media. If you rewrite titles with an AI tool, check whether your Shopify channel can send structured title before you replace titles in bulk. If it cannot, write or edit the titles yourself.

## Send a Google-only title from Shopify

Your Shopify product title is also the title on your store, and you may not want the long, keyword-first version there. Shopify's channel mapping solves this.

From Shopify's help center, checked December 2026:

1. **Store the Google title in a metafield** on each product.
2. **Open channel mapping.** Go to Settings, then Sales channels, then Google & YouTube, then Channel mapping, and click Edit mappings.
3. **Click the existing source in the title field** and select your metafield from the drop-down menu.
4. **Preview a product** to check the value Google will receive.
5. **Click Save.**

Shopify's notes on mapping:

- **It applies to every product** published to that channel. You cannot set different mappings by category.
- **Empty metafields fall back** to the default source, so products without a Google title still sync with their normal title.
- **The preview shows what the channel receives,** not whether Google approves it.
- **Changes can take some time** to show on the channel.

To check a single product, open it in Shopify and click Google in its Sales channels section. Shopify's help center names "Excessive capitalization" as a common title error, fixed by changing the title from all capitals to sentence or title case.

## Common mistakes

- **Brand-speak titles.** A product name nobody searches for, with no product type.
- **The offer in the title.** "20% Off" or "Free Shipping" breaks Google's rules. Use the sale price and shipping attributes, and put offers in your ad images.
- **One title for every variant.** Each color or size should say which it is.
- **Copying ad headlines into the feed.** A good ad headline sells. A good feed title describes. They follow different rules.
- **Titles that do not match the page.** Google expects the title to describe the product on the landing page.

## Where AdRender fits

AdRender does not write feed titles or descriptions, and it does not edit your Merchant Center data. What it writes is ad copy: when you connect Shopify or scan your website, each product gets hooks, headlines and calls to action for ads, each with a performance score and a safety check.

That copy belongs in the parts of a Google campaign that are allowed to sell: the images and videos in your Performance Max asset group, and its headlines and descriptions. Your feed titles stay plain and descriptive, and your ad creative carries the offer.

1. **Connect your store.** In Brands & Campaigns, enter your store address and press Connect Shopify Store. Your catalog syncs on every plan, including Free.
2. **Pick templates** from 100M+ real ads already running, searchable by niche and platform, and press Use.
3. **Pick brand and product in the cockpit** and render in Feed Banner (1200 x 628), Square and Portrait for the asset group.
4. **Download** from the Ready tab or My Ads Library and upload the images to Google Ads yourself.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. No plan adds a watermark.

## Next step

Export your ten best sellers, rewrite each title so the first 70 characters say what it is and what sets it apart, and send them through a Google title metafield. Then render a fresh set of ad images for the same products. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-product-titles-for-google-shopping)

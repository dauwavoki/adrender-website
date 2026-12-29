---
title: "Retargeting ads for Shopify abandoned carts on Meta: audiences and what to show"
description: "Reach Shopify shoppers who added to cart but did not buy: Meta catalog ads or a Custom Audience, short windows, excluding buyers, and what each ad should show."
category: Shopify
slug: retargeting-ads-for-shopify-abandoned-carts
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 24
steps:
  - name: "Confirm AddToCart and Purchase events arrive"
    text: "Check in Meta Events Manager that both events come through once each, with product IDs that match your catalog."
  - name: "Build the audience"
    text: "Include people who added to cart in the last few days and exclude people who purchased, either as a catalog product audience or a website Custom Audience."
  - name: "Choose the ad type"
    text: "Use catalog ads to show the exact product left in the cart, and custom ads to answer the doubt that stopped the purchase."
  - name: "Match the message to the time since the cart"
    text: "Remind in the first days, reassure after that, and keep any offer for the end of the window."
  - name: "Watch frequency and refresh"
    text: "Retargeting audiences are small, so the same people see your ads often. Replace ads when results drop."
faq:
  - q: "What is the difference between abandoned cart ads and Shopify's abandoned checkout emails?"
    a: "Shopify's help center says abandoned checkout emails need the customer's email address and apply once a checkout has been left unfinished for more than ten minutes. Many people add to cart and leave before they ever enter an email. Meta retargeting reaches them through the pixel instead, so the two work together."
  - q: "How long should my abandoned cart audience window be?"
    a: "Keep it short to start. Meta's own developer examples for catalog retargeting use windows of a few days. Test a few days against a week or two and see which gives you buyers at a cost you accept."
  - q: "Should I exclude people who already bought?"
    a: "Yes. Meta's developer docs show product audiences that include product events and exclude Purchase, so buyers drop out instead of seeing an ad for something they own."
  - q: "Should every abandoned cart ad have a discount?"
    a: "No. Lead with the product and with reassurance such as delivery, returns or real reviews. If you add an offer, keep it for later in the window, so you are not paying a discount to people who would have bought anyway."
related:
  - /guides/meta-pixel-on-shopify
  - /guides/dynamic-product-ads-for-shopify
  - /guides/facebook-product-catalog-from-shopify
  - /guides/how-to-spot-ad-fatigue
  - /lp/shopify-ad-maker
  - /guides/mens-clothing-ad-examples
---

**To retarget Shopify shoppers who added to cart but did not buy, build a Meta audience that includes the AddToCart event from the last few days and excludes Purchase, then run two kinds of ads to it: catalog ads that show the exact product they left, and custom ads that answer the doubt that stopped them, such as delivery time, returns or whether it fits.** Keep the window short, change the message as the days pass, and refresh the ads often, because a small audience sees them many times.

This guide assumes your pixel and catalog already work. The [Meta pixel on Shopify guide](/guides/meta-pixel-on-shopify) covers the pixel and data sharing, and the [dynamic product ads guide](/guides/dynamic-product-ads-for-shopify) covers catalog ads, product sets and templates. Neither is repeated here.

## Who is in an abandoned cart audience

Someone who added a product to the cart was close to buying. Something stopped them: the shipping cost, a doubt about size, a price check elsewhere, or simply a phone call. Your retargeting ad has one job, which is to bring them back and deal with that reason.

Shopify already helps with part of this. Its help center says Shopify can send abandoned checkout emails, but only when the customer gave an email address and left the checkout unfinished for more than ten minutes. Shoppers who added to cart and left before checkout, or never typed an email, are out of reach by email. Meta's retargeting page says the pixel tracks what people added to their carts and that catalog ads can show people items they abandoned, so ads cover the gap.

## Before you start

- **Working events.** AddToCart and Purchase each arrive once in Meta Events Manager, with product IDs that match your catalog. The pixel guide covers how to check.
- **A synced catalog** if you want to show the exact product. The [Facebook catalog from Shopify guide](/guides/facebook-product-catalog-from-shopify) covers the setup.
- **Enough traffic.** Small stores may have only a handful of cart adders a week. That is fine, but expect a small audience and plan for high frequency.
- **Honest reassurance.** Your real delivery times, return policy and reviews you have permission to use.

## Two ways to build the audience

**1. A catalog product audience.** Meta's developer docs describe product audiences built from product events, with inclusion and exclusion rules tied to a product set. Their examples include people who viewed or added products and exclude people who purchased, with retention set in the rule. Meta's catalog retargeting example uses a window of a few days. You choose this audience in a Sales campaign that uses your catalog, and Meta shows each person the products they interacted with.

**2. A website Custom Audience.** Meta's developer docs for website Custom Audiences describe audiences built from pixel events, and say you can exclude another audience in Ads Manager. Make one audience of people who added to cart and another of purchasers, and exclude the purchasers. This works with any ad, not only catalog ads, so use it for your custom creative.

Many stores run both: catalog ads for the exact product, and custom ads to the same audience to handle objections.

## What the ad should show

Match the message to how long ago the cart was left.

| Time since cart | What to show | Example line |
| --- | --- | --- |
| First 1 to 3 days | The exact product, large and clear | "Still thinking it over? Your size is in stock." |
| Days 3 to 7 | The answer to the likely doubt | "Free returns for 30 days. Try it at home." |
| After a week | Proof and, if you choose, an offer | "4.8 stars from 2,100 reviews" or a real limited offer |

What tends to work in each ad:

- **The product they chose, not your whole range.** Catalog ads do this for you. In custom ads, use the product's own photo.
- **One reassurance per ad.** Delivery, returns, sizing, payment options or a real review. One clear answer beats a list of five.
- **A plain call to action.** "Complete your order" or "Back to your cart". The link should go to the product or cart, not your home page.
- **Real numbers only.** Review counts, ratings and delivery times must match what the store shows today.

### An offer for the last week

For the third row of the table: the exact jacket, a clear amount off and a code. It belongs to an example label we set up with our own logo.

```pair
id: MEN-3
template: /ad-packs/fashion/templates/men-3.webp | Man in a tweed jacket and tie by a doorway, with a script logo and 40% off
product: /ad-packs/fashion/products/jacket-front.webp | Navy and cream varsity jacket, front
output: /ad-packs/fashion/ads/men-3.webp | A man in the varsity jacket in a warm doorway, script logo, $50 off and a code
```

Use a code like this only if it really works at checkout, and only for people who did not come back without it.

## Common mistakes

- **Not excluding buyers.** People who just bought see "you left something behind", which wastes money and annoys customers.
- **A window that is too long.** Someone who added to cart two months ago is not an abandoned cart any more. Start short.
- **The same ad for weeks.** A small audience sees it many times, so results drop faster than in prospecting. The [ad fatigue guide](/guides/how-to-spot-ad-fatigue) shows what to watch.
- **A discount in every ad.** Shoppers learn that leaving the cart pays. Keep offers for the end of the window, if at all.
- **Counting the same purchase twice.** Duplicate Purchase events make retargeting look better than it is. The pixel guide covers removing old code.

## Make the custom retargeting ads in AdRender

Catalog ads use your product photos as they are. AdRender makes the custom ads that run next to them, product by product.

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs into the brand on every plan, including Free, with ad copy lines written for each product, each with a performance score and a safety check.
2. **Make a retargeting campaign.** In AdRender a campaign is one product, offer or season. Name it after the retargeting stage, such as "cart reminder".
3. **Find retargeting-style templates.** Open Templates and search 100M+ real running ads by keyword, niche and platform for reminder, reassurance and review layouts. Press Use on the ones that fit, image or video.
4. **Pick brand and product, and write the reassurance in a note.** For example: "show the product large, line: free returns for 30 days". Make one version per stage in the table above.
5. **Choose sizes and variations, then press Render.** Square (1080 x 1080), Portrait (1080 x 1350) and Story/Reel (1080 x 1920) cover Facebook and Instagram feeds, Stories and Reels. Set several variations so you have replacements ready.
6. **Download from My Ads Library** and add them as custom ads to your abandoned cart audience.

Because the whole catalog syncs, you can render reminder ads for your top products, not only the one you had time to design. Concurrent renders let several products render at once.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, up to 400 image ads or 33 video ads. Pro is $99 and Scale $299. The token cost is shown before you render, and there is no watermark on any plan.

## Next step

Check that AddToCart and Purchase arrive once each, build a short-window cart audience that excludes buyers, and launch one catalog ad and two custom reassurance ads to it. Compare them after a week and replace the weakest. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-retargeting-ads-for-shopify-abandoned-carts)

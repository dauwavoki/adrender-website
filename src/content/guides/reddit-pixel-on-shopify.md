---
title: "How to set up the Reddit Pixel on Shopify"
description: "Add the Reddit Pixel to Shopify with Reddit's own app: what it sets up, removing old pixel code, checking events, consent and catalog sync."
category: Shopify
slug: reddit-pixel-on-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 32
steps:
  - name: "Remove old Reddit Pixel code"
    text: "Find Reddit Pixel code pasted into your theme or sent by another app, so each visit and purchase is reported once."
  - name: "Install the Reddit Ads app"
    text: "Add Reddit's own Reddit Ads app from the Shopify App Store. It is free to install; Reddit bills ad spend separately."
  - name: "Connect your Reddit Ads account"
    text: "Sign in to Reddit from the app and connect the ad account you will advertise from, then turn on the pixel."
  - name: "Turn on catalog sync if you want product ads"
    text: "The app keeps product images, prices and stock up to date on Reddit for Dynamic Product Ads."
  - name: "Check the events"
    text: "Confirm the pixel shows as Connected under Settings, Customer events, then browse your store and place a test order to see each event once in Reddit Ads Manager."
faq:
  - q: "Is there an official Reddit app for Shopify?"
    a: "Yes. The Reddit Ads app on the Shopify App Store is made by Reddit and was launched on March 4, 2026. Trade press reported in May 2026 that Reddit opened the Shopify integration to all merchants globally."
  - q: "Does the Reddit Ads app need any code?"
    a: "No. The App Store listing describes a codeless Reddit Pixel setup. You connect your Reddit Ads account and the app adds the pixel."
  - q: "Does the Reddit Ads app also set up the Conversions API?"
    a: "The App Store listing we read in December 2026 mentions the pixel but not the Conversions API, and Reddit's help center did not load for us. Check the app's settings after you connect, and do not add a second Conversions API connection on top without checking how the two avoid counting the same event twice."
  - q: "Do I pay for the Reddit Ads app?"
    a: "The listing says it is free to install and that additional charges may apply. Reddit bills your ad spend, and the listing notes those charges may be billed by Reddit separately from your Shopify invoice."
related:
  - /guides/reddit-ad
  - /guides/meta-pixel-on-shopify
  - /guides/tiktok-pixel-on-shopify
  - /guides/snapchat-pixel-on-shopify
  - /guides/utm-parameters-for-meta-ads
  - /guides/native-style-static-ads
  - /guides/beauty-ad-pack
---

**To set up the Reddit Pixel on Shopify, install Reddit's own Reddit Ads app from the Shopify App Store, sign in with the Reddit Ads account you advertise from, and let the app add the pixel. Reddit's listing describes it as a codeless pixel setup that can also sync your catalog for Dynamic Product Ads. Remove any Reddit Pixel code pasted into your theme first, then confirm in Shopify and in Reddit Ads Manager that each visit, add to cart and purchase is reported once.** The app is free to install; you pay Reddit for the ads.

Once the pixel sends purchases, Reddit can measure and optimize for sales. The creative still decides whether people in a thread stop and click, so the [Reddit ad guide](/guides/reddit-ad) covers specs and what works in the feed. This guide covers the tracking.

## Why the Reddit Pixel matters

The Reddit Pixel reports what people do on your store after they see or click a Reddit ad: page visits, product views, adding to cart and purchases. Reddit uses those events to report results and to optimize delivery toward people likely to take the same action. Without them, you can only judge Reddit ads by clicks, and clicks from Reddit can look cheap or expensive without telling you whether anyone bought.

## Reddit's Shopify app

Reddit launched its own Shopify app in 2026. The Shopify App Store listing, checked December 2026, shows:

- **Developer:** Reddit.
- **Launched:** March 4, 2026.
- **Price:** free to install. The listing says additional charges may apply and that external charges may be billed by Reddit separately from your Shopify invoice. That is your ad spend.
- **Pixel:** a "simple, codeless Reddit Pixel" setup.
- **Catalog:** product images, prices and inventory kept up to date through Shopify catalog syncing.
- **Ad formats named on the listing:** Dynamic Product Ads, Collection Ads (marked beta) and quick campaign creation.
- **Targeting named on the listing:** audience segments, lookalike, custom, keyword and retargeting options.

Trade press coverage in May 2026, including MediaPost and Social Media Today, reported that Reddit began testing the integration in March 2026 and then opened it to all Shopify merchants globally.

The listing does not mention the Conversions API, and Reddit's business help center did not load when we checked. If you need server-side events, check the app's settings after you connect, or ask Reddit support, before adding anything else.

Other Reddit pixel apps on the App Store are made by third parties. Reddit's own app is the simplest place to start, because the same company runs the pixel, the catalog and the ads.

## Before you start

- **A Shopify login** that can install apps.
- **A Reddit Ads account** for the business, or be ready to create one.
- **A list of any old Reddit code.** Pixel code pasted into theme.liquid, code in a tag manager container, or another app that sends Reddit events.
- **Your privacy policy** at hand, since you are adding another ad platform that receives visitor data.

## Remove old pixel code first

If two sources send the same purchase, Reddit may count it twice and your results look better than they are. Before installing Reddit's app:

1. **Check your theme.** In Shopify admin, go to Online Store, then Themes, open the menu next to Customize and choose Edit code. In theme.liquid, look for a script that mentions rdt or Reddit Pixel. If a developer added it, ask them to remove it, or delete only that block.
2. **Check your tag manager.** If you load tags through Google Tag Manager or a similar tool, pause the Reddit tags there.
3. **Check other apps.** Turn off Reddit tracking in any third-party pixel app once Reddit's app is working.
4. **Check Customer events.** In Shopify admin, go to Settings, then Customer events. Shopify's help center says pixels added by apps and sales channels are listed there. You cannot delete an app pixel from that page; you remove it by uninstalling the app or in the app's own settings.

## Install the app and connect the pixel

Reddit's help center did not load when we checked, so these steps follow the App Store listing. Labels inside the app may differ slightly.

1. **Open the Reddit Ads listing** in the Shopify App Store and install it.
2. **Review the permissions.** The listing says the app reads customer contact details, browsing data, products, store analytics, web pixels and your Markets settings. Approve them if you agree.
3. **Sign in to Reddit** and connect the Reddit Ads account you advertise from.
4. **Turn on the Reddit Pixel** in the app. If your ad account already has a pixel, use that one so past data stays together.
5. **Turn on catalog sync** if you want Dynamic Product Ads or Collection Ads.

Then go to Settings, then Customer events in Shopify. The Reddit pixel should show with a Connected status. Shopify's help center says the data access details only show when the status is Connected.

## Check that events arrive

Do this before you spend:

1. **Browse your store as a shopper,** ideally in a fresh browser window: open a product page, add the product to the cart and start checkout.
2. **Open the pixel's event activity in Reddit Ads Manager** and check that each action appears, once each. New events can take a little while to show.
3. **Place a test order,** or watch the next real one, and check that one purchase is recorded with the right order value.
4. **Check the value and currency.** A purchase with a value of zero, or in the wrong currency, will throw off your return on ad spend.

If an event appears twice, look again for old code or a second app. If nothing appears, check your consent settings below before anything else.

## Consent and privacy

Shopify's help center says app pixels follow your store's privacy settings. If a customer has not consented to tracking, events can be limited. If you use a third-party consent tool, it must sync consent to Shopify, or pixels may not fire even after a customer agrees. Expect fewer tracked events from regions where consent is required, and keep your privacy policy up to date. This is general information, not legal advice.

## After the pixel: audiences and product ads

With the pixel sending events, two things open up:

- **Retargeting.** The listing names retargeting among the app's targeting options, so you can reach people who visited or added to cart. Keep the creative different from your first-touch ads: proof, reviews and answers to doubts work better than a first introduction.
- **Product ads.** With the catalog synced, Dynamic Product Ads can show the products people looked at. These use your product photos as they are, so pair them with custom ads that explain why the product is worth it.

Tag every Reddit ad link with UTM parameters too, so you can compare Reddit's reported results with what Shopify and your analytics show. The [UTM parameters guide](/guides/utm-parameters-for-meta-ads) shows the setup; the same idea works on Reddit.

## Make Reddit ads in AdRender

Reddit ads sit inside community threads, so the ones that look like a useful post usually do better than ones that look like a banner. AdRender makes the creative; it does not install pixels, run campaigns or publish ads.

This one could be a photo from somebody's kitchen. The template is a real ad that looks like a phone photo, and the boxes on the right belong to an example brand we set up with our own logo.

```pair
id: BPK-1
template: /ad-packs/beauty/templates/bpk-1.webp | Phone photo of a pyramid of colorful boxes on a kitchen counter with plants, two captions like in a Story
product: /ad-packs/beauty/products/serum.webp | Violet to magenta glass serum bottle with a gold collar and a white dropper
product: /ad-packs/beauty/products/mist.webp | Orange to coral glass hair mist bottle with a gold spray head
product: /ad-packs/beauty/products/stick.webp | Magenta color stick in a twisted case with a gold ring
product: /ad-packs/beauty/products/perfume.webp | Triangle perfume bottle, orange to red, with a gold cap that looks like melting metal
product: /ad-packs/beauty/products/mascara.webp | Open mascara with a twisted violet and magenta tube and a gold cap
product: /ad-packs/beauty/products/wash.webp | Marbled violet, magenta and orange body wash bottle with a white pump
output: /ad-packs/beauty/ads/bpk-1.webp | Phone-style photo of a pyramid of colorful AdRender boxes with the products lined up in front, "Full restock. 30% OFF."
```

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free, and AdRender writes ad copy lines for each product.
2. **Find templates.** Open Templates and search 100M+ real running ads by niche and platform. Plain, native-looking layouts often suit Reddit. The [native-style static ads guide](/guides/native-style-static-ads) covers that look.
3. **Pick brand and product in the cockpit.** With Clone you do not need a prompt. Add a note if you want a specific line or offer.
4. **Choose sizes.** Square (1080 x 1080) and Portrait (1080 x 1350) suit mobile, and Landscape (1200 x 675) gives a 16:9 version. AdRender's 11 static sizes do not include 4:3, so use 16:9 when you want one landscape file. Video follows the reference clip's aspect ratio and length.
5. **Download from the Ready tab or My Ads Library** and upload the ads in Reddit Ads Manager.

## What it costs in AdRender

The token cost shows before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49, Pro $99 and Scale $299. There is no watermark on any plan.

## Next step

Remove old Reddit code, install Reddit's app, and confirm one purchase per order with the right value. Then render four image ads from different templates for one product and let the pixel show which one brings buyers, not just clicks. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-reddit-pixel-on-shopify)

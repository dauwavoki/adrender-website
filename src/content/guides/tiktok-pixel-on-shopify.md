---
title: "How to set up the TikTok pixel on Shopify"
description: "Install the TikTok app on Shopify, connect your accounts, pick a data-sharing level with the Events API, set up the pixel and check that events arrive."
category: Shopify
slug: tiktok-pixel-on-shopify
date: 2026-12-11
checked: December 2026
review: false
batch: 3
order: 24
steps:
  - name: "Add the TikTok app to Shopify"
    text: "In Settings, open Sales channels, go to the Shopify App Store, search for TikTok and add the channel."
  - name: "Connect your TikTok accounts"
    text: "Open TikTok under Sales channels and connect or create your TikTok for Business account, Business Center and TikTok Ads Manager account."
  - name: "Choose a data-sharing level"
    text: "Pick Standard, Enhanced or Maximum. Enhanced and Maximum add the Events API and Advanced Matching to the pixel."
  - name: "Create or select the pixel"
    text: "Click Create Pixel or pick an existing one, click Set Up, enter your business location and click Confirm."
  - name: "Check the events"
    text: "Use TikTok Pixel Helper, Test Events and the Diagnostics tab in Events Manager to confirm events come through once."
faq:
  - q: "Do I need to paste TikTok pixel code into my Shopify theme?"
    a: "No. The TikTok app on Shopify creates or connects the pixel for you when you choose a data-sharing level. If you pasted pixel code into your theme before, check with Test Events that each action is not reported twice."
  - q: "What is the difference between Standard, Enhanced and Maximum?"
    a: "TikTok's help center says Standard uses the pixel only, which browser ad blockers can stop. Enhanced adds the Events API and Advanced Matching. Maximum adds Shopify APIs and In-App Shopify Checkout, which TikTok says is in beta and not open to all advertisers, as of December 2026."
  - q: "What happens to my ads if I disconnect the pixel?"
    a: "TikTok's FAQ says ads made through the TikTok app on Shopify keep running, but you cannot make new ones until you reconnect or create a pixel."
  - q: "Does the TikTok app sync my products too?"
    a: "Yes. TikTok's setup guide says catalog setup starts after you connect your Business Center. You can check product status under Settings, then Product Catalog, in the TikTok app on Shopify."
related:
  - /guides/tiktok-video-ad
  - /guides/meta-pixel-on-shopify
  - /lp/tiktok-ad-maker
  - /solutions/tiktok-ad-maker
---

**To set up the TikTok pixel on Shopify, add the TikTok app from the Shopify App Store, open it under Sales channels, connect your TikTok for Business account, Business Center and Ads Manager account, choose a data-sharing level, then click Create Pixel or pick an existing one and confirm. Check the events with TikTok Pixel Helper and Test Events before you spend.** Once purchases come through, TikTok can optimize for sales, and the next limit is the videos you give it. AdRender handles that part from a different starting point: you pick a TikTok ad that is already running, from 100M+ real ads you can search by niche and platform, and AdRender remakes it with your brand and product.

## Why the pixel matters

The TikTok pixel reports what people do on your store after they see an ad: viewing products, adding to cart and buying. TikTok uses those events to measure results and to find more people likely to buy. Without them, you can only judge ads by clicks.

TikTok's help center describes the Events API as a server-to-server connection that shares the same kind of events from your side. It recommends using it with the pixel, because connection problems and browser differences can make the pixel alone miss conversions.

## Before you start

- **A Shopify admin login** with access to apps and sales channels. TikTok notes you also need store admin access to unlink the app later.
- **A TikTok for Business account**, or be ready to make one during setup.
- **A Business Center**, which TikTok uses to hold the pixel, catalog, permissions and payments. You can create it in the flow.
- **Marketing settings filled in.** TikTok's setup guide says some features, such as Conversion Ads, are not available without them.
- **A list of any old TikTok code**, such as pixel code pasted into your theme or added by another app.

## Install the TikTok app and set up the pixel

**Add the app.** Shopify's help center gives the route: in Shopify admin, go to Settings, then Sales channels, click Shopify App Store, search for TikTok and click Add channel. Shopify's page then continues with TikTok Shop setup, which is about selling inside TikTok. TikTok's own setup guide covers the ads and pixel side, below.

**Then follow TikTok's setup guide, checked December 2026:**

1. **Open the app.** In Shopify admin, click TikTok under Sales channels.
2. **Connect your accounts.** Connect or create your TikTok for Business account, your Business Center and your TikTok Ads Manager account.
3. **Choose a data-sharing level**: Standard, Enhanced or Maximum. See the table below.
4. **Set up the pixel.** Click Create Pixel to make and install a new pixel, or choose an existing one from the drop-down.
5. **Add company details.** Click Set Up and enter your business location in the Company Information section.
6. **Click Confirm.**

## Standard, Enhanced or Maximum

From TikTok's help center, as of December 2026:

| Level | What it uses | Notes |
| --- | --- | --- |
| Standard | The TikTok pixel | Browser ad blockers can stop it collecting data |
| Enhanced | The pixel, Events API and Advanced Matching | Advanced Matching links details such as email and phone to actions on your store |
| Maximum | Everything in Enhanced, plus Shopify APIs and In-App Shopify Checkout | TikTok says In-App Shopify Checkout is in beta and not open to all advertisers |

Enhanced and Maximum share more customer information with TikTok. Choose the level that fits your privacy policy and the laws where your customers live, and keep your privacy policy up to date.

## Avoid counting events twice

TikTok recommends using the pixel and Events API together with event deduplication, so one purchase is not counted as two. The app sets up its own connection. The risk comes from extra code: a pixel pasted into your theme earlier, or another app that also sends TikTok events. If you find one, turn it off once the app is working, then test again.

## Check that events arrive

TikTok's help center names three ways to check, checked December 2026:

1. **TikTok Pixel Helper.** Install the Chrome extension and open your store. It shows whether the pixel fires and flags errors.
2. **Test Events.** In Events Manager, use Test Events, then browse your store: view a product, add it to the cart and start checkout. Each action should appear once.
3. **Diagnostics.** The Diagnostics tab in Events Manager lists problems with your web setup and how to fix them.

Place a test order if you can, or watch for the next real one, and confirm one purchase per order.

## Products and the catalog

After you connect your Business Center, TikTok's guide says catalog setup starts on its own. TikTok makes a marketing catalog from your store's primary market, owned by your Business Center. To see which products are approved, pending or disapproved, open the TikTok app on Shopify and go to Settings, then Product Catalog.

## Make TikTok ads in AdRender

With events flowing, TikTok needs several video ads to compare, and they should look like TikTok, not like a TV spot. The [TikTok video ad guide](/guides/tiktok-video-ad) covers specs and structure. To make them:

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free.
2. **Find TikTok templates.** Open Templates and search real running ads by niche and platform. Press Use on 9:16 video ads with a hook you like.
3. **Pick brand and product in the cockpit.** Use + to add product photos or clips as references.
4. **Add a note if you want a different hook or offer,** or press Improve prompt. No script is needed.
5. **Press Render.** The video matches the reference clip's aspect ratio and length, up to 45 seconds, so a 9:16 reference gives a 9:16 video.
6. **Download from the Ready tab or My Ads Library** and upload the videos to TikTok Ads Manager.

The Clone skill remakes a winning video for your brand, and Playground starts from your own idea when you do not want a template.

## What it costs in AdRender

Video is priced per second, and the token cost shows before you render. Solo is $19 a month for 150 tokens, up to 12 video ads. Growth at $49 covers up to 33, Pro at $99 up to 83 and Scale at $299 up to 291. The Free plan has 12 tokens a month with no card. There is no watermark on any plan.

## Next step

Install the TikTok app, choose Enhanced or Maximum if your privacy policy allows it, and confirm one purchase per order in Test Events. Then render three 9:16 video ads for your best seller and let the pixel compare them. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-tiktok-pixel-on-shopify)

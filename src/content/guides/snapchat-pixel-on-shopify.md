---
title: "How to set up the Snap Pixel on Shopify"
description: "Add the Snap Pixel and Conversions API with Snap's Shopify app, remove old pixel code, and check events with Pixel Helper and Test Events."
category: Shopify
slug: snapchat-pixel-on-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 31
steps:
  - name: "Remove old Snap Pixel code"
    text: "Look for Snap Pixel code pasted into your theme and for other apps that send Snapchat events, so the same purchase is not reported twice."
  - name: "Install the Snapchat Ads app"
    text: "Add Snap's Snapchat Ads app from the Shopify App Store. It is free to install; Snap bills ad spend."
  - name: "Connect your Snapchat ad account and pixel"
    text: "Follow the app's steps to connect your Snapchat business account and ad account and install the Snap Pixel. Snap says the Conversions API is added automatically this way."
  - name: "Check the events"
    text: "Use the Snap Pixel Helper Chrome extension and the Test Events tool in Events Manager, then check the Event Quality Score."
  - name: "Confirm one purchase per order"
    text: "Place a test order or watch the next real one and make sure it shows once, not twice."
faq:
  - q: "Is the Snap Pixel free?"
    a: "Yes. Snap's Snap Pixel page says the pixel is free. The Snapchat Ads app on the Shopify App Store is free to install, and you pay Snap for the ads you run."
  - q: "Do I need to set up the Snapchat Conversions API separately on Shopify?"
    a: "Not if you use Snap's app. Snap's Snap Pixel page says that if you install the pixel with the Snapchat Ads App for Shopify, the Conversions API is installed automatically."
  - q: "Why would a purchase show up twice?"
    a: "Usually because two things send it: the app and old code in your theme, or the app and another pixel app. Snap's developer docs say pixel and Conversions API events are matched by a shared ID within 48 hours, but that only works when both come from one setup."
  - q: "Can I remove the Snap Pixel from Shopify's Customer events page?"
    a: "No. Shopify's help center says you cannot disconnect or delete an app pixel from that page. You remove it by uninstalling the app, or in the app's own settings if it offers that."
  - q: "What is the Event Quality Score?"
    a: "A rating in Snapchat Ads Manager of how well your event data matches Snapchat accounts. Snap lists Good, Okay, Poor and N/A, where N/A means no data has been shared for that event yet."
related:
  - /guides/snapchat-ad
  - /guides/tiktok-pixel-on-shopify
  - /guides/meta-pixel-on-shopify
  - /guides/pinterest-tag-on-shopify
  - /guides/vertical-video-safe-zones
  - /guides/shopify-audiences
  - /guides/fashion-ad-pack
---

**To set up the Snap Pixel on Shopify, install Snap's own Snapchat Ads app from the Shopify App Store, connect your Snapchat business and ad account, and let the app install the pixel. Snap says that when you install the pixel this way, the Conversions API is installed automatically. Then check events with the Snap Pixel Helper Chrome extension and the Test Events tool in Events Manager, and confirm each order is counted once.** Remove any Snap Pixel code pasted into your theme first, or purchases can be reported twice.

Once events flow, Snapchat can optimize for purchases. What it shows people is still up to you, and on Snapchat that means full-screen vertical ads. The [Snapchat ad guide](/guides/snapchat-ad) covers specs; this guide covers the tracking.

## What the pixel and Conversions API do

Snap describes the Snap Pixel as a piece of JavaScript that tracks what people do on your site after they see or click your ads, such as page visits, adding to cart and purchases. Snapchat uses those events to report results and to find more people likely to buy.

The pixel runs in the shopper's browser, so it can miss events. Snap describes the Conversions API (CAPI) as a server-to-server connection that sends conversion events directly to Snapchat and can capture events the pixel misses. Snap recommends using both together.

On Shopify you do not have to build either by hand. Snap's Snap Pixel page, checked December 2026, says:

- **Install the Snapchat Ads App on Shopify**, which enables pixel installation in a couple of clicks.
- **If you install the pixel with the Snapchat Ads App for Shopify, CAPI is installed automatically.**

Snap also notes that the pixel cannot send certain sensitive data, such as health-related data.

## What the Snapchat Ads app is

The Shopify App Store listing, checked December 2026, shows:

- **Developer:** Snap.
- **Price:** free to install. Additional charges may apply, which means the ads you buy from Snap.
- **What it does:** installs the Snap Pixel, syncs your product catalog for dynamic ads, and helps you launch and manage campaigns.
- **Store data it asks for:** customer details, orders (including 60 days of order history), products, tracking and web pixels, and Online Store script tags, among others. Read the permissions screen before you approve.

There are other Snapchat pixel apps on the App Store made by third parties. Snap's own app is the one Snap's page points to and the one that adds CAPI automatically, so start there unless you have a reason not to.

## Before you start

- **A Shopify login** that can install apps.
- **A Snapchat business account and ad account.** If you use Shopify's Autopilot to run Snapchat campaigns, Shopify's help center lists a few more account requirements, including a verified email, a funding source and a store currency Snapchat supports (AUD, CAD, DKK, EUR, GBP, NOK, SEK or USD) that matches your ad account.
- **A list of any old Snap code.** Pixel code pasted into theme.liquid, code in old checkout scripts, a tag manager container, or another app that sends Snapchat events.

## Remove old pixel code first

Two sources sending the same purchase is the most common tracking problem. Before installing Snap's app:

1. **Check your theme.** In Shopify admin, go to Online Store, then Themes, open the menu next to Customize and choose Edit code. In theme.liquid, look for a script that mentions snaptr or Snap Pixel. If a developer added it, ask them to remove it, or delete only that block.
2. **Check other apps.** Look for apps that list Snapchat tracking among their features and turn their Snapchat events off once Snap's app is working.
3. **Check Customer events.** In Shopify admin, go to Settings, then Customer events. Shopify's help center says pixels added by apps and sales channels are listed there. You cannot delete an app pixel from that page; you remove it by uninstalling the app or in that app's settings.

## Install the app and the pixel

Snap's Shopify help article did not load when we checked, so the steps below follow the App Store listing and Snap's pixel page. Labels inside the app may differ slightly.

1. **Open the Snapchat Ads app listing** in the Shopify App Store and click to install it.
2. **Review the permissions** and approve them if you agree.
3. **Log in to Snapchat** with the business account that owns your ad account.
4. **Choose your ad account,** or create one if you do not have it yet.
5. **Install the Snap Pixel** from the app. Choose an existing pixel if your ad account has one, so your past data stays together.
6. **Turn on catalog sync** if you plan to run dynamic product ads. The listing says the app syncs your product catalog for dynamic ads.

When the app is done, go back to Settings, then Customer events in Shopify. The Snapchat pixel should show there with a Connected status. Shopify's help center says the data access details are only shown when the status is Connected.

## Check that events arrive

Snap's "Test signal health" page, checked December 2026, names three checks:

1. **Snap Pixel Helper.** A Chrome extension from Snap. Install it, open your store, and it shows whether the pixel fires and flags errors. Snap notes it can view network requests, which is how it reads the events.
2. **Test Events in Events Manager.** In Snapchat Ads Manager, open Events Manager and use the Test Events tool. Then browse your store: view a product, add it to the cart and start checkout. Each action should appear once.
3. **Event Quality Score (EQS).** Snap rates how well your data matches Snapchat accounts.

| EQS label | What Snap says it means |
| --- | --- |
| Good ("You are Signals Ready!") | Your data matches well to Snapchat accounts |
| Okay | Your data matches somewhat well |
| Poor | Your data is not matching effectively |
| N/A | No data shared for the event yet, or the score is not ready |

Snap also advises getting your signals working before you increase ad spend. A new pixel with no traffic will read N/A, so give it a few real visits before you worry.

## How double counting is avoided

Snap's developer docs explain how a pixel event and a Conversions API event for the same action are matched, checked December 2026:

- **The main match** is a shared ID: the pixel's client_dedup_id must equal the Conversions API's event_id, for the same pixel.
- **For purchases**, the pixel's transaction_id and the API's order_id are a fallback match.
- **The window is 48 hours** from when Snap receives the first event.

You do not set these yourself when Snap's app handles both sides. The risk is a second source, such as old theme code or another app, that sends the same purchase without the shared ID. Snap's docs also note that purchases sent days later can be counted as a second conversion.

Place a test order if you can, or watch the next real one, and confirm one purchase per order in Ads Manager.

## Consent and privacy

Shopify's help center says app pixels follow your store's privacy settings. If a customer has not consented to tracking, events can be limited. If you use a third-party consent tool, it must sync consent to Shopify, or pixels may not fire even after a customer agrees. Keep your privacy policy up to date. This is general information, not legal advice.

## Make Snapchat ads in AdRender

With events flowing, Snapchat needs full-screen vertical ads that look like Snaps, not like a banner. AdRender makes the creative; it does not install pixels or publish ads.

Three finished ads in 9:16. The products belong to an example brand we set up with our own logo.

```adset
ad: /ad-packs/fashion/sizes/story-gown.webp | A woman in the cobalt gown on a sand-colored wall, "Made To Turn Heads" across the middle, full 9:16 height
ad: /ad-packs/fashion/sizes/story-tee.webp | A man running in the washed black tee under a dark blue sky, "Labor Day sale, 40% off" above him, full 9:16 height
ad: /ad-packs/fashion/sizes/story-sneaker.webp | A woman in violet in front of a huge moon wearing the sneakers, "Orbit, $129" beside her, full 9:16 height
caption: One picture and one line each, with the product large enough to see on a phone.
```

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free.
2. **Find vertical templates.** Open Templates and search 100M+ real running ads by niche and platform, then press Use on 9:16 image or video ads with a hook you like.
3. **Pick brand and product in the cockpit.** With Clone you do not need a prompt. Add a note if you want a different hook or offer.
4. **Choose Story/Reel (1080 x 1920)** for images. For video, the result matches the reference clip's aspect ratio, so a 9:16 reference gives a 9:16 video, up to 45 seconds on Pro quality in Saver mode.
5. **Keep key text away from the edges.** Snapchat shows the brand name, headline and call to action over your creative, so keep the product and main text in the middle. The [vertical video safe zones guide](/guides/vertical-video-safe-zones) covers safe areas for vertical ads.
6. **Download from the Ready tab or My Ads Library** and upload the ads in Snapchat Ads Manager.

Clone and Playground renders do not keep the reference ad's music, so add sound in Snapchat Ads Manager or your editor if you want it.

## What it costs in AdRender

Video is priced per second and the token cost shows before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49, Pro $99 and Scale $299. There is no watermark on any plan.

## Next step

Remove old Snap code, install Snap's Snapchat Ads app, and confirm with the Pixel Helper and Test Events that one purchase shows per order. Then render three 9:16 ads for your best seller and let the pixel compare them. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-snapchat-pixel-on-shopify)

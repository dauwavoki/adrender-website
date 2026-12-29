---
title: "How to set up the Meta Conversions API on Shopify"
description: "Turn on the Meta Conversions API in Shopify through the Facebook & Instagram app's data sharing settings, avoid double-counted events and check event quality."
category: Shopify
slug: meta-conversions-api-on-shopify
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 27
steps:
  - name: "Open Data sharing settings"
    text: "In Shopify admin, go to Sales channels, then Facebook & Instagram, then Settings, then Data sharing settings."
  - name: "Turn on customer data sharing"
    text: "Switch it on in the Customer data sharing section, then choose Enhanced or Maximum, which both use the Conversions API."
  - name: "Connect the pixel"
    text: "If no Meta pixel is connected, click Connect on the pixel you want to use, then save."
  - name: "Remove other Meta tracking"
    text: "Turn off Meta events sent by other apps or code in your theme, so each purchase is reported once."
  - name: "Check events and match quality"
    text: "Use the Test Events tool in Events Manager, place a test order and watch the Event Match Quality score."
faq:
  - q: "Do I need a developer to use the Conversions API on Shopify?"
    a: "Not if you use the Facebook & Instagram app. Shopify's help center says the Enhanced and Maximum data-sharing levels use the Conversions API together with the Meta pixel, and you turn them on in the app's settings."
  - q: "Which events does Shopify send through the Conversions API?"
    a: "Shopify's help center names the purchase event as the one sent from Shopify's servers to Meta's servers at the Enhanced level. The pixel tracks PageView, ViewContent, Search, AddToCart, InitiateCheckout, AddPaymentInfo and Purchase."
  - q: "Will the pixel and the Conversions API count the same purchase twice?"
    a: "Meta's developer documentation says events sent from both sources are merged when they share the same event name and event ID within 48 hours. Double counting usually comes from extra code or another app sending its own Meta events."
  - q: "What is Event Match Quality?"
    a: "A score out of 10 in Events Manager, currently for web events, that shows how well the customer details you send let Meta match events to people. Meta's documentation says only matched events can be used for attribution and delivery."
related:
  - /guides/meta-pixel-on-shopify
  - /guides/utm-parameters-for-meta-ads
  - /guides/facebook-product-catalog-from-shopify
  - /lp/meta-ads-maker
  - /guides/mens-grooming-ad-examples
---

**On Shopify, you turn on the Meta Conversions API in the Facebook & Instagram app: go to Sales channels, then Facebook & Instagram, then Settings, then Data sharing settings, switch on customer data sharing, and choose Enhanced or Maximum. Both levels send events from Shopify's servers to Meta's alongside the pixel. Then turn off any other Meta tracking and check the events in Events Manager.** No code is needed. Better data helps Meta judge your ads on sales rather than clicks, which matters most when you are comparing several creatives. That is where AdRender comes in: you render several versions of an ad from real ads already running in your niche, picked from 100M+ ads searchable by niche and platform, and let the purchase data decide.

The [Meta pixel on Shopify guide](/guides/meta-pixel-on-shopify) covers installing the channel, connecting the pixel and removing old pixel code. This guide picks up from there and covers the server side.

## What the Conversions API does

The Meta pixel runs in the shopper's browser. Ad blockers, browser settings and slow pages can stop it from reporting a visit or a purchase. The Conversions API sends events from a server instead.

Shopify's help center, checked December 2026, describes it like this:

| Level | What it uses | What it shares |
| --- | --- | --- |
| Standard | The Meta pixel only | Browsing behavior; ad blockers can stop it |
| Enhanced | The Conversions API and the pixel | The purchase event goes from Shopify's servers to Meta's, plus name, location, email, phone and browsing behavior |
| Maximum | The Conversions API, the pixel and Meta's latest advertising technology | The same customer information as Enhanced |

Meta's developer documentation recommends running the Conversions API alongside the pixel, sending the same events through both, so the server catches what the browser misses. Shopify adds that the privacy settings you see can differ depending on when you installed the app.

## Before you start

- **The Facebook & Instagram app installed** and connected to your business portfolio, ad account and pixel.
- **Access to Events Manager** for that pixel.
- **An up-to-date privacy policy.** Enhanced and Maximum share more customer data with Meta. Shopify says data sharing is your choice and that you are responsible for making sure customers understand how their data is used. Check the rules where your customers live.
- **A list of other Meta tracking** in your store: apps, theme code or a custom pixel.

## Turn on the Conversions API

From Shopify's help center, checked December 2026:

1. **In Shopify admin, go to Sales channels, then Facebook & Instagram.**
2. **Click Settings, then Data sharing settings.**
3. **In the Customer data sharing section, turn on customer data sharing.**
4. **In the Choose level section, select Enhanced or Maximum.** Standard does not use the Conversions API.
5. **If no pixel is connected, click Connect** on the pixel you want to use.
6. **Save.**

You can also set the level while setting up a Facebook Shop or Instagram Shopping in the app.

## Avoid counting purchases twice

Meta's developer documentation explains how it merges the same event from two sources: if the browser event and the server event have the same event name and the same event ID, and arrive within 48 hours of each other, Meta keeps one. Shopify's help page does not describe how the app handles this, so the part you control is making sure the app is the only thing sending Meta events.

Double counting usually comes from something else sending Meta events too:

- **Pixel code left in theme.liquid** from an earlier manual install.
- **A pixel added through Online Store preferences** that Shopify has since turned into a custom pixel. Shopify's help center says to disconnect or delete it under Customer events.
- **Another app** that offers Meta tracking or its own server-side events.

Go to Settings, then Customer events in Shopify admin to see the pixels on your store. Shopify says app pixels are set by the app and are removed by uninstalling the app or channel that added them. Turn off any extra Meta tracking, then test again.

## Check events and match quality

Meta's developer documentation, checked December 2026, recommends two checks:

1. **Test Events.** In Events Manager, open the Test Events tool, then browse your store, add to cart and place a test order. Meta suggests using your own real contact details in test events, because events that cannot be matched may be dropped. Each action should show once, not twice.
2. **Event Match Quality.** Events Manager scores how well your events can be matched to Meta accounts, out of 10, currently for web events. Meta says only matched events can be used for attribution and ad delivery, and that customer details such as email, phone, name and IP address raise the score. Enhanced and Maximum send those details for you.

Give it a day of real traffic before you judge the score.

## Consent

Shopify's help center says app pixels can be limited by your consent settings, including cookie banner choices, and that server pixels are subject to those settings too. If you use a third-party consent tool, it must pass consent to Shopify through the Customer Privacy API, or pixels may not fire. In regions where your cookie banner is on, expect fewer events than orders. That is how consent is meant to work, not a broken setup.

## Common mistakes

- **Choosing Standard and expecting server events.** Only Enhanced and Maximum use the Conversions API.
- **Running a second Meta app "for better tracking".** Two sources without shared event IDs inflate purchases and mislead Meta's optimization.
- **Comparing Meta's purchase count to Shopify's order count and expecting a match.** Consent choices, attribution windows and returns all make them differ. The [UTM guide](/guides/utm-parameters-for-meta-ads) shows how to read Meta traffic in Shopify and GA4.

## Give the data something to compare

Once purchases reach Meta reliably, the data is only as useful as the ads you test. In AdRender:

Three different angles for one trimmer, which belongs to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/gro-2.webp | A man in burnt orange reaching across a checkered floor behind a giant trimmer, "Sorry old razor", signed AdRender
ad: /ad-packs/beauty/ads/gro-4.webp | The trimmer at a man's cheek, very close, orange light ring glowing, "Friday prices before Friday" and $69 on a glass panel
ad: /ad-packs/beauty/ads/gro-5.webp | The trimmer and four combs on a black tray next to a dark sink, "One trimmer. Six heads." on burnt orange
caption: A joke, a close-up and a clean bathroom.
```

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. This works on every plan, including Free.
2. **Find templates.** Open Templates and search 100M+ real running ads by niche and platform. Press Use on several with different angles.
3. **Pick brand and product in the cockpit,** choose sizes such as Portrait and Story/Reel in Settings, set variations and press Render. Renders run side by side, up to 10 at once on Free and more on paid plans.
4. **Download from My Ads Library** and run the versions in one ad set, so purchases decide the winner.

## What it costs in AdRender

The token cost shows before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, up to 400 image ads or 33 video ads. Pro is $99 and Scale $299. No plan adds a watermark.

## Next step

Open Data sharing settings, choose Enhanced or Maximum if your privacy policy allows it, remove any extra Meta tracking, and place one test order while the Test Events tool is open. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-meta-conversions-api-on-shopify)

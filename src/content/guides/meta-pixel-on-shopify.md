---
title: "How to set up the Meta pixel on Shopify"
description: "Connect the Meta pixel through Shopify's Facebook & Instagram channel, choose a data-sharing level, remove old pixel code so events are not counted twice, and check that purchases come through."
category: Ad ops and testing
slug: meta-pixel-on-shopify
date: 2026-12-11
checked: December 2026
review: false
batch: 2
order: 15
steps:
  - name: "Install the Facebook & Instagram channel"
    text: "Add Meta's Facebook & Instagram app to Shopify and connect your business assets."
  - name: "Open Data sharing settings"
    text: "Go to Sales channels, then Facebook & Instagram, then Settings, then Data sharing settings."
  - name: "Turn on customer data sharing and pick a level"
    text: "Choose Standard, Enhanced or Maximum, then connect your pixel or create one."
  - name: "Remove old pixel code"
    text: "Delete any pixel code pasted into theme.liquid or Online Store preferences, so events are not counted twice."
  - name: "Check the events"
    text: "Place a test order and check that Purchase and the other standard events arrive in Meta Events Manager."
faq:
  - q: "Do I need to add pixel code to my Shopify theme?"
    a: "No. Shopify's help center recommends connecting the pixel through the Facebook & Instagram sales channel. If you have old code in theme.liquid or Online Store preferences, remove it to avoid duplicate events."
  - q: "What is the difference between Standard, Enhanced and Maximum?"
    a: "Standard uses the pixel in the browser, which ad blockers can block. Enhanced adds the Conversions API, which sends the purchase event from server to server and shares more customer information. Maximum uses the Conversions API and the pixel together."
  - q: "Which events does Shopify send to Meta?"
    a: "Shopify lists PageView, ViewContent, Search, AddToCart, InitiateCheckout, AddPaymentInfo and Purchase as events it tracks automatically."
  - q: "Do I need to update my privacy policy?"
    a: "Shopify reminds merchants to keep their privacy policy up to date when they share customer data with Meta. Check the rules that apply where your customers live."
related:
  - /lp/shopify-ad-maker
  - /lp/meta-ads-maker
  - /blog/adrender-shopify-app
  - /guides/shoe-ad-examples
---

**To set up the Meta pixel on Shopify, install the Facebook & Instagram sales channel, go to Settings, then Data sharing settings, turn on customer data sharing, choose Standard, Enhanced or Maximum, and connect your pixel. Then remove any old pixel code from your theme so purchases are not counted twice.** Shopify then sends the standard shopping events to Meta for you.

## Why the pixel matters for your ads

The Meta pixel tells Meta what people do on your store after they see or click an ad: viewing a product, adding to cart, starting checkout and buying. Without it, Meta can only optimize for clicks. With purchase events coming through, you can optimize campaigns for sales and see which ads lead to orders.

That also matters for creative testing. If you are comparing several ad versions, you want to compare them on purchases, not just clicks.

## Before you start

- **The Facebook & Instagram channel installed.** Shopify's help center walks through it: from Settings, open Sales channels, find Facebook in the Shopify App Store, add the channel and connect your account. You need a personal Facebook account with full control of the business portfolio and the Facebook Page you will use.
- **Access to Meta Events Manager** for the business portfolio.
- **A list of where old pixel code might be.** Check theme.liquid, Online Store preferences, and any apps that added tracking.

## Set up the pixel through the channel

From Shopify's help center, checked December 2026:

1. **Open the channel settings.** In Shopify admin, go to Sales channels, then Facebook & Instagram, then Settings.
2. **Open Data sharing settings.**
3. **Turn on customer data sharing.**
4. **Choose a data-sharing level.** You must set a level before the pixel can be used.
5. **Connect your pixel.** Pick an existing pixel from your business portfolio, or create a new one.
6. **Save.**

## Standard, Enhanced or Maximum

| Level | How it sends events | Notes |
| --- | --- | --- |
| Standard | The pixel, in the shopper's browser | Ad blockers and browser settings can block it |
| Enhanced | The pixel, plus the Conversions API for the purchase event, server to server | Shares customer details such as name, location, email and phone |
| Maximum | The Conversions API and the pixel together | Shares the same customer information as Enhanced |

The Conversions API sends events from Shopify's servers to Meta, so it is not stopped by an ad blocker in the shopper's browser. The trade-off is that you share more customer information with Meta. Choose the level that fits your privacy policy and the laws where your customers live. Shopify reminds merchants to keep their privacy policy up to date.

## Remove old pixel code

If you installed the pixel by hand before, its code may still be in your theme. Shopify's help center says to remove it, because running both counts the same events twice. Duplicate purchases make your ads look better than they are and confuse Meta's optimization.

Look in:

- **theme.liquid** in your theme code.
- **Online Store preferences**, where some stores pasted a pixel ID.
- **Other apps** that offer Meta tracking. Turn their tracking off if the channel now handles it.

## Check that events arrive

Shopify lists these events as tracked automatically: PageView, ViewContent, Search, AddToCart, InitiateCheckout, AddPaymentInfo and Purchase.

1. **Open Meta Events Manager** and select the pixel.
2. **Browse your store**, view a product, add it to the cart and start checkout.
3. **Place a test order** if you can, or watch for the next real one.
4. **Check that each event appears once.** Two Purchase events for one order usually means old code is still running.

## Next: give the pixel good ads to learn from

Once purchases come through, the next limit is usually creative. Meta needs several ads to compare, and each one should be a real contender. AdRender starts each ad from one of 100M+ real ads that are already running. AdRender connects to the same Shopify store: under Connect Shopify Store, enter your your-store.myshopify.com address and approve read access to products. Your catalog syncs, and you can render image and video ads for any product from real running ads in your niche. Connecting Shopify works on every plan, including Free, and there is also an optional AdRender app in the Shopify App Store. The post on [the AdRender Shopify app](/blog/adrender-shopify-app) explains both routes.

AdRender's Free plan has 12 tokens a month with no card. Solo is $19 a month with 150 tokens, Growth $49 with 400, Pro $99 with 1,000 and Scale $299 with 3,500.

### From a running ad to one of your own

One example: a real ad, a sneaker that belongs to an example brand we set up with our own logo, and the ad AdRender made from the two.

```pair
id: SHO-5
template: /ad-packs/fashion/templates/sho-5.webp | Legs from the knee down in gray running shoes resting on a dark block, logo on the left
product: /ad-packs/fashion/products/sneakers-side.webp | The sneaker from the side
output: /ad-packs/fashion/ads/sho-5.webp | The sneakers on someone's feet, one foot up on a dark block, logo on the left
```

## Next step

Set the pixel up through the channel, remove old code, and confirm one Purchase per order in Events Manager before you start testing new ads. If you get stuck with AdRender, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup)

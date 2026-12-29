---
title: "How to set up the Pinterest tag on Shopify"
description: "Install Pinterest's Shopify app to add the Pinterest tag and Conversions API, remove old tag code first, check events with Test events and fix sync problems."
category: Shopify
slug: pinterest-tag-on-shopify
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 25
steps:
  - name: "Check your Pinterest accounts and access"
    text: "You need a Pinterest business account, an ad account and account owner access. Business Manager permissions cannot connect a store."
  - name: "Remove any tag code you added by hand"
    text: "Delete the Pinterest base code from theme.liquid, the checkout code from Order Status Page Scripts and any add-to-cart code in product templates."
  - name: "Install the Pinterest app"
    text: "Open the Pinterest app page in the Shopify App Store, review the permissions, click Add App and follow the setup screens."
  - name: "Test the events"
    text: "In your Pinterest business account, open Conversions, then Test events, launch your store and add a product to the cart."
  - name: "Check the catalog and the app pixel"
    text: "Give the product feed up to 24 hours to sync, and look for the app's pixel under Settings, then Customer events, in Shopify."
faq:
  - q: "Do I need to paste Pinterest tag code into my Shopify theme?"
    a: "No. Pinterest's help center says its Shopify app installs the Pinterest tag and the Conversions API for you. It also says to remove any tag you added by hand before you install the app."
  - q: "Does the Pinterest app for Shopify cost anything?"
    a: "The Shopify App Store listing says the app is free to install and that Pinterest charges only when you buy ads, as of December 2026."
  - q: "How long does it take for the tag and products to show up?"
    a: "Pinterest says a newly installed tag can take up to 24 hours to appear in Ads Manager. Its troubleshooting page says Shopify feeds update every 24 hours and collections sync as product groups every 48 hours."
  - q: "Can I connect two Shopify stores to one Pinterest account?"
    a: "Pinterest's help center says one Pinterest business account can be connected to one Shopify store, and to contact Pinterest if you have two stores."
related:
  - /guides/pinterest-ad
  - /guides/meta-pixel-on-shopify
  - /guides/tiktok-pixel-on-shopify
  - /lp/shopify-ad-maker
  - /guides/beauty-ad-pack
---

**To set up the Pinterest tag on Shopify, install Pinterest's own app from the Shopify App Store while logged in as the Pinterest account owner, follow its setup screens, and let it add the Pinterest tag and the Conversions API for you. Remove any tag code you pasted in by hand first, then check events with Test events in your Pinterest business account or with the Pinterest Tag Helper.** Once purchases come through, Pinterest can report which ads lead to sales, and the next question is what to show people. AdRender helps with that part: you pick a real ad that is already running, from 100M+ ads you can search by niche and platform, and render it with your brand and product in the Pinterest Pin size.

## What the Pinterest app sets up

Pinterest's help center, checked December 2026, says its Shopify app does four things:

- **Claims your website** on Pinterest.
- **Installs the Pinterest tag and the Conversions API.**
- **Connects your Shopify product feed** to Pinterest.
- **Turns that feed into Product Pins.**

Pinterest adds that, depending on where you are, you may be eligible for an ads credit when you launch your first campaign. The Shopify App Store listing says the app is made by Pinterest, is free to install, and that Pinterest charges only when you buy ads.

The Conversions API matters because the tag alone runs in the shopper's browser. Pinterest describes the Conversions API as a server-to-server connection that sends conversions straight to Pinterest for optimization, targeting and conversion reporting. Shopify's help center says that for third-party sales channels like this one, the app developer is the place to go for help, so Pinterest's own pages are the reference below.

## Before you start

- **A Pinterest business account and an ad account.** Pinterest notes that in some countries you may need to work with a Pinterest digital advertising partner to create the ad account.
- **Account owner access.** Pinterest says profiles with Business Manager permissions cannot connect a Shopify store.
- **One store per Pinterest business account.** For a second store, Pinterest asks you to contact them.
- **Chrome on a desktop computer**, which Pinterest recommends for setup.
- **A list of any old Pinterest code** in your theme, checkout settings or other apps.

## Remove old tag code first

If you or a developer added the Pinterest tag by hand, Pinterest recommends removing it before you install the app, or the same visits and purchases can be reported twice. Its help center lists three places:

1. **Base code.** In Shopify admin, go to Online Store, then Themes, click the ellipsis icon next to Customize, then Edit code. Open theme.liquid, find the Pinterest script above the closing head tag and delete it.
2. **Checkout code.** Go to Settings, then Checkout, then Order Status Page Scripts. Delete only the Pinterest tracking block and leave any other code in place.
3. **Add-to-cart code.** In the same code editor, open product.liquid, product-template.liquid or product-form.liquid, delete the Pinterest add-to-cart attribute, and click Save.

Also check other apps that offer Pinterest tracking, and turn theirs off once the Pinterest app is working.

## Install the Pinterest app

From Pinterest's help center, checked December 2026:

1. **Log in to Shopify** as a user who can install apps.
2. **Open the Pinterest app page** in the Shopify App Store.
3. **Review the permissions.** If you agree, click Add App.
4. **Follow the on-screen steps** to connect your Pinterest business account and finish the install.

Pinterest says a newly installed tag can take up to 24 hours to appear in Ads Manager, so do not panic if the first check right after install shows nothing.

## Check that events arrive

Pinterest's help center gives two ways to check.

**Test events in your Pinterest business account:**

1. Open the main menu and go to Conversions.
2. Click Test events in the left-side menu.
3. Enter your store's address under Website URL and click Launch. Your store opens in a new tab.
4. Use the store as a shopper would: view a product, add it to the cart, start checkout.
5. Go back to Pinterest. Each action should appear in the log. Click one to see the data the tag sent.

**The Pinterest Tag Helper**, a Chrome extension. Open your store in Chrome and the icon shows how many events fired. Click it to inspect each one.

What to look for, from Pinterest's tag verification page:

- **A product ID on PageVisit, AddToCart and Checkout**, different for each product.
- **A checkout value that matches the cart.** Zero or empty values get a warning.
- **A unique order ID per purchase.** A repeated order ID usually means the event fired twice, often from old code.

In Shopify, you can also go to Settings, then Customer events. Shopify's help center says pixels added by apps and sales channels are listed there. You cannot delete an app pixel from that page; you remove it by uninstalling the app.

## Consent and privacy

Shopify's help center says app pixels can be limited by your consent settings, including cookie banner choices. If you use a third-party consent tool, it has to pass consent to Shopify through the Customer Privacy API, or pixels may not fire. That is one more reason to use the app rather than code pasted into your theme. Keep your privacy policy up to date and check the rules where your customers live.

## If something does not connect

Pinterest's troubleshooting page, checked December 2026, covers the common cases:

- **The tag or catalog does not connect after install.** Open the Pinterest app under Sales channels in Shopify, go to Settings, and under Account click Reset. You do not need to reinstall.
- **Products are missing.** Shopify feeds update every 24 hours, and collections sync every 48 hours as product groups.
- **The accounts show as disconnected**, often after a password change. Click Reconnect Pinterest Account and follow the steps.
- **Your domain is claimed by another store.** Unclaim it in the account that holds it, then start the install again.
- **Products sync but are not promoted.** Synced products are not advertised until you create ads.

## Make Pinterest ads in AdRender

With the tag sending events, Pinterest needs ads that look like useful Pins. The [Pinterest ad guide](/guides/pinterest-ad) covers Pinterest's specs and what works in the feed. To make them:

Three ads that start with an idea people would save. The products belong to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/mak-3.webp | Three color sticks in front of a magenta and gold gift box with roses, figs and yellow flowers, "Give the Gift of Color"
ad: /ad-packs/beauty/ads/too-6.webp | The quilted bag, closed behind and open in front with an orange lining, on linen next to a scarf and a shirt
ad: /ad-packs/beauty/ads/too-5.webp | Three numbered shelves with the brush set, the color stick, the bag, the mascara and the serum on lilac
caption: A gift, a packing idea and a gift list. These were rendered at 4:5. For Pinterest, pick the 2:3 Pin size.
```

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free, and AdRender writes ad copy for each product.
2. **Find templates.** Open Templates and search 100M+ real running ads by niche and platform. Press Use on the ones that fit your product.
3. **Pick brand and product in the cockpit.** Use + to add a product photo as a reference if you want a specific shot.
4. **Choose Pinterest Pin (1000 x 1500) in Settings**, along with any other sizes you need, such as Square or Story/Reel, and set the number of variations.
5. **Press Render.** Download from the Ready tab or My Ads Library, with no watermark on any plan.

## What it costs in AdRender

The token cost shows before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500.

## Next step

Remove any old Pinterest code, install the app as the account owner, and confirm one checkout event per order in Test events. Then render three Pinterest Pin ads for your best seller and let the tag compare them. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-pinterest-tag-on-shopify)

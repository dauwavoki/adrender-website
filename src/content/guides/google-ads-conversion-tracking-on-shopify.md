---
title: "How to set up Google Ads conversion tracking on Shopify"
description: "Track Google Ads purchases on Shopify with the Google & YouTube app: connect Google Ads, turn on enhanced conversions, check the status, avoid double counting."
category: Shopify
slug: google-ads-conversion-tracking-on-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 26
steps:
  - name: "Install the Google & YouTube app"
    text: "Add Google & YouTube from the Shopify App Store and connect the Google account that has access to your Google Ads account."
  - name: "Connect Google Ads and confirm the events"
    text: "In the app's setup, connect your Google Ads account and review the Shopify events it will send, then confirm."
  - name: "Turn on enhanced conversions"
    text: "In the app's Google Ads settings, turn on enhanced conversions and accept Google's customer data terms."
  - name: "Make the purchase action primary"
    text: "In Google Ads, check that the app's purchase action is a primary conversion and that your campaigns bid to it."
  - name: "Remove old tags and check the status"
    text: "Delete legacy Google Ads tags from the theme, checkout scripts and custom pixels, then confirm the action shows as Active."
faq:
  - q: "What is the easiest way to track Google Ads conversions on Shopify?"
    a: "Use the Google & YouTube app, made by Google. Google Ads Help recommends it over Google Tag Manager for Shopify stores, because Shopify's checkout limits third-party tag managers."
  - q: "Which conversions does the Google & YouTube app track?"
    a: "Google's Merchant Center help says the app creates a Purchase action as the primary conversion, plus secondary actions for add to cart, begin checkout, page view, view item, search and add payment info. Secondary actions are for observation and do not affect bidding."
  - q: "What are enhanced conversions?"
    a: "Enhanced conversions send hashed first-party data from the order to Google to improve conversion measurement. In the app you turn them on in the Google Ads settings and accept Google's customer data terms."
  - q: "Can I put my Google Ads tag in a Shopify custom pixel?"
    a: "Google Ads Help says Google tags placed in Shopify's custom pixels are not supported, Google support cannot fix issues with them, and Tag Assistant cannot detect them. Use the Google & YouTube app instead."
  - q: "How long until conversions show in Google Ads?"
    a: "Google Ads Help says conversion action statuses can take up to 24 hours to refresh, or up to 48 hours for conversions imported from Google Analytics 4. Wait a day after setup before deciding something is broken."
related:
  - /guides/google-shopping-ads-from-shopify
  - /guides/meta-pixel-on-shopify
  - /guides/meta-conversions-api-on-shopify
  - /guides/break-even-roas
  - /lp/shopify-ad-maker
  - /guides/shoe-ad-examples
---

**To track Google Ads conversions on Shopify, install the Google & YouTube app (made by Google), connect your Google Ads account, confirm the events it sends, turn on enhanced conversions and accept Google's customer data terms. Then check in Google Ads that the app's purchase action is primary and shows as Active, and remove any old Google Ads code so purchases are not counted twice.** The app replaces the old method of pasting a tag into your theme or checkout, which Shopify's newer checkout no longer supports well.

The steps below come from Google Ads Help and Google Merchant Center Help, which document the app because Shopify says the channel is managed by Google. Checked December 2026. Button names change, so if a label differs in your admin, look for the closest match.

## Before you start

- **A Google Ads account** and a Google account with admin access to it.
- **The Google & YouTube app** in your Shopify admin. If you already use it for Google Shopping, the [Google Shopping from Shopify guide](/guides/google-shopping-ads-from-shopify) covers the Merchant Center side.
- **A list of existing Google tags.** Check your theme code, any old checkout scripts, Google Tag Manager and Shopify's custom pixels for Google Ads tags you added before. You will remove them at the end.
- **Your cookie consent setup,** if you sell to the EEA or the UK. More on this below.

## Set up conversion tracking with the Google & YouTube app

Google Ads Help describes these steps:

1. **Install the app.** Search for Google & YouTube in the Shopify App Store, install it, and connect the Google account that has access to your Google Ads account.
2. **Connect Google Ads.** In the app's setup section, press Get started and connect your Google Ads account. You can also skip the connection and set up tags manually, but connecting is the simpler path.
3. **Set up conversion measurement.** The app shows the Shopify events it will send and where they go. Press Confirm to accept, or Manage to change them. For each action you can create a new one, use one that already exists in your Google Ads account, or choose not to measure it.
4. **Add custom IDs if you need them.** If you want the app to fire an existing Google Ads conversion, enter its conversion ID and label in the AW- format from your event snippet.
5. **Confirm the Google tags** the app installed, then press Complete setup. Google notes that setup is not finished until every step is done.

## What the app tracks

From Google Merchant Center Help, checked December 2026:

| Conversion action | Type | Used for bidding |
| --- | --- | --- |
| Purchase | Primary, set as the account default | Yes |
| Add to cart | Secondary | No, observation only |
| Begin checkout | Secondary | No, observation only |
| Page view | Secondary | No, observation only |
| View item | Secondary | No, observation only |
| Search | Secondary | No, observation only |
| Add payment info | Secondary | No, observation only |

Purchase is what most Shopify stores should bid on. The secondary actions help you see where people drop off, for example many add to carts and few purchases, without confusing the bidding.

## Turn on enhanced conversions

Enhanced conversions send hashed first-party data from the order to Google to improve measurement, which matters more as browsers and ad blockers limit cookies.

1. **Open the app's Settings tab.**
2. **Go to Google Ads settings, then Enhanced conversions, and turn it on.** You can also turn it on while you connect the account.
3. **Review and accept Google's customer data terms.** Google Ads Help's troubleshooting page asks you to confirm that the terms are accepted if you use enhanced conversions.

## Consent for EEA and UK visitors

Google Ads Help asks you to tell visitors clearly what data you collect and to get consent where the law requires it. For traffic from the EEA and the UK, its troubleshooting page says to check that your cookie consent banner is connected to Shopify's Customer Privacy API, which you find under Settings, then Customer privacy, in Shopify admin. If consent is not connected, Google may receive fewer conversions from those visitors.

## Check that it works

1. **Look at the status in Google Ads.** Go to Goals, then Summary, and find the purchase action from the app. Google Ads Help says that if the app is set up, the account is connected and the status is Active, no action is needed.
2. **Wait before you worry.** Statuses can take up to 24 hours to refresh, or up to 48 hours for actions imported from Google Analytics 4.
3. **Watch for problem statuses.** Google lists Misconfigured, Needs attention, Tag inactive and Unverified as problems. An action set to Primary will not record conversions while it shows one of them.
4. **Test the tags.** Google suggests Tag Assistant, Shopify's Pixel Helper or the Troubleshoot link next to the conversion action to check that tags fire on the storefront and the thank-you page.
5. **Check that campaigns bid to it.** In Google Ads, make sure the app's purchase action is a primary conversion and that your campaigns use it as their goal.
6. **Compare with Shopify after a week.** Google Ads and Shopify will not match exactly, because Google credits sales to ads using its own attribution rules. A small gap is normal. A gap of double, or near zero, means something is wrong.

One more thing to know when you compare numbers: Google Ads Help notes that from around late April 2025, reported purchase values may drop for stores that use order-level discounts, because Shopify corrected its subtotal so that it subtracts those discounts. Google calls this a correction, not an error, and suggests reviewing automated bidding targets.

## Common mistakes

- **Counting purchases twice.** An old Google Ads tag in the theme or checkout, plus the app, can record each order twice. So can a purchase action imported from Google Analytics 4 that is also set to primary. Keep one primary purchase action and remove legacy tags once the app is working.
- **Tags in a custom pixel.** Google Ads Help says Google tags placed in Shopify's custom pixels are not supported and Tag Assistant cannot see them.
- **Relying on Google Tag Manager for checkout.** Google recommends the app over Tag Manager for Shopify, because the newer checkout limits third-party tag managers.
- **Skipping the customer data terms.** Enhanced conversions need them accepted.
- **Judging a campaign on day one.** Statuses take up to a day to update, and smart bidding needs conversion data before it settles.
- **Bidding on add to cart.** Unless you have a reason, leave the secondary actions as observation only and bid on purchases.

If you also run Meta ads, the same double-counting rules apply there. The [Meta pixel on Shopify guide](/guides/meta-pixel-on-shopify) and the [Conversions API guide](/guides/meta-conversions-api-on-shopify) cover that side.

## Where AdRender fits

Conversion tracking tells you which ads sell. It works best when you have several real creative options to compare, and that is the part AdRender speeds up.

Three options worth comparing, all for the same sneaker. It belongs to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/fashion/ads/sho-2.webp | A man wearing the sneakers on a rock above, the pair alone on a rock below, "Step into the future"
ad: /ad-packs/fashion/ads/sho-4.webp | A woman carrying the sneakers, "strike a pose", $129 with $199 crossed out in the corner
ad: /ad-packs/fashion/ads/sho-5.webp | The sneakers on someone's feet, one foot up on a dark block, logo on the left
caption: Worn and alone, with a price, and close to the ground.
```

1. **Connect your store.** In Brands & Campaigns, type your store address and press Connect Shopify Store, or install AdRender from the Shopify App Store. Shopify sync works on every plan, including Free, so your products, images and prices are ready to use.
2. **Start from ads already running.** Pick templates from 100M+ real ads, searchable by niche and platform, and filter by Google for display and Performance Max layouts.
3. **Render the Google sizes.** Choose Feed Banner (1200 x 628) and Square (1080 x 1080) for responsive display and Performance Max images, plus the display banners if you upload them. Several renders run at once, and the token cost is shown before you render.
4. **Add video.** Remake a running video ad with your product for Performance Max and YouTube, matched to the reference clip's aspect ratio and length, up to 45 seconds.
5. **Let the purchase data decide.** With the app's purchase action as the goal, compare asset performance in Google Ads and replace the weakest images with new renders. The [break-even ROAS guide](/guides/break-even-roas) shows the return each ad needs to pay for itself.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card and no watermarks. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. Failed renders are refunded.

## Next step

Install or open the Google & YouTube app, connect Google Ads, turn on enhanced conversions and remove any old tags. Check tomorrow that the purchase action shows as Active, then render a fresh set of Google image assets in AdRender for your next campaign. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-google-ads-conversion-tracking-on-shopify)

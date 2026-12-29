---
title: "How to make free shipping ads for a Shopify store"
description: "Set a free shipping threshold you can afford, turn it on in Shopify as a rate or a discount, keep Google in sync, and write ads that state the condition."
category: Shopify
slug: free-shipping-ads-for-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 35
steps:
  - name: "Pick a threshold you can afford"
    text: "Work out what shipping costs you per order and set a minimum order value that keeps each order above your break-even line."
  - name: "Turn on free shipping in Shopify"
    text: "Use Offer free shipping on a shipping rate for an always-on offer, or a Free shipping discount for a dated promotion or a code."
  - name: "Keep Google Merchant Center in sync"
    text: "Update your Merchant Center shipping settings so the costs and threshold match what shoppers pay on your store."
  - name: "Write the offer with its condition"
    text: "Put the threshold, the countries and any end date in the ad, close to the words free shipping, not in fine print."
  - name: "Render the ads and test the cart"
    text: "Make several free shipping ads in every size you run, then place a test order just above and just below the threshold."
faq:
  - q: "Should I offer free shipping as a shipping rate or a discount?"
    a: "Use a shipping rate when free shipping is a standing policy, because it needs no code and has no end date. Use a Free shipping discount when the offer is for a set period, for certain customers or markets, or when you want a code you can track by channel."
  - q: "Does Shopify count tax and shipping toward the free shipping minimum?"
    a: "Not for a free shipping discount. Shopify's help center says the Minimum purchase amount counts product prices only and excludes taxes and shipping. Gift cards bought in the order count toward it, but gift cards and store credit used as payment do not."
  - q: "Can I just say Free shipping if there is a minimum order?"
    a: "State the condition with the claim, such as Free shipping on orders over $50. The FTC's advertising guidance for small businesses says the terms of an offer should be disclosed clearly and conspicuously, close to the claim. This is general information, not legal advice."
  - q: "Will Google Shopping show my free shipping?"
    a: "Google uses the shipping costs you give it. Its help center says Merchant Center shipping costs should be as close as possible to your store's, and it supports a free shipping over a specific order value setting and an optional free_shipping_threshold attribute."
related:
  - /guides/sale-and-discount-ads-for-shopify
  - /guides/break-even-roas
  - /guides/bundle-ads-for-shopify
  - /guides/google-shopping-ads-from-shopify
  - /guides/ad-claims-and-ftc-rules
  - /lp/shopify-ad-maker
  - /guides/beauty-ad-pack
---

**To run free shipping ads for a Shopify store, first pick a minimum order value you can afford, then turn free shipping on in Shopify, either on a shipping rate for a standing offer or as a Free shipping discount for a dated promotion, and make the ad say the condition in the same line: "Free shipping on orders over $50".** The offer only works if the cart shows free shipping when the shopper reaches the threshold, so test it before you spend. The ads themselves need volume, because the same "free shipping" line wears out fast. AdRender helps there: you pick offer ads that real brands are already running, from 100M+ ads searchable by niche and platform, and render them with your brand, your product and your exact threshold.

This guide follows Shopify's help center, Google Merchant Center help and the FTC's business guidance as read in December 2026. Rules on advertising offers vary by country; this is general information, not legal advice.

## Before you start

- **Your real shipping cost per order.** Look at recent label costs, not the rate you charge.
- **Your average order value.** Shopify's analytics show it. The threshold should sit where some shoppers need to add one more item.
- **Your break-even line.** Free shipping comes off your margin, so redo your numbers with shipping as a cost you pay. The [break-even ROAS guide](/guides/break-even-roas) walks through the formula.
- **Where the offer applies.** Every country, or only your home market.
- **Whether it ends.** A standing policy and a weekend promotion are set up differently in Shopify.

## Pick a threshold you can afford

There is no correct threshold for every store. Work it out from your own numbers. A worked example, not a benchmark:

| | Without free shipping | Free shipping over $50 |
| --- | --- | --- |
| Typical order | One $40 item | Two $40 items, $80 |
| Customer pays for shipping | $6 | $0 |
| You pay the carrier | $6 | $8 |
| Product, packaging and fees (assumed) | $14.50 | $28.00 |
| Left after those costs | $25.50 on $46 | $44.00 on $80 |

In this example the two-item order keeps more money even after you pay shipping, because the second item carries the cost. A threshold set below a single item's price does the opposite: you pay shipping on orders that would have come in anyway. Check three things for your own store:

1. **The cheapest order that qualifies** still leaves money after shipping and your target cost per purchase.
2. **There are products that close the gap.** If your threshold is $50 and most items cost $40, a $10 to $15 add-on helps. The [bundle ads guide](/guides/bundle-ads-for-shopify) covers bundles built to clear a threshold.
3. **Heavy or oversized items** have a plan. Shopify lets you exclude expensive rates, covered below.

## Turn on free shipping in Shopify

Shopify gives you two routes. Pick one per offer so the rules do not overlap.

| | Free shipping on a shipping rate | Free shipping discount |
| --- | --- | --- |
| Best for | A standing policy | A promotion, a code, a segment or a market |
| Needs a code | No | Code or automatic |
| End date | None | Optional, under Active dates |
| Limit to some customers | No (use a shipping profile for some products) | Yes, under Eligibility |
| Track by channel | Harder | Easier with a code |

### Option 1: free shipping on a shipping rate

From Shopify's help center, checked December 2026:

1. **Go to Settings, then Shipping and delivery.**
2. **Open the shipping profile** in the Shipping profiles section.
3. **Edit the shipping option.** In Shipping zones, click the menu next to the option and click Edit shipping option.
4. **Select Offer free shipping** and enter the minimum order amount, for example 50.
5. **Click Done, then Save.**

You can also build an Order amount rate: add a shipping option, choose Order amount as the Rate type, enter the threshold as the Minimum, leave Maximum empty and set the price to 0. Shopify warns that you also need a paid range below the threshold, or smaller orders get no rate and the customer sees a shipping error at checkout. To offer free shipping on only some products, Shopify points to a custom shipping profile.

### Option 2: a Free shipping discount

From Shopify's help center, checked December 2026:

1. **Go to Discounts and click Create discount,** then choose Free shipping.
2. **Choose the Method.** Discount code needs the shopper to enter it. Automatic discount applies on its own and shows its Title in the cart and at checkout.
3. **Set Countries.** Keep All countries or choose the ones the offer covers.
4. **Optional: tick Exclude shipping rates over a certain amount** and enter a maximum. Shopify notes this limits the shipping rate, not the order total, which is how you keep express or freight rates out of the offer.
5. **Set Minimum requirements**: Minimum purchase amount or Minimum quantity of items.
6. **Set Eligibility**: All customers, Specific customers, Customer segments or Markets.
7. **Check Combinations** if the offer should work with a sale discount.
8. **Set Active dates.** Click Set end date to add the end. Without one, Shopify says the discount does not expire.
9. **Click Save.**

Two details from Shopify that change what you write in the ad: the Minimum purchase amount counts product prices only, without taxes and shipping, and products count at their discounted price only if the other discount can combine with the free shipping discount. If a 20% sale can drop a $55 cart to $44, say so in your testing, not after customers complain.

## Keep Google Merchant Center in sync

If you run Google Shopping or Performance Max, Google shows shipping costs from your Merchant Center settings, not from your theme. Google's help center, checked December 2026, says shipping costs there should be "as close as possible to the costs on your online store," and that if you cannot match exactly, you should slightly overestimate.

- **Account-level shipping settings** include a "Free shipping over a specific order value" condition.
- **The free_shipping_threshold attribute** is optional and set per product, with a country and a price threshold such as `US:50 USD`. Google says its currency must match the product's price currency.

Change Merchant Center on the same day you change Shopify. The [Google Shopping from Shopify guide](/guides/google-shopping-ads-from-shopify) covers the feed side.

## Write the free shipping ad

A free shipping ad is read in a second. The condition must sit next to the offer, not under it.

- **Say the offer and the condition together**: "Free shipping on orders over $50" or "Free US shipping over $50".
- **Name the countries** if the offer does not cover every place your ad reaches.
- **Show the end date** if it is a Free shipping discount with Active dates.
- **Show a product,** ideally one that clears the threshold alone or in a pair.
- **One call to action**, such as Shop now.
- **Do not promise speed you cannot meet.** "Free 2-day shipping" is a delivery promise, not only a price.

Three angles worth testing side by side:

| Angle | Example headline |
| --- | --- |
| The offer alone | Free shipping on every order over $50 |
| The nudge | Add one more, shipping is on us |
| The bundle | The $58 starter set ships free |

Repeat the same words in the primary text and on the landing page. If the ad says $50 and the cart says $60, people abandon the cart and the ad loses trust.

### Two finished ads with free shipping on them

In both, free shipping is the second message, next to a bigger offer. The products belong to an example brand we set up with our own logo.

```pair
id: MAK-1
template: /ad-packs/beauty/templates/mak-1.webp | Two brown makeup sticks on white paper in an opened parcel, stacked labels with buy one get one
product: /ad-packs/beauty/products/stick.webp | Magenta color stick in a twisted case with a gold ring
output: /ad-packs/beauty/ads/mak-1.webp | Two magenta color sticks on white paper in an open box, "Buy 1, get 1 free" on stacked labels
```

```pair
id: BPK-5
template: /ad-packs/beauty/templates/bpk-5.webp | Very large word SALE with a line cut through it, two tubes on a card, speech bubbles with the offer
product: /ad-packs/beauty/products/shampoo.webp | Coral to orange shampoo bottle with a gold cap
product: /ad-packs/beauty/products/wash.webp | Marbled violet, magenta and orange body wash bottle with a white pump
output: /ad-packs/beauty/ads/bpk-5.webp | Very large "SALE" with "New Year" cut through it, shampoo and body wash in water and foam, two speech bubbles
```

Neither one names a condition, so they only suit a store that ships everything free. If you have a threshold, write it in the same place: "Free over $50".

## Stay within the rules

- **Disclose the terms near the claim.** The FTC's advertising guide for small businesses says that when an ad offers something free with a purchase, it should "clearly and conspicuously disclose the terms and conditions of the offer," and that a fine-print disclosure at the bottom of an ad is "not likely to be effective."
- **Do not raise prices to pay for it.** The same FTC page says that when a free offer is tied to buying another product, "the price of the purchased product should not be increased from its regular price."
- **Meta's advertising standards** list "misleading schemes that promote free products or services" among the practices its unacceptable business practices policy covers. A free shipping ad with a hidden minimum is the kind of thing to avoid.
- **Keep the offer live while the ad runs.** End the ad when the discount ends.

General information, not legal advice. If you sell across borders, check the rules where your customers live. The [ad claims and FTC rules guide](/guides/ad-claims-and-ftc-rules) covers claims more broadly.

## Test the cart before you spend

1. Add products worth just under the threshold and check that shipping is charged.
2. Add one more item and check that free shipping appears at checkout.
3. If you run a sale at the same time, apply it and check the total still qualifies, or change the ad wording.
4. Repeat for one country the offer covers and one it does not.

## Make free shipping ads in AdRender

AdRender makes the creatives. It does not set up the offer in Shopify, publish the ads or run the campaign, so do those steps above first.

1. **Add your brand.** In Brands & Campaigns, press Add, type your website and press Scan, or enter your store address and press Connect Shopify Store. Shopify sync works on every plan, including Free.
2. **Make a campaign for the offer.** A campaign in AdRender is one product, offer or season, so name it after the free shipping offer. Add negative words for anything you never want in the copy, such as "free 2-day" if you do not ship that fast.
3. **Pick templates.** Open Templates and search 100M+ real running ads by niche and platform. Press Use on offer ads with a short line of text at the top or bottom, which suits a threshold.
4. **Choose brand and product in the cockpit,** and add a note with the exact offer, such as "Free US shipping on orders over $50, ends Sunday". Prompting is optional; the note just keeps the number right.
5. **Choose sizes and variations in Settings,** such as Square, Portrait and Story/Reel, and press Render. The token cost shows before you render.
6. **Check every ad** against your Shopify settings: the number, the countries and the date. AdRender is AI, so read the text on each render.
7. **Download from the Ready tab or My Ads Library** and upload them to your ad platform.

For video, the output matches the reference video's aspect ratio and length, up to 45 seconds, so pick a 9:16 reference for Reels and TikTok.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. No plan adds a watermark.

## Next step

Work out the threshold from your own shipping costs, turn it on in Shopify, update Merchant Center the same day, and test the cart on both sides of the line. Then render three free shipping ads with the condition in the headline. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-free-shipping-ads-for-shopify)

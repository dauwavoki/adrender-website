---
title: "How to match your ad to its Shopify landing page"
description: "Choose the right Shopify page for each ad, keep the headline, product, price and discount the same after the click, check speed and mobile, and avoid mismatches."
category: Shopify
slug: ad-landing-page-for-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 19
steps:
  - name: "Pick the page type for the ad"
    text: "One product in the ad goes to its product page. A range goes to a collection. A story or offer that needs explaining can get a custom page built from a template."
  - name: "Match the message"
    text: "The first screen of the page should show the same product, the same promise and the same price or offer as the ad."
  - name: "Carry the discount through"
    text: "Use Shopify's shareable discount link, with a redirect to the right page, so the code applies without typing."
  - name: "Check speed"
    text: "Open the Web Performance reports under Analytics, then Reports, and look at the page types your ads send people to."
  - name: "Test on a phone before launch"
    text: "Click the live ad link on a phone and check the product, price, discount, pop-ups and the buy button."
faq:
  - q: "Should a Shopify ad link to the home page?"
    a: "Usually not. Google Ads Help says to choose a landing page that closely matches your ad, and its example is a shoe sale where shoppers should be able to find and buy the shoes at that price on the page. For one product, link its product page. For a range, link the collection."
  - q: "Can I make a separate landing page for one ad campaign in Shopify?"
    a: "Yes. In the theme editor you can create a new template based on an existing one, change its sections, then assign it to a product or page in the Shopify admin. Your other products keep their normal template."
  - q: "How do I make sure the discount in my ad applies?"
    a: "Open the discount in Shopify, choose Promote, then Get a shareable link, choose the page it should open, and copy the link. The link applies the code for the shopper, and Shopify's help center describes adding a redirect to send people to a specific page."
  - q: "What page speed numbers should I aim for?"
    a: "Shopify's Web Performance reports use Core Web Vitals and count a page as good at a Largest Contentful Paint of 2,500 ms or less, Interaction to Next Paint of 200 ms or less, and Cumulative Layout Shift of 0.1 or less."
related:
  - /guides/sale-and-discount-ads-for-shopify
  - /guides/google-shopping-ads-from-shopify
  - /guides/utm-parameters-for-meta-ads
  - /guides/first-meta-ad-for-a-new-shopify-store
  - /guides/bundle-ads-for-shopify
  - /lp/shopify-ad-maker
  - /guides/beauty-ad-pack
---

**Send each ad to the page that shows exactly what the ad promised: one product goes to its product page, a range goes to a collection, and an offer or story that needs room goes to a custom page built from a Shopify template. On that page, the first screen should show the same product, the same headline idea and the same price or discount as the ad, and it should load fast on a phone.** When the ad says "30% off the linen sheets" and the click lands on a home page with a different banner, people leave. Google says the same thing in its own words: "Choose a landing page that closely matches your ad and keywords."

This guide covers choosing and checking the page. AdRender's part is the other half: making ads that are built around one product and one message, so they are easy to match.

## Why the match matters

- **Google Ads.** Google Ads Help lists landing page experience as one of the factors in a keyword's Quality Score, and describes it as the usefulness and relevance of the page, how easy it is to navigate, and the expectations people have from the ad they clicked. It also says the landing page should mirror the call to action in your ad.
- **Google Shopping.** Google Merchant Center's landing page rules say the link should go to a specific product page, not a category or search page, that the price should be clear and match your product data, and that pop-ups should not hide key information.
- **Meta.** We could not load Meta's help pages on landing pages and ad destinations when this guide was checked, so this guide relies on Google's and Shopify's guidance. The same logic holds for any ad: the click should land on what the ad showed.

## Which Shopify page to use

| The ad shows | Send it to | Why |
| --- | --- | --- |
| One product | That product's page, with the variant shown in the ad selected if you can | The shopper can buy in one step |
| A range, such as "all summer dresses" | The matching collection | Shows the choice the ad promised |
| A sale on part of the store | A collection holding only the sale items | Nobody hunts for which items are included |
| A bundle or kit | The bundle's own product page | One price, one add to cart |
| A story, comparison or new launch that needs explaining | A custom page from a template | Room for the proof the ad hinted at |
| A Shopping ad | The product page, always | Google requires it |

Shopify also offers cart permalinks, which open checkout with set products already in the cart. Shopify's help center says they can include a discount and suggests them for email, social posts and chat messages. They skip the product page, so use them only when the ad already shows everything a buyer needs to know.

### Three ads, three pages

The ad usually tells you which page it needs. The products belong to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/fashion/ads/wom-5.webp | The cobalt gown against a sand-colored wall with the headline "Made To Turn Heads"
ad: /ad-packs/beauty/ads/fra-6.webp | The perfume in five colors on dark marble steps, "5 scents for the new year." and "Any 3 for $99"
ad: /ad-packs/fashion/ads/bag-5.webp | Four squares with the handbag in orange and violet, on people and on plinths, sale label in the center
caption: One product goes to its product page, five scents go to a collection, and the sale goes to a collection with only the sale items.
```

## Match the message on the first screen

Check that these are the same in the ad and on the first screen of the page, on a phone, without scrolling:

1. **The product.** Same product, same color or variant. If the ad shows the blue one, do not land on the red one.
2. **The promise.** If the ad's headline is "Sleep cooler", the page should say something about sleeping cooler near the top, not only list thread counts.
3. **The price or offer.** The same number, and the same end date if the ad has one.
4. **The look.** Similar photos and colors reassure people they are in the right place.
5. **The next step.** One clear button that matches the ad's call to action.

## Build a custom landing page in Shopify

When a product page is not enough, Shopify's templates let you make a page for one campaign without changing the rest of the store. From Shopify's help center, checked December 2026:

1. **Open the theme editor.** In Shopify admin, go to Online Store, find your theme and click Edit theme.
2. **Create a template.** Click the Home page drop-down menu at the top, choose a template type such as product or page, and click Create template.
3. **Name it and choose a base.** Enter a name and, in the Based on drop-down menu, pick the existing template to copy. Click Create template.
4. **Edit the sections** for the campaign: the headline from the ad at the top, the ad's product image, reviews, and the offer.
5. **Assign it.** For a product, open it in Products and choose the template in the Theme template section. For a page, open it in Online Store, then Pages, and choose it in the Template drop-down menu. Click Save.

A product template copy keeps the product's real price, variants and buy button, which makes it the simplest route for a single-product campaign.

## Keep the discount working after the click

If the ad promises a code or a discount, the shopper should not have to type it. Shopify's help center, checked December 2026, describes a shareable link:

1. Go to Discounts, open the discount, click Promote, then Get a shareable link.
2. Choose the page, product or collection the link should open.
3. Click Copy link and use it as the ad's destination URL.

Shopify also describes adding a redirect by hand, by changing the end of the link from /discount/code to /discount/code?redirect=/your-path, for example a collection path. Set up the discount itself first; the [sale and discount ads guide](/guides/sale-and-discount-ads-for-shopify) covers that. Add UTM parameters if you track campaigns by link, as the [UTM guide](/guides/utm-parameters-for-meta-ads) explains, and test that the discount still applies with them added.

## Check the page speed

Shopify's Web Performance reports, under Analytics, then Reports, use Core Web Vitals from real visits to your store. Shopify counts these as good:

| Metric | What it measures | Good |
| --- | --- | --- |
| Largest Contentful Paint | How fast the main content shows | 2,500 ms or less |
| Interaction to Next Paint | How fast the page reacts to a tap | 200 ms or less |
| Cumulative Layout Shift | How much the page jumps while loading | 0.1 or less |

The reports can be broken down by page type and filtered by device, so look at the product and collection pages your ads point to, on mobile. Shopify's help center names common causes of slow pages: too many apps loading assets on the storefront, images that are too large or in the wrong format, unused tags in a tag manager, and an out-of-date theme.

## Run the mobile check before launch

Many people see and click ads in phone apps, so test on a phone. Use the actual ad preview link, not your bookmark of the page.

- **Does it open the right page,** with the right variant selected?
- **Is the price the one in the ad,** in the right currency?
- **Has the discount applied** in the cart?
- **Does a pop-up cover the product or price** in the first seconds? Google's Merchant Center rules say pop-ups should not hide key information.
- **Is the buy button visible** without hunting?
- **Is the product in stock** in the size or color the ad shows?

Run the same check again whenever you change prices, end a sale or swap a theme.

## Common mistakes

- **Every ad to the home page.** The shopper has to find the product again.
- **A sale ad landing on full-price items.** Use a collection that holds only the sale products.
- **An expired discount link.** When the sale ends, stop the ads too.
- **Two different prices.** The ad says one price, the page or a pop-up says another.
- **Fixing the ad when the page is the problem.** If an ad gets clicks but no sales, look at the page before you make new creative.

## Make ads that are easy to match in AdRender

Message match is easier when each ad is about one product and one idea. AdRender works that way:

1. **Connect your store or scan your website.** In Brands & Campaigns, connect Shopify on any plan, including Free, or press Add and Scan. Each product gets hooks, headlines and calls to action, each with a performance score and a safety check.
2. **Make a campaign per offer.** In AdRender a campaign is one product, offer or season, so the copy stays on that one thing. Reuse its best headline at the top of your landing page.
3. **Pick templates** from 100M+ real ads already running, searchable by niche and platform, and press Use.
4. **Pick the same product the page sells** in the cockpit, and add a short note with the exact offer, such as "20% off, ends Sunday".
5. **Render the sizes you run** and download them. You set the destination URL in the ad platform when you upload.

AdRender makes the ads. It does not build landing pages, publish ads or track results.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. No plan adds a watermark.

## Next step

Open your three best-spending ads on a phone, click through each one and note any mismatch in product, promise or price. Fix the pages first, then render new ads for the page that converts best. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-ad-landing-page-for-shopify)

---
title: "How to make back-in-stock and preorder ads for a Shopify store"
description: "Run restock ads once inventory is live and back in your catalog, set up Shopify preorders with an honest ship date, mark the feed correctly and write the ads."
category: Shopify
slug: back-in-stock-and-preorder-ads-for-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 36
steps:
  - name: "Decide: restock, preorder or backorder"
    text: "Back in stock means you can ship now. Preorder means it ships later on a date you state. Backorder means you keep selling at zero stock."
  - name: "Get the inventory or preorder live in Shopify"
    text: "Add stock at the location that fulfills online orders, or install a preorder app and set the payment and ship date."
  - name: "Check your catalogs and feeds"
    text: "Confirm the product is back in your Meta catalog, and set Google availability to preorder with an availability date for preorders."
  - name: "Write the ad around the date"
    text: "Say Back in stock or Preorder now, show the product and, for preorders, the expected ship month you can stand behind."
  - name: "Render, launch and watch stock"
    text: "Render the ads in every size, send them to people who showed interest first, and pause them when stock runs low again."
faq:
  - q: "Do out-of-stock products show in Meta catalog ads?"
    a: "No. Meta's catalog field documentation says items that are out of stock display as sold out in your shop and do not display at all in your ads. When stock returns and your catalog updates, they can show again."
  - q: "Does Shopify have built-in preorders?"
    a: "Shopify supports preorders through apps from the Shopify App Store. Its help center says preorders are currently only available to merchants using Shopify Payments or PayPal Express, and that you can take full, partial or no payment at checkout."
  - q: "What ship date can I put in a preorder ad?"
    a: "Only one you have a reasonable basis for. Shopify's help center says that if you state no date, you need to expect to ship within 30 days, and if you miss a date you must give a new one and explain the right to cancel or get a refund. This is general information, not legal advice."
  - q: "How do I mark preorders in my Google feed?"
    a: "Google Merchant Center's product data specification lists preorder as an availability value and says the availability_date attribute is required when availability is preorder."
  - q: "Can a Shopify Flow trigger tell me when a product is back in stock?"
    a: "Yes. Shopify Flow's Product variant back in stock trigger starts a workflow when a variant's inventory goes from 0 or less to 1 or more. Inventory tracking must be on."
related:
  - /guides/ads-for-a-new-shopify-product-launch
  - /guides/retargeting-ads-for-shopify-abandoned-carts
  - /guides/facebook-product-catalog-from-shopify
  - /guides/dynamic-product-ads-for-shopify
  - /guides/google-shopping-ads-from-shopify
  - /lp/shopify-ad-maker
  - /guides/fragrance-ad-examples
---

**For a back-in-stock ad, wait until the stock is live at the location that fulfills online orders and the product is back in your ad catalog, then tell the people who wanted it, in plain words: "Back in stock". For a preorder ad, install a preorder app, set an expected ship date you have a reasonable basis for, mark the product as preorder in your Google feed with an availability date, and put that ship month in the ad.** Both ads work because some demand is already there. They fail when the ad promises something the store cannot deliver, such as stock that has sold out again or a ship date that slips. AdRender helps with the creative side: you pick ads that real brands are running for restocks and launches, from 100M+ ads searchable by niche and platform, and render them with your own product.

This guide follows Shopify's help center, Meta's developer documentation, Google Merchant Center help and the FTC's business guidance as read in December 2026. Shipping-time rules vary by country; this is general information, not legal advice. For a product that has never been sold before, the [new product launch guide](/guides/ads-for-a-new-shopify-product-launch) covers teaser and launch waves.

## Restock, preorder or backorder

Three situations look alike in an ad but work differently in Shopify:

| | Back in stock | Preorder | Backorder |
| --- | --- | --- | --- |
| Can you ship now? | Yes | No, on a stated date | No, when stock arrives |
| How it works in Shopify | Inventory above zero | A preorder app from the Shopify App Store | Continue selling when out of stock |
| What the shopper sees | A normal product page | Preorder wording and a ship date from the app | Whatever your theme shows, often a normal Add to cart |
| Ad wording | "Back in stock" | "Preorder now, ships in March" | Avoid "in stock" wording |

Backorder is the risky one. With "Continue selling when out of stock" on, the store takes orders at zero, but the product page may not say the item is late. If you advertise a backordered product, say when it ships in the ad and on the page.

## Back-in-stock ads

### Get the stock live in Shopify

1. **Receive the stock at the right location.** Shopify's help center says that if the location that fulfills online orders is at zero, the product shows as out of stock even when another location has stock. Add the units where online orders ship from.
2. **Keep inventory tracking on.** Shopify's out-of-stock settings and Flow triggers depend on Inventory tracked being on.
3. **Optional: automate the alert.** Shopify Flow's **Product variant back in stock** trigger starts a workflow when a variant's inventory goes from 0 or less to 1 or more. Shopify lists actions that work with it, such as Add product tags and Publish product. A tag such as "restocked" gives you a simple way to find the products to advertise.

### Check that the product is back in your catalog

Meta's catalog field documentation, read December 2026, says out-of-stock items "display as sold out" in your shop and "don't display at all in your ads." So a catalog ad will not show the product until your Shopify sales channel has synced the new stock. Open your catalog and check the product's availability before you launch. The [Facebook catalog from Shopify guide](/guides/facebook-product-catalog-from-shopify) covers the sync.

For Google, the availability attribute should read in_stock again once the feed updates.

### Write the restock ad

- **Lead with the news**: "Back in stock" in the largest type, next to the product.
- **Name the product and variant** if only some sizes or colors came back.
- **Give a reason to act now only if it is true.** "Last restock sold out in two weeks" needs your own sales record behind it. "Limited stock" needs limited stock.
- **One call to action**: Shop now.
- **Social proof works well here.** A short real review shows people wanted it.

Here is the news on a finished ad. The template is a real perfume ad, and the bottle belongs to an example brand we set up with our own logo.

```pair
id: FRA-4
template: /ad-packs/beauty/templates/fra-4.webp | Gold perfume bottle in warm rays of light on black, a handwritten name, the line Back by popular demand
product: /ad-packs/beauty/products/perfume.webp | Triangle perfume bottle, orange to red, with a gold cap that looks like melting metal
output: /ad-packs/beauty/ads/fra-4.webp | The perfume in gold light on black, "Afterglow" in handwriting under "Back by popular demand"
```

"Back by popular demand" is a claim too, so use it when people really did ask. Otherwise "Back in stock" is enough.

### Who to show it to first

Restock ads do best with people who already showed interest: product page viewers, people who added to cart, and anyone who signed up to be told when it returned. The [abandoned cart retargeting guide](/guides/retargeting-ads-for-shopify-abandoned-carts) covers the warm audiences. Then widen to cold audiences with the same creative.

Watch stock while the ads run. When a size sells out again, pause the ads that show it, so you do not pay for clicks to a sold-out page.

## Preorder ads

### Set up preorders in Shopify

From Shopify's help center, checked December 2026:

1. **Install a preorder app.** Shopify says that to show preorder information you must use a preorder app from the Shopify App Store. Its help center does not name a Shopify-built one, so compare apps on features and price.
2. **Check your payment provider.** Shopify says preorders are currently only available to merchants using Shopify Payments or PayPal Express.
3. **Choose how much to charge at checkout.** Shopify says you can collect full, partial or no payment when the customer orders, and collect the rest later. With a deposit, the app shows the amount due at checkout in the order summary.
4. **Set the expected ship date** in the app and on the product page.
5. **Expect a checkout confirmation.** Shopify says the customer needs to confirm that they understand they are buying a product with a purchase option.

### Set a ship date you can keep

Shopify's preorder setup page and the FTC's Mail, Internet, or Telephone Order Merchandise Rule say the same core things:

- **You need a reasonable basis** for any shipping time you state. The FTC lists anticipated demand, supply and fulfillment capacity as factors.
- **If you state no time**, you need to expect to ship within 30 days of the order.
- **If you will miss the date**, you must tell customers, give a revised date and offer the choice to cancel for a refund. The FTC says refunds are generally due within seven working days of cancellation for most payment methods.
- **Statements in the ad count.** The FTC's guide says "The Rule requires you to ship in the time you say," and updated information at checkout replaces what the ad said.

This is general information, not legal advice. If your customers are outside the US, check local rules too.

### Mark preorders in your feeds

- **Google Merchant Center** lists preorder as an availability value. Its product data specification says availability_date is required when availability is preorder.
- **Meta** lists preorder and available for order among the availability values on the product item in its Marketing API reference, while its catalog field guide lists in stock and out of stock as the supported values. How a preorder product appears in your Meta catalog depends on what your Shopify channel and preorder app send, so check the product in your catalog before you build catalog ads around it.

### Write the preorder ad

- **Say Preorder, not Buy now alone**, so nobody expects it next week.
- **Show the ship month** you set in the app: "Preorder now, ships in March". A month is easier to keep than a day.
- **Say how payment works** if you take a deposit: "Reserve with $20 today".
- **Show the real product.** If you only have renders or prototypes, say so in the text.
- **Keep claims modest.** Meta's advertising standards bar deceptive or exaggerated claims about a product's success, before launch as much as after.

| Angle | Example headline |
| --- | --- |
| The date | Preorder now, ships in March |
| The first batch | Our first run is 500 units. Reserve yours |
| The deposit | Hold yours with $20 today |

Only use the first-batch angle if the number is real.

## Make back-in-stock and preorder ads in AdRender

AdRender makes the creatives. It does not change your inventory, set up preorders, update your feeds or publish the ads, so do those first.

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs into that brand on every plan, including Free. Or press Add and Scan your website.
2. **Make a campaign for the restock or the preorder.** A campaign in AdRender is one product, offer or season. Add negative words such as "in stock" for a preorder campaign, so the copy does not promise it.
3. **Pick templates.** Open Templates and search 100M+ real running ads by niche and platform. Press Use on announcement or launch ads where one short line carries the news.
4. **Pick brand and product in the cockpit,** and add a note with the exact wording, such as "Preorder, ships in March, $20 deposit". Prompting is optional; the note keeps the facts right.
5. **Choose sizes and variations in Settings,** from 11 static sizes, or choose a video template. Video output matches the reference video's aspect ratio and length, up to 45 seconds.
6. **Press Render,** check every ad's text against your product page and app settings, and download from the Ready tab or My Ads Library.

If a brand you follow does restock or preorder ads well, Track it from its template card on a paid plan, and AdRender saves that brand's new ads into a folder as they start running.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. Video costs more tokens than images because it is priced per second, and the cost shows before you render. No plan adds a watermark.

## Common mistakes

- **Launching the restock ad before the catalog updates.** Meta does not show out-of-stock items in ads.
- **Stock at the wrong location.** The product stays out of stock online.
- **"In stock" wording on a backorder.** Say when it ships.
- **A ship date picked for the ad, not from the supplier.** You need a reasonable basis for it.
- **Leaving ads on after a sell-out.** Pause them the same day.

## Next step

Decide whether this is a restock, a preorder or a backorder, set it up in Shopify, and check the product in your catalog and feed. Then render three ads that say exactly that, with the ship month if it is a preorder. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-back-in-stock-and-preorder-ads-for-shopify)

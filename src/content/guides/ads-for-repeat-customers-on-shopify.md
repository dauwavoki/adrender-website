---
title: "Ads for repeat customers on Shopify: segments, audiences and what to show"
description: "Turn Shopify customer segments into ad audiences for past buyers, time ads to reorders, and show refills, add-ons and launches, not first-order offers."
category: Shopify
slug: ads-for-repeat-customers-on-shopify
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 33
steps:
  - name: "Find when your customers reorder"
    text: "Use Shopify's Returning customers, Customer cohort analysis and RFM customer analysis reports to see who buys again and roughly when."
  - name: "Build segments in Shopify"
    text: "Use filters such as last_order_date, products_purchased, number_of_orders and rfm_group to make one segment per message."
  - name: "Turn each segment into an ad audience"
    text: "Export the segment and upload it as a Meta customer list, a Google Customer Match list or a TikTok customer file, or use Shopify Audiences' Existing Customers list if you qualify."
  - name: "Match the ad to the segment"
    text: "Show refills to people near their reorder time, add-ons to recent buyers, launches to loyal customers and a reason to come back to lapsed ones."
  - name: "Exclude buyers from first-order ads and refresh the lists"
    text: "Keep customers out of acquisition ads, re-upload lists on a schedule, and change creative often because customer audiences are small."
faq:
  - q: "Should I show past customers a discount?"
    a: "Not by default. They already know and trust you. Lead with what is new or what they will need next, and keep discounts for lapsed customers you are trying to win back, where a reason to return can be worth paying for."
  - q: "How often should I re-upload my customer list?"
    a: "Customer lists do not update themselves when you upload a file. Re-upload on a schedule that fits how often people buy, for example monthly, or use an app or Shopify Audiences that keeps a list refreshed."
  - q: "Can I use customers' emails in ads if they did not subscribe to email marketing?"
    a: "That depends on your privacy policy and the laws where your customers live, and each ad platform has its own customer list terms. Google asks you to confirm data was collected and shared in line with its Customer Match policies. This is general information, not legal advice."
  - q: "Can my ad say thanks for your last order?"
    a: "Keep it general. Meta's personal attributes policy says ads must not imply that the advertiser knows someone's personal attributes. Lines about the product, such as Time for a refill?, are safer than lines about the person."
  - q: "How do I know repeat customer ads are working?"
    a: "Watch Shopify's New vs returning customers and Returning customers reports alongside the ad platform. If ad-attributed repeat sales rise but total returning-customer sales do not, the ads may be taking credit for orders that would have happened anyway."
related:
  - /guides/ads-for-cold-vs-warm-audiences
  - /guides/lookalike-audiences-from-shopify-customers
  - /guides/shopify-audiences
  - /guides/bundle-ads-for-shopify
  - /guides/customer-review-ads
  - /guides/how-to-spot-ad-fatigue
  - /guides/swimwear-ad-examples
---

**To run ads for repeat customers on Shopify, first find when your customers tend to buy again with Shopify's customer reports, then build segments for each message, such as people near their reorder time, recent buyers of one product, loyal customers and lapsed ones. Export each segment and upload it as a customer list on Meta, Google or TikTok, and show each group what to buy next: a refill, an add-on, a launch or a reason to come back.** Keep past buyers out of your first-order ads, re-upload the lists on a schedule, and expect to change creative often, because customer audiences are small.

The [cold vs warm audiences guide](/guides/ads-for-cold-vs-warm-audiences) explains where customers fit in the funnel. This guide is about the Shopify side: finding the right people and timing, and getting them into your ad accounts.

## Why repeat customer ads are different

Past buyers already know your product, your delivery and your returns. They do not need an introduction, and they do not need a first-order discount. What they need is a reason to buy again now. That reason is usually one of four things:

- **They are running out** of something they bought.
- **Something goes with** what they bought.
- **Something new** has launched.
- **They have drifted away,** and something has changed since.

Each of those is a different segment and a different ad. One "all customers" audience with one ad covers none of them well.

## Step 1: find when people reorder

Shopify's built-in customer reports, checked December 2026, give you most of what you need. Shopify's help center describes them as follows:

| Report | What it shows | Use it to |
| --- | --- | --- |
| Returning customers | Customers whose order history includes two or more orders | See who buys again and what they spend |
| One-time customers | Customers with only one order | Size your win-back group |
| Customer cohort analysis | Acquisition and retention, grouped by the date of the first order | See how many come back, and how soon |
| RFM customer analysis | Scores customers on recency, frequency and monetary value, and places them into 11 groups | Find loyal, at-risk and lapsed customers |
| Predicted spend tier | The predicted value of each customer in a cohort | Find likely high spenders |

For consumable products, the gap between orders is the number that matters most. If the cohort report shows many second orders in the second month, a refill ad around week five or six reaches people as they run low. For products people buy once, such as furniture, skip refills and plan around add-ons and new launches instead.

## Step 2: build segments in Shopify

Shopify's customer segments use filters you can combine. Shopify's segment reference, checked December 2026, includes these, with Shopify's own example syntax:

- **number_of_orders**, for example `number_of_orders > 10`
- **amount_spent**, for example `amount_spent BETWEEN 1 AND 999.99`
- **last_order_date**, for example `last_order_date >= -7d`
- **first_order_date**, for example `first_order_date > -8m`
- **products_purchased**, for example `products_purchased MATCHES (id = 2012162031638)`
- **rfm_group**, with groups such as Champions, Loyal, Needs attention, At risk, Almost lost and Dormant
- **predicted_spend_tier**, HIGH, MEDIUM or LOW, which Shopify says is only available once your store has more than 100 sales

Segments that map to the four reasons above:

| Segment | Example filters | Message |
| --- | --- | --- |
| Due for a refill | Bought the product, last order 4 to 8 weeks ago (adjust to your own reorder gap) | Time to restock |
| Recent buyers | Last order in the past 30 days | What goes with it |
| Loyal customers | rfm_group Champions or Loyal | First look at a launch |
| Lapsed customers | rfm_group At risk or Almost lost | What is new, or a reason to come back |

Keep segments large enough to deliver. A segment of 40 people is fine for email, but too small for most ad platforms. Meta's developer docs say a custom audience needs at least 100 people to be used as a lookalike source, and not every customer on a list will match an account on the platform. Merge small segments when you need to.

## Step 3: get the segments into your ad accounts

**Export from Shopify.** Shopify's help center says to go to Customers, click Export, and choose "# customers matching your filters" to export a segment, as a CSV file. Files of up to 50 customers download in your browser; larger exports are emailed to you. Exports are limited to 15 MB.

**Upload to each platform:**

- **Meta.** Create a customer list Custom Audience in Ads Manager's audiences area and upload the file. Meta's developer docs say matching uses identifiers such as email and phone, that the ad account must belong to a business account with the Custom Audience Terms accepted, and that changes usually take up to 24 hours to process.
- **Google.** Google's help center says to go to Audience manager under the Tools icon, click the plus button, choose Customer list, upload a CSV with headers such as Email, Phone, First Name and Last Name, and tick the box confirming the data was collected and shared in line with Google's Customer Match policies. Processing can take up to 48 hours, and the maximum membership duration is 540 days.
- **TikTok.** TikTok Ads Manager accepts a customer file as a .csv or .txt file, with hashed or unhashed values, according to TikTok's help center.

**Or use Shopify Audiences if you qualify.** Shopify Plus stores using Shopify Payments in the US or Canada can use Shopify Audiences, whose Existing Customers list goes to Meta, Google, TikTok, Pinterest, Snapchat and Criteo and is kept refreshed. The [Shopify Audiences guide](/guides/shopify-audiences) covers who qualifies.

A file upload is a snapshot. New buyers are not added until you upload again, so set a reminder to refresh each list, for example monthly.

**Tell Meta who your customers are.** Meta's developer docs say Advantage+ sales campaigns can tag new and existing customers separately once an existing-customer custom audience is set up in Ad Account Settings, in the Advantage+ section. If you run those campaigns, add your customer list there.

## Step 4: show each segment the right ad

| Segment | What to show | Example line |
| --- | --- | --- |
| Due for a refill | The product they use, the pack size, how quick delivery is | "Running low? Restock in two taps." |
| Recent buyers | The add-on that goes with it, shown together | "Pairs with the bottle you already love." |
| Loyal customers | The new launch, early access, a limited run | "New scent. Out to subscribers first." |
| Lapsed customers | What changed since, real reviews, an offer if you choose | "New formula, same price." |

What tends to help:

- **Show the product, not the brand story.** They know the brand. Put the product and the reason to buy now on screen.
- **Use bundles and sets for add-ons.** A picture of both products together explains the pairing faster than words. The [bundle ads guide](/guides/bundle-ads-for-shopify) covers layouts.
- **Use reviews for lapsed customers.** Recent reviews show that the product is still good. The [customer review ads guide](/guides/customer-review-ads) covers how to use them honestly.
- **Keep copy about the product, not the person.** Meta's personal attributes policy says ads must not imply that the advertiser knows someone's personal attributes. "Time for a refill?" is about the product.
- **Save discounts for win-back.** Loyal customers will often buy a launch at full price.

### One for people who already know you

A best seller, a print people recognize, and one quiet line about free returns for members at the side. No introduction needed. The bikini belongs to an example label we set up with our own logo.

```pair
id: SWI-1
template: /ad-packs/fashion/templates/swi-1.webp | Floral bikini on a boat inside a white border, with the same floral print around the edge
product: /ad-packs/fashion/products/bikini-front.webp | Wave print bikini, front
output: /ad-packs/fashion/ads/swi-1.webp | The wave print bikini on a boat, framed by a border in the same print, "Best-sellers"
```

## Step 5: exclusions, frequency and measurement

**Exclude customers from acquisition ads.** Add your customer list as an exclusion in prospecting ad sets, so a loyal buyer does not get a "15% off your first order" ad.

**Watch frequency.** Customer audiences are small, so the same people see the same ad many times. Make several versions per segment and swap them before results drop. The [ad fatigue guide](/guides/how-to-spot-ad-fatigue) shows the signs.

**Check that the ads add sales.** Ad platforms count a repeat order as an ad conversion if the person saw the ad, even if they would have reordered anyway. Compare the ad platform's numbers with Shopify's New vs returning customers and Returning customers reports over the same weeks. If total returning-customer sales do not move, spend less on this audience.

## Consent and privacy

Uploading customer emails and phone numbers to an ad platform is a use of personal data. Check that your privacy policy covers it, respect opt-outs, and follow each platform's customer list terms. Rules differ by country and by US state. This is general information, not legal advice.

## Make repeat customer ads in AdRender

AdRender makes the creative for each segment. It does not export customer lists, build audiences or publish ads.

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free.
2. **Make one campaign per segment,** such as "refill", "add-on", "launch" and "win-back", so each set of ads stays with its message.
3. **Find templates.** Open Templates and search 100M+ real running ads by niche and platform for restock, bundle, launch and review layouts. Press Use on the ones that fit.
4. **Pick brand and product, and add the message in a note.** For example: "show both products together, line: pairs with the bottle you already love". With Clone, the layout comes from the template and the styling from your brand, so no prompt is needed beyond that note.
5. **Choose sizes and variations.** Square (1080 x 1080), Portrait (1080 x 1350) and Story/Reel (1080 x 1920) cover Meta and TikTok placements. Set several variations per segment so you have replacements ready.
6. **Download from My Ads Library** and add the ads to each customer audience.

On paid plans, you can also track brands in your niche and see when they start new ads, which is useful when you plan a launch.

## What it costs in AdRender

The token cost shows before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 and Scale $299. There is no watermark on any plan.

## Next step

Open Shopify's Customer cohort analysis report and note when second orders happen. Build one refill or add-on segment from that, export it, upload it to your main ad platform and exclude it from prospecting. Run three ads to it for two weeks and compare with Shopify's returning-customer numbers. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-ads-for-repeat-customers-on-shopify)

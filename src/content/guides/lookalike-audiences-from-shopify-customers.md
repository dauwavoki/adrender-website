---
title: "Lookalike audiences from Shopify customers on Meta, TikTok and Google"
description: "Export your best Shopify customers as a seed list and build lookalikes on Meta, TikTok and Google: seed sizes, size options and what to show."
category: Shopify
slug: lookalike-audiences-from-shopify-customers
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 34
steps:
  - name: "Pick the customers to use as a seed"
    text: "Build a Shopify segment of the buyers you want more of, such as repeat or high-spending customers, large enough for each platform's minimum."
  - name: "Export the segment from Shopify"
    text: "Go to Customers, click Export and choose the customers matching your filters, as a CSV file."
  - name: "Upload it as a customer list"
    text: "Create a customer list audience on Meta, a customer file on TikTok or a Customer Match list on Google."
  - name: "Create the lookalike"
    text: "Choose the seed, the country and a size: a percentage on Meta, Narrow, Balanced or Broad on TikTok and in Google Demand Gen."
  - name: "Run cold-audience creative and compare"
    text: "Lookalikes have never heard of you, so show what the product is, exclude existing customers, and test the lookalike against broad targeting."
faq:
  - q: "How many customers do I need for a lookalike?"
    a: "Meta's developer docs say a custom audience seed needs at least 100 people from a country. TikTok's help center says the source audience must have at least 1,000 users. Google says Lookalike segments need more than 100 active matched people across all seed lists. Matched people, not uploaded rows, are what count."
  - q: "Should my seed be all customers or only the best ones?"
    a: "Try both. All customers gives a bigger seed. Your best customers, such as repeat or high-spending buyers, describe the people you want more of. If you have enough of them, a smaller, better seed is often worth testing first."
  - q: "Does Google Ads still have similar audiences?"
    a: "No. Google retired similar audiences. Google Ads now offers Lookalike segments in Demand Gen campaigns, with Narrow, Balanced and Broad reach options, and Google says it is moving them to work as suggestions rather than strict limits from March 2026."
  - q: "Are Meta lookalikes still strict targeting?"
    a: "Not always. Meta's developer docs say Advantage+ audience can reach beyond your inputs, keeping location, minimum age, language and custom audience exclusions as strict controls, and that lookalike expansion is on by default for supported objectives. Treat a lookalike as a strong hint, not a fence."
  - q: "Do I need a lookalike if my store is on Shopify Plus?"
    a: "Not necessarily. Shopify Audiences, for eligible Plus stores in the US and Canada, exports ready-made lookalikes to Meta, Pinterest, Snapchat, TikTok and Criteo. You can test those against a lookalike built from your own list."
related:
  - /guides/shopify-audiences
  - /guides/ads-for-repeat-customers-on-shopify
  - /guides/ads-for-cold-vs-warm-audiences
  - /guides/creative-diversity-for-meta-andromeda
  - /guides/google-demand-gen-ad
  - /guides/first-meta-ad-for-a-new-shopify-store
  - /guides/beauty-ad-pack
---

**To build lookalike audiences from your Shopify customers, make a segment of the buyers you want more of, export it from Shopify as a CSV, and upload it as a customer list on Meta, a customer file on TikTok or a Customer Match list on Google. Then create a lookalike from that list: Meta lets you pick a size as a percentage of a country, while TikTok and Google's Demand Gen offer Narrow, Balanced and Broad.** Meta's seed needs at least 100 people from a country, TikTok's at least 1,000, and Google's more than 100 matched people. Lookalike audiences are cold, so they need ads that introduce the product, not ads that assume people know you.

This guide covers doing it yourself from your own customer data. If your store is on Shopify Plus, uses Shopify Payments and sells in the US or Canada, [Shopify Audiences](/guides/shopify-audiences) can export ready-made lookalikes instead.

## What a lookalike does

A lookalike audience finds people who resemble a group you give it, called the seed or source. Meta's developer docs describe it as a way to target "people most like your established customers." TikTok's help center says its algorithm studies the attributes of your custom audience and finds similar users.

Your Shopify customer list is a strong seed because it is made of people who paid. Pixel-based seeds, such as website visitors, include many people who never bought.

How much a lookalike limits who sees your ad has changed. On Meta, Advantage+ audience can reach beyond your inputs. On Google, Lookalike segments in Demand Gen are moving to work as suggestions. Both details are covered below. In practice, a lookalike is now often a strong hint to the platform about who to look for first.

## Step 1: choose your seed

A seed should describe the customers you want more of. Shopify's customer segments make this easy. Useful seeds:

| Seed | Shopify segment filters | When to use it |
| --- | --- | --- |
| All customers | number_of_orders >= 1 | Small stores, to reach the minimum size |
| Repeat customers | number_of_orders >= 2 | When repeat buyers are your most valuable group |
| High spenders | amount_spent above a level you choose, or predicted_spend_tier = 'HIGH' | When order values vary a lot |
| Best RFM groups | rfm_group = 'CHAMPIONS' or 'LOYAL' | When you have enough customers in those groups |
| Buyers of one product | products_purchased MATCHES (id = your product ID) | When you want to sell that product to new people |

Shopify's segment reference says predicted_spend_tier is only available once your store has more than 100 sales.

**Seed size matters.** Uploaded rows are not the same as matched people, because some customers use an email or phone number the platform does not know. Aim well above the minimum: if your best-customer segment is too small, use all customers first and test the narrower seed once you have more orders.

**Clean the list.** Leave out test orders, staff and wholesale accounts, and customers who returned everything. They do not describe the buyers you want.

## Step 2: export from Shopify

From Shopify's help center, checked December 2026:

1. In Shopify admin, go to **Customers** and apply your segment filters.
2. Click **Export**.
3. Choose **# customers matching your filters**.
4. Choose a CSV format and click **Export customers**.

Exports of up to 50 customers download in your browser; larger ones are emailed to you. Files are limited to 15 MB. For a value-based seed on Meta, you also need a value per customer, such as total spent, so check that column before you upload.

## Step 3: create the lookalike on each platform

### Meta

1. **Upload the list as a customer list Custom Audience** in the audiences area of Ads Manager. Meta's developer docs say the ad account must belong to a business account with the Custom Audience Terms accepted, and that processing usually takes up to 24 hours.
2. **Create a lookalike from that audience.** Choose the location and the size.

What Meta's developer docs say, checked December 2026:

- **Seed size:** at least 100 people from a country.
- **Size range:** from 1% to 20% of the location, set in steps of 1%. A smaller percentage is closer to your seed; a larger one reaches more people.
- **Timing:** a new lookalike can take 1 to 6 hours to populate, and lookalikes in an ad set refresh every 3 days.
- **Unused lookalikes:** those not used in active ads for 90 days become inactive.
- **Sensitive seeds:** since September 2, 2025, audiences that imply health conditions or financial status are flagged and cannot run ads. Do not name segments after conditions or income.

**Value-based lookalikes.** Meta's developer docs describe value-based lookalikes, which use a value for each person in a customer list seed to weigh which customers are worth most to you. The seed still needs at least 100 people. If your order values vary, a seed with total spent per customer lets Meta favor people like your bigger spenders.

**Advantage+ audience.** Meta's developer docs say Advantage+ audience widens the pool the system can search, while keeping location, minimum age, language and custom audience exclusions strict. The docs also say lookalike expansion is on by default for supported objectives. So a lookalike works as a starting point, and Meta may deliver beyond it when it predicts better results. Exclusions still hold, so always exclude your customer list from lookalike ad sets.

### TikTok

1. **Upload a customer file** in TikTok Ads Manager's Audiences area. TikTok's help center says the file must be .csv or .txt, and it accepts hashed or unhashed values.
2. **Create a lookalike audience** from that customer file.

TikTok's help center, checked December 2026, says the source audience must have at least 1,000 users. It offers three sizes:

| Size | What TikTok says |
| --- | --- |
| Narrow | The users with the highest similarity to your source; a smaller audience |
| Balanced | Between the two |
| Broad | The most reach, with moderate similarity |

Audience size also depends on the market you choose.

### Google

Google retired similar audiences. Its replacement for this job is Lookalike segments, used in Demand Gen campaigns.

1. **Upload a Customer Match list.** Google's help center says to go to Audience manager under the Tools icon, click the plus button, choose Customer list, upload a CSV with headers such as Email and Phone, and confirm the data was collected and shared in line with Google's Customer Match policies. Processing can take up to 48 hours.
2. **Create a Lookalike segment** from that list for a Demand Gen campaign.

What Google's help center says, checked December 2026:

- **Reach options:** Narrow, Balanced and Broad map to 2.5%, 5% and 10% of the target location.
- **Seed size:** more than 100 active matched people across all seed lists. Mobile device ID lists cannot be used.
- **Timing:** segments take about 72 hours to populate.
- **Suggestion mode:** from March 2026, Google is moving Demand Gen Lookalike segments to work as suggestions, so the system may reach people outside the similarity range to meet your goals. Google describes an opt-out, first through a form, to keep them as a strict targeting constraint.

Google also recommends high-intent seed lists, such as recent converters, which matches the advice above.

## Step 4: show lookalikes cold-audience ads

People in a lookalike resemble your customers, but they have never heard of you. Ads that assume they know you, such as "Back in stock" or "Welcome back", waste the targeting.

What works for cold audiences:

- **Say what the product is in the first seconds.** A clear product shot or demo, with one line on what it does.
- **Show the problem it solves.** Problem-solution and before-and-after layouts explain quickly.
- **Add proof early.** A real review or rating helps strangers trust a brand they do not know.
- **Make several different ads.** Give the platform distinct concepts to compare, not small tweaks of one ad. The [creative diversity guide](/guides/creative-diversity-for-meta-andromeda) covers why this matters on Meta.

The [cold vs warm audiences guide](/guides/ads-for-cold-vs-warm-audiences) covers the full message plan.

### Three ads for people who don't know you yet

The products belong to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/ski-2.webp | The violet serum tilted on a slice of grapefruit, "Soaks in fast", "Feels like water", "No sticky finish", and 20% off in a black box
ad: /ad-packs/beauty/ads/mak-2.webp | Three color sticks in magenta, plum and orange with matching swatches below, "One Stick. Cheeks and Lips."
ad: /ad-packs/beauty/ads/too-1.webp | The brush set with $49 crossed out and $32.83, four lines that say what each brush is for, New Year sale stickers
caption: Each one explains the product: three benefits, three shades with their swatches, and what every brush is for.
```

## Step 5: test it fairly

A lookalike is worth keeping only if it beats the alternative. Compare it with broad targeting, the same budget and the same ads, for at least a week or two. If the two perform about the same, broad targeting is simpler to run. Re-export and re-upload your seed list on a schedule, such as monthly, because a file upload does not add new customers by itself.

## Consent and privacy

Uploading customer emails and phone numbers to an ad platform is a use of personal data. Check that your privacy policy covers it, honor opt-outs, and follow each platform's customer list terms. Rules differ by country and by US state. This is general information, not legal advice.

## Make cold-audience ads in AdRender

AdRender makes the ads your lookalikes see. It does not export customers, build audiences or run campaigns.

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free. You can also scan your site from its URL or upload your own assets.
2. **Find intro-style templates.** Open Templates and search 100M+ real running ads by niche and platform for demo, problem-solution and review layouts that explain a product to strangers.
3. **Pick brand and product, and press Render.** With Clone you do not need a prompt; the layout comes from the template and the styling from your brand. Playground starts from your own idea when you want something new.
4. **Make several distinct ads,** not small variations of one. Pick different templates so the ads differ in angle, not just in color.
5. **Choose sizes.** Square (1080 x 1080), Portrait (1080 x 1350) and Story/Reel (1080 x 1920) cover Meta and TikTok placements, and Feed Banner (1200 x 628) gives the 1.91:1 image Google Demand Gen asks for. Video follows the reference clip's aspect ratio and length.
6. **Download from My Ads Library** and add the ads to your lookalike and broad ad sets so both get the same creative.

## What it costs in AdRender

The token cost shows before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. There is no watermark on any plan.

## Next step

Build a repeat-customer segment in Shopify, check it has comfortably more than 100 customers, export it and upload it to Meta. Create a small-percentage lookalike, exclude your customers, and run it against broad targeting with the same three intro ads for two weeks. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-lookalike-audiences-from-shopify-customers)

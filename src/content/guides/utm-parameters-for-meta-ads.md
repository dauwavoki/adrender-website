---
title: "How to add UTM parameters to Meta ads and read them in GA4 and Shopify"
description: "Add UTM parameters to Facebook and Instagram ads with Meta's dynamic name parameters, then read each campaign and each ad in GA4 and Shopify's marketing reports."
category: Ad ops and testing
slug: utm-parameters-for-meta-ads
date: 2026-12-11
checked: December 2026
review: false
batch: 3
order: 28
steps:
  - name: "Name campaigns, ad sets and ads first"
    text: "Give every object a clear, lowercase name with no spaces before you publish, because Meta stores names in a snapshot."
  - name: "Write one UTM template"
    text: "Use utm_source, utm_medium and utm_campaign, and put the ad name in utm_content with Meta's dynamic parameters."
  - name: "Add it to every ad"
    text: "Paste the template into the URL parameters setting of each ad that sends people to your website."
  - name: "Check the live link"
    text: "Click the ad preview link and confirm the parameters appear with real names filled in."
  - name: "Read the results"
    text: "Use Traffic acquisition in GA4 with Session manual ad content, and Performance by marketing campaign in Shopify."
faq:
  - q: "Do I need UTM parameters if I have the Meta Pixel?"
    a: "They do different jobs. The pixel reports to Meta. UTM parameters tell your own analytics, such as GA4 and Shopify, which campaign and ad a visit came from, so you can compare Meta with your other channels."
  - q: "What does {{ad.name}} do?"
    a: "It is one of Meta's dynamic URL parameters. When someone clicks, Meta fills in the ad's name. Meta's developer documentation lists campaign, ad set and ad names and IDs as available parameters."
  - q: "Why does my old ad name still show in GA4 after I renamed the ad?"
    a: "Meta's developer documentation says name values are taken from a stored snapshot rather than the live name. Rename before publishing, or use the ID parameters, which do not change."
  - q: "Are UTM values case sensitive?"
    a: "Yes. Google Analytics Help says utm_source=google and utm_source=Google are different values. Use lowercase everywhere so one campaign does not split into two rows."
  - q: "Why do Shopify, GA4 and Meta show different numbers?"
    a: "Each uses its own rules for giving a sale credit. Shopify's default model is last non-direct click, GA4 has its own, and Meta uses its own attribution settings. Compare trends within one tool rather than matching totals across tools."
related:
  - /guides/meta-pixel-on-shopify
  - /guides/ad-creative-testing-framework
  - /lp/meta-ads-maker
  - /lp/shopify-ad-maker
  - /guides/fragrance-ad-examples
---

**To add UTM parameters to Meta ads, paste one template into the URL parameters setting of each ad, such as `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`, then read the results in GA4's Traffic acquisition report and Shopify's marketing reports.** Meta fills in the names when someone clicks, so the quality of your tracking depends on how well you name each ad. That matters even more when you run many creatives: AdRender renders ads from templates taken from 100M+ real running ads, searchable by niche and platform, so a single product can have a dozen versions live at once, and clear names are what let you tell them apart in your reports.

## Before you start

- **A website destination.** UTM parameters only apply to ads that send people to a URL you control.
- **GA4 or Shopify analytics.** Shopify's own reports read utm_campaign. For GA4, check that your property is already collecting visits from your store.
- **A naming plan.** Decide how you will name campaigns, ad sets and ads before you build them.
- **The Meta Pixel installed.** Not required for UTMs, but you will want both. The [Meta Pixel on Shopify guide](/guides/meta-pixel-on-shopify) covers it.

## The five UTM parameters

Google Analytics Help lists what each one is for:

| Parameter | What it records | Suggested value for Meta |
| --- | --- | --- |
| utm_source | Where the visit came from | facebook (or instagram, set by hand) |
| utm_medium | The marketing medium | paid_social |
| utm_campaign | The campaign | `{{campaign.name}}` |
| utm_content | Which creative | `{{ad.name}}` |
| utm_term | Paid keyword | Many advertisers put `{{adset.name}}` here |

Google says utm_source, utm_medium and utm_campaign should always be set, and strongly recommends utm_id as well. Missing values show as "(not set)". Using utm_term for the ad set is a common habit, not Google's definition, so be consistent if you do it.

## Meta's dynamic parameters

As of December 2026, Meta's developer documentation lists six dynamic values you can put in URL tags: `{{campaign.id}}`, `{{adset.id}}`, `{{ad.id}}`, `{{campaign.name}}`, `{{adset.name}}` and `{{ad.name}}`. When a person clicks, Meta replaces each with the real value.

Two details matter:

- **Names come from a snapshot.** Meta's documentation says it stores name values in a snapshot and pulls from that rather than the live value. If you rename an ad after publishing, your reports may keep the old name.
- **IDs never change.** Adding `utm_id={{campaign.id}}` gives you a stable key even if names drift.

## How to add UTM parameters to a Meta ad

1. **Name everything first.** Use lowercase, no spaces and one separator, for example `serum_problem-hook_9x16_v1`. Spaces and symbols get encoded in URLs and are harder to read.
2. **Write your template once.** For example: `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}&utm_id={{campaign.id}}`.
3. **Open the ad in Ads Manager.** At ad level, find the destination settings for your website URL and the URL parameters setting near it. Meta moves these controls from time to time, so look in the ad's tracking or destination area.
4. **Paste the template.** Keep all parameters in this one place rather than half in the website URL and half here, so you do not end up with duplicates.
5. **Repeat for every ad.** If you duplicate ads, check that each copy still has the parameters.
6. **Test the link.** Open the ad preview, click through and look at the address bar. You should see real names in place of the curly braces.

## Read the results in GA4

1. **Open Reports, then Acquisition, then Traffic acquisition.** Google Analytics Help lists Session source/medium and Session campaign in this report.
2. **Find your campaigns.** Switch the main dimension to Session campaign to see each Meta campaign by name.
3. **Add the ad name.** Add Session manual ad content as a secondary dimension. That is where utm_content, and so `{{ad.name}}`, appears.
4. **Mind the case.** Google Analytics Help says values are case sensitive. "Facebook" and "facebook" become two rows.

## Read the results in Shopify

Shopify's help center says visits that arrive with utm_campaign in the URL are attributed to marketing.

1. **Open Growth, then Attribution**, for sessions and sales by channel and campaign. The default model is last non-direct click, and you can switch to last click, first click, any click or linear.
2. **Open Analytics** and use the Performance by marketing campaign report for the full table.
3. **Allow time.** Shopify says metrics can take up to 24 hours to update, and its numbers can differ from Meta's because each platform gives credit by its own rules.

## Name each AdRender ad so tracking stays readable

When you test many creatives, `{{ad.name}}` is only useful if the names say what is different between ads.

Take these three for one perfume, which belongs to an example brand we set up with our own logo. They could be called `perfume_static_beach_4x5_v1`, `perfume_static_comeback_4x5_v1` and `perfume_static_range_4x5_v1`.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/fra-3.webp | The perfume in wet sand at sunset, a couple dancing out of focus behind it, "Where Evening Meets the shore", only $49
ad: /ad-packs/beauty/ads/fra-4.webp | The perfume in gold light on black, "Afterglow" in handwriting under "Back by popular demand"
ad: /ad-packs/beauty/ads/fra-6.webp | The perfume in five colors on dark marble steps, "5 scents for the new year." and "Any 3 for $99"
caption: One look at the report and you know which one sold.
```

1. **Render a set in AdRender.** Pick a template from 100M+ real running ads, choose your brand and product, set sizes and variations in Settings, and press Render.
2. **Group the set in My Ads Library.** Put each test in its own collection, named like the campaign, so the files you upload match what you track. My Ads Library also shows how each ad was made, which helps you name it.
3. **Name each ad in Ads Manager before publishing.** Include the product, the template or format, the hook and the size, such as `serum_ugc-reaction_problem-hook_9x16_v2`.
4. **Read utm_content.** In GA4 and Shopify, each rendered ad now has its own readable row.

The [ad creative testing framework](/guides/ad-creative-testing-framework) explains how to set up the test itself.

## Next step

Write your UTM template today, add it to every live Meta ad, and check one click in GA4 within the hour. Then rename nothing after publishing. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-utm-parameters-for-meta-ads)

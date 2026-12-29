---
title: "Meta ads attribution settings explained: click, view and engaged-view windows"
description: "What Meta's click, view and engaged-view attribution windows count as of December 2026, what changed this year, and how to read results against Shopify and GA4."
category: Ad ops and testing
slug: meta-ads-attribution-settings
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 30
steps:
  - name: "Know the three kinds of credit"
    text: "Click-through counts sales after a link click, view-through after an ad was seen, and engaged-view after an interaction or a few seconds of video."
  - name: "Check your ad set's setting"
    text: "Results in Ads Manager follow the attribution setting of each ad set, so compare ads only under the same setting."
  - name: "Split results by window"
    text: "Look at click-through and view-through results separately, so you know how much of the total depends on views."
  - name: "Compare with Shopify and GA4"
    text: "Expect Shopify and GA4 to show fewer Meta sales, because they credit visits, not views, and use their own models."
  - name: "Track one trend, not three totals"
    text: "Pick one source for decisions, watch its trend week to week, and use the others as a check."
faq:
  - q: "What is Meta's default attribution setting?"
    a: "Meta's Insights API documentation lists 7-day click and 1-day view as the default when reading results. Check the setting on each ad set, because results in Ads Manager follow the ad set's attribution setting."
  - q: "What counts as a click for Meta attribution now?"
    a: "Meta announced in March 2026 that click-through attribution for website and in-store conversions would count only link clicks. Shares, saves, likes and other interactions moved to engaged-view, which Meta is renaming engage-through attribution."
  - q: "How long must someone watch a video for an engaged view?"
    a: "Meta's March 2026 announcement lowered the engaged view for video ads from 10 seconds to 5 seconds. The conversion has to happen within 1 day."
  - q: "Can I still see 7-day view or 28-day view results?"
    a: "Not through the Insights API. Meta's developer blog said the 7-day view and 28-day view windows would stop being returned from January 12, 2026. 1-day click, 7-day click, 28-day click, 1-day view and 1-day engaged view remain."
  - q: "Why does Meta show more sales than Shopify?"
    a: "Meta can credit a sale to an ad someone saw or interacted with but did not click, and the same sale can be counted by more than one platform. Shopify's default model, last non-direct click, only credits the visit that led to the order."
related:
  - /guides/utm-parameters-for-meta-ads
  - /guides/meta-pixel-on-shopify
  - /guides/ad-creative-testing-framework
  - /lp/meta-ads-maker
  - /guides/beauty-tool-ad-examples
---

**Meta's attribution setting decides which sales an ad gets credit for: sales within a set number of days after a link click (click-through), after the ad was seen (view-through), or after an interaction such as a share or 5 seconds of video (engaged-view, which Meta is renaming engage-through). Meta's API documentation lists 7-day click and 1-day view as the default. Shopify and GA4 only see visits to your store, so expect them to credit Meta with fewer sales.** Read Meta's numbers against one setting, check them against your own store data, and judge each ad by the trend. That matters most when you are testing many creatives at once, which is how AdRender is used: you render several versions of an ad from real ads already running in your niche, picked from 100M+ ads searchable by niche and platform, and the attribution setting decides which one looks like the winner.

## The windows Meta uses

As of December 2026, from Meta's Insights API reference and developer blog:

| Window | What it counts |
| --- | --- |
| 1-day click | Conversions within 1 day of a link click on the ad |
| 7-day click | Within 7 days of a link click |
| 28-day click | Within 28 days of a link click |
| 1-day view | Within 1 day of seeing the ad, without a click |
| 1-day engaged view | Within 1 day of an engaged view or interaction |

**Removed in January 2026.** Meta's developer blog announced that from January 12, 2026, the Insights API would no longer return 7-day view and 28-day view results. The other windows stay available and Meta says this is consistent with Ads Manager.

**Default.** Meta's Insights API reference says the default when reading results is 7-day click plus 1-day view. Meta's documentation also says reported values follow the attribution settings set at ad set level, so check what each of your ad sets uses.

## What changed in 2026

Meta announced on March 3, 2026 that, for campaigns optimizing for website or in-store conversions:

- **Click-through now means link clicks only.** Shares, saves and likes no longer count as clicks.
- **Other interactions move to engaged-view**, which Meta is renaming engage-through attribution.
- **An engaged view of a video ad now takes 5 seconds**, down from 10.
- **The rollout started later in March 2026** and could reach accounts at different times. Billing did not change.

Meta said the narrower click definition should line up better with third-party tools such as Google Analytics, which mostly count link clicks. If you compare reports from before and after spring 2026, expect click-through numbers to dip and engaged-view numbers to rise, even if nothing else changed.

## Before you start

- **Purchase events reaching Meta.** The [Meta pixel on Shopify guide](/guides/meta-pixel-on-shopify) covers setup.
- **UTM parameters on every ad**, so Shopify and GA4 can name the campaign and ad. See the [UTM guide](/guides/utm-parameters-for-meta-ads).
- **A note of each ad set's attribution setting**, so you compare like with like.

## How Shopify counts the same sale

From Shopify's help center, checked December 2026:

- **Growth, then Attribution** shows sales by channel and campaign, with Performance and Path to purchase views.
- **The default model is last non-direct click**: full credit to the last channel before the purchase, ignoring direct visits. You can switch to last click, first click, any click or linear.
- **Visits with utm_campaign in the address** are attributed to marketing.
- **Cross-device journeys** can still be credited to the ad, according to Shopify.
- **Data can take up to 24 hours to update**, and Shopify notes that the same sale can be counted by more than one platform.

A shopper who saw your ad, never clicked, and later typed your address and bought is a Meta view-through sale and a direct sale in Shopify.

## How GA4 counts it

From Google Analytics Help, checked December 2026:

- **The Traffic acquisition report is session-based**, and sessions follow a non-direct last click model.
- **The key event lookback window** is 90 days by default for most key events, with 30 or 60 days as options, and 30 days for acquisition key events.
- **Attribution settings live in Admin**, under Data display, where you can choose the reporting model.

GA4 knows about Meta only through the visit that reaches your store, usually through your UTM tags. A view-through or engaged-view sale with no visit from the ad cannot show up as Meta in GA4.

## Read the three side by side

1. **Pick one setting in Meta and keep it** for the whole test, so ads are judged by the same rules.
2. **Look at click-through and view-through results separately.** If most of an ad's sales are view-through, treat its result with more caution.
3. **Check Shopify's campaign report** for the same dates, using your utm_campaign values.
4. **Expect Meta to be highest, GA4 and Shopify lower.** The gap is normal. A gap that suddenly grows is worth checking: tracking, consent settings or a changed attribution setting.
5. **Decide on trends.** If an ad is improving in Meta and its campaign is also improving in Shopify, the signal is solid.

## Common mistakes

- **Comparing two ad sets with different settings.** One with view-through will look better than one without, for the same sales.
- **Expecting totals to match.** They will not. Each tool answers a different question.
- **Changing the setting mid-test.** It resets your baseline.
- **Reading year-on-year without the 2026 changes in mind.** Click and engaged-view numbers mean something different now.

## Test creatives under one setting in AdRender

These three are easy to tell apart in a report, because each one sells a different idea. The brush set belongs to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/too-1.webp | The brush set with $49 crossed out and $32.83, four lines that say what each brush is for, New Year sale stickers
ad: /ad-packs/beauty/ads/too-3.webp | One violet brush hanging from a chain between two heaps of pink powder on black, "Cyber Monday, up to 40% off"
ad: /ad-packs/beauty/ads/too-4.webp | Six gold cups with brushes in two rows on white satin, a smiling woman with the round brush, "-40%" and free delivery
caption: What you get for the price, one brush on a chain, and a percentage off.
```

1. **Add your brand** by scanning your website, or connect your Shopify store on any plan, including Free.
2. **Pick templates** from 100M+ real running ads, searchable by niche and platform, and press Use.
3. **Choose sizes and variations in Settings** and press Render. The token cost shows first.
4. **Name each ad clearly** before you publish, so `{{ad.name}}` in your UTM tags gives each version its own row in Shopify and GA4. The [creative testing framework](/guides/ad-creative-testing-framework) covers the test itself.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, up to 400 image ads or 33 video ads. Pro is $99 and Scale $299. No plan adds a watermark.

## Next step

Write down the attribution setting of every live ad set today, split last week's results into click-through and view-through, and put them next to Shopify's campaign report for the same dates. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-meta-ads-attribution-settings)

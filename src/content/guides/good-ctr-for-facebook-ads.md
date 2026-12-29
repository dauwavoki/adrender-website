---
title: "What is a good CTR for Facebook ads? Work out your own number"
description: "Which Meta CTR to use, how to work out the click rate your ads need from your CPM, conversion rate and break-even CPA, and how to judge and raise it."
category: Ad ops and testing
slug: good-ctr-for-facebook-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 40
steps:
  - name: "Use link CTR, not CTR (all)"
    text: "CTR (all) counts every click, including likes and comments. Link click-through rate counts clicks on the link, which is what brings shoppers to your store."
  - name: "Find your break-even CPA and conversion rate"
    text: "Take the most you can pay for a purchase and the share of link clicks that become purchases on your store."
  - name: "Work out the CTR you need"
    text: "Max cost per click equals break-even CPA times conversion rate. Needed link CTR equals CPM divided by 1,000 times that cost per click."
  - name: "Compare ads with each other"
    text: "Judge CTR against your own ads in the same audience, placement and format, not against an industry average."
  - name: "Raise CTR with new hooks and clearer offers"
    text: "Test new openings, a visible product, a clear offer and a clear call to action, one change at a time."
faq:
  - q: "What is a good click-through rate for Facebook ads?"
    a: "There is no single good number. A good link CTR is one that, with your CPM and your store's conversion rate, gets cost per purchase under your break-even CPA. With a $12 CPM, a 3% conversion rate and a $19.50 break-even CPA, the ad needs a link CTR of about 2.05%. Change any input and the answer changes."
  - q: "What is the difference between CTR (all) and link CTR?"
    a: "Meta defines CTR (all) as the share of times people saw your ad and performed a click (all), and its docs note that CTR may include social engagement. Link click-through rate only counts link clicks, the clicks that take people toward the ad's destination. For a store, link CTR or outbound CTR is the one that matters."
  - q: "Is a high CTR always good?"
    a: "No. A high CTR with few purchases often means the ad promised something the landing page does not deliver, or it attracted curious clicks from people who were never going to buy. Judge CTR together with conversion rate and cost per purchase."
  - q: "Can I trust industry CTR benchmarks?"
    a: "Use them with care. Meta does not publish a target CTR, and third-party averages mix different industries, countries, placements, objectives and definitions of CTR. Your own ads, compared in the same setup, are a better yardstick."
related:
  - /guides/hook-rate-and-hold-rate
  - /guides/break-even-roas
  - /guides/how-to-spot-ad-fatigue
  - /guides/write-facebook-ad-copy
  - /guides/ad-creative-testing-framework
  - /guides/why-is-my-facebook-cpm-high
  - /guides/haircare-ad-examples
---

**There is no universal good CTR for Facebook ads. A good link click-through rate is one that, combined with your CPM and your store's conversion rate, gets cost per purchase under your break-even CPA. Work it out: your maximum cost per click is break-even CPA times conversion rate, and the link CTR you need is CPM divided by 1,000 times that cost per click.** With a $12 CPM, a 3% conversion rate and a $19.50 break-even CPA, the ad needs about 2.05%. Then compare ads with each other in the same audience and placement, and use CTR to choose which creative to keep testing, not as a goal on its own.

The numbers in this guide are worked examples, not benchmarks.

## Which CTR are you looking at?

Ads Manager shows several click rates, and they answer different questions. Meta's Marketing API reference, checked December 2026, defines them like this:

| Metric | Meta's definition | Use it for |
| --- | --- | --- |
| CTR (all) | Share of times people saw your ad and performed a click (all) | Overall interest, which can include social engagement such as likes and comments |
| CTR (link click-through rate) | Share of times people saw your ad and performed a link click | Clicks toward your store or landing page |
| Outbound CTR | Share of times people saw your ad and performed an outbound click | Clicks that take people off Facebook and Instagram to your site |

Meta's own guide for advertisers on its Quest platform warns to review the definition of CTR in particular, because it "may include additional data like social engagement". For a store, use link CTR or outbound CTR. CTR (all) can look healthy on an ad that gets lots of comments and few visits.

All of them are **clicks ÷ impressions × 100**. Impressions are, in Meta's words, the number of times your ads were on screen.

## Work out the CTR your ads need

Cost per purchase depends on three numbers that multiply together:

**Cost per purchase = CPM ÷ (1,000 × link CTR × conversion rate)**

- **CPM** is what you pay for 1,000 impressions.
- **Link CTR** is the share of impressions that become link clicks.
- **Conversion rate** is the share of link clicks that become purchases. Work it out from Ads Manager (purchases ÷ link clicks) or from your store's analytics for ad traffic.

Turn it around to get the CTR you need:

1. **Max cost per click** = break-even CPA × conversion rate
2. **Needed link CTR** = CPM ÷ (1,000 × max cost per click)

### Worked example (not a benchmark)

A $40 product with a break-even CPA of $19.50, from the [break-even ROAS guide](/guides/break-even-roas). The ads run at a $12 CPM and 3% of link clicks buy.

- Max cost per click: $19.50 × 0.03 = **$0.585**
- Needed link CTR: $12 ÷ (1,000 × $0.585) = **2.05%**

Check: 1,000 impressions cost $12, bring 20.5 clicks and 0.615 purchases. $12 ÷ 0.615 = $19.51 per purchase. That is break-even.

### How the answer moves

| CPM | Conversion rate | Needed link CTR to break even |
| --- | --- | --- |
| $12 | 3% | 2.05% |
| $12 | 1.5% | 4.10% |
| $24 | 3% | 4.10% |
| $6 | 3% | 1.03% |

Halve the conversion rate or double the CPM, and the ad needs twice the click rate to break even. That is why one store's "good CTR" is another store's loss, and why fixing the landing page or the offer can matter as much as the ad.

To keep a profit, use a target CPA below break-even in step 1. A $13.50 target at the same CPM and conversion rate needs about 2.96%.

## Judge CTR against your own ads

Once you know the line, compare ads with each other, not with an average from the internet.

- **Same audience, same placement.** CTR in Stories or Reels can behave differently from Feed. Use the Breakdown menu by placement before comparing.
- **Same objective.** An ad set optimized for link clicks will show a different CTR from one optimized for purchases, because Meta finds different people.
- **Same stage.** Compare a new ad with how your last new ads did in their first week, not with an old winner.
- **Read it with frequency.** A falling CTR while frequency climbs is a classic sign of fatigue, as the [ad fatigue guide](/guides/how-to-spot-ad-fatigue) explains.
- **Enough impressions.** A CTR from a few hundred impressions swings a lot. Give each ad enough delivery before you compare.

## What CTR patterns usually mean

| What you see | Likely cause | What to try |
| --- | --- | --- |
| High CTR, few purchases | Ad and landing page do not match, or curiosity clicks | Make the landing page continue the ad's promise; show price or offer in the ad |
| Low CTR, good cost per purchase | Fewer but better-qualified clicks | Leave it; CTR is not the goal |
| Low CTR, high cost per purchase | Hook or offer is not landing | New opening, product more visible, clearer offer |
| CTR falling over weeks | Fatigue | New hook or new version of the same idea |
| Good CTR (all), low link CTR | Engagement without visits | Clearer call to action and reason to click now |

For video ads, CTR tells you only part of the story. Pair it with [hook rate and hold rate](/guides/hook-rate-and-hold-rate) to see whether people stopped scrolling and kept watching before they clicked.

## Can you trust CTR benchmarks?

Meta does not publish a target CTR in the pages we checked. Third-party benchmark reports exist, but they mix industries, countries, placements, objectives and sometimes different definitions of CTR, so a single average rarely fits your store. If you use one, find out which CTR it measures and which objective the ads used, and treat it as a rough reference. The calculation above, with your own numbers, is the better guide.

## How to raise CTR

Test one change at a time, so you know what moved the number.

1. **The first line or first seconds.** Most of the click decision happens there. The [ad copy guide](/guides/write-facebook-ad-copy) has formulas for the opening line.
2. **Show the product clearly.** A shopper who cannot see what you sell has no reason to click.
3. **Make the offer specific.** "20% off the starter kit this week" gives a reason to click now. "Shop now" alone does not.
4. **Match the format to the placement.** A 4:5 image in Feed and a 9:16 version in Stories and Reels, so neither is cropped.
5. **Use a call to action that says what happens next.** Shop the set, see sizes, get the guide.
6. **Refresh before it fades.** When CTR starts falling with rising frequency, swap in a new version of the same idea.

### One product, three openings

On an image ad, the picture is the first line. Here is one hair mist in three openings. It belongs to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/hai-1.webp | The orange hair mist, very large, spraying to the left on a warm peach background, "A light mist for smooth, glossy hair."
ad: /ad-packs/beauty/ads/hai-2.webp | The hair mist in the middle, "Ultra" on the left and "light." on the right, one short sentence below
ad: /ad-packs/beauty/ads/hai-3.webp | The same store, now with the hair mist on the lit sign, "Shine in one spray."
caption: Very close, very plain, and on a lit sign in a store.
```

Run them against each other with the same text and you learn which picture earns the click.

## Test more versions in AdRender

CTR improves through testing, and testing needs versions. AdRender makes those versions. It does not run or optimize your ads.

1. **Add your brand** by scanning your website, uploading assets, or connecting your Shopify store on any plan, including Free. Each product gets hooks, headlines and calls to action, so you have several opening lines to test.
2. **Pick templates from real running ads.** Search 100M+ real ads by niche and platform and choose layouts that show the product clearly and argue different reasons to click.
3. **Render variations.** Press Use, pick brand and product, choose sizes such as Portrait (1080 x 1350) and Story/Reel (1080 x 1920), and set how many variations you want. No prompt is required. The token cost shows before you render.
4. **Upload and compare.** Run the versions in the same ad set and compare link CTR and cost per purchase after enough impressions.

There is no watermark on any plan.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. Failed renders are refunded.

## Next step

Take your break-even CPA, your conversion rate from link clicks and last month's CPM, and work out the link CTR your ads need. Then sort your ads by link CTR and cost per purchase, and render new hooks for any ad below the line. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-good-ctr-for-facebook-ads)

---
title: "A simple framework for testing ad creative"
description: "A step-by-step way to test ad creative on Meta and TikTok: what to change between versions, how to set the test up fairly, how long to run it, how to read the result, and how to keep new versions coming."
category: Ad ops and testing
slug: ad-creative-testing-framework
date: 2026-12-11
checked: December 2026
review: false
batch: 2
order: 17
steps:
  - name: "Write one question per test"
    text: "Decide what you are testing: the hook, the format, the offer or the visual style."
  - name: "Make versions that differ in one thing"
    text: "Keep everything else the same so you know what caused the difference."
  - name: "Set up a fair test"
    text: "Use the platform's test tool or a single ad set with an even budget, the same audience and the same goal."
  - name: "Run it long enough"
    text: "TikTok suggests at least 7 days for a split test. Wait for enough conversions before deciding."
  - name: "Keep the winner, test the next question"
    text: "Scale the winning version and start the next test from it."
faq:
  - q: "How many ad versions should I test at once?"
    a: "Two to five is a practical range. Meta's creative testing tool, as described by advertisers who use it, compares 2 to 5 ads. More versions split the budget thinner and take longer to give a clear answer."
  - q: "How long should a creative test run?"
    a: "TikTok's split testing runs for at least 7 days and up to 60. On any platform, run until each version has enough conversions to compare, not just clicks."
  - q: "What should I test first?"
    a: "The hook, meaning the first thing people see or hear. It usually has the biggest effect on whether the rest of the ad gets seen. Then test format, offer and visual style."
  - q: "What metric decides the winner?"
    a: "The one closest to your goal, usually cost per purchase or return on ad spend for a store. Click rate helps explain why an ad won, but it should not decide the test on its own."
related:
  - /solutions/test-before-spending
  - /lp/win-with-volume
  - /blog/creative-volume-agency-testing
  - /guides/handbag-and-accessory-ad-examples
---

**Test ad creative one question at a time: make two to five versions that differ in one thing, such as the hook, run them with the same audience, budget and goal, give the test at least a week and enough conversions, then keep the winner and test the next question.** The framework is simple. The hard part is having enough good versions ready, which is where rendering helps.

## Step 1: Pick one question

Each test should answer one thing. Good first questions, roughly in order of impact:

1. **Hook.** Which opening line, image or first second makes people stop?
2. **Format.** Static image, video or carousel?
3. **Angle.** Price, quality, speed, social proof or a problem solved?
4. **Offer.** Discount, free shipping, bundle or no offer?
5. **Visual style.** Clean product shot, lifestyle, UGC-style or bold graphic?

Write the question down before you make anything, for example "Does a problem-first hook beat a product-first hook for our serum?"

## Step 2: Make versions that differ in one thing

If version A has a new hook, a new image and a new offer, and it wins, you do not know why. Change one thing and keep the rest:

- **Same product, same offer, same landing page.**
- **Same size and placement.**
- **A different hook** (or whatever your question is about).

Two to five versions is a practical range. More versions need more budget and time before any one of them has enough results to judge.

### What one change looks like

Here is a pair you could test tomorrow. The bags are the same, the offer is the same and so is the four-part layout. Only the mood is different. The products on this page belong to an example label we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/fashion/ads/bag-5.webp | Four squares with the handbag in orange and violet, on people and on plinths, sale label in the center
ad: /ad-packs/fashion/ads/bag-6.webp | Four soft beige and pink squares with the handbag in orange and violet, sale label in the middle
caption: Same product and same 50% off. Bold color on the left, soft beige and pink on the right.
```

If one wins clearly, you have learned which mood your buyers like, and you can use that in the next ten ads.

## Step 3: Set up a fair test

Each platform offers a way to split traffic:

- **TikTok** has a split test tool. TikTok's guidance says a test runs at least 7 days and up to 60, and that you should aim for at least 80 percent Estimated Testing Power, its measure of how likely the test is to find a real difference.
- **Meta** has A/B testing through Experiments, and advertisers report a creative testing option at the ad level that compares 2 to 5 ads, with Meta suggesting a budget share of about 20 percent or less and a default length of about a week. Look in your own Ads Manager for the current options, since Meta changes them often.
- **Without a test tool**, put the versions as separate ads in one ad set with the same audience and goal. This is quicker, but the platform will favor some ads early, so results are a guide rather than a clean answer.

Whatever you use, set the campaign goal to the result you care about, usually purchases or leads.

## Step 4: Run it long enough

Two common mistakes are stopping on day two because one ad looks ahead, and judging on clicks because conversions are slow.

- **Give it at least a week** so weekdays and weekends both count.
- **Wait for enough conversions** on each version to compare. A version with three sales against one with two has not won.
- **Do not edit the ads during the test.** Edits can reset learning and muddy the result.

## Step 5: Read the result

Decide on the metric closest to your goal: cost per purchase, return on ad spend or cost per lead. Then use the other numbers to understand why:

- **Higher click rate, same conversion rate**: the hook worked.
- **Same click rate, better conversion rate**: the ad attracted better-matched people or set clearer expectations.
- **No clear difference**: the question did not matter much for this audience. That is a useful answer too.

## Step 6: Keep the winner and ask the next question

Move budget to the winning version, then build the next test from it. If a problem-first hook won, test two or three problem-first hooks against each other, or test the winning hook on a video format.

Keep a simple log: date, question, versions, winner and the number that decided it. After a few months it becomes your own playbook.

## Where AdRender fits

Testing only works if you have good versions to test. Making them by hand is usually the bottleneck.

In AdRender you can render several versions of one ad from a single setup:

1. **Pick a template** from 100M+ real ads that are already running in your niche, so each version starts from a layout that is already out in the market.
2. **Choose your brand and product.** The ad copy lines AdRender writes for each product include hooks, headlines and calls to action, each with a performance score and a safety check, which gives you hook options to test.
3. **Set the number of variations** in Settings, or render the same product on two or three different templates to test the angle.
4. **Press Render** and upload the set to your test.

The page on [testing before you spend](/solutions/test-before-spending) shows the same idea with a ten-version example.

## What it costs

With AdRender, the Free plan includes 12 tokens a month and no card. Solo at $19 a month gives 150 tokens, enough for up to 150 image ads, which covers many tests a month. Growth is $49 with 400 tokens, Pro $99 with 1,000 and Scale $299 with 3,500.

## Next step

Write your next test question, render three versions that differ only in the hook, and run them for a full week. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup)

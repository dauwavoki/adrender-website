---
title: "Hook rate and hold rate for video ads: how to build and read them in Meta"
description: "Hook rate and hold rate are advertiser-made video metrics. Build them as custom metrics in Meta Ads Manager from 3-second plays, ThruPlays and impressions."
category: Ad ops and testing
slug: hook-rate-and-hold-rate
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 29
steps:
  - name: "Know the two formulas"
    text: "Hook rate is 3-second video plays divided by impressions. Hold rate is ThruPlays divided by 3-second video plays."
  - name: "Add the source metrics to your columns"
    text: "In Ads Manager, customize your columns to show impressions, 3-second video plays and ThruPlays for each ad."
  - name: "Create the custom metrics"
    text: "Use the custom metrics feature in Ads Manager reporting to save each formula as a percentage, then add both to a saved column set."
  - name: "Compare like with like"
    text: "Compare ads of similar length, in the same placements and campaign, with enough impressions to trust the numbers."
  - name: "Act on the pattern"
    text: "A low hook rate means a new opening. A good hook rate with a low hold rate means fixing what comes after the hook."
faq:
  - q: "Is hook rate a Meta metric?"
    a: "No. Hook rate and hold rate are names advertisers use for ratios built from Meta's own metrics. Meta reports 3-second video plays, ThruPlays and impressions, and you combine them yourself."
  - q: "What is a good hook rate?"
    a: "There is no official benchmark, and ranges you see quoted online come from other accounts with other products and placements. Compare your ads against each other and against their own earlier numbers."
  - q: "Should hold rate use ThruPlays or a percentage played?"
    a: "Either works if you use it the same way every time. ThruPlays divided by 3-second plays is common. For videos shorter than 15 seconds, a ThruPlay can mean watched to the end, so short and long videos are not directly comparable."
  - q: "Should I pick winners by hook rate?"
    a: "No. Use hook and hold rate to understand why an ad did well or badly. Decide winners on cost per purchase or return on ad spend against your break-even line."
related:
  - /guides/write-video-ad-hooks
  - /guides/video-ad-script-template
  - /guides/ad-creative-testing-framework
  - /guides/facebook-video-ad
  - /blog/static-vs-video-ads-what-actually-wins
---

**Hook rate is the share of impressions that turned into a 3-second video play, and hold rate is the share of those 3-second plays that went on to a ThruPlay. Neither is a Meta metric: advertisers build them from Meta's own numbers, and you can save both as custom metrics in Ads Manager reporting so they sit next to every video ad.** Hook rate tells you whether the opening stops the scroll. Hold rate tells you whether the rest of the video keeps people watching. Neither decides a winner on its own, and there is no official "good" number: compare your own ads with each other.

When the hook rate is the problem, the fix is a new opening, and that is where volume helps. AdRender remakes video ads that are already running for your brand and product, so you can test several openings without filming.

## The formulas

| Metric | Formula | Question it answers |
| --- | --- | --- |
| Hook rate | 3-second video plays ÷ impressions | Did the first seconds stop people? |
| Hold rate | ThruPlays ÷ 3-second video plays | Of those who stopped, how many kept watching? |

Some advertisers calculate hold rate as ThruPlays ÷ impressions instead. That mixes the hook and the hold into one number. Dividing by 3-second plays keeps the two questions apart. Whichever you choose, write it down and use it the same way every time.

## The Meta metrics behind them

- **Impressions.** The number of times the ad was on screen.
- **3-second video plays.** Meta's video insights documentation for developers defines a 3-second view as a video that "played for at least 3 seconds, or for nearly their total length if they're shorter than 3 seconds", and says time spent replaying within one play is excluded.
- **ThruPlays.** Meta counts a ThruPlay when a video is played to completion, or for at least 15 seconds on longer videos. Read Meta's help center definition in your own account, because the details matter: advertisers reported in November 2026 that some accounts now see a ThruPlay duration setting with a 6 second option for awareness and engagement campaigns. If you use it, ThruPlays from those campaigns are not comparable with 15 second ThruPlays.
- **Video plays at 25%, 50%, 75%, 95% and 100%, and average play time.** Useful for finding exactly where people drop off once you know the hold rate is low.

Menu names in Ads Manager change from time to time. If a metric is not where you expect, search for it by name in the column picker.

## Before you start

- **Video ads with some delivery.** A few hundred impressions will swing wildly. Wait until each ad has enough impressions that one or two plays do not move the rate much.
- **A shortlist of ads to compare.** Ideally the same campaign and placements, and similar lengths.
- **Your break-even CPA.** Hook and hold explain results. Cost per purchase against break-even decides them. The [break-even ROAS guide](/guides/break-even-roas) shows how to set the line.

## Build them as custom metrics in Ads Manager

Meta's Business Help Center describes custom metrics as a feature in Ads Reporting that lets you formulate and save your own metrics. We could not load the step-by-step help page when this guide was checked, so the steps below describe the process in general terms. Look for the custom metric option in your own Ads Manager.

1. **Open your columns.** In Ads Manager, go to the ads level and open the column picker to customize columns.
2. **Add the source metrics.** Tick impressions, 3-second video plays and ThruPlays, and the video percentage metrics if you want them.
3. **Create a custom metric.** Choose the option to create a custom metric. Name it "Hook rate", build the formula by picking 3-second video plays, the divide operator, then impressions, and set the format to percentage.
4. **Create the second one.** Name it "Hold rate" with ThruPlays divided by 3-second video plays, also as a percentage.
5. **Save a column preset.** Save the set as something like "Video diagnosis" so it is one click away next time.
6. **Check the numbers once by hand.** Export a few ads and divide in a spreadsheet to make sure the formula is the right way round.

If you cannot find the custom metric option, export the three source metrics to a spreadsheet and calculate the two rates there. The answer is the same.

## Worked example (not a benchmark)

Three versions of the same 20-second video, each with a different opening, in the same ad set:

| Ad | Impressions | 3-second plays | ThruPlays | Hook rate | Hold rate |
| --- | --- | --- | --- | --- | --- |
| A: problem first | 10,000 | 2,600 | 520 | 26% | 20% |
| B: product first | 10,000 | 1,500 | 450 | 15% | 30% |
| C: result first | 10,000 | 2,900 | 290 | 29% | 10% |

What this example says, and does not say:

- **C has the strongest opening but loses most people after it.** The hook may promise something the rest of the video does not deliver, or the middle is slow.
- **B opens weakly but keeps the people it gets.** Its body works. Try A's or C's opening on B's body.
- **A is the balanced one.** But none of this is a winner yet. Check cost per purchase for each before you move budget.

## What the patterns usually mean

| Hook rate | Hold rate | Likely cause | What to change |
| --- | --- | --- | --- |
| Low | High | The body works, the opening does not stop people | First frame, first line, on-screen text |
| High | Low | The opening grabs attention the rest does not pay off | The seconds right after the hook, pacing, the promise |
| Low | Low | The idea does not land for this audience | A new angle, not a tweak |
| High | High, but few clicks or sales | People watch, then nothing tells them what to do | The call to action, the offer or the landing page |

The [video hooks guide](/guides/write-video-ad-hooks) covers how to write a new opening, and the [video ad script template](/guides/video-ad-script-template) covers what comes after it.

## Compare like with like

- **Placement mix.** Reels, Stories and Feed play video differently. An ad that ran mostly in one placement can show a very different hook rate from one that ran in another. Use the placement breakdown when you compare.
- **Length.** A 10-second video can reach a ThruPlay by finishing, while a 40-second video needs 15 seconds of watching. Hold rate favors short videos for that reason alone.
- **Time.** Compare each ad against its own early numbers too. A falling hook rate over weeks is one sign of fatigue, which the [ad fatigue guide](/guides/how-to-spot-ad-fatigue) covers.
- **Sample size.** Small differences on small numbers are noise.

## Common mistakes

- **Quoting someone else's benchmark.** Ranges online come from other products, audiences and placements. Your own ads are the comparison that matters.
- **Picking the winner by hook rate.** An ad can stop many people and sell nothing.
- **Mixing formulas.** Changing what hold rate divides by halfway through makes old and new numbers incomparable.
- **Changing the opening and the offer at once.** Then you cannot tell which change moved the numbers. The [creative testing framework](/guides/ad-creative-testing-framework) keeps tests to one question.

## Test new hooks in AdRender

When hook rate is the weak number, you need several new openings on the same idea, quickly. In AdRender:

1. **Add your brand** by scanning your website, or connect Shopify on any plan, including Free. Each product gets hooks, headlines and calls to action written for it, each with a performance score and a safety check. Use the hooks as your opening list.
2. **Find video templates** among 100M+ real ads already running, searchable by niche and platform. Pick a few whose first seconds open in clearly different ways: a problem, a result, a demo.
3. **Press Use and pick your brand and product in the cockpit.** Clone remakes the template video for your brand. A short note such as "open on the spilled coffee" steers the opening.
4. **Render.** Video length follows the reference clip, up to 45 seconds, and the output keeps its aspect ratio. Video is priced per second and the token cost shows before you render.
5. **Upload the versions together** and compare hook rate, hold rate and, above all, cost per purchase after a week.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card, enough for a short video. Solo is $19 a month for 150 tokens, up to 12 video ads or 150 image ads. Growth is $49 for 400 tokens, up to 33 video ads. Pro is $99 and Scale $299. No plan adds a watermark.

## Next step

Add the two custom metrics to a saved column set today, look at your last month of video ads, and pick the one with a good hold rate and a weak hook rate. Render three new openings for it and test them against each other. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-hook-rate-and-hold-rate)

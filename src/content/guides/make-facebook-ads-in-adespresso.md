---
title: "How to create Facebook ads and split tests in AdEspresso (with creatives from AdRender)"
description: "Set up a Facebook and Instagram split test in AdEspresso by Hootsuite, keep the test small, then make the image and video creatives for it in AdRender."
category: Make ads in other tools
slug: make-facebook-ads-in-adespresso
date: 2026-12-11
checked: December 2026
review: false
batch: 3
order: 5
steps:
  - name: "Make the creatives first"
    text: "Prepare two to five images or videos at Meta's recommended size, such as 4:5 at 1440 x 1800 for a Facebook Feed image."
  - name: "Create the campaign in AdEspresso"
    text: "Start a Facebook and Instagram campaign and add your images, headlines and ad text as the elements to test."
  - name: "Pick what to split test"
    text: "Choose creative elements and audience segments, and keep the number of combinations small enough for your budget."
  - name: "Publish and set optimization rules"
    text: "Publish the campaign, then add rules based on CPA, CPM, conversions or ROI to pause weak ads and move budget."
  - name: "Feed new creatives from AdRender"
    text: "Render new versions of the winning angle from real running ads in AdRender and add them to the next test."
faq:
  - q: "Does AdEspresso design ad creatives?"
    a: "AdEspresso is a campaign tool. Its pages describe creating, split testing, managing and reporting on Facebook and Instagram campaigns. You bring the images and videos, which is where a creative tool such as AdRender fits."
  - q: "How much does AdEspresso cost?"
    a: "As of December 2026, AdEspresso's pricing page lists Starter at $49 a month with a $1,000 monthly ad spend limit, Plus at $99, and Enterprise from $259, each with a 14-day free trial."
  - q: "How many variations should one split test have?"
    a: "Fewer than you think. AdEspresso's split testing guide shows that 5 images, 5 titles and 5 audiences make 125 ads, and suggests each ad needs 10 to 20 conversions before you call a winner. Test one or two variables at a time."
  - q: "Can I use AdRender and AdEspresso together?"
    a: "Yes. AdRender makes the image and video ads, and AdEspresso runs and tests them on Facebook and Instagram. Download from My Ads Library and add the files when you build the AdEspresso campaign."
related:
  - /vs-adespresso
  - /guides/ad-creative-testing-framework
  - /solutions/test-before-spending
  - /lp/meta-ads-maker
  - /guides/swimwear-ad-examples
---

**To create Facebook ads and split tests in AdEspresso, start a Facebook and Instagram campaign, add the images, headlines and ad text you want to test, pick the audience segments, publish, then let optimization rules pause the weak ads and move budget to the winners.** AdEspresso runs and tests campaigns. It does not make the creatives, so you need images and videos ready first. That is where AdRender comes in: you pick ads that are already running from a library of 100M+ real ads, searched by niche and platform, and AdRender remakes them with your brand and product, giving you creatives worth testing.

## Before you start

- **An AdEspresso account connected to your ad account.** AdEspresso, owned by Hootsuite since 2017, supports Facebook and Instagram campaigns. As of December 2026, its pricing page lists Starter at $49 a month with a $1,000 monthly ad spend limit, Plus at $99 and Enterprise from $259, each with a 14-day free trial.
- **Creatives at the right size.** Meta's ads guide recommends 4:5 at 1440 x 1800 pixels for a Facebook Feed image, JPG or PNG, up to 30 MB. For Reels, Meta says 9:16 video with audio and key elements inside the safe zone performed best. Specs as of December 2026.
- **A clear test question.** For example: which of three hooks brings the cheapest purchase. One question per test keeps the results readable.
- **Your ad copy.** Meta's ads guide suggests 50 to 150 characters of primary text and a 27-character headline for feed images.

## Create a split test in AdEspresso

AdEspresso's help center did not load fully when we checked, so the steps below follow its product pages and guides rather than exact menu labels. Labels may differ in your account.

1. **Start a new campaign.** Create a Facebook and Instagram campaign from AdEspresso and pick the objective that matches your goal, such as purchases.
2. **Add your creative elements.** Upload the images or videos and enter the headlines and ad text you want to test. AdEspresso's product page says you can split test creative elements such as headlines and images, and save creative elements for reuse.
3. **Add audience variables if you want them.** You can also split test audience segments such as age range and interests. Each variable multiplies the number of ads.
4. **Check the count.** AdEspresso's split testing guide gives the math plainly: 5 pictures, 5 titles and 5 audiences produce 125 ads. The same guide suggests each ad needs 10 to 20 conversions before you pick a winner, so at $1 per conversion and 5 images you need at least $50 to read the result. Cut variables until the budget covers them.
5. **Publish.** Review the ads and send the campaign live to your Meta ad account.
6. **Set optimization rules.** AdEspresso's Manage page describes Optimization Rules triggered by CPA, CPM, conversions or ROI that can raise or lower budgets, pause ads or start another campaign over a set timeframe.
7. **Edit and report.** Edit, clone, pause or delete ads from the All Ads page, and use Bulk update to fix the same mistake across many ads. The Analyze page describes a campaign dashboard and drag-and-drop PDF reports with CTR, CPC, CPA, conversion rate and ROI per ad.

AdEspresso also has Grid Composer for building many location-specific ads from a spreadsheet, and Dynamic Ads that show catalog products to people who visited your site without buying.

## Where AdEspresso works well

AdEspresso is a good fit when you manage several Meta accounts or clients and want split tests, rules and white-label reports in one place, with campaign approval on higher plans. It handles the part of the job AdRender does not: running the campaign, splitting the budget and reporting on results.

What it cannot do is decide what goes into the test. A split test only finds the best of the creatives you give it.

## Make the creatives in AdRender

AdEspresso tests ads, so it needs some to test. Here is how one is made: a real ad, a swimsuit from our example brand, and the finished ad with its back view and button.

```pair
id: SWI-4
template: /ad-packs/fashion/templates/swi-4.webp | Woman in a printed one-piece on a boat, with a narrow back view beside it and a button
product: /ad-packs/fashion/products/one-piece-front.webp | Wave print one-piece, front
product: /ad-packs/fashion/products/one-piece-back.webp | Wave print one-piece, back
output: /ad-packs/fashion/ads/swi-4.webp | The wave print one-piece on a boat, with a narrow back view beside it and a button
```

1. **Add your brand.** Open Brands & Campaigns, press Add, type your website and press Scan. Logo, colors, voice, audience and products fill in, and each product gets hooks, headlines and CTAs you can reuse as AdEspresso text variations. Shopify stores connect on any plan, including Free.
2. **Pick running ads that test different angles.** Open Templates and search 100M+ real ads by niche and platform. Press Use on three or four ads with clearly different hooks, for example a price-led ad, a problem-solution ad and a testimonial-style ad.
3. **Choose brand and product.** In the cockpit pick your brand, then the product. Press + to add your own product photos if you want them used.
4. **Set sizes and variations.** In Settings, pick Portrait (1080 x 1350) for feed and Story/Reel (1080 x 1920) for Stories and Reels, and set how many variations you want per template.
5. **Press Render.** Find the ads in the Ready tab and My Ads Library and download them. There is no watermark on any plan.
6. **Load them into AdEspresso.** Add the files as image variations in your split test. When a winner emerges, go back to AdRender, render more ads in that winning style, and start the next round.

Video works the same way: press Use on a video template and AdRender remakes it, matched to the reference clip's length, up to 45 seconds, and its aspect ratio.

| | AdEspresso | AdRender |
| --- | --- | --- |
| Starting point | Creatives you upload | One of 100M+ real running ads you pick and remake |
| Main job | Create, split test and manage Meta campaigns | Render image and video ad creatives |
| Output | Live campaigns, rules and reports | Ad files ready to upload, in 11 static sizes and video |
| Together | Runs the test | Supplies the variations to test |

## What it costs in AdRender

As of December 2026, Free gives you 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or up to 12 video ads. Growth is $49 for 400 tokens, Pro is $99 for 1,000 and Scale is $299 for 3,500. The token cost shows before you render, and failed renders return their tokens.

## Next step

Render three ads from three different running templates for one product, load them into a single AdEspresso split test with one audience, and let the conversions pick the angle before you test anything else. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-make-facebook-ads-in-adespresso)

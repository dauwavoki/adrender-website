---
title: "Meta flexible ad format: how to set it up and what to upload"
description: "How Meta's flexible ad format works, what images, videos and text to upload, how it differs from dynamic creative and Advantage+ creative, and reading results."
category: Platform and format guides
slug: meta-flexible-ad-format
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 17
steps:
  - name: "Use a Sales or App Promotion campaign"
    text: "Meta's developer docs say the flexible ad format currently supports only the Sales and App Promotion objectives."
  - name: "Choose the flexible option at the ad level"
    text: "In the new ad, pick the flexible format in the Format section instead of single image, video or carousel."
  - name: "Upload a mix of images and videos"
    text: "Add several distinct assets, up to 10 in one ad, built in 4:5 and 9:16 so they hold up in every placement."
  - name: "Add several primary texts and headlines"
    text: "Write up to five of each, all true for every image and video, because Meta can pair any text with any asset."
  - name: "Check previews and Advantage+ creative settings"
    text: "Preview each placement, review the creative enhancements, then publish and judge the ad as a whole."
faq:
  - q: "What is the flexible ad format on Meta?"
    a: "It is an ad format where you upload several images, videos and text options into one ad, and Meta's delivery system chooses what to show, including whether it appears as a single image, a video or a carousel, for each placement and person."
  - q: "How many images and videos can a flexible ad have?"
    a: "Meta's developer docs for ads with multiple media set a maximum of 10 images and videos combined per ad. Advertisers report the same limit of 10 in Ads Manager."
  - q: "What is the difference between flexible format and dynamic creative?"
    a: "Dynamic creative is switched on at the ad set level, and Meta's developer docs say you can only create one ad per dynamic creative ad set. Flexible format is chosen inside the ad, so it sits next to your other ads in the same ad set."
  - q: "Is flexible format the same as Advantage+ creative?"
    a: "No. Flexible format decides which of your assets and which format to show. Advantage+ creative enhancements change how an asset looks or reads, such as touching up an image or adjusting text. You can use them together or separately."
  - q: "How do I know which image won in a flexible ad?"
    a: "Look for an asset or element breakdown in Ads Manager reporting. Advertisers report that this view can be incomplete for flexible ads, so when you need a clear answer on one image, test it in its own ad."
related:
  - /guides/make-ads-with-meta-advantage-plus-creative
  - /guides/ad-creative-testing-framework
  - /guides/facebook-carousel-ad
  - /guides/write-facebook-ad-copy
  - /lp/meta-ads-maker
  - /guides/activewear-ad-examples
---

**Meta's flexible ad format lets you put several images and videos, up to 10 in one ad, plus several primary texts and headlines, into a single ad. Meta's delivery system then chooses which asset to show and in which format, single image, video or carousel, for each placement and person. You set it up at the ad level in a Sales or App Promotion campaign.** The format saves you from building a separate ad for every image, but it only works as well as the assets you give it. Ten strong, different creatives beat ten near-copies of one.

## What Meta says about the format

Meta's help center pages could not be loaded for this guide, so the facts below come from Meta's own Marketing API documentation, checked December 2026:

| Point | What Meta's developer docs say |
| --- | --- |
| What it does | Groups multiple creative assets, such as images, videos and text, in a single ad |
| Who picks the format | The delivery system selects the format to show, so you do not specify one |
| Objectives | Currently only Sales and App Promotion support it |
| Media per ad | A maximum of 10 images and videos combined (Meta's docs for ads with multiple media) |
| Text | No more than 5 texts per text type, such as primary text or headline, in a group |
| Minimum | Each group needs at least 1 image or video |
| Call to action | All calls to action in a group must be the same type |

Advertisers who follow Meta closely report two more points. Meta can turn your images into a carousel on its own. And Meta has been testing a way to add up to 10 images and videos to an ordinary image or video ad, with per-asset crops and results, so your Ads Manager may look different from what is described here. Check the options in your own account before you plan around them.

## Before you start

- **A Sales or App Promotion campaign.** For other objectives, use separate ads or the options Ads Manager offers there.
- **Website or app as the destination.** Advertisers report that a Sales campaign using a catalog, or one sending people to both a website and an app, may not offer the flexible option.
- **Five to ten finished assets.** Different angles, not one image in five colors. See the list below.
- **Text that works with every asset.** Meta can pair any headline with any image, so every line has to be true for every product shot in the ad.
- **Purchase tracking that works.** The [Meta pixel on Shopify guide](/guides/meta-pixel-on-shopify) covers this for Shopify stores.

## How to set up a flexible ad

Menu names in Ads Manager change often, so the steps below describe each screen in general terms.

1. **Create or open a Sales campaign** and an ad set with your audience, budget and placements. Advantage+ placements give the format the most room to choose.
2. **Create the ad.** In the ad's Format section, choose the flexible option instead of single image or video, or carousel.
3. **Add your media.** Upload or pick up to 10 images and videos. Give each a clear crop for feed (4:5) and for Stories and Reels (9:16) if Ads Manager offers crop controls.
4. **Add text options.** Write up to five primary texts and up to five headlines. Add descriptions if your placements show them.
5. **Choose one call to action and the destination URL.** The call to action type is shared across the ad.
6. **Review Advantage+ creative enhancements.** The [Advantage+ creative guide](/guides/make-ads-with-meta-advantage-plus-creative) explains each one. Advertisers report that the controls can work differently inside flexible ads, so read the settings rather than assuming your defaults carried over.
7. **Preview every placement** and check that no headline lands on an image it does not fit. Then publish.

## What to upload

The format chooses among your assets, so the set should give it real choices. A good set of ten for one product could look like this:

| Asset | Shape | Why it is in the set |
| --- | --- | --- |
| Clean product shot with a short headline | 4:5 | The baseline that works almost everywhere |
| Product in use, lifestyle photo | 4:5 | Shows the result rather than the object |
| Customer review card | 4:5 or 1:1 | Social proof |
| Offer card, such as a discount or bundle | 4:5 | For people who are close to buying |
| Problem and solution image | 4:5 | Speaks to why someone needs it |
| Comparison with the usual alternative | 1:1 | Answers the question shoppers ask |
| Short vertical video, 15 seconds or less | 9:16 | Gives Reels and Stories a native asset |
| Product demo video | 4:5 | Feed video |
| UGC-style video | 9:16 | A different tone from the polished shots |
| Detail or texture close-up | 1:1 | Strong carousel card if Meta builds one |

A few rules make the set work:

- **Make every asset complete on its own.** Each one may be the only thing a person sees, so each needs the product, the point and the brand.
- **Keep text away from the edges.** Meta may crop or expand an asset for each placement. Text inside the middle of the frame survives. The [safe zones guide](/guides/vertical-video-safe-zones) shows the margins for 9:16.
- **Include square-friendly assets.** If Meta builds a carousel, cards are often shown square, so a 4:5 image with text at the top and bottom can lose it.
- **Keep one product or offer per ad,** so the shared headlines and the results stay usable.

For the text, the [Facebook ad copy guide](/guides/write-facebook-ad-copy) covers primary text, headline and description lengths.

### Six images for one flexible ad

One pair of leggings from an example label we set up with our own logo. Every image is complete on its own, so Meta can pick any of them.

```adset
shape: portrait
ad: /ad-packs/fashion/ads/act-1.webp | A woman in the striped set walking with a kettlebell, "Move everything" in heavy type across the middle
ad: /ad-packs/fashion/ads/act-2.webp | The striped leggings under a cream coat on a snowy sidewalk, "Winter Walking Style" in the middle
ad: /ad-packs/fashion/ads/act-3.webp | The striped leggings from behind on two women, high waist and side stripe labeled, two-for-one bar below
ad: /ad-packs/fashion/ads/act-4.webp | The striped leggings from the waist down with a small close-up of the hem
ad: /ad-packs/fashion/ads/act-5.webp | A smiling woman in the striped set with a one-plus-one offer, three facts and the price
ad: /ad-packs/fashion/ads/act-6.webp | A woman in the striped set seen from behind, "Made for every step", a one-plus-one offer and four icons
caption: A slogan, a season, labeled details, a close-up and two offers.
```

## Flexible format, dynamic creative and Advantage+ creative

These three names are easy to mix up. They do different jobs.

| | Flexible format | Dynamic creative | Advantage+ creative |
| --- | --- | --- | --- |
| What it does | Picks which of your assets and which format to show | Mixes your images, videos and text into combinations | Changes how an asset looks or reads, such as touch-ups or text tweaks |
| Where you switch it on | In the ad | At the ad set level | In the ad, enhancement by enhancement |
| Ads per ad set | Sits next to other ads | One ad per ad set, according to Meta's developer docs | Works on any eligible ad |
| Objectives | Sales and App Promotion, per Meta's developer docs | Several objectives, per Meta's developer docs | Varies by ad, so check the ad's settings |
| Can make a carousel from your images | Yes, advertisers report | Not its main purpose | Not its main purpose |

Advertisers widely describe flexible format as the replacement for dynamic creative in Sales campaigns. If you want strict control of which image runs with which headline, build separate ads instead.

## How to read the results

A flexible ad reports as one ad, which is both its strength and its weakness.

1. **Judge the ad as a whole first.** Compare its cost per purchase and return on ad spend with your other ads over the same dates. The [break-even ROAS guide](/guides/break-even-roas) shows how to set the line it has to beat.
2. **Look for an asset breakdown.** Ads Manager reporting has a Breakdown menu. For ads with several assets, look for a breakdown by asset or creative element there. Advertisers report that this view has been incomplete for flexible ads at times, with some images or videos missing.
3. **Watch where the spend goes.** Most of the delivery going to one or two assets is a hint, not proof, that they perform better. The others may never have had a fair share of spend.
4. **Confirm winners in their own ad.** When you need a clear answer, such as which image to put on your product page, run the strongest asset as a single ad next to the flexible ad. The [creative testing framework](/guides/ad-creative-testing-framework) explains how to set up a clean test.
5. **Refresh the set.** Replace the assets that get little delivery with new angles every few weeks. The [ad fatigue guide](/guides/how-to-spot-ad-fatigue) covers the signs that a set has worn out.

## Common mistakes

- **Ten versions of one image.** Color swaps give the format nothing to choose between.
- **Only one shape.** All-square assets look small in Reels, and all-vertical assets get cropped in feed.
- **Reading the breakdown as a test result.** Uneven spend across assets is not a controlled comparison.

## Fill a flexible ad with AdRender

The hard part of flexible format is having ten different, finished creatives for one product. In AdRender each one starts from a real ad that is already running.

1. **Scan your brand or connect Shopify.** In Brands & Campaigns press Add, type your website and press Scan, or connect your Shopify store, which works on every plan, including Free. Your logo, colors, voice and products fill in.
2. **Use the written copy.** Each product gets hooks, headlines and calls to action, each with a performance score and a safety check. Pick five as primary texts and five as headlines.
3. **Pick different templates.** Search the templates, ads remade from 100M+ real running ads searchable by niche and platform, and filter by Facebook or Instagram. Press Use on several different angles: a review ad, an offer ad, a lifestyle ad, a comparison.
4. **Choose sizes.** In Settings pick Portrait (1080 x 1350), Story/Reel (1080 x 1920) and Square (1080 x 1080).
5. **Press Render.** Several renders run at the same time, and the ads appear in My Ads Library with no watermark on any plan.
6. **Add video.** Press Use on a video template and AdRender remakes it with your brand and product, matched to the reference clip's aspect ratio and length, up to 45 seconds.

## What it costs in AdRender

The token cost is shown before you render, and failed renders are refunded. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500.

## Next step

Pick one product, render eight images and two videos from different templates, and load them into one flexible ad in your Sales campaign. After a week, check where the spend went, then test the top asset in its own ad. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-meta-flexible-ad-format)

---
title: "Threads ad specs and how to make an ad for Threads"
description: "Ads on Threads: which formats run, how Meta crops images, video and carousels, how to add the Threads feed placement, and how to render ads that fit in AdRender."
category: Platform and format guides
slug: threads-ad
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 10
steps:
  - name: "Check which account will show the ad"
    text: "Link a Threads account to your ads. Without one, Meta uses your Instagram account, or your Facebook Page if you have no Instagram account."
  - name: "Make the creative at 4:5 or 1:1"
    text: "Single images and videos taller than 4:5 are cropped to 4:5, and carousel cards are cropped to 1:1, so design for those shapes."
  - name: "Make the opening clear with the sound off"
    text: "Threads plays video ads muted until someone taps, so put the point on screen as text."
  - name: "Add the Threads feed placement"
    text: "Advantage+ placements include Threads feed by default. With Manual placements, tick Threads feed in the ad set."
  - name: "Render a 4:5 and a square version in AdRender"
    text: "Pick a template, choose Portrait and Square in Settings, set variations and press Render."
faq:
  - q: "What size should a Threads ad be?"
    a: "Meta's developer docs say Threads accepts images and video from 1.91:1 to 9:16, but anything taller than 4:5 is cropped and centered to 4:5, and images must be at least 500 pixels wide. A 4:5 image such as 1080 x 1350 shows in full."
  - q: "Can I run carousel ads on Threads?"
    a: "Yes. Meta supports static image carousels in the Threads feed. Each card is shown as a 1:1 square, so cards in other shapes are center-cropped. Make the cards square to keep control of what is seen."
  - q: "Do I need a Threads account to advertise on Threads?"
    a: "Meta's Threads ads page says ads are tied to a Threads account. If you do not have one, your Instagram account is used by default, or your Facebook Page if there is no Instagram account."
  - q: "Do Threads ads have a call-to-action button?"
    a: "Meta says the Threads feed ad design has no explicit call-to-action button. People reach your site by tapping the headline or, for image and carousel ads, the media. You still choose a call to action for your other placements."
related:
  - /guides/instagram-feed-ad-4x5
  - /guides/facebook-carousel-ad
  - /lp/meta-ads-maker
  - /lp/instagram-ad-maker
  - /guides/jewelry-ad-examples
---

**Threads ads are image, video or carousel ads that run in the Threads home feed through a normal Meta campaign. Make single images and videos at 4:5 (for example 1080 x 1350) because anything taller is cropped to 4:5, make carousel cards square because Threads crops them to 1:1, and keep images at least 500 pixels wide. Then make sure the Threads feed placement is switched on in the ad set.** There is no separate Threads ad tool. You extend a campaign you already run in Ads Manager, so the work is mostly about making creative that survives Threads' crops and reads well in a text-first feed.

## Before you start

- **A Meta campaign.** Threads ads are set up in Meta Ads Manager, alongside Facebook and Instagram.
- **An identity for the ad.** Meta's Threads ads page says ads are associated with a Threads account. If you have none, your Instagram account is used by default, or your Facebook Page if you have no Instagram account. Meta's developer docs add that the linked Instagram account must be able to run Instagram ads.
- **Creative in the right shape.** A 4:5 image or video and a square set of carousel cards cover the crops.
- **A mobile check.** Meta's Threads ads page says Threads ads deliver on mobile only, so preview on a phone.

## Threads ad specs

From Meta's Threads ads page, its developer docs for Threads ads and its October 2025 developer post on new Threads formats, checked December 2026:

| Spec | What Meta says |
| --- | --- |
| Formats | Single image, video and image carousel |
| Where they show | The Threads home feed, between organic posts, on mobile |
| Image and video shapes | 1.91:1 to 9:16 accepted |
| Cropping | Taller than 4:5 is cropped and centered to 4:5. 1.91:1 to 4:5 is not altered |
| Carousel cards | Shown at 1:1. Other shapes are center-cropped |
| Minimum image width | 500 pixels |
| Caption | Up to 1,000 characters, with 80 to 160 recommended in the developer docs |
| Video sound | Off by default until the viewer taps |
| Call to action | No explicit button in the Threads feed design |

Meta does not list separate file size or video length limits for Threads on these pages, so the usual Meta limits for your campaign apply. Check the current specs in Ads Manager before a large upload.

## How the crops change your design

The crop rules are the part that catches people out.

- **A 9:16 Story or Reels ad** is accepted, but Threads shows only the middle 4:5 of it. Text near the top or bottom of a vertical ad, where Story layouts usually put the headline and offer, gets cut off.
- **A 4:5 feed ad** shows in full. If you already make Instagram feed ads at 4:5, those carry over cleanly. The [Instagram feed ad guide](/guides/instagram-feed-ad-4x5) covers that layout.
- **A wide 1.91:1 image** shows in full but takes up little space on a phone.
- **Carousel cards** become squares. A 4:5 card loses its top and bottom, so build carousel cards at 1:1 from the start. The [Facebook carousel guide](/guides/facebook-carousel-ad) covers card structures that work.

### The same ad in three shapes

The necklace belongs to an example brand we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/fashion/sizes/9x16.webp | Two stone pendants on violet with "Crafted For The Bold", tall Story size | 9:16 | 1080x1920
ad: /ad-packs/fashion/sizes/4x5.webp | Two stone pendants on violet with "Crafted For The Bold", portrait | 4:5 | 1080x1350
ad: /ad-packs/fashion/sizes/1x1.webp | Two stone pendants on violet with "Crafted For The Bold", square | 1:1 | 1080x1080
caption: Threads would show only the middle of the first one. The second shows in full, and the third is the shape for carousel cards.
```

## How to set up a Threads ad in Ads Manager

1. **Open or create a campaign.** Meta's developer docs list Awareness, Traffic, Engagement and Sales as the objectives that work with the Threads feed placement.
2. **Go to the ad set placements.** Meta's Threads page says Advantage+ placements include Threads feed by default. If you use Manual placements, tick Threads feed.
3. **Check duplicated campaigns.** Meta notes that a duplicated campaign keeps its manual placement choices, so you may need to add Threads feed yourself.
4. **Add the creative at the ad level.** Use your 4:5 image or video, or square carousel cards. Meta also supports placement asset customization for images and video, so you can give Threads its own version; the October 2025 post says carousels were not yet supported for this.
5. **Write the caption and headline.** The headline is what people tap to reach your site, so make it say what they get.
6. **Preview the Threads placement** and publish.

## What works in the Threads feed

Threads is mostly text and conversation, so an ad that looks like a polished banner stands out in the wrong way.

1. **Lead with a sentence, not a logo.** A short caption that sounds like a post, such as a plain statement of the problem the product solves.
2. **One clear image.** The product in use, a close-up, or a simple text card with one line.
3. **Put the offer in the headline.** With no call-to-action button in the Threads design, the headline carries the click.
4. **Make video work muted.** Meta says video sound is off by default on Threads, so open on the product and add on-screen text. The [video hooks guide](/guides/write-video-ad-hooks) covers the first seconds.
5. **Expect replies.** Meta says tapping the caption expands the post and shows replies, so keep an eye on comments while the ad runs.

## Common mistakes

- **Reusing a 9:16 Story ad as is.** Its top and bottom text gets cropped.
- **4:5 carousel cards.** They are cropped to squares.
- **A caption written like a banner.** Long lists of benefits and capital letters look out of place in a conversation feed.
- **Forgetting Manual placements.** If your campaign uses Manual placements, Threads feed is only on if you tick it.

## Render Threads-ready ads in AdRender

AdRender's sizes include Portrait (1080 x 1350) and Square (1080 x 1080), which match the 4:5 Threads image and the 1:1 carousel card. You start from a real ad that is already running, picked from 100M+ in the template library.

1. **Scan your brand.** In Brands & Campaigns press Add, type your website and press Scan. Your logo, colors, voice and products fill in, and each product gets ad copy lines with a performance score and a safety check, which you can use as Threads captions and headlines. Shopify stores can connect and sync products on every plan.
2. **Pick a template.** Search Templates by niche and filter by Facebook or Instagram, since Threads runs the same Meta creative. Press Use on an ad whose layout keeps its text in the middle.
3. **Choose brand and product** in the cockpit, and add a product photo with + if you want a specific shot.
4. **Choose sizes.** In Settings pick Portrait for single image ads and Square for carousel cards, plus the number of variations. For a full carousel, the Carousel Gallery skill renders carousel and gallery ads from the same brand and product setup.
5. **Press Render.** The ads appear in the Ready tab and in My Ads Library with no watermark on any plan.
6. **For video**, press Use on a 4:5 or 1:1 video template. AdRender's video matches the reference clip's aspect ratio and length, up to 45 seconds, so a 4:5 reference gives a 4:5 video that Threads shows uncropped.

## What it costs in AdRender

The token cost is shown before you render, and failed renders are refunded. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads, and Growth is $49 for 400 tokens, up to 400 image ads or 33 video ads. Pro is $99 and Scale $299 for higher volume.

## Next step

Take your best Instagram feed ad, render a 4:5 and a square version of it in AdRender, and check that Threads feed is in the placements of your next campaign. Compare the Threads results in the placement breakdown after a week. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-threads-ad)

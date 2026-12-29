---
title: "Instagram carousel ad specs: sizes, card count and placements"
description: "Instagram carousel ad specs from Meta's ads guide: 4:5 or 1:1 Feed cards, 9:16 in Stories and Reels, 2 to 10 cards, and how to render the cards in AdRender."
category: Platform and format guides
slug: instagram-carousel-ad
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 16
steps:
  - name: "Decide where the carousel runs"
    text: "Instagram Feed, Stories and Reels each want a different card shape, so pick the placements first."
  - name: "Choose the card shape"
    text: "4:5 for image-only Feed carousels, 1:1 if any card is a video, and 9:16 for Stories and Reels."
  - name: "Make 2 to 10 cards"
    text: "At least 1080 x 1080 pixels in Feed and 1080 x 1920 in Stories, JPG or PNG up to 30 MB."
  - name: "Keep Stories cards inside the safe zone"
    text: "Leave about 14 percent at the top, 35 percent at the bottom and 6 percent on each side free of text and logos."
  - name: "Render the set in AdRender"
    text: "Pick one template, choose Portrait, Square or Story/Reel in Settings and render one card per product."
faq:
  - q: "What size is an Instagram carousel ad?"
    a: "Meta's ads guide lists 4:5 for image-only carousels in Instagram Feed, 1:1 when the carousel contains video, and 9:16 at 1080 x 1920 or larger in Instagram Stories, as of December 2026."
  - q: "How many cards can an Instagram carousel ad have?"
    a: "2 to 10 cards in Instagram Feed, Stories and Reels, according to Meta's ads guide. In Stories, one to three cards play automatically before people tap to see the rest."
  - q: "Can I mix videos and images in an Instagram carousel ad?"
    a: "Yes, but Meta's ads guide says carousels that contain video are only supported at 1:1 in Instagram Feed, so the whole set should be square. Video cards in Feed can run 1 second to 2 minutes, and in Stories 1 to 15 seconds."
  - q: "How long can the text on an Instagram carousel ad be?"
    a: "Meta's ads guide lists 125 characters of primary text for Feed and Stories carousels, a 40-character headline in Stories, and up to 30 hashtags in Feed."
related:
  - /guides/facebook-carousel-ad
  - /guides/instagram-feed-ad-4x5
  - /guides/instagram-story-ad-9x16
  - /lp/instagram-ad-maker
  - /solutions/full-catalog-scale
  - /guides/fashion-ad-pack
---

**An Instagram carousel ad holds 2 to 10 cards. In Instagram Feed, use 4:5 cards when every card is an image and 1:1 when any card is a video, at 1080 x 1080 pixels or larger. In Instagram Stories and Reels, use 9:16 cards, at least 1080 x 1920 in Stories, and keep text out of the top 14 percent, the bottom 35 percent and 6 percent on each side.** The shape is the part that differs from Facebook. How to plan the cards and set the ad up in Ads Manager is the same, and the [Facebook carousel ad guide](/guides/facebook-carousel-ad) covers it.

## Instagram carousel specs by placement

From Meta's ads guide, checked December 2026:

| Spec | Instagram Feed | Instagram Stories | Instagram Reels |
| --- | --- | --- | --- |
| Cards | 2 to 10 | 2 to 10 | 2 to 10 |
| Ratio | 4:5 image-only, 1:1 with video | 9:16 | 9:16 |
| Resolution | At least 1080 x 1080 | At least 1080 x 1920 | Listed as at least 1080 x 1080 |
| Image file | JPG or PNG, up to 30 MB | JPG or PNG, up to 30 MB | JPG or PNG, up to 30 MB |
| Video file | MP4, MOV or GIF, up to 4 GB | MP4, MOV or GIF, up to 4 GB | Not listed |
| Video length | 1 second to 2 minutes | 1 to 15 seconds | Not listed |
| Ratio tolerance | 1 percent | 1 percent | 1 percent |
| Primary text | 125 characters | 125 characters | Not listed |
| Headline | Not listed | 40 characters | Not listed |
| Landing page URL | Required | Required | Each card can have its own link |

Two details stand out:

- **Feed shape depends on video.** Meta's guide says that, currently, carousels containing videos are only supported at 1:1 in Instagram Feed. One video card makes the whole carousel square. Boosted video carousels are the exception, at 1:1 or 4:5.
- **Reels pairs 9:16 with a square minimum.** The Reels page lists a 9:16 ratio and a resolution of at least 1080 x 1080 without explaining the mix. Building at 1080 x 1920 meets both.

Meta's carousel guide also lists Instagram Explore home among the placements for the format. Check its preview in Ads Manager if you leave it on.

## The card shape decides the design

A carousel built for Facebook Feed uses 1:1 cards. On Instagram Feed, an image-only carousel at 4:5 is taller and takes more of the screen, the same reason the [Instagram feed ad guide](/guides/instagram-feed-ad-4x5) recommends 4:5 for single images. That makes the decision simple:

- **Images only, Feed:** build 4:5 cards, 1080 x 1350 or 1440 x 1800.
- **Any video, Feed:** build every card at 1:1, 1080 x 1080.
- **Stories or Reels:** build 9:16 cards, 1080 x 1920 or 1440 x 2560.
- **One carousel for Facebook and Instagram Feed:** 1:1 works in both. If Instagram matters most, make a separate 4:5 set.

Do not crop a square design to 4:5 or a 4:5 design to 9:16. Text that sat in the middle ends up near an edge, and in Stories it ends up under the button.

### Three 4:5 cards from one brand

A range carousel: one product per card, one look across all of them. The label is an example we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/fashion/ads/wom-5.webp | The cobalt gown against a sand-colored wall with the headline "Made To Turn Heads"
ad: /ad-packs/fashion/ads/men-4.webp | A man seated in the varsity jacket, shot from above, with the logo and the brand name in white
ad: /ad-packs/fashion/ads/str-2.webp | A man in the washed black tee and a cap carrying a gym bag, headline "Street style for what's next"
caption: Three cards at 4:5. Each one makes sense alone, which matters because many people only see the first.
```

## How Stories carousels behave

Stories carousels act differently from Feed carousels:

- **Only the first one to three cards play automatically.** Meta's guide says people tap to expand the Story to see the rest, and by default the number shown varies by viewer. To fix the number, choose Instagram Stories as the only placement for that ad.
- **Video cards are short.** 1 to 15 seconds each.
- **The safe zones apply to every card.** Meta asks you to keep about 14 percent at the top, 35 percent at the bottom and 6 percent on each side free of text, logos and key elements, so the profile icon and the call-to-action button do not cover them. The [Instagram Story ad guide](/guides/instagram-story-ad-9x16) shows the safe box in pixels.

So the first three cards carry the ad. Put the strongest product or the hook there, not a title card.

## Feed card order

Meta's guide says carousel ads may use custom positioning, where delivery shows each person the card they are most likely to respond to first, while the order of the rest stays the same. If your cards tell a story in a fixed order, check that setting when you build the ad.

## Make an Instagram carousel ad

1. **Pick the placements.** Feed only, Stories only, or both with two sets of cards.
2. **Choose one idea for all the cards:** a product range, steps, features or a story.
3. **Build the cards at the right shape.** Same fonts, colors and layout on every card.
4. **Write the primary text** for the whole ad and a short headline per card where the placement shows one.
5. **Add a link per card** in Ads Manager, so each product card goes to its own page.
6. **Preview on a phone.** Swipe Feed cards and tap through Stories cards before you publish.

## Common mistakes

- **One square set everywhere.** It works in Feed, but leaves bars or crops in Stories.
- **A 4:5 Feed set with one video card added.** Meta then supports only 1:1, so the set has to be rebuilt.
- **Key text at the bottom of a Stories card.** The button sits there.
- **A long Stories carousel.** Many people only see the first one to three cards.

## Render the cards in AdRender

AdRender renders the card images and videos. You assemble the carousel and links in Ads Manager.

1. **Set up your brand.** In Brands & Campaigns press Add, type your website and press Scan. Each product gets ad copy lines, including headlines and calls to action, each with a performance score and a safety check, which gives you card headlines to trim.
2. **Add the products.** Connect your Shopify store so the catalog syncs, on every plan including Free, or use Import from URL in the campaign.
3. **Choose how to build the cards.** Use the Carousel Gallery skill in the cockpit, or pick one template from the 100M+ real running ads in Templates, searchable by niche and platform, and render it once per product so every card shares one layout.
4. **Pick the sizes before you Render.** In Settings choose Portrait (1080 x 1350) for an image-only Feed carousel, Square (1080 x 1080) if any card is a video, and Story/Reel (1080 x 1920) for Stories and Reels. Choosing several sizes renders each shape for its own frame rather than cropping one.
5. **Press Render.** Renders run concurrently, 10 at a time on Free and 30 on Solo, so a ten-card set renders together. Review the cards side by side in My Ads Library, with no watermark on any plan.

For video cards in Stories, start from a reference clip of 15 seconds or less. AdRender's video follows the reference clip's length, up to 45 seconds, and its aspect ratio.

## What it costs in AdRender

A ten-card image carousel is ten image ads, and the token cost shows before you render. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, up to 400 image or 33 video ads. Pro is $99 and Scale is $299. The Free plan has 12 tokens a month with no card.

## Next step

Render one 4:5 set for Feed and one 9:16 set for Stories from the same template and products, then run them as two ads in the same ad set. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-instagram-carousel-ad)

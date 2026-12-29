---
title: "X (Twitter) carousel ad specs and how to make one"
description: "X carousel ad specs from X's ads help: 2 to 6 image or video cards, 1:1 or 1.91:1, one ratio per carousel, 70-character headlines and multi-destination cards."
category: Platform and format guides
slug: x-carousel-ad
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 24
steps:
  - name: "Choose single or multi-destination"
    text: "Single-destination carousels send every card to one website or app. Multi-destination carousels give each card its own website link and headline."
  - name: "Make 2 to 6 cards in one shape"
    text: "Use 1:1 at 800 x 800 or larger for any carousel, or 1.91:1 for images and 16:9 for videos. All cards in a carousel share one ratio."
  - name: "Write the post copy and headlines"
    text: "Post copy is shared by every card. Website headlines can be up to 70 characters, and about 50 avoids truncation on most devices."
  - name: "Build it in the Post composer"
    text: "In X Ads Manager choose Carousel as the post type, Website or App as the functionality, upload at least two assets and set each card's position."
  - name: "Render matching cards in AdRender"
    text: "Render one template once per card in the Square size, or square video templates for a video carousel."
faq:
  - q: "How many cards can an X carousel ad have?"
    a: "Between 2 and 6. Each card can be an image or a video, and X's composer asks for at least two assets."
  - q: "What size should X carousel images be?"
    a: "X's ad specs recommend 800 x 800 pixels for 1:1 and 800 x 418 for 1.91:1 image carousels, and 800 x 800 for 1:1 or 800 x 450 for 16:9 video carousels. X's carousel page describes image and video carousels as 1:1, so square is the safe choice."
  - q: "Can I mix images and videos in an X carousel?"
    a: "Yes, as long as every card uses the same aspect ratio, for example a 1:1 image with a 1:1 video. X says carousels that mix images and video cannot use the Video Views objective."
  - q: "Can each card link to a different page?"
    a: "Yes, with a multi-destination carousel. It can link to up to six different website destinations, and each card can have its own headline. It is not available for app destinations."
  - q: "Can I edit an X carousel after it is published?"
    a: "Only partly. X's composer page says you can edit the ad name, media with restrictions, the website headline and the URL, but not the media type, the number of assets, the aspect ratio or the order of the cards. X's carousel page says a published carousel cannot be edited, so plan to rebuild it for bigger changes."
related:
  - /guides/x-image-ad
  - /guides/x-video-ad
  - /guides/linkedin-carousel-ad
  - /guides/facebook-carousel-ad
  - /guides/ad-sizes-cheat-sheet
  - /lp/every-ad-size
  - /guides/ai-product-shots
---

**An X carousel ad is a promoted post with 2 to 6 swipeable cards, each an image, a video or a mix of both, all in one aspect ratio. Square 1:1 at 800 x 800 pixels or larger works for image and video carousels, 1.91:1 (800 x 418) is also listed for images and 16:9 (800 x 450) for videos, and website headlines can be up to 70 characters.** You can send every card to one website or app, or, with a multi-destination carousel, give each card its own web link and headline.

## Before you start

- **An X Ads account.** Carousels are built in the Post composer in X Ads Manager, or through the X Ads API.
- **A reason to swipe.** Several products, one product from several angles, steps in a process, or a story with a beginning, middle and end.
- **Two to six assets in one shape.** Decide the ratio before you design, because it cannot be changed after publishing.
- **Destinations.** One website or app, or up to six web pages for a multi-destination carousel.

## X carousel ad specs

From X's creative ad specifications and its carousel ads page, checked December 2026.

| Spec | X's ads help |
| --- | --- |
| Cards | 2 to 6, images, videos or both |
| Image carousel size | 800 x 800 at 1:1, or 800 x 418 at 1.91:1 recommended |
| Video carousel size | 800 x 800 at 1:1, or 800 x 450 at 16:9 recommended |
| Ratio | One ratio for the whole carousel. Mixed media must match, for example a 1:1 image with a 1:1 video |
| Video files | MP4 or MOV. X's carousel page recommends videos under 15 seconds |
| Post copy | One post copy for all cards. Posts can be up to 280 characters, with 23 used by each link |
| Website headline | Up to 70 characters. About 50 avoids truncation on most devices |
| URL | Must start with http:// or https:// |
| Destinations | One web or app destination, or up to six websites with multi-destination |
| Card order | Set manually, positions 1 to 6. No automatic ordering |

X's carousel section does not list separate file size limits. The limits for single ads are PNG or JPEG up to 5 MB for images and MP4 or MOV up to 1 GB for video, with under 30 MB recommended. Staying inside those, and well under them, is the safe choice. The [X image ad guide](/guides/x-image-ad) and [X video ad guide](/guides/x-video-ad) have the full single-ad specs.

**On the ratio:** X's spec page lists 1.91:1 for image carousels, while its carousel ads page describes image and video carousels as 1:1. Square appears in both, so use 1:1 unless you have a reason not to.

## Single-destination or multi-destination

| | Single-destination | Multi-destination |
| --- | --- | --- |
| Links | One website or app for every card | Up to six different websites, one per card |
| Headlines | One website headline | A headline per card |
| Post copy | One for the carousel | One for the carousel |
| App destinations | Yes | No |
| Objectives | App, Website traffic, Video views, Engagement, Reach | Website traffic, Video views, Engagement, Reach |

Use **single-destination** when the cards tell one story that ends at one page, such as a product launch or an app install. Use **multi-destination** when each card is a different product or offer. X suggests customizing headlines and URLs so each card leads to its own landing page.

One limit to remember: X says carousels that mix images and video are not supported for the Video Views objective.

## Build the carousel in the Post composer

From X's Post composer page, checked December 2026:

1. **Name the ad.** Internal only, up to 80 characters.
2. **Write the post copy.** Optionally set who can reply.
3. **Choose the format.** Post type **Carousel**, and functionality **Website** or **App**. Carousels must use one of the two.
4. **Add media.** Upload at least two assets, or pick them from Media Studio. Set each card's position.
5. **Fill in the destination.** For Website, a headline and a URL. For App, a call to action (Install, Play, Shop, Book, Connect, Order or Open), the app store and the platform.
6. **Preview.** The composer shows previews for the timeline, search and profiles.
7. **Publish, schedule or save.** You can run the carousel as an organic post or as promoted-only.

Check the order and the ratio before you publish. X's composer page says the media type, number of assets, aspect ratio and card order cannot be edited on a published post, and its carousel page says a published carousel cannot be edited. What you can still change, according to the composer page, is the ad name, the media within limits, the website headline and the URL.

## What makes a good X carousel

X's carousel page lists a few practices:

1. **Use every part.** Pair each visual with a headline, description and call to action.
2. **Tell a story.** Give the cards a beginning, middle and end, so swiping feels like progress.
3. **Match the cards to the audience.** X suggests product imagery for people who have visited your product pages and broader images for people who have not.
4. **Feature the product and its benefit.** Keep the product visible and the benefit simple on every card.

A few more that follow from how carousels display:

- **The first card is the ad.** Most people decide on card one. Lead with the product or the strongest claim, not a logo.
- **Keep one visual style.** Same background, type and layout across cards, so the set reads as one ad.
- **Short post copy.** X's best practices say its best performing ads use 50 to 100 characters, and the copy is shared by every card.
- **Write headlines to about 50 characters** so they show in full.

X's carousel page also cites Nielsen Brand Effect studies (US, UK, Japan and Canada, 2015 to 2018) that using three or more ad formats raised campaign awareness by 20 percent and purchase intent by 7 percent compared with one format. That is X's citation of older research, but it is a reason to run a carousel next to your single image and video ads rather than instead of them.

### Four cards that belong together

The products belong to an example brand we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/beauty/products/stick.webp | Open magenta color stick with its cap beside it | Card 1 | 1080x1080
ad: /ad-packs/beauty/products/mascara.webp | Open mascara in a violet and magenta tube | Card 2 | 1080x1080
ad: /ad-packs/beauty/products/brushes.webp | Five makeup brushes in a gold cup | Card 3 | 1080x1080
ad: /ad-packs/beauty/products/bag.webp | Quilted violet makeup bag | Card 4 | 1080x1080
caption: The color, the lashes, the tools, and the bag it all goes in. One visual style on every card.
```

## Common mistakes

- **Mixed ratios.** A 1:1 image next to a 16:9 video will not work. One ratio per carousel.
- **Wrong card order.** It cannot be changed after publishing, so check it in the preview.
- **Long headlines.** Over about 50 characters they may be cut on some devices.
- **Mixed media with a Video Views goal.** X does not support that combination.
- **Multi-destination for an app.** Multi-destination carousels are web only.

## Render the carousel cards in AdRender

AdRender makes the card images and videos. You build the carousel and run it in X Ads Manager. AdRender does not publish ads, run campaigns or manage ad accounts.

AdRender's Square size is 1080 x 1080, the same 1:1 shape as X's 800 x 800 recommendation and larger. Its Feed Banner size, 1200 x 628, matches the 1.91:1 option for image carousels. Images can be rendered at 1K, 2K or 4K, and a lower resolution keeps files smaller for X.

1. **Scan your brand.** In Brands & Campaigns press Add, type your website and press Scan, or connect your Shopify store so products sync, on every plan including Free. Each product gets hooks, headlines and calls to action with a performance score and a safety check. Trim headlines to about 50 characters.
2. **Choose how to build the cards.** Use the Carousel Gallery skill in the cockpit for carousel and gallery ads, or search templates from 100M+ real ads by niche, press Use on one, and render it once per card or per product so the set shares one layout.
3. **Pick one size for the set.** In Settings choose Square for a 1:1 carousel, or Feed Banner for 1.91:1 images, then press Render. The token cost shows before you render.
4. **For video cards,** switch Templates to video and press Use on square templates of 15 seconds or less. AdRender's video matches the reference video's aspect ratio, so square templates give square videos that sit next to square image cards. Clone and Playground renders do not keep the reference ad's music, so add sound in your editor if you want it.
5. **Download from My Ads Library.** There is no watermark on any plan. Check each image is PNG or JPEG and well under 5 MB before you upload.

Several renders run at once, from 10 concurrent renders on Free to unlimited on Scale, so a six-card set renders together.

## What it costs in AdRender

Each image card is one image ad, and video is priced per second. The token cost is shown before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads, Growth is $49 for 400 tokens, Pro is $99 and Scale is $299.

## Next step

Render a four-card square carousel for your best sellers as a multi-destination ad, one card per product page, and run it next to a single image ad for the same audience. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-x-carousel-ad)

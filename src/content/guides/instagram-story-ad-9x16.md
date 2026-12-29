---
title: "How to make an Instagram Story ad that respects the safe zones"
description: "Instagram Story ad specs, the safe zones Meta asks you to keep clear, a layout that works in a full-screen tap-through format, and how to render 9:16 Story ads in AdRender."
category: Platform and format guides
slug: instagram-story-ad-9x16
date: 2026-12-11
checked: December 2026
review: false
batch: 2
order: 6
steps:
  - name: "Set a 1440 x 2560 canvas"
    text: "Build the Story ad at 9:16, the size Meta recommends."
  - name: "Mark the safe zones"
    text: "Keep about 14 percent at the top, 35 percent at the bottom and 6 percent on each side free of text and logos."
  - name: "Put the hook in the upper middle"
    text: "Place the headline and product in the area people see first, above the call to action."
  - name: "Leave the bottom for the button"
    text: "Instagram shows the call to action at the bottom, so keep that space clear."
  - name: "Render matching sizes"
    text: "In AdRender, pick a template, choose 9:16 with any other sizes, and press Render."
faq:
  - q: "What size is an Instagram Story ad?"
    a: "Meta's ads guide recommends 9:16 at 1440 x 2560 pixels, with a minimum width of 500 pixels. Images can be JPG or PNG up to 30 MB."
  - q: "What are the Instagram Story safe zones?"
    a: "Meta asks you to keep roughly the top 14 percent, the bottom 35 percent and 6 percent on each side free of text and logos, because the profile name, progress bar and call to action sit there."
  - q: "Can I use a 4:5 feed image in Stories?"
    a: "Meta can fit it in with a filled background, but it will not use the full screen. A separate 9:16 version almost always looks better."
  - q: "Do the same safe zones apply to Reels ads?"
    a: "Yes. Meta's ads guide gives the same guidance for Instagram Reels: keep about 14 percent at the top, 35 percent at the bottom and 6 percent on each side free of key text and logos."
related:
  - /solutions/instagram-ad-maker
  - /lp/instagram-ad-maker
  - /lp/every-ad-size
  - /guides/womens-clothing-ad-examples
---

**Make Instagram Story ads at 9:16, 1440 x 2560 pixels, and keep roughly the top 14 percent, the bottom 35 percent and 6 percent on each side free of text and logos. Put the product and the hook in the space that is left, and let Instagram's call-to-action button sit in the bottom area.** Stories are full screen and fast, so one message per frame works better than a busy layout.

## Instagram Story ad specs

From Meta's ads guide in December 2026:

| Spec | Instagram Stories image |
| --- | --- |
| Ratio | 9:16 |
| Recommended size | 1440 x 2560 pixels |
| Minimum width | 500 pixels |
| File | JPG or PNG, up to 30 MB |
| Ratio tolerance | 1 percent |
| Primary text | About 125 characters |

For video Story ads, Meta recommends the same 9:16 shape. Video specs for vertical placements are covered in the guide on Instagram Reels ads.

## Why the safe zones matter

Instagram draws its own interface on top of a Story ad. The progress bar, your profile picture and the Sponsored label sit at the top. The call-to-action button and the reply area sit at the bottom. Anything you place there can be covered.

Meta's guidance, as a share of the frame:

- **Top 14 percent:** keep clear. On a 1440 x 2560 canvas that is about 360 pixels.
- **Bottom 35 percent:** keep clear of key text and logos. That is about 900 pixels.
- **6 percent on each side:** about 86 pixels.

That leaves a box in the upper middle of the frame, roughly 1268 x 1300 pixels, for the message that matters. The product photo can extend outside it, but words, prices and your logo should stay inside.

## A layout that works

1. **Fill the background.** A full-bleed photo or a solid brand color. White space at the edges reads as an unfinished ad.
2. **Headline in the upper part of the safe box.** One short line, big enough to read without zooming.
3. **Product in the middle.** Large, and with a clear shape against the background.
4. **One line of proof or the offer** below the product, still inside the safe box.
5. **Leave the bottom area quiet.** A soft gradient or plain background lets Instagram's button stand out.

If you need to say more than one thing, split it across a video or several cards rather than crowding one frame.

### Three finished Story ads

Rendered at 9:16 in AdRender, each from a real ad and a product photo. The label is an example we set up with our own logo.

```adset
ad: /ad-packs/fashion/sizes/story-gown.webp | A woman in the cobalt gown on a sand-colored wall, "Made To Turn Heads" across the middle, full 9:16 height
ad: /ad-packs/fashion/sizes/story-tee.webp | A man running in the washed black tee under a dark blue sky, "Labor Day sale, 40% off" above him, full 9:16 height
ad: /ad-packs/fashion/sizes/story-sneaker.webp | A woman in violet in front of a huge moon wearing the sneakers, "Orbit, $129" beside her, full 9:16 height
caption: The headline sits in the middle or the upper part, and the bottom stays quiet for the button.
```

In the second one the sky is the empty space, so the offer reads at once. In the third the product is small, but the pose and the light lead you down to it.

## Mistakes to avoid

- **A feed ad dropped into Stories.** Meta can place a 4:5 image on a filled background, but it looks small and borrowed next to native Stories.
- **Text at the very bottom.** It ends up under the button.
- **Tiny type.** Stories are seen at arm's length and for a second or two.
- **Many offers at once.** Pick one.

## Render Story ads in AdRender

AdRender renders the Story size from the same setup as your feed ads, and you start from a real ad that is already running rather than a blank 9:16 frame.

1. **Scan your brand** in Brands & Campaigns: press Add, type your website, press Scan.
2. **Pick a template.** Search the 100M+ real ads in Templates for Story ads in your niche, or press Use on a feed ad you like and render it in 9:16 as well.
3. **Choose your product and sizes.** In the cockpit pick the brand and product. In Settings choose 9:16, plus 4:5 and 1:1 if you want the full set for one campaign.
4. **Press Render.** Each size is rendered for its own shape rather than stretched or cropped from one image.
5. **Check the safe zones** on the finished ad before you upload. If something important sits at the very top or bottom, render another variation or add a note such as "keep text in the center".

Rendering several variations of the same Story ad is a quick way to test headlines. The [Instagram ad maker page](/lp/instagram-ad-maker) shows the sizes side by side.

## Image or video for Stories

Image Story ads are quick to make and easy to test. Video Story ads can hold attention longer and show the product in use. In AdRender, video templates follow the same path: press Use on a 9:16 video ad and AdRender remakes it for your brand, up to 45 seconds and matched to the reference clip's length and shape. Video costs more tokens than an image, and the cost is shown before you render.

## What it costs

On AdRender's Free plan you get 12 tokens a month and no card is needed. Solo is $19 a month with 150 tokens, Growth $49 with 400, Pro $99 with 1,000 and Scale $299 with 3,500. If a render fails, the tokens go back to your account.

## Next step

Render your next campaign in 9:16 and 4:5 together, and give Stories their own ad instead of a resized feed image. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup)

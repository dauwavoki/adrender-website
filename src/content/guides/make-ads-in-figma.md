---
title: "How to make ad creatives in Figma (and when AdRender is faster)"
description: "Set up frames for each ad size in Figma, build a reusable layout, and export PNG or JPG files at the right scale, then see where AdRender saves the resizing work."
category: Make ads in other tools
slug: make-ads-in-figma
date: 2026-12-11
checked: December 2026
review: false
batch: 2
order: 3
steps:
  - name: "Create one frame per ad size"
    text: "Use the Frame tool and type the exact width and height for each placement, such as 1440 x 1800 for a 4:5 feed ad."
  - name: "Build the master layout"
    text: "Design the strongest size first with your product, headline, logo and call to action."
  - name: "Adapt the other sizes"
    text: "Copy the layout into each frame and rearrange it so nothing important sits in a platform's safe zone."
  - name: "Export each frame"
    text: "Add an export setting, pick PNG or JPG and a scale, then export the frames."
  - name: "Render the same set in AdRender"
    text: "Pick a template, choose your brand, product and sizes, and press Render."
faq:
  - q: "Does Figma have ad size presets?"
    a: "Figma's Frame tool shows presets in the right sidebar for common screens and assets. For ads it is safer to type the exact width and height your ad platform recommends, because those sizes change more often than presets do."
  - q: "Should I export ads from Figma as PNG or JPG?"
    a: "Both are accepted by Meta, TikTok, Pinterest and LinkedIn for image ads. JPG keeps files smaller for photos. PNG keeps sharp text and flat colors clean. Google display ads uploaded as images must stay under 150 KB, which usually means JPG."
  - q: "What scale should I export at?"
    a: "If your frame is already the platform's recommended size, export at 1x. If you designed at half size, export at 2x. Figma lets you pick a preset scale or type a width or height."
  - q: "Is AdRender a replacement for Figma?"
    a: "Not for design work in general. AdRender is built for ad creatives: it remakes a real running ad in your brand and renders every size you pick, so you skip the manual resizing step."
related:
  - /blog/why-adrender-doesnt-feel-like-figma
  - /lp/built-for-designers-too
  - /lp/every-ad-size
  - /guides/jewelry-ad-examples
---

**To make ads in Figma, create one frame per ad size with exact dimensions, design the strongest size first, adapt the layout to each other frame, then export each frame as PNG or JPG at the right scale.** Figma gives you full control, and the price of that control is that every size and every variation is a manual job. AdRender renders the sizes for you from one setup, which helps once you need many ads rather than one perfect one.

## Before you start

- **A Figma file and your brand assets.** Logo files, brand colors as styles, fonts, and clean product images with transparent or plain backgrounds.
- **The sizes you need, in pixels.** Common ones in December 2026:
  - Facebook and Instagram Feed: 4:5 at 1440 x 1800, per Meta's ads guide.
  - Instagram Stories and Reels: 9:16 at 1440 x 2560.
  - Pinterest: 2:3 at 1000 x 1500, per Pinterest's ad specs.
  - LinkedIn single image: 1200 x 628 or 1200 x 1200, per LinkedIn's specs.
  - Google display banners: fixed sizes such as 300 x 250, 728 x 90 and 160 x 600, under 150 KB each.
- **The copy.** Headline, short supporting line and call to action. Keep a text file of them, because you will paste the same words into several frames.

## Make ads in Figma

1. **Create a frame for each size.** Press F for the Frame tool. The right sidebar shows presets, but for ads it is more reliable to draw any frame and type the exact width and height in the properties panel. Name each frame after its placement, for example "IG feed 4x5".
2. **Design the master size first.** Most teams start with 4:5, since it is the main feed shape on Meta. Place the product, headline, logo and call to action, and keep text large enough to read on a phone.
3. **Turn repeated parts into components.** Make the logo lockup, the call-to-action button and the price tag components. When you change the master, every size updates.
4. **Adapt the layout to each frame.** Copy the master into the other frames and rearrange rather than scale. A 9:16 story needs the key message in the middle, with the top and bottom kept clear for the platform's interface. A 728 x 90 banner needs a single line and a logo.
5. **Check the safe zones.** For Stories and Reels, Meta asks you to keep roughly the top 14 percent, the bottom 35 percent and 6 percent on each side free of key text and logos. A rectangle on a hidden layer marking those areas helps.
6. **Add export settings.** Select a frame, go to the Export section of the properties panel and press +. Choose PNG or JPG. Pick a scale preset or type a width or height. You can add a suffix so files from different scales do not overwrite each other.
7. **Export and check file size.** Export the frames and look at the file sizes. Meta allows images up to 30 MB, but Google's uploaded display ads must be 150 KB or less, so banners often need JPG and simple artwork.

## Where Figma works well

Figma is the right tool when you need a precise, original layout, when a brand team wants to sign off every pixel, or when an ad is part of a larger design system. Designers already working in Figma can build a solid ad template there and reuse it.

The cost shows up at volume. Five sizes for three products in four variations is sixty frames to adapt by hand. Each new hook means editing all of them again.

## Same result in AdRender

AdRender is not a general design tool. It is made for one job: ad creatives in your brand, in the sizes you need. You start from one of 100M+ real ads that are already running, not from an empty frame.

Here is one from our example brand. In Figma this is a photo shoot, a cut-out and a few hours of layout. Here it was a template, a product photo and a short note.

```pair
id: JEW-4
template: /ad-packs/fashion/templates/jew-4.webp | Hand holding five patterned snake chains in different colors in front of a white shirt
product: /ad-packs/fashion/products/necklace.webp | Gold chain with a violet, magenta and orange stone pendant
output: /ad-packs/fashion/ads/jew-4.webp | A woman wearing the pendant and holding four more in other stone colors, "The Impossible Pendant" above
```

1. **Add your brand.** In Brands & Campaigns, press Add, type your website and press Scan. Your logo, colors, voice and products are picked up for you.
2. **Pick a template.** Search 100M+ real ads by niche and platform and press Use on a layout you like. You can also upload your own Figma export as a reference with the + button.
3. **Choose product and sizes.** Pick the product, then open Settings to choose the ad sizes and the number of variations. AdRender offers 11 ad sizes covering Facebook, Instagram, LinkedIn, Google, TikTok and more.
4. **Press Render.** Each size is rendered for its shape rather than stretched or cropped from one image.
5. **Download from My Ads Library.** The ads have no watermark on any plan.

If you need a larger file from an approved ad, the Image Upscale skill enlarges it to 2K or 4K and keeps the original.

## A workflow designers use

Many designers use both. They design the hero ad by hand in Figma, export it, and upload it to AdRender as a reference. AdRender then renders the other sizes and variations for testing, and the designer reviews the set rather than resizing it. The post on [why AdRender does not feel like Figma](/blog/why-adrender-doesnt-feel-like-figma) explains the thinking behind that split.

## What it costs in AdRender

AdRender's Free plan has 12 tokens a month and needs no card. Solo is $19 a month for 150 tokens, Growth $49 for 400, Pro $99 for 1,000 and Scale $299 for 3,500. On Solo, 150 tokens cover up to 150 image ads. Annual plans cost less per month, and top-up tokens never expire.

| | Figma | AdRender |
| --- | --- | --- |
| Starting point | A blank frame | One of 100M+ real running ads you pick |
| Sizes | One frame per size, adapted by hand | Chosen in Settings and rendered for you |
| Control | Every pixel | Template, brand, product, note and sizes |
| Best for | Original hero designs | Many sizes and variations to test |

## Next step

Take your best Figma ad, upload it to AdRender as a reference, and render the other sizes you need. The Free plan gives you 12 tokens a month. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup)

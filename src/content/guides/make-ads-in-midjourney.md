---
title: "How to make ad visuals in Midjourney (and the same job in AdRender)"
description: "Make ad visuals in Midjourney: pick a plan, set --ar per placement, add your product with the Edit Model, check the $1M revenue rule, then see AdRender."
category: Make ads in other tools
slug: make-ads-in-midjourney
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 3
steps:
  - name: "Choose the right plan"
    text: "If your company makes more than $1,000,000 a year in revenue, Midjourney's terms require a Pro or Mega plan to own your images. Pro and Mega also include Stealth mode."
  - name: "Set the aspect ratio for the placement"
    text: "Add --ar 4:5 for a feed ad, --ar 9:16 for a story or --ar 1:1 for a square. Midjourney images start square."
  - name: "Bring in your product photo"
    text: "Drag the product image into the prompt bar or use the edit tab, so the Edit Model works from your real product, with up to four references."
  - name: "Prompt the scene and keep text short"
    text: "Describe the setting, light and layout, leave room for copy and keep any words on the image to a few."
  - name: "Check, finish and size the ad"
    text: "Compare the product with the real one, add or fix the copy, and export each size you need."
  - name: "Make the same ad in AdRender"
    text: "Scan your website, press Use on a real running ad in your niche, pick your product photo, choose sizes and press Render."
faq:
  - q: "How much does Midjourney cost?"
    a: "As of December 2026, Midjourney's plans page lists Basic at $10 a month, Standard at $30, Pro at $60 and Mega at $120. Billed yearly they work out at $8, $24, $48 and $96 a month."
  - q: "Can a business use Midjourney images in ads?"
    a: "Yes, with a condition. Midjourney's Terms of Service say a company, or an employee of a company, with more than $1,000,000 USD a year in revenue must be subscribed to a Pro or Mega plan to own its assets. Smaller businesses own what they make on any paid plan."
  - q: "Are my Midjourney ad images public?"
    a: "By default, yes. Midjourney's terms say your content is publicly viewable and remixable. Stealth mode on the Pro and Mega plans makes Midjourney use best efforts not to publish your images, but not in shared spaces such as a Discord channel."
  - q: "Can Midjourney put my product in an ad?"
    a: "Midjourney's Edit Model for V8 can edit an image with instructions and generate new images from up to four references, which replaces Omni Reference. It still redraws the product, so check labels, logos and shapes against the real thing."
related:
  - /guides/make-ads-in-ideogram
  - /guides/make-ads-with-chatgpt
  - /guides/ad-sizes-cheat-sheet
  - /solutions/not-ai-slop
  - /solutions/no-prompt-engineering
  - /guides/mens-clothing-ad-examples
---

**To make an ad visual in Midjourney, choose a plan that covers your business, set the shape with --ar (for example --ar 4:5 for a feed ad), bring in your product photo with the Edit Model, describe the scene and keep any text short, then check the product and finish the copy before you export each size.** Midjourney makes some of the most striking images of any AI tool. It does not know your brand or your product, and its default setting makes your images public, so both need handling before you use it for ads.

This guide follows Midjourney's own docs and terms as of December 2026, when V8.1 is the default model and the V8 Edit Model replaces Omni Reference.

## Before you start

- **Check your company's revenue.** Midjourney's Terms of Service (effective May 27, 2026) say: "If you are a company or any employee of a company with more than $1,000,000 USD a year in revenue, you must be subscribed to a "Pro" or "Mega" plan to own Your Assets." Midjourney's help page on commercial use puts it as: "You must purchase the Pro or Mega plan if you are a company making more than $1,000,000 USD in gross revenue per year."
- **Decide whether images can be public.** The terms say "By default, Your Content is publicly viewable and remixable." If the product is unreleased, you want Stealth mode, which comes with Pro and Mega.
- **Have a clean product photo.** Sharp, well lit, label readable.
- **Know your sizes.** 4:5 for Meta feed, 9:16 for stories and Reels, 1:1 for square placements.

## Midjourney plans

As of December 2026, Midjourney's plans page lists:

| Plan | Monthly | Billed yearly | Fast GPU time | Relax mode | Stealth mode |
| --- | --- | --- | --- | --- | --- |
| Basic | $10 | $96 ($8 a month) | 3.3 hours a month | Not included | No |
| Standard | $30 | $288 ($24 a month) | 15 hours a month | Unlimited images | No |
| Pro | $60 | $576 ($48 a month) | 30 hours a month | Unlimited images and SD video | Yes |
| Mega | $120 | $1,152 ($96 a month) | 60 hours a month | Unlimited images and SD video | Yes |

Fast GPU time is how long Midjourney spends making your images at full speed. Relax mode queues jobs at a slower pace without using it.

## Make an ad visual in Midjourney

1. **Write the scene.** Describe the product, the setting, the light and the composition. Say where the empty space for the headline should go, for example "large empty area at the top".
2. **Set the aspect ratio.** Midjourney's docs say the default is 1:1. Add `--ar 4:5`, `--ar 9:16` or `--ar 1:1` at the end of the prompt, in whole numbers. Ratios wider than 2:1 or taller than 1:2 are experimental, so stay inside that range for ads.
3. **Bring in your product.** Midjourney's update on the Edit Model for V8 says it can edit images with instructions and generate images from other images, "replacing omni-reference", with up to four image references at once. To use it, drag the image into the prompt bar, click edit in the lightbox, or open the edit tab and upload an image. On Discord, the update says to type --edit followed by the image URL.
4. **Match a look.** To copy the style of an ad you like, use a style reference with `--sref` and set its strength with `--sw`. Use `--iw` to control how much an image prompt affects the result.
5. **Fix parts with inpainting.** The Edit Model also supports inpainting and outpainting, so you can change one area or extend the canvas, for example to turn a square into a taller layout.
6. **Check the product.** Compare the label, logo, packaging and colors with the real product, letter by letter.
7. **Add the final copy.** Midjourney's V8.1 update says the model "renders text better than ever". For prices, offers and legal lines, many advertisers still add text in a design tool, where it can be edited and checked.
8. **Export each size.** Make each placement on purpose rather than cropping one image into every shape.

### Prompt examples

These are examples to adapt, not tested formulas.

- **Feed hero:** `glass perfume bottle from the reference on wet black stone, single warm spotlight, droplets, large empty area at top for text, product photography --ar 4:5`
- **Lifestyle:** `the reference sneaker on a rooftop at golden hour, city behind, shallow depth of field, no people --ar 9:16`
- **Style match:** add `--sref` with an image whose colors and light you want, then lower `--sw` if it overpowers the product.

## Where Midjourney does well and where it slips

Midjourney is strong at mood, light and composition. For brand campaigns, lifestyle scenes and backgrounds it can look more like a photo shoot than most tools.

For performance ads the gaps are:

- **No brand profile.** Style references and moodboards can guide the look, but your logo, colors, voice and products are not stored as a brand. You describe or reference them each time.
- **Product accuracy.** The model redraws the product, and fine label text or logo shapes can change. That matters more in ads than in art.
- **Copy is on you.** Midjourney does not write headlines or calls to action for your product.
- **Public by default.** Without Stealth, your images and prompts can be seen and remixed by others.
- **Learning curve.** Parameters such as --ar, --sref, --sw and --iw take practice.

## Same job in AdRender

AdRender starts from your real product photos and from ads that are already running, so the layout, copy and brand come with the render.

Here is an example with a jacket from our example brand. The scene is as styled as anything you would prompt for, but the logo, the price and the product are the real ones.

```pair
id: MEN-5
template: /ad-packs/fashion/templates/men-5.webp | Man in a dark leather jacket and jeans leaning on a wall of old televisions on a red floor, short brand line beside him
product: /ad-packs/fashion/products/jacket-front.webp | Navy and cream varsity jacket, front
output: /ad-packs/fashion/ads/men-5.webp | A man in the varsity jacket leaning on a wall of old televisions in a violet and orange room
```

1. **Add your brand.** Open Brands & Campaigns, press Add, type your website and press Scan. Logo, colors, voice, audience and products fill in. Shopify stores can connect on every plan, including Free.
2. **Read the copy.** Each product gets hooks, headlines and calls to action, each with a performance score and a safety check.
3. **Pick templates.** Open Templates, search 100M+ real running ads by niche and platform, and press Use on several with different angles.
4. **Choose brand and product.** In the cockpit, pick the brand and product, or press + to add your own photo.
5. **Set sizes and variations.** In Settings, choose several of 11 ad sizes, such as Portrait (1080 x 1350) and Story/Reel (1080 x 1920). The token cost shows before you render.
6. **Press Render.** Ads appear in the Ready tab and My Ads Library with no watermark on any plan.

For video, press Use on a running video ad. AdRender matches its length, up to 45 seconds, and its aspect ratio. AdRender is AI too, so check each render against your product. If you like a Midjourney image, you can add it with the + button in the cockpit and build the ad around it.

## What is different

| | Midjourney | AdRender |
| --- | --- | --- |
| Where you start | A text prompt, with image and style references | One of 100M+ real running ads you pick, by niche and platform |
| Brand knowledge | No brand profile, style references and moodboards guide the look | Website scan pulls logo, colors, voice, audience and products |
| Product | Redrawn from references, details can drift | Starts from your real product photos |
| Ad copy | You write and place it | Hooks, headlines and CTAs per product, scored and safety checked |
| Video ads | Short videos made from images | Video ads remade from running video ads, up to 45 seconds |
| Starting price | $10 a month, no free plan listed | Free plan, 12 tokens a month, no card |

## What AdRender costs

The Free plan gives you 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro is $99 for 1,000 tokens and Scale is $299 for 3,500 tokens. Failed renders return their tokens.

## Common mistakes

- **Buying Basic or Standard for a company over $1M revenue.** The terms say you need Pro or Mega to own the images.
- **Leaving Stealth off for an unreleased product.** Your images can be seen by others.
- **Forgetting --ar.** The default is square, which is the wrong shape for stories and Reels.
- **Shipping AI text unchecked.** Read every word on the image.

## Next step

Use Midjourney where mood matters most. For the ads you test and scale, pick three running ads in your niche in AdRender, render them for your best seller and run them next to your Midjourney version with the same budget. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-make-ads-in-midjourney)

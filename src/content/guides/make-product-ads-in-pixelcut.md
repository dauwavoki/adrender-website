---
title: "How to make product ads in Pixelcut (and the same result in AdRender)"
description: "Make a product ad in Pixelcut: remove the background, add an AI scene, use a template, resize and export, or try AI Ads for video. Then see it in AdRender."
category: Make ads in other tools
slug: make-product-ads-in-pixelcut
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 4
steps:
  - name: "Import a clean product photo"
    text: "Start a new project in Pixelcut and add a sharp product photo, not a small thumbnail."
  - name: "Remove the background and add a scene"
    text: "Run Remove Background, fix the cutout if needed, then use AI Backgrounds to describe the surface, lighting and setting."
  - name: "Turn the photo into an ad"
    text: "Open a template from the Templates area, filtered to ads or social media, and add your headline, offer and call to action."
  - name: "Resize and export"
    text: "Set the dimensions or aspect ratio for each placement, then export the files and upload them to your ad account."
  - name: "Make the same ad in AdRender"
    text: "Scan your website or connect Shopify, press Use on a real running ad, pick your product, choose sizes and press Render."
faq:
  - q: "Does Pixelcut add a watermark on the free plan?"
    a: "Pixelcut's pricing page lists free export without a watermark on the Free plan, with limited background removal and upscaling, as of December 2026."
  - q: "Can I use Pixelcut images in paid ads?"
    a: "Pixelcut's pricing page lists a commercial license on the Pro and Business plans. If you plan to run ads, check the license that applies to your plan on Pixelcut's own pages."
  - q: "Does Pixelcut make video ads?"
    a: "Yes. Pixelcut's AI Ads page describes video ads where an AI actor presents your product from a product image and a script, in a chosen voice and language. Its pricing page lists credit use per 5 seconds of generated video."
  - q: "Do I need product photos to use AdRender?"
    a: "No. A website or Shopify store lets AdRender pull in your products and images, and you can also upload your own photos with the + button. You can even start with neither."
related:
  - /vs-pixelcut
  - /guides/product-photo-to-ad
  - /guides/make-ads-in-photoroom
  - /solutions/photo-to-full-ad
  - /lp/shopify-ad-maker
  - /guides/handbag-and-accessory-ad-examples
---

**To make a product ad in Pixelcut, import a clean product photo, run Remove Background, use AI Backgrounds to put the product in a scene, then open an ad or social template, add your headline and offer, set the size for the placement and export it.** Pixelcut is strongest at the product photo itself. AdRender starts from the finished ad instead: you pick an ad that is already running in your niche, from a library of 100M+ real ads searchable by niche and platform, and AdRender remakes it with your brand and your product.

## Before you start

- **A Pixelcut account.** Pixelcut has a web app and phone apps. The steps below follow Pixelcut's user guide for the web, and the phone apps place the tools differently.
- **A sharp product photo.** Pixelcut's guide asks for a clean, sharp image, not a tiny thumbnail, and warns that glare, motion blur and heavy compression hurt the result. Hair, transparent products and reflective objects may need manual touch-ups.
- **Your ad text.** A headline, the offer and a call to action. Meta's ads guide suggests about 27 characters for a Feed headline and 50 to 150 characters of primary text.
- **The size.** Meta's ads guide recommends 4:5 at 1440 x 1800 pixels for a Facebook Feed image, JPG or PNG, up to 30 MB, as of December 2026.

## Make a product ad in Pixelcut

1. **Start a project.** On the web, begin from Home / Projects and add your product photo.
2. **Remove the background.** Run Remove Background and refine the edges. Pixelcut's guide says a good cutout gives more consistent backgrounds later.
3. **Add a scene.** Choose AI Backgrounds and describe the setting. Pixelcut's guide suggests naming the lighting (softbox, window light), the surface (marble, a plain white backdrop) and the camera angle, with one or two props at most. Generate several options and keep the one where the product still looks like the real item.
4. **Add shadows and light.** Pixelcut has separate shadow and lighting tools. A soft shadow under the product makes a cut-out scene look less pasted on.
5. **Make it an ad.** Open Templates from the tool panel, filter by a category such as ads or social media, or search by keyword. Apply the template to your image, then add the headline, the offer and a short call to action. Keep the product large and the text short.
6. **Set the size.** Pixelcut's template guide says you can change the output dimensions, format and quality. For a Facebook Feed ad, use 1440 x 1800. Make a separate version for each shape rather than stretching one.
7. **Export.** Use the Export step to pick the output options and save the file, then upload it in Ads Manager or the platform you use.

### Many products at once

Pixelcut's batch tools apply one action, such as background removal, a new background or upscaling, to many images. Its bulk resize page says you can resize up to 10,000 images in one batch by platform preset, custom pixels or aspect ratio, and download them as one ZIP file. The presets listed are for Instagram, Pinterest, Amazon, Shopify and Etsy, so enter Facebook or Google sizes by hand. Review the results and fix any outliers before you export.

### Video product ads in Pixelcut

Pixelcut's AI Ads page describes talking-head and UGC-style video ads: you upload a product image, choose an AI actor, write the script and pick a voice and language. Its product photo editor page also mentions animating a still product image into a short clip. If you use an AI presenter, check your ad platform's current rules on AI-generated people and disclosure before you run it.

## Common mistakes

- **A scene that changes the product.** Generated backgrounds can bend labels or change colors. Compare the result with the real product.
- **Too many props.** The product should be the first thing anyone sees.
- **No offer.** A beautiful product photo is not yet an ad. Add the reason to click: a price, a bundle or free shipping. Our guide on [turning a product photo into an ad](/guides/product-photo-to-ad) covers the layout.
- **One size for every placement.** A square image cropped to 9:16 usually loses the text. Make each shape on purpose.

## Same result in AdRender

In AdRender, the product photo is an input, and the layout comes from an ad that is already running.

Here is one: a sale ad with a hand and a bag, a cut-out photo of the bag from our example brand, and the ad they became.

```pair
id: BAG-4
template: /ad-packs/fashion/templates/bag-4.webp | Hand holding a small green croc-effect bag against a white pleated dress and tan wall, one-line offer
product: /ad-packs/fashion/products/bag-orange-front.webp | Orange handbag, front
output: /ad-packs/fashion/ads/bag-4.webp | A hand holding the orange handbag against a white dress, "50% off the Origami Collection"
```

1. **Add your brand.** Open Brands & Campaigns, press Add, type your website and press Scan. AdRender fills in your logo, colors, voice, audience and products. On Shopify, connect your store on any plan, including Free, and your catalog syncs in with names, images, variants and prices.
2. **Add a single product from a link if you need to.** In your campaign, open Products, choose Import from URL, paste the product link, press Fetch images, pick the images and press Import. AdRender writes hooks, headlines and calls to action for the product, each with a performance score and a safety check.
3. **Pick a template.** Open Templates and search 100M+ real running ads by niche and platform. Press Use on the ads you like. You can add several, image and video.
4. **Choose brand and product.** In the cockpit, choose your brand, then the product. To use a Pixelcut shot, press + and add it as a reference.
5. **Choose sizes and variations.** In Settings, pick from 11 ad sizes, such as Portrait (1080 x 1350), Square (1080 x 1080) and Pinterest Pin (1000 x 1500), and the number of variations.
6. **Press Render.** Your ads appear in the Ready tab and in My Ads Library, ready to download with no watermark on any plan.

For video, press Use on a running video ad. AdRender remakes it for your product, matched to the template's length up to 45 seconds and to its aspect ratio, so a 9:16 template gives a 9:16 ad.

| | Pixelcut | AdRender |
| --- | --- | --- |
| Where you start | Your product photo | One of 100M+ real running ads you pick |
| Ad layout | Template plus your edits | Taken from the running ad you pick |
| Many products | Batch edits and bulk resize | Shopify sync on every plan, product link import |
| Sizes | Set per export or in bulk | 11 sizes picked before you Render |
| Video | AI actor videos and animated stills | Remade from a running video ad, up to 45 seconds |

## Using both

The two fit together. Clean and light your hero shot in Pixelcut, add it in the AdRender cockpit with the + button, and Render it into several running ad layouts in the sizes you need.

## What it costs

As of December 2026, Pixelcut's pricing page lists a Free plan, Pro at $8 a month on yearly billing (shown against $10, with 20 percent off for paying yearly) with 600 AI credits a month, 1,000 batch exports and a team of 3, and Business at $24 a month on yearly billing (shown against $30) with 3,600 AI credits a month, 2,000 batch exports and a team of 10. Both paid plans list a commercial license.

In AdRender, the Free plan gives you 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, up to 400 image ads or 33 video ads. Pro is $99 and Scale is $299. The token cost is shown before you render.

## Next step

Take your best Pixelcut product shot, add it to AdRender as a reference and Render it into two running ad layouts in Portrait and Story/Reel. Put them next to the ad you built in Pixelcut and test both. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-make-product-ads-in-pixelcut)

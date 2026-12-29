---
title: "Microsoft Advertising image ads: multimedia, Audience and Performance Max sizes"
description: "Image sizes and text limits for Microsoft Advertising multimedia ads, Audience ads and Performance Max, from Microsoft's own docs, plus importing from Google Ads."
category: Platform and format guides
slug: microsoft-advertising-image-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 14
steps:
  - name: "Pick the format"
    text: "Multimedia ads show images in search, Audience ads run on Microsoft's display and native placements, and Performance Max covers the whole network from one campaign."
  - name: "Make landscape and square images"
    text: "Every format needs a 1.91:1 image. Build it at 1200 x 628, and add a 1:1 image at 1200 x 1200. JPEG or PNG, up to 5 MB."
  - name: "Keep text off the image where you can"
    text: "Microsoft recommends little or no text on Audience ad images, because placements crop them and lay headlines over them."
  - name: "Write the text assets"
    text: "Headlines up to 30 characters, long headlines and descriptions up to 90, and a business name up to 25."
  - name: "Import or build, then fill the gaps"
    text: "Use Google Import to bring over campaigns and assets, then check which images were skipped and replace them."
faq:
  - q: "What image sizes do Microsoft multimedia ads need?"
    a: "Microsoft's developer documentation says multimedia ads need at least one 1.91:1 image (minimum 703 x 368) and one 1:1 image (minimum 470 x 470). A 4:1 image (608 x 152) and a 1:2 image (470 x 940) are optional, as are 4:1 and 1:1 logos."
  - q: "Can I import my Google Ads images into Microsoft Advertising?"
    a: "Yes. Microsoft says Google Import can bring over Performance Max, Audience (display and native) and other campaigns with their creative assets, including images. Its January 2026 update says images that miss the size rules are left out while the rest of the asset group still imports, so check for gaps."
  - q: "Can Microsoft Audience ad images have text on them?"
    a: "Microsoft's Audience Network creative specs recommend little or no text, say some publishers prohibit embedded text, and warn that images can be cropped or have headlines laid over them. If you need text, keep it short and centered."
  - q: "Does Microsoft accept GIF images?"
    a: "Microsoft's developer documentation lists GIF, JPEG and PNG, but says images with animation are not supported. It also says PNG images are converted to JPEG."
related:
  - /guides/google-performance-max-image-assets
  - /guides/google-display-ad-sizes
  - /guides/text-on-ad-images
  - /guides/make-ads-in-microsoft-designer
  - /guides/ad-sizes-cheat-sheet
  - /lp/every-ad-size
  - /guides/jewelry-ad-examples
---

**Microsoft Advertising has three main places for image ads: multimedia ads in search, Audience ads on its display and native placements, and Performance Max across the whole network. All three need a landscape 1.91:1 image, so build one at 1200 x 628, and multimedia ads and Performance Max also need a square 1:1 image, so add 1200 x 1200. Use JPEG or PNG under 5 MB, and keep text on the image light.** If you already run Google Ads, Google Import can bring most of this across, but it skips images that miss Microsoft's size rules, so plan to fill gaps.

The sizes below come from Microsoft's own developer documentation and creative specs, checked December 2026. We could not load the Microsoft Advertising help center pages when this guide was checked, so where the setup screens are concerned the steps are described in general terms.

## The three image formats

| Format | Where it shows | Images it needs |
| --- | --- | --- |
| Multimedia ads | Microsoft describes them as combining text and visual assets to stand out in search experiences | At least one 1.91:1 and one 1:1 image |
| Audience ads (image based) | Display and native placements, which Microsoft lists as including MSN, Microsoft Outlook, Microsoft 365, Microsoft Casual Games and partner sites | One default image, recommended 1200 x 628, which Microsoft crops into other shapes |
| Performance Max | Microsoft Advertising inventory from one campaign, including search, native and display | At least one landscape and one square image per asset group |

Microsoft's developer docs explain that "Audience ads" is the name of the placement, while "responsive ad" is the name of the ad type behind it. You will see both terms.

## Multimedia ad image sizes

From Microsoft's responsive ad reference for developers, checked December 2026:

| Image | Aspect ratio | Minimum size | Required |
| --- | --- | --- | --- |
| Landscape image | 1.91:1 | 703 x 368 | Yes, at least one |
| Square image | 1:1 | 470 x 470 | Yes, at least one |
| Wide image | 4:1 | 608 x 152 | No |
| Tall image | 1:2 | 470 x 940 | No |
| Landscape logo | 4:1 | 512 x 128 | No |
| Square logo | 1:1 | 128 x 128 | No |

General image rules from the same documentation:

- **File types:** GIF, JPEG or PNG. Images with animation are not supported, and PNG images are converted to JPEG.
- **File size:** up to 5 MB.
- **Largest size:** 2592 pixels wide and 2048 pixels high, while keeping a supported aspect ratio.

Multimedia ads also need a call to action, which Audience ads do not.

### One ad in three of these shapes

The necklace belongs to an example brand we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/fashion/sizes/300x600.webp | Two stone pendants on violet with "Crafted For The Bold", half page | 1:2 | 300x600
ad: /ad-packs/fashion/sizes/1x1.webp | Two stone pendants on violet with "Crafted For The Bold", square | 1:1 | 1080x1080
row: 1
ad: /ad-packs/fashion/sizes/1200x628.webp | Two stone pendants on violet with "Crafted For The Bold", wide feed banner | 1.91:1 | 1200x628
caption: The two required shapes, square and landscape, and the optional tall one. Each was laid out for its shape.
```

## Audience ad image sizes

For image-based Audience ads, Microsoft's developer docs say you only have to provide one default image, with 1200 x 628 recommended, and that Microsoft crops it into the other shapes it needs if you do not upload them yourself.

Microsoft's Audience Network creative specs (a PDF last updated in April 2022) give recommended sizes for each shape:

| Aspect ratio | Recommended | Minimum |
| --- | --- | --- |
| 1.91:1 | 1200 x 628 or higher | 703 x 368 |
| 1.78:1 | 1200 x 674 or higher | 624 x 350 |
| 1.5:1 | 1200 x 800 or higher | 300 x 200 |
| 1.33:1 | 1200 x 902 or higher | 100 x 75 |
| 1:1 | 1200 x 1200 or higher | 300 x 300 |
| 0.93:1 | 1116 x 1200 or higher | 311 x 333 |

The PDF lists a few more in-between shapes as well. Because the PDF is older, check the image upload screen in your own account before you build a full set. Uploading your own square image is better than letting Microsoft crop the landscape one, because a crop can cut through the product or the headline.

## Performance Max image assets

Microsoft's asset group reference for developers says each Performance Max asset group needs at least one landscape image and one square image. It says up to 20 images and up to 5 logos can be saved. Microsoft's January 2026 product update mentions a 25-image limit when importing asset groups, so check the count your account allows.

Asset groups also need text: the developer reference lists 3 to 15 headlines, 1 to 5 long headlines, 2 to 5 descriptions, a business name of up to 25 characters and a call to action. Videos are optional.

## Text limits

| Text asset | Limit |
| --- | --- |
| Headline | 30 characters |
| Long headline | 90 characters |
| Description | 90 characters |
| Business name | 25 characters |

These come from Microsoft's responsive ad reference and its Audience Network creative specs. Double-width languages have lower limits, so check them if you advertise in Chinese, Japanese or Korean.

## Text on the image

Microsoft's Audience Network creative specs say:

- **Images are recommended to have little or no text**, for the most flexibility.
- **Some publishers prohibit embedded text** in images.
- **Images can be cropped or have headlines laid over them**, which causes problems if the image is text heavy.
- **If you need text,** move it to the headlines where you can, use fewer words and a smaller font, and keep it centered.
- **Leave room at the bottom,** because publishers often place "sponsored" or "ad" labels there with the headline and business name.

Microsoft also says to check every ad preview in the interface before you submit. The [guide to text on ad images](/guides/text-on-ad-images) covers how much text to use across platforms.

## Importing from Google Ads

If you already run Google Ads, Microsoft's Google Import tools save most of the setup. From Microsoft's own blog posts and product pages, checked December 2026:

- **Three ways to import.** Quick Import, Smart Import and Advanced Import. Quick Import only asks you to sign in to Google Ads. Smart and Advanced Import let you choose accounts, schedules and settings.
- **What comes across.** Microsoft lists Performance Max, Audience ads in display and native formats, Shopping campaigns and Merchant Center among the things you can import, along with creative assets such as headlines, images and videos.
- **Images that do not fit are skipped.** Microsoft's January 2026 update says that if an asset group has images that do not meet the size requirements, go over the image limit or include auto-generated logos, the rest of the asset group still imports. That means an imported asset group can arrive with fewer images than it had in Google.
- **Review before you launch.** Microsoft's display and native page advises checking budgets, targeting, creative, final URLs and conversion tracking on imported campaigns.

Google's Performance Max sizes (1200 x 628 landscape and 1200 x 1200 square) are above Microsoft's minimums, so images built for Google usually carry over. Google's 4:5 vertical images have no matching shape in Microsoft's lists above, so do not count on them. The [Performance Max image assets guide](/guides/google-performance-max-image-assets) covers the Google side.

## Common mistakes

- **Only a landscape image in Performance Max or multimedia ads.** Both need a square image too.
- **Small square images.** 300 x 300 is enough for an Audience ad but not for a multimedia ad, which needs 470 x 470.
- **Leaving the crop to Microsoft.** If your product sits near the edge of a 1.91:1 image, an automatic square crop can cut it off. Upload your own square.
- **Text-heavy banners.** They may be cropped, covered by a headline or refused by some publishers.
- **Assuming the import worked.** Open each imported asset group and count the images.

## Make the image set in AdRender

AdRender makes the images. You upload them in Microsoft Advertising yourself.

1. **Add your brand.** In Brands & Campaigns, press Add, type your website and press Scan, or connect your Shopify store on any plan, including Free. Each product gets hooks, headlines and calls to action, each with a performance score and a safety check. Keep the headlines within Microsoft's 30-character limit when you copy them over.
2. **Pick templates.** Search 100M+ real ads already running, by niche and platform, and press Use on layouts that leave the product clear of the edges.
3. **Choose your brand and product in the cockpit.** A short note such as "keep text to the headline only" can steer the layout toward something that survives cropping.
4. **Choose sizes in Settings.** Feed Banner (1200 x 628) matches Microsoft's recommended 1.91:1 size. Square (1080 x 1080) is above the multimedia and Audience minimums, though under the 1200 x 1200 recommendation. Landscape (1200 x 675) is a 16:9 shape that fits Microsoft's 1.78:1 Audience slot.
5. **Render and download** from the Ready tab or My Ads Library, with no watermark on any plan.

AdRender's 11 sizes do not include a 4:1 wide image, and its Half Page (300 x 600) is a 1:2 shape but smaller than the 470 x 940 multimedia minimum, so skip those two slots or use your own files. Upload your own logo files for the logo slots.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. The token cost shows before you render.

## Next step

If you run Google Ads, import one Performance Max campaign, open its asset group and count what arrived. Then render a fresh 1200 x 628 and square pair for anything that was skipped. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-microsoft-advertising-image-ads)

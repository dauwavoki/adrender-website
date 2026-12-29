---
title: "Google Merchant Center image requirements: sizes, formats and what gets disapproved"
description: "Google Merchant Center product image rules: minimum and recommended sizes, the 500 x 500 change in January 2027, file limits, overlays, framing and AI metadata."
category: Sizes
slug: google-merchant-center-image-requirements
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 25
steps:
  - name: "Size every main image at 1500 x 1500 or more"
    text: "Google recommends about 1500 x 1500 pixels. From January 31, 2027 the minimum for all products is 500 x 500."
  - name: "Use a supported file under 16 MB"
    text: "JPEG, WebP, PNG, GIF, BMP or TIFF, no larger than 64 megapixels or 16 MB, with an extension that matches the format."
  - name: "Show the product cleanly"
    text: "Fill 75 to 90 percent of the frame on a clean background, with no text, prices, badges, watermarks, borders or added logos."
  - name: "Add more angles and lifestyle shots"
    text: "Add up to 10 additional images in additional_image_link and in-context shots in lifestyle_image_link."
  - name: "Keep AI metadata and fix issues"
    text: "Leave the IPTC DigitalSourceType tag on AI images, then check Needs attention in Merchant Center and replace any flagged image."
faq:
  - q: "What is the minimum image size for Google Merchant Center?"
    a: "Until January 31, 2027, Google's help page lists at least 100 x 100 pixels for non-apparel and 250 x 250 for apparel. From January 31, 2027, every product image must be at least 500 x 500 pixels. Google recommends about 1500 x 1500 or larger."
  - q: "What is the maximum image size for Merchant Center?"
    a: "No image larger than 64 megapixels and no file larger than 16 MB, according to Google's image_link specification, as of December 2026."
  - q: "Can I put a sale badge or price on my Google Shopping image?"
    a: "Not on the product images. Google disapproves promotional overlays such as prices, calls to action, shipping details, promotional words, watermarks and added logos. Put offers in your ad creative instead, such as the image assets in a Performance Max asset group."
  - q: "Can I use AI-generated product images in Merchant Center?"
    a: "Yes, if they show the product accurately and meet the other image rules. Google says AI-generated images must contain metadata, such as the IPTC DigitalSourceType tag, showing they were made with generative AI, and that you must not remove it."
  - q: "How many images can one product have in Merchant Center?"
    a: "One main image in image_link and up to 10 additional images in additional_image_link. Lifestyle shots can also go in the separate lifestyle_image_link attribute."
related:
  - /guides/google-shopping-ads-from-shopify
  - /guides/make-product-images-in-google-product-studio
  - /guides/shopify-product-image-size-for-ads
  - /guides/google-performance-max-image-assets
  - /guides/product-titles-for-google-shopping
  - /guides/lifestyle-vs-studio-product-shots
  - /guides/fragrance-ad-examples
---

**Google Merchant Center product images must be JPEG, WebP, PNG, GIF, BMP or TIFF, no larger than 64 megapixels or 16 MB, and show a clean view of the product filling 75 to 90 percent of the frame, with no promotional text, watermarks, borders or added logos. Google recommends about 1500 x 1500 pixels. The minimum rises to 500 x 500 pixels for every product on January 31, 2027, replacing the current 100 x 100 (250 x 250 for apparel).** If your store photos already meet that, most image problems come from overlays, placeholders and stripped AI metadata.

This guide follows Google's Merchant Center Help pages for image_link, additional_image_link, image best practices and the "Image too small" fix, as read in December 2026. It covers product images in your feed. Image assets for Performance Max have their own sizes, covered in the [Performance Max asset guide](/guides/google-performance-max-image-assets).

## The requirements at a glance

| Rule | Requirement (Merchant Center Help, December 2026) |
| --- | --- |
| Formats | JPEG (.jpg, .jpeg), WebP, PNG, GIF, BMP, TIFF (.tif, .tiff). The extension must match the real format |
| Minimum size until January 31, 2027 | 100 x 100 pixels, or 250 x 250 for apparel |
| Minimum size from January 31, 2027 | 500 x 500 pixels for all products |
| Recommended size | About 1500 x 1500 pixels or larger |
| Maximum | 64 megapixels and 16 MB per file |
| Framing | Product fills no less than 75% and no more than 90% of the image |
| Additional images | Up to 10 in additional_image_link |
| Lifestyle images | Optional lifestyle_image_link attribute |
| Image URL | Starts with http or https, ASCII only, up to 2,000 characters, crawlable by Googlebot-image |
| AI images | Must keep metadata such as the IPTC DigitalSourceType tag |

## The 500 x 500 change

Google's "Image too small" page sets out the timeline:

- **Now:** at least 250 x 250 pixels for apparel and 100 x 100 for everything else.
- **Since July 2026:** warnings on images that meet the current minimum but are smaller than 500 x 500.
- **From January 31, 2027:** at least 500 x 500 pixels for all product images.

Google's additional_image_link page adds that images below the minimum will not disapprove the product, but they will not be shown. Google also notes that YouTube Shopping ads need images of at least 500 x 500 pixels to serve on TV.

If your store photos are 2048 x 2048, as Shopify recommends for square product images, you are well clear of both the minimum and the 1500 x 1500 recommendation. If some products still use old 600 x 600 or smaller photos, now is the time to replace them.

## What gets an image disapproved

Google's image_link page lists what the main image must not contain:

- **Promotional elements or overlays.** Calls to action, prices, shipping details, promotional adjectives, condition or compatibility text, barcodes, watermarks and added logos.
- **Placeholders.** Store logos or icons, shared stand-in images and generic graphics that don't show the product. A few categories, such as some hardware, vehicle and software products, have exceptions.
- **Single-color images**, except in a few paint categories.
- **Borders** around the image.
- **Products not sold with the main product**, such as props or accessories that are not included.

Google's image best practices page goes further for the main image: a sharp, well-lit photo on a "clean, solid white or light neutral background", the full product visible with no cut-off edges, and a recognizable front or three-quarter angle. It also says to remove text, graphics, watermarks, borders and brand logos that are added to the image.

That is the opposite of an ad. A good ad has a headline, an offer and often a logo. Keep those for your ad creative and keep the feed image plain.

## Additional and lifestyle images

Google treats extra images as a way to show more of the product, not to advertise it.

- **additional_image_link:** up to 10 images. Google says they must meet the same requirements as the main image, and can show the product staged or in use, close-ups of parts, or the items in a bundle or multipack.
- **lifestyle_image_link:** for in-context shots, such as clothing worn by a model or furniture in a room. Google's best practices page asks for at least one lifestyle shot and says these images must meet the same technical rules as main images.

Google's best practices page suggests 5 or more additional images in one place and at least 3 additional angles and lifestyle images in its checklist. Either way, more than one image per product is the advice.

## AI-generated images

Merchant Center allows AI-generated product images, with conditions. Google says images made with generative AI must contain metadata that shows it, using the IPTC DigitalSourceType tag, and that you should not remove embedded values such as TrainedAlgorithmicMedia, CompositeSynthetic or AlgorithmicMedia. It names its own Product Studio as an example of a tool whose images carry these tags.

In practice:

- **Edit with care.** Some image editors and compressors strip metadata when they re-save a file. Check the final file, not the one the tool exported.
- **Show the real product.** An AI scene that changes the product's color, shape or label misleads shoppers, whatever its metadata says.
- **AI text has its own attributes.** Google says titles and descriptions written with generative AI go in structured_title and structured_description.

The [Product Studio guide](/guides/make-product-images-in-google-product-studio) shows how to make scenes, remove backgrounds and raise resolution inside Merchant Center.

## How to fix image issues

1. **Find them.** In Merchant Center, go to Products and open Needs attention. Filter by the image issue, such as "Image too small" or a promotional overlay.
2. **Fix one product.** Open the product, select Edit product, replace the image and save.
3. **Fix many.** Download the list of affected products from the Needs attention tab, update each image link in your product data and upload it again. On Shopify, replace the photo on the product page in your admin, since the Google & YouTube app syncs your products to Merchant Center.
4. **Keep image URLs stable**, with no timestamps or session IDs, and don't block Googlebot or Googlebot-image in robots.txt.
5. **Wait.** Google says changes can take 24 to 72 hours to show on the Needs attention page.

### Let Merchant Center clean overlays

Merchant Center has an automatic image improvements setting. Google says it tries to fix images with promotional elements by removing text, watermarks, overlays or logos, and keeps the original if it can't fix the image without lowering quality. It is off by default. To turn it on, go to Products, open the Automations tab, select View details on image improvements and use the toggle. It may not fix collages, heavy text over the product or dense watermarks, so fixing the source image is still the better route.

## Feed images vs ad images

| | Merchant Center product image | Ad creative |
| --- | --- | --- |
| Purpose | Show exactly what the product is | Stop the scroll and give a reason to click |
| Text and offers | Not allowed | Headline, offer and call to action |
| Logo | No added logos | Usually included |
| Shape | Square suits Google's 1500 x 1500 recommendation | 1.91:1, 1:1, 4:5, 9:16 by placement |
| Where it shows | Shopping ads, free listings, Performance Max Shopping placements | Performance Max asset groups, Demand Gen, Meta, TikTok |

The [guide to Shopify product image sizes for ads](/guides/shopify-product-image-size-for-ads) covers how one store photo feeds Google, Meta, TikTok and Pinterest catalogs at once.

### One product, both jobs

The picture in the middle is the kind a feed needs: one product on white, with no added text. The one on the right could never be a feed image, because it has a headline and a button. The perfume belongs to an example brand we set up with our own logo.

```pair
id: FRA-1
template: /ad-packs/beauty/templates/fra-1.webp | Dark perfume bottle on a marble counter, a tuxedo, black shoes and flowers behind it, a wedding headline and a button
product: /ad-packs/beauty/products/perfume.webp | Triangle perfume bottle, orange to red, with a gold cap that looks like melting metal
output: /ad-packs/beauty/ads/fra-1.webp | The orange perfume on a marble counter with a tuxedo, black shoes and flowers behind it, "The Last Thing You Put On"
```

We rendered both, so in a real feed the middle one would also need Google's AI tag.

## Where AdRender fits

AdRender makes ads, not feed images. Keep your clean product photos in Merchant Center. Then use AdRender for the creative that sits around them, such as the 1.91:1, 1:1 and 4:5 images in a Performance Max asset group, where text and logo overlays are allowed.

1. **Connect your Shopify store or scan your site.** In Brands & Campaigns, click Connect Shopify Store or scan your website, on any plan including Free. Your products, logo, colors and voice fill in.
2. **Pick templates.** Search 100M+ real running ads by niche and platform, and press Use on a few that fit the product.
3. **Choose sizes.** Feed Banner (1200 x 628) for 1.91:1, Square (1080 x 1080) and Portrait (1080 x 1350) for 4:5, at 1K, 2K or 4K.
4. **Press Render** and download the set from My Ads Library. There is no watermark on any plan.

AdRender does not edit your Merchant Center feed or upload images to Google, so you add the ads to your asset groups yourself. Ad images with text belong in asset groups, never in image_link.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500.

## Common mistakes

- **Waiting for January 2027.** The warnings on small images have been showing since July 2026.
- **A sale badge on the main image.** It gets disapproved. Put the offer in your ad assets instead.
- **A logo-only or placeholder image** for products without photos.
- **Stripping AI metadata** by re-saving in a tool that drops it.
- **A .jpg file that is really a PNG.** Google says a mismatched extension can cause an "Unsupported image type" error.

## Next step

Open Needs attention in Merchant Center, filter for image issues, and replace every photo under 500 x 500 before January 31, 2027. Then render one Performance Max image set for your best seller. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-google-merchant-center-image-requirements)

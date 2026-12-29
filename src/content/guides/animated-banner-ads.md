---
title: "Animated banner ads for Google Display: GIF and HTML5 rules"
description: "Google's rules for animated display ads: GIF size, length, loops and frame rate, HTML5 access and ZIP limits, uploading, and when a static responsive ad is enough."
category: Platform and format guides
slug: animated-banner-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 18
steps:
  - name: "Decide if you need animation at all"
    text: "A responsive display ad with good static images reaches more inventory and needs far less work. Animate only when motion tells the story better."
  - name: "Pick GIF or HTML5"
    text: "Any account can upload a GIF up to 150 KB. HTML5 needs approved account access and allows a ZIP of up to 600 KB."
  - name: "Keep the animation inside Google's limits"
    text: "Stop all animation within 30 seconds, loop only within those 30 seconds, and keep animated GIFs slower than 5 frames per second."
  - name: "Design the last frame as a complete ad"
    text: "When the animation stops, the final frame stays on screen, so it needs the product, the offer and the call to action."
  - name: "Upload and check the status"
    text: "Upload in a Display campaign, then check that each ad is approved before it starts spending."
faq:
  - q: "Can Google display ads be animated?"
    a: "Yes. Google Ads accepts animated GIF image ads and, for eligible accounts, HTML5 ads. The animation must stop within 30 seconds, and loops have to fit inside those 30 seconds."
  - q: "What is the maximum file size for an animated GIF ad on Google?"
    a: "Google Ads Help lists 150 KB as the maximum size for uploaded image ads, and that includes animated GIFs."
  - q: "What frame rate can an animated GIF ad have?"
    a: "Google Ads Help says animated GIF ads must be slower than 5 frames per second."
  - q: "Who can upload HTML5 ads to Google Ads?"
    a: "Only approved accounts. Google Ads Help lists criteria including an account open more than 90 days, more than $9,000 in lifetime spend and a good policy compliance history, and says meeting them does not guarantee access."
  - q: "Should I use an animated banner or a responsive display ad?"
    a: "For most small advertisers, start with a responsive display ad. It needs a few images and lines of text and can serve in more places. Add animated banners when motion is the point, such as showing a product in use or a before and after."
related:
  - /guides/google-display-ad-sizes
  - /guides/google-performance-max-image-assets
  - /guides/resize-one-ad-into-every-size
  - /lp/every-ad-size
  - /guides/jewelry-ad-examples
---

**Google Ads accepts animated banners as GIF image ads or, for approved accounts, HTML5 ads. An animated GIF must be 150 KB or less, slower than 5 frames per second, and stop within 30 seconds, with any loops inside that time. HTML5 ads are uploaded as a ZIP of up to 600 KB and need account-level access that Google grants only to accounts that meet its criteria.** For many stores a responsive display ad built from good static images does the same job with less work, so decide whether you need motion before you build it.

The rules below come from Google Ads Help and Google's ad policies, checked December 2026. The [Google display ad sizes guide](/guides/google-display-ad-sizes) covers the banner sizes themselves.

## GIF or HTML5

| | Animated GIF | HTML5 |
| --- | --- | --- |
| Who can upload | Any account | Accounts approved for HTML5 |
| File | One GIF | A ZIP with HTML and optional CSS, JS, GIF, PNG, JPG, JPEG or SVG files |
| Maximum size | 150 KB | 600 KB |
| Maximum files | 1 | 40 in the ZIP |
| Animation length | 30 seconds or less | 30 seconds or less (Google's image ad requirements also apply to HTML5 ads) |
| Frame rate | Slower than 5 FPS | Not limited by a frame rate figure on Google's spec page |
| Best for | Simple frame-by-frame messages | Smooth motion, sharper text, responsive layouts |

**GIF** is the practical choice for most small advertisers. It needs no approval, every design tool can export it, and a three or four frame message fits well under the 5 FPS limit.

**HTML5** gives smoother motion and crisp text at any size, but the access rules and file requirements make it a job for an agency or a designer who builds banners regularly.

## Google's rules for animated GIF ads

From Google Ads Help's uploaded display ad specifications and its image ad requirements:

- **Formats:** GIF, JPG or PNG for image ads.
- **File size:** 150 KB or smaller.
- **Animation length:** 30 seconds or shorter.
- **Loops:** animations can loop, but must stop after 30 seconds. Google's policy page puts it this way: the animation can only loop within 30 seconds, and more than that leads to disapproval.
- **Frame rate:** animated GIF ads must be slower than 5 frames per second.
- **Sizes:** the same fixed sizes as static image ads, such as 300 x 250, 728 x 90, 160 x 600, 300 x 600 and 320 x 50.

Google's image quality policy also disallows strobing, flashing or otherwise distracting images, images that are blurry or contain illegible text, and ads that do not fill the whole space of the chosen size. A fast flicker between two colors is the kind of thing that gets an animated banner rejected.

## Google's rules for HTML5 ads

From Google Ads Help, checked December 2026:

- **Access:** your account must have been open more than 90 days, have more than $9,000 USD in lifetime spend and have a good policy compliance history. Google says meeting the criteria does not guarantee access, and that you get a status update within 7 business days of applying.
- **Package:** a ZIP of 600 KB or less, with no more than 40 files.
- **HTML:** must include a doctype, html and body tags, and an ad.size meta tag. Use relative paths for files inside the ZIP.
- **External files:** only Google Fonts and Google-hosted copies of a few libraries (CreateJS, Greensock and jQuery) are allowed. Images must be inside the ZIP, not linked.
- **Not supported:** expandable ads and local storage.
- **Google Web Designer:** Google's own free tool. Set the Google Ads environment and publish locally to get a ZIP in the right shape.

Two more points from Google Ads Help: to change an uploaded HTML5 ad, you re-upload it as a new ad with its own reports. And if your account is not eligible for HTML5, Google suggests AMPHTML ads or responsive display ads instead.

## How to plan the animation

A display banner is usually seen for a second or two, often at the edge of the eye. Plan it as three or four frames rather than a short film.

1. **Frame 1, the hook.** The product and a short line, such as the problem it solves.
2. **Frame 2, the proof or detail.** A feature, a review line or a before and after.
3. **Frame 3, the offer.** The price, a discount or free shipping.
4. **End frame, the whole ad.** Product, brand, offer and a call to action button together. When the animation stops, this is what stays on the page.

Keep the end frame strong enough to work as a static ad on its own, because many people will only ever see that frame. Keep the motion gentle: a slide or a fade between frames reads better than flashing, and it keeps you clear of the strobing rule.

For a GIF, slow frame changes also keep the file small. Every frame adds weight, so a three-frame GIF with flat colors fits under 150 KB far more easily than one with photo backgrounds and many frames.

### An end frame at four sizes

This is a static ad with the product, one line and the logo, laid out again for every shape. The necklace belongs to an example brand we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/fashion/sizes/300x250.webp | Two stone pendants on violet with "Crafted For The Bold", medium rectangle | 300 x 250 | 300x250
ad: /ad-packs/fashion/sizes/160x600.webp | Two stone pendants on violet with "Crafted For The Bold", skyscraper | 160 x 600 | 160x600
row: 1
ad: /ad-packs/fashion/sizes/728x90.webp | Two stone pendants on violet with "Crafted For The Bold", leaderboard | 728 x 90 | 728x90
row: 1
ad: /ad-packs/fashion/sizes/320x50.webp | Two stone pendants on violet with "Crafted For The Bold", mobile banner | 320 x 50 | 320x50
caption: If your last frame looks this complete, the banner still works after the movement stops.
```

## How to upload animated banners

Google Ads Help describes the upload like this:

1. **Sign in to Google Ads** and open your Display campaigns.
2. **Go to the ads page** for the campaign and press the plus button.
3. **Choose Upload display ads** rather than a responsive display ad.
4. **Add the files.** Upload GIFs one per size, or the HTML5 ZIP. Add the final URL.
5. **Save** and wait for the review. Check that each ad shows as approved before you rely on it.

Google Ads Help also notes that uploaded ads cannot run in all of the Display inventory that responsive display ads can reach. That is one reason to run both.

## When a static responsive display ad is enough

Animation costs time and file size, and responsive display ads have advantages of their own:

- **Reach.** Google assembles responsive display ads to fit many placements, including some that uploaded banners cannot use.
- **Fewer files.** A landscape image, a square image, logos and a few lines of text replace a whole set of fixed sizes. The [Performance Max image assets guide](/guides/google-performance-max-image-assets) lists the specs Google uses for those images.
- **Google can add motion itself.** Google may create videos from your assets in some campaign types, so you do not always need to supply motion.
- **No approval step.** Any account can use them.

Use animated banners when the motion carries the message: a product that changes shape or color, a before and after, a short demo of an app screen, or a price drop. If the animation would just move your logo around, a strong static image does the job.

Many accounts get good coverage by running a responsive display ad and a small set of animated GIFs in the core sizes side by side, then comparing results after a few weeks.

## Common mistakes

- **A GIF over 150 KB.** Cut frames, flatten colors and avoid photo gradients.
- **A loop that runs forever.** Count the total time across all loops and keep it within 30 seconds.
- **Fast frame changes.** Anything at 5 frames per second or faster breaks Google's GIF rule.
- **A weak last frame.** If the animation ends on a transition or a blank background, that is what stays on screen.
- **Tiny text.** Text that is readable in a large design file can be illegible in a 320 x 50 banner, which Google's image quality policy disallows.
- **One layout squeezed into every size.** A leaderboard reads left to right and a skyscraper top to bottom, so each needs its own arrangement.

## Where AdRender fits

AdRender renders static image ads and video ads. It does not export animated GIFs or HTML5 files, so the animation step happens in a tool such as Google Web Designer or your design software. What AdRender does well is the part that takes longest: producing finished, on-brand frames in every display size.

1. **Scan your brand.** In Brands & Campaigns press Add, type your website and press Scan, or connect your Shopify store on any plan. Your logo, colors, voice and products fill in, and each product gets headlines and calls to action you can use on the frames.
2. **Pick a template.** Search the templates, ads remade from 100M+ real ads already running, by niche and filter by Google. Press Use on a clean layout with one product and a short headline.
3. **Choose the display sizes.** In Settings select Medium Rectangle (300 x 250), Half Page (300 x 600), Leaderboard (728 x 90), Wide Skyscraper (160 x 600) and Mobile Banner (320 x 50). Each size gets its own layout rather than a squeezed copy.
4. **Render your end frame first.** That render is also a complete static banner you can upload as is.
5. **Render the other frames.** Render again with a different headline or product shot for the hook and offer frames, then put the frames together in your animation tool and export the GIF under 150 KB.
6. **Add the responsive set.** Render a Feed Banner (1200 x 628) and a Square (1080 x 1080) for the responsive display ad that runs next to the animated one.

If you want real motion without building banners, AdRender also remakes running video ads with your brand and product, matched to the reference clip's aspect ratio and length, up to 45 seconds, for the Google campaign types that accept video.

## What it costs in AdRender

The token cost is shown before you render, and failed renders are refunded. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, Growth $49 for 400, Pro $99 for 1,000 and Scale $299 for 3,500, and there are no watermarks on any plan.

## Next step

Build a responsive display ad first. Then render the five core banner sizes in AdRender, turn your best one into a three-frame GIF under 150 KB, and run both side by side. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-animated-banner-ads)

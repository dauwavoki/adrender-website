---
title: "How much text to put on ad images: the old 20% rule and what works now"
description: "Meta dropped its 20% text rule, but ad text still has to read on a phone. Font size, contrast, safe zones and Google's own text rules, with layouts and AdRender."
category: Ad ops and testing
slug: text-on-ad-images
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 23
steps:
  - name: "Decide the one line the image must carry"
    text: "Put the headline, offer or proof on the image and leave the rest to the ad's text fields."
  - name: "Size the text for a phone"
    text: "Preview the image at the size it shows in the feed and make sure the main line reads at arm's length."
  - name: "Check contrast"
    text: "Aim for a contrast ratio of at least 4.5 to 1 for small text and 3 to 1 for large text, the levels the W3C sets for readable text."
  - name: "Keep text inside the safe zones"
    text: "Keep words away from the edges and out of the areas that buttons and captions cover in Stories, Reels and Shorts."
  - name: "Follow each platform's own rules"
    text: "Meta has no text limit now, but Google discourages overlaid text in responsive display ads and rejects it in Search image assets."
faq:
  - q: "Does Meta still have the 20% text rule?"
    a: "No. Meta, then Facebook, dropped the rule in 2020, as trade press reported at the time. Images with more text are no longer limited in delivery by a text check, but keeping text short is still widely treated as good practice."
  - q: "How much text should an ad image have?"
    a: "As little as the message needs: usually one short headline and, if you have one, an offer or a call to action. Everything else can go in the primary text or headline fields, where it does not compete with the picture."
  - q: "What font size should I use on a 1080 x 1080 ad?"
    a: "No platform sets a minimum. As a worked example, a 1080 pixel wide image shown across a phone screen about 390 points wide is scaled to roughly 36 percent, so text 48 pixels tall appears about 17 points tall on screen. Preview on a real phone to check."
  - q: "Can Google display and search images have text on them?"
    a: "Uploaded display banners can. For responsive display ads, Google's best practices say to avoid inserting text on top of an image. For image assets in Search campaigns, Google Ads Help says digitally added text, logos or graphic overlays will be disapproved."
related:
  - /guides/vertical-video-safe-zones
  - /guides/google-performance-max-image-assets
  - /guides/google-display-ad-sizes
  - /guides/instagram-feed-ad-4x5
  - /solutions/no-design-skills
  - /guides/fashion-ad-pack
---

**There is no text limit on Meta ad images any more: Meta, then Facebook, dropped its 20% text rule in 2020. The practical rule is to put one short line on the image, such as the headline, the offer or a piece of proof, at a size that reads on a phone, with strong contrast and away from the edges. Google is stricter: it discourages overlaid text in responsive display ads and rejects it in Search image assets.** The rest of your message belongs in the ad's text fields, where it does not compete with the picture.

This guide covers what changed, how to size and place text, and what each platform says, checked December 2026.

## The old 20% rule, and what replaced it

Until 2020, Facebook limited the delivery of ads whose image was covered by too much text. Advertisers checked their images with a grid tool, and the guideline most people remember was to keep text under about 20 percent of the image. In September 2020 trade press, including Search Engine Journal, reported that Facebook had told advertisers it was dropping the rule, and that its help pages now presented low text as a best practice rather than a requirement.

Meta's current help center pages could not be loaded for this guide, so check Meta's own ads guide for its latest wording. What has not changed is the reason behind the old rule: a feed is full of pictures, and an image that looks like a wall of words reads as an ad and is easy to scroll past. The rule is gone. The design problem is not.

## How much text to use

Use the image for the one thing the picture cannot say on its own:

- **A headline of a few words,** such as the benefit or the problem it solves.
- **An offer,** such as a discount, free shipping or a bundle price.
- **Proof,** such as a star rating with a review count you can back up.
- **A call to action,** if your layout has room for a button shape.

Pick one or two of these, not all four. Product details, guarantees, shipping terms and longer reasons go in the primary text and headline fields. The [Facebook ad copy guide](/guides/write-facebook-ad-copy) covers what goes where.

Some ad types carry more text by design, and that is fine:

| Ad type | Typical text on the image |
| --- | --- |
| Product photo ad | A headline of three to six words, or none |
| Offer ad | The offer in large type, plus a short headline |
| Review ad | One short customer quote and a star rating |
| Comparison ad | Short labels on each side, a few words per row |
| Problem and solution ad | A one-line problem and a one-line answer |
| Display banner, 320 x 50 | Three to five words and a button |

## Font size: check it at phone size

No major platform publishes a minimum font size for ad images, so the useful test is to see the image at the size people see it.

**Worked example.** A 1080 x 1080 feed image shown across a phone screen about 390 points wide, roughly the width of many recent iPhones, is scaled to about 36 percent. Text set 48 pixels tall in your design file appears about 17 points tall on that screen, close to normal reading size on a phone. Text set 24 pixels tall appears about 9 points tall, which is small print. The numbers are an example, not a standard, but the method works for any size: divide the phone's screen width by the image width, then multiply by your text height.

A quicker check: shrink the image on your monitor until it is the width of your phone, step back to arm's length and read it. If you squint, the text is too small or too thin.

Other sizing rules that help:

- **Use a bold or semibold weight** for anything small. Thin fonts break up when the image is scaled down.
- **Keep headlines to one or two lines.** Three lines of large text start to crowd the product.
- **Size text for the smallest version.** If one design is resized into a 320 x 50 banner, the text has to work there too, or that size needs its own layout. The [resize guide](/guides/resize-one-ad-into-every-size) covers this.

## Contrast

Text over a photo is the most common readability problem. The W3C's accessibility guidelines set a contrast ratio of at least 4.5 to 1 for normal text and 3 to 1 for large text, defined as at least 18 point, or 14 point bold, and they say the same applies to images of text. Ads are not legally bound to these levels, but they are a sound target for text that has to be read at a glance.

Ways to get there:

- **Put text on a flat area** of the photo, such as a wall, a sky or a table.
- **Add a solid or semi-transparent panel** behind the text.
- **Use a dark gradient** at the top or bottom of a bright photo.
- **Avoid colored text on a busy background.** White or near-black text on a calm panel is easier to read than brand colors over a pattern.

Free contrast checkers let you paste two colors and see the ratio. Check the text color against the darkest and lightest part of the image behind it.

## Safe zones

Text near the edges of an image gets cropped or covered.

- **Feed images.** Meta may crop or expand an image for different placements, so keep text away from the outer edges.
- **Stories, Reels and Shorts.** Profile names, captions and buttons cover the top, bottom and right side of a 9:16 ad. The [safe zones guide](/guides/vertical-video-safe-zones) gives Meta's margins in pixels and what TikTok and Google publish.
- **Google responsive and Performance Max images.** The [Performance Max image assets guide](/guides/google-performance-max-image-assets) covers Google's advice to keep key content in the center 80 percent of the image.

## What each platform says about text

| Platform and format | What the platform's own pages say |
| --- | --- |
| Meta feed, Stories and Reels | No text limit since 2020. Keep key text inside Meta's Stories and Reels safe zone margins |
| Google uploaded display banners | Text is allowed. Google's image quality policy disallows images with illegible text |
| Google responsive display ads | Google's best practices say to avoid inserting text on top of an image, because overlaid text can be unreadable in smaller ad sizes, and not to overlay a logo |
| Google Performance Max images | Overlays are allowed, but Google recommends at least one image without overlays for each aspect ratio |
| Google Search image assets | Google Ads Help says digitally added text, logos or graphic overlays will be disapproved |

So one design does not suit every Google format. Keep a clean version of each product image, with no text, for responsive display, Performance Max and Search, and use the text-led versions for uploaded banners and social feeds.

## What research says

A study published in the Journal of Marketing, summarized by the American Marketing Association in November 2026, looked at text overlays on social media images. It found that overlays can help, but that large or centrally placed overlays on dynamic, busy images reduced engagement, while static, calm images could carry larger centered text. In practice: on an action shot, keep text small and near an edge. On a simple product shot or a plain background, larger text in the middle can work.

## Common mistakes

- **Pasting the whole ad copy onto the image.** It repeats the primary text and crowds out the product.
- **Thin, small type** that looks fine on a monitor and breaks up on a phone.
- **Brand color text over a photo** with no panel or gradient behind it.
- **Text in the corners** of a Story or Reel, where buttons and captions cover it.
- **Using a text-led image for Google Search image assets,** where overlays are disapproved.

## Three amounts of text, side by side

Here is the difference in practice. Each set shows a real ad from AdRender's catalogue, our own product, and the ad they became. The products belong to an example label we set up with our own logo.

### Only a logo

```pair
id: WOM-4
template: /ad-packs/fashion/templates/wom-4.webp | Woman in a short fringed dress dancing alone in a dim hotel room, with only a logo at the top
product: /ad-packs/fashion/products/gown-front.webp | Cobalt satin gown, front
output: /ad-packs/fashion/ads/wom-4.webp | A woman dancing in the cobalt gown in a dim hotel room, white AdRender logo above her
```

No headline and no offer. The dress is the message, and the words go in the primary text.

### Four words

```pair
id: WOM-5
template: /ad-packs/fashion/templates/wom-5.webp | Woman in a black halter dress against a sand-colored wall with a four-word headline
product: /ad-packs/fashion/products/gown-front.webp | Cobalt satin gown, front
output: /ad-packs/fashion/ads/wom-5.webp | The cobalt gown against a sand-colored wall with the headline "Made To Turn Heads"
```

One short headline on a plain wall. It reads in a second, even on a small phone.

### A lot of text, in order

```pair
id: ACT-6
template: /ad-packs/fashion/templates/act-6.webp | Side view of a woman in navy leggings on pink, with a one-plus-one offer, two folded pairs and four small icons
product: /ad-packs/fashion/products/leggings-side.webp | Striped leggings, side
output: /ad-packs/fashion/ads/act-6.webp | A woman in the striped set seen from behind, "Made for every step", a one-plus-one offer and four icons
```

An offer, a headline and four labels. It still works because every piece has its own place and the sizes tell you what to read first.

See the rest of each set on the [women's clothing](/guides/womens-clothing-ad-examples) and [activewear](/guides/activewear-ad-examples) pages.

## The same job in AdRender

AdRender ads start from real ads that are already running, among 100M+ searchable by niche and platform, so the amount and placement of text on the image comes from a layout that is already working in the feed, not from a guess.

1. **Scan your brand.** In Brands & Campaigns press Add, type your website and press Scan, or connect your Shopify store on any plan. Your logo, colors, voice and products fill in, and each product gets hooks, headlines and calls to action with a performance score and a safety check, so the short line on the image is written for that product.
2. **Pick a template with the text level you want.** Search by niche and filter by platform. For a clean look, press Use on a product-led template with one short headline. For an offer, pick a layout built around the offer.
3. **Choose sizes.** In Settings pick Portrait (1080 x 1350) for feed, Story/Reel (1080 x 1920) for vertical placements, and the display banners you need. Each size is rendered with its own layout.
4. **Press Render.** Ads appear in My Ads Library with no watermark on any plan.
5. **Refine one ad.** If a line is too long or hard to read, use the Ad button to rework the same ad until it reads cleanly at phone size.

For Google formats that discourage text, upload your clean product photos alongside the AdRender renders, so Google has both.

## What it costs in AdRender

The token cost is shown before you render, and failed renders are refunded. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, Growth $49 for 400, Pro $99 for 1,000 and Scale $299 for 3,500.

## Next step

Open your three best-performing ads on your phone and read them at arm's length. Cut each image down to one line, check the contrast, and move anything near the edges into the middle. Then render one text-light and one offer-led version in AdRender and compare them. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-text-on-ad-images)

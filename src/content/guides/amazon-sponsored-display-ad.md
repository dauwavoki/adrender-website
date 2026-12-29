---
title: "Amazon display ads (formerly Sponsored Display): specs and creative"
description: "Sponsored Display is now called display ads. Setup, targeting, bids, custom image, logo, headline and video specs, the no-text rule, and AdRender."
category: Platform and format guides
slug: amazon-sponsored-display-ad
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 14
steps:
  - name: "Create a display campaign"
    text: "In Amazon Ads Agent, go to Campaigns, then Create Campaign, then Display, Video, and Audio, then Display. Old Sponsored Display campaigns keep running."
  - name: "Choose the goal and the bid type"
    text: "Optimize for conversions, page visits or viewable impressions. You pay per click or per 1,000 viewable impressions."
  - name: "Pick targeting"
    text: "Target products and categories, Amazon audiences, or shoppers who viewed or bought your products or similar ones."
  - name: "Add custom creative"
    text: "Add a logo, a headline of up to 50 characters, and custom images at 1200 x 1200, 900 x 1600 and 1200 x 628 with no text, logos or prices on them."
  - name: "Add a 16:9 video if you have one"
    text: "Video needs 1920 x 1080 or higher, 6 to 45 seconds, MP4, up to 500 MB, and captions because it plays muted."
  - name: "Make the custom images and video in AdRender"
    text: "Render text-free lifestyle images in the right shapes and a 16:9 video from a running ad, check them, then upload them to the campaign."
faq:
  - q: "What happened to Sponsored Display?"
    a: "Amazon's Sponsored Display page now says Sponsored Display is now known as display ads, inside Amazon Ads Agent. Existing Sponsored Display campaigns keep running uninterrupted, and you create new ones under Display, Video, and Audio, then Display."
  - q: "What size should a custom image be for Amazon display ads?"
    a: "Amazon's eCommerce display spec page lists responsive custom images at 1200 x 1200 (1:1), 900 x 1600 (9:16) and 1200 x 628 (1.91:1). Its cropping tool needs at least 600 x 600 pixels and takes files up to 5 MB."
  - q: "Can I put text or a price on my custom image?"
    a: "No. Amazon's spec page says custom images cannot contain text, logos, calls to action, white or transparent backgrounds, or pricing and savings claims. Amazon adds the live price, rating, deal badges and button to the ad itself."
  - q: "How much do Amazon display ads cost?"
    a: "There is no minimum spend. Amazon's display ads guide suggests starting with the $1 default bid for cost-per-click campaigns and the $5 default bid for vCPM campaigns, and a daily budget of $40 to $60 for small and medium businesses."
related:
  - /guides/amazon-sponsored-brands-video-ad
  - /guides/make-video-ads-with-amazon-ads-video-generator
  - /guides/retargeting-ads-for-shopify-abandoned-carts
  - /guides/lifestyle-vs-studio-product-shots
  - /guides/google-display-ad-sizes
  - /guides/ai-product-shots
---

**Amazon's Sponsored Display is now called display ads. You create them in Amazon Ads Agent under Campaigns, Create Campaign, then Display, Video, and Audio, then Display, and existing Sponsored Display campaigns keep running. Amazon builds each ad from your product listing, with the live price, rating and a button, and you can add a logo, a headline of up to 50 characters, text-free custom images at 1200 x 1200, 900 x 1600 and 1200 x 628, and a 16:9 video.** Because Amazon builds the ad around your image, the creative work is mostly one thing: a clean, text-free picture that makes someone stop and look at the product.

This guide follows Amazon Ads' own pages as of December 2026. Some of them still say Sponsored Display and some say display ads, so expect both names in the console and in help pages for a while.

## What changed

Amazon's Sponsored Display product page now reads "Sponsored Display is now known as display ads". From that page:

- **Existing campaigns** "will continue to run uninterrupted". You find them under Display, Video, and Audio campaigns in Amazon Ads Agent.
- **New campaigns** go through Campaigns, then Create Campaign, then Display, Video, and Audio, then Display.
- **Amazon Ads Agent** brings sponsored ads and Amazon DSP workflows into one workspace. Amazon's unBoxed 2026 recap, dated September 30, 2026, describes it as bringing together what was formerly the DSP and the Ads Console.
- **Reach.** Amazon says display ads reach shoppers on and off Amazon, including Twitch, Fire TV, Echo Show and sites across the open internet.

## Before you start

- **Eligibility.** Amazon's display ads guide names vendors and professional sellers enrolled in Amazon Brand Registry.
- **Clean product detail pages.** The default ad uses your main product image, title, star rating, Prime badge and price, refreshed when the listing changes.
- **Products in stock**, since the ad sends shoppers to the product detail page.
- **A logo file** at least 600 pixels wide and 100 pixels high.
- **Lifestyle images without text**, if you want custom images.

## Targeting, goals and bids

From Amazon's display ads guide:

| Choice | Options |
| --- | --- |
| Optimize for | Conversions (Amazon's suggestion for a first campaign), page visits, or viewable impressions |
| Pay | Per click (CPC) or per 1,000 viewable impressions (vCPM) |
| Starting bid | $1 default for CPC, $5 default for vCPM |
| Budget | No minimum; $40 to $60 a day suggested for small and medium businesses |
| Contextual targeting | Specific products or categories, refined by price, brand and Prime shipping |
| Audiences | Amazon audiences, interests, life events, lifestyle and in-market groups |
| Views remarketing | Shoppers who viewed your products or similar ones but did not buy |
| Purchases remarketing | Shoppers who bought your products or related ones |

Amazon suggests pairing contextual targeting with views remarketing, running with no end date, and allowing 7 to 14 days for sales to be attributed.

## Where the ads show

- **On Amazon:** product detail pages, next to customer reviews, under the featured offer, shopping results pages, and the home page for audience targeting.
- **Off Amazon:** Amazon-owned sites such as Twitch, plus third-party apps and websites.

Off Amazon, the ad comes in many sizes. Amazon's custom image page says one image can serve in up to 12,000 size variations, which is why you give it a few shapes rather than finished banners.

## Creative specs

From Amazon's eCommerce display spec page, last published November 2026:

| Asset | Requirement |
| --- | --- |
| Custom image, square | 1200 x 1200 pixels (1:1) |
| Custom image, tall | 900 x 1600 pixels (9:16) |
| Custom image, wide | 1200 x 628 pixels (1.91:1) |
| Cropping tool | At least 600 x 600 pixels, up to 5 MB, JPEG or PNG |
| Logo | At least 600 x 100 pixels, up to 1,000 KB, JPG, GIF or PNG |
| Headline | Up to 50 characters |
| Disclaimer | Up to 60 characters |
| Video | 16:9, MP4, up to 500 MB |

Amazon's display ads video guide adds that video should be 1920 x 1080 or higher, at least 6 seconds and no more than 45, with a bit rate of at least 1 Mbps. The moderation guide lists the same 6 to 45 second range.

### What Amazon adds for you

Amazon fills in the live price, star rating and Prime eligibility from the listing, deal badges such as Lightning Deals, coupons and Subscribe & Save, and a button such as Shop now or Add to Cart. That is why your own creative must not repeat any of it.

### Rules for custom images and headlines

From the same spec page:

- **No text, logos, calls to action or prices** on the custom image, and no white or transparent background.
- **No black, solid or blurred bars** around the image.
- **Headlines** cannot include prices or savings, exclamation points, forceful wording, or unsupported claims such as "best".
- **Use sentence case** for the disclaimer and custom image copy.

Amazon's moderation guide adds that display ads are static unless you use video, and that you should not add your own call-to-action button because the ad has one. A custom image you used in other Amazon sponsored ads can be reused, but it is reviewed again against the display ad rules. This is general information about Amazon's published rules, not legal advice.

## What makes a good custom image

With no text allowed, the picture does all the work.

1. **One product, large and clear.** Thumbnails can be small. Leave the product centered with some room around it, since Amazon fits each shape into many slot sizes.
2. **A real setting.** Amazon describes custom images as a way to add background color and art direction. A lifestyle scene or a bold colored background stands out next to white product shots. The [lifestyle vs studio shots guide](/guides/lifestyle-vs-studio-product-shots) covers when each works.
3. **Make all three shapes.** Square, tall and wide, each composed for its shape rather than stretched.
4. **Let the headline sell.** Use the 50 characters for the benefit, not the price.
5. **Match the listing.** The product in the image must be the one on the detail page, in the same color and size.

### Three pictures with no text on top

No headline, no price and no button, only the product in a setting. The names you see are printed on the bottles themselves. We made these with the [Product Shots skill](/guides/ai-product-shots) for an example brand we set up with our own logo.

```adsizes
row: 1
ad: /ad-packs/beauty/products/perfume-podium.webp | The perfume bottle on a stone podium in violet light | On a podium | 1080x1080
ad: /ad-packs/beauty/products/serum-hand.webp | The serum bottle held up in a hand outdoors in golden light | In a hand | 1080x1080
ad: /ad-packs/beauty/products/serum-floating.webp | The serum bottle floating on orange with drops of serum | On a color | 1080x1080
caption: All three have a background, because Amazon does not accept a white or transparent one.
```

## Common mistakes

- **A finished ad as the custom image.** Text, a logo or a "Shop now" button gets the image rejected.
- **A white-background product shot as the custom image.** Amazon already shows your main image; the custom image is where you add a scene or color.
- **"Save 20%!" in the headline.** Prices, savings and exclamation points are not allowed there.
- **A 1:1 video.** Display video is 16:9.

## Make display ad creative in AdRender

AdRender makes the creative; it does not create Amazon campaigns, set bids or pick audiences. You upload what it renders in Amazon Ads Agent.

1. **Add your brand.** In Brands & Campaigns press Add and Scan your website, upload assets, or connect your Shopify store on any plan, including Free. Your logo, colors and products come in.
2. **Make text-free custom images in Playground.** Choose Playground, pick your brand and product, and write a short prompt such as "product on a kitchen counter in morning light, no text, no logo, no price". A template is optional, so you can also add a reference image of a scene you like.
3. **Pick the shapes.** In Settings choose Square, Story/Reel (9:16) and Feed Banner (1200 x 628). Choose 2K or 4K resolution so the square and tall images come out large, and check the pixel size against Amazon's 1200 x 1200 and 900 x 1600 before you upload.
4. **Check every image for text.** AI can add stray words or a logo. Any text on a custom image breaks Amazon's rule, so render again or pick another variation.
5. **Make a video.** Switch to Video, search 100M+ real running ads by niche, press Use on a 16:9 ad and press Render. Output matches the reference's aspect ratio. Test in Flash mode, then upscale the one you run to 1080p, Amazon's minimum for display video. Clone and Playground do not keep the reference music, and the ad plays muted anyway, so add captions.
6. **Download and upload.** Everything lands in My Ads Library with no watermark on any plan.

AdRender's IAB sizes such as 300 x 250 and 728 x 90 are for networks that take finished banners, such as Google Display. For Amazon display ads, upload the text-free images and let Amazon build the ad.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro is $99 for 1,000 and Scale is $299 for 3,500. Video is priced per second and the cost shows before you render.

## Next step

Make three text-free scenes for your best seller, one per shape, and run them in a display campaign with views remarketing next to the default creative. Compare click-through rate and sales after two weeks. For search placements, see the [Sponsored Brands video ad guide](/guides/amazon-sponsored-brands-video-ad). If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-amazon-sponsored-display-ad)

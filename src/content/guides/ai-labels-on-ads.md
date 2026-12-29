---
title: "AI labels on ads: what Meta, TikTok, Google and YouTube require"
description: "How Meta, TikTok, Google Ads, Merchant Center and YouTube label AI-made ads, what you must disclose yourself, and what platforms label automatically from C2PA data."
category: Ad ops and testing
slug: ai-labels-on-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 30
steps:
  - name: "Sort your ads by how AI was used"
    text: "Separate minor edits such as color, cropping and background cleanup from fully AI-generated images, video or audio, and from content that shows a real person or event that did not happen."
  - name: "Apply each platform's own label"
    text: "Use TikTok's AI-generated content disclaimer, Google's AI label setting on each asset, and Meta's disclosure for political and social issue ads, or add a clear label of your own."
  - name: "Expect automatic labels"
    text: "Meta, TikTok, Google and YouTube may label content on their own from their tools or from industry signals such as C2PA Content Credentials, and those labels may not be removable."
  - name: "Keep the metadata"
    text: "Do not strip AI metadata from files, and in Merchant Center keep the IPTC tag on AI-generated product images and use the structured fields for AI-written titles and descriptions."
  - name: "Check election and regional rules"
    text: "Election ads and ads aimed at regions with AI disclosure laws have stricter rules. Check the current policy and get legal advice where needed."
faq:
  - q: "Do I have to label AI-generated ads on Meta?"
    a: "For social issue, electoral or political ads, yes: Meta's policy requires advertisers to disclose photorealistic images, video or realistic audio made or altered with AI in certain cases, and rejects ads that should have been disclosed. For other ads, Meta's published pages describe labels Meta applies itself, from its own AI tools and, since June 2026, by detecting industry signals from third-party tools."
  - q: "What does TikTok require for AI-generated ads?"
    a: "TikTok's misleading and false content policy allows significantly edited and AI-generated content in ads if you apply its AI-generated content label or add a clear disclaimer, caption, watermark or sticker of your own. TikTok says undisclosed AI-generated content found in an ad leads to the ad being rejected or restricted."
  - q: "Does Google label AI-generated ads?"
    a: "Google Ads has an AI label setting for image and video assets, shown to users under How this ad was made in My Ad Center, and with visible overlays in some regions. Google may also label assets itself where the law requires it or from signals from other platforms, and adds SynthID and C2PA data to images and videos made with Google Ads tools."
  - q: "What is C2PA?"
    a: "C2PA is an industry standard for Content Credentials, signed data that travels with a file and can record how it was made. TikTok and YouTube say they may label content automatically when it carries Content Credentials, and Meta says it detects industry-standard signals. The C2PA's own FAQ notes that this data can be removed, so it is not a reliable substitute for your own label."
  - q: "Is this legal advice?"
    a: "No. This is a summary of the platforms' own pages, checked December 2026. Laws on AI disclosure differ by country and state and are changing, so get legal advice for your situation."
related:
  - /guides/ugc-style-video-ads
  - /guides/make-avatar-video-ads-in-heygen
  - /guides/fix-a-rejected-facebook-ad
  - /guides/google-shopping-ads-from-shopify
  - /guides/music-for-video-ads
  - /solutions/not-ai-slop
  - /guides/beauty-ad-pack
---

**Platforms handle AI in ads in two ways: labels you must add yourself, and labels the platform adds on its own. TikTok requires you to label significantly edited or AI-generated ads, Google Ads offers an AI label setting per asset and requires election advertisers to disclose synthetic content, Meta requires disclosure in political and social issue ads, and all of them may add a label automatically from their own tools or from C2PA data in the file.** Minor edits such as color correction or cropping generally do not need a label. Fully AI-made images, video or audio, and content that shows a real person or event that did not happen, do.

Everything below comes from the platforms' own pages and was checked December 2026. Policies in this area change often, so check the current page before a big launch. This is general information, not legal advice.

## Two kinds of label

| | Advertiser disclosure | Automatic label |
| --- | --- | --- |
| Who applies it | You, through a setting, a checkbox or a label in the creative | The platform |
| When | Before the ad runs | When the platform's tools made the asset, or it detects signals in the file |
| If you skip it | The ad can be rejected or restricted, and repeat cases can bring penalties | Not your choice. Some automatic labels cannot be removed |

Do not rely on automatic labels: the disclosure rules apply whether or not a platform detects the AI content.

## Summary by platform, checked December 2026

| Platform | What you must do | What the platform may do on its own |
| --- | --- | --- |
| Meta | Disclose AI-made or altered realistic media in social issue, electoral or political ads | Show "AI info" in About this ad for ads made with its AI tools or detected from industry signals |
| TikTok | Use the AI-generated content label or your own clear disclaimer on significantly edited or AI-generated ads | Reject or restrict undisclosed AI content. Auto-label organic content with Content Credentials |
| Google Ads | Election ads: tick "Altered or synthetic content". Other ads: use the AI label setting where rules require it | Label assets where legally required or from other platforms' signals. Add SynthID and C2PA to assets made with Google Ads tools |
| Merchant Center | Keep the IPTC AI tag on AI-generated product images. Use structured fields for AI-written titles and descriptions | Not described |
| YouTube | Creators disclose realistic AI content in YouTube Studio | Label content made with YouTube's AI tools, content with C2PA data, or content its systems detect |

## Meta

**Labels Meta applies.** Meta's newsroom post on generative AI transparency in its ads products, published in February 2025 and updated June 1, 2026, says:

- When Meta's own generative AI creative features make a significant edit, a label appears in the three-dot menu or next to the "Sponsored" label.
- If those tools add an AI-generated photorealistic person, the label appears next to "Sponsored", not behind the menu.
- If the tools make no significant edit and add no photorealistic person, Meta applies no AI label.
- From the June 2026 update, Meta says it detects ads created or edited with third-party AI tools through industry-standard signals, and shows an "AI info" label within About this ad, reached from the three-dot menu.
- Meta notes the experience may vary by region because of legal requirements.

Meta's help page on how AI-generated images in ads are labeled says minor changes such as resizing or color correction usually do not add a label. We could load that page only through one of its regional versions when this guide was checked.

**What you must disclose.** Meta's policy on ads about social issues, elections or politics requires advertisers to disclose when such an ad contains a photorealistic image or video, or realistic-sounding audio, made or altered with AI to show a real person saying or doing something they did not, a realistic person or event that does not exist or did not happen, or altered footage of a real event. Meta says it rejects ads that should have been disclosed, and that repeated failure can lead to penalties.

For ordinary product ads, Meta's published pages describe the labels above rather than a general disclosure duty. That does not make it fine to present a rendered person as a real customer, which the [UGC-style ads guide](/guides/ugc-style-video-ads) covers.

## TikTok

**What you must do.** TikTok's misleading and false content policy for ads says significantly edited media and AI-generated content are allowed if you apply the AI-generated content label or add a clear disclaimer, caption, watermark or sticker of your own. It treats these as significant:

- Images, video or audio that are completely AI-generated.
- Showing the main subject doing something they did not do.
- Making the main subject say something they did not say, for example with AI voice cloning.

Its examples of edits that do not need a label are adjusting lighting, brightness or color saturation, removing or changing backgrounds, and denoising. If you are unsure, TikTok says to label. If TikTok finds undisclosed AI-generated content, it says the ad will be rejected or restricted. The same policy prohibits using a public figure's likeness without permission.

**How.** TikTok's help page on ad disclaimers lists an AI-generated content disclaimer that adds a text label at the bottom of an in-feed ad for its full length, which viewers can tap for an explanation. It works on Spark Ads and non-Spark Ads, and TikTok notes the feature may not be available to every account.

**Automatic labels.** TikTok's help page on AI-generated content, written for all content, says TikTok may apply its "AI-generated" label automatically, including to content that carries Content Credentials, and that creators cannot remove an automatic label.

## Google Ads

**The AI label setting.** Google Ads Help describes an AI label you set per image or video asset: when you review assets while creating a campaign, in the Asset library for existing assets, or when you generate new assets. Ads that use labeled assets show a disclosure under "How this ad was made" in My Ad Center, reached from the three-dot menu on ads in Search, YouTube and Discover. Google says ads targeting the EU, India, New York, California, South Korea and Vietnam can also show visible overlays.

**Labels inside the creative.** Google's July 2026 policy update allows text or visual AI labels inside image and video creatives, and says they will not count against its text overlay and watermark policies. Google Ads Help suggests keeping such labels away from corners and edges, which can be trimmed, and opting out of image enhancements that could crop them.

**Automatic labels.** Google may label assets where the law requires it or based on signals from other platforms, and assets in fully automated features may be labeled for you. Google says these labels cannot be overwritten. Images and videos made with Google Ads tools get SynthID watermarks and C2PA metadata.

**Google's caveat.** Google says the AI label setting does not guarantee compliance with specific regulations and recommends legal guidance.

**Election ads.** Google's political content policy requires election advertisers to tick the "Altered or synthetic content" box in campaign settings when an ad has synthetic or digitally altered content that realistically shows real or realistic-looking people or events. For some YouTube and feed formats Google generates the disclosure. For other formats the advertiser must add a clear and conspicuous one too. Edits that are inconsequential to the ad's claims, such as resizing, cropping, color correction or background edits that do not create realistic events, are out of scope.

## Google Merchant Center

Google's Merchant Center page on AI-generated content, checked December 2026, says:

- **Images.** AI-generated product images must carry the IPTC DigitalSourceType tag "TrainedAlgorithmicMedia", and you must not remove that metadata. This applies to the main image, additional images and lifestyle images.
- **Titles and descriptions.** AI-generated titles and descriptions must go in the structured title and structured description attributes, with the digital source type set to "trained_algorithmic_media".

The [Google Shopping guide](/guides/google-shopping-ads-from-shopify) covers the feed setup. Real product photos are the simplest choice for the main image.

## YouTube

YouTube's help page on disclosing altered or synthetic content asks creators to disclose realistic AI content, such as making a real person appear to say or do something they did not, by choosing "Yes" under AI use in YouTube Studio. YouTube may then show a label in the player or the description. It may also label content automatically when it was made with YouTube's AI tools, carries C2PA metadata or is detected by its systems, and those labels generally cannot be changed.

That page is written for creators and does not address ads. Video ads on YouTube are run through Google Ads, so the Google Ads rules above apply. Google Ads Help says that when you upload a video to YouTube from within Google Ads, you are asked whether AI was used to make or edit it.

## C2PA and other metadata

C2PA is the industry standard behind Content Credentials. The C2PA's FAQ describes them as signed data that travels with a file and can record how it was made, and says they can hold other metadata such as IPTC. Some tools add this data automatically, as Google does for images and videos made in Google Ads, and TikTok, YouTube, Google and Meta say they use such signals for automatic labels.

Two practical points from the C2PA's own FAQ: the metadata can be removed, on purpose or by accident, and any change to the file breaks the signature. So a re-export can drop it, and a platform may or may not label the ad. Neither outcome changes what you must disclose.

## A simple checklist

1. **Note how each creative was made:** real footage, edited, or AI-generated.
2. **Label everything AI-generated on TikTok** with its disclaimer or your own.
3. **Set the AI label on Google assets** where you target regions with disclosure rules, or whenever in doubt.
4. **Disclose in political and social issue ads** on Meta and Google, every time.
5. **Never show a real person, or a realistic person, doing or saying something they did not** without a clear label, and never present a rendered person as a real customer.
6. **Keep metadata in Merchant Center images** and use the structured fields for AI-written text.

## Where AdRender fits

AdRender renders image and video ads with AI from real ads that are already running, among 100M+ searchable by niche and platform. Clone remakes a template video for your brand, and Playground makes a new video from a prompt. Treat what AdRender renders as AI-generated or AI-edited content and label it as each platform asks.

All three pictures below were rendered. No person was photographed, and the products belong to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/fra-2.webp | A woman with orange blush holding the perfume on her open hand, "Sunset, bottled"
ad: /ad-packs/beauty/ads/ski-4.webp | A woman in front of a blue sky with the serum in one hand and the cream in the other, "Morning" and "Night" next to them
ad: /ad-packs/beauty/ads/gro-4.webp | The trimmer at a man's cheek, very close, orange light ring glowing, "Friday prices before Friday" and $69 on a glass panel
caption: They look like photos, which is exactly why a label matters.
```

1. **Render your ads** from a template with your brand and product, in any of 11 ad sizes, with no watermark on any plan.
2. **Review every render** for claims, people and products. A rendered person is not a customer, and a rendered demo has to match what your product really does.
3. **Decide the label per platform** with the table above. AdRender's product pages do not say whether rendered files carry C2PA or IPTC data, so do not count on an automatic label. Add the platform's label yourself.
4. **Upload the ads to each platform** and set the label there. AdRender makes the creatives. It does not publish ads or set platform labels for you.

## What it costs in AdRender

The token cost is shown before you render, and failed renders are refunded. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500.

## Next step

Go through the ads you are running now, mark which were made or changed with AI, and add the platform's label to each one that needs it before your next upload. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-ai-labels-on-ads)

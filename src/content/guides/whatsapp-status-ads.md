---
title: "WhatsApp Status ads: where they show, who can run them and what to make"
description: "How ads in WhatsApp Status work: the Updates tab, promoted channels, where they run, the 9:16 creative, how they are set up in Meta's tools, and AdRender."
category: Platform and format guides
slug: whatsapp-status-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 12
steps:
  - name: "Check you can run them"
    text: "Meta's developer docs say ads in Status are available globally except in the EU, the UK, Iran, Cuba, Russia and North Korea, and some ad categories are excluded."
  - name: "Make a vertical ad"
    text: "Status is a 9:16 format. Build a single image, a single video or a carousel, the formats Meta's docs list for Status."
  - name: "Pick where the tap goes"
    text: "Send people into a WhatsApp chat with your business or to a page on your website, depending on the objective."
  - name: "Add Status with Instagram Stories"
    text: "Meta's docs say the WhatsApp Status placement is available when Instagram Stories is also selected. Standalone Status campaigns are not supported."
  - name: "Set the WhatsApp identity and preview"
    text: "Choose which name and picture show on the Status ad, then preview before you publish."
faq:
  - q: "Where do ads show in WhatsApp?"
    a: "Only in the Updates tab. WhatsApp's announcement of June 16, 2025 says subscriptions, promotions and ads appear only on the Updates tab, away from personal chats. Status ads show between people's Status updates, and promoted channels show in the channel directory."
  - q: "Can I run a WhatsApp Status ad on its own?"
    a: "Not as of December 2026. Meta's developer docs say WhatsApp Status is available when Instagram Stories is also selected and that standalone Status campaigns are not supported at this time."
  - q: "Are WhatsApp Status ads available in Europe?"
    a: "Meta's developer docs say ads in Status are available globally except in the EU, the UK, Iran, Cuba, Russia and North Korea. Check the current docs before you plan a campaign, because availability changes."
  - q: "Do I need a WhatsApp Business account?"
    a: "Not for every setup. Meta's docs say a WhatsApp Business Account is not required when the ad sends people to a website. To send people into a WhatsApp chat, you need a WhatsApp number connected to your business, as for click-to-WhatsApp ads."
  - q: "Can Advantage+ creative enhancements run on Status ads?"
    a: "Meta's developer docs say Advantage+ creative tools are not available for the WhatsApp Status placement. Upload the finished 9:16 ad you want people to see."
related:
  - /guides/click-to-whatsapp-ad
  - /guides/facebook-stories-ad
  - /guides/instagram-story-ad-9x16
  - /guides/vertical-video-safe-zones
  - /guides/ad-sizes-cheat-sheet
  - /lp/meta-ads-maker
  - /guides/fashion-ad-pack
---

**WhatsApp Status ads are full-screen 9:16 ads that show between people's Status updates in WhatsApp's Updates tab, never in personal chats. You run them from Meta's ads tools, and as of December 2026 Meta's developer docs say the Status placement only runs alongside Instagram Stories, is available globally except in the EU, the UK, Iran, Cuba, Russia and North Korea, and accepts a single image, a single video or a carousel.** A tap can open a WhatsApp chat with your business or a page on your website. If you already make Story ads, you already have the right shape.

WhatsApp announced ads in Status and promoted channels on June 16, 2025, and said it would roll them out slowly over the following months. This guide covers what Meta's own pages say about the format now. For ads on Facebook and Instagram that open a WhatsApp chat, see the [click-to-WhatsApp ad guide](/guides/click-to-whatsapp-ad).

## What Meta announced

WhatsApp's announcement, published on its blog and on Meta's newsroom, introduced three things for the Updates tab:

| Feature | What it does | Who it is for |
| --- | --- | --- |
| Ads in Status | Ads shown between Status updates, so people can find a business and start a conversation | Businesses advertising through Meta |
| Promoted channels | Lets channel admins boost a channel so more people find it in the channel directory | Channel admins |
| Channel subscriptions | People pay a monthly fee for exclusive updates from a channel | Channel admins |

The announcement says "Subscriptions, promotions and ads will appear only on the Updates tab, away from your personal chats." It also says ads use limited information such as country or city, language and the channels someone follows, plus ad preferences and information from other Meta accounts for people who have linked WhatsApp in Accounts Center. Personal messages, calls and the groups someone is in are not used to choose ads, and WhatsApp says it will never sell or share phone numbers with advertisers.

## Where things stand, December 2026

- **Ads in Status.** WhatsApp's business site describes them as a way to extend Meta ad campaigns to WhatsApp Status, and its Create an ad button leads to Meta Ads Manager. Meta's Marketing API docs have a full page on them.
- **Promoted channels.** WhatsApp's business page for ads still marked promoted channel ads as coming soon when we checked. Trade press has reported wider rollouts since, so check what your account offers.
- **Later expansions.** Trade press has also reported Meta pairing Status with click-to-message ads, so an ad on Facebook or Instagram can lead into a WhatsApp Status style promo with a chat button, in some regions. We could not confirm this on a Meta page, so treat it as reported, not documented.

## Who can run Status ads

From Meta's developer docs for ads in WhatsApp Status, checked December 2026:

- **Regions.** Available globally except in the EU, the UK, Iran, Cuba, Russia and North Korea.
- **Excluded categories.** Campaigns in the housing, employment or financial special ad categories that target the US or Canada are not yet eligible. Social issue, election and political ads are not supported.
- **Not compatible.** A/B testing, dynamic creative optimization and reach and frequency buying.
- **Age.** WhatsApp requires users to be at least 13, older in some countries. Meta's docs say WhatsApp does not show ads for age-restricted goods or services to people of unknown age.

## Creative specs for Status ads

Meta's developer docs describe Status as single vertical images or videos up to 60 minutes with a 9:16 aspect ratio, which disappear after 24 hours. For ads, the docs list:

| Item | What Meta's docs say |
| --- | --- |
| Shape | 9:16 vertical |
| Formats supported | Single image, single video, carousel of up to 10 cards |
| Formats not supported | Collection and flexible format ads |
| Advantage+ creative | Not available for the Status placement |
| File sizes and resolution | Not given on the Status page |

Because the Status placement runs together with Instagram Stories, the Instagram Stories specs are a safe base: 1440 x 2560 pixels, with about 14 percent of the top, 35 percent of the bottom and 6 percent of each side kept free of text and logos. The [Instagram Story ad guide](/guides/instagram-story-ad-9x16) covers that layout. Meta does not publish separate WhatsApp Status safe zones that we could find, so preview the ad on the WhatsApp placement before you publish.

## Where a tap goes

Meta's docs list these destinations for Status ads, depending on the objective and conversion location:

- **A WhatsApp chat.** WhatsApp's business site says people who tap are taken straight into a chat with your business. Messaging destinations must include WhatsApp. Messenger alone does not qualify.
- **Your website.** Any page, such as a product page or an offer. Meta's docs say a WhatsApp Business Account is not required for the website destination.
- **An app or an Instant Form.** Meta's developer docs list both. WhatsApp's business site still marked app destinations as coming soon, so check your account.

Phone call destinations, Facebook events and Instant Experience are not supported. For value optimization on Status, Meta's docs say you need the website destination and the standard Purchase event from the Meta Pixel or Conversions API.

## How Status ads are set up

Meta's developer docs describe the setup for the Marketing API, and WhatsApp's business site sends advertisers to Ads Manager. We could not load a Meta help page with the Ads Manager steps when this guide was checked, so the steps below describe the process in general terms.

1. **Pick an objective.** Meta's docs list Awareness, Traffic, Engagement, Leads, Sales and App promotion, each with its own optimization goals.
2. **Choose the conversion location.** WhatsApp for chats, or your website.
3. **Choose placements.** Include WhatsApp Status together with Instagram Stories. The docs say Status is available when Instagram Stories is also selected.
4. **Exclude people of unknown age if your product needs it.** The docs explain how default age targeting can include people of unknown age.
5. **Add a 9:16 image, video or carousel.** Write the text as you would for a Story ad.
6. **Set the WhatsApp identity.** Meta's docs let you choose the name and picture on the Status ad, from your Facebook Page or a connected WhatsApp number. If you set nothing, the Facebook Page identity shows. To change it later, you need a new creative.
7. **Preview each placement and publish.** Check the WhatsApp preview as well as Instagram Stories.

## Creative that fits Status

People open the Updates tab to see what friends and channels posted. An ad that looks like a glossy banner stands out for the wrong reason.

- **Make it feel like a Status.** A phone-shot style photo or short video, one clear message, no tiny print.
- **Show the product in the first second.** Status moves on with a tap, as Stories do.
- **Say why to chat.** If the tap opens WhatsApp, give a reason: ask for sizes, get a quote, check delivery to your area.
- **Keep video short.** Status can hold long videos, but an ad should make its point in a few seconds.
- **Use the carousel for range.** Up to 10 cards can show colors, sizes or a short how-to.
- **Match the chat.** The person who taps lands in a conversation. Have the greeting and quick answers ready, as the [click-to-WhatsApp guide](/guides/click-to-whatsapp-ad) explains.

### Three finished ads in 9:16

The products belong to an example brand we set up with our own logo.

```adset
ad: /ad-packs/fashion/sizes/story-gown.webp | A woman in the cobalt gown on a sand-colored wall, "Made To Turn Heads" across the middle, full 9:16 height
ad: /ad-packs/fashion/sizes/story-tee.webp | A man running in the washed black tee under a dark blue sky, "Labor Day sale, 40% off" above him, full 9:16 height
ad: /ad-packs/fashion/sizes/story-sneaker.webp | A woman in violet in front of a huge moon wearing the sneakers, "Orbit, $129" beside her, full 9:16 height
caption: One picture and one message each. For a chat, change the line to a question people can answer.
```

## Common mistakes

- **Planning a Status-only campaign.** Meta's docs say it is not supported yet.
- **Targeting the EU or the UK.** Status ads are not available there according to Meta's docs.
- **Expecting Advantage+ creative to fix the frame.** It is not available on this placement, so upload a native 9:16 ad.
- **Sending people to chat with nobody there.** Answer quickly, or send them to a product page instead.

## Make Status ads in AdRender

AdRender makes the 9:16 creative. You upload it and set up the campaign in Meta's tools, because AdRender does not publish ads or set targeting.

1. **Add your brand** by scanning your website, uploading your own photos and documents, or connecting Shopify on any plan, including Free. Each product gets hooks, headlines and calls to action, with a performance score and a safety check.
2. **Pick a template** from 100M+ real ads already running, searchable by niche and platform. Vertical ads from messaging-led brands in your niche are a good place to start.
3. **Choose 9:16 in the cockpit** with your brand and product. Add 4:5 if the same campaign also runs in feeds.
4. **Render image or video.** Clone remakes a video template for your brand, up to 45 seconds and in the reference clip's aspect ratio. Playground makes a new video from a prompt. The token cost shows before you render.
5. **Download and upload** the files to your campaign, then preview the WhatsApp Status placement.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. There is no watermark on any plan.

## Next step

Check that your target countries are covered, then render a 9:16 image and a short 9:16 video for one product and add them to a campaign that runs Instagram Stories and WhatsApp Status together. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-whatsapp-status-ads)

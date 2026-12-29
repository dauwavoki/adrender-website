---
title: "How to keep likes and comments when you duplicate a Facebook ad"
description: "Keep a winning ad's likes and comments when you move it to a new ad set or campaign: use the existing post ID, find it, and know the limits."
category: Ad ops and testing
slug: keep-social-proof-when-duplicating-facebook-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 28
steps:
  - name: "Understand where engagement lives"
    text: "Likes, comments and shares belong to the post behind an ad, not to the ad. A new post starts at zero."
  - name: "Find the post ID of the winning ad"
    text: "Open the ad's preview and the post it uses, or read the ad creative's post ID, which takes the form PageID_PostID."
  - name: "Build the new ad from the existing post"
    text: "In the new ad set or campaign, create an ad with the use existing post option and select or enter that post ID."
  - name: "Check what cannot carry over"
    text: "Dynamic creative, catalog ads and ads customized by placement build their content differently, and editing the media or text creates a new post."
  - name: "Moderate the shared comments"
    text: "Every ad on the post shows the same comments, so answer questions and hide spam in one place."
faq:
  - q: "Why does a duplicated ad lose its likes and comments?"
    a: "Because a standard duplicate can create a new post. Meta's developer docs explain that an ad built from new creative creates an unpublished Page post, and a new post has no engagement. To keep it, the new ad has to point at the same post as the original."
  - q: "What does a Facebook post ID look like?"
    a: "For a Page post it is the Page ID and the post ID joined by an underscore, as Meta's developer docs describe the object_story_id. In Ads Manager you can usually also search for or select the post instead of typing the ID."
  - q: "Can I keep social proof on an Instagram post?"
    a: "Yes, by building the ad from the Instagram post itself. Meta's Instagram docs describe using an existing post as an ad, and say posts with copyrighted music or interactive elements such as filters cannot be boosted."
  - q: "Can I change the headline and keep the comments?"
    a: "Not if the change edits the post. Changing the media or text of an ad usually means a new post, which starts with no likes or comments. Decide the copy before the first launch, or accept starting again."
  - q: "Does keeping engagement make the ad perform better?"
    a: "Meta does not publish a figure for that, and we have not seen one on its pages. Advertisers keep engagement because a post with real reactions and answered questions looks more trusted. Judge the moved ad on cost per purchase, as you would any other."
related:
  - /guides/meta-ads-naming-convention
  - /guides/ad-creative-testing-framework
  - /guides/customer-review-ads
  - /guides/how-to-spot-ad-fatigue
  - /guides/meta-partnership-ads
  - /guides/creative-diversity-for-meta-andromeda
  - /guides/bath-and-body-ad-examples
---

**To keep a winning ad's likes and comments when you move it to a new ad set or campaign, build the new ad from the same post: use the existing post option in Ads Manager and select or enter the original ad's post ID. Engagement belongs to the post, not the ad, so every ad that points at the same post shows the same reactions and comments.** A plain duplicate, or any edit to the media or text, can create a new post that starts at zero. Dynamic creative, catalog ads and ads customized by placement work differently, so the trick does not apply to them in the same way.

This matters most when you scale a winner, for example from a testing campaign into a main Sales campaign. The ad that earned dozens of real comments in testing should not show up in front of a bigger audience looking brand new.

## Why engagement gets lost

Meta's developer docs for ad creatives explain the mechanics. Every Facebook ad shows a Page post:

- **New creative makes a new post.** When you build an ad from images, video and text, Meta's docs say the creative "creates an unpublished page post" and turns it into the ad. These are the posts advertisers call dark posts: they do not appear on your Page, but they collect reactions and comments.
- **An existing post can be reused.** Meta's docs describe an object_story_id, the ID of a Facebook Page post to use in an ad. An ad creative also reports an effective_object_story_id, the ID of the post it uses, "regardless of whether it's an organic or unpublished page post".

So there are two ways an ad gets its post. If the new ad creates a fresh one, it starts with no engagement. If it reuses the old one, it shows everything the old ad gathered, and new engagement from both ads adds up on that one post.

## Before you start

- **The winning ad,** with enough spend and results that you are sure it is worth moving.
- **Its final copy and media.** Once ads share a post, changing the image, video or text means a new post. Fix typos and decide the headline first.
- **Access to the Page** the post belongs to, through your Business portfolio.
- **Your tracking plan.** Decide URL parameters before the first launch, so you do not need to edit later. The [UTM parameters guide](/guides/utm-parameters-for-meta-ads) has a format.

## Find the post ID

We could not load Meta's help pages on creating ads from existing posts or duplicating ads when this guide was checked, so the steps below describe the process in general terms. Labels in Ads Manager change from time to time.

1. **Open the ad in Ads Manager** and look at its preview.
2. **Open the post behind the ad.** The preview menu usually offers a way to see the Facebook post with its comments. The post's address contains the post ID.
3. **Note the ID in full.** Meta's developer docs give the format as the Page ID and the post ID joined by an underscore. Ads Manager may also accept the post ID alone, or let you pick the post from a list.
4. **For Instagram,** use the Instagram post itself. Meta's Instagram docs describe building an ad from an existing post's media ID, and say eligible posts include a single photo, video, carousel or reel, and active Stories.
5. **With API access,** read the ad creative's effective_object_story_id, which returns the post ID whether the post is organic or unpublished.

Keep the ID in your ad name or a spreadsheet next to the concept it belongs to. The [naming convention guide](/guides/meta-ads-naming-convention) shows one way.

## Build the new ad from the existing post

1. **Create or open the new ad set or campaign** you are moving the winner into.
2. **Create a new ad** in that ad set.
3. **Choose the option to use an existing post** instead of setting up new creative.
4. **Select the post or enter its post ID.** Check the preview shows the same media, text and the existing reactions count.
5. **Set the destination and tracking** if Ads Manager offers them for this post. Some fields cannot change on an existing post, and Meta's help page lists call to action limits for existing posts among its topics.
6. **Publish,** and leave the original ad running or paused as your test plan says. Both now share one post.

### Duplicating instead

Advertisers report that the duplicate flow in Ads Manager can offer to keep the original ad's engagement, and Meta's help page on duplicating ads lists showing existing reactions, comments and shares on duplicated ads among its topics. We could not read the page body, so check the option in your own account. Advertisers also report that this option is not available when the original ad was customized for different placements. Building the new ad from the post ID, as above, avoids the question.

## When engagement cannot carry over

| Situation | What happens | What to do |
| --- | --- | --- |
| You edit the image, video or text | Usually a new post, starting with no engagement | Decide copy before launch, or accept the reset |
| Dynamic creative | Meta's docs describe it as generating variations from an asset feed, not one fixed post | Pick the winning combination and build a normal ad from it |
| Catalog ads | Each person sees products chosen for them, not one fixed post | Keep social proof in your own ads next to the catalog ad |
| Flexible format | Meta picks the format per placement from several assets | Rebuild the winner as a single image or video ad if one asset won |
| Placement asset customization | Advertisers report the keep-engagement duplicate option is not offered | Use the post ID route, or run separate ads per shape |
| Instagram post with copyrighted music or filters | Meta's docs say it cannot be boosted | Use a version without them |
| Post not compatible with the objective | Meta's help page lists this as a known limit | Pick a supported objective or rebuild the ad |

## Look after the shared comments

Sharing a post shares everything on it, good and bad.

- **Answer questions** about price, sizing and delivery. Every viewer of every ad on the post sees the answers.
- **Hide spam and abuse** in one place. Do not hide genuine criticism you can answer instead.
- **Check claims in comments.** If a commenter promises something your product does not do, correct it.
- **Watch for fatigue.** A post that has run a long time collects old comments. The [ad fatigue guide](/guides/how-to-spot-ad-fatigue) covers when to retire a winner.

## Common mistakes

- **Duplicating and then fixing a typo.** The edit can create a new post and lose the engagement you meant to keep.
- **Scaling the wrong ad.** Social proof is a bonus. Move the ad that sells below break-even CPA, not the one with the most likes.
- **Mixing tests on one post.** Two ads on the same post look identical, so they cannot test creative against each other.
- **Fake engagement.** Buying likes or writing comments yourself breaks the trust you are trying to keep. Real reviews belong in a proper [customer review ad](/guides/customer-review-ads).

## Where AdRender fits

AdRender does not publish ads, read post IDs or move engagement. It makes the creative you test before there is a winner to scale, and the next concepts to run beside it.

Here are three concepts for one body wash, which belongs to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/bat-1.webp | The marbled body wash next to violet gift boxes with an orange ribbon on a warm wooden shelf, "The gift of soft skin"
ad: /ad-packs/beauty/ads/bat-4.webp | A woman holding the body wash and a torn photo of herself just out of bed, 7:00 am and 7:15 am, $24 crossed out and $18
ad: /ad-packs/beauty/ads/bat-5.webp | The body wash and the body butter in the snow, "Shop your winter shower essentials", a large 1 + 1 and a button
caption: A gift, a question and a winter set. When one of them wins, that is the post to keep.
```

1. **Add your brand** by scanning your website, uploading assets, or connecting Shopify on any plan, including Free. Each product gets hooks, headlines and calls to action with a performance score and a safety check, so the copy is settled before launch, which matters once ads share a post.
2. **Render several concepts** from 100M+ real ads already running, searchable by niche and platform, in 4:5 and 9:16.
3. **Test, then scale the winner by post ID** as described above, and render fresh concepts to test next to it. Clone remakes a running video ad for your brand, up to 45 seconds, and the token cost shows before you render.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. No plan adds a watermark.

## Next step

Find the post ID of your current best ad, write it next to the ad's name, and the next time you scale it, build the new ad from that post instead of a plain duplicate. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-keep-social-proof-when-duplicating-facebook-ads)

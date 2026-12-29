---
title: "Native-style static ads: notes app, text message and sticky note ads that follow the rules"
description: "How to make static ads that look like a notes app, a text message, a post or a sticky note, why they stop the scroll, and the Meta and TikTok rules on fake UI."
category: Ad ops and testing
slug: native-style-static-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 23
steps:
  - name: "Pick one native format"
    text: "Choose the style that fits the message: a notes app list, a text message, a short post, a sticky note or a handwritten card."
  - name: "Write it like a person"
    text: "Write the text the way someone would type or scribble it, with one message, a real benefit and nothing you cannot back up."
  - name: "Keep the interface honest"
    text: "Use a generic look. No fake play buttons, notifications, checkboxes or other app logos, and no made-up customers."
  - name: "Add the product and a way to act"
    text: "Show the product in the image or the text, and let the ad's own call to action button do the clicking."
  - name: "Test it against your usual ad"
    text: "Run two or three native versions next to a standard product ad with the same offer and budget, and judge on cost per purchase."
faq:
  - q: "Are native-style ads allowed on Facebook and Instagram?"
    a: "The style is allowed. What is not allowed is imagery with functionality that does not exist. Meta's Advertising Standards say ads must not replicate play buttons, notifications or checkboxes, or include features that do not work."
  - q: "Can I make an ad that looks like a tweet or an iMessage?"
    a: "You can borrow the general look of a short post or a chat bubble. Do not copy another company's logo or exact interface, and do not make a conversation look like a real customer's if it is not. A generic style keeps you clear of both problems."
  - q: "Can the text message in the ad be made up?"
    a: "A clearly staged message from the brand is fine. A message presented as a real customer review when no customer wrote it is a fake testimonial. The FTC's rule on consumer reviews and testimonials bans reviews that misrepresent who wrote them."
  - q: "Do native-style ads work better than polished ads?"
    a: "There is no official benchmark. They often stop people because they look like content rather than an ad, but results depend on the product and audience. Test them against your usual ads and decide on cost per purchase."
related:
  - /guides/text-on-ad-images
  - /guides/fix-a-rejected-facebook-ad
  - /guides/customer-review-ads
  - /guides/static-ad-headline-formulas
  - /guides/listicle-ads
  - /guides/ad-creative-testing-framework
  - /guides/fashion-ad-pack
---

**A native-style static ad is an image made to look like everyday content rather than an ad: a notes app list, a text message, a short post, a sticky note or a handwritten card, with the product in it. They stop the scroll because people read them as content first, but they must not fake any interface: Meta's Advertising Standards ban images of play buttons, notifications or checkboxes that do not work, and a made-up customer message is a fake testimonial.** The format is cheap to make and easy to test, which is why it is worth a slot in most creative tests.

AdRender helps here because you can start from native-style ads that brands are already running and render your own version, with your product and your copy.

## The common formats

| Format | What it looks like | Good for | Watch out for |
| --- | --- | --- | --- |
| Notes app | A phone note with a short list or a confession | Reasons to buy, "things I stopped doing" lists | Copying a real app's exact interface |
| Text message | Two or three chat bubbles | A recommendation, a reaction, an objection answered | Presenting a staged chat as a real customer |
| Short post | Plain text in a post card, with a name and avatar | One strong opinion or a founder's line | Another platform's logo, a real person's name |
| Sticky note | A note stuck on the product or a mirror | A reminder, a one-line benefit | Handwriting too small to read on a phone |
| Handwritten card | A note in a parcel or on a desk | Thank-you notes, small brand stories | A scrawl that nobody can read |

All of them share two things: the words carry the message, and the design looks ordinary on purpose.

## Why they stop people

These reasons come from how the format works, not from a benchmark. Results vary by product and audience.

- **They look like something to read, not something to skip.** A plain note sits closer to what people scroll past from friends than a polished product shot does.
- **The message is in plain words.** A list of three reasons says more in a glance than a photo can.
- **They feel personal.** Handwriting and chat bubbles suggest a person behind the ad.
- **They are fast to make.** You can write five versions in an afternoon and let the test pick, which fits the way the [creative testing framework](/guides/ad-creative-testing-framework) works.

The flip side: native ads tire quickly when many brands in a niche use the same look. Keep checking frequency and results, as the [ad fatigue guide](/guides/how-to-spot-ad-fatigue) explains.

### Two ads that look like photos from a friend

Not every native ad is a note or a chat. A plain photo with no words works for the same reason. Each set shows a real ad, a product from an example label we set up with our own logo, and the ad they became.

```pair
id: BAG-1
template: /ad-packs/fashion/templates/bag-1.webp | Brown suede shoulder bag hanging in a bedroom, with a pink bead charm and an initial tag on the strap, no text
product: /ad-packs/fashion/products/bag-orange-front.webp | Orange handbag, front
output: /ad-packs/fashion/ads/bag-1.webp | The orange handbag in a bedroom like a phone snap, with a bead charm on the side, no text
```

```pair
id: STR-4
template: /ad-packs/fashion/templates/str-4.webp | Man in a black tank and shorts standing beside a large black truck outside a brick building, no text
product: /ad-packs/fashion/products/tee-front.webp | Washed black oversized tee, front
output: /ad-packs/fashion/ads/str-4.webp | A man in the tee beside a black truck outside a brick building, no text
```

Both leave the talking to the caption. Both also show the product clearly, so people still know it is an ad for something.

## The rules to respect

These come from the platforms' own policy pages and the FTC, checked December 2026. Policies change, so check the current wording before you launch.

### No fake functionality

Meta's Advertising Standards say: "Ads must not contain images with nonexistent functionality." They add that this "includes imagery that replicates play buttons, notifications, or checkboxes," and ads with features that do not work, such as multiple choice options in the ad creative itself. Meta's example: a banner that is not positioned as a button is fine, while an image of a video play button is not.

For native-style ads, that means:

- **No red notification badges**, unread counts or fake lock screen alerts.
- **No fake buttons** such as Reply, Send, Like or a play arrow that does nothing.
- **No tick boxes or poll options** inviting people to pick an answer.
- **No fake battery, signal or time bars** that make the image read as a real phone screen. Plain bubbles or a plain note work without them.

TikTok's ad format policy says the same in its own words: it does not allow buttons, gestures or text that portray unsupported functionality, and gives "Swipe up to learn more" as an example.

### Meta's own interface

Meta's policy on user interface screenshots says that when an ad shows the interface of a Meta brand, it must show how the interface currently looks and works, within a relevant device, as permitted by the Meta Brand Resource Center. It also says the interface may not be modified, and its glyphs or elements may not be used on their own. So a fake Instagram comment or a made-up Facebook post is risky. A generic post card with no Meta branding is the safer choice.

The same care applies to other companies. Do not put another app's logo or exact screen in your ad. A generic chat bubble or note does the job.

### No made-up customers

The FTC's rule on consumer reviews and testimonials, announced in August 2024, bans reviews and testimonials that misrepresent that they are by someone who does not exist, including AI-generated fake reviews. A text message ad that says "My sister sent me this" and shows a stranger's glowing message reads as a testimonial. If no real customer wrote it, do not present it as one.

What works instead:

- **A real review, quoted word for word, with permission.** The [customer review ads guide](/guides/customer-review-ads) covers how.
- **A message clearly from the brand**, such as a founder's note or "a reminder from us".
- **A staged chat that is obviously a scenario**, about the problem, not a claimed result.

### Personal attributes

Native ads often speak straight to "you", which can run into Meta's rule against ads that assert or imply a person's personal attributes, such as health or financial status. "Your skin is breaking out again" risks it. "Made for skin that breaks out" usually does not. The guide on [fixing a rejected Facebook ad](/guides/fix-a-rejected-facebook-ad) covers this rule.

## How to make one

1. **Pick one message.** One benefit, one reason list or one objection answered. A native ad with five messages reads like an ad again.
2. **Pick the format that suits it.** A list of reasons fits a note. A recommendation fits a chat. A one-line reminder fits a sticky note.
3. **Write the words first.** Keep them short and specific. Examples of the tone, not claims to copy:
   - Notes app: "Things I stopped buying since I got the refill kit: 1. plastic bottles 2. two cleaners 3. the expensive spray"
   - Sticky note on the product: "Pack this. You will forget it otherwise."
   - Brand chat: "Q: does it fit a carry-on? A: yes, it measures 40 x 30 x 20 cm"
4. **Check every claim.** Each number, result and comparison must be true for your product. If it needs proof, put the proof in the ad or cut the claim.
5. **Build a generic interface.** Plain bubbles, a plain note background, no logos, no status bar, no badges, no buttons.
6. **Put the product in.** Either in the image, next to the note, or named clearly in the text. People should know what is being sold.
7. **Make it readable on a phone.** Native ads live or die on legibility. The [text on ad images guide](/guides/text-on-ad-images) covers font size and contrast.
8. **Make each size.** A 4:5 feed version and a 9:16 Stories and Reels version, with the text kept inside the safe zones.
9. **Write the ad text around it.** The primary text and headline can carry the offer, and the platform's own call to action button does the clicking.

## How to test them

- **Test the format against your control.** Run two or three native versions next to your usual product ad, with the same offer, audience and budget.
- **Change one thing at a time.** First test native against polished. Then test which native format wins. Then test the words.
- **Judge on purchases, not clicks.** A curious note can earn clicks from people who do not buy. Compare cost per purchase against your break-even line, as the [break-even ROAS guide](/guides/break-even-roas) explains.
- **Refresh often.** When a native ad tires, a new note with new words is quick to make.

## Common mistakes

- **Faking the phone.** Status bars, notification badges and fake buttons are exactly what Meta's policy describes.
- **A fake friend.** A made-up customer message is a fake testimonial.
- **Too much text.** A note with twelve lines is not read. Three lines often are.
- **No product.** The ad looks native, gets attention, and nobody knows what it is for.
- **Copying another brand word for word.** Use running ads for the format, then write your own words for your own product.

## Make native-style ads in AdRender

AdRender does not invent the look. You start from ads that brands are already running and remake them for your product.

1. **Add your brand.** Scan your website or connect Shopify on any plan, including Free. Each product gets hooks, headlines and calls to action, each with a performance score and a safety check. Short hooks make good first lines for a note.
2. **Find native-style templates.** Search 100M+ real ads already running, by niche and platform, for the format you want, such as note, text message or handwritten styles, and save the ones that suit you.
3. **Press Use and pick your brand and product** in the cockpit. Upload your own product photos with the + button if you want a specific shot.
4. **Steer it with a short note if needed**, such as "keep it as a three-line notes list, no buttons". No prompt is needed otherwise.
5. **Choose sizes.** Pick 4:5 and 9:16, or any of the 11 sizes, and press Render.
6. **Check before you upload.** Read every word, remove any badge or button-like element, and make sure no line reads as a customer review that nobody wrote. AdRender makes the creative. You upload it to your ad account and stay responsible for what it says.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads. Growth is $49 for 400 tokens, up to 400 image ads. Pro is $99 and Scale is $299. No plan adds a watermark, and failed renders return their tokens.

## Next step

Write three native-style versions of your best-selling message: a notes list, a brand chat and a sticky note on the product. Check them against the rules above, render them in 4:5 and 9:16, and test them against your current best ad for a week. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-native-style-static-ads)

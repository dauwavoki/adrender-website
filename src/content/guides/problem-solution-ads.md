---
title: "How to make problem-solution ads: static and video templates"
description: "Build problem-solution ads that name a real pain and show the fix: static layouts, 15 and 30 second scripts, claims to avoid on Meta and TikTok, and AdRender."
category: Ad ops and testing
slug: problem-solution-ads
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 20
steps:
  - name: "Name one specific problem"
    text: "Pick the one everyday annoyance your product removes, in the words customers use in reviews and messages. One problem per ad."
  - name: "Show the problem, not the person"
    text: "Show the tangled cable, the pilled sweater or the leaking bottle. Avoid copy that asserts or implies personal attributes such as a health condition."
  - name: "Show how the product fixes it"
    text: "Show the product doing its job on screen, so the fix is something the viewer sees rather than a promise."
  - name: "Back it with proof you can stand behind"
    text: "Add one piece of real proof, such as a review, a test you ran or a spec, and drop any claim you cannot support."
  - name: "End with one clear action"
    text: "Close on the product, the price or offer if there is one, and a single call to action that matches the landing page."
faq:
  - q: "What is a problem-solution ad?"
    a: "An ad that opens on a specific problem the viewer recognizes, shows the product solving it, adds proof and ends with a call to action. It works as a single image, a carousel or a short video."
  - q: "Can I ask viewers if they have the problem?"
    a: "Be careful. Meta's personal attributes policy says ads must not assert or imply personal attributes, including health, and lists questions like Do you have diabetes? as not allowed. Ask about the situation instead, such as Cables everywhere behind the desk?"
  - q: "How is this different from a before-and-after ad?"
    a: "A before-and-after ad compares two states side by side. A problem-solution ad can show the fix in action without a result comparison, which carries less risk for health and appearance products. See the before-and-after guide for the extra rules on result images."
  - q: "How long should a problem-solution video be?"
    a: "Fifteen to thirty seconds covers most product ads. The problem should be clear within the first few seconds and the product should appear soon after, not at the end."
related:
  - /guides/before-and-after-ads
  - /guides/video-ad-script-template
  - /guides/write-video-ad-hooks
  - /guides/us-vs-them-comparison-ads
  - /solutions/no-design-skills
  - /guides/shoe-ad-examples
---

**A problem-solution ad opens on one specific problem the viewer recognizes, shows your product fixing it on screen, adds one piece of real proof and ends with a single call to action. It works as a static image, a carousel or a 15 to 30 second video, and it stays within platform rules when it describes the situation rather than the viewer and claims only what the product really does.** The structure fits most products that remove a daily annoyance, from a lint shaver to a cable organizer to a leak-proof bottle.

This guide gives you layouts for static ads, timed scripts for video, the claims to avoid and how to render the ads in AdRender. It is general information, not legal advice.

## Why the structure works

People scroll past products. They stop for problems they have. When the first frame shows a jumble of charging cables, a dog pulling on its leash or a sweater covered in bobbles, the right viewer sees their own day. The product then arrives as the answer rather than as an interruption.

## Before you start

- **One problem, in your customers' words.** Read your reviews, support emails and the questions people ask in comments. "My coffee goes cold before I finish it" is better than "temperature retention issues".
- **The product doing its job.** A clip or photo of the fix happening: the shaver clearing a patch of bobbles, the organizer holding six cables, the bottle upside down in a bag.
- **One piece of proof.** A real review you have permission to use, a test you ran yourself, a spec printed on the box or a return policy. The [customer review ads guide](/guides/customer-review-ads) covers using reviews honestly.
- **Your landing page.** It should show the same product and make the same claim.

## The four beats

| Beat | Job | Example (cable organizer) |
| --- | --- | --- |
| Problem | Show the annoyance the viewer recognizes | Six cables tangled behind a desk |
| Fix | Show the product solving it | Cables clipped into the organizer in one move |
| Proof | Give one reason to believe it | "Holds up to 6 cables" from the spec, or a real review |
| Action | Tell them what to do next | Product shot, price, "Shop the organizer" |

Some marketers add an agitate beat that makes the problem feel bigger. Keep it about the situation ("and it happens every morning"), never about the viewer's body, looks or worth. That line is where problem-solution ads most often turn into the kind of ad platforms reject.

## Static layouts that work

1. **Split panel.** Left or top half shows the problem, the other half shows the product solving it. A short label on each half: "Every morning" and "Now". Works for home, kitchen, pet and car products.
2. **Problem headline, product hero.** A large headline names the problem ("Cold coffee by 9 a.m.?") and the product fills most of the frame. Good when the product itself explains the fix, such as an insulated mug.
3. **Callout checklist.** The problem in the headline, then three short ticks for what the product does. Keep each tick to a few words and make each one something you can prove.
4. **Close-up of the fix.** One tight photo of the problem going away, such as a lint shaver mid-stroke, with minimal text.
5. **Carousel.** Card 1 shows the problem, card 2 the fix, card 3 the proof, card 4 the product and offer. Each card has to make sense on its own, because people swipe at different speeds.

### A problem line on a finished ad

This is the second layout from the list. The ad on the left names a small pain at the end of the day. Ours talks about the same hour and shows the padding. The sneaker belongs to an example label we set up with our own logo.

```pair
id: SHO-3
template: /ad-packs/fashion/templates/sho-3.webp | Two hands folding back the collar of a gray loafer beside a headline about sore ankles
product: /ad-packs/fashion/products/sneakers-side.webp | The sneaker from the side
product: /ad-packs/fashion/products/sneakers-back.webp | The sneakers from the back
output: /ad-packs/fashion/ads/sho-3.webp | Two hands holding the sneaker beside the headline "The 6pm stride is real"
```

Notice what it does not say. There is no medical promise, only a padded collar you can see.

## Video script templates

**15 second version**

| Time | Picture | On-screen text or voice |
| --- | --- | --- |
| 0 to 3 s | The problem, in motion | Name the problem in five to eight words |
| 3 to 9 s | The product fixing it | What it does, in one line |
| 9 to 12 s | Proof | One real review line or one spec |
| 12 to 15 s | Product and call to action | Product name, offer if any, "Shop now" |

**30 second version**

| Time | Picture | On-screen text or voice |
| --- | --- | --- |
| 0 to 3 s | The problem, close and clear | The hook line |
| 3 to 8 s | Why it keeps happening | One line about the situation |
| 8 to 18 s | The product solving it, two or three angles | How it works, in plain words |
| 18 to 24 s | Proof | A real review, a demonstration of a spec or a guarantee |
| 24 to 30 s | Product, offer and call to action | One action that matches the landing page |

Two filled-in examples show how the beats change with the product:

- **No-pull dog harness.** Problem: a person being dragged along the pavement. Fix: the same walk with the harness on. Proof: a review from a customer with a similar dog. Keep the claim modest, such as "helps reduce pulling", unless you can prove more.
- **Fabric lint shaver.** Problem: a favorite sweater covered in bobbles. Fix: one pass with the shaver. Proof: a close-up of the result on that same sweater, in the same light.

The [video ad script template](/guides/video-ad-script-template) covers word budgets and sound in more depth, and the [hooks guide](/guides/write-video-ad-hooks) gives ten ways to open, including the problem-first hook.

## Claims to avoid, as of December 2026

**Asserting or implying personal attributes.** Meta's personal attributes policy says ads must not contain direct or indirect assertions or implications about a person's attributes, including health, and must not imply the advertiser knows them. Its examples of copy that is not allowed include "Do you have diabetes?" and "Are you bankrupt? Check out our services." Ads can use "you" language as long as it does not reference a personal attribute. So "Tired of tangled cables?" is about a situation, while "Struggling with your acne?" asserts something about the viewer.

**Making people feel bad about their body.** Meta's personal health and appearance policy says health and appearance ads must not imply or try to create negative self-perception. Its non-compliant examples include a zoomed-in image of abs and an image of wrinkles. The same page says cosmetics, hair extensions and similar non-permanent beauty products are outside this policy's scope, but other policies still apply. The [before-and-after guide](/guides/before-and-after-ads) covers these rules in detail.

**Promising unrealistic outcomes.** Meta's unrealistic outcomes policy bans claims to cure incurable diseases and specific health results stated without qualifying or disclaimer language. TikTok's misleading and false content policy bans exaggerated claims, with "Get slim legs right away" as one example, and absolute terms about a product in relation to time, region or brand.

**Showing a different product.** TikTok's same policy says an ad must not show a different product from the one being promoted or the one on the landing page. In a problem-solution ad, the product in the fix scene has to be the one you sell, in the version you ship.

**Implied claims you cannot prove.** The FTC's advertising guide for small business says ads must be truthful and not deceptive, that advertisers need evidence before the ad runs, and that this covers implied claims as well as stated ones. A problem-solution ad implies the product solves the problem shown. If it only helps in some cases, say so.

## Common mistakes

- **Two or three problems in one ad.** The viewer recognizes none of them. Make one ad per problem and test them against each other.
- **The product appears too late.** If the fix arrives at second 20, most people never see it. Show the product within the first few seconds after the hook.
- **Agitating the viewer instead of the situation.** "Your skin is holding you back" is the kind of line body image rules are written against.
- **An exaggerated mess.** A problem scene far worse than real life makes the fix look staged, and a mess the product does not really fix is misleading.
- **A mismatched landing page.** If the ad leads with cold coffee and the page leads with color options, people bounce.

## Render problem-solution ads in AdRender

AdRender starts from real ads that are already running, searchable by niche and platform across 100M+ ads, and remakes them with your brand and product. You start from a layout someone is already paying to run, not a blank canvas.

1. **Set up your brand.** In Brands & Campaigns press Add, type your website and press Scan, or connect your Shopify store on any plan, including Free. Each product gets hooks, headlines and calls to action written for it, each with a performance score and a safety check. Read them for problem lines you can use.
2. **Make one campaign per problem.** A campaign is one product, offer or season. Name it after the problem, such as "cold coffee", and add negative words like "cure", "guaranteed" or "instantly" so they stay out of your copy.
3. **Find problem-solution templates.** Open Templates and search by keyword, niche and platform for split panels, problem headlines and demo videos. Press Use on the ones whose structure fits.
4. **Pick brand and product, add references.** In the cockpit choose the brand and product, and press + to add your own photo or clip of the fix if you have one.
5. **Steer it with a short note.** For example: "problem: cables tangled behind desk, fix: organizer holds six cables, no claims beyond tidying". For video, the Clone skill remakes a running video ad without a prompt.
6. **Choose sizes and press Render.** Pick from 11 sizes in Settings, such as Square (1080 x 1080), Portrait (1080 x 1350) and Story/Reel (1080 x 1920). Video follows the reference clip's length, up to 45 seconds, and its shape. The token cost shows before you render.
7. **Check every version.** The product must be yours, the fix must be real and every claim must match your landing page.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, up to 400 image ads or 33 video ads. Pro is $99 and Scale $299. No plan adds a watermark.

## Next step

Pick the one problem your best seller removes, write it in a customer's words, and render a split-panel static and a 15 second video around it. Run them against your current best ad. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-problem-solution-ads)

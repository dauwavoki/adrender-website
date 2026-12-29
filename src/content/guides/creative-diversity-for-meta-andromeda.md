---
title: "Creative diversity for Meta Andromeda: what Meta said and how to plan your ads"
description: "What Meta's engineering blog says about Andromeda, its ads retrieval system, what advertisers infer, and how to plan a set of genuinely different ads."
category: Ad ops and testing
slug: creative-diversity-for-meta-andromeda
date: 2026-12-12
checked: December 2026
review: false
batch: 6
order: 27
steps:
  - name: "Know what Andromeda is"
    text: "Andromeda is Meta's ads retrieval system, the first stage that narrows tens of millions of candidate ads to a few thousand before ranking."
  - name: "Separate Meta's words from commentary"
    text: "Meta has said retrieval got better at finding relevant ads and that creative volume is growing. Claims about how it treats similar ads come from advertisers, not Meta."
  - name: "List the variables that make ads different"
    text: "Write down your reasons to buy, the people you sell to, the formats and the openings you could use."
  - name: "Build a small set that covers the grid"
    text: "Pick a handful of ads that each differ in the idea, not only in color or wording."
  - name: "Read results by concept"
    text: "Group results by concept, keep the ideas that sell below break-even CPA, and refill the set with new ideas, not copies."
faq:
  - q: "What is Meta Andromeda?"
    a: "Andromeda is Meta's machine learning system for ads retrieval, described on Meta's engineering blog on December 2, 2024. Retrieval is the first stage of Meta's ads recommendation system, which selects a few thousand relevant ads from tens of millions of candidates before ranking models choose what to show."
  - q: "Did Meta say Andromeda penalizes similar ads?"
    a: "Not in the engineering posts we checked. Meta said the number of ad creatives in its systems is expected to grow and that Andromeda is built to handle that. The idea that near-identical ads compete with each other or get treated as one comes from advertisers and agencies interpreting the change."
  - q: "How many different concepts do I need?"
    a: "Meta does not publish a number. Size it to your budget: each ad needs enough spend to judge. For a small store, three to six clearly different concepts usually teach more than a dozen variations of one."
  - q: "Is changing the headline enough to make a new concept?"
    a: "Usually not. A new concept changes the reason to buy, the person or situation shown, the format or the opening. A new headline on the same image is a variation, which is useful for testing words but not for variety."
related:
  - /guides/how-many-ads-per-ad-set
  - /guides/ad-creative-testing-framework
  - /guides/advantage-plus-sales-campaign-creative
  - /guides/how-to-spot-ad-fatigue
  - /guides/meta-ad-library-competitor-research
  - /lp/win-with-volume
  - /guides/womens-clothing-ad-examples
---

**Andromeda is Meta's ads retrieval system: the first stage of ad delivery, which picks a few thousand relevant ads out of tens of millions of candidates before ranking decides what each person sees. Meta has said Andromeda improved how well that stage finds relevant ads and that the number of ad creatives in its systems is growing fast. It has not said, in the engineering posts we checked, that similar ads are penalized. That idea comes from advertisers, and the practical lesson most draw is the same: give Meta a few genuinely different concepts rather than many near copies.** This guide keeps the two apart, then shows a simple way to plan a varied set.

The planning part is where AdRender helps. Starting from 100M+ real ads already running, searchable by niche and platform, gives you many different starting concepts, not one layout in ten colors.

## What Meta has said

Meta described Andromeda on its engineering blog on December 2, 2024, and published a post on its next generation on October 28, 2026. The main points, in Meta's own framing:

| What Meta said | Where |
| --- | --- |
| Retrieval is the first step in Meta's multi-stage ads recommendation system | Engineering blog, Dec 2024 |
| It selects "from tens of millions of ad candidates into a few thousand relevant ad candidates" | Engineering blog, Dec 2024 |
| Retrieval processes about three orders of magnitude more ads than the later stages | Engineering blog, Dec 2024 |
| Andromeda brought a 6% recall improvement to retrieval and an 8% ads quality improvement on selected segments | Engineering blog, Dec 2024 |
| Advantage+ automation and generative AI tools increase the number of eligible ads, and "the number of ads creatives in Meta's recommendation systems is expected to grow significantly" | Engineering blog, Dec 2024 |
| "Since 2025, Meta Andromeda has delivered a 2.4% increase in conversions on Facebook" | Engineering blog, Oct 2026 |
| "For advertisers, this means better performance automatically from the retrieval system" | Engineering blog, Oct 2026 |

Separately, Meta's performance marketing page lists creative diversification as one of its Performance 5 practices and says to "Diversify ad creative to deliver the relevant message to the right person."

What these posts are: engineering descriptions of how retrieval works and how fast it runs. What they are not: advice on how many ads to run or how different they should be. Meta's figures describe its own systems, not what any one account will see.

## What advertisers infer

Since late 2024, many advertisers and agencies have written about what Andromeda means for creative. The common claims, none of which we found stated by Meta:

- **Creative now does more of the targeting.** With broad audiences and Advantage+ automation, the ad itself tells the system who it is for.
- **Near-duplicate ads compete with each other.** Ten versions of one idea may be treated as roughly the same option, so they add little.
- **Fewer, broader campaigns with more varied creative** work better than many narrow ad sets with the same ads.
- **Concept beats tweak.** A new angle moves results more than a new color or button.

These are reasonable readings of a retrieval system that matches ads to people, and they line up with Meta's own advice to diversify creative. But they are interpretations. Test them in your own account rather than treating them as rules.

## Variation or concept?

| Change | Variation or new concept? | Why |
| --- | --- | --- |
| New background color | Variation | Same idea, same person, same message |
| Headline A vs headline B on the same image | Variation | Useful for testing words, not for variety |
| Same product, now shown solving a different problem | New concept | Different reason to buy |
| Same message, aimed at a gift buyer instead of a self-buyer | New concept | Different person and situation |
| Static image turned into a 15-second demo video | New concept | Different format, shows different things |
| Opening on a customer review instead of the product | New concept | Different opening and proof |

Variations still have a place: once a concept works, testing two headlines on it is how you improve it. The [creative testing framework](/guides/ad-creative-testing-framework) covers that. The point here is the mix: most of the set should be different ideas.

### Six concepts for one gown

This is what a varied set looks like when the product stays the same. Each ad has its own reason to stop: a launch, a price, a mood, an evening out, a headline and a range. The products on this page belong to an example label we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/fashion/ads/wom-1.webp | Two women in the cobalt gown leaning together, "Sartorial Elevation, new season collection now live" across the middle
ad: /ad-packs/fashion/ads/wom-2.webp | The cobalt gown on gray with $149 in very large type and "instead of $450" below
ad: /ad-packs/fashion/ads/wom-3.webp | A woman laughing in the cobalt gown and a white fur jacket at night, "The Cobalt Edit" in script
ad: /ad-packs/fashion/ads/wom-4.webp | A woman dancing in the cobalt gown in a dim hotel room, white AdRender logo above her
ad: /ad-packs/fashion/ads/wom-5.webp | The cobalt gown against a sand-colored wall with the headline "Made To Turn Heads"
ad: /ad-packs/fashion/ads/wom-6.webp | Four women in a row, each in the gown in a different color, "The Art of the Gown" above
caption: One product, six ideas. Each one started from a different real ad.
```

## Plan a diverse set in four lists

1. **Reasons to buy.** Price, quality, speed, a problem solved, a result, social proof, a gift moment. Write the three or four that are true for your product.
2. **People and situations.** Who buys it and when. A runner before a race, a parent on a school morning, someone buying a gift.
3. **Formats.** Static image, short video, carousel. At least one static and one video if you can.
4. **Openings.** The problem, the result, a demo, a review, a bold claim you can back up.

Then pick combinations so that no two ads share the same reason and the same person. The [ads per ad set guide](/guides/how-many-ads-per-ad-set) helps you decide how many your budget can judge.

### Worked example (not a benchmark)

A store selling an insulated water bottle, with a budget for about five ads:

| Ad | Reason to buy | Person and situation | Format | Opening |
| --- | --- | --- | --- | --- |
| 1 | Keeps ice for a full day | Commuter on a hot day | Static 4:5 and 9:16 | The result: ice still there at 6 pm |
| 2 | Does not leak in a bag | Student packing a laptop bag | 15-second video | The problem: a soaked notebook |
| 3 | Social proof | Anyone browsing | Static with a real review | A customer quote |
| 4 | A gift that gets used | Someone buying for a friend | Carousel of colors | The gift moment |
| 5 | Built to last | Hiker | 20-second video | A drop test demo |

Five ads, five ideas. Compare that with five copies of ad 1 in different colors, which answer one question.

## Check the set before you upload

- **Could you describe each ad in one sentence that is different from the others?** If two sentences match, cut one.
- **Does at least one ad use a different format?**
- **Does each ad have its own first second?** Two videos that open the same way will look the same in the feed.
- **Is each claim true?** Variety is no excuse for promises the product cannot keep.
- **Are the sizes right?** 4:5 for feeds, 9:16 for Stories and Reels.

## Read results by concept

- **Name ads by concept,** so reporting groups them. The [naming convention guide](/guides/meta-ads-naming-convention) has a format.
- **Judge on cost per purchase** against break-even, after enough spend.
- **Expect uneven spend.** Delivery moves toward the ads Meta expects to do best. An ad with little spend has not lost, it has not been tested.
- **Refill with ideas, not copies.** When a concept tires, add a new angle and keep what the old winner taught you. The [ad fatigue guide](/guides/how-to-spot-ad-fatigue) shows the signs.

## Common mistakes

- **Treating commentary as Meta policy.** Quote Meta's posts for what Meta said, and test the rest.
- **Ten colors of one ad.** It looks like volume but it is one idea.
- **Changing everything at once in a test.** For variety, ads should differ. For a test of one idea, change one thing.
- **Variety at the cost of truth.** A new angle must still be something the product really does.

## Find distinct concepts in AdRender

1. **Add your brand** by scanning your website, uploading assets, or connecting Shopify on any plan, including Free. Each product gets hooks, headlines and calls to action written for it, each with a performance score and a safety check. Use them to fill your list of reasons and openings.
2. **Search templates by niche and platform** among 100M+ real ads already running. Pick ones that argue different reasons to buy and use different formats, rather than the same layout several times.
3. **Press Use and pick brand and product in the cockpit.** Render static ads in 4:5 and 9:16. For video, Clone remakes a running video ad for your brand, up to 45 seconds, and Playground makes a new video from a prompt with a template optional.
4. **Track brands** in your niche on paid plans, so their new ads land in a folder and your next batch starts from fresh concepts.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. The token cost shows before each render, and no plan adds a watermark.

## Next step

Write the four lists for your best product, pick five combinations that share no reason and person, and render them in 4:5 and 9:16. Run them together and read results by concept after a week. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-creative-diversity-for-meta-andromeda)

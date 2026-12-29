---
title: "A Meta ads naming convention for campaigns, ad sets and ads"
description: "A suggested naming convention for Meta campaigns, ad sets and ads that keeps reports readable, pairs with UTM parameters and makes creative tests easy to read."
category: Ad ops and testing
slug: meta-ads-naming-convention
date: 2026-12-11
checked: December 2026
review: false
batch: 3
order: 29
steps:
  - name: "Pick fields for each level"
    text: "Campaign: date, goal, market, offer. Ad set: audience, placement, test. Ad: product, format, hook, size, version."
  - name: "Fix the order and the separator"
    text: "Use the same order every time, lowercase only, underscores between fields and hyphens inside a field."
  - name: "Write an allowed-values list"
    text: "Keep one shared sheet of the exact words allowed in each field so everyone spells them the same way."
  - name: "Name before you publish"
    text: "Meta stores ad names for URL tracking in a snapshot, so get names right before the ad goes live."
  - name: "Use the same names for your files"
    text: "Name creative files and library folders to match, so an ad in a report leads straight to its file."
faq:
  - q: "Does Meta require a naming convention?"
    a: "No. Meta lets you name campaigns, ad sets and ads however you like. The scheme in this guide is a suggested convention that makes reports, filters and UTM tracking easier to read."
  - q: "Should I put dates in campaign names?"
    a: "Yes, in a sortable form such as 2026-12. It keeps campaigns in order when you sort by name and shows at a glance how old a campaign is."
  - q: "What should go in the ad name?"
    a: "Whatever differs between ads in the same ad set: usually the product, the format or template, the hook, the size and a version number. If an ad name could describe two different ads, add a field."
  - q: "Can I rename ads after they launch?"
    a: "You can, but Meta's developer documentation says the name values used in URL tags come from a stored snapshot, so analytics may keep the old name. Name ads correctly before you publish."
related:
  - /guides/ad-creative-testing-framework
  - /guides/how-to-spot-ad-fatigue
  - /solutions/test-before-spending
  - /solutions/multi-client-agencies
  - /guides/skincare-ad-examples
---

**A good Meta ads naming convention puts the same fields in the same order at every level: campaign names say when, what goal, which market and which offer; ad set names say which audience and placement; ad names say which product, format, hook, size and version.** Use lowercase, underscores between fields and a shared list of allowed words, and name everything before you publish. A clear ad name matters most when you test many creatives, and AdRender makes that easy to do: you render from templates taken from 100M+ real ads that are already running, searchable by niche and platform, so one product can have several versions ready in minutes, each needing its own readable name.

This is a suggested convention, not a Meta rule. Meta lets you name things however you like. What matters is that your team uses one scheme every time.

## Before you start

- **Access to Ads Manager** for the ad account.
- **A shared sheet** for the allowed values in each field.
- **Your UTM template.** Names flow into your analytics through Meta's dynamic parameters, so plan both together.
- **Your creative files.** File names should match ad names, so decide the scheme before you export or render.

## The suggested scheme

| Level | Pattern | Example |
| --- | --- | --- |
| Campaign | date_goal_market_offer | 2026-12_sales_us_bfcm-30off |
| Ad set | audience_placement_test | broad_auto-placements_hook-test |
| Ad | product_format_hook_size_version | serum_ugc-reaction_problem-hook_9x16_v2 |

Rules that keep it working:

1. **Lowercase only.** Google Analytics Help says UTM values are case sensitive, so "Serum" and "serum" become two rows once names reach your reports.
2. **Underscores between fields, hyphens inside a field.** You can then split a name into columns in a spreadsheet with one rule.
3. **Fixed order.** Never swap fields, even for one ad. Filters in Ads Manager and in your sheets depend on position.
4. **Sortable dates.** Year first, then month, such as 2026-12.
5. **No spaces or special characters.** They get encoded in URLs and are harder to read in analytics.
6. **Short, fixed words.** Write "ugc-reaction", never "UGC reaction video #2". Keep the allowed words in the shared sheet.

## How to set it up

1. **List the fields for each level.** Start with the table above and add only what you will actually filter by. A market field is useless if you sell in one country.
2. **Write the allowed values.** For example, goal: sales, leads, traffic. Format: static, carousel, ugc-reaction, demo, unboxing. Hook: problem-hook, result-hook, question-hook, list-hook.
3. **Rename live campaigns and ad sets gradually.** For ads already running with UTM tracking, leave the names, because Meta's developer documentation says URL name values come from a snapshot. Apply the scheme to new ads.
4. **Add the UTM template.** Put `{{campaign.name}}` in utm_campaign and `{{ad.name}}` in utm_content. Meta's developer documentation lists these among its dynamic parameters. Your naming scheme now shows up in GA4 and Shopify.
5. **Check weekly.** Filter Ads Manager by a field, such as "problem-hook", and fix any name that does not match.

## How naming helps creative testing

A test only works if you can read it. Put the one thing you are testing in the name and keep the rest identical:

- **Testing hooks:** `serum_ugc-reaction_problem-hook_9x16_v1` against `serum_ugc-reaction_result-hook_9x16_v1`.
- **Testing formats:** `serum_static_problem-hook_4x5_v1` against `serum_demo_problem-hook_4x5_v1`.

In a report you can then group by the hook or format field and see which wins across products, not just in one ad set. The [ad creative testing framework](/guides/ad-creative-testing-framework) covers how long to run tests and how to judge them. Names also help when results drop: filtering by format or hook makes it easy to see which creative types are tiring, which the guide to [spotting ad fatigue](/guides/how-to-spot-ad-fatigue) explains.

### Three ads and their names

Three finished ads for a serum, which belongs to an example brand we set up with our own logo. The hook is the only thing that changes in the name.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/ski-2.webp | The violet serum tilted on a slice of grapefruit, "Soaks in fast", "Feels like water", "No sticky finish", and 20% off in a black box
ad: /ad-packs/beauty/ads/ski-3.webp | A woman in a white tank top pulling the dropper out of the violet serum, "The three-drop serum is here."
ad: /ad-packs/beauty/ads/ski-6.webp | The serum on a white block between gift boxes, "Up to 40% off" and a handwritten "three drops are all you need"
caption: Benefits, a product launch and a holiday sale.
```

From left to right:

- `serum_static_benefits-hook_4x5_v1`
- `serum_static_launch-hook_4x5_v1`
- `serum_static_sale-hook_4x5_v1`

## Common naming mistakes

- **Leaving the default names.** Names such as "New Sales Campaign" or a copy of a copy tell you nothing in a report three weeks later.
- **Putting results in names.** "winner" or "best" goes stale the day results change. Keep results in your test log, not in the name.
- **Mixing languages or spellings.** "ugc" in one ad and "user-generated" in another split one format into two groups.
- **Too many fields.** If nobody filters by a field, drop it. Long names get cut off in Ads Manager columns and in analytics tables.
- **Different names for the same file.** If the ad name and the file name differ, finding the creative behind a result takes longer than it should.

## Organize your creatives to match

The naming scheme should continue outside Ads Manager, so a name in a report leads you straight to the file.

1. **Render the set in AdRender.** Pick a template from 100M+ real running ads, choose your brand and product, set sizes and variations in Settings, and press Render.
2. **Use collections in My Ads Library.** Create a new collection per campaign or test, named like the campaign, for example "2026-12_sales_us_bfcm-30off". Select the ads that belong to it and use Move to put them there. My Ads Library also shows how each ad was made.
3. **Label the templates you use.** In Saved Templates you can add your own label to a template and search by it, so "ugc-reaction" in an ad name points to the template it came from.
4. **Name the ads in Ads Manager** with the same product, format and hook words when you upload.
5. **Keep winners as templates.** Any ad you render can become a template, so a winning version can start the next round.

Agencies running several clients can use AdRender's Brands & Campaigns to keep each client's brand separate. Solo includes 20 brands and campaigns, Growth 40, Pro 60 and Scale unlimited.

## Next step

Copy the scheme above into a shared sheet, fill in your allowed values, and use it for every ad you launch this week. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-meta-ads-naming-convention)

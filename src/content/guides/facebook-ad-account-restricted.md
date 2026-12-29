---
title: "Facebook ad account restricted: what it means and how to fix it"
description: "Find which asset Meta restricted and why in Account Quality, fix payment, security or policy causes, request a review once, and avoid steps that make it worse."
category: Ad ops and testing
slug: facebook-ad-account-restricted
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 43
steps:
  - name: "Stop and do not open new accounts"
    text: "Pause any plan to advertise from a new account, profile or business. Meta lists evading enforcement as a reason for restrictions."
  - name: "Find what is restricted and why"
    text: "Open Account Quality and note which asset is restricted (ad account, profile, Page or business portfolio) and the reason Meta gives."
  - name: "Fix the cause"
    text: "Settle any unpaid balance, secure profiles and remove unknown admins, complete any verification Meta asks for, and fix or delete ads that broke a policy."
  - name: "Request a review once"
    text: "If you believe the restriction is a mistake, request a review of the decision in Account Quality with accurate details, then wait for the email."
  - name: "Restart carefully"
    text: "After reinstatement, check every active ad and landing page against Meta's Advertising Standards before you raise budgets."
faq:
  - q: "How long does a review of a restricted ad account take?"
    a: "Meta's ads review policy page says that typically the review is completed in 48 hours, though it may take longer in some cases, and that Meta tells you the outcome by email."
  - q: "Can I just create a new ad account?"
    a: "Do not use a new account to get around a restriction. Meta's ads review policy page lists evading or attempting to evade its review process and enforcement actions as a reason it restricts advertisers."
  - q: "If my ad account is restricted, can my team still advertise?"
    a: "Sometimes. Meta's Advertising Standards say a restricted account or asset can't be used to advertise, but other members of those accounts may still be able to advertise. It depends on which asset Meta restricted."
  - q: "Can AdRender restore my ad account?"
    a: "No. AdRender makes ad creatives. It does not publish ads, manage ad accounts or contact Meta for you. It can help you prepare replacement creatives that you check against Meta's policies before you upload them."
related:
  - /guides/fix-a-rejected-facebook-ad
  - /guides/ad-claims-and-ftc-rules
  - /guides/ai-labels-on-ads
  - /guides/meta-ad-library-competitor-research
  - /guides/first-meta-ad-for-a-new-shopify-store
  - /lp/not-ai-slop
  - /guides/lash-and-brow-ad-examples
---

**When Meta restricts your ad account, open Account Quality, find which asset is restricted (the ad account, your profile, a Page or the whole business portfolio) and the reason Meta gives, then fix that cause: pay an unsettled balance, secure the accounts and complete verification, or remove the ads that broke a policy. If you believe Meta got it wrong, request a review of the decision once, with accurate details, and wait.** Do not open a new account to keep advertising. Meta lists evading its enforcement as a reason to restrict advertisers, so a workaround can turn one restriction into several. Meta makes every decision here and its help pages change often, so treat this as general information, not legal advice, and follow what Account Quality shows for your account.

This guide uses Meta's Transparency Center, Meta's ads review policy page and Meta's Marketing API documentation, as read in December 2026. A single rejected ad is a different problem with a different fix: the [rejected Facebook ad guide](/guides/fix-a-rejected-facebook-ad) covers it.

## What "restricted" can mean

Meta can act on different assets, and the fix depends on which one it is.

| What is restricted | What you usually see | Who it affects |
| --- | --- | --- |
| One ad | Ad rejected, other ads keep running | That ad |
| The ad account | No ads can run from that account | Everyone using that ad account |
| Your profile (a person) | You cannot create or run ads | You, in the accounts you work in |
| A Page | Ads cannot run from that Page | Every ad account using the Page |
| The business portfolio | Ad accounts and assets in it are affected | The whole business |

Meta's Advertising Standards, read December 2026, say that when an ad breaks a policy "the Business Account or its assets may be restricted," that a restricted account or asset "can't be used to advertise across our technologies," and that "other members of those accounts may still be able to advertise." That last line is why it matters whether the restriction sits on you, the ad account or the business.

## Why Meta restricts ad accounts

Meta's ads review policy page, read December 2026, says it may restrict advertisers for:

- **Severely or repeatedly violating its policies.** Repeated rejected ads count, not only one serious one.
- **Evading or attempting to evade its review process and enforcement actions.** This includes running the same rejected ad again with small changes.
- **Using inauthentic user accounts** to set up business assets and run ads.
- **Links to other abusive assets**, such as managing assets connected to ones Meta has already removed.

Meta's Advertising Standards add that advertisers showing suspicious activity, or who may be misrepresenting themselves, may need to complete a verification process.

Not every restriction is about ad content. Meta's Marketing API reference lists the reasons an ad account can be disabled. They include an ads integrity policy, an intellectual property review, payment risk, a compromised ad account, a misrepresented ad account, a business integrity review and unused accounts. The same reference lists account statuses such as unsettled, pending settlement and pending risk review. In plain terms, the common causes for a small store are:

| Likely cause | Signs | First fix |
| --- | --- | --- |
| Payment | A failed charge, an unpaid balance, a new card that was declined | Pay the balance and update the payment method |
| Security | Logins you do not recognize, new admins, ads you did not make | Secure the profile, remove unknown people |
| Policy | Several rejected ads before the restriction | Remove or fix the ads, then request a review |
| Identity | A request to verify who you are | Complete the verification Meta asks for |
| Intellectual property | A report about a brand, image or music | Remove the material, check your rights |

## Step 1: Stop before you make it worse

Before you change anything, stop three things:

- **Opening a new ad account, profile or business portfolio to keep advertising.** Meta lists evading enforcement as a reason for restriction.
- **Buying or renting an account.** Meta's Advertising Standards say "you must not sell, rent, buy or exchange site privileges, such as administrative access."
- **Republishing rejected ads with small changes.** If the claim breaks the rule, a new color will not change that.

## Step 2: Find what is restricted and why

Open Account Quality for your business. Meta's Transparency Center names Account Quality as the place to request a review of a restricted ad, ad account, user account, Page or Business Account. Meta's ads review policy page describes requesting the review in Business Support Home. The labels can differ by account and change over time, so use whichever your account shows.

Write down:

1. **Which asset** is restricted: the ad account, your profile, a Page or the business.
2. **The reason** Meta gives, word for word.
3. **The date** it started, and any ads rejected in the days before.
4. **Any task Meta lists**, such as a verification step or a payment to settle.

Check every admin's own profile too. If the restriction sits on one person, others on the team may still be able to advertise, as Meta's Advertising Standards note.

## Step 3: Fix the cause

**Payment.** Open the ad account's billing, pay any outstanding balance and make sure the payment method on file works.
**Security.** If you see logins, admins or ads you do not recognize, treat it as a compromised account. Change passwords, turn on two-factor authentication for every admin, remove people and partners you do not know, and check that the payment methods on the account are yours. Then request a review and say what happened.

**Verification.** If Meta asks you to confirm your identity or your business, complete the request with accurate details that match your legal name, business documents and website. Do not use someone else's details.

**Policy.** Go back through recent ads, including rejected ones, and their landing pages. Remove or fix anything that breaks Meta's Advertising Standards. The usual problems for store ads are claims about personal attributes, health claims, exaggerated results and landing pages that do not match the ad. The [rejected Facebook ad guide](/guides/fix-a-rejected-facebook-ad) walks through those rules, and the [ad claims guide](/guides/ad-claims-and-ftc-rules) covers claims you need to be able to back up.

**Intellectual property.** Remove images, music, brand names or logos you are not allowed to use in ads.

## Step 4: Request a review once

Meta's Advertising Standards say: "If you believe the ad, ad account, user account, Page or Business Account was incorrectly rejected or restricted, you can request a review of the decision in Account Quality."

- **Request it once**, after you have fixed what you can.
- **Be accurate and short**: what the account is for, what you fixed, and why you believe the decision is wrong.
- **Wait for the email.** Meta's ads review policy page says the review is typically completed in 48 hours, may take longer, and that if the activity is found acceptable "your account will be reinstated and you will be able to advertise again."

If Meta upholds the restriction, read the reason again before you do anything else. Not every restriction is lifted. Meta's Advertising Standards say failure to comply may lead to "the cancellation of ads you have placed and termination of your account."

## Step 5: Restart carefully

When the account is back:

1. **Review every active and scheduled ad** against Meta's current Advertising Standards before it runs again.
2. **Check landing pages.** Meta can review the destination as well as the ad.
3. **Raise budgets gradually** rather than relaunching everything on day one, so a problem shows up on a small spend.
4. **Keep a log** of rejections and fixes. A pattern of rejected ads is what leads to account-level action.

## How to lower the risk next time

- **Two-factor authentication for every admin**, and only the people who need access.
- **A payment method that will not fail**, with a backup added.
- **Ad copy you can prove.** No promised results, no questions about personal attributes, no claims your product page cannot back up.
- **Original creative.** Use your own product, photos and brand. Studying running ads is fine; copying them word for word is not. The [Meta Ad Library guide](/guides/meta-ad-library-competitor-research) shows how to research without copying.
- **Several approved ads ready**, so one rejection does not push you to rush a risky replacement.

## Where AdRender fits

AdRender makes ad creatives. It does not publish ads, manage ad accounts, contact Meta or lift a restriction. What it can do is help you have clean replacement ads ready when you are allowed to advertise again.

A clean replacement can keep the whole layout. The ad on the left promises results in 45 days. Ours counts coats of mascara. The mascara belongs to an example brand we set up with our own logo.

```pair
id: LAS-1
template: /ad-packs/beauty/templates/las-1.webp | Dark red ad with a woman's face in shadow and light on one eye, a wand, a large number of days and two round icons
product: /ad-packs/beauty/products/mascara.webp | Open mascara with a twisted violet and magenta tube and a gold cap
output: /ad-packs/beauty/ads/las-1.webp | A face in shadow with light on one eye, the open mascara beside it, "Long lashes in just 2 coats" on deep violet
```

1. **Add your brand.** In Brands & Campaigns press Add, type your website and press Scan, or connect your Shopify store on any plan, including Free.
2. **Read the copy checks.** Each product gets hooks, headlines and calls to action, each with a performance score and a safety check that looks for words on AdRender's banned-words list and words Meta is most likely to reject. Read it before you pick a line, and still check the final ad against Meta's policy, because approval is Meta's decision.
3. **Add negative words** to the campaign for claims you never want in your ads.
4. **Pick templates.** Open Templates and search 100M+ real running ads by niche and platform. Use them for the format, then render with your own product and claims.
5. **Render in the sizes you need** and download from My Ads Library. Read every ad before you upload it.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. Failed renders return their tokens, and no plan adds a watermark.

## Next step

Open Account Quality, write down which asset is restricted and the exact reason, and fix that cause before you request a review. Do not open a new account in the meantime. If you get stuck with your creatives, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-facebook-ad-account-restricted)

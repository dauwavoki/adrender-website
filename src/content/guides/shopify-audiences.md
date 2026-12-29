---
title: "Shopify Audiences: who can use it, the audience types and how to run ads with them"
description: "What Shopify Audiences is, who qualifies (Plus, Shopify Payments, US or Canada), the audience types per platform, setup steps, and how to budget and test."
category: Shopify
slug: shopify-audiences
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 30
steps:
  - name: "Check that your store qualifies"
    text: "Shopify's help center says the store must be on Shopify Plus, use Shopify Payments, and operate in and sell to the United States or Canada."
  - name: "Turn on Shopify Network Intelligence"
    text: "Audiences needs this setting, found under Settings, then Customer privacy. Update your privacy policy as Shopify's requirements page describes."
  - name: "Install and set up the app"
    text: "In Shopify admin, go to Apps, then Audiences, click Get started, and turn on data sharing in the Data sharing section."
  - name: "Connect your ad platforms and export the lists"
    text: "Connect Meta, Google, TikTok, Pinterest, Snapchat or Criteo, then add each audience to a new or existing ad set in that platform."
  - name: "Budget, test for 1 to 2 weeks and refresh creative"
    text: "Use Shopify's weekly budget formula, let ad sets run 1 to 2 weeks before judging them, and give each audience ads made for it."
faq:
  - q: "Is Shopify Audiences available on every Shopify plan?"
    a: "No. As of December 2026, Shopify's help center says the store must be on Shopify Plus, use Shopify Payments, and operate in and sell to the United States or Canada. Shopify Network Intelligence must also be turned on."
  - q: "Can I see who is in a Shopify Audiences list?"
    a: "No. Shopify's FAQ says you cannot see customer identities or contact details, and you cannot add or remove people from individual audiences. You can exclude specific customers from all audiences in the app's settings."
  - q: "Do I need the Meta Conversions API to use Shopify Audiences?"
    a: "No. Shopify's FAQ says the Conversions API is not required. You still want a working pixel so the platform can measure what the audiences bring in."
  - q: "What happens if my store stops qualifying?"
    a: "Shopify's FAQ says a banner appears and the app stops refreshing. Audiences already in your ad accounts stay there, renamed with a Not maintained since prefix and the date."
  - q: "Does Shopify Audiences make the ads?"
    a: "No. It builds and exports audience lists. You still need ads for each list, and the people in a retargeting list and a prospecting list need different messages."
related:
  - /guides/lookalike-audiences-from-shopify-customers
  - /guides/ads-for-cold-vs-warm-audiences
  - /guides/ads-for-repeat-customers-on-shopify
  - /guides/meta-pixel-on-shopify
  - /guides/retargeting-ads-for-shopify-abandoned-carts
  - /guides/how-to-spot-ad-fatigue
  - /guides/makeup-ad-examples
---

**Shopify Audiences is a Shopify app that builds audience lists from shopping activity across Shopify stores and exports them to your ad accounts on Meta, Google, TikTok, Pinterest, Snapchat and Criteo. As of December 2026, Shopify's help center says it is only for Shopify Plus stores that use Shopify Payments and operate in and sell to the United States or Canada, with Shopify Network Intelligence turned on.** You install it under Apps, turn on data sharing, connect your ad platforms and add the exported lists to your ad sets. It gives you audiences, not ads, so each list still needs creative made for the people in it.

This guide covers who qualifies, what each audience type is for, how to set it up and how to budget and test it. If your store does not qualify, the [lookalike audiences guide](/guides/lookalike-audiences-from-shopify-customers) shows how to build similar audiences yourself from your own customer list.

## What Shopify Audiences does

Most audiences you build yourself come from your own store: your pixel events and your customer list. Shopify Audiences adds data that Shopify sees across participating merchants. Shopify's Network Intelligence requirements page says the setting lets Shopify combine your customer data with data from other merchants to power what it calls Enhanced Services. The Audiences FAQ adds that if you use Enhanced Services, the data you contribute is used to benefit other participating merchants, and that you cannot see other merchants' information.

In practice you get ready-made lists in your ad accounts. You cannot open them and see names, and you cannot edit who is in them. Shopify's FAQ says you can only exclude specific customers from all audiences, through the app's settings page.

## Who can use it

From Shopify's help center, checked December 2026, the store must:

- **Be on the Shopify Plus plan.**
- **Use Shopify Payments.**
- **Operate in and sell to the United States or Canada.**
- **Have Shopify Network Intelligence turned on**, under Settings, then Customer privacy.

The help pages we read did not list a price or a minimum number of orders. Check the app page in your admin for current terms.

If a store stops meeting the requirements later, Shopify's FAQ says a banner appears and the app stops refreshing. The lists already in your ad accounts stay, renamed with a "[Not maintained since -date-]" prefix, so you can tell they are going stale.

## Network Intelligence and your privacy policy

Turning on Network Intelligence comes with obligations. Shopify's requirements page, checked December 2026, asks you to:

- **Link to Shopify's Consumer Privacy Policy** from your privacy policy, and link your privacy policy prominently in your store.
- **Say in your policy** that Shopify hosts your store and processes visitor data, including to provide services based on interactions with other merchants and Shopify.
- **Tell visitors** that their information goes to Shopify and third parties, possibly in other countries.
- **Give an opt-out** to customers in US states where "sharing" or "targeted advertising" rules apply, and link to it in your policy.
- **Get consent** from customers in the UK, EEA and Switzerland to see ads based on their activity.

Shopify says it respects consent choices made through its own privacy settings or a properly integrated third-party consent tool. This is general information, not legal advice. Check the rules where your customers live, or ask a lawyer.

If you later turn off Network Intelligence, Shopify's help center says Audiences is uninstalled, your ad platforms are disconnected from it, and the targeting audiences stop updating at once.

## The audience types

Shopify Audiences exports different lists to different platforms. From Shopify's audience types page, checked December 2026:

| Audience | Platforms | What it is for |
| --- | --- | --- |
| Retargeting Boost | Meta, Criteo, Pinterest, Snapchat | Add to existing retargeting ad sets. People who engaged with your brand but have not bought. Refreshed every 1 to 7 days. |
| Prospecting | Meta, Criteo, Pinterest, Snapchat | Add to new or existing prospecting ad sets. People similar to those who bought your products. Refreshed every 7 to 14 days. |
| Prospecting seed | Google | Add as a signal to Performance Max campaigns. Refreshed every 1 to 7 days. |
| Existing Customers (Existing Customers Plus on Meta) | Google, Meta, Criteo, Pinterest, Snapchat, TikTok | Your US and Canadian customers. Use it to exclude them from prospecting, to remarket to them, or as a signal on Google and Meta. |
| Platform lookalikes | Meta, Criteo, Pinterest, Snapchat, TikTok | Lookalikes that each platform builds and refreshes from a Shopify seed, for prospecting. |

Shopify's page gives sizes for some lookalikes. It says the Meta lookalike covers about 3% of Meta users in the US and Canada, and the Pinterest one 10% of US Pinterest users. The TikTok one is a Narrow lookalike, built from a Shopify Audiences seed.

The table splits into three jobs, and each job needs a different ad:

- **Retargeting Boost** reaches people who already know you. Show proof and answer doubts.
- **Prospecting and the lookalikes** reach people who have never heard of you. Explain the product fast.
- **Existing Customers** is mostly an exclusion list, and a remarketing list when you have something new to sell to buyers.

## Set it up

From Shopify's setup page, checked December 2026:

1. **Turn on Network Intelligence** under Settings, then Customer privacy, if it is not on already.
2. **Open the app.** In Shopify admin, go to Apps, then Audiences.
3. **Click Get started** and agree to the Shopify Audiences terms and conditions.
4. **Turn on data sharing.** In the Data sharing section, confirm you meet US state and other privacy laws, then click Turn on.
5. **Connect your ad platforms.** Shopify lists Meta (Facebook and Instagram), Google (Search, Shopping, Gmail, YouTube and the Display Network), Criteo, Pinterest, Snapchat and TikTok.

To change the Meta work account later, Shopify's FAQ says to log in with the work account you want, go to Apps, then Audiences, then Settings, then Meta, click Restart on the Meta Business Account card and reconnect.

## Use the lists in your campaigns

Shopify's "Using audiences" page says to go to your ad account and either create a new ad set with the audience or add it to an existing one. Filters, such as age or placement, are applied on the ad platform, not in Shopify.

A simple layout for a store starting out:

- **Prospecting ad set:** the Prospecting audience or the platform lookalike, with Existing Customers excluded.
- **Retargeting ad set:** your own site visitors and cart audiences plus Retargeting Boost, with Existing Customers excluded.
- **Customer ad set (optional):** Existing Customers, only when you have a refill, a new product or a launch for them.

Keep exclusions in place so a buyer does not see a first-order offer.

### Budget

Shopify's page gives a formula aimed at 2 to 3 impressions per person each week, based on 80% of the audience size:

**(CPM ÷ 1,000) × (audience size × 0.8) × 2 or 3 = weekly budget**

As a worked example with made-up numbers: an audience of 50,000 at a $10 CPM gives (10 ÷ 1,000) × 40,000 × 2 = $800 a week at two impressions per person. Use your own CPM from your ad account. Shopify warns that a very low budget may give poor results and that a budget that is too high can push up your CPM.

### How long to test

Shopify recommends letting ad sets run 1 to 2 weeks before you judge them. Compare the Shopify Audiences ad set against your own audience with the same ads, so the only difference is the list. If you change the ads at the same time, you cannot tell which change made the difference.

## The part the app does not do

Shopify Audiences decides who sees an ad. It does not decide what they see. Two common gaps:

- **One ad for every list.** A Retargeting Boost shopper has seen your brand. A lookalike has not. The [cold vs warm audiences guide](/guides/ads-for-cold-vs-warm-audiences) covers what each stage needs.
- **Small retargeting lists wear out ads fast.** Shopify's budget formula assumes a few impressions per person a week, so the same people see the same ad often. The [ad fatigue guide](/guides/how-to-spot-ad-fatigue) shows what to watch.

## Make ads for each audience in AdRender

AdRender makes the ads; it does not connect to Shopify Audiences, set up audiences or publish campaigns. You download the ads and add them to the ad sets you built above.

One color stick, three audiences. It belongs to an example brand we set up with our own logo.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/mak-2.webp | Three color sticks in magenta, plum and orange with matching swatches below, "One Stick. Cheeks and Lips."
ad: /ad-packs/beauty/ads/mak-5.webp | Christmas tree and presents, the magenta stick, a brush and a gift card on a side table, "Up to 40% OFF + FREE Gifts"
ad: /ad-packs/beauty/ads/mak-3.webp | Three color sticks in front of a magenta and gold gift box with roses, figs and yellow flowers, "Give the Gift of Color"
caption: Prospecting: what it is. Retargeting: an offer. Existing customers: something new, the gift set.
```

1. **Connect your store.** In Brands & Campaigns, enter your your-store.myshopify.com address, press Connect Shopify Store and approve read access to products. Your catalog syncs on every plan, including Free. The AdRender Shopify app is optional.
2. **Make one campaign per audience,** such as "prospecting" and "retargeting", so the ads stay apart.
3. **Find templates for each job.** Open Templates and search 100M+ real running ads by niche and platform. Demo and problem-solution layouts suit prospecting. Review and comparison layouts suit retargeting.
4. **Pick brand and product, and press Render.** With Clone you do not need a prompt. Add a note only if you want a specific line, such as "free returns for 30 days".
5. **Choose sizes.** Square (1080 x 1080), Portrait (1080 x 1350) and Story/Reel (1080 x 1920) cover Meta, TikTok and Snapchat placements, and Pinterest Pin (1000 x 1500) covers Pinterest. Video follows the reference clip's aspect ratio.
6. **Set several variations** so you have replacements ready when a retargeting ad wears out.

## What it costs in AdRender

The token cost shows before you render. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49, Pro $99 and Scale $299. There is no watermark on any plan.

## Next step

Check the four requirements, turn on Network Intelligence and update your privacy policy, then install the app and connect your main ad platform. Run the Prospecting list against your own audience for two weeks with the same three ads, and exclude Existing Customers from both. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-shopify-audiences)

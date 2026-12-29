---
title: "How to calculate break-even ROAS and CPA from your margin"
description: "Work out the most you can pay for a sale and the lowest return on ad spend that still breaks even, with worked examples for discounts, bundles, returns and tax."
category: Ad ops and testing
slug: break-even-roas
date: 2026-12-11
checked: December 2026
review: false
batch: 4
order: 28
steps:
  - name: "List every cost of one order"
    text: "Add product cost, shipping you pay, packaging, payment fees and any other cost that comes with each sale."
  - name: "Work out the margin per order"
    text: "Take the price the customer pays for the product and subtract those costs. This is your contribution margin."
  - name: "Set your break-even CPA"
    text: "Your break-even cost per purchase equals your margin per order. Pay more and each sale loses money."
  - name: "Set your break-even ROAS"
    text: "Divide the price by the margin per order. A ROAS below that number loses money on the first order."
  - name: "Adjust for returns, tax and profit"
    text: "Account for refunded orders, tax included in reported revenue, and the profit you want to keep."
faq:
  - q: "What is the formula for break-even ROAS?"
    a: "Break-even ROAS equals the order value divided by the contribution margin per order, or 1 divided by the margin as a share of the price. A $40 product with $19.50 left after costs breaks even at a ROAS of about 2.05."
  - q: "What is the difference between break-even CPA and break-even ROAS?"
    a: "They say the same thing in two ways. Break-even CPA is the most you can pay for one purchase in dollars. Break-even ROAS is the lowest revenue per dollar of ad spend that still covers your costs."
  - q: "Does a discount change my break-even ROAS?"
    a: "Yes, a lot. The discount comes straight off your margin while most costs stay the same. In the worked example, 20% off moves break-even ROAS from about 2.05 to about 2.78."
  - q: "Should I use the ROAS Meta reports or my own numbers?"
    a: "Use both, for different jobs. Meta's figure follows Meta's attribution settings and the order value it received, which can include tax. Check it against your Shopify sales and total ad spend so you know how the two compare."
related:
  - /guides/ad-creative-testing-framework
  - /guides/utm-parameters-for-meta-ads
  - /guides/how-to-spot-ad-fatigue
  - /solutions/transparent-pricing
  - /guides/beauty-ad-pack
---

**Break-even CPA is the money left from one order after every cost of that order, and break-even ROAS is the order value divided by that same number. If a $40 product costs you $20.50 to make, pack, ship and process, you have $19.50 left, so you break even at $19.50 per purchase or a ROAS of about 2.05.** Below those lines each ad-driven sale loses money on the first order. The numbers below are worked examples, not benchmarks: use your own costs. Knowing your break-even line also tells you how many ad versions you can afford to test, and that is where AdRender fits: you render several versions from real ads already running in your niche, found among 100M+ ads searchable by niche and platform, and the token cost is shown before you render.

## The three formulas

- **Contribution margin per order** = price paid for the product − (product cost + shipping you pay + packaging + payment fees + other per-order costs)
- **Break-even CPA** = contribution margin per order
- **Break-even ROAS** = price ÷ contribution margin per order, which is the same as 1 ÷ margin as a share of the price

"Contribution margin" here means what each order contributes before advertising and before fixed costs such as rent, software and salaries. Those fixed costs still have to be paid, so break-even on ads is a floor, not a goal.

## Before you start

- **Your real product cost** per unit, including inbound freight if you pay it.
- **What you pay to ship one order**, not what you charge the customer. If you charge for shipping, add that charge to the price in the formulas.
- **Payment and app fees per order.** Look at a recent payout or invoice rather than guessing.
- **Your return or refund rate** over the last few months, if you have one.

## Worked example 1: one product at full price

A $40 product. Per order you pay:

| Cost | Amount |
| --- | --- |
| Product | $12.00 |
| Shipping you pay | $6.00 |
| Packaging | $1.00 |
| Payment and app fees (assumed) | $1.50 |
| **Total** | **$20.50** |

- Margin per order: $40 − $20.50 = **$19.50**, which is 48.75% of the price.
- Break-even CPA: **$19.50**.
- Break-even ROAS: $40 ÷ $19.50 = **2.05** (rounded).

Check: spend $195 and get 10 orders. Revenue is $400, so ROAS is 2.05. Profit is 10 × $19.50 − $195 = $0. That is break-even.

## Worked example 2: the same product at 20% off

The price drops to $32. Costs stay at $20.50 (in practice fees fall slightly with the price; keep it simple).

- Margin per order: $32 − $20.50 = **$11.50**.
- Break-even CPA: **$11.50**.
- Break-even ROAS: $32 ÷ $11.50 = **2.78** (rounded).

A 20% discount cut the margin by about 41% and pushed the break-even ROAS up from 2.05 to 2.78. Run the numbers before a sale, not after.

## Worked example 3: a bundle of two

Two units for $70. Costs: product $24, shipping $7, packaging $1, fees $2.50, total $34.50.

- Margin per order: $70 − $34.50 = **$35.50**.
- Break-even CPA: **$35.50**.
- Break-even ROAS: $70 ÷ $35.50 = **1.97** (rounded).

A bigger order spreads shipping and packaging across more revenue, so you can afford about 1.8 times as much per purchase, and the ROAS line drops.

### Three offers as ads

The three examples above are also three kinds of ads. The products belong to an example brand we set up with our own logo, and the prices on them are examples too.

```adset
shape: portrait
ad: /ad-packs/beauty/ads/fra-3.webp | The perfume in wet sand at sunset, a couple dancing out of focus behind it, "Where Evening Meets the shore", only $49
ad: /ad-packs/beauty/ads/ski-2.webp | The violet serum tilted on a slice of grapefruit, "Soaks in fast", "Feels like water", "No sticky finish", and 20% off in a black box
ad: /ad-packs/beauty/ads/mak-1.webp | Two magenta color sticks on white paper in an open box, "Buy 1, get 1 free" on stacked labels
caption: One price, a percentage off, and buy one, get one. Each has its own break-even line, so work it out before the ad goes live.
```

## Add the profit you want to keep

Break-even is the floor. To keep $6 per order on the full-price product from example 1:

- Target CPA: $19.50 − $6 = **$13.50**.
- Target ROAS: $40 ÷ $13.50 = **2.96** (rounded).

## Adjust for returns

A purchase is counted when the order is placed. Shopify's help center says the Purchase event it sends to Meta fires when the shopper completes the purchase and sees the thank-you page, so plan as if refunds are not taken off the purchases Meta reports.

Say 1 in 20 orders (5%) is refunded and the item cannot be resold. A refunded order brings in nothing and still costs you the product, both shipping legs, packaging and fees: $12 + $6 + $6 return shipping + $1 + $1.50 = $26.50.

- Average margin per order counted: 0.95 × $19.50 − 0.05 × $26.50 = $18.525 − $1.325 = **$17.20**.
- Break-even CPA: **$17.20**.
- Break-even ROAS against reported revenue: $40 ÷ $17.20 = **2.33** (rounded).

A 5% return rate raised the line from 2.05 to 2.33.

## Adjust for tax in reported revenue

Shopify's help center, checked December 2026, says the order value it sends to Meta uses the order's total price, including duties and taxes. If you collect 8% sales tax on the $40 product, Meta sees $43.20, but the tax is not yours.

- Break-even ROAS as Meta reports it: $43.20 ÷ $19.50 = **2.22** (rounded).

Compare like with like: either measure Meta's ROAS against this adjusted line, or strip tax before you compare.

## Read your results against the line

- **Per ad, in Ads Manager.** Compare cost per purchase with your break-even CPA. Meta's numbers follow its attribution settings, so a purchase may be credited after a click or after a view.
- **Overall, from your own books.** Once a week, divide total store revenue by total ad spend across every channel. If that number sits below your break-even ROAS, the ads are not paying for themselves overall, whatever each platform reports.
- **By ad, outside Meta.** UTM parameters let Shopify and GA4 show which ad brought a visit. The [UTM guide](/guides/utm-parameters-for-meta-ads) sets them up.

## Common mistakes

- **Using the product cost alone.** Shipping and fees often take more than the product.
- **Forgetting discounts.** A sale price needs its own break-even line.
- **Judging an ad on two purchases.** Small numbers swing hard. Give it enough sales before you call it, as the [creative testing framework](/guides/ad-creative-testing-framework) explains.
- **Ignoring repeat buyers.** If customers often order again, the first order can run below break-even on purpose. Only do that when your own order history shows repeat buying.

## Keep creative inside the budget in AdRender

Creative is a fixed cost, not a per-order one, so it belongs with your other fixed costs. AdRender keeps it easy to plan:

1. **Add your brand** by scanning your website, or connect your Shopify store on any plan, including Free. Products come in with ad copy written for each one.
2. **Pick templates** from 100M+ real running ads, searchable by niche and platform.
3. **Choose sizes and variations in Settings.** The token cost shows before you press Render.
4. **Test the versions against your break-even CPA** and keep only the ones that beat it.

## What it costs in AdRender

The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads, which works out to about 13 cents an image ad if you use the full allowance. Growth is $49 for 400 tokens, Pro $99 for 1,000 and Scale $299 for 3,500. No plan adds a watermark.

## Next step

Fill in the cost table for your best seller today, write its break-even CPA and ROAS on a sticky note, and do the same for any discount you plan to run. Then judge every ad against that note. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-break-even-roas)

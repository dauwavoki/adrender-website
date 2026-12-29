---
title: "How to make ads in Bannerbear (and the same job in AdRender)"
description: "Build a Bannerbear template, generate ad variations from a form, Zapier, Make, Airtable or the API, check the credit prices, then see the same job in AdRender."
category: Make ads in other tools
slug: make-ads-in-bannerbear
date: 2026-12-12
checked: December 2026
review: false
batch: 7
order: 12
steps:
  - name: "Start a trial and plan your data"
    text: "Start the free trial with 30 API credits, then list the fields that change from ad to ad, such as product photo, headline, price and call to action."
  - name: "Build the template"
    text: "Go to Create, then Image Templates, start from scratch or the library, set the size and add text, image and shape objects."
  - name: "Make it responsive"
    text: "Set objects to Responsive and check the Adaptive Preview, so one template holds up at other ad sizes."
  - name: "Generate the variations"
    text: "Create images from a Form, Zapier, Make, Airtable, an Instant URL or the API, feeding in one row of data per ad."
  - name: "Check the output and upload"
    text: "Download JPG or PNG files, check every product, price and line of text, then upload them to your ad platform."
  - name: "Make the same ads in AdRender"
    text: "Scan your website or connect Shopify, press Use on real running ads, choose your products and sizes and press Render."
faq:
  - q: "How much does Bannerbear cost?"
    a: "As of December 2026, Bannerbear's pricing page lists Automate at $49 a month with 1,000 API credits and 200 AI credits, Scale at $149 a month with 10,000 API credits, and Enterprise at $299 a month with 50,000 API credits. The free trial gives 30 API credits with no card."
  - q: "How many credits does one ad image use?"
    a: "Bannerbear's help center says an image costs 1 credit per format, so a PNG and a JPG of the same image cost 2 credits. Rendering at a scale of 2 doubles that. AI features such as background removal use separate AI credits."
  - q: "Do I need to code to use Bannerbear?"
    a: "No. You can generate images from a public Form, from Zapier or Make, or from direct integrations such as Airtable. The REST API is there if you want to connect your own systems, and Instant URLs render an image from values in a link."
  - q: "Is Bannerbear good for Meta and TikTok ads?"
    a: "It is good for many data-driven variations of one design, such as one ad per product or price. It does not suggest ad layouts or show what is running in your niche, so the design and copy are still your job."
related:
  - /guides/make-banner-ads-in-abyssale
  - /guides/ads-for-every-product-in-your-shopify-store
  - /guides/resize-one-ad-into-every-size
  - /guides/fonts-for-ad-creative
  - /vs-abyssale
  - /vs-creatopy
  - /guides/kids-clothing-ad-examples
---

**To make ads in Bannerbear, design one template with named text and image objects, make it responsive so it works at other sizes, then generate a variation for each product or offer from a Form, Zapier, Make, Airtable, an Instant URL or the API. Bannerbear is an automation tool: it fills a design you made with your data at scale, but the design and the copy come from you.** This guide follows Bannerbear's own pricing page, help center and product posts as of December 2026. At the end you will see the same job in AdRender, which starts from ads already running in your niche instead of a template you design.

## Before you start

- **A trial account.** Bannerbear's pricing page offers a free trial with 30 API credits and no card. Its FAQ says the trial includes one workspace, three image templates, three animation templates, three workflows and three Instant URLs.
- **A layout you already trust.** Bannerbear repeats your design many times, so a weak layout gets repeated too. Sketch the ad first, or start from a template in Bannerbear's library.
- **Your data.** One row per ad: product image URL, headline, price, offer, call to action. A spreadsheet or Airtable base works well.
- **Your fonts.** Bannerbear's V5 help center says you can upload OTF, WOFF or WOFF2 fonts, up to 500, under Create, More, then Fonts. Check that your font license covers ads. Our guide to [fonts for ad creative](/guides/fonts-for-ad-creative) covers licensing.
- **Your sizes.** 4:5 (1080 x 1350) and 1:1 for feed, 9:16 (1080 x 1920) for Stories and Reels.

## Bannerbear plans and credits

As of December 2026, Bannerbear's pricing page lists these monthly prices. We did not find annual prices on the page.

| Plan | Price | API credits a month | AI credits | Notable extras |
| --- | --- | --- | --- | --- |
| Free trial | $0 | 30 to start | 50 (help center) | No card |
| Automate | $49 a month | 1,000 | 200 | REST API, MCP, 50+ app integrations, Forms, Workflows |
| Scale | $149 a month | 10,000 (tiers up to 40,000) | 600 | Instant URLs, custom S3, team members, 2FA |
| Enterprise | $299 a month | 50,000 (tiers up to 2,000,000) | 1,250 | SSO, audit logs, zero data retention, priority support |

Bannerbear's help center explains how credits are used:

- **Images:** 1 credit per format. A PNG and a JPG of the same ad cost 2 credits. Rendering at a scale of 2 doubles the cost.
- **Animations:** 1 base credit plus 2 credits per second, doubled at 60 frames per second.
- **AI features:** a separate AI credit pool. For example, background removal costs 1 AI credit. Monthly AI credits reset, and top-ups carry over.

So 100 product ads in one size and one format use about 100 API credits. The same ads in three sizes, each its own render, use about 300.

## Make ads in Bannerbear

### 1. Build the template

Bannerbear's V5 guide for marketers says to go to **Create**, select **Image Templates**, then start a new template or pick one from the pre-made library. Give it a name and a size, for example 1080 x 1350.

On the canvas, add the objects your ad needs: the product image, a headline, a price or offer, your logo and a call-to-action line. Name each object clearly, such as "headline" or "product_image", because those names are what your data fills in later.

V5 adds a few tools that help ad layouts:

- **Responsive objects.** Set an object to Responsive so it adapts when the template is rendered at another size. The **Adaptive Preview** shows how the template handles nine random sizes.
- **Anchoring.** Bannerbear's V5 feature list says any layer can be anchored to another, with point and gap controls, so a button stays under a headline of any length.
- **AI layers.** The feature list includes generating backgrounds from a text prompt at render time, removing backgrounds at render time, and face and subject detection with anchor and zoom controls. These use AI credits.
- **Figma import.** A Figma plugin converts a Figma frame into a V5 template.

### 2. Plan for long text

Data-driven ads break when a product name is longer than the one you designed with. Test the template with your longest headline and your longest product name. Give text boxes room, and keep the call to action short and fixed where you can.

### 3. Generate the variations

You can create images in several ways:

- **Forms.** Bannerbear's V5 help center says to open the **Integrations** tab, select **More**, choose **View** under Forms, press **Create Form**, pick a template, enter the details and press **Create Form** again. You get a public URL that anyone with the link can use to create an image. Useful for a teammate who should not edit the template.
- **Zapier or Make.** Add a trigger such as a new spreadsheet row or form submission, then a Bannerbear **Create Image** step. Connect with an API key from the Developers section of your dashboard, pick the template, map your fields and choose the output format.
- **Direct integrations.** Bannerbear names Airtable, Slack and Coda.
- **Instant URLs.** On Scale and Enterprise, an Instant URL renders an image from the values in its link, with no API request per image. Bannerbear's help center recommends the signed version for production, because anyone with an open URL can change it.
- **The API or MCP.** Developers can call the REST API. The MCP server lets an AI assistant such as Claude or ChatGPT generate images from your templates in a chat.

### 4. Make other sizes

A responsive template can render at other sizes, and the V5 Image API supports overriding width and height per request. Check the result at each size. A layout built for 4:5 often needs a different arrangement at 9:16, where the top and bottom are covered by buttons and captions. Our guide on [resizing one ad into every size](/guides/resize-one-ad-into-every-size) covers what to change.

### 5. Export and check

Bannerbear's V5 feature list names JPG, PNG, PDF, WebP and AVIF output. For ad platforms, JPG or PNG is the safe choice. Before you upload, check a sample from every batch: product, price, spelling, cut-off text and whether the offer is still true.

## Where Bannerbear does well and where it slips

Bannerbear is strong when the ad design is settled and the data changes: one ad per product, per price, per city or per date. It plugs into the tools you already use, a developer can build it into a product, and the credit model is easy to predict.

For performance ads, the trade-offs are:

- **You design the ad.** Templates in the library are a starting point, but the layout, hook and copy are yours.
- **One design, many copies.** Volume comes from data, not from different creative angles. Testing new angles means building new templates.
- **No view of what works in your niche.** Bannerbear does not show which ads are running for other brands.
- **Data errors scale too.** A wrong price in one row becomes a wrong ad, so check samples.
- **Setup time.** Templates, field names and automations take time to build before the first ad comes out.

## Same job in AdRender

AdRender takes the opposite route. Instead of designing a template and feeding it data, you pick ads that are already running in your niche and AdRender remakes them with your brand and products.

Here is one template and one product from our example brand. The corner tag, the field and the framing come from the ad on the left, so there are no layers to set up first.

```pair
id: KID-6
template: /ad-packs/fashion/templates/kid-6.webp | Boy in a black puffer jacket in a field with a large sale tag in the corner
product: /ad-packs/fashion/products/kids-front.webp | Violet dino hoodie and joggers, front
output: /ad-packs/fashion/ads/kid-6.webp | A boy in the dino set in a field with a large 50% off tag in the corner
```

1. **Add your brand.** Open Brands & Campaigns, press Add, type your website and press Scan. Logo, colors, voice, audience and products fill in. Shopify stores can connect on every plan, including Free, and the catalog syncs names, descriptions, images, variants and pricing.
2. **Read the copy.** Each product gets hooks, headlines and calls to action, each with a performance score and a safety check.
3. **Pick templates.** Open Browse Templates, search 100M+ real running ads by niche and platform, and press Use on a few with different angles.
4. **Choose brand and product.** In the cockpit, pick the brand and product, or press + to add your own photo.
5. **Set sizes and variations.** Choose several of 11 ad sizes and up to 200 variations per click. The token cost shows before you render.
6. **Press Render.** Ads appear in My Ads Library with no watermark on any plan. Any ad you render can be saved as a template for later.

AdRender is AI, so check the product and text on every render before you spend. AdRender makes the creative. It does not publish ads or run campaigns.

## What is different

| | Bannerbear | AdRender |
| --- | --- | --- |
| Where you start | A template you design, or one from its library | One of 100M+ real running ads you pick, by niche and platform |
| Where variety comes from | Your data, one row per ad | Different templates and variations |
| Brand setup | Upload fonts, add logo and colors in the template | Website scan, uploads or Shopify connect |
| Ad copy | You write it, or add it as data | Hooks, headlines and CTAs per product, scored and safety checked |
| Sizes | Responsive template, checked per size | Several of 11 sizes in one render |
| Automation | Forms, Zapier, Make, Airtable, API, Instant URLs | Built for clicking, no setup |
| Price to start | Free trial, 30 credits; paid from $49 a month | Free plan, 12 tokens a month, no card |

## What AdRender costs

The Free plan gives you 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads. Growth is $49 for 400 tokens, Pro is $99 for 1,000 tokens and Scale is $299 for 3,500 tokens.

## Common mistakes

- **Designing with a short product name.** Test the longest one first.
- **Open Instant URLs in production.** Use signed URLs so no one can change your ad by editing the link.
- **Paying twice per format.** Each output format costs its own credit, so request only the formats you need.
- **Stale data.** Prices and stock change. Regenerate when the store changes, and pause ads for sold-out items.
- **One template for every placement.** Check 9:16 separately against the [safe zones](/guides/vertical-video-safe-zones).

## Next step

Use Bannerbear when you have a settled design and lots of data, such as a price-led ad for every product. To test new angles, pick three running ads in your niche in AdRender, render them for your best seller and run them next to your Bannerbear ads with the same budget. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-make-ads-in-bannerbear)

---
title: "Facebook lead ads with instant forms: setup, questions and creative"
description: "How Meta lead ads with instant forms work: form types, creative specs, writing the questions, the privacy policy you need, syncing leads, and AdRender for creative."
category: Platform and format guides
slug: facebook-lead-ad
date: 2026-12-12
checked: December 2026
review: false
batch: 5
order: 15
steps:
  - name: "Choose the Leads objective and instant forms"
    text: "Create a Leads campaign and set the conversion location to instant forms, so the form opens inside Facebook or Instagram."
  - name: "Pick a form type"
    text: "Use the default form for volume, or the higher intent option, which adds a step where people review their answers before they submit."
  - name: "Write short, useful questions"
    text: "Ask for the contact details you need, then one to three custom questions that help you qualify the lead."
  - name: "Add your privacy policy link"
    text: "Meta requires a privacy policy to run a lead ad. Link to the policy on your own website."
  - name: "Connect your CRM and render the creative"
    text: "Send leads to your CRM or Leads Center so you can follow up fast, and render the ad images or videos in AdRender."
faq:
  - q: "What is a Facebook lead ad?"
    a: "A lead ad opens a form, called an instant form, inside Facebook or Instagram. Meta can prefill details such as name and email from the person's profile, so they can send them to you without leaving the app."
  - q: "Do lead ads need a privacy policy?"
    a: "Yes. Meta's Help Center says a privacy policy is required to run a lead ad on Facebook or Instagram. You add a link to your own policy when you build the form."
  - q: "What is the difference between more volume and higher intent forms?"
    a: "Meta's developer docs say lead ads are optimized for volume by default. The higher intent setting adds a review step where people check and confirm their answers before they submit, which adds friction but tends to filter out accidental sign-ups."
  - q: "How do I get the leads out of Meta?"
    a: "Meta recommends a lead retrieval integration that sends leads straight into your CRM, or Leads Center if you do not have a CRM. Connecting your CRM to the Conversions API also lets Meta learn which leads became customers."
  - q: "What size should a lead ad image be?"
    a: "Lead ads use the normal specs for each placement. For Facebook Feed with the Leads objective, Meta's ads guide recommends a 4:5 JPG or PNG at 1440 x 1800 pixels, at least 600 pixels wide and up to 30 MB."
related:
  - /guides/click-to-whatsapp-ad
  - /guides/write-facebook-ad-copy
  - /guides/instagram-feed-ad-4x5
  - /guides/meta-conversions-api-on-shopify
  - /lp/meta-ads-maker
  - /guides/beauty-ad-pack
---

**A Facebook lead ad is an image, video or carousel ad that opens an instant form inside Facebook or Instagram, with name and email prefilled from the person's profile. To run one, create a Leads campaign, choose instant forms as the conversion location, pick a volume or higher intent form, write a few short questions, link your privacy policy, and connect a CRM so you can follow up quickly.** The form is the easy part. Lead quality depends on what the ad promises and what the form asks, so both need as much care as the targeting.

## Before you start

- **A Facebook Page and an ad account.** Lead ads are built in Meta Ads Manager or Meta Business Suite.
- **A privacy policy on your website.** Meta's Help Center says one is required to run a lead ad on Facebook or Instagram.
- **A clear offer.** A quote, a consultation, a sample, a guide, a waitlist spot or a discount code. People give details in exchange for something.
- **A follow-up plan.** Who contacts each lead, how and how fast. A lead that waits a week has often gone cold.
- **Somewhere for the leads to go.** A CRM, or Meta's Leads Center if you have none.

## Instant forms or a website form

Meta's lead ads page describes two conversion locations, and you can use both:

| | Instant form | Website form |
| --- | --- | --- |
| Where it opens | Inside Facebook or Instagram | On your website |
| Prefill | Name, email and phone can be prefilled | Depends on your site |
| Good for | Quick sign-ups, quotes, waitlists, callbacks | Bookings, detailed quotes, sensitive data, high-consideration products |
| Tracking | Leads arrive in Meta, then go to your CRM | Needs your pixel and Conversions API |

Meta's page says advertisers who ran both instant and website forms reported a lower cost per lead than with website forms alone. Treat that as Meta's claim and test it on your own account.

## Form types: volume or higher intent

Meta's developer docs say lead ads are optimized for the volume of leads by default. The higher intent setting adds a review step, where people see their answers and confirm them before they submit. You make this choice when you create the form, under its form type settings. The exact labels in Ads Manager can change.

- **Volume** suits offers where speed matters more than filtering, such as a free guide or a waitlist.
- **Higher intent** suits offers where a sales call follows, such as quotes or consultations, because the extra step weeds out accidental taps.

Meta also offers a conversion leads performance goal for instant forms, which optimizes for leads that later become customers. Meta's lead ads page says it works best when your CRM sends results back through the Conversions API.

## Creative specs

Lead ads use the normal specs for each placement. Meta's developer docs list single image, carousel and video as lead ad formats. From Meta's ads guide for a Facebook Feed image with the Leads objective, checked December 2026:

| Spec | Meta's ads guide |
| --- | --- |
| File type | JPG or PNG |
| Ratio | 4:5 |
| Resolution | 1440 x 1800 pixels |
| Minimum width | 600 pixels |
| Max file size | 30 MB |
| Primary text | 50 to 150 characters |
| Headline | 27 characters |

For Stories and Reels placements, add a 9:16 version. The [Instagram feed ad guide](/guides/instagram-feed-ad-4x5) covers the 4:5 layout, and the [Facebook ad copy guide](/guides/write-facebook-ad-copy) covers primary text and headlines.

## Write the form questions

The form has three parts: an optional intro, the questions, and a completion screen.

1. **Intro.** One line on what they get and what happens next: "Get a quote for your kitchen within 24 hours."
2. **Contact fields.** Ask only for what you will use. Meta's form can prefill full name, email and phone. Every extra field costs some sign-ups.
3. **Custom questions.** One to three questions that help you sort leads. Meta's developer docs list multiple choice questions, appointment scheduling with a date and time picker, and store lookup. Meta's April 2024 post on instant forms describes conditional questions, where the next question depends on the last answer.
4. **Prefer multiple choice.** "What is your budget?" with four ranges is faster to answer and easier to sort than an open text box.
5. **Privacy policy.** Add the link to your own policy. Add a custom disclaimer if your industry needs consent wording, and have someone qualified check it.
6. **Completion screen.** Say what happens next and when. Add a button to your website, a phone number or a download if you promised one.

Ask only what you need for the first contact, and only what your privacy policy covers. Do not ask for sensitive details in the form.

## Sync and follow up on leads

Meta's lead ads page recommends a lead retrieval integration that sends each lead straight into your CRM, so you do not have to download files by hand. If you do not use a CRM, Meta points to Leads Center. Whichever you use:

- **Test the connection.** Submit a test lead and check it arrives with every field.
- **Reply fast.** Set up an automatic email or message, and a task for whoever calls back.
- **Send results back.** Connecting your CRM to the Conversions API lets Meta see which leads turned into customers. The [Conversions API guide](/guides/meta-conversions-api-on-shopify) covers the Shopify side.
- **Track the source.** Name campaigns so you can tell which ad and form produced each lead.

## Common mistakes

- **A vague offer.** "Contact us" gets fewer and weaker leads than a specific, useful promise.
- **Too many questions.** Each one costs sign-ups. Keep what you will actually use.
- **No follow-up for days.** Leads from a form forget who you are quickly.
- **Judging on cost per lead alone.** A cheap lead that never answers the phone is not cheap. Track leads through to sales.
- **Creative that hides the offer.** If the image does not say what people get, the form feels like a trap.

## Make the lead ad creative in AdRender

AdRender does not build the form or store your leads. It makes the images and videos in front of the form, starting from real ads that are already running, so you can test several offers and angles quickly.

Here is an ad with one clear offer, a free sample. The products belong to an example brand we set up with our own logo.

```pair
id: BPK-4
template: /ad-packs/beauty/templates/bpk-4.webp | Two puzzle pieces as frames for two products on pale blue, free samples and a discount circle
product: /ad-packs/beauty/products/wash.webp | Marbled violet, magenta and orange body wash bottle with a white pump
product: /ad-packs/beauty/products/serum.webp | Violet to magenta glass serum bottle with a gold collar and a white dropper
output: /ad-packs/beauty/ads/bpk-4.webp | Two white puzzle frames with the body wash and the serum, "Free samples with every order", flat 10% off
```

In a lead ad the line would be "Get a free sample", and the form asks where to send it.

1. **Scan your brand.** In Brands & Campaigns press Add, type your website and press Scan. AdRender picks up your logo, colors, voice, audience and products, and writes hooks, headlines and calls to action for each product with a performance score and a safety check. Use the best lines for your primary text and headline. You can also drop a PDF, DOCX or TXT into Documents to add lines from a brochure or service sheet.
2. **Pick templates.** Search Templates by niche and filter by Facebook or Instagram. Ads that state one offer clearly, such as a free quote or a sample, suit lead ads. Press Use on the ones you like.
3. **Choose brand and product** in the cockpit. For a service, make a campaign for it and choose that.
4. **Steer the offer.** Add a short note such as "offer: free 15-minute consultation, call to action: Get my quote". No prompt is needed otherwise.
5. **Choose sizes and render.** In Settings pick Portrait (1080 x 1350) for Feed and Story/Reel (1080 x 1920) for Stories and Reels, set variations and press Render. Press Use on a video template for a video version.
6. **Download and upload.** The ads appear in the Ready tab and My Ads Library with no watermark on any plan.

## What it costs in AdRender

The token cost is shown before you render, and failed renders are refunded. The Free plan has 12 tokens a month with no card. Solo is $19 a month for 150 tokens, up to 150 image ads or 12 video ads, and Growth is $49 for 400 tokens, up to 400 image ads or 33 video ads. Pro is $99 and Scale $299 for higher volume.

## Next step

Write one offer, build a short instant form with two contact fields and one multiple choice question, and render three ads in AdRender that state the offer in different ways. Run them for a week and judge them on leads that answered your follow-up, not just on cost per lead. If you get stuck, talk to us through the customer service chat or send us an email at info@adrender.app.

[Start free in AdRender](https://app.adrender.app/signup?src=guide-facebook-lead-ad)

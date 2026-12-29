---
title: "AI product shots: clean product photos from any ad or from words"
description: "Take a product out of an ad or photo, or make one from a written description. Real examples from the Product Shots skill, and the ads they became."
category: Platform and format guides
slug: ai-product-shots
date: 2026-12-29
checked: December 2026
review: false
batch: 10
order: 1
steps:
  - name: "Pick the skill"
    text: "In the cockpit, press Skills and choose Product Shots. Pick your brand if you want its logo on the product."
  - name: "Add a picture or describe the product"
    text: "Press + and add an ad, a photo or a link to a picture. No picture? Write what the product looks like, with a color for every part."
  - name: "Choose the look with a slash"
    text: "Type / in the box and pick from 32 options: who or what is in the picture, the angle, the light, the background and extras such as six views."
  - name: "Render and check"
    text: "Pick a size and press Render. Compare the shape, the colors and the small text on the label with the real product."
  - name: "Use it in an ad"
    text: "Add the picture to your product in Brands & Campaigns, switch the skill to Clone, pick a template and render. Your new picture is now the product in the ad."
faq:
  - q: "Can AI product shots replace my product photos?"
    a: "For ads, often. For the main photo on your product page, be careful: people buy what they see, so the picture has to match what you ship. Start from a real photo and compare every render with the product."
  - q: "Can I make a picture of a product that does not exist yet?"
    a: "Yes, from a written description. It is a good way to see a new color or a gift set before you order it. Do not sell it as available until it is."
  - q: "Does a phone photo work?"
    a: "Yes. Use a sharp one in daylight, with the whole product in the frame. The skill keeps the product and changes what is around it."
  - q: "Can I use product shots in Google Shopping?"
    a: "If they show the product accurately and follow the image rules. Google wants AI images to keep the hidden tag that says they were made with AI. Our Merchant Center image guide has the details."
  - q: "What does a product shot cost?"
    a: "The same as an image ad. It starts at 1 token, and the ones on this page are in 2K, which is 2 tokens each."
related:
  - /guides/beauty-ad-pack
  - /guides/fashion-ad-pack
  - /guides/lifestyle-vs-studio-product-shots
  - /guides/shopify-product-image-size-for-ads
  - /guides/google-merchant-center-image-requirements
  - /lp/shopify-ad-maker
---

**A good ad starts with a good picture of the product, and that is the part most stores are missing. Product Shots is a skill in AdRender that makes one. Give it an ad, a photo or a few sentences, and you get a clean product picture back. Then you put it straight into an ad.**

Everything you see here came out of the app. The products are invented, for an example brand with our logo on it.

## Take the product out of a picture

Say you have an ad or a photo you like, and all you need is the product. Add the picture, say which product you want, and choose a background. The person, the text and the scene go away.

```adsizes
row: 1
ad: /ad-packs/beauty/ads/bat-4.webp | Ad with a woman holding a marbled body wash bottle and a torn photo, with a headline and a price | The ad | 760x942
ad: /ad-packs/beauty/products/wash-from-ad.webp | The same body wash bottle alone on white | The product, on white | 620x620
row: 1
ad: /ad-packs/beauty/ads/fra-3.webp | Perfume ad on a beach at sunset with a couple dancing in the background | The ad | 760x942
ad: /ad-packs/beauty/products/perfume-podium.webp | The same perfume bottle on a stone podium in violet light | The product, on a podium | 620x620
caption: No brand picked, one short sentence and two slash options each.
```

For the body wash we wrote: "Only the body wash bottle, standing upright, straight from the front. No person and no words around it." Then we added /object-only and /background-white. That is all. The label, the marbling and the pump came through as they were.

Use it on your own ads and photos, or on pictures your supplier lets you use. A product somebody else designed is still theirs, also on a white background.

## Make one from words

No photo at all? Describe the product. This is most of the text behind the serum on this page:

> A 30 ml face serum bottle shaped like a cut gemstone. Thick clear glass with large flat facets, deep violet #7B4FD4 at the top fading to hot magenta #D6409F at the base. Polished gold #D4A24C collar and a soft white #FFFFFF rubber dropper bulb. The brand logo sits in the middle of the front facet, 2 cm wide, with "AdRender" in small white letters under it and "Face Serum" in smaller white letters below. No other text.

That gave us the bottle. After that we picked it as the product and only asked for the next picture: the same bottle with /human-hand, with /floating, or with /six-views.

```adsizes
row: 1
ad: /ad-packs/beauty/products/serum.webp | Violet and magenta serum bottle on white | On white | 620x620
ad: /ad-packs/beauty/products/serum-hand.webp | The serum bottle held up in a hand outdoors in golden light | In a hand | 620x620
row: 1
ad: /ad-packs/beauty/products/serum-floating.webp | The serum bottle floating on orange with drops of serum | Floating | 620x620
ad: /ad-packs/beauty/products/serum-six.webp | Six views of the serum bottle: front, back, side, corner, top and close-up | Six views | 620x620
caption: One product, four requests. The first one came from words, the others from that picture.
```

## Make the whole range

The same trick works for colors and sets. We asked for three shades of one stick, five colors of one bottle, and the trimmer in a stand with its parts around it.

```adsizes
row: 1
ad: /ad-packs/beauty/products/sticks.webp | Three color sticks in magenta, plum and orange | Three shades | 620x620
ad: /ad-packs/beauty/products/perfumes.webp | Five perfume bottles in orange, red, rose, magenta and violet | Five colors | 620x620
ad: /ad-packs/beauty/products/kit.webp | Beard trimmer in a charging stand with combs | The full kit | 620x620
caption: Each one started from the picture of the single product.
```

## The slash options

Type / in the box and a list opens. Pick one from each group. If two do not go together, the app greys one out and tells you why.

- **Person or object:** object only, flat lay, invisible mannequin, on a hanger, woman, man, hand, no face.
- **Angle:** front, three quarter, side, back, top, low, close-up.
- **Light:** studio, daylight, hard sun, golden hour, dark, neon.
- **Background:** white, grey, brand color, podium, home, street, outdoors, beach.
- **Extras:** floating, six views, no logo.

The flat lay, the mannequin and the hanger are made for clothes. The products in our [fashion ad pack](/guides/fashion-ad-pack) came from this skill too.

## What gave us the best pictures

- **A color for every part, with its code.** "Violet #7B4FD4" comes out the same in every picture. "Purple" does not.
- **What is on the front, the back and the sides.** If you leave it out, the skill has to guess.
- **The size of the logo.** Two centimeters was enough on a bottle. On clothes, ask for four or more, because tiny woven labels lose their detail.
- **No other text.** Write that sentence, or you may get small print you did not ask for.
- **No lamps in the picture.** Our first serum had two studio lights standing behind it. One sentence fixed it: "No lamps, softboxes or studio gear in the picture."

With your brand switched on, the logo goes onto the product, not into the background. With the brand off, the product keeps the marks it has.

## Now put it into an ad

A product picture is only half of the work. The other half is one press away, because the same cockpit makes the ad.

1. **Put the picture on your product.** In Brands & Campaigns, open your brand, find the product and press Add. Several pictures are fine, and better for sets.
2. **Switch the skill to Clone.** This is the skill that takes a real ad as the template and puts your brand and product into it.
3. **Pick a template.** Search 100M+ real ads and press Use on the ones you like.
4. **Choose the brand, the product and the sizes.** Type exact words into the note if you want them, or leave it empty.
5. **Press Render.** The template keeps its layout, and your product is in it.

### The serum

```pair
id: SKI-3
template: /ad-packs/beauty/templates/ski-3.webp | Woman in a white tank top opening a small blue dropper bottle, three-line headline over the photo, round badge
product: /ad-packs/beauty/products/serum.webp | Violet to magenta glass serum bottle with a gold collar and a white dropper
output: /ad-packs/beauty/ads/ski-3.webp | A woman in a white tank top pulling the dropper out of the violet serum, "The three-drop serum is here."
```

The bottle from the text above, now in somebody's hands. It is one of six in the [skincare ad examples](/guides/skincare-ad-examples).

### The perfume

```pair
id: FRA-4
template: /ad-packs/beauty/templates/fra-4.webp | Gold perfume bottle in warm rays of light on black, a handwritten name, the line Back by popular demand
product: /ad-packs/beauty/products/perfume.webp | Triangle perfume bottle, orange to red, with a gold cap that looks like melting metal
output: /ad-packs/beauty/ads/fra-4.webp | The perfume in gold light on black, "Afterglow" in handwriting under "Back by popular demand"
```

Glass, gold and light are hard to photograph. Here they took one template and one press of the button. More in the [fragrance ad examples](/guides/fragrance-ad-examples).

### The trimmer

```pair
id: GRO-4
template: /ad-packs/beauty/templates/gro-4.webp | Trimmer at work on a dark beard, very close, prices on a glass panel at the bottom
product: /ad-packs/beauty/products/trimmer.webp | Dark beard trimmer with sharp facets and an orange light ring
output: /ad-packs/beauty/ads/gro-4.webp | The trimmer at a man's cheek, very close, orange light ring glowing, "Friday prices before Friday" and $69 on a glass panel
```

The product picture was a plain trimmer on white. The template added the man, the light and the price. More in the [men's grooming ad examples](/guides/mens-grooming-ad-examples).

### The whole range in one ad

```pair
id: BPK-6
template: /ad-packs/beauty/templates/bpk-6.webp | White makeup bag and a full set of products on red blocks with glitter, a two-line price
product: /ad-packs/beauty/products/bag.webp | Quilted satin makeup bag, violet to magenta, with an orange strap
product: /ad-packs/beauty/products/serum.webp | Violet to magenta glass serum bottle with a gold collar and a white dropper
product: /ad-packs/beauty/products/cream.webp | Open violet and magenta jar of pink face cream with a gold lid
product: /ad-packs/beauty/products/mist.webp | Orange to coral glass hair mist bottle with a gold spray head
product: /ad-packs/beauty/products/stick.webp | Magenta color stick in a twisted case with a gold ring
product: /ad-packs/beauty/products/perfume.webp | Triangle perfume bottle, orange to red, with a gold cap that looks like melting metal
product: /ad-packs/beauty/products/mascara.webp | Open mascara with a twisted violet and magenta tube and a gold cap
product: /ad-packs/beauty/products/wash.webp | Marbled violet, magenta and orange body wash bottle with a white pump
output: /ad-packs/beauty/ads/bpk-6.webp | The quilted bag and the full range on magenta blocks in front of violet glitter, "$240 of Beauty for $95"
```

Eight product shots, one template, one ad. The full set is in the [beauty ad pack](/guides/beauty-ad-pack).

## Sizes

Product shots come in 1:1, 4:5, 9:16, 16:9 and 2:3, in 1K, 2K or 4K. Take 1:1 on white for your store and your product list, and 4:5 or 9:16 when the picture itself is the ad. More in [Shopify product image sizes for ads](/guides/shopify-product-image-size-for-ads).

## Check before you use one

Checked December 2026. General information, not legal advice.

- **It has to match what you ship.** Compare shape, color, size and label with the real product. If something is off, render again.
- **No results you cannot prove.** A clean picture is fine. A picture that shows an effect is a claim. See [ad claims and FTC rules](/guides/ad-claims-and-ftc-rules).
- **Keep the AI tag for Google.** Merchant Center wants AI images to keep the hidden tag that marks them. Do not strip it. See our [Merchant Center image guide](/guides/google-merchant-center-image-requirements).

## What it costs

A product shot costs the same as an image ad: 1 token in 1K, 2 in 2K and 4 in 4K. The Free plan has 12 tokens a month with no card. That is enough for a product picture and a handful of ads with it. Solo is $19 a month for 150 tokens, and Growth is $49 for 400. No plan adds a watermark.

[Make your first product shot free](https://app.adrender.app/signup?src=guide-ai-product-shots)

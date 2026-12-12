---
title: "We Deleted the Sidebar: Inside AdRender's New Cockpit"
slug: inside-adrenders-new-cockpit
description: "AdRender's new cockpit: one floating prompt space, skills you pick like tools, a single picker for templates and assets, and Flash video for cheaper tests."
publishedDate: 2026-12-04
tags: New feature
coverImage: /blog/covers/inside-adrenders-new-cockpit.jpg
---

Most ad tools look the same. There's a sidebar on the left, a dashboard in the middle and a form on every page. To make one ad you click through four screens, fill in six fields and hope you didn't miss one.

AdRender used to work that way too. We had separate screens for different jobs, a sidebar that took up a fifth of the screen, and settings spread across panels. It worked, but it felt like filling in paperwork, and making ads shouldn't feel like that.

So we tore it out and built the **cockpit**.

![Browse Templates with the cockpit at the bottom of the screen](/blog/new-cockpit/browse-with-cockpit.webp "Ad templates fill the screen. Everything you need to make an ad sits in the cockpit at the bottom.")

## The ads are the interface

The first thing you'll notice is that the sidebar is gone. Ad templates and your finished ads now fill the whole screen, edge to edge.

Everything you need to make an ad sits in one floating prompt space at the bottom. It's there on every page and it tucks away when you scroll, so it doesn't cover what you're looking at.

Across the top of the cockpit are four tabs:

- **Browse Templates**: winning ads from real brands, ready to recycle
- **Brands & Campaigns**: your brands, products, ad copies and assets
- **Saved Templates**: the ad templates you've kept for later
- **My Ads Library**: every ad you've rendered

You switch between **Image** and **Video** with one tap. The cockpit stays where it is, and only the content changes.

![The cockpit with the Image and Video tabs, page tabs and the Render button](/blog/new-cockpit/cockpit-tracking-new.webp "One prompt space, the same on every page. The green New count on Saved Templates is new ad templates from brands you track.")

## Skills: pick what you want done

The biggest change is **skills**. Instead of a separate screen for each job, you pick a skill from one menu and the cockpit adjusts to it.

**Clone** takes an ad template you like and turns it into your ad, with your brand and your product. It keeps the layout, the hook and the energy of an ad that's already working, and makes it yours.

**Playground** starts from a prompt, with or without references. Describe what you want, add your product, and AdRender renders it.

**Upscale** (image and video) takes an ad you already have and renders it at a higher resolution.

Each skill has its own icon. Hover over one (or press and hold on your phone) and a preview card shows what it does. Each skill also knows what it needs. If it needs a template, the cockpit asks for one before you can render. If a brand is optional, nothing nags you.

![The Skills menu open with a preview card for Playground](/blog/new-cockpit/skills-menu-preview.webp "Hover a skill to see what it does before you pick it.")

## The cockpit shows you what's missing

We wanted the cockpit to explain itself without a tutorial.

Anything the skill still needs gets a highlight around it in the AdRender logo gradient. Once you've set it, the highlight goes away and the option looks like every other one, so you can see what's left at a glance.

The Render button stays dimmed until everything is in place. Hover over it and a small tip tells you what to do next.

![The Render button tip saying Add a template](/blog/new-cockpit/tip-add-a-template.webp "Clone needs a template, so that's the first thing the cockpit asks for.")

![The Render button tip saying Choose at least 1 size](/blog/new-cockpit/tip-choose-a-size.webp "You can't render until you've picked at least one output size and a place to save.")

Some tips are just reminders. If you pick a brand or campaign but no product, Render still works, and the tip lets you know you're rendering without a product.

![The product dropdown open and a tip saying Rendering without a product](/blog/new-cockpit/tip-no-product.webp "Picked a brand without a product? You'll get a reminder before you render.")

When nothing is missing, Render lights up.

![The cockpit ready to render, with brand chips loaded and Render lit up](/blog/new-cockpit/ready-to-render.webp "Ready to go. Your brand's colours, logo, audience and ad copies load as chips you can remove one by one.")

For Clone you don't need to write a prompt at all. Everything comes from the brand or campaign you pick: colours, logo, product, audience and ad copies. The prompt box says so: pick your options, press Render, and add notes only if you want to.

Need more than one? Set how many variations you want, from 1 up to 200 per click, and the cockpit shows the token cost before you press Render.

## One picker for everything

Before, adding a template, a reference image or a logo meant going to a different place each time. Now there's one **+** button.

It opens a large picker with three tabs:

- **Add template**: upload one, or pull from Saved Templates or your Ads Library
- **Add reference**: images (and videos, in Video mode) to guide the render
- **Assets**: logos, product shots and photos saved to each brand, tagged so you can search them

There's a search bar at the top that looks across everything. If you've already picked a brand, that brand's assets show up first.

![The + picker open on Add template, showing Saved templates](/blog/new-cockpit/picker-add-template.webp "Templates, references and brand assets, all from one + button.")

## Flash: test video ideas for less

Video is where ad costs add up, and most ideas don't survive the first test. So video now comes in three modes, **Flash**, **Prime** and **Saver**, each in **Standard** or **Pro** quality. Flash is the cheaper and faster one, at 480p or 720p.

The workflow we recommend:

1. Render a few versions in Flash mode at low resolution
2. Pick the one that works
3. Upscale the winner to 720p, 1080p or 4K

You only pay full price for the ad you're actually going to run. Video ads keep the template's original aspect ratio, and you can use templates up to 45 seconds on Pro quality in Saver mode. The app shows the length each mode allows.

![Video settings with Standard and Pro, Flash, resolutions and variations](/blog/new-cockpit/video-flash-settings.webp "Flash on Standard: 480p at 3 tokens a second, 720p at 6.")

It also means the **Free plan now includes a real video**. Free accounts get 12 tokens every month, enough for 12 image ads or a 4-second Standard Flash video at 480p.

## Built for every screen

The cockpit isn't only a desktop design. It runs the same way:

- **On desktop**, as a floating cockpit
- **On your phone**, as a bottom sheet that sits above your keyboard while you type
- **In our Shopify app**, inside your Shopify admin

You get the same skills, the same picker and the same Render button. Start an ad on your laptop and check it on your phone when it's ready.

![Three phone screens: browsing video templates, the empty cockpit sheet and the cockpit ready to render](/blog/new-cockpit/phone-cockpit.webp "On your phone the cockpit slides up as a sheet, with the same skills and the same Render button.")

## The small things

A few details we're proud of:

**A Ready signal you can't miss.** Videos take a few minutes. When a render finishes, the Library tab changes to *Ready*, with the AdRender colours cycling around it, so you can leave and come back.

**Track brands.** Find a brand whose ads you like and press **Track**. Their new ad templates land in a collection of your choice automatically, ready to clone.

**Load ad copies.** Upload your brand document and AdRender pulls in the hooks, headlines and calls to action you've already written, product by product. Or press **Render new ad copies** for fresh ones.

## Why we did it

AdRender exists for one reason: anyone with a product should be able to make scroll-stopping image and video ads in minutes. They shouldn't need a designer, an agency or a week of back-and-forth.

The old layout made that possible. The cockpit makes it **fast**. Fewer screens, fewer clicks and fewer decisions mean more ads out the door.

We're adding new skills next. Each one will drop into the same cockpit you already know.

[Try the new cockpit free](https://adrender.app/?src=new-cockpit), no card needed. Short walkthroughs of every feature are on our [tutorials page](/tutorials).

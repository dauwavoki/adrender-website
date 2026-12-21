import type { ComparisonConfig } from './comparisons'

/**
 * Comparison pages waiting for review. Same shape as `comparisons`, with review: true.
 * Live at /vs-<slug>, noindex, out of the sitemap, llms.txt, menus and comparison lists,
 * and shown on /articles-review. To publish one, move its entry into `comparisons`
 * in comparisons.tsx, drop review, batch and order, and run npm run noindex:sync.
 * scripts/site-urls.mjs reads the slugs in this file as text, so keep one `slug: '...'` line per entry.
 */
export const reviewComparisons: ComparisonConfig[] = [
  {
    slug: 'reelsell',
    competitor: 'ReelSell',
    competitorUrl: 'https://reelsell.io',
    subheadline: 'Ads remade from what already runs in your niche, not short product clips from a style template.',
    documentTitle: 'AdRender vs ReelSell: AI Product Video and Ad Maker Comparison',
    metaDescription:
      'AdRender vs ReelSell by Lumeora: ads remade from 100M+ running ads, or 8 to 24 second product and UGC clips. Credits and lengths. Checked December 2026.',
    review: true,
    batch: 9,
    order: 1,
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Style templates such as Brand-True Product Creative, Fashion, Cinematic and Hyperreal VFX, plus UGC scenes like a car, a mirror selfie or a street interview',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product',
        competitor: 'Your product image, a mode (UGC Style, Product Video or Fashion) and a style or scene',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens every month, no card needed, no watermark',
        competitor: 'Your first 3 videos are free, with access to the Lumeora AI suite',
      },
      {
        label: 'Paid pricing',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Credits per video: 100 credits (about $1 to $1.50) for an 8 second UGC video, 150 for 16 seconds, 200 for 24 seconds, 80 to 100 for a product video. Its site says the rate per credit depends on your subscription tier and does not list tier prices (checked December 2026)',
      },
      {
        label: 'Video length',
        adrender: 'Up to 30 seconds on Standard, up to 45 seconds on Pro quality in Saver mode, matched to the reference aspect ratio',
        competitor: 'UGC videos of 8, 16 or 24 seconds (16 and 24 on Pro), product videos of 8 seconds, fashion videos of 27 to 30 seconds in a legacy mode it calls basic quality',
      },
      {
        label: 'Image ads',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'A product photo generator for white backgrounds, lifestyle mockups and social ad images',
      },
      {
        label: 'Sizes',
        adrender: '11 image ad sizes, and video matched to the aspect ratio of the ad you remake',
        competitor: 'Square 1:1, landscape 16:9 and portrait 9:16',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'No brand scan listed on its site. You start from your product images',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'AI voice-over in UGC and fashion videos. No ad copy writer listed',
      },
      {
        label: 'Characters',
        adrender: 'Make your own characters and avatars in Playground, keep them in your Assets library and reuse them across image and video campaigns',
        competitor: 'AI presenters in UGC scenes and AI model styling in Fashion Mode',
      },
      {
        label: 'Shopify',
        adrender: 'Shopify sync on every plan, including Free, or the optional Shopify app',
        competitor: 'Guides for Shopify, Amazon and Etsy product videos. No store sync listed',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'Quick product, fashion and UGC-style clips from a product photo, paid per video',
      },
    ],
    cards: [
      {
        title: 'A proven ad, not just a nice clip.',
        body: 'ReelSell turns a product photo into a short clip in a style or scene you pick. AdRender starts from ads that are already running in your niche, so you press Use on a format that is out in the market and AdRender remakes it with your brand and product, as an image ad in several sizes or a video up to 45 seconds on Pro quality in Saver mode.',
      },
      {
        title: 'Copy, brand and catalog done for you.',
        body: 'Scan your website once and AdRender pulls in your logo, colors, voice, audience and products, then writes hooks, headlines and calls to action for each product with a score and a safety check. Shopify sync works on every plan, and the Free plan gives you 12 tokens every month with no card.',
      },
      {
        title: 'When ReelSell fits better.',
        body: 'If you only need a few short product or fashion clips and like paying per video, ReelSell is easy to try with 3 free videos, and it comes with the wider Lumeora AI suite. Do not confuse it with SellReel, a different tool. ReelSell facts on this page come from the ReelSell website, checked December 2026.',
      },
    ],
  },
  {
    slug: 'motion',
    competitor: 'Motion (Runneth)',
    competitorUrl: 'https://motionapp.com',
    subheadline: 'Finished image and video ads for your brand from $19 a month, without a sales call.',
    documentTitle: 'AdRender vs Motion (Runneth): AI Ad Creative Comparison',
    metaDescription:
      'AdRender vs Motion (Runneth): ready ads from 100M+ running ads, or creative strategy and analytics for ad teams. Plans and prices, December 2026.',
    review: true,
    batch: 9,
    order: 2,
    rows: [
      {
        label: 'What it is',
        adrender: 'An AI ad maker that remakes real running ads with your brand and product, image and video',
        competitor: 'Creative analytics for paid social, now led by Runneth, an AI marketing teammate for research, briefs, ads, launching and reporting',
      },
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'An inspiration library of 31M+ ads and 25,000 creators, plus your own ad account data',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens every month, no card needed, no watermark',
        competitor: 'Community plan listed as free forever but coming soon, with a waitlist. A free trial with no card needed',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299. Buy online',
        competitor: 'Professional and Enterprise on quoted prices, talk to sales. Until late November 2026 its Starter plan was $999 a month for up to $50k of ad spend (checked December 2026)',
      },
      {
        label: 'Making ads',
        adrender: 'Image ads in several of 11 sizes and video ads up to 45 seconds on Pro quality in Saver mode, from one cockpit',
        competitor: 'Runneth makes static ads, edits videos and builds landing pages. Community gets a limited taste',
      },
      {
        label: 'Research and briefs',
        adrender: 'Track brands you like and their new ads land in a folder ready to remake. Copy written per product with scores and safety checks',
        competitor: 'Reads customer reviews and market ads, ranks angles and writes hooks and briefs',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'A shared team memory and brand rules that every ad is checked against before it ships',
      },
      {
        label: 'Launching and reporting',
        adrender: 'None. You download PNG, JPG or MP4 and upload them to your ad accounts',
        competitor: 'Names and launches ads, and reports what worked on Professional and Enterprise. Connects to Meta, TikTok, Google Ads, Shopify, Klaviyo, Slack and more',
      },
      {
        label: 'Characters',
        adrender: 'Make your own characters and avatars in Playground, keep them in your Assets library and reuse them across image and video campaigns',
        competitor: 'No character or avatar maker listed',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan',
        competitor: 'Unlimited seats on Professional and Enterprise, with a dedicated success manager',
      },
      {
        label: 'Best for',
        adrender: 'Stores, founders and small teams who want finished ads at volume for a fixed monthly price',
        competitor: 'Brand and agency teams with real ad spend who want an AI strategist that also launches and reports',
      },
    ],
    cards: [
      {
        title: 'Ads you can use today, not a sales call.',
        body: 'Motion now sells Professional and Enterprise plans through its sales team, and its free Community plan is still on a waitlist. AdRender has plans from $19 a month that you buy online, and a Free plan with 12 tokens every month and no card, so you can make your first image and video ads in minutes.',
      },
      {
        title: 'Start from what already runs.',
        body: 'AdRender lets you search 100M+ real ads that are already running, by niche and platform, press Use and remake them with your brand and product. Scan your website once and every product gets hooks, headlines and calls to action with scores and safety checks, in several of 11 image sizes or as video up to 45 seconds.',
      },
      {
        title: 'When Motion fits better.',
        body: 'If your team spends heavily on Meta and TikTok and wants creative analytics, briefs, launching and reports from one AI teammate, Motion and Runneth are built for that. Motion here is the creative analytics company at motionapp.com, not the calendar app of the same name or Motion Wave. Motion facts on this page come from its pricing page, homepage and help center, checked December 2026.',
      },
    ],
  },
  {
    slug: 'movoai',
    competitor: 'MOVO AI',
    competitorUrl: 'https://movoai.pro',
    subheadline: 'Start from an ad that already works, not from a blank chat with a video agent.',
    documentTitle: 'AdRender vs MOVO AI: AI Video Ad Generator Comparison',
    metaDescription:
      'AdRender vs MOVO AI: ads remade from 100M+ running ads, or video ads planned in chat with an AI agent. Free credits, plans and video costs. Checked December 2026.',
    review: true,
    batch: 9,
    order: 3,
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Templates such as Food Product Ads, Beauty Commercial, UGC Product Ads, UGC Unboxing and Fashion UGC Videos',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product',
        competitor: 'A rough idea, a script or reference assets. An AI video agent plans the story and generates scenes in chat',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens every month, no card needed, no watermark',
        competitor: '20 free credits for new users',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Starter is $19 a month with 500 credits, Pro $49 with 2,000, Max $119 with 5,000. Billed yearly: $204, $528 and $1,284 a year (checked December 2026)',
      },
      {
        label: 'Video cost',
        adrender: 'Tokens per render, shown before you render',
        competitor: 'Seedance 2.5 costs 150 credits per 10 seconds at 720p and 350 at 1080p. Starter is limited to lower resolutions',
      },
      {
        label: 'Video ads',
        adrender: 'Clone remakes a running video ad for your brand, Playground makes a new one from a prompt. Up to 45 seconds on Pro quality in Saver mode',
        competitor: 'Scenes generated with models such as Seedance 2.5, Seedance 2.0 and MiniMax H3, then assembled and refined in chat, scene by scene',
      },
      {
        label: 'Image ads',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Images from models such as GPT Image 2.5 and Nano Banana Pro. No list of ad sizes on its site',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Product photos and references you add to each project',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'An AI script generator and story planning by the agent',
      },
      {
        label: 'Characters',
        adrender: 'Make your own characters and avatars in Playground, keep them in your Assets library and reuse them across image and video campaigns',
        competitor: 'Keeps product and characters consistent across scenes using project context and references',
      },
      {
        label: 'Apps',
        adrender: 'Web app, with Shopify sync on every plan',
        competitor: 'Web and an iPhone app',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'Story-led video ads and brand films you shape in conversation, with access to many AI models',
      },
    ],
    cards: [
      {
        title: 'A format that already sells.',
        body: 'MOVO AI starts from your idea and an AI agent plans the story with you. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you pick a format the market is already paying for and AdRender remakes it with your brand and product.',
      },
      {
        title: 'Image and video from one scan.',
        body: 'Scan your website once and AdRender writes hooks, headlines and calls to action for every product with scores and safety checks. Render still ads in several of 11 sizes and video up to 45 seconds on Pro quality in Saver mode from the same cockpit, with a Free plan of 12 tokens every month and no card.',
      },
      {
        title: 'When MOVO AI fits better.',
        body: 'If you want to build a story-led video or brand film by talking to an AI agent, try many video and image models in one place, or create on your iPhone, MOVO AI is a good fit. MOVO AI facts on this page come from its AI Ads Generator page and pricing page, checked December 2026.',
      },
    ],
  },
]

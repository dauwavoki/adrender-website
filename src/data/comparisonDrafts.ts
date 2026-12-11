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
    slug: 'pixelcut',
    competitor: 'Pixelcut',
    competitorUrl: 'https://www.pixelcut.ai',
    subheadline: 'Start from 100M+ real ads that are already running, not from a product photo and a prompt.',
    documentTitle: 'AdRender vs Pixelcut: AI Ad Maker Comparison',
    metaDescription:
      'AdRender vs Pixelcut: 100M+ real running ads or a product photo and a prompt. Brand setup, ad copy, video, team seats and prices compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, searchable by niche and platform',
        competitor: 'Its ad creative generator starts from your product image and a prompt that describes the background, style and text',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A product photo, edited with tools such as background removal, upscaling and AI product photography',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'Free plan with limited background removal and upscaling, and exports without a watermark',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Pro is $8 a month billed yearly with 600 AI credits a month. Business is $24 a month billed yearly with 3,600 AI credits a month (checked December 2026)',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Custom AI personas you create once and reuse in video ads',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write the headline or call to action into your prompt and it is placed in the image',
      },
      {
        label: 'Many products at once',
        adrender: 'Shopify sync on every plan, including Free, and several templates rendered together',
        competitor: 'Batch editing, with 1,000 batch exports a month on Pro and 2,000 on Business',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, on every plan',
        competitor: 'AI actor and UGC-style talking-head videos, with video credits counted per 5 seconds',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan',
        competitor: '3 people on Pro and 10 on Business',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Fast product photo edits, cutouts and AI product shots',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a prompt.',
        body: 'Pixelcut asks you to describe the ad you want around your product photo. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so the layout, hook and structure come from an ad that is out in the market, remade with your logo, colors, products and copy.',
      },
      {
        title: 'Copy written for each product.',
        body: 'Scan your website once and every product gets hooks, headlines and calls to action, each with a performance score and a safety check. Pick from 11 ad sizes before you Render, see the token cost first, and download with no watermark on any plan.',
      },
      {
        title: 'When Pixelcut fits better.',
        body: "If the job is the product photo itself, such as quick cutouts, upscaling and AI product shots on your phone or the web, Pixelcut is a good fit, and its photos work well as references in AdRender. Pixelcut facts on this page come from Pixelcut's pricing page and website, checked December 2026.",
      },
    ],
    review: true,
    batch: 4,
    order: 7,
  },
  {
    slug: 'arcads',
    competitor: 'Arcads',
    competitorUrl: 'https://www.arcads.ai',
    subheadline: 'Start from 100M+ real ads that are already running, not from a script and an AI actor.',
    documentTitle: 'AdRender vs Arcads: AI Video Ad Maker Comparison',
    metaDescription:
      'AdRender vs Arcads: 100M+ real running ads or AI actors reading your script. Brand setup, video length, image ads, plans and team compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'A library of 1,000+ AI actors, filtered by age, gender, type and situation, plus ad presets',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'Your script, read by an AI actor you pick or create',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'No free plan. A 72-hour trial with 1,000 credits. A card is required, and the Starter plan starts after the trial unless you cancel',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Starter, Creator, Pro, Scale and Business, from 8,000 to 192,000 credits a month, plus Enterprise. Its help center says prices are shown in the app (checked December 2026)',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Its agent, Mark, reads your website and fills in a brand memory with products, voice and audience',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, on every plan',
        competitor: 'Talking actor videos up to 2 minutes, in 74 languages with accents',
      },
      {
        label: 'Image ads',
        adrender: '11 ad sizes, picked before you Render, from the same flow as video',
        competitor: 'Static ads and lifestyle images, with 100 free standard images per rolling 24 hours on paid plans',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write the script, with emotion tags for delivery, and a free AI Hook Generator tool',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan',
        competitor: 'Team seats from the Pro plan',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Scripted AI actor videos and translation into many languages',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a blank script.',
        body: 'Arcads starts from a script and an AI actor you cast. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you pick a UGC-style or product video that is out in the market and AdRender remakes it with your brand and product.',
      },
      {
        title: 'Image and video from one brand setup.',
        body: 'Scan your website once and your logo, colors, voice, audience and products fill in, with ad copy for each product. Render video up to 30 seconds and still ads in 11 sizes from the same cockpit, see the token cost before you Render, and download with no watermark on any plan.',
      },
      {
        title: 'When Arcads fits better.',
        body: "If you want a presenter reading your own script to camera, in many languages or for up to 2 minutes, Arcads is a good fit. Its help center also says its actors must not be presented as real customers, a rule worth keeping in any tool. Arcads facts on this page come from Arcads' website and help center, checked December 2026.",
      },
    ],
    review: true,
    batch: 4,
    order: 8,
  },
  {
    slug: 'pencil',
    competitor: 'Pencil',
    competitorUrl: 'https://trypencil.com',
    subheadline: 'Start from 100M+ real ads that are already running, not from a brief to a set of AI agents.',
    documentTitle: 'AdRender vs Pencil: AI Ad Maker Comparison',
    metaDescription:
      'AdRender vs Pencil: 100M+ real running ads or AI agents from a brief. Free plan, prices, sizes, video, scores and team compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, searchable by niche and platform',
        competitor: 'Pre-made agents and templates for text, images, video and ad creatives',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A brief to its AI agents, with a brand kit recommended as input',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'No free plan. You can make six ads free through a guided experience',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Core is $14 a month ($11 billed annually) with 50 generations. Growth is $55 a month ($44 annually) with 250. Pro is custom (checked December 2026)',
      },
      {
        label: 'Ad sizes',
        adrender: '11 ad sizes, picked before you Render',
        competitor: 'Auto Resize to 1:1, 9:16, 4:5, 16:9, 1.91:1 and custom, with each new format using 1 generation',
      },
      {
        label: 'Scores',
        adrender: 'Ad copy written per product, each line with a performance score and a safety check',
        competitor: 'Real-time insights and scores on every plan',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, on every plan',
        competitor: 'AI video generation listed on Core and up',
      },
      {
        label: 'Getting ads live',
        adrender: 'Download with no watermark on any plan and upload to any ad account',
        competitor: 'Launch and tracking on Facebook, Instagram, TikTok, YouTube, Google Display, DV360 and LinkedIn',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan, and unlimited brands on Scale',
        competitor: '1 workspace on Core, unlimited workspaces on Growth, unlimited users, brands and markets on Pro',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store, brand or agency',
        competitor: 'Brand teams that want generation, governance and ad launch in one platform',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a brief.',
        body: 'Pencil turns a brief into ads through its AI agents. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so the layout, hook and structure come from an ad that is out in the market in your niche, remade with your logo, colors, products and copy.',
      },
      {
        title: 'Your brand and products from one scan.',
        body: 'Type your website address and press Scan, or connect your Shopify store on any plan, including Free. Every product gets ad copy with scores and safety checks. Pick sizes and variations before you Render, see the token cost first, and run several renders at once.',
      },
      {
        title: 'When Pencil fits better.',
        body: "If your team wants to launch and track ads across many networks from the same platform, with access controls for many brands and markets, Pencil is a good fit. Pencil facts on this page come from Pencil's website and pricing page, checked December 2026.",
      },
    ],
    review: true,
    batch: 4,
    order: 9,
  },
]

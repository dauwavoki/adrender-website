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
    slug: 'topview',
    competitor: 'Topview',
    competitorUrl: 'https://www.topview.ai',
    subheadline: 'Start from 100M+ real ads that are already running, not from a product link and an AI avatar.',
    documentTitle: 'AdRender vs Topview: AI Video Ad Maker Comparison',
    metaDescription:
      'AdRender vs Topview: 100M+ real running ads or a product link and an AI avatar. Free plan, prices, video length, image ads and team compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: '1,000+ stock AI avatars, product avatar gestures and video styles such as ad, demo, tutorial, review and lifestyle',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A product link or image, an AI-written script and an avatar you pick or create',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'No free plan on its pricing page. Its Link to Video page mentions free credits to try',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Billed yearly: Plus $36 a month with 100 credits a month, Business $44 a month with 3,000 credits a year, Ultra $50 a month with 500 credits a month, Team $56 a seat a month. Enterprise is custom (checked December 2026)',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Product details imported from the link you paste, with a shared Brand Kit on team plans',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'AI-written scripts to pick from and edit, or your own script',
      },
      {
        label: 'Shopify',
        adrender: 'Shopify sync on every plan, including Free',
        competitor: 'Paste a Shopify, Amazon, Etsy or TikTok Shop product link',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, matched to its aspect ratio, on every plan',
        competitor: 'Avatar marketing videos, product avatars that hold your product, and many third-party video models',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan',
        competitor: 'Team plan priced per seat, with a shared asset library and co-editing',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Talking presenter and product-in-hand videos from a product link',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a blank avatar video.',
        body: 'Topview builds a video around an AI presenter and the details it pulls from your product link. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so the format, hook and pacing come from an ad that is out in the market, remade with your logo, colors, products and copy.',
      },
      {
        title: 'Image and video from one brand setup.',
        body: 'Scan your website once and every product gets ad copy with scores and safety checks. Render video up to 30 seconds and still ads in 11 sizes from the same cockpit, see the token cost before you Render, and download with no watermark on any plan.',
      },
      {
        title: 'When Topview fits better.',
        body: "If you want an AI presenter talking to camera or holding your product, with voice cloning and a wide choice of video models, Topview is a good fit. Topview facts on this page come from Topview's pricing page, guides and website, checked December 2026.",
      },
    ],
    review: true,
    batch: 5,
    order: 9,
  },
  {
    slug: 'zeely',
    competitor: 'Zeely',
    competitorUrl: 'https://zeely.ai',
    subheadline: 'Start from 100M+ real ads that are already running, not from a short list of formats and templates.',
    documentTitle: 'AdRender vs Zeely: AI Ad Maker Comparison',
    metaDescription:
      'AdRender vs Zeely: 100M+ real running ads or templates, AI avatars and Meta launch. Free plan, prices, video and Shopify compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, searchable by niche and platform',
        competitor: 'Edit-ready static templates and video reference formats such as Product showcase, Talking head and Fashion try-on',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A single product page link, analyzed into product details and market intelligence',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'No free plan or free trial. Paid trials of 2, 4 or 8 weeks for $19.95, $29.95 or $49.95 that renew unless cancelled',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Create is priced by credits (3,100 credits for $125 a month), Launch is $375 a month and Scale $995 a month, per its help center. Its price page also shows Starter, Plus and Growth offers from $29.95 a month (checked December 2026)',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website once: logo, colors, voice, audience and products',
        competitor: 'Product details, images and market intelligence added per product in Brand space',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'Hook and body scripts suggested from the product, which you can edit or regenerate',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, matched to its aspect ratio, on every plan',
        competitor: '9:16 video with AI avatars, up to 30 seconds depending on the model, priced in credits per second',
      },
      {
        label: 'Shopify',
        adrender: 'Shopify sync on every plan, including Free',
        competitor: 'Works alongside a Shopify store by pulling in product details and media from your links',
      },
      {
        label: 'Getting ads live',
        adrender: 'Download with no watermark on any plan and upload to any ad account',
        competitor: 'Meta campaigns launched from the app, with your own account or its partner account and a $25 daily minimum. TikTok by export',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store, brand or agency',
        competitor: 'Small businesses that want ads and a simple Meta campaign in one app',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a short list.',
        body: 'Zeely gives you edit-ready templates and a set of video formats to choose from. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you pick a layout and hook that is out in the market in your niche and AdRender remakes it with your brand and product.',
      },
      {
        title: 'A free plan and a price you can see.',
        body: 'Start on 12 tokens a month with no card and no trial that turns into a subscription. Paid plans run from $19 to $299 a month, the token cost shows before every render, failed renders return their tokens, and there is no watermark on any plan.',
      },
      {
        title: 'When Zeely fits better.',
        body: "If you want one app to make the ads and run a simple Facebook and Instagram campaign for you, with audience and budget set inside it, Zeely is a good fit. Zeely facts on this page come from Zeely's price page, help center and website, checked December 2026.",
      },
    ],
    review: true,
    batch: 5,
    order: 10,
  },
  {
    slug: 'heygen',
    competitor: 'HeyGen',
    competitorUrl: 'https://www.heygen.com',
    subheadline: 'Start from 100M+ real ads that are already running, not from an AI avatar and a script.',
    documentTitle: 'AdRender vs HeyGen: AI Video Ad Maker Comparison',
    metaDescription:
      'AdRender vs HeyGen: 100M+ real running ads or AI avatars reading your script. Free plan, watermark, prices, video length and team compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'More than 1,100 avatars across industries, age groups and styles, plus scene templates',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'An avatar and your script, or a product link or script for UGC-style ads with several hooks',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: '3 videos a month up to 1 minute each, watermarked',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Creator is $29 a month ($24 billed yearly) with 600 credits, Pro $49 a month with 1,000 credits, Business $149 a month plus $20 a seat. Enterprise through sales (checked December 2026)',
      },
      {
        label: 'Watermark',
        adrender: 'No watermarks on any plan, including Free',
        competitor: 'Watermark on Free, HeyGen branding removed from Creator up',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Custom avatars and voice clones, with a recorded consent video from the person shown',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write the script, or use Surprise Me for a random one, and its UGC tool generates hook variations',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, matched to its aspect ratio, on every plan',
        competitor: 'Avatar videos up to 30 minutes on Creator and Pro and 60 on Business, product placement videos under 180 seconds, 175+ languages',
      },
      {
        label: 'Shopify',
        adrender: 'Shopify sync on every plan, including Free',
        competitor: 'Upload a product image, or paste a product link in its UGC ad tool',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan',
        competitor: '1 seat on Free, Creator and Pro. Shared workspaces on Business, with extra seats at $20 a month',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Presenter videos, voice cloning and translation into many languages',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a blank script.',
        body: 'HeyGen starts from an avatar and a script you write. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you pick a UGC-style or product video that is out in the market and AdRender remakes it with your brand and product.',
      },
      {
        title: 'Free, with no watermark.',
        body: "AdRender's Free plan gives you 12 tokens every month with no card and no watermark on what you download. Scan your website once and every product gets ad copy with scores and safety checks, and you can render still ads in 11 sizes from the same cockpit as your video.",
      },
      {
        title: 'When HeyGen fits better.',
        body: "If you want a presenter reading your own script to camera, a digital twin of yourself, or one video in many languages, HeyGen is a good fit. Its help center asks for a recorded consent video before anyone's custom avatar is made, a rule worth keeping in any tool. HeyGen facts on this page come from HeyGen's pricing page, help center and website, checked December 2026.",
      },
    ],
    review: true,
    batch: 5,
    order: 11,
  },
]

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
      slug: 'claid',
      competitor: 'Claid',
      competitorUrl: 'https://claid.ai',
      subheadline: 'Finished ads from 100M+ real running ads, not only better product photos.',
      documentTitle: 'AdRender vs Claid: AI Ad Maker vs AI Product Photo Tool',
      metaDescription:
        'AdRender vs Claid: finished ads from 100M+ real running ads, or AI product photos. Free plan, prices, ad copy, sizes and video compared. Checked December 2026.',
      rows: [
        {
          label: 'Templates to start from',
          adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
          competitor: 'AI Backgrounds templates and your own reference images for product scenes, not ad layouts',
        },
        {
          label: 'Main output',
          adrender: 'Finished image and video ads with layout, headline and call to action',
          competitor: 'Product photos, fashion model images and short clips from a still',
        },
        {
          label: 'Free plan',
          adrender: '12 tokens every month, no card needed, no watermark',
          competitor: 'A free trial with 50 credits to use on any operation, plus 50 API credits',
        },
        {
          label: 'Paid plans',
          adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
          competitor: 'Essential is $15 a month with 500 credits and Pro $49 a month with 2,000 credits, per its help center. Business on custom pricing (checked December 2026)',
        },
        {
          label: 'Cost per image',
          adrender: 'Token cost shown before every render, failed renders refunded',
          competitor: 'AI Photoshoot uses 4 to 24 credits by quality, background removal 1 credit. Cost shown before you generate',
        },
        {
          label: 'Brand setup',
          adrender: 'Scanned from your website: logo, colors, voice, audience and products',
          competitor: 'Brand kits on Pro and Business',
        },
        {
          label: 'Ad copy',
          adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
          competitor: 'You write it. The Add Text tool places overlay text with preset styles',
        },
        {
          label: 'Sizes',
          adrender: '11 ad sizes covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
          competitor: 'AI Photoshoot ratios from 16:9 to 9:16, and Resize & Expand presets for Instagram, Amazon and Shopify',
        },
        {
          label: 'Video ads',
          adrender: 'Remade from a running video ad, up to 30 seconds, matched to its aspect ratio, on every plan',
          competitor: 'Image to Video makes 5 or 10 second clips from a still, on paid plans',
        },
        {
          label: 'Shopify',
          adrender: 'Shopify sync on every plan, including Free',
          competitor: 'Upload images, or connect through its API or Zapier',
        },
        {
          label: 'Best for',
          adrender: 'Finished image and video ads at volume for a store or brand',
          competitor: 'Clean, consistent product and fashion images at scale',
        },
      ],
      cards: [
        {
          title: 'A finished ad, not only a better photo.',
          body: 'Claid makes the product image: a clean cutout, a new scene, the right resolution. You still need a headline, an offer and a layout for each size. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, and renders the complete ad around your product.',
        },
        {
          title: 'Ad copy and sizes in one render.',
          body: "Scan your website once and every product gets hooks, headlines and calls to action with scores and safety checks. Pick from 11 ad sizes before you render, and get video from the same cockpit. The Free plan gives you 12 tokens every month with no card and no watermark.",
        },
        {
          title: 'When Claid fits better.',
          body: "If your main job is clean, consistent product or fashion images for a store or marketplace, in bulk or through an API, Claid is a good fit, and its photos work well as inputs for AdRender. Claid facts on this page come from Claid's pricing page, help center and website, checked December 2026.",
        },
      ],
      review: true,
      batch: 6,
      order: 8,
    },
  {
      slug: 'synthesia',
      competitor: 'Synthesia',
      competitorUrl: 'https://www.synthesia.io',
      subheadline: 'Start from 100M+ real ads that are already running, not from an AI presenter reading a script.',
      documentTitle: 'AdRender vs Synthesia: AI Video Ad Maker Comparison',
      metaDescription:
        'AdRender vs Synthesia: 100M+ real running ads or AI avatars reading a script. Paid ad rules, free plan, prices and downloads compared. Checked December 2026.',
      rows: [
        {
          label: 'Templates to start from',
          adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
          competitor: 'Video templates and a stock avatar library: 125+ avatars on Starter, 180+ on Pro, the full selection on Enterprise',
        },
        {
          label: 'Starting point',
          adrender: 'A real ad that is already running, remade in your brand',
          competitor: 'An avatar, your script and a canvas, for presenter, training and explainer videos',
        },
        {
          label: 'Free plan',
          adrender: '12 tokens a month, no card needed, no watermark, downloads included',
          competitor: 'Basic: 500 credits a month, 10 minutes of Studio video or dubbing, watermarked, no downloads',
        },
        {
          label: 'Paid plans',
          adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
          competitor: 'Starter is $19 a month ($14 billed yearly) with 1,250 credits, Pro $89 a month ($59 billed yearly) with 6,000 credits. Team and Enterprise on a separate tab (checked December 2026)',
        },
        {
          label: 'Watermark',
          adrender: 'No watermarks on any plan, including Free',
          competitor: 'Watermark on Basic, Synthesia logo removed from Starter up',
        },
        {
          label: 'People in paid ads',
          adrender: 'No avatar library. Add a reference image of a presenter you have the right to use',
          competitor: 'Its licence bars stock avatars in paid social ads without Synthesia\'s written consent. Personal avatars need the person\'s own live consent video',
        },
        {
          label: 'Brand setup',
          adrender: 'Scanned from your website: logo, colors, voice, audience and products',
          competitor: 'Custom fonts from Pro, brand kits on Team, personal avatars and voice clones (3 on Starter, 5 on Pro)',
        },
        {
          label: 'Ad copy',
          adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
          competitor: 'You write the script the avatar reads',
        },
        {
          label: 'Video ads',
          adrender: 'Remade from a running video ad, up to 30 seconds, matched to its aspect ratio, on every plan',
          competitor: 'Avatar videos in 16:9, 9:16, 1:1, 4:5 and 5:4, MP4 download at 1080p, dubbing in 70+ languages, burned-in or styled captions',
        },
        {
          label: 'Shopify',
          adrender: 'Shopify sync on every plan, including Free',
          competitor: 'Upload product images and media to the canvas',
        },
        {
          label: 'Team',
          adrender: 'Team workspaces on every paid plan',
          competitor: '1 editor on Starter and Pro, with 3 and 5 guests. Team plan for 1 to 5 members sharing one credit pool, Enterprise for 6 or more',
        },
        {
          label: 'Best for',
          adrender: 'Image and video ads at volume for a store or brand',
          competitor: 'Presenter, training and translated videos for companies',
        },
      ],
      cards: [
        {
          title: '100M+ real ads, not a blank script.',
          body: 'Synthesia starts from an avatar and a script you write. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you pick a UGC-style or product video that is out in the market and AdRender remakes it with your brand and product.',
        },
        {
          title: 'Made for paid ads, free to start.',
          body: "AdRender's Free plan gives you 12 tokens every month with no card, and you can download what you render with no watermark on any plan. Scan your website once and every product gets ad copy with scores and safety checks, and you can render still ads in 11 sizes from the same cockpit as your video.",
        },
        {
          title: 'When Synthesia fits better.',
          body: "If you need a presenter video for training, onboarding or an explainer, in many languages, Synthesia is a good fit. For paid social ads, its licence does not allow stock avatars without Synthesia's written consent, so plan on a personal avatar recorded with the person's own consent. Synthesia facts on this page come from Synthesia's pricing page, help center and acceptable use policy, checked December 2026.",
        },
      ],
      review: true,
      batch: 6,
      order: 9,
    },
  {
      slug: 'pomelli',
      competitor: 'Pomelli (by Google Labs)',
      competitorUrl: 'https://labs.google.com/pomelli/about',
      subheadline: 'Start from 100M+ real ads that are already running, not from a campaign idea built from your website.',
      documentTitle: 'AdRender vs Pomelli: AI Ad Maker Comparison',
      metaDescription:
        'AdRender vs Google Pomelli: 100M+ real running ads or on-brand campaigns from your Business DNA. Price, sizes, video, publishing and limits. Checked December 2026.',
      review: true,
      batch: 6,
      order: 10,
      rows: [
        {
          label: 'Templates to start from',
          adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
          competitor: 'Campaign ideas generated from your Business DNA, plus studio and lifestyle Photoshoot templates (up to 6 per shoot)',
        },
        {
          label: 'Starting point',
          adrender: 'A real ad that is already running, remade in your brand',
          competitor: 'Your website, a product from your Catalog and a campaign idea or prompt',
        },
        {
          label: 'Price',
          adrender: 'Free plan with 12 tokens a month and no card. Solo $19 a month, Growth $49, Pro $99, Scale $299',
          competitor: 'No charge as of December 2026, with several hundred image and video generations. Caps may change (checked December 2026)',
        },
        {
          label: 'Status',
          adrender: 'Paid product with a Free plan',
          competitor: 'Google Labs experiment, built with Google DeepMind. English only, ages 18 and over, in listed countries',
        },
        {
          label: 'Brand setup',
          adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
          competitor: 'Business DNA from your website, an optional Google Business Profile import, up to 20 uploaded files or a template',
        },
        {
          label: 'Ad copy',
          adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
          competitor: 'A campaign brief, then a header, description and call to action on each creative that you can edit',
        },
        {
          label: 'Product images',
          adrender: 'Starts from your real product photos inside a proven ad layout',
          competitor: 'Photoshoot turns a simple product photo into studio or lifestyle shots. Google warns AI can change colors, logos or textures',
        },
        {
          label: 'Video ads',
          adrender: 'Remade from a running video ad, up to 30 seconds, matched to its length and aspect ratio',
          competitor: 'Animate for 9:16 creatives, plus promo videos, highlight reels and motion images made from your photos and clips',
        },
        {
          label: 'Ad sizes',
          adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
          competitor: 'Resize per image. Instagram sharing takes 9:16, 4:5 or 1:1',
        },
        {
          label: 'Publishing',
          adrender: 'None. You download the ads and upload them to your ad accounts',
          competitor: 'Shares assets to Google Ads (does not launch campaigns) and posts to a professional Instagram account',
        },
        {
          label: 'Watermark',
          adrender: 'No watermarks on any plan, including Free',
          competitor: 'Optional watermark on exported images, set in Account Settings',
        },
        {
          label: 'Best for',
          adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
          competitor: 'Free, on-brand social posts, product shots and simple ads for a small business',
        },
      ],
      cards: [
        {
          title: '100M+ real ads, not a blank campaign idea.',
          body: 'Pomelli builds campaign ideas from your own website and prompts. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you pick a format that is out in the market and AdRender remakes it with your brand and product, in several of 11 sizes or as a video up to 30 seconds.',
        },
        {
          title: 'Copy that is checked before you spend.',
          body: 'Scan your website once and every product in AdRender gets hooks, headlines and calls to action, each with a performance score and a safety check. The Free plan gives you 12 tokens every month with no card and no watermark, and paid plans add brand tracking and team workspaces.',
        },
        {
          title: 'When Pomelli fits better.',
          body: 'If you want free, on-brand social posts and cleaner product photos for a small business, and you mostly post to Instagram or send assets to Google Ads, Pomelli is a good fit and costs nothing while it is a Google Labs experiment. Its features, limits and countries can change. Pomelli facts on this page come from Google\'s blog posts and the Pomelli help center, checked December 2026.',
        },
      ],
    },
]

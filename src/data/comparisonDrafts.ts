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
    slug: 'photoroom',
    competitor: 'Photoroom',
    competitorUrl: 'https://www.photoroom.com',
    subheadline: 'Start from 100M+ real ads that are already running, not from a product photo and a blank layout.',
    documentTitle: 'AdRender vs Photoroom: Ad Maker Comparison',
    metaDescription:
      'AdRender vs Photoroom: start from 100M+ real running ads or from product photo templates. Brand setup, sizes, video and plans compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, searchable by niche and platform',
        competitor: 'Templates for listings and social posts, such as Listing essentials and Social essentials, plus video ad templates by category',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'Your product photo, with the background removed and a template applied',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'Free to start. Free web exports go up to 2000 x 2000 pixels',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens',
        competitor: 'Pro, Max and Ultra. See their pricing page for current prices',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Brand Library, listed on the Pro, Max and Ultra plans',
      },
      {
        label: 'Many products at once',
        adrender: 'Shopify sync on every plan, including Free, and several templates rendered together',
        competitor: 'Batch mode applies one template to many images, on the Pro and Max plans',
      },
      {
        label: 'Ad sizes',
        adrender: '11 ad sizes, picked before you Render',
        competitor: 'Resize to a preset or custom size after you design, with an option to extend the background',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, on every plan',
        competitor: 'Video Ad Maker on Max and Ultra: 5, 8 or 10 seconds from up to 6 product photos',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Clean product photos and listing images',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a blank layout.',
        body: 'Photoroom starts from your product photo and a design template. AdRender starts from 100M+ real ads that are already running, so the layout, hook and structure come from an ad that is out in the market in your niche, remade with your logo, colors, products and copy.',
      },
      {
        title: 'Your brand from one scan.',
        body: 'Type your website address and press Scan. AdRender fills in your logo, colors, voice, audience and products, writes ad copy for each product, and applies it all when you pick the brand. You pick from 11 ad sizes before you Render, and ads download with no watermark on any plan.',
      },
      {
        title: 'When Photoroom fits better.',
        body: 'If the job is the product photo itself, such as clean cutouts, new backgrounds and matching listing images across a catalog, Photoroom is a good fit, and its photos work well as references in AdRender. Photoroom facts on this page come from Photoroom\'s help center and website, checked December 2026.',
      },
    ],
    review: true,
    batch: 3,
    order: 11,
  },
  {
    slug: 'picsart',
    competitor: 'Picsart',
    competitorUrl: 'https://picsart.com',
    subheadline: 'Start from 100M+ real ads that are already running, not from a design template you style by hand.',
    documentTitle: 'AdRender vs Picsart: Ad Maker Comparison',
    metaDescription:
      'AdRender vs Picsart for social ads: 100M+ real running ads or design templates you edit. Brand setup, sizes, video and plans compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, searchable by niche and platform',
        competitor: 'Customizable social media ad templates, with thousands of premium templates on the Pro and Ultra plans',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A design template or blank canvas you edit in the editor',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'Free to make social media ads. Some content and tools need a subscription',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens',
        competitor: 'Pro and Ultra. See their plans page for current prices',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Brand kit with logos, colors and fonts, with an optional website scan. 3+ brand kits on Pro, 10+ on Ultra',
      },
      {
        label: 'Many products at once',
        adrender: 'Shopify sync on every plan, including Free, and several templates rendered together',
        competitor: 'Bulk edit up to 50 images on Pro and up to 100 on Ultra',
      },
      {
        label: 'Ad sizes',
        adrender: '11 ad sizes, picked before you Render',
        competitor: 'Resize a design to a preset or custom size after you make it',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, on every plan',
        competitor: 'Animate ads and templates, with a royalty-free stock video library',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Hands-on photo and design editing for social posts',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not design templates.',
        body: 'Picsart gives you ad templates to style by hand. AdRender gives you 100M+ real ads that are already running, searchable by niche and platform, so you start from an ad that is out in the market and AdRender remakes it with your logo, colors, products and copy.',
      },
      {
        title: 'Your brand from one scan.',
        body: 'Type your website address and press Scan. AdRender fills in your logo, colors, voice, audience and products, with ad copy for each product. Pick the brand in the cockpit, choose sizes and variations, and press Render. Ads download with no watermark on any plan.',
      },
      {
        title: 'When Picsart fits better.',
        body: 'If you like editing every detail yourself, with photo effects, cutouts and design tools in one place, Picsart is a good fit. Picsart facts on this page come from Picsart\'s website and blog, checked December 2026.',
      },
    ],
    review: true,
    batch: 3,
    order: 12,
  },
  {
    slug: 'vistacreate',
    competitor: 'VistaCreate',
    competitorUrl: 'https://create.vista.com',
    subheadline: 'Start from 100M+ real ads that are already running, not from a design template you fill in.',
    documentTitle: 'AdRender vs VistaCreate: Ad Maker Comparison',
    metaDescription:
      'AdRender vs VistaCreate for Facebook ads: 100M+ real running ads or 200K+ design templates. Brand setup, sizes, video and plans. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, searchable by niche and platform',
        competitor: '200K+ design templates. Their plans page lists 100K on the free Starter plan and 200K+ on Pro',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A ready-made layout or blank template you customize',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'Starter plan at $0, no credit card needed',
      },
      {
        label: 'Paid plan',
        adrender: 'Solo is $19 a month with 150 tokens',
        competitor: 'Pro, with a 14-day free trial. See their plans page for current prices',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Brand Kit with your logo, fonts and colors: 1 on Starter, unlimited on Pro',
      },
      {
        label: 'Ad sizes',
        adrender: '11 ad sizes, picked before you Render',
        competitor: 'A 1200 x 628 Facebook ad format among 85+ design formats, plus a Resize tool',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, on every plan',
        competitor: 'Video ad templates and animations, downloaded as MP4 or GIF',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Social, ad and print designs for small businesses',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not design templates.',
        body: 'VistaCreate gives you design templates to fill in. AdRender gives you 100M+ real ads that are already running, searchable by niche and platform, so you start from an ad that is out in the market in your niche, and AdRender remakes it with your logo, colors, products and copy.',
      },
      {
        title: 'Sizes before, not after.',
        body: 'Scan your website once and AdRender fills in your brand. Then pick from 11 ad sizes and the number of variations before you Render, so there is nothing to resize afterwards. Ads download with no watermark on any plan, including Free.',
      },
      {
        title: 'When VistaCreate fits better.',
        body: 'If you want one place for social posts, print pieces and ads, with a large stock library behind the templates, VistaCreate is a good fit. VistaCreate facts on this page come from VistaCreate\'s website and blog, checked December 2026.',
      },
    ],
    review: true,
    batch: 3,
    order: 13,
  },
  {
    // Pyksel alternative, Batch 3 #31. Previews at /vs-pyksel-alternative while in review.
    // On approval it replaces the 'pyksel' entry in comparisons.tsx and goes live at /vs-pyksel
    // (keep slug 'pyksel' there, drop review, batch and order, then run the noindex sync).
    slug: 'pyksel-alternative',
    competitor: 'Pyksel',
    competitorUrl: 'https://www.pyksel.ai',
    subheadline: 'Pyksel shut down on 30 September 2026. Start your next ad from 100M+ real ads that are already running.',
    documentTitle: 'Pyksel Alternative: AdRender After the Pyksel Shutdown',
    metaDescription:
      'Pyksel shut down on 30 September 2026. AdRender is a Pyksel alternative for ads: start from 100M+ real running ads, free plan included. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, searchable by niche and platform',
        competitor: 'None. Pyksel shut down on 30 September 2026',
      },
      {
        label: 'Status',
        adrender: 'Open, with a free plan',
        competitor: 'Closed. Signing in, generating and downloading are no longer available (checked December 2026)',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'None, the app is closed',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens',
        competitor: 'None, the app is closed',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Was built around character training and creator content tools',
      },
      {
        label: 'Shopify',
        adrender: 'Shopify sync on every plan, including Free',
        competitor: 'No Shopify sync',
      },
      {
        label: 'Ad sizes',
        adrender: '11 ad sizes, picked before you Render',
        competitor: 'No longer available',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds, on every plan',
        competitor: 'No longer available',
      },
    ],
    cards: [
      {
        title: 'Pyksel is closed.',
        body: 'Pyksel\'s website says it shut down on 30 September 2026, and that signing in, generating and downloading are no longer available. The closing page says nothing about exporting earlier work, so if you made ads there, you need a new place to make them.',
      },
      {
        title: 'Start from 100M+ real ads.',
        body: 'AdRender starts from 100M+ real ads that are already running, searchable by niche and platform. Pick one, and AdRender remakes it with your logo, colors, products and copy, in each of the 11 ad sizes you choose.',
      },
      {
        title: 'Set up in one step.',
        body: 'Scan your website once and AdRender fills in your brand. Shopify stores sync their products on every plan, including Free, and the free plan gives you 12 tokens a month with no card needed. Pyksel facts on this page come from Pyksel\'s website, checked December 2026.',
      },
    ],
    review: true,
    batch: 3,
    order: 31,
  },
]

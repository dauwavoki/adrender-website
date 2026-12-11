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
    slug: 'adobe-express',
    competitor: 'Adobe Express',
    competitorUrl: 'https://www.adobe.com/express/',
    subheadline: 'Start from ads that already run in your niche, not from a blank template.',
    documentTitle: 'AdRender vs Adobe Express: Ad Maker Comparison',
    metaDescription:
      'Compare AdRender and Adobe Express for making ads: templates or real running ads, brand setup, ad sizes, video and plans. Checked December 2026.',
    review: true,
    batch: 2,
    order: 23,
    rows: [
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A design template you edit by hand',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed',
        competitor: 'Free plan with 100,000+ static and video templates and 5GB of storage',
      },
      {
        label: 'Paid plan',
        adrender: 'Solo is $19 a month with 150 tokens',
        competitor: 'Premium adds premium templates and brand kits. Adobe lists prices on its plans page',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Brand kit you build in the Brands panel, a Premium feature',
      },
      {
        label: 'Ad sizes',
        adrender: '11 ad sizes, picked before you Render',
        competitor: 'Resize after you design, with Duplicate & Resize',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 30 seconds',
        competitor: 'Video templates and standard video editing tools',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand',
        competitor: 'Hands-on design inside Adobe tools',
      },
    ],
    cards: [
      {
        title: 'Remake what already runs.',
        body: 'Adobe Express starts from a design template. AdRender starts from an ad that is already running in your niche, searched from 100M+ real ads, and remakes it with your logo, colors, products and copy.',
      },
      {
        title: 'Your brand from one scan.',
        body: 'Type your website address and press Scan. AdRender fills in your logo, colors, voice, audience and products, so you check a profile instead of building a brand kit by hand.',
      },
      {
        title: 'Sizes before, not after.',
        body: 'You pick from 11 ad sizes and the number of variations before you Render, so there is nothing to resize afterwards. Ads download with no watermark on any plan, including Free.',
      },
      {
        title: 'When Adobe Express fits better.',
        body: 'If you want to place every element by hand, or your team already works in Adobe tools, Adobe Express is a good fit. Adobe facts on this page come from Adobe help pages, checked December 2026.',
      },
    ],
  },
]

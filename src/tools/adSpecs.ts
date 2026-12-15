/**
 * Shared ad specs for the free tools (/tools/*). Every figure comes from the platform's own ads help or
 * developer docs, as already checked for the published guides (December 2026). When a guide's figure
 * changes, change it here too.
 */

export const SPECS_CHECKED = 'December 2026'

export type Platform =
  | 'Facebook and Instagram'
  | 'TikTok'
  | 'YouTube'
  | 'Pinterest'
  | 'Google'
  | 'LinkedIn'
  | 'X'
  | 'Snapchat'
  | 'Reddit'
  | 'Amazon'

export const PLATFORMS: Platform[] = [
  'Facebook and Instagram',
  'TikTok',
  'YouTube',
  'Pinterest',
  'Google',
  'LinkedIn',
  'X',
  'Snapchat',
  'Reddit',
  'Amazon',
]

export type SizeKind = 'Image' | 'Video' | 'Banner'

export type AdSize = {
  platform: Platform
  placement: string
  kind: SizeKind
  width: number
  height: number
  /** Short note from the platform's docs: minimums, limits, safe zones. */
  note: string
  /** The published guide that covers this placement. */
  guide: string
}

export const AD_SIZES: AdSize[] = [
  // Meta
  { platform: 'Facebook and Instagram', placement: 'Facebook Feed image', kind: 'Image', width: 1440, height: 1800, note: 'Minimum 600 x 750. JPG or PNG, up to 30 MB', guide: '/guides/write-facebook-ad-copy' },
  { platform: 'Facebook and Instagram', placement: 'Instagram Feed image', kind: 'Image', width: 1440, height: 1800, note: 'Accepts shapes from 4:5 to 1.91:1', guide: '/guides/ad-sizes-cheat-sheet' },
  { platform: 'Facebook and Instagram', placement: 'Instagram and Facebook Stories', kind: 'Image', width: 1440, height: 2560, note: 'Keep the top 14%, bottom 35% and 6% per side clear', guide: '/guides/instagram-story-ad-9x16' },
  { platform: 'Facebook and Instagram', placement: 'Instagram and Facebook Reels', kind: 'Video', width: 1440, height: 2560, note: 'MP4 or MOV, up to 4 GB. Sound strongly recommended', guide: '/guides/instagram-reels-ad' },
  { platform: 'Facebook and Instagram', placement: 'Facebook carousel card', kind: 'Image', width: 1080, height: 1080, note: 'At least 1080 x 1080. 2 to 10 cards', guide: '/guides/facebook-carousel-ad' },
  { platform: 'Facebook and Instagram', placement: 'Facebook Marketplace', kind: 'Image', width: 1080, height: 1080, note: 'At least 1080 x 1080. JPG or PNG, up to 30 MB', guide: '/guides/facebook-marketplace-ad' },

  // TikTok
  { platform: 'TikTok', placement: 'In-Feed video, vertical (recommended)', kind: 'Video', width: 540, height: 960, note: 'Minimum size. Up to 500 MB, up to 10 minutes', guide: '/guides/tiktok-video-ad' },
  { platform: 'TikTok', placement: 'In-Feed video, horizontal', kind: 'Video', width: 960, height: 540, note: 'Minimum size', guide: '/guides/tiktok-video-ad' },
  { platform: 'TikTok', placement: 'In-Feed video, square', kind: 'Video', width: 640, height: 640, note: 'Minimum size', guide: '/guides/tiktok-video-ad' },
  { platform: 'TikTok', placement: 'Carousel image, vertical', kind: 'Image', width: 720, height: 1280, note: 'Recommended size', guide: '/guides/tiktok-carousel-ad' },
  { platform: 'TikTok', placement: 'Carousel image, horizontal', kind: 'Image', width: 1200, height: 628, note: 'Recommended size', guide: '/guides/tiktok-carousel-ad' },

  // YouTube
  { platform: 'YouTube', placement: 'Shorts ad', kind: 'Video', width: 1080, height: 1920, note: 'Only the first 60 seconds play in the Shorts feed', guide: '/guides/youtube-shorts-ad' },
  { platform: 'YouTube', placement: 'In-stream and in-feed video, horizontal', kind: 'Video', width: 1920, height: 1080, note: 'The most common shape for in-stream ads', guide: '/guides/youtube-in-stream-ad' },
  { platform: 'YouTube', placement: 'In-feed video, square', kind: 'Video', width: 1080, height: 1080, note: 'Shown in feeds and search results', guide: '/guides/youtube-in-feed-video-ad' },
  { platform: 'YouTube', placement: 'Video thumbnail', kind: 'Image', width: 1280, height: 720, note: 'JPG, GIF or PNG, under 2 MB', guide: '/guides/youtube-in-feed-video-ad' },

  // Pinterest
  { platform: 'Pinterest', placement: 'Standard Pin image', kind: 'Image', width: 1000, height: 1500, note: 'PNG or JPEG. Taller Pins may be cut off', guide: '/guides/pinterest-ad' },

  // Google
  { platform: 'Google', placement: 'Responsive display, landscape', kind: 'Image', width: 1200, height: 628, note: 'Minimum 600 x 314. Up to 5120 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Responsive display, square', kind: 'Image', width: 1200, height: 1200, note: 'Minimum 300 x 300', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Performance Max, vertical', kind: 'Image', width: 960, height: 1200, note: 'Optional 4:5. Minimum 480 x 600', guide: '/guides/google-performance-max-image-assets' },
  { platform: 'Google', placement: 'Logo, landscape', kind: 'Image', width: 1200, height: 300, note: 'Minimum 512 x 128', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Medium rectangle', kind: 'Banner', width: 300, height: 250, note: 'Uploaded banners: GIF, JPG or PNG, up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Large rectangle', kind: 'Banner', width: 336, height: 280, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Leaderboard', kind: 'Banner', width: 728, height: 90, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Large leaderboard', kind: 'Banner', width: 970, height: 90, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Billboard', kind: 'Banner', width: 970, height: 250, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Wide skyscraper', kind: 'Banner', width: 160, height: 600, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Half page', kind: 'Banner', width: 300, height: 600, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Portrait', kind: 'Banner', width: 300, height: 1050, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Mobile banner', kind: 'Banner', width: 320, height: 50, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },
  { platform: 'Google', placement: 'Large mobile banner', kind: 'Banner', width: 320, height: 100, note: 'Up to 150 KB', guide: '/guides/google-display-ad-sizes' },

  // LinkedIn
  { platform: 'LinkedIn', placement: 'Single image, horizontal', kind: 'Image', width: 1200, height: 628, note: 'JPG, PNG or GIF, up to 5 MB', guide: '/guides/linkedin-single-image-ad' },
  { platform: 'LinkedIn', placement: 'Single image, square', kind: 'Image', width: 1200, height: 1200, note: 'JPG, PNG or GIF, up to 5 MB', guide: '/guides/linkedin-single-image-ad' },
  { platform: 'LinkedIn', placement: 'Single image, vertical', kind: 'Image', width: 720, height: 900, note: 'Shows on mobile only', guide: '/guides/linkedin-single-image-ad' },
  { platform: 'LinkedIn', placement: 'Carousel card', kind: 'Image', width: 1080, height: 1080, note: 'At least 1080 x 1080. JPG or PNG, up to 10 MB', guide: '/guides/linkedin-carousel-ad' },
  { platform: 'LinkedIn', placement: 'Video, vertical', kind: 'Video', width: 1080, height: 1920, note: 'MP4, 3 seconds to 30 minutes, up to 500 MB', guide: '/guides/linkedin-video-ad' },

  // X
  { platform: 'X', placement: 'Image with website button, wide', kind: 'Image', width: 800, height: 418, note: 'Recommended size. PNG or JPEG, up to 5 MB', guide: '/guides/x-image-ad' },
  { platform: 'X', placement: 'Image with website button, square', kind: 'Image', width: 800, height: 800, note: 'Recommended size', guide: '/guides/x-image-ad' },
  { platform: 'X', placement: 'Image, vertical', kind: 'Image', width: 1440, height: 1800, note: 'Plain image ads also accept 2:3 and 9:16', guide: '/guides/x-image-ad' },
  { platform: 'X', placement: 'Video, landscape', kind: 'Video', width: 1920, height: 1080, note: 'MP4 or MOV, up to 1 GB', guide: '/guides/x-video-ad' },

  // Snapchat
  { platform: 'Snapchat', placement: 'Single image or video', kind: 'Video', width: 1080, height: 1920, note: 'Full screen. 3 to 180 seconds', guide: '/guides/snapchat-ad' },

  // Reddit
  { platform: 'Reddit', placement: 'Image, every device', kind: 'Image', width: 1440, height: 1080, note: 'JPG, PNG or WEBP, up to 20 MB', guide: '/guides/reddit-ad' },
  { platform: 'Reddit', placement: 'Image, mobile', kind: 'Image', width: 1080, height: 1350, note: 'Mobile also takes 1:1 and 3:4', guide: '/guides/reddit-ad' },

  // Amazon
  { platform: 'Amazon', placement: 'Display ad custom image, square', kind: 'Image', width: 1200, height: 1200, note: 'No text, logos or prices on the image', guide: '/guides/amazon-sponsored-display-ad' },
  { platform: 'Amazon', placement: 'Display ad custom image, wide', kind: 'Image', width: 1200, height: 628, note: 'No text, logos or prices on the image', guide: '/guides/amazon-sponsored-display-ad' },
  { platform: 'Amazon', placement: 'Display ad custom image, tall', kind: 'Image', width: 900, height: 1600, note: 'No text, logos or prices on the image', guide: '/guides/amazon-sponsored-display-ad' },
  { platform: 'Amazon', placement: 'Sponsored Brands video', kind: 'Video', width: 1920, height: 1080, note: 'Also 1280 x 720 or 3840 x 2160', guide: '/guides/amazon-sponsored-brands-video-ad' },
]

/** The eleven sizes AdRender renders, from the app's size list. */
export const ADRENDER_SIZES: { name: string; width: number; height: number }[] = [
  { name: 'Square', width: 1080, height: 1080 },
  { name: 'Portrait', width: 1080, height: 1350 },
  { name: 'Story/Reel', width: 1080, height: 1920 },
  { name: 'Landscape', width: 1200, height: 675 },
  { name: 'Feed Banner', width: 1200, height: 628 },
  { name: 'Pinterest Pin', width: 1000, height: 1500 },
  { name: 'Medium Rectangle', width: 300, height: 250 },
  { name: 'Half Page', width: 300, height: 600 },
  { name: 'Leaderboard', width: 728, height: 90 },
  { name: 'Wide Skyscraper', width: 160, height: 600 },
  { name: 'Mobile Banner', width: 320, height: 50 },
]

/** Standard ratios people search for, widest first. */
export const STANDARD_RATIOS: { label: string; w: number; h: number; use: string }[] = [
  { label: '8:1', w: 8, h: 1, use: 'Leaderboard banners (728 x 90)' },
  { label: '4:1', w: 4, h: 1, use: 'Google landscape logo (1200 x 300)' },
  { label: '1.91:1', w: 1.91, h: 1, use: 'Google, LinkedIn and link ads (1200 x 628)' },
  { label: '16:9', w: 16, h: 9, use: 'Horizontal video, YouTube (1920 x 1080)' },
  { label: '4:3', w: 4, h: 3, use: 'Reddit, every device (1440 x 1080)' },
  { label: '6:5', w: 6, h: 5, use: 'Medium rectangle banner (300 x 250)' },
  { label: '1:1', w: 1, h: 1, use: 'Carousels, square feed posts (1080 x 1080)' },
  { label: '4:5', w: 4, h: 5, use: 'Facebook and Instagram feeds (1440 x 1800)' },
  { label: '3:4', w: 3, h: 4, use: 'Reddit mobile (1080 x 1440)' },
  { label: '2:3', w: 2, h: 3, use: 'Pinterest (1000 x 1500)' },
  { label: '1:2', w: 1, h: 2, use: 'Half page banner (300 x 600)' },
  { label: '9:16', w: 9, h: 16, use: 'Stories, Reels, TikTok, Shorts (1080 x 1920)' },
  { label: '1:4', w: 1, h: 4, use: 'Wide skyscraper banner (160 x 600 is close)' },
]

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a))
  let y = Math.abs(Math.round(b))
  while (y) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

/** Exact ratio, reduced: 1080 x 1350 gives "4:5". */
export function reducedRatio(width: number, height: number): string {
  const d = gcd(width, height)
  return `${Math.round(width / d)}:${Math.round(height / d)}`
}

/** Closest standard ratio label, the way platforms name it: 1200 x 628 is "1.91:1". */
export function nearestStandardRatio(width: number, height: number) {
  const value = width / height
  let best = STANDARD_RATIOS[0]
  let bestGap = Infinity
  for (const ratio of STANDARD_RATIOS) {
    const gap = Math.abs(Math.log(value / (ratio.w / ratio.h)))
    if (gap < bestGap) {
      best = ratio
      bestGap = gap
    }
  }
  return { ratio: best, offPercent: (Math.exp(bestGap) - 1) * 100 }
}

/** Same shape as one of AdRender's sizes, within 1 percent. */
export function matchingAdRenderSize(width: number, height: number) {
  const value = width / height
  return ADRENDER_SIZES.find((size) => Math.abs(value / (size.width / size.height) - 1) <= 0.01)
}

export function formatSize(width: number, height: number): string {
  return `${width} x ${height}`
}

// ---------------------------------------------------------------------------
// Character limits

export type TextField = {
  field: string
  /** Hard limit, if the platform sets one. */
  max?: number
  /** The length the platform suggests, or where text gets cut off. */
  suggested?: number
  note: string
}

export type CopyPlacement = {
  id: string
  platform: Platform
  placement: string
  /** Google counts double-width characters (Chinese, Japanese, Korean) as two. */
  doubleWidth?: boolean
  fields: TextField[]
  guide: string
}

export const COPY_PLACEMENTS: CopyPlacement[] = [
  {
    id: 'facebook-feed',
    platform: 'Facebook and Instagram',
    placement: 'Facebook Feed, image or video',
    guide: '/guides/write-facebook-ad-copy',
    fields: [
      { field: 'Primary text', suggested: 125, note: 'Meta suggests 50 to 150. Longer text is cut with See more' },
      { field: 'Headline', suggested: 27, note: 'Suggested length' },
    ],
  },
  {
    id: 'instagram-feed',
    platform: 'Facebook and Instagram',
    placement: 'Instagram Feed',
    guide: '/guides/write-facebook-ad-copy',
    fields: [
      { field: 'Primary text', suggested: 125, note: 'Cut with More after about 125' },
      { field: 'Headline', suggested: 40, note: 'Suggested length' },
    ],
  },
  {
    id: 'meta-stories',
    platform: 'Facebook and Instagram',
    placement: 'Instagram and Facebook Stories',
    guide: '/guides/instagram-story-ad-9x16',
    fields: [
      { field: 'Primary text', suggested: 125, note: 'Suggested length' },
      { field: 'Headline', suggested: 40, note: 'Suggested length' },
    ],
  },
  {
    id: 'meta-reels',
    platform: 'Facebook and Instagram',
    placement: 'Instagram Reels',
    guide: '/guides/instagram-reels-ad',
    fields: [{ field: 'Primary text', suggested: 44, note: 'The caption sits over the video' }],
  },
  {
    id: 'facebook-reels',
    platform: 'Facebook and Instagram',
    placement: 'Facebook Reels',
    guide: '/guides/facebook-reels-ad',
    fields: [
      { field: 'Primary text', suggested: 40, note: 'Longer text is cut off over the video' },
      { field: 'Headline', suggested: 55, note: 'Suggested length' },
    ],
  },
  {
    id: 'facebook-carousel',
    platform: 'Facebook and Instagram',
    placement: 'Facebook carousel',
    guide: '/guides/facebook-carousel-ad',
    fields: [
      { field: 'Primary text', suggested: 80, note: 'Shared by every card' },
      { field: 'Card headline', suggested: 20, note: 'Per card' },
      { field: 'Card description', suggested: 18, note: 'Per card' },
    ],
  },
  {
    id: 'google-search',
    platform: 'Google',
    placement: 'Google responsive search ad',
    doubleWidth: true,
    guide: '/guides/google-responsive-search-ad-headlines',
    fields: [
      { field: 'Headline', max: 30, note: '3 to 15 headlines' },
      { field: 'Description', max: 90, note: '2 to 4 descriptions' },
      { field: 'Display path', max: 15, note: 'Two fields of 15 each' },
    ],
  },
  {
    id: 'google-pmax',
    platform: 'Google',
    placement: 'Performance Max and responsive display',
    doubleWidth: true,
    guide: '/guides/google-performance-max-image-assets',
    fields: [
      { field: 'Headline', max: 30, note: 'At least one of 15 or fewer for Performance Max' },
      { field: 'Long headline', max: 90, note: '1 to 5' },
      { field: 'Description', max: 90, note: '2 to 5' },
      { field: 'Business name', max: 25, note: 'One' },
    ],
  },
  {
    id: 'google-demand-gen',
    platform: 'Google',
    placement: 'Demand Gen',
    doubleWidth: true,
    guide: '/guides/google-demand-gen-ad',
    fields: [
      { field: 'Headline', max: 40, suggested: 30, note: 'Keep one at 30 or fewer so the ad can serve on Display' },
      { field: 'Description', max: 90, note: 'Up to five' },
      { field: 'Business name', max: 25, note: 'One' },
    ],
  },
  {
    id: 'google-shopping',
    platform: 'Google',
    placement: 'Google Shopping product title',
    guide: '/guides/product-titles-for-google-shopping',
    fields: [{ field: 'Product title', max: 150, suggested: 70, note: 'Shoppers usually notice only the first 70' }],
  },
  {
    id: 'youtube-in-feed',
    platform: 'YouTube',
    placement: 'YouTube in-feed video',
    guide: '/guides/youtube-in-feed-video-ad',
    fields: [
      { field: 'Headline', max: 100, suggested: 25, note: 'May be shortened after about 25 on some devices' },
      { field: 'Description', suggested: 70, note: 'Two lines of 35' },
    ],
  },
  {
    id: 'youtube-bumper',
    platform: 'YouTube',
    placement: 'YouTube bumper and non-skippable',
    guide: '/guides/youtube-bumper-ad',
    fields: [{ field: 'Headline', max: 15, note: '10 if you add a call to action' }],
  },
  {
    id: 'tiktok-in-feed',
    platform: 'TikTok',
    placement: 'TikTok In-Feed',
    guide: '/guides/tiktok-video-ad',
    fields: [
      { field: 'Display name', max: 20, note: '10 in Chinese, Japanese or Korean' },
      { field: 'Ad text', note: 'TikTok lists no figure. No links, @ mentions or hashtags' },
    ],
  },
  {
    id: 'linkedin-single-image',
    platform: 'LinkedIn',
    placement: 'LinkedIn single image',
    guide: '/guides/linkedin-single-image-ad',
    fields: [
      { field: 'Introductory text', suggested: 150, note: 'Longer text gets a See more link' },
      { field: 'Headline', max: 70, note: 'Up to 70' },
      { field: 'Description', max: 70, note: 'LinkedIn Audience Network only' },
    ],
  },
  {
    id: 'linkedin-video',
    platform: 'LinkedIn',
    placement: 'LinkedIn video',
    guide: '/guides/linkedin-video-ad',
    fields: [
      { field: 'Introductory text', max: 600, suggested: 150, note: '150 recommended' },
      { field: 'Headline', max: 200, suggested: 70, note: '70 recommended' },
    ],
  },
  {
    id: 'linkedin-carousel',
    platform: 'LinkedIn',
    placement: 'LinkedIn carousel',
    guide: '/guides/linkedin-carousel-ad',
    fields: [
      { field: 'Introductory text', max: 255, note: 'Shared by every card' },
      { field: 'Card headline', max: 45, note: 'Per card' },
    ],
  },
  {
    id: 'pinterest',
    platform: 'Pinterest',
    placement: 'Pinterest Pin',
    guide: '/guides/pinterest-ad',
    fields: [
      { field: 'Title', max: 100, suggested: 40, note: 'About the first 40 show in the feed' },
      { field: 'Description', max: 800, note: 'Not shown in the home or search feed' },
    ],
  },
  {
    id: 'x-image',
    platform: 'X',
    placement: 'X image or video ad',
    guide: '/guides/x-image-ad',
    fields: [
      { field: 'Post copy', max: 280, suggested: 100, note: 'Each link uses 23. X says 50 to 100 performs best' },
      { field: 'Website headline', max: 70, suggested: 50, note: 'About 50 avoids truncation' },
    ],
  },
  {
    id: 'snapchat',
    platform: 'Snapchat',
    placement: 'Snapchat single image or video',
    guide: '/guides/snapchat-ad',
    fields: [
      { field: 'Brand name', max: 25, note: 'Spaces count' },
      { field: 'Headline', max: 34, note: 'Spaces count' },
    ],
  },
  {
    id: 'reddit',
    platform: 'Reddit',
    placement: 'Reddit image or video',
    guide: '/guides/reddit-ad',
    fields: [{ field: 'Headline', max: 300, suggested: 80, note: '100 or fewer recommended, 80 to avoid truncation' }],
  },
  {
    id: 'amazon-display',
    platform: 'Amazon',
    placement: 'Amazon display ad',
    guide: '/guides/amazon-sponsored-display-ad',
    fields: [{ field: 'Headline', max: 50, note: 'Up to 50' }],
  },
]

/** Double-width scripts (Chinese, Japanese, Korean), which Google counts as two characters. */
const DOUBLE_WIDTH = /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/u

/** Characters as people see them: an emoji or an accented letter counts once. */
export function countCharacters(text: string, doubleWidth = false): number {
  let count = 0
  const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter() : undefined
  const parts = segmenter ? Array.from(segmenter.segment(text), (s) => s.segment) : Array.from(text)
  for (const part of parts) count += doubleWidth && DOUBLE_WIDTH.test(part) ? 2 : 1
  return count
}

/** The shape the way people write it: 1200 x 628 is "1.91:1", 970 x 90 is "10.78:1". */
export function shapeLabel(width: number, height: number): string {
  const { ratio, offPercent } = nearestStandardRatio(width, height)
  if (offPercent < 1.5) return ratio.label
  const reduced = reducedRatio(width, height)
  const [a, b] = reduced.split(':').map(Number)
  if (a <= 20 && b <= 20) return reduced
  return width >= height
    ? `${(width / height).toFixed(2).replace(/\.?0+$/, '')}:1`
    : `1:${(height / width).toFixed(2).replace(/\.?0+$/, '')}`
}

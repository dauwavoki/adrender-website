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
    slug: 'capcut',
    competitor: 'CapCut',
    competitorUrl: 'https://www.capcut.com',
    subheadline: 'Finished image and video ads from real running ads, without footage or a timeline to edit.',
    documentTitle: 'AdRender vs CapCut: AI Ad Maker vs Video Editor Comparison',
    metaDescription:
      'AdRender vs CapCut: finished ads from 100M+ real running ads, or a video editor for your own footage. Free plans, Pro price, watermarks. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Free video templates, plus premium templates on Pro, that you fill with your own clips and photos',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product. No footage needed',
        competitor: 'Your own clips, photos and music on an editing timeline',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: 'Free templates and basic editing tools. Projects with Pro-badged templates, effects, fonts, music or certain AI tools need Pro to export',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Pro is $19.99 a month with 1,200 AI credits and 1 TB of storage, Ultra $79 a month, Team $12.49 a month per seat. CapCut also gives Pro as $179.99 a year. Prices vary by region and device (checked December 2026)',
      },
      {
        label: 'Watermark',
        adrender: 'No watermarks on any plan, including Free',
        competitor: 'Certain templates, effects and stock elements add a watermark on the free version, and template videos can end with a CapCut watermark',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Brand kit on the Team plan. Otherwise you add your logo, fonts and colors in each project',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write it. TikTok\'s help center lists an Ad Script tool in CapCut on the web, for US users only',
      },
      {
        label: 'Product images',
        adrender: 'Your real product photos, pulled from your website or Shopify catalog on every plan, inside a proven ad layout',
        competitor: 'You upload your media. Product-link videos sit in Pippit (formerly known as CapCut Commerce Pro), a separate product with its own plans',
      },
      {
        label: 'Video ads',
        adrender: 'Clone remakes a running video ad for your brand, Playground makes one from your prompt. Up to 45 seconds on Pro quality in Saver mode, matched to the reference video\'s aspect ratio',
        competitor: 'Full manual editing: cuts, speed, transitions, Auto Captions and music, with 9:16, 1:1 and 16:9 ratios',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'One ratio per project. Make a new version for each placement',
      },
      {
        label: 'Publishing',
        adrender: 'None. You download PNG, JPG or MP4 files and upload them to your ad accounts',
        competitor: 'CapCut on the web can upload straight to TikTok Ads Manager. From the desktop app you save the file and upload it',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store, brand or agency, without a shoot',
        competitor: 'Hand edits of filmed footage, for organic posts and video ads',
      },
    ],
    cards: [
      {
        title: 'A finished ad, without a shoot.',
        body: 'CapCut is an editor, so every new angle needs new clips and time on the timeline. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform. Pick a video ad with a hook you like, and Clone remakes it with your brand and product, matched to the reference video\'s aspect ratio. Clone and Playground videos do not keep the reference ad\'s music, so add a track you have the rights to use.',
      },
      {
        title: 'Still ads, copy and sizes in the same place.',
        body: 'Scan your website once and every product gets hooks, headlines and calls to action, each with a performance score and a safety check. Render still ads in several of 11 sizes from the same cockpit as your video. The Free plan gives you 12 tokens every month with no card, and no plan adds a watermark.',
      },
      {
        title: 'When CapCut fits better.',
        body: 'If you have filmed footage worth cutting, such as testimonials, unboxings or behind-the-scenes clips, and you want full control of every cut, caption and transition, CapCut is the better tool. Many teams use both: AdRender for ready ads to test, CapCut for a hand edit on a winner. CapCut facts on this page come from CapCut\'s pricing page and help center, TikTok\'s help center and Pippit\'s newsroom, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 19,
  },
  {
    slug: 'microsoft-designer',
    competitor: 'Microsoft Designer',
    competitorUrl: 'https://designer.microsoft.com',
    subheadline: 'Ads made for business use, from 100M+ real running ads, not personal designs from a prompt.',
    documentTitle: 'AdRender vs Microsoft Designer: AI Ad Maker Comparison',
    metaDescription:
      'AdRender vs Microsoft Designer: ads from 100M+ real running ads, or AI designs for personal use. Free plans, credits, sizes, video. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'AI designs made from your prompt, plus templates you search by keyword and edit',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product',
        competitor: 'A description of the post and your images, or a blank canvas',
      },
      {
        label: 'Business use',
        adrender: 'Made for ads, on every plan',
        competitor: 'Its FAQ says Designer is licensed for personal, non-commercial use with your Microsoft account. Not available to enterprise users',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: 'Free, with monthly AI credits that refresh each month. Each AI action uses one credit',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Microsoft 365 Personal is $9.99 a month or $99.99 a year, Family $12.99 a month or $129.99 a year, Premium $19.99 a month or $199.99 a year, with up to 4x more credits for the account owner (checked December 2026)',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Its welcome page says brand kits are no longer offered since the move to a new editor in October 2025. You add logo, fonts and colors by hand',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You type your text. Its FAQ warns that text inside generated images may have spelling errors or come out in another language',
      },
      {
        label: 'Product images',
        adrender: 'Your real product photos, pulled from your website or Shopify catalog on every plan, inside a proven ad layout',
        competitor: 'Add your images to a post, erase objects, and move people or objects or restyle images on paid plans',
      },
      {
        label: 'Video ads',
        adrender: 'Clone remakes a running video ad for your brand, Playground makes one from your prompt, up to 45 seconds on Pro quality in Saver mode',
        competitor: 'No video ad maker in Microsoft\'s Designer help. Stock videos were removed from the Visuals tab',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Pick a size per post, then resize the design',
      },
      {
        label: 'Watermark',
        adrender: 'No watermarks on any plan, including Free',
        competitor: 'No visible watermark is mentioned. AI images carry metadata and content credentials that identify the source',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store, brand or agency',
        competitor: 'Personal projects, invitations and quick social images',
      },
    ],
    cards: [
      {
        title: 'Built for business ads.',
        body: 'Microsoft\'s own FAQ says Designer is licensed for personal, non-commercial use, and its welcome page says it is not available to enterprise users. AdRender is made for ads: start from 100M+ real ads that are already running, searchable by niche and platform, and AdRender remakes them with your brand and product. Downloads come as PNG, JPG or MP4 with no watermark on any plan.',
      },
      {
        title: 'Copy, sizes and video in one cockpit.',
        body: 'Scan your website once and every product gets hooks, headlines and calls to action, each with a performance score and a safety check against a banned-words list plus words likely to be banned by Meta. Pick several of 11 ad sizes before you render, and make video ads from the same place. The Free plan gives you 12 tokens every month with no card.',
      },
      {
        title: 'When Microsoft Designer fits better.',
        body: 'If you want a quick AI image, a card or a social post for a personal project, and you already have a Microsoft account or a Microsoft 365 plan, Designer is a good fit and costs nothing extra to start. For a business ad, read Microsoft\'s current terms first. Microsoft Designer facts on this page come from Microsoft\'s Designer page, the Designer FAQ and welcome page, and Microsoft\'s plans page, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 20,
  },
  {
    slug: 'veed',
    competitor: 'VEED',
    competitorUrl: 'https://www.veed.io',
    subheadline: 'Remake video ads that already run in your niche, instead of editing every ad from your own footage.',
    documentTitle: 'AdRender vs VEED: AI Ad Maker vs Video Editor Comparison',
    metaDescription:
      'AdRender vs VEED: remake running video ads with your brand, or edit your own footage. Free plan, watermark, prices, subtitles and sizes. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Stock templates and stock media on paid plans, plus AI generation from a prompt or product image',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product',
        competitor: 'Your own footage in a browser editor, or a clip from its AI ad generator (text to video, image to video, video to video)',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: 'Free plan with watermarked videos, 720p export, 10-minute exports and 50 AI credits a month',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Creator is €22 a month billed monthly, or €11 a month billed yearly. Pro is €47 a month, or €23.50 billed yearly. Per editor seat, in its default euro pricing; local prices on its pricing page. Its help center still calls the entry plan Lite (checked December 2026)',
      },
      {
        label: 'Watermark',
        adrender: 'No watermarks on any plan, including Free',
        competitor: 'VEED watermark on Free. Watermark-free exports from Creator up',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Brand Kit set by hand: none on Free, limited on Creator, multiple brands on Pro',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write it, or ask its AI for different hooks and shorter cuts',
      },
      {
        label: 'Video ads',
        adrender: 'Clone remakes a running video ad for your brand, Playground makes a new one from a prompt. Up to 45 seconds on Pro quality in Saver mode, matched to the reference aspect ratio',
        competitor: 'Full timeline editing, AI clips priced in credits, stock characters, AI voices and dubbing. Export up to 1080p on Creator and 4K on Pro',
      },
      {
        label: 'Subtitles',
        adrender: 'Add them in an editor if the template has none',
        competitor: 'Auto subtitles with styling: 10 minutes a month on Free, unlimited on paid plans',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render for image ads, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Set the aspect ratio per project, such as 9:16, 1:1 or 16:9',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan',
        competitor: 'Billed per editor seat, up to 3 editors on Free, Creator and Pro. Enterprise for more',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, without filming',
        competitor: 'Editing and captioning footage you filmed, in the browser',
      },
    ],
    cards: [
      {
        title: 'Start from what already runs, not a blank timeline.',
        body: 'VEED edits what you bring: your clips, stock, or a clip its AI makes from your prompt. AdRender starts from a video ad that is already running in your niche and remakes it with your brand and product, so each new angle is a new template, not a new shoot or a new edit.',
      },
      {
        title: 'Brand, copy and sizes from one scan.',
        body: 'Scan your website once and your logo, colors, voice, audience and products fill in, with hooks, headlines and calls to action for each product, scored and safety checked. Render still ads in several of 11 sizes from the same cockpit as your video, and download PNG, JPG or MP4 with no watermark on any plan, including Free.',
      },
      {
        title: 'When VEED fits better.',
        body: 'If you film your own content and want full control of the edit, strong auto subtitles, translation or dubbing, VEED is a good fit. It also works well after AdRender: Clone and Playground videos do not keep the reference ad\'s music, so you can add a licensed track and a caption pass in VEED. VEED facts on this page come from VEED\'s pricing page, plan comparison and help center, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 21,
  },
  {
    slug: 'makeugc',
    competitor: 'MakeUGC',
    competitorUrl: 'https://www.makeugc.ai',
    subheadline: 'Image and video ads from one brand scan, starting from ads that already run in your niche.',
    documentTitle: 'AdRender vs MakeUGC: AI UGC Video Ad Maker Comparison',
    metaDescription:
      'AdRender vs MakeUGC: running ads remade with your brand, or AI actors and ad remakes. Free plan, trial, prices, video length and sizes. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'A content library of ready-made ads sorted by category, such as beauty, fashion, food and apps, plus Ad Remake for a reference video you upload',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product',
        competitor: 'A prompt, a product URL or a reference ad, with an AI actor, a product photo and the dialogue you want',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: 'No free plan. Monthly and quarterly plans start with a $1 trial. Yearly plans are charged in full with no trial',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Starter is $59 a month billed monthly, or $41.30 a month billed quarterly, with 1,500 credits a month. Growth is $79, or $55.30 billed quarterly. Pro is $149, or $104.30 billed quarterly. Yearly billing 50% off. Enterprise on custom pricing (checked December 2026)',
      },
      {
        label: 'Actors and characters',
        adrender: 'Make your own characters and avatars in Playground, keep them in your Assets library and reuse them across image and video campaigns, including UGC-style ads. Or add a reference image of a presenter you have the right to use',
        competitor: '300+ AI actors on Starter, 500+ on Growth and 1,000+ on Pro, custom avatars, talking actors in 50+ languages with lip-sync, and Product in Hand',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Its AI can write a script from your product page. You add a product photo and description per ad',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write the dialogue, or let its AI write a script from your product page',
      },
      {
        label: 'Video ads',
        adrender: 'Clone remakes a running video ad for your brand, Playground makes a new one from a prompt. Up to 45 seconds on Pro quality in Saver mode, matched to the reference aspect ratio',
        competitor: 'Plan counts use 10-second clips at about 100 credits each. Talking actors take your own audio up to 120 seconds, per its API docs. Ad Remake rebuilds the hook, pacing and style of a reference video you own or have licensed',
      },
      {
        label: 'Image ads',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Product shots and thumbnails from a prompt, about 2 credits an image',
      },
      {
        label: 'Export',
        adrender: 'PNG, JPG and MP4, no watermark on any plan',
        competitor: 'No watermark. 480p or 720p on Starter, HD, 2K and 4K from Growth',
      },
      {
        label: 'Team and API',
        adrender: 'Team workspaces on every paid plan',
        competitor: 'API and MCP access on Growth and Pro. Unlimited seats and a shared credit pool on Enterprise',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'AI actor videos, product-in-hand shots and remakes of ads you own or have licensed',
      },
    ],
    cards: [
      {
        title: 'Start from ads that already run.',
        body: 'MakeUGC builds around AI actors, its own library of ready-made ads, and remakes of a reference video you upload and have the rights to. AdRender lets you search 100M+ real ads that are already running, by niche and platform, press Use on the ones that fit and remake them with your brand and product.',
      },
      {
        title: 'Free to start, image and video from one scan.',
        body: 'AdRender\'s Free plan gives you 12 tokens every month with no card and no watermark. Scan your website once and every product gets hooks, headlines and calls to action with scores and safety checks, and you render video and still ads in several of 11 sizes from the same cockpit.',
      },
      {
        title: 'When MakeUGC fits better.',
        body: 'If you want a large library of AI actors, talking presenters in many languages, product-in-hand shots or remakes of your own past ads in one studio, MakeUGC is a good fit, and its API suits teams that build their own workflows. Do not present its actors, or any AI presenter, as real customers. MakeUGC facts on this page come from MakeUGC\'s pricing page, website and API docs, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 22,
  },
  {
    slug: 'kapwing',
    competitor: 'Kapwing',
    competitorUrl: 'https://www.kapwing.com',
    subheadline: 'Start from 100M+ real ads that are already running, not from a blank timeline or a chat prompt.',
    documentTitle: 'AdRender vs Kapwing: AI Ad Maker vs Online Video Editor Comparison',
    metaDescription:
      'AdRender vs Kapwing: real running ads remade for your brand, or a team video editor with AI. Free plan, prices, sizes and video compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Video and image templates in its library, plus reusable templates saved in a Brand Kit',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'Your footage and uploads on a timeline, or an AI chat that builds a video from a prompt, script or product photo',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: '$0 with 10 credits, 720p exports with a watermark, videos up to 4 minutes and 30 export minutes a month',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Pro $16 per member a month billed annually or $24 billed monthly, with 1,000 credits a month. Business $50 per member a month billed annually or $64 billed monthly, with 4,000 credits. Enterprise on request (checked December 2026)',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Brand Kit on Pro and up, filled with the logo, fonts and colors you upload',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write it, or ask the AI chat to brainstorm angles, a script and a shot list',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 45 seconds on Pro quality in Saver mode, matched to its aspect ratio, on every plan',
        competitor: 'Timeline editing with Smart Cut, an AI Ad Generator with 12+ video models, product photo to video clips of 3 to 45 seconds, AI avatars and voice cloning',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Resize Project to a preset or custom size, then reframe each clip, one shape at a time',
      },
      {
        label: 'Subtitles and audio',
        adrender: 'Clone and Playground videos do not keep the reference ad\'s music. Add a track you are licensed to use',
        competitor: 'Auto subtitles, translation, text to speech and dubbing, with minutes set by plan. Subtitles up to 1,000 minutes a month on Pro',
      },
      {
        label: 'Watermark and export',
        adrender: 'No watermarks on any plan, including Free. Downloads in PNG, JPG and MP4',
        competitor: 'Watermark on Free exports, none on Pro and up. 4K export listed on paid plans',
      },
      {
        label: 'Team',
        adrender: 'Team workspaces on every paid plan',
        competitor: 'Shared team workspace on Pro and Business, billed per member',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'Teams editing their own footage, subtitles and translations in the browser',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a blank timeline.',
        body: 'Kapwing gives you an editor and an AI chat, and you decide the hook, the script and the cut. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you press Use on a format that is out in the market and AdRender remakes it with your brand and product, as a video or as image ads.',
      },
      {
        title: 'Still ads and video from one cockpit.',
        body: 'Scan your website once and every product gets hooks, headlines and calls to action, each with a performance score and a safety check. Render several of 11 ad sizes together, or a video up to 45 seconds on Pro quality in Saver mode. The Free plan gives you 12 tokens every month with no card and no watermark, and paid plans add brand tracking and team workspaces.',
      },
      {
        title: 'When Kapwing fits better.',
        body: 'If you have footage to edit, need accurate subtitles or translations, or want a team to work on the same videos in the browser, Kapwing is a good fit, and AdRender videos can go into it for a final subtitle pass. Kapwing facts on this page come from Kapwing\'s pricing page, help center and AI Ad Generator page, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 23,
  },
  {
    slug: 'placeit',
    competitor: 'Placeit (by Envato)',
    competitorUrl: 'https://placeit.net',
    subheadline: 'Start from 100M+ real ads that are already running, not from a stock design template.',
    documentTitle: 'AdRender vs Placeit: AI Ad Maker vs Design Template Comparison',
    metaDescription:
      'AdRender vs Placeit by Envato: real running ads remade for your brand, or mockups and design templates. Price, sizes, fonts and video. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Mockups, design templates, logo templates and video templates made by its designers, including Facebook ad and banner templates',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A template you customize in its online editor with your photo and text',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: 'A free account with a selection of free templates',
      },
      {
        label: 'Paid plan',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Unlimited Subscription with unlimited downloads and commercial use, shown at $89.69 billed yearly ($7.47 a month equivalent) as a first-year offer. Monthly billing is also offered, see their pricing page. One month minimum once you download a template (checked December 2026)',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Pick fonts from its library and change colors in each design. Its help center says custom font uploads are not available',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write it and type it into the template',
      },
      {
        label: 'Product images',
        adrender: 'Starts from your real product photos inside a proven ad layout',
        competitor: 'Upload your own photo, or show your design on a mockup such as a t-shirt or phone screen',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 45 seconds on Pro quality in Saver mode, matched to its aspect ratio, on every plan',
        competitor: 'Video templates you customize and download as MP4',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Each template comes at its own size for its platform, so you make each placement separately',
      },
      {
        label: 'Downloads and changes',
        adrender: 'PNG, JPG and MP4 with no watermark on any plan. Render new variations from the same template any time',
        competitor: 'PNG for designs and MP4 for videos. You must change at least two elements before you download, and later edits mean Make More and a new download',
      },
      {
        label: 'Finding a template',
        adrender: 'Search by niche and platform, and track a brand so its new ads are saved for you on paid plans',
        competitor: 'Browse by category, such as Facebook ads, banner ads and promo videos, or search the library',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'Mockups, logos and simple promo designs, especially for apparel and print-on-demand sellers',
      },
    ],
    cards: [
      {
        title: '100M+ real ads, not a stock template.',
        body: 'Placeit templates are designed by its own team for anyone to use. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you press Use on a layout and hook that is out in the market and AdRender remakes it with your brand and product.',
      },
      {
        title: 'Your brand, copy and sizes in one render.',
        body: 'Scan your website once and AdRender fills in your logo, colors, voice and products, then writes hooks, headlines and calls to action with a performance score and a safety check. Pick several of 11 ad sizes before you render, or make a video from the same cockpit. The Free plan gives you 12 tokens every month with no card and no watermark.',
      },
      {
        title: 'When Placeit fits better.',
        body: 'If you need product mockups, a logo or a quick promo design, and especially if you sell apparel or print-on-demand products and want your design shown on a garment without a photo shoot, Placeit is a good fit. Its licence covers commercial use, including social media ads, and its mockups work well as product images in AdRender. Placeit facts on this page come from Placeit\'s pricing page, website and help center, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 24,
  },
  {
    slug: 'jasper',
    competitor: 'Jasper',
    competitorUrl: 'https://www.jasper.ai',
    subheadline: 'Finished image and video ads from real running ads, not only marketing copy and separate images.',
    documentTitle: 'AdRender vs Jasper: AI Ad Maker vs AI Marketing Writer Comparison',
    metaDescription:
      'AdRender vs Jasper: finished ads from 100M+ real running ads, or marketing copy agents. Prices, seats, sizes and video compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Marketing agents and apps, such as Social Media Ad, Search Ad and Display Ad, that write from your brief',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A brief to an agent or Chat inside a Canvas project',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark',
        competitor: 'No free plan. A 7-day free trial of Pro',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Pro is $69 per seat a month billed monthly, or $59 per seat a month billed yearly. Business on custom pricing with a 12-month commitment (checked December 2026)',
      },
      {
        label: 'Seats',
        adrender: 'Team workspaces on every paid plan, flat price per plan',
        competitor: 'Pro is one seat, and more than one Pro user goes through sales. Business adds admin controls, groups, SSO and role-based permissions',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Jasper IQ: 2 Brand Voices, 5 Knowledge assets and 3 Audiences on Pro, unlimited on Business',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'Primary text, headlines, descriptions and call to action variations for Facebook and Instagram, and search ad copy within Google Ads and Microsoft Ads limits',
      },
      {
        label: 'Ad images',
        adrender: 'Rendered as a finished ad: your product, headline and call to action in a proven layout',
        competitor: 'Image Generator agent makes images from a prompt in square, portrait, landscape and more. Layout, text and logo go together in another tool',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 45 seconds, matched to its aspect ratio, on every plan',
        competitor: 'Not listed on its pricing page',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Images in the aspect ratio you choose. You build each placement size yourself',
      },
      {
        label: 'Publishing',
        adrender: 'None. You download PNG, JPG or MP4 files and upload them to your ad accounts',
        competitor: 'None for ads. You paste the copy into Ads Manager or Google Ads',
      },
      {
        label: 'Best for',
        adrender: 'Finished image and video ads at volume for a store or brand',
        competitor: 'On-brand marketing copy across many channels for a marketing team',
      },
    ],
    cards: [
      {
        title: 'A finished ad, not a copy deck.',
        body: 'Jasper writes the words and can make an image from a prompt, but the layout, the logo and every placement size are still your job in another tool. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, and renders the complete ad with your brand and product, in several of 11 sizes at once or as a video.',
      },
      {
        title: 'Copy that is scored and checked, on a flat price.',
        body: 'Scan your website once and every product gets hooks, headlines and calls to action, each with a performance score and a safety check against a banned-words list and words likely to be banned by Meta. The Free plan gives you 12 tokens a month with no card and no watermark, and paid plans include team workspaces without a per-seat price.',
      },
      {
        title: 'When Jasper fits better.',
        body: 'If your team writes blogs, emails, landing pages and ads from one brand brief, and you want Brand Voices, Knowledge and Audiences shared across all of it, Jasper is a good fit. Many teams use both: Jasper for the words, then a brand document with those lines uploaded to AdRender for the ads. Jasper facts on this page come from Jasper\'s pricing page and agent pages, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 25,
  },
  {
    slug: 'kittl',
    competitor: 'Kittl',
    competitorUrl: 'https://www.kittl.com',
    subheadline: 'Rendered ads from real running ads, not a design you build and resize by hand.',
    documentTitle: 'AdRender vs Kittl: AI Ad Maker vs Design Editor Comparison',
    metaDescription:
      'AdRender vs Kittl: ads rendered from 100M+ real running ads, or a design editor with AI tools. Prices, license caps and video compared. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Design templates, ready-made ad ideas in Marketing Studio and concepts from its Creative Agent',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade in your brand',
        competitor: 'A template or a blank canvas that you design and edit',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens a month, no card needed, no watermark, ads allowed',
        competitor: 'Free plan with 100 AI tokens, PNG or JPG up to 800px at 72dpi, personal use only',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Pro $12, Expert $26 and Max $48 per editor a month, billed annually. Monthly prices on its pricing page (checked December 2026)',
      },
      {
        label: 'License for ads',
        adrender: 'Made for paid ads. Downloads on every plan, including Free, with no watermark',
        competitor: 'Pro and Expert limit each design to 500,000 printed copies or 500,000 expected viewers. Max has no such cap',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Brand import from a URL pulls colors, fonts, logo, graphics and a visual style. Products and tone are added by you',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write it, with strong type and layout tools',
      },
      {
        label: 'Product images',
        adrender: 'Starts from your real product photos inside a proven ad layout',
        competitor: 'Upload your photo, then AI Background Remover, Edit Area, AI Erase and Fill, Reframe and an AI Image Upscaler',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 45 seconds, matched to its aspect ratio, on every plan',
        competitor: 'Kittl Video turns a design, photo or prompt into a clip, typically 3 to 30 seconds by model, paid in tokens. Free-plan videos are public',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Custom artboard sizes. Reframe changes the aspect ratio, and you rearrange the layout for each size',
      },
      {
        label: 'Downloads',
        adrender: 'PNG, JPG and MP4, no watermark on any plan',
        competitor: 'Pro and up: PNG and JPG up to 10,800px at 300dpi, PDF and SVG vectors, MP4 for video',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'Hand-crafted designs where typography and detail matter: logos, merch, packaging and hero visuals',
      },
    ],
    cards: [
      {
        title: 'Rendered, not designed one by one.',
        body: 'In Kittl you pick a template, place your product, write the headline and rebuild the layout for every size. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, and renders your brand and product into several of 11 ad sizes in one go, or into a video up to 45 seconds.',
      },
      {
        title: 'Copy included, and a Free plan built for ads.',
        body: 'Scan your website once and every product in AdRender gets hooks, headlines and calls to action, each with a performance score and a safety check. Kittl\'s Free plan is for personal use only, and Pro and Expert cap each design at 500,000 expected viewers. AdRender\'s Free plan gives you 12 tokens a month to test real ads, with no card and no watermark.',
      },
      {
        title: 'When Kittl fits better.',
        body: 'If you are a designer who wants full control of type, vectors and layout, or you make logos, merch and packaging as well as ads, Kittl is a good fit at a low annual price. A hero design made in Kittl can also go into AdRender as a product image. Kittl facts on this page come from Kittl\'s pricing page, help center, licensing page and Brand Studio page, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 26,
  },
  {
    slug: 'icon',
    competitor: 'Icon (formerly known as The AI Admaker)',
    competitorUrl: 'https://icon.com',
    subheadline: 'Image and video ads rendered in minutes from your brand scan, or six human-filmed UGC ads in 12 to 16 days.',
    documentTitle: 'AdRender vs Icon: AI Ad Maker vs Human UGC Ad Service Comparison',
    metaDescription:
      'AdRender vs Icon (formerly The AI Admaker): AI image and video ads from a free plan, or 6 human UGC ads for $1,000. Price, speed, rights. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: '18 curated ad formats, such as skits, street interviews, listicles, TikTok comment responses and GRWM',
      },
      {
        label: 'Who makes the ad',
        adrender: 'You, in a few clicks. AdRender renders the ad with your brand and product',
        competitor: 'Real creators, with no AI. Icon finds the creators, ships them your product, writes scripts and edits the videos',
      },
      {
        label: 'Price',
        adrender: 'Free plan with 12 tokens a month. Solo $19 a month, Growth $49, Pro $99, Scale $299',
        competitor: '6 Human UGC Ads: $0 today, then $1,000 after 3 days (the plan card shows it as per month). Dedicated Creative Director on custom pricing, Agency Whitelabel on volume pricing (checked December 2026)',
      },
      {
        label: 'Free plan or trial',
        adrender: '12 tokens every month, no card needed, no watermark',
        competitor: '3-day free trial with a reminder at 48 hours, billing at 72 hours, and a 100% money-back guarantee if you do not love your ads',
      },
      {
        label: 'What you get',
        adrender: 'Up to 150 image ads or up to 12 video ads a month on Solo, more on higher plans',
        competitor: '6 ads: 2 creators, 3 unique-concept ads each, no variations, with unlimited human revisions',
      },
      {
        label: 'Turnaround',
        adrender: 'Minutes per render, with several renders running at once',
        competitor: '12 to 16 days after creators receive your product. You can review 6 scripts before paying, or bring your own',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Context Engine, where you add guidelines, competitors, Meta and Shopify, plus a Creative Director who reviews every ad',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'Scripts written by Icon\'s team, or your own',
      },
      {
        label: 'Image ads and sizes',
        adrender: 'Image ads in several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'The pricing page lists video UGC ads only and does not state aspect ratios',
      },
      {
        label: 'Video ads',
        adrender: 'Clone remakes a running video ad for your brand, Playground makes a new one from your prompt. Up to 45 seconds on Pro quality in Saver mode, matched to the reference aspect ratio',
        competitor: 'Human-filmed UGC videos, with full usage rights to the final ads, raw footage and B-roll',
      },
      {
        label: 'Publishing',
        adrender: 'None. You download PNG, JPG or MP4 files and upload them to your ad accounts',
        competitor: 'Admaker 2.0 software to review, launch and analyze ads and rebook creators. The pages we read do not name the ad platforms',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, tested weekly',
        competitor: 'Brands that want a small set of real, human-filmed UGC ads with no AI',
      },
    ],
    cards: [
      {
        title: 'Hundreds of ads, not six.',
        body: 'Icon films six human UGC ads for $1,000 and delivers them in 12 to 16 days. AdRender renders image and video ads in minutes from one website scan, so you can test many hooks and formats every week. Solo is $19 a month for up to 150 image ads or up to 12 video ads, and the token cost shows before every render.',
      },
      {
        title: 'Image ads, copy and sizes included.',
        body: 'Every product gets hooks, headlines and calls to action with a performance score and a safety check. Pick several of 11 ad sizes before you render, start from 100M+ real ads that are already running when you want a proven format, and download with no watermark on any plan. The Free plan gives you 12 tokens a month with no card.',
      },
      {
        title: 'When Icon fits better.',
        body: 'If you want real people on camera, with no AI, scripts written for you, unlimited human revisions and full rights to the raw footage, Icon is a good fit, and its money-back guarantee lowers the risk of a first order. Icon launched as The AI Admaker and now makes human UGC. Icon facts on this page come from Icon\'s homepage and pricing page, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 27,
  },
  {
    slug: 'magnific',
    competitor: 'Magnific (formerly known as Freepik)',
    competitorUrl: 'https://www.magnific.com',
    subheadline: 'Finished ads with copy and sizes from one website scan, not a toolbox of 30+ models to build them yourself.',
    documentTitle: 'AdRender vs Magnific (formerly Freepik): AI Ad Maker Comparison',
    metaDescription:
      'AdRender vs Magnific (formerly Freepik): finished ads from a website scan, or 30+ AI models and stock. Plans, license, sizes and video. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Design Editor templates for social posts, banners and more, plus a stock library of 250M+ photos, videos, vectors and PSDs',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product. No prompt needed',
        competitor: 'A prompt, your image, a trained Custom Object or a stock asset, in the Image or Video Generator with 30+ image models and 10+ video models',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens every month, no card needed, no watermark, ads you can run',
        competitor: 'Personal use only with attribution required. Up to 20 AI images a day on the in-house model and 10 stock downloads a day',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Premium is $20 a month ($14.50 a month billed annually) with 20,000 credits a month. Plus $45 ($33.75 annually), Pro $110 ($82.50 annually). Business on custom pricing (checked December 2026)',
      },
      {
        label: 'Commercial use',
        adrender: 'Every plan, including Free',
        competitor: 'Paid plans include a commercial AI license with no attribution. Magnific says it cannot guarantee copyright ownership of AI output in all jurisdictions',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products. Or upload assets or connect Shopify',
        competitor: 'Color and style references and Custom Objects you set up. No scan of your website',
      },
      {
        label: 'Product images',
        adrender: 'Starts from your real product photos inside a proven ad layout',
        competitor: 'Train the product as a Custom Object from 10 to 15 photos, or upload a photo. The model redraws the product, so check every image',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write it. The Design Editor\'s AI Writer drafts, rewrites, shortens or expands text',
      },
      {
        label: 'Video ads',
        adrender: 'Clone remakes a running video ad for your brand, Playground makes a new one from your prompt. Up to 45 seconds on Pro quality in Saver mode',
        competitor: 'Video Generator with 10+ models, a Clip Editor, and audio tools for voiceovers, music and sound effects',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Crop or Expand each image to a new ratio, with presets for Instagram, YouTube, TikTok and more',
      },
      {
        label: 'Publishing',
        adrender: 'None. You download PNG, JPG or MP4 files and upload them to your ad accounts',
        competitor: 'None. You download PNG, JPG, PDF or MP4 from the Design Editor',
      },
      {
        label: 'Best for',
        adrender: 'Finished image and video ads at volume for a store or brand',
        competitor: 'Creatives who want many AI models, upscalers and stock assets in one subscription',
      },
    ],
    cards: [
      {
        title: 'A finished ad, not a toolbox.',
        body: 'Magnific gives you 30+ image models, 10+ video models, an editor and a large stock library, and you build the ad from those parts. AdRender scans your website once, writes hooks, headlines and calls to action for each product with a performance score and a safety check, and renders the complete ad around your real product photo.',
      },
      {
        title: 'Every size in one render, free to start.',
        body: 'Pick several of 11 ad sizes before you render instead of cropping or expanding each image, and start from 100M+ real ads that are already running when you want a proven layout. The Free plan gives you 12 tokens a month with no card, and you can run what you render: there is no watermark and no attribution on any plan.',
      },
      {
        title: 'When Magnific fits better.',
        body: 'If you want to compare many AI models side by side, upscale images, make audio and use stock photos, vectors and PSDs in the same subscription, Magnific is a good fit, and a scene you make there can go into AdRender as a reference image. Freepik was renamed Magnific in 2026, with the same company, team and accounts. Magnific facts on this page come from Magnific\'s pricing page and help center, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 28,
  },
  {
    slug: 'runway',
    competitor: 'Runway',
    competitorUrl: 'https://runway.com',
    subheadline: 'Start from a real ad that is already running, not from a prompt and a blank timeline.',
    documentTitle: 'AdRender vs Runway: AI Video Ad Maker Comparison',
    metaDescription:
      'AdRender vs Runway: ads remade from 100M+ real running ads, or generated clips and Runway Ads. Credits, prices, length and publishing. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'Generative video and image models such as Gen-4.5, plus templates in Runway Ads',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product',
        competitor: 'Your prompt and a product photo, clip by clip. In Runway Ads, a prompt, a template, an uploaded ad or your connected ad accounts',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens every month, no card needed, no watermark',
        competitor: '125 one-time credits that do not expire, a selection of models and 5GB of storage',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Standard is $15 a month ($12 billed yearly) with 625 credits, Pro $35 a month ($28 billed yearly) with 2,250 credits, Max $95 a month ($76 billed yearly) with 9,500 credits (checked December 2026)',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 45 seconds on Pro quality in Saver mode, matched to its aspect ratio, on every plan',
        competitor: 'Gen-4.5 clips of 2 to 10 seconds at 60 credits per 5 seconds, about 52 seconds a month on Standard, joined on a timeline',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: '1 Brand Kit on Pro and up to 3 on Max. Runway Ads can draft a brand kit from your website or brand guidelines',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'You write the prompts and on-screen text. Runway Ads makes on-brand variants of ads you already run',
      },
      {
        label: 'Ad sizes',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Aspect ratio set per generation. Runway Ads resizes variants for other aspect ratios',
      },
      {
        label: 'Publishing',
        adrender: 'None. You download PNG, JPG or MP4 and upload them to your ad accounts',
        competitor: 'Runway Ads publishes approved variants to Meta, Google and TikTok on paid plans, with a performance dashboard. Its help center also lists LinkedIn and Snapchat',
      },
      {
        label: 'Watermark',
        adrender: 'No watermarks on any plan, including Free',
        competitor: 'No watermarks listed on Standard. The pricing page does not say for Free',
      },
      {
        label: 'Shopify',
        adrender: 'Shopify sync on every plan, including Free, or the optional Shopify app',
        competitor: 'Not listed on its pricing page or in its Runway Ads FAQ',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'Custom generated shots, creative control, and teams that want generation and ad publishing in one place',
      },
    ],
    cards: [
      {
        title: 'A finished ad, not a stack of clips.',
        body: 'In Runway you prompt each shot, judge it and assemble the cut. AdRender starts from a video ad that is already running in your niche and remakes it with your brand and product in one render, up to 45 seconds on Pro quality in Saver mode, matched to the reference video\'s aspect ratio. Clone needs no prompt, and Playground makes a new video from your own idea.',
      },
      {
        title: 'Image and video from one brand scan.',
        body: 'Scan your website once and every product gets hooks, headlines and calls to action, each with a performance score and a safety check. Render still ads in several of 11 sizes from the same cockpit as your video. The Free plan gives you 12 tokens every month with no card and no watermark, and paid plans add brand tracking and team workspaces.',
      },
      {
        title: 'When Runway fits better.',
        body: 'If you want full control over every shot, cinematic product footage, or one tool that generates ads and publishes approved variants to Meta, Google and TikTok with a results dashboard, Runway is a good fit on its paid plans. Plan credits carefully, since Standard covers about 52 seconds of Gen-4.5 video a month before retries. Runway facts on this page come from Runway\'s pricing page, help center and Runway Ads announcement, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 29,
  },
  {
    slug: 'captions',
    competitor: 'Captions (by Mirage)',
    competitorUrl: 'https://www.captions.ai',
    subheadline: 'Start from a real ad that is already running, not from a script for an AI actor.',
    documentTitle: 'AdRender vs Captions: AI Video Ad Maker Comparison',
    metaDescription:
      'AdRender vs Captions by Mirage: ads remade from 100M+ real running ads, or AI actor ads from a product URL. Free plan, prices and length. Checked December 2026.',
    rows: [
      {
        label: 'Templates to start from',
        adrender: '100M+ real ads that are already running, image and video, searchable by niche and platform',
        competitor: 'A library of AI actors and your own AI Twin for AI Ads, plus an agent that makes videos and designs from a description',
      },
      {
        label: 'Starting point',
        adrender: 'A real ad that is already running, remade with your brand and product',
        competitor: 'A product URL. AI Ads pulls in the name, description and images and writes a UGC-style script for an actor to read',
      },
      {
        label: 'Free plan',
        adrender: '12 tokens every month, no card needed, no watermark, downloads included',
        competitor: 'Free version with up to 200 one-time credits. Its pricing page says export needs a subscription',
      },
      {
        label: 'Paid plans',
        adrender: 'Solo is $19 a month with 150 tokens, Growth $49, Pro $99, Scale $299',
        competitor: 'Max is $29.99 a month with 500 credits and 2 seats, Frontier $69.99 with 1,400 credits and 3 seats, Frontier 2x $139.99 and Frontier 4x $279.99. Monthly iOS prices that may vary by platform (checked December 2026)',
      },
      {
        label: 'Video ads',
        adrender: 'Remade from a running video ad, up to 45 seconds on Pro quality in Saver mode, matched to its aspect ratio, on every plan',
        competitor: 'AI Ads scripts of 10 to 800 characters, videos up to 1 minute. Ad Studio hooks up to 8 seconds on Business and Enterprise plans',
      },
      {
        label: 'Brand setup',
        adrender: 'Scanned from your website: logo, colors, voice, audience and products',
        competitor: 'Remembers your colors, fonts and pacing across projects. AI Twin made from your photo and a voice sample',
      },
      {
        label: 'Ad copy',
        adrender: 'Hooks, headlines and calls to action written per product, each with a performance score and a safety check',
        competitor: 'A UGC-style script written from your product page, which you edit before the actor reads it',
      },
      {
        label: 'Image ads',
        adrender: 'Several of 11 ad sizes in one render, covering Facebook, Instagram, LinkedIn, Google, TikTok and more',
        competitor: 'Designs such as flyers, posters and product listing images. No list of ad sizes on its site',
      },
      {
        label: 'Captions and editing',
        adrender: 'No captioning feature listed. Add captions in an editor or the ad platform',
        competitor: 'Captions and AI Edit for your own footage, the app\'s original strength',
      },
      {
        label: 'Publishing',
        adrender: 'None. You download PNG, JPG or MP4 and upload them to your ad accounts',
        competitor: 'Export and upload to your ad platform. Its homepage says nothing posts until you approve it',
      },
      {
        label: 'Shopify',
        adrender: 'Shopify sync on every plan, including Free, or the optional Shopify app',
        competitor: 'Paste a product page link into AI Ads',
      },
      {
        label: 'Best for',
        adrender: 'Image and video ads at volume for a store or brand, based on what already runs in your niche',
        competitor: 'Talking-head ads from a product link, and captioning and editing your own phone footage',
      },
    ],
    cards: [
      {
        title: 'A proven format, not a blank script.',
        body: 'Captions writes a script from your product page and has an AI actor read it. AdRender starts from 100M+ real ads that are already running, searchable by niche and platform, so you pick a UGC-style or demo video that is out in the market and AdRender remakes it with your brand and product, up to 45 seconds on Pro quality in Saver mode.',
      },
      {
        title: 'Free means downloads too.',
        body: 'AdRender\'s Free plan gives you 12 tokens every month with no card, and you can download what you render as PNG, JPG or MP4 with no watermark. Scan your website once and every product gets ad copy with scores and safety checks, and you can render still ads in several of 11 sizes from the same cockpit as your video.',
      },
      {
        title: 'When Captions fits better.',
        body: 'If you want an AI actor or your own AI Twin talking to camera, made from a product link, or you film on your phone and need fast captions and edits, Captions is a good fit. The company behind it is now Mirage (formerly known as Captions), which rebranded in 2025 and still makes the Captions app. Captions facts on this page come from the Captions pricing page, the Captions help center and Mirage\'s about page, checked December 2026.',
      },
    ],
    review: true,
    batch: 8,
    order: 30,
  },
]

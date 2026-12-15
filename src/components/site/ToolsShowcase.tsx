import { type ToolMeta, toolPath } from '../../data/tools'
import { ToolScene } from '../toolScenes/ToolScene'
import { ImageCard } from './ImageCard'
import { SplitTitle } from './SplitTitle'

/** One short line under each tool's name, in the style of the home page feature cards. */
const PITCH: Record<string, { title: string; sub: string }> = {
  'ad-size-finder': { title: 'Ad size finder', sub: 'Every image, video and banner size, by platform.' },
  'ad-copy-character-limits': { title: 'Character counter', sub: 'Check copy against each limit, and let AI rewrite it.' },
  'aspect-ratio-and-size-calculator': { title: 'Aspect ratio calculator', sub: 'Any width and height to its ratio and placements.' },
  'store-ad-maker': { title: 'Free ad maker', sub: 'Scan your store and render an ad from it.' },
  'ad-resizer': { title: 'Ad resizer', sub: 'One ad rebuilt for square, portrait and vertical.' },
  'ad-cloner': { title: 'Ad cloner', sub: 'Copy an ad that works, with your product in it.' },
  'ad-template-library': { title: 'Template library', sub: 'Real ads by niche, longest running first.' },
  'product-photo-studio': { title: 'Product photo studio', sub: 'Clean backgrounds and real settings for your product.' },
  'ad-copy-writer': { title: 'Ad copy writer', sub: 'Headlines and primary text that fit each platform.' },
  'image-crop-for-ad-sizes': { title: 'Image cropper', sub: 'Crop or pad one image to six ad sizes.' },
  'safe-zone-checker': { title: 'Safe zone checker', sub: 'See what Stories, Reels and TikTok cover.' },
  'ad-cost-calculator': { title: 'Ad cost calculator', sub: 'Budget to impressions, clicks and cost per sale.' },
  'break-even-roas-calculator': { title: 'Break-even ROAS', sub: 'The return you need before an ad makes money.' },
  'utm-link-builder': { title: 'UTM link builder', sub: 'Tracked links with Meta, Google and TikTok values.' },
  'ai-headline-ideas': { title: 'Headline ideas', sub: 'AI headlines that fit the placement you pick.' },
}

export function ToolsShowcase({ tools, as = 'h1' }: { tools: ToolMeta[]; as?: 'h1' | 'h2' }) {
  return (
    <section className="site-section">
      <div className="site-column">
        <SplitTitle as={as} lead="Free tools for people who make ads." rest="Quick, free, and no sign-up to start." />
        <div className="site-image-grid cols-4" style={{ marginTop: 36 }}>
          {tools.map((tool) => {
            const pitch = PITCH[tool.slug]
            return (
              <ImageCard
                key={tool.slug}
                media={<ToolScene slug={tool.slug} />}
                title={pitch?.title ?? tool.title}
                sub={pitch?.sub}
                body={tool.description}
                href={toolPath(tool.slug)}
                linkLabel="Open the tool"
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

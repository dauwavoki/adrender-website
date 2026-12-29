import type { Components } from 'react-markdown'
import { withGuideSrc } from '../../data/guides'
import { AdPair, AdSet, AdSizes, BrandKit } from './GuideBlocks'

type MdNode = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: MdNode[] }

const FENCES = ['visual', 'brandkit', 'pair', 'adset', 'adsizes'] as const
type FenceName = (typeof FENCES)[number]

/** The name and text of one of our own fences (visual, brandkit, pair, adset, adsizes), or null for any other code block. */
function guideFence(node: MdNode | undefined): { name: FenceName; source: string } | null {
  const code = node?.children?.[0]
  if (!code || code.type !== 'element' || code.tagName !== 'code') return null
  const className = code.properties?.className
  const classes = Array.isArray(className) ? className.map(String) : typeof className === 'string' ? [className] : []
  const name = FENCES.find((fence) => classes.includes(`language-${fence}`))
  if (!name) return null
  return { name, source: (code.children ?? []).map((child) => child.value ?? '').join('') }
}

/**
 * A visual still to be made (ad packs). Written in a guide as a fenced block:
 *
 *   ```visual
 *   id: FASH-JEW-01
 *   format: Static image ad
 *   size: Portrait 1080 x 1350 (4:5)
 *   shows: ...
 *   ```
 *
 * It renders as a labelled box until the visual exists. Then replace the whole block with
 * ![alt](/ad-packs/... "caption"). Ad pack guides stay review: true until every box is replaced.
 */
function VisualPlaceholder({ source }: { source: string }) {
  const rows = source
    .split(/\r?\n/)
    .map((line) => /^([A-Za-z][\w -]*):\s*(.*)$/.exec(line.trim()))
    .filter((match): match is RegExpExecArray => match !== null)
    .map((match) => ({ key: match[1].trim(), value: match[2].trim() }))
  const id = rows.find((row) => row.key.toLowerCase() === 'id')?.value ?? ''
  const rest = rows.filter((row) => row.key.toLowerCase() !== 'id')
  return (
    <figure className="blog-figure visual-placeholder" data-visual-id={id}>
      <div className="visual-placeholder-box">
        <p className="visual-placeholder-kicker">Visual to make{id ? ` · ${id}` : ''}</p>
        <dl>
          {rest.map((row) => (
            <div key={row.key}>
              <dt>{row.key}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  )
}

/** Our own fenced blocks (template + product = ad, ad rows, sizes, brand). Any other code block stays a code block. Guides and blog posts share it. */
export const adBlockPre: Components['pre'] = ({ node, children }) => {
  const fence = guideFence(node as unknown as MdNode | undefined)
  if (!fence) return <pre>{children}</pre>
  if (fence.name === 'brandkit') return <BrandKit source={fence.source} />
  if (fence.name === 'pair') return <AdPair source={fence.source} />
  if (fence.name === 'adset') return <AdSet source={fence.source} />
  if (fence.name === 'adsizes') return <AdSizes source={fence.source} />
  return <VisualPlaceholder source={fence.source} />
}

/**
 * Markdown rendering for guides. Same as blog posts: an image alone on its line becomes a wide figure
 * (`![alt](src "caption")`), tables scroll inside a wrapper. Links into the app get ?src=guide-<slug>.
 */
export function guideMarkdownComponents(slug: string): Components {
  return {
    pre: adBlockPre,
    p: ({ node, children }) => {
      const kids = node?.children ?? []
      const onlyImage = kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img'
      return onlyImage ? <>{children}</> : <p>{children}</p>
    },
    img: ({ src, alt, title }) =>
      typeof src === 'string' && /\.(mp4|webm)$/i.test(src) ? (
        // A video in image syntax, e.g. an ad pack's video ad: ![alt](/ad-packs/x.mp4 "caption").
        <figure className="blog-figure">
          <video src={src} aria-label={alt ?? undefined} controls muted loop playsInline preload="metadata" />
          {title ? <figcaption>{title}</figcaption> : null}
        </figure>
      ) : (
        <figure className="blog-figure">
          <a href={src} target="_blank" rel="noopener noreferrer">
            <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" />
          </a>
          {title ? <figcaption>{title}</figcaption> : null}
        </figure>
      ),
    table: ({ children }) => (
      <div className="blog-table-wrap">
        <table>{children}</table>
      </div>
    ),
    a: ({ href, children }) => {
      if (href && /^https:\/\/app\.adrender\.app(\/|$|\?)/.test(href)) {
        return <a href={withGuideSrc(href, slug)}>{children}</a>
      }
      if (href && /^https?:\/\//.test(href)) {
        return (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        )
      }
      return <a href={href}>{children}</a>
    },
  }
}

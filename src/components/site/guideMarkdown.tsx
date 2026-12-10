import type { Components } from 'react-markdown'
import { withGuideSrc } from '../../data/guides'

/**
 * Markdown rendering for guides. Same as blog posts: an image alone on its line becomes a wide figure
 * (`![alt](src "caption")`), tables scroll inside a wrapper. Links into the app get ?src=guide-<slug>.
 */
export function guideMarkdownComponents(slug: string): Components {
  return {
    p: ({ node, children }) => {
      const kids = node?.children ?? []
      const onlyImage = kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img'
      return onlyImage ? <>{children}</> : <p>{children}</p>
    },
    img: ({ src, alt, title }) => (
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

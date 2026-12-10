import { withSrc } from '../../data/guides'
import { type ToolMeta } from '../../data/tools'
import { getSignupUrl } from '../../lib/appUrl'
import { TOOL_COMPONENTS } from '../../tools'
import { ClosingCta } from './ClosingCta'
import { SplitHero } from './SplitHero'

/** The tool body, without page meta. ToolPage and the review reader both use this. */
export function ToolArticle({ tool }: { tool: ToolMeta }) {
  const Tool = TOOL_COMPONENTS[tool.slug]
  if (!Tool) return <p className="site-lead">This tool has no page yet.</p>

  return (
    <>
      <SplitHero
        lead={tool.title}
        aside={<p className="site-lead">{tool.description}</p>}
        breadcrumb={[
          { label: 'AdRender', to: '/' },
          { label: 'Free tools', to: '/tools' },
          { label: tool.title },
        ]}
      />
      <section className="site-section">
        <div className="site-column">
          <Tool />
        </div>
      </section>
      <ClosingCta
        lead="Stop stitching tools together."
        sentence="Your brand goes in. Hundreds of ads come out. Free to start, no card required."
        href={withSrc(getSignupUrl(), `tool-${tool.slug}`)}
        label="Start free"
      />
    </>
  )
}

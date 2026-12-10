import { LinkTable } from '../components/site/LinkTable'
import { SplitHero } from '../components/site/SplitHero'
import { PageMeta } from '../components/PageMeta'
import { publishedTools, toolPath } from '../data/tools'

const TITLE = 'Free tools — AdRender'
const DESCRIPTION = 'Free tools for people who make ads: sizes, limits and quick calculators.'

export function ToolsIndexPage() {
  const empty = publishedTools.length === 0
  return (
    <>
      <PageMeta title={TITLE} description={DESCRIPTION} path="/tools" />
      {/* Until the first tool is published the index stays out of search. */}
      {empty ? <meta name="robots" content="noindex, nofollow" /> : null}
      <SplitHero lead="Free tools" aside={<p className="site-lead">Small tools for people who make ads.</p>} />
      <section className="site-section">
        <div className="site-column">
          {empty ? (
            <p className="site-lead">The first tools are being built.</p>
          ) : (
            <LinkTable
              label="Free tools"
              rows={publishedTools.map((tool) => ({
                title: tool.title,
                description: tool.description,
                to: toolPath(tool.slug),
              }))}
            />
          )}
        </div>
      </section>
    </>
  )
}

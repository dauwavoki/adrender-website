import { BrandLogoLink } from '../components/BrandLogoLink'
import { Footer } from '../components/Footer'
import { PageMeta } from '../components/PageMeta'
import { formatGuideDate, guidePath, reviewGuides } from '../data/guides'
import { reviewTools, toolPath } from '../data/tools'

const TITLE = 'Articles review — AdRender'
const DESCRIPTION = 'Admin review list for guides and tools that are live but not published.'

type Row = {
  kind: 'Guide' | 'Tool'
  title: string
  category: string
  date: string
  to: string
  /** "Batch 1 · #1", or empty when the article has no batch yet. */
  label: string
  batch: number
  order: number
}

/**
 * Admin review page (permanent, same idea as /tutorials-test). Lists every guide and tool with review: true.
 * Logo-only header, not linked from anywhere, not in the sitemap, noindex.
 * Publishing = set review to false in the file.
 */
export function ArticlesReviewPage() {
  const rows: Row[] = [
    ...reviewGuides.map((guide) => ({
      kind: 'Guide' as const,
      title: guide.title,
      category: guide.category,
      date: guide.date,
      to: guidePath(guide.slug),
      label: guide.batch > 0 && guide.order > 0 ? `Batch ${guide.batch} · #${guide.order}` : '',
      batch: guide.batch,
      order: guide.order,
    })),
    ...reviewTools.map((tool) => ({
      kind: 'Tool' as const,
      title: tool.title,
      category: tool.category,
      date: tool.date,
      to: toolPath(tool.slug),
      label: '',
      batch: 0,
      order: 0,
    })),
  ].sort((a, b) => {
    // Numbered articles first, by batch then order, so Mark can reply by number. Everything else after, newest first.
    const aNumbered = a.batch > 0 && a.order > 0
    const bNumbered = b.batch > 0 && b.order > 0
    if (aNumbered !== bNumbered) return aNumbered ? -1 : 1
    if (aNumbered && bNumbered) return a.batch - b.batch || a.order - b.order
    return b.date.localeCompare(a.date) || a.title.localeCompare(b.title)
  })

  return (
    <div className="site-root">
      <div className="site-rail site-rail-left" aria-hidden />
      <div className="site-rail site-rail-right" aria-hidden />
      <PageMeta title={TITLE} description={DESCRIPTION} path="/articles-review" />
      <meta name="robots" content="noindex, nofollow" />
      <header className="site-header">
        <div className="site-column site-header-inner">
          <BrandLogoLink variant="nav" />
        </div>
      </header>
      <main className="site-main">
        <section className="site-section">
          <div className="site-column">
            <h1 className="scv2-admin-title">Articles review</h1>
            <p className="site-lead">
              Guides and tools with review: true. They are live at their final address but left out of the Guides and
              Tools indexes, menus, related links, sitemap and llms.txt, and carry noindex.
            </p>
            {rows.length === 0 ? (
              <p className="site-meta" style={{ marginTop: 24 }}>
                Nothing waiting for review.
              </p>
            ) : (
              <div className="blog-table-wrap" style={{ marginTop: 24 }}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Number</th>
                      <th scope="col">Title</th>
                      <th scope="col">Type</th>
                      <th scope="col">Category</th>
                      <th scope="col">Date</th>
                      <th scope="col">Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.to}>
                        <td>{row.label}</td>
                        <td>{row.title}</td>
                        <td>{row.kind}</td>
                        <td>{row.category}</td>
                        <td>{formatGuideDate(row.date)}</td>
                        <td>
                          <a href={row.to}>{row.to}</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

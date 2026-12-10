import { Link } from 'react-router-dom'
import { GuideCover } from '../components/site/GuideCover'
import { SplitHero } from '../components/site/SplitHero'
import { PageMeta } from '../components/PageMeta'
import { formatGuideDate, guidePath, guidesByCategory, publishedGuides } from '../data/guides'

const TITLE = 'Guides — AdRender'
const DESCRIPTION =
  'Step-by-step guides for making image and video ads: how to do the job in other tools, platform and format specs, ad testing and Shopify.'

export function GuidesIndexPage() {
  const groups = guidesByCategory()
  const empty = publishedGuides.length === 0

  return (
    <>
      <PageMeta title={TITLE} description={DESCRIPTION} path="/guides" />
      {/* Until the first guide is published the hub stays out of search. */}
      {empty ? <meta name="robots" content="noindex, nofollow" /> : null}
      <SplitHero
        lead="Guides"
        aside={<p className="site-lead">Practical, step-by-step guides for making image and video ads.</p>}
      />
      {empty ? (
        <section className="site-section">
          <div className="site-column">
            <p className="site-lead">The first guides are being written.</p>
          </div>
        </section>
      ) : (
        groups.map((group) => (
          <section key={group.category} className="site-section" aria-labelledby={`guides-${group.category}`}>
            <div className="site-column">
              <h2 id={`guides-${group.category}`} className="site-h3" style={{ marginBottom: 16 }}>
                {group.category}
              </h2>
              <div className="site-card-grid cols-3">
                {group.guides.map((guide) => (
                  <Link key={guide.slug} to={guidePath(guide.slug)} className="site-post-card">
                    <GuideCover category={guide.category} variant="card" />
                    <div className="copy">
                      <div className="blog-card-kicker">
                        <time dateTime={guide.date} className="site-meta">
                          {formatGuideDate(guide.date)}
                        </time>
                      </div>
                      <h3>{guide.title}</h3>
                      <p>{guide.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))
      )}
    </>
  )
}

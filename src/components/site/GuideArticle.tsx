import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatGuideDate, resolveRelated, withGuideSrc, type Guide } from '../../data/guides'
import { getSignupUrl } from '../../lib/appUrl'
import { ClosingCta } from './ClosingCta'
import { GuideCover } from './GuideCover'
import { guideMarkdownComponents } from './guideMarkdown'
import { LinkTable } from './LinkTable'

/** The guide body, without page meta. GuidePage and the review reader both use this. */
export function GuideArticle({ guide }: { guide: Guide }) {
  const related = resolveRelated(guide.related, guide.slug)

  return (
    <>
      <article className="site-section blog-post">
        <div className="site-column">
          <GuideCover
            category={guide.category}
            variant="banner"
            title={guide.title}
            dateTime={guide.date}
            dateLabel={formatGuideDate(guide.date)}
            checked={guide.checked}
          />
        </div>
        <div className="site-blog-body">
          <div className="blog-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={guideMarkdownComponents(guide.slug)}>
              {guide.content}
            </ReactMarkdown>
            {guide.faq.length > 0 ? (
              <section aria-labelledby="guide-faq">
                <h2 id="guide-faq">Frequently asked questions</h2>
                {guide.faq.map((item) => (
                  <div key={item.q}>
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </section>
            ) : null}
          </div>
        </div>
      </article>
      {related.length > 0 ? (
        <section className="site-section">
          <div className="site-column">
            <h2 className="site-h3">Related</h2>
            <div style={{ marginTop: 16 }}>
              <LinkTable rows={related} label="Related" />
            </div>
          </div>
        </section>
      ) : null}
      <ClosingCta
        lead="Stop stitching tools together."
        sentence="Your brand goes in. Hundreds of ads come out. Free to start, no card required."
        href={withGuideSrc(getSignupUrl(), guide.slug)}
        label="Start free"
      />
    </>
  )
}

import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Check, Desktop, DeviceMobile } from '@phosphor-icons/react'
import { PageMeta } from '../components/PageMeta'
import { Breadcrumb } from '../components/site/SplitHero'
import { cx } from '../components/site/cx'
import { TutorialPlayer } from '../components/ShowcaseTest/TutorialsBrowser'
import { usePhoneWidth, useWarmStills } from '../components/ShowcaseTest/engine/hooks'
import { TUTORIAL_PAGES, tutorialPagePath } from '../components/ShowcaseTest/tutorials'
import { absoluteSiteUrl, DEFAULT_SHARE_IMAGE } from '../lib/site'
import '../components/Showcase/Showcase.css'
import '../components/ShowcaseTest/v2.css'

type View = 'desktop' | 'phone'

/** The tutorials went public on /tutorials on this date (Dec 2 2026). Used as the video's upload date. */
const TUTORIAL_UPLOAD_DATE = '2026-12-02'

const VIEWS: { id: View; label: string; icon: typeof Desktop }[] = [
  { id: 'desktop', label: 'Desktop', icon: Desktop },
  { id: 'phone', label: 'Phone', icon: DeviceMobile },
]

/** ISO 8601 duration, e.g. PT2M12S. */
function isoDuration(totalSeconds: number): string {
  const total = Math.round(totalSeconds)
  return `PT${Math.floor(total / 60)}M${total % 60}S`
}

const seconds = (value: number) => {
  const total = Math.round(value)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

/**
 * One tutorial on its own URL: the same player as /tutorials, plus a text version
 * (what you will learn, the steps, and the on-screen step captions).
 */
export function TutorialPage() {
  const { id } = useParams<{ id: string }>()
  const tutorial = TUTORIAL_PAGES.find((t) => t.id === id)
  const phone = usePhoneWidth()
  const [picked, setPicked] = useState<View | null>(null)
  useWarmStills()

  if (!tutorial || !tutorial.stories) return <Navigate to="/tutorials" replace />

  const view: View = picked ?? (phone ? 'phone' : 'desktop')
  const path = tutorialPagePath(tutorial.id)
  const url = absoluteSiteUrl(path)
  const length = tutorial.stories[view].duration
  const captions = view === 'phone' ? (tutorial.phoneCaptions ?? tutorial.captions) : tutorial.captions
  const others = TUTORIAL_PAGES.filter((t) => t.id !== tutorial.id)

  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: tutorial.title,
      description: tutorial.summary,
      thumbnailUrl: [DEFAULT_SHARE_IMAGE],
      uploadDate: TUTORIAL_UPLOAD_DATE,
      duration: isoDuration(tutorial.stories.desktop.duration),
      url,
      publisher: { '@type': 'Organization', name: 'AdRender' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AdRender', item: absoluteSiteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Tutorials', item: absoluteSiteUrl('/tutorials') },
        { '@type': 'ListItem', position: 3, name: tutorial.title, item: url },
      ],
    },
  ]).replace(/</g, '\\u003c')

  return (
    <>
      <PageMeta title={`${tutorial.title} — AdRender Tutorials`} description={tutorial.summary} path={path} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <section className="site-section sc-tv-page">
        <div className="site-column">
          <Breadcrumb
            items={[{ label: 'AdRender', to: '/' }, { label: 'Tutorials', to: '/tutorials' }, { label: tutorial.title }]}
          />
          <div className={cx('sc-tv sc-v2', `is-view-${view}`)}>
            <div className="sc-tv-main">
              <h1 className="sc-tv-title">{tutorial.title}</h1>
              <p className="sc-tv-summary">{tutorial.summary}</p>
              <div className="sc-tutorial-bar">
                <div className="sc-tutorial-views" role="radiogroup" aria-label="Video size">
                  {VIEWS.map(({ id: viewId, label, icon: Icon }) => (
                    <button
                      key={viewId}
                      type="button"
                      role="radio"
                      aria-checked={view === viewId}
                      className={cx('sc-tutorial-view', view === viewId && 'is-on')}
                      onClick={() => setPicked(viewId)}
                    >
                      <Icon size={16} aria-hidden />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className={cx('sc-tutorial-stage', `is-${view}`)}>
                <div className="sc-tutorial-frame">
                  <TutorialPlayer key={`${tutorial.id}-${view}`} tutorial={tutorial} view={view} contain={false} />
                </div>
              </div>

              <div className="sc-tv-info">
                <p className="sc-tv-meta">
                  {seconds(length)} · {view === 'phone' ? 'Phone' : 'Desktop'} view
                </p>
                <h2 className="sc-tv-h">Text version</h2>
                <p className="sc-tv-summary">{tutorial.summary}</p>
                {tutorial.learn ? (
                  <>
                    <h3 className="sc-tv-h">What you will learn</h3>
                    <ul className="sc-tv-list">
                      {tutorial.learn.map((item) => (
                        <li key={item}>
                          <Check size={14} aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {tutorial.steps ? (
                  <>
                    <h3 className="sc-tv-h">Steps</h3>
                    <ol className="sc-tv-steps">
                      {tutorial.steps.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </>
                ) : null}
                {captions && captions.length > 0 ? (
                  <>
                    <h3 className="sc-tv-h">What the video shows</h3>
                    <ol className="sc-tv-steps">
                      {captions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </>
                ) : null}
                <p className="sc-tv-summary">
                  <Link to={`/tutorials?v=${tutorial.id}`} className="site-inline-link">
                    Open in the full tutorials player
                  </Link>
                </p>
              </div>
            </div>

            <aside className="sc-tv-side" aria-label="More tutorials">
              <ul className="sc-tv-items">
                {others.map((item) => (
                  <li key={item.id}>
                    <Link to={tutorialPagePath(item.id)} className="sc-tv-item">
                      <span className="sc-tv-item-title">{item.title}</span>
                      <span className="sc-tv-item-meta">{item.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

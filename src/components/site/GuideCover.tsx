import { ChartBar, FrameCorners, ListChecks, Package, Storefront, TestTube, Wrench, type Icon } from '@phosphor-icons/react'
import type { GuideCategory } from '../../data/guides'
import type { CoverTone } from '../../data/blogCovers'
import { cx } from './cx'

type CoverSpec = { toneA: CoverTone; toneB: CoverTone; icon: Icon; side: 'left' | 'right' }

/** Same code-built cover as blog posts, one look per guide category. */
const COVERS: Record<GuideCategory, CoverSpec> = {
  'Make ads in other tools': { toneA: 'violet', toneB: 'orange', icon: Wrench, side: 'right' },
  'Platform and format guides': { toneA: 'blue', toneB: 'green', icon: ChartBar, side: 'left' },
  'Ad ops and testing': { toneA: 'amber', toneB: 'blue', icon: TestTube, side: 'right' },
  Shopify: { toneA: 'green', toneB: 'blue', icon: Storefront, side: 'left' },
  Sizes: { toneA: 'orange', toneB: 'violet', icon: FrameCorners, side: 'right' },
  'Ad packs': { toneA: 'violet', toneB: 'green', icon: Package, side: 'left' },
  'Best tools and alternatives': { toneA: 'blue', toneB: 'violet', icon: ListChecks, side: 'left' },
}

type GuideCoverProps = {
  category: GuideCategory
  variant: 'card' | 'banner'
  title?: string
  dateTime?: string
  dateLabel?: string
  checked?: string
  /** Breadcrumb target for the banner. Defaults to the Guides hub. */
  hubHref?: string
  hubLabel?: string
}

/** Mirrors BlogCover (same classes), so guides look like blog posts. The banner carries the page's only H1. */
export function GuideCover({
  category,
  variant,
  title,
  dateTime,
  dateLabel,
  checked,
  hubHref = '/guides',
  hubLabel = 'Guides',
}: GuideCoverProps) {
  const cover = COVERS[category]
  const Glyph = cover.icon
  const side = cover.side === 'left' ? 'is-left' : 'is-right'

  const art = (
    <>
      <span className="blog-cover-icon">
        <Glyph weight="regular" />
      </span>
      <img className="blog-cover-mark" src="/brand/logo/adrender-logo.svg" alt="" width={25} height={24} />
    </>
  )

  if (variant === 'card') {
    return (
      <div className={cx('blog-cover', 'is-card', side)} data-a={cover.toneA} data-b={cover.toneB} aria-hidden="true">
        {art}
        <p className="blog-cover-label">{category}</p>
      </div>
    )
  }

  return (
    <header className={cx('blog-cover', 'is-banner', side)} data-a={cover.toneA} data-b={cover.toneB}>
      <div className="blog-cover-art" aria-hidden="true">
        {art}
      </div>
      <div className="blog-cover-copy">
        <nav className="site-breadcrumb blog-cover-crumb" aria-label="Breadcrumb">
          <a href="/">AdRender</a>
          <span aria-hidden="true"> / </span>
          <a href={hubHref}>{hubLabel}</a>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{title}</span>
        </nav>
        <div className="blog-cover-text">
          <p className="blog-cover-label" aria-hidden="true">
            {category}
          </p>
          <h1 className="blog-cover-title">{title}</h1>
          {dateLabel ? (
            <div className="blog-cover-meta">
              <p className="site-meta blog-cover-date">
                <time dateTime={dateTime}>{dateLabel}</time>
                {checked ? <span> · Checked {checked}</span> : null}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}

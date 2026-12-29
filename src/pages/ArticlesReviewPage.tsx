import { useEffect, useState, useSyncExternalStore } from 'react'
import type { MouseEvent } from 'react'
import { BrandLogoLink } from '../components/BrandLogoLink'
import { ComparisonArticle } from '../components/ComparisonPage'
import { PageMeta } from '../components/PageMeta'
import { GuideArticle } from '../components/site/GuideArticle'
import { ToolArticle } from '../components/site/ToolArticle'
import { ToolsShowcase } from '../components/site/ToolsShowcase'
import { comparisonPath, getComparisonBySlug, reviewComparisons } from '../data/comparisons'
import { getGuideBySlug, guidePath, reviewGuides } from '../data/guides'
import { getToolBySlug, reviewTools, toolPath, tools } from '../data/tools'

const TITLE = 'Articles review — AdRender'
const DESCRIPTION = 'Admin review list for guides, tools and comparisons that are live but not published.'

type Kind = 'Guide' | 'Tool' | 'Comparison' | 'Page'

type Row = {
  kind: Kind
  slug: string
  title: string
  category: string
  to: string
  /** "Batch 1 · #1", or empty when the article has no batch yet. */
  label: string
  batch: number
  order: number
}

type Filters = {
  batch: string
  kind: string
  category: string
}

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

function currentToken() {
  return new URLSearchParams(window.location.search).get('a') ?? ''
}

/** Empty on the server and during hydration, so the prerendered first article matches. */
function serverToken() {
  return ''
}

function emitSelection() {
  listeners.forEach((listener) => listener())
}

function writeSelection(token: string) {
  const url = new URL(window.location.href)
  if (url.searchParams.get('a') === token) return
  url.searchParams.set('a', token)
  const query = url.searchParams.toString()
  window.history.pushState(null, '', `${url.pathname}?${query}`)
  emitSelection()
}

/**
 * Numbered articles first: the newest batch on top, guides before the rest of that batch, then by order,
 * so the list starts Batch 9 · #1, #2, #3.
 * Articles with no batch yet come after, by title.
 */
function compareRows(a: Row, b: Row) {
  const aNumbered = a.batch > 0 && a.order > 0
  const bNumbered = b.batch > 0 && b.order > 0
  if (aNumbered !== bNumbered) return aNumbered ? -1 : 1
  if (aNumbered && bNumbered) {
    return b.batch - a.batch || Number(a.kind !== 'Guide') - Number(b.kind !== 'Guide') || a.order - b.order
  }
  return a.title.localeCompare(b.title)
}

function buildRows(): Row[] {
  const rows: Row[] = [
    ...reviewGuides.map((guide) => ({
      kind: 'Guide' as const,
      slug: guide.slug,
      title: guide.title,
      category: guide.category,
      to: guidePath(guide.slug),
      label: guide.batch > 0 && guide.order > 0 ? `Batch ${guide.batch} · #${guide.order}` : '',
      batch: guide.batch,
      order: guide.order,
    })),
    ...reviewTools.map((tool) => ({
      kind: 'Tool' as const,
      slug: tool.slug,
      title: tool.title,
      category: tool.category,
      to: toolPath(tool.slug),
      label: '',
      batch: 0,
      order: 0,
    })),
    ...reviewComparisons.map((comparison) => {
      const batch = comparison.batch ?? 0
      const order = comparison.order ?? 0
      return {
        kind: 'Comparison' as const,
        slug: comparison.slug,
        title: `AdRender vs ${comparison.competitor}`,
        category: 'Comparison',
        to: comparisonPath(comparison.slug),
        label: batch > 0 && order > 0 ? `Batch ${batch} · #${order}` : '',
        batch,
        order,
      }
    }),
    // The Free tools page in its new layout, with every tool, published or not (Dec 15 2026).
    {
      kind: 'Page' as const,
      slug: 'free-tools-page',
      title: 'Free tools page (new layout)',
      category: 'Page',
      to: '/tools',
      label: '',
      batch: 0,
      order: 0,
    },
  ]
  rows.sort(compareRows)
  return rows
}

/** Slug in the query. If a guide and a tool ever share a slug, prefix the kind. */
function tokenFor(row: Row, rows: Row[]) {
  const shared = rows.some((other) => other.slug === row.slug && other.kind !== row.kind)
  return shared ? `${row.kind.toLowerCase()}:${row.slug}` : row.slug
}

function rowByToken(rows: Row[], token: string) {
  if (!token) return undefined
  return rows.find((row) => tokenFor(row, rows) === token)
}

function applyFilters(rows: Row[], filters: Filters) {
  return rows.filter((row) => {
    if (filters.batch !== 'all' && String(row.batch) !== filters.batch) return false
    if (filters.kind !== 'all' && row.kind !== filters.kind) return false
    if (filters.category !== 'all' && row.category !== filters.category) return false
    return true
  })
}

function countLabel(count: number) {
  return count === 1 ? '1 article' : `${count} articles`
}

function plainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

const ROWS = buildRows()

/**
 * Admin review reader. Logo-only header, not linked from anywhere, not in the sitemap, noindex.
 * The list is real links to each article, so it still works with JavaScript off.
 * With JavaScript, a click opens the article in the right pane and stores ?a=<slug>.
 * The article component is rendered here (not framed): vercel.json sends X-Frame-Options: DENY.
 */
export function ArticlesReviewPage() {
  const token = useSyncExternalStore(subscribe, currentToken, serverToken)
  const [filters, setFilters] = useState<Filters>({ batch: 'all', kind: 'all', category: 'all' })
  const [phoneOpen, setPhoneOpen] = useState(false)

  const filtered = applyFilters(ROWS, filters)
  const selected = rowByToken(ROWS, token) ?? ROWS[0]

  useEffect(() => {
    if (!window.matchMedia('(max-width: 767px)').matches) return
    setPhoneOpen(Boolean(token))
  }, [token])

  useEffect(() => {
    const current = document.querySelector<HTMLAnchorElement>('.review-row[aria-current="true"]')
    current?.scrollIntoView({ block: 'nearest' })
  }, [selected?.to])

  const batches = [...new Set(ROWS.map((row) => row.batch).filter((batch) => batch > 0))].sort((a, b) => b - a)
  const categories = [...new Set(ROWS.map((row) => row.category))].sort((a, b) => a.localeCompare(b))

  function openRow(row: Row, event: MouseEvent<HTMLAnchorElement>) {
    if (!plainClick(event)) return
    event.preventDefault()
    writeSelection(tokenFor(row, ROWS))
    setPhoneOpen(true)
  }

  return (
    <div className={phoneOpen ? 'site-root review-page is-reading' : 'site-root review-page'}>
      <div className="site-rail site-rail-left" aria-hidden />
      <div className="site-rail site-rail-right" aria-hidden />
      <PageMeta title={TITLE} description={DESCRIPTION} path="/articles-review" />
      <meta name="robots" content="noindex, nofollow" />
      <header className="site-header">
        <div className="site-column site-header-inner">
          <BrandLogoLink variant="nav" />
        </div>
      </header>
      <main className="site-main review-workspace">
        <section className="review-list" aria-label="Articles">
          <div className="review-list-head">
            <h1>Articles review</h1>
            <p className="review-count">{countLabel(filtered.length)}</p>
            <p className="review-note">Live at their address, noindex, and left out of menus.</p>
            {ROWS.length > 0 ? (
              <div className="review-filters">
                <label className="review-field">
                  Batch
                  <select
                    value={filters.batch}
                    onChange={(event) => setFilters((current) => ({ ...current, batch: event.target.value }))}
                  >
                    <option value="all">All</option>
                    {batches.map((batch) => (
                      <option key={batch} value={String(batch)}>
                        {batch}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="review-field">
                  Type
                  <select
                    value={filters.kind}
                    onChange={(event) => setFilters((current) => ({ ...current, kind: event.target.value }))}
                  >
                    <option value="all">All</option>
                    <option value="Guide">Guide</option>
                    <option value="Tool">Tool</option>
                    <option value="Comparison">Comparison</option>
                    <option value="Page">Page</option>
                  </select>
                </label>
                <label className="review-field">
                  Category
                  <select
                    value={filters.category}
                    onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}
                  >
                    <option value="all">All</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : null}
          </div>
          <div className="review-list-scroll">
            {ROWS.length === 0 ? (
              <p className="review-empty">Nothing waiting for review.</p>
            ) : filtered.length === 0 ? (
              <p className="review-empty">No articles match</p>
            ) : (
              <ul className="review-items">
                {filtered.map((row) => {
                  const current = selected?.to === row.to
                  return (
                    <li key={row.to}>
                      <a
                        className="review-row"
                        href={row.to}
                        aria-current={current ? 'true' : undefined}
                        onClick={(event) => openRow(row, event)}
                      >
                        {row.label ? <span className="review-num">{row.label}</span> : null}
                        <span className="review-title">{row.title}</span>
                        <span className="review-kind">{row.kind}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </section>
        <section className="review-read" aria-label="Selected article">
          {selected ? (
            <>
              <div className="review-bar">
                <button type="button" className="review-back" onClick={() => setPhoneOpen(false)}>
                  Back to list
                </button>
                <span className="review-bar-num">{selected.label || selected.kind}</span>
                <span className="review-bar-path">{selected.to}</span>
                <a className="review-bar-open" href={selected.to} target="_blank" rel="noopener noreferrer">
                  Open in new tab
                </a>
              </div>
              <ArticlePane row={selected} />
            </>
          ) : (
            <p className="review-empty">Nothing waiting for review.</p>
          )}
        </section>
      </main>
    </div>
  )
}

function ArticlePane({ row }: { row: Row }) {
  if (row.kind === 'Guide') {
    const guide = getGuideBySlug(row.slug)
    if (!guide) return <p className="review-empty">No articles match</p>
    return (
      <div className="review-article" key={row.to}>
        <GuideArticle guide={guide} />
      </div>
    )
  }
  if (row.kind === 'Comparison') {
    const comparison = getComparisonBySlug(row.slug)
    if (!comparison) return <p className="review-empty">No articles match</p>
    return (
      <div className="review-article" key={row.to}>
        <ComparisonArticle
          competitor={comparison.competitor}
          competitorUrl={comparison.competitorUrl}
          subheadline={comparison.subheadline}
          path={comparisonPath(comparison.slug)}
          rows={comparison.rows}
          cards={comparison.cards}
        />
      </div>
    )
  }
  if (row.kind === 'Page') {
    return (
      <div className="review-article" key={row.to}>
        <ToolsShowcase tools={tools} />
      </div>
    )
  }
  const tool = getToolBySlug(row.slug)
  if (!tool) return <p className="review-empty">No articles match</p>
  return (
    <div className="review-article" key={row.to}>
      <ToolArticle tool={tool} />
    </div>
  )
}

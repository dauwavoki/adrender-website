import { useId, useState, type FormEvent } from 'react'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'
import { browseTemplates, type LibraryAd } from '../lib/freeToolTry'

const SRC = 'tool-ad-template-library'
const PER_BRAND = 2

function brandKey(ad: LibraryAd): string {
  return (ad.brand ?? '').trim().toLowerCase() || ad.image
}

const NICHES = [
  ['', 'All niches'],
  ['beauty', 'Beauty'],
  ['fashion', 'Fashion'],
  ['accessories', 'Accessories'],
  ['jewelry/watches', 'Jewelry and watches'],
  ['health/wellness', 'Health and wellness'],
  ['food/drink', 'Food and drink'],
  ['home/garden', 'Home and garden'],
  ['kids/baby', 'Kids and baby'],
  ['pets', 'Pets'],
  ['sports/outdoors', 'Sports and outdoors'],
  ['tech', 'Tech'],
  ['app/software', 'Apps and software'],
  ['service business', 'Service business'],
  ['business/professional', 'Business'],
  ['education', 'Education'],
  ['book/publishing', 'Books'],
  ['travel', 'Travel'],
  ['automotive', 'Automotive'],
  ['real estate', 'Real estate'],
  ['finance', 'Finance'],
] as const

/** Template library: a slice of the app's ad library, longest-running ads first. */
export function TemplateLibrary() {
  const id = useId()
  const [niche, setNiche] = useState('')
  const [q, setQ] = useState('')
  const [ads, setAds] = useState<LibraryAd[]>([])
  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [busy, setBusy] = useState(false)
  const [searched, setSearched] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const signupHref = withSrc(getSignupUrl(), SRC)

  async function load(next: number) {
    setBusy(true)
    setNote(null)
    // At most PER_BRAND ads from one brand, so one advertiser can't fill the page. Reads up to
    // 4 pages of the library to find enough different brands.
    const kept: LibraryAd[] = next === 0 ? [] : [...ads]
    const counts = new Map<string, number>()
    for (const ad of kept) counts.set(brandKey(ad), (counts.get(brandKey(ad)) ?? 0) + 1)
    const before = kept.length
    let at = next
    let more = false
    let failed: string | null = null
    for (let i = 0; i < 4; i++) {
      const result = await browseTemplates({ niche: niche || undefined, q: q.trim() || undefined, offset: at })
      if (!result.ok) {
        failed = result.limit ? 'You have looked through a lot of ads today. Sign up free to keep browsing.' : result.message
        break
      }
      for (const ad of result.templates) {
        const key = brandKey(ad)
        const n = counts.get(key) ?? 0
        if (n >= PER_BRAND) continue
        counts.set(key, n + 1)
        kept.push(ad)
      }
      more = result.hasMore
      if (kept.length - before >= 12 || !more) break
      at += 24
    }
    setBusy(false)
    setSearched(true)
    setAds(kept)
    setOffset(at)
    setHasMore(more && !failed)
    if (failed) setNote(failed)
  }

  function onSearch(event: FormEvent) {
    event.preventDefault()
    void load(0)
  }

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-find`}>
        <h2 id={`${id}-find`} className="site-h3">
          Find ads that work in your niche
        </h2>
        <form className="tool-scan-form" onSubmit={onSearch}>
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-niche`}>
              Niche
            </label>
            <select
              id={`${id}-niche`}
              className="site-input tool-select"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            >
              {NICHES.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="site-field tool-scan-field">
            <label className="site-label" htmlFor={`${id}-q`}>
              Search words (optional)
            </label>
            <input
              id={`${id}-q`}
              className="site-input"
              type="text"
              maxLength={60}
              placeholder="serum, sneakers, candle"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <button type="submit" className="site-btn site-btn-primary" disabled={busy}>
            {busy && offset === 0 ? 'Searching…' : 'Show ads'}
          </button>
        </form>
        <p className="tool-hint">
          Real image ads from AdRender’s library, longest running first. An ad that has run for months is usually one
          that pays for itself.
        </p>
        {note ? (
          <p className="tool-hint" aria-live="polite">
            {note} <a href={signupHref}>Sign up free</a>
          </p>
        ) : null}
        {searched && ads.length === 0 && !busy && !note ? (
          <p className="tool-empty">No ads matched. Try another niche or fewer words.</p>
        ) : null}
        {ads.length > 0 ? (
          <>
            <ul className="tool-products tool-library" aria-label="Ads">
              {ads.map((ad, i) => (
                <li key={`${ad.image}-${i}`} className="tool-product">
                  <span className="tool-product-img tool-library-img">
                    <img src={ad.image} alt={ad.brand ? `Ad by ${ad.brand}` : 'Ad'} loading="lazy" />
                  </span>
                  <span className="tool-product-name">{ad.brand ?? 'Brand'}</span>
                  {ad.running_days ? (
                    <span className="tool-sub num">Running {ad.running_days} days</span>
                  ) : null}
                  <a className="tool-link" href={signupHref}>
                    Make this my ad
                  </a>
                </li>
              ))}
            </ul>
            {hasMore ? (
              <button
                type="button"
                className="site-btn site-btn-secondary"
                disabled={busy}
                onClick={() => void load(offset + 24)}
              >
                {busy ? 'Loading…' : 'Show more'}
              </button>
            ) : (
              <p className="tool-hint">
                The free library stops here. The app has 100M+ ads, with filters for platform, runtime, market and
                video. <a href={signupHref}>Sign up free</a>
              </p>
            )}
          </>
        ) : null}
      </section>
    </div>
  )
}

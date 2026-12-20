import { currentAffiliateRef } from './affiliateRef'

export const APP_BASE = 'https://app.adrender.app'

const ATTR_PARAMS = ['src', 'utm_source', 'utm_medium', 'utm_campaign'] as const
const ATTR_STORAGE_KEY = 'adrender.attribution'

type AttrKey = (typeof ATTR_PARAMS)[number]
type AttrBag = Partial<Record<AttrKey, string>>

function readStoredAttribution(): AttrBag {
  try {
    const raw = sessionStorage.getItem(ATTR_STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return {}
    const bag: AttrBag = {}
    for (const key of ATTR_PARAMS) {
      const value = (parsed as Record<string, unknown>)[key]
      if (typeof value === 'string' && value) bag[key] = value
    }
    return bag
  } catch {
    return {}
  }
}

function writeStoredAttribution(bag: AttrBag) {
  try {
    sessionStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify(bag))
  } catch {
    // Private mode / quota — forwarding from the current URL still works.
  }
}

/** Implicit src from comparison / landing / solutions paths when none is set. */
function defaultSrcFromPath(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, '') || '/'
  const guide = /^\/guides\/([^/]+)$/.exec(path)
  if (guide) return `guide-${guide[1]}`
  if (/^\/vs-/.test(path) || /^\/lp\//.test(path) || /^\/solutions\//.test(path)) {
    return path.slice(1)
  }
  return null
}

/** Hosts that are our own or part of sign-in / pay flows, never a traffic source. */
const IGNORED_REFERRER_HOSTS = ['adrender.app', 'stripe.com', 'accounts.google.com', 'shopify.com', 'myshopify.com', 'vercel.app']

/**
 * Fallback src when the link had none and the page sets none: ad click ids first
 * (Meta fbclid, Google gclid/gbraid/wbraid, TikTok ttclid, Microsoft msclkid),
 * then utm_source, then the referring site as `via-<host>`. Null = direct visit.
 * Same rules as the app's fallbackSignupSource.
 */
export function fallbackSrc(search: URLSearchParams, referrer: string): string | null {
  if (search.get('fbclid')) return 'meta-ad'
  if (search.get('gclid') || search.get('gbraid') || search.get('wbraid')) return 'google-ad'
  if (search.get('ttclid')) return 'tiktok-ad'
  if (search.get('msclkid')) return 'bing-ad'
  const utm = (search.get('utm_source') ?? '').trim()
  if (utm && !/\s/.test(utm) && utm.length <= 256) return utm
  try {
    if (!referrer) return null
    const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, '')
    if (!host) return null
    if (IGNORED_REFERRER_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return null
    return `via-${host}`
  } catch {
    return null
  }
}

/**
 * Start Free / app deep links. Forwards `?ref=` from the current page when present
 * so affiliate codes stay in the URL only — never rendered as visible text.
 *
 * Also forwards marketing attribution (`src`, `utm_source`, `utm_medium`, `utm_campaign`)
 * from the current query string, falling back to values persisted in sessionStorage so
 * SPA navigation does not drop them. When no src is set, comparison / landing / solutions
 * pages default src from the path (e.g. `/vs-adcreative` → `src=vs-adcreative`).
 */
export function getAppUrl(path = ''): string {
  const url = new URL(path || '/', APP_BASE)
  if (typeof window !== 'undefined') {
    const search = new URLSearchParams(window.location.search)
    const next: AttrBag = { ...readStoredAttribution() }

    for (const key of ATTR_PARAMS) {
      const value = search.get(key)
      if (value) next[key] = value
    }

    if (!next.src) {
      const fromPath = defaultSrcFromPath(window.location.pathname)
      if (fromPath) next.src = fromPath
    }

    if (!next.src) {
      const fallback = fallbackSrc(search, typeof document !== 'undefined' ? document.referrer : '')
      if (fallback) next.src = fallback
    }

    writeStoredAttribution(next)

    for (const key of ATTR_PARAMS) {
      const value = next[key]
      if (value) url.searchParams.set(key, value)
    }

    // Affiliate link: the code on this page, or the one remembered for this
    // visit / in the adr_ref cookie, plus its click id and time so the app
    // keeps the same click (last click wins, 60-day window from the click).
    const ref = search.get('ref')
    const remembered = currentAffiliateRef()
    if (remembered && (!ref || ref.toLowerCase() === remembered.code.toLowerCase())) {
      url.searchParams.set('ref', remembered.code)
      url.searchParams.set('ref_click', remembered.clickId)
      url.searchParams.set('ref_at', String(remembered.at))
    } else if (ref) {
      url.searchParams.set('ref', ref)
    }
  }
  const href = url.toString()
  // Avoid trailing slash-only path noise for the root app URL
  return href.endsWith('/') && url.pathname === '/' && !url.search ? APP_BASE : href
}

/**
 * Marketing → app sign-up handoff.
 * Same destination the How It Works Scan box used: `getAppUrl('/signup')`,
 * which keeps affiliate `ref` and attribution params.
 * A non-empty URL is appended as `?url=` so the app can preload brand setup.
 * An empty value leaves that parameter off.
 */
export function getSignupUrl(websiteUrl?: string): string {
  const dest = new URL(getAppUrl('/signup'))
  const trimmed = (websiteUrl ?? '').trim()
  if (trimmed) dest.searchParams.set('url', trimmed)
  return dest.toString()
}

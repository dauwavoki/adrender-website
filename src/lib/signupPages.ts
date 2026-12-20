import { APP_BASE } from './appUrl'
import { currentAffiliateRef } from './affiliateRef'

/**
 * Records which website pages a signup came through, for Admin → Settings → Stats → Signups:
 *  - lp: the first adrender.app page the visitor landed on (kept 30 days on this device)
 *  - from: the page where they pressed a link into the app (Start free, Sign up, a guide link)
 * Both ride along as ?lp= and ?from= on links to app.adrender.app. The app stores them
 * with the signup source. Paths only, never query strings.
 */
const LANDING_KEY = 'adrender.landing'
const TTL_MS = 30 * 24 * 60 * 60 * 1000

function cleanPath(pathname: string): string {
  return (pathname.replace(/\/+$/, '') || '/').slice(0, 200)
}

function storedLanding(): string | null {
  try {
    const raw = localStorage.getItem(LANDING_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { path?: unknown; expiresAt?: unknown }
    if (typeof parsed.path !== 'string' || typeof parsed.expiresAt !== 'number' || Date.now() > parsed.expiresAt) {
      localStorage.removeItem(LANDING_KEY)
      return null
    }
    return parsed.path
  } catch {
    return null
  }
}

function rememberLanding(): void {
  try {
    if (storedLanding()) return
    localStorage.setItem(
      LANDING_KEY,
      JSON.stringify({ path: cleanPath(window.location.pathname), expiresAt: Date.now() + TTL_MS }),
    )
  } catch {
    // Storage unavailable: the signup page is still recorded from the click.
  }
}

/**
 * Affiliate link (adr_ref / this visit): add ref, ref_click and ref_at to an app
 * link that has no other code on it, so the app keeps the same click even when
 * the link was rendered before the page knew about it. Founder links never
 * carry an affiliate code, and a link with another code keeps its own.
 */
function addAffiliateRef(url: URL): void {
  if (url.searchParams.has('founder')) return
  const ref = currentAffiliateRef()
  if (!ref) return
  const existing = url.searchParams.get('ref')
  if (existing && existing.toLowerCase() !== ref.code.toLowerCase()) return
  url.searchParams.set('ref', ref.code)
  url.searchParams.set('ref_click', ref.clickId)
  url.searchParams.set('ref_at', String(ref.at))
}

function tagAppLink(anchor: HTMLAnchorElement): void {
  const href = anchor.getAttribute('href') ?? ''
  if (!href.startsWith(APP_BASE)) return
  try {
    const url = new URL(href)
    const lp = storedLanding()
    if (lp && !url.searchParams.has('lp')) url.searchParams.set('lp', lp)
    url.searchParams.set('from', cleanPath(window.location.pathname))
    addAffiliateRef(url)
    anchor.setAttribute('href', url.toString())
  } catch {
    // Leave the link as it is.
  }
}

/** Call once in the browser entry. Runs before the click follows the link. */
export function installSignupPageTracking(): void {
  if (typeof window === 'undefined') return
  rememberLanding()
  const onPointer = (event: Event) => {
    const target = event.target as Element | null
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null
    if (anchor) tagAppLink(anchor)
  }
  // pointerdown and keydown cover middle-click, open in new tab and Enter.
  document.addEventListener('pointerdown', onPointer, true)
  document.addEventListener('click', onPointer, true)
  document.addEventListener(
    'keydown',
    (event) => {
      if ((event as KeyboardEvent).key === 'Enter') onPointer(event)
    },
    true,
  )
}

/** For code that navigates with window.location instead of a link (the Hero scan box). */
export function withSignupPages(href: string): string {
  if (typeof window === 'undefined' || !href.startsWith(APP_BASE)) return href
  try {
    const url = new URL(href)
    const lp = storedLanding()
    if (lp && !url.searchParams.has('lp')) url.searchParams.set('lp', lp)
    url.searchParams.set('from', cleanPath(window.location.pathname))
    addAffiliateRef(url)
    return url.toString()
  } catch {
    return href
  }
}

import { consentApi } from './consent'

/**
 * Affiliate referral links on the marketing site: ?ref=CODE on any page.
 *
 * Same cookie as the app (adr_ref on .adrender.app, 60 days, value
 * v1.<CODE>.<clickId>.<unix seconds>), so a visitor who lands on a guide and
 * signs up days later on app.adrender.app is still credited. middleware.ts
 * sets it on the first page request when the visitor's cookie choice already
 * allows it (server-set, so Safari keeps it for the full 60 days). This file
 * re-checks with the device time zone, writes it after an Accept, removes it
 * when marketing cookies are off, records the click once
 * (track-affiliate-click), and keeps the referral in memory for the visit so
 * app links carry it (?ref=&ref_click=&ref_at=) even when no cookie is
 * allowed (UK/EEA/Switzerland before Accept).
 */

const COOKIE = 'adr_ref'
const MAX_AGE_S = 60 * 60 * 24 * 60
const CODE_PATTERN = /^[A-Za-z0-9_-]{2,40}$/
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const FRESH_S = 120
const TRACK_URL = 'https://oxxsgplmsqajhvjveact.supabase.co/functions/v1/track-affiliate-click'

export type AffiliateRef = { code: string; clickId: string; at: number }

let memoryRef: AffiliateRef | null = null
let listening = false

const nowS = () => Math.floor(Date.now() / 1000)

export function parseRefCookieValue(raw: string | null | undefined, now = nowS()): AffiliateRef | null {
  if (!raw) return null
  const parts = raw.split('.')
  if (parts.length !== 4 || parts[0] !== 'v1') return null
  const code = parts[1]
  const clickId = parts[2].toLowerCase()
  const at = Number(parts[3])
  if (!CODE_PATTERN.test(code) || !UUID_PATTERN.test(clickId) || !Number.isFinite(at)) return null
  if (at > now + 300 || at < now - MAX_AGE_S) return null
  return { code, clickId, at: Math.floor(at) }
}

function readCookie(): AffiliateRef | null {
  try {
    const m = document.cookie.match(/(?:^|;\s*)adr_ref=([^;]+)/)
    return parseRefCookieValue(m ? decodeURIComponent(m[1]) : null)
  } catch {
    return null
  }
}

function domainAttr(): string {
  return /(^|\.)adrender\.app$/.test(location.hostname) ? '; Domain=adrender.app' : ''
}

function writeCookie(ref: AffiliateRef) {
  const age = Math.max(0, MAX_AGE_S - (nowS() - ref.at))
  document.cookie =
    `${COOKIE}=v1.${ref.code}.${ref.clickId}.${ref.at}; Max-Age=${age}; Path=/; SameSite=Lax` +
    domainAttr() +
    (location.protocol === 'https:' ? '; Secure' : '')
}

function removeCookie() {
  try {
    document.cookie = `${COOKIE}=; Max-Age=0; Path=/`
    document.cookie = `${COOKIE}=; Max-Age=0; Path=/; Domain=adrender.app`
  } catch {
    /* ignore */
  }
}

/** True/false from the consent loader; null when it is missing (never write or delete then). */
function marketingAllowed(): boolean | null {
  const api = consentApi()
  if (!api) return null
  return api.current()?.marketing === true
}

function readGeo(): string | undefined {
  try {
    const m = document.cookie.match(/(?:^|;\s*)adr_geo=([^;]+)/)
    const c = m ? decodeURIComponent(m[1]).toUpperCase() : ''
    return /^[A-Z]{2}$/.test(c) && c !== 'XX' ? c : undefined
  } catch {
    return undefined
  }
}

function trackClick(ref: AffiliateRef) {
  try {
    void fetch(TRACK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        code: ref.code,
        clickId: ref.clickId,
        host: location.hostname,
        path: location.pathname,
        referrer: document.referrer || undefined,
        country: readGeo(),
      }),
    }).catch(() => {})
  } catch {
    /* best-effort */
  }
}

/** Call once on page load in the browser. */
export function captureAffiliateRef() {
  if (typeof window === 'undefined') return
  try {
    if (!listening) {
      listening = true
      window.addEventListener('adr-consent-change', () => {
        const allowed = marketingAllowed()
        if (allowed === true && memoryRef) writeCookie(memoryRef)
        if (allowed === false) removeCookie()
      })
    }
    const params = new URLSearchParams(window.location.search)
    const code = (params.get('ref') ?? '').trim()
    const allowed = marketingAllowed()
    if (!CODE_PATTERN.test(code)) {
      if (allowed === false) removeCookie()
      return
    }
    const now = nowS()
    const cookie = readCookie()
    const same = (r: AffiliateRef | null): r is AffiliateRef => !!r && r.code.toLowerCase() === code.toLowerCase()
    let ref: AffiliateRef
    let isNew = true
    if (same(memoryRef) && now - memoryRef.at < FRESH_S) {
      ref = memoryRef
      isNew = false
    } else if (same(cookie) && now - cookie.at < FRESH_S) {
      ref = cookie // set by middleware on this request
    } else {
      ref = { code, clickId: crypto.randomUUID(), at: now }
    }
    memoryRef = ref
    if (allowed === true) writeCookie(ref)
    else if (allowed === false) removeCookie()
    if (isNew) trackClick(ref)
  } catch {
    /* cookies unavailable — best-effort */
  }
}

/** The referral to pass to app links: this visit's, else the cookie's. */
export function currentAffiliateRef(): AffiliateRef | null {
  if (typeof window === 'undefined') return null
  if (memoryRef) return memoryRef
  if (marketingAllowed() === false) return null
  return readCookie()
}

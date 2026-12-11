import { useState, useSyncExternalStore } from 'react'
import { consentApi, type ConsentChoice } from '../lib/consent'

/**
 * Cookie banner. Client-only: the server snapshot is "closed", so SSG output and
 * the first hydration render contain nothing and hydration matches.
 *
 * Opens by itself for visitors who must opt in and have not chosen yet.
 * Anyone can reopen it from "Cookie settings" (footer, privacy page).
 * "Reject all" and "Accept all" are the same size and style on purpose.
 */
type Panel = 'closed' | 'banner' | 'settings'

let panel: Panel | null = null
let opens = 0
const listeners = new Set<() => void>()

function setPanel(next: Panel) {
  panel = next
  if (next !== 'closed') opens += 1
  listeners.forEach((fn) => fn())
}

function getPanel(): Panel {
  if (panel === null) {
    const api = consentApi()
    panel = api && api.required && !api.choice() ? 'banner' : 'closed'
  }
  return panel
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  const onOpen = () => setPanel('settings')
  window.addEventListener('adr-consent-open', onOpen)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('adr-consent-open', onOpen)
  }
}

export function CookieConsent() {
  const current = useSyncExternalStore(subscribe, getPanel, () => 'closed' as Panel)
  if (current === 'closed') return null
  return <ConsentPanel key={opens} showDetails={current === 'settings'} />
}

function ConsentPanel({ showDetails }: { showDetails: boolean }) {
  const initial = consentApi()?.choice() ?? consentApi()?.current() ?? null
  const [details, setDetails] = useState(showDetails)
  const [analytics, setAnalytics] = useState(!!initial?.analytics)
  const [marketing, setMarketing] = useState(!!initial?.marketing)

  const save = (choice: ConsentChoice) => {
    consentApi()?.save(choice)
    setPanel('closed')
  }

  return (
    <section className="cookie-consent" role="dialog" aria-labelledby="cookie-consent-title" aria-live="polite">
      <h2 id="cookie-consent-title" className="cookie-consent-title">
        Cookies
      </h2>
      <p className="cookie-consent-text">
        We&apos;d like to use cookies to see how the site is used (Google Analytics, Microsoft Clarity) and to measure
        our ads (Meta Pixel). You can change this any time under Cookie settings in the footer.{' '}
        <a href="/privacy#7">Privacy policy</a>
      </p>

      {details ? (
        <div className="cookie-consent-options">
          <label className="cookie-consent-option">
            <input type="checkbox" checked disabled />
            <span>
              <strong>Necessary</strong> Keeps the site working and remembers this choice. Always on.
            </span>
          </label>
          <label className="cookie-consent-option">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span>
              <strong>Analytics</strong> Google Analytics and Microsoft Clarity.
            </span>
          </label>
          <label className="cookie-consent-option">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            <span>
              <strong>Advertising</strong> Meta Pixel, to measure and retarget our ads.
            </span>
          </label>
        </div>
      ) : null}

      <div className="cookie-consent-actions">
        <button type="button" className="cookie-consent-btn" onClick={() => save({ analytics: false, marketing: false })}>
          Reject all
        </button>
        {details ? (
          <button type="button" className="cookie-consent-btn" onClick={() => save({ analytics, marketing })}>
            Save choices
          </button>
        ) : (
          <button type="button" className="cookie-consent-link" onClick={() => setDetails(true)}>
            Choose
          </button>
        )}
        <button type="button" className="cookie-consent-btn" onClick={() => save({ analytics: true, marketing: true })}>
          Accept all
        </button>
      </div>
    </section>
  )
}

/** Reopens the cookie panel. A button, since it opens a panel rather than a page. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className ?? 'cookie-settings-link'} onClick={() => consentApi()?.open()}>
      Cookie settings
    </button>
  )
}

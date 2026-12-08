import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { BANNER_PEEK_EVENT, banner, isBannerActive } from '../data/banner'
import { BannerDither } from './BannerDither'

function subscribe() {
  return () => {}
}

/** Live clock. Used after hydration, and for client-only renders. */
function getSnapshot() {
  return isBannerActive()
}

/**
 * Prerender decision. On the server this is the build-time clock, so an expired
 * banner is omitted from the HTML. In the browser it matches that HTML, then
 * `getSnapshot` hides it if this build is older than `banner.endsAt`.
 */
function getServerSnapshot() {
  if (typeof document === 'undefined') return isBannerActive()
  const root = document.getElementById('root')
  if (!root?.hasChildNodes()) return isBannerActive()
  return root.querySelector('.site-banner') != null
}

function BannerFace({ tabbable }: { tabbable: boolean }) {
  return (
    <>
      <BannerDither />
      <a href={banner.href} className="site-banner-promo" tabIndex={tabbable ? undefined : -1}>
        <span className="site-banner-wide">
          {banner.wide.before}
          <strong>{banner.wide.strong}</strong>
          {banner.wide.after}
          <span className="site-banner-cta">{banner.wide.cta}</span>
        </span>
        <span className="site-banner-narrow">
          {banner.narrow.before}
          <strong>{banner.narrow.strong}</strong>
          {banner.narrow.after}
        </span>
      </a>
    </>
  )
}

const PEEK_GRACE_MS = 1500
const SCROLL_THRESHOLD = 4

export function BetaBanner() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [peekOpen, setPeekOpen] = useState(false)
  const flowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visible) return

    const root = document.documentElement
    const flow = flowRef.current
    let lastY = window.scrollY
    let acc = 0
    let dirUp = false
    let hover = false
    let grace = false
    let graceTimer = 0
    let open = false
    let alive = true

    const height = () => flow?.offsetHeight || 40

    const publish = (next: boolean) => {
      root.style.setProperty('--site-banner-h', `${height()}px`)
      if (next === open) return
      open = next
      root.classList.toggle('is-banner-peek', next)
      if (alive) setPeekOpen(next)
    }

    const update = () => {
      const past = window.scrollY > height()
      publish(past && (hover || dirUp || grace))
    }

    const onScroll = () => {
      const y = window.scrollY
      acc += y - lastY
      lastY = y
      if (acc >= SCROLL_THRESHOLD) {
        dirUp = false
        acc = 0
        if (!hover) {
          grace = false
          window.clearTimeout(graceTimer)
        }
      } else if (acc <= -SCROLL_THRESHOLD) {
        dirUp = true
        acc = 0
      }
      update()
    }

    const onPeek = (event: Event) => {
      const active = Boolean((event as CustomEvent<{ active?: boolean }>).detail?.active)
      hover = active
      window.clearTimeout(graceTimer)
      if (active) {
        grace = false
      } else {
        grace = true
        graceTimer = window.setTimeout(() => {
          grace = false
          if (alive) update()
        }, PEEK_GRACE_MS)
      }
      update()
    }

    const onResize = () => {
      root.style.setProperty('--site-banner-h', `${height()}px`)
      update()
    }

    onResize()
    const resizeObserver = flow ? new ResizeObserver(onResize) : null
    if (flow && resizeObserver) resizeObserver.observe(flow)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener(BANNER_PEEK_EVENT, onPeek)
    window.addEventListener('resize', onResize)

    return () => {
      alive = false
      window.clearTimeout(graceTimer)
      resizeObserver?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener(BANNER_PEEK_EVENT, onPeek)
      window.removeEventListener('resize', onResize)
      root.classList.remove('is-banner-peek')
    }
  }, [visible])

  if (!visible) return null

  return (
    <>
      <div className="site-banner-flow" ref={flowRef}>
        <div className="site-banner is-promo" inert={peekOpen ? true : undefined}>
          <BannerFace tabbable={!peekOpen} />
        </div>
      </div>
      <div
        className="site-banner is-promo site-banner-peek"
        aria-hidden={peekOpen ? undefined : true}
        inert={peekOpen ? undefined : true}
      >
        <BannerFace tabbable={peekOpen} />
      </div>
    </>
  )
}

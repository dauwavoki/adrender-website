import { useEffect, useRef } from 'react'
import { ArrowUpRight, CaretLeft, CaretRight, Star } from '@phosphor-icons/react'
import { SplitTitle } from './site/SplitTitle'
import { REVIEWS, type Review } from '../data/reviews'

/** Auto-scroll speed in pixels per second. */
const SPEED = 32
/** How long the row waits after a visitor touches, scrolls or clicks before it moves again. */
const RESUME_MS = 3000

function ReviewCard({ review, hidden = false }: { review: Review; hidden?: boolean }) {
  const href = `https://${review.domain}`
  return (
    <figure className="rv-card" aria-hidden={hidden || undefined} inert={hidden || undefined}>
      <div className="rv-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={16} weight="fill" className={i < review.rating ? 'is-on' : undefined} aria-hidden="true" />
        ))}
      </div>
      <blockquote className="rv-quote">“{review.quote}”</blockquote>
      <figcaption className="rv-by">
        <a className="rv-logo" href={href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          <img src={`/reviews/${review.logo}.svg`} alt="" width={44} height={44} loading="lazy" decoding="async" />
        </a>
        <span className="rv-who">
          <span className="rv-name">{review.name}</span>
          <span className="rv-role">
            {review.title},{' '}
            <a className="rv-site" href={href} target="_blank" rel="noopener">
              {review.company}
              <ArrowUpRight size={13} aria-hidden="true" />
              <span className="sr-only"> ({review.domain}, opens in a new tab)</span>
            </a>
          </span>
        </span>
      </figcaption>
    </figure>
  )
}

export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null)
  const controlRef = useRef<{ step: (dir: 1 | -1) => void } | null>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let pos = track.scrollLeft
    let raf = 0
    let last = 0
    let visible = false
    let hovering = false
    let focused = false
    let heldUntil = 0
    let touching = false

    /** Width of one full set of cards (the row holds two copies so it can loop). */
    const setWidth = () => {
      const first = track.querySelector<HTMLElement>('[data-set="0"]')
      const second = track.querySelector<HTMLElement>('[data-set="1"]')
      if (!first || !second || second.offsetParent === null) return 0
      return second.offsetLeft - first.offsetLeft
    }

    const wrap = () => {
      const w = setWidth()
      if (w <= 0) return
      // Only write when looping: any write to scrollLeft cancels a smooth scroll in progress.
      if (pos >= w) pos -= w
      else if (pos < 0) pos += w
      else return
      track.scrollLeft = pos
    }

    const paused = () => motion.matches || !visible || hovering || focused || touching || performance.now() < heldUntil

    const tick = (now: number) => {
      raf = 0
      if (paused()) {
        last = 0
        schedule()
        return
      }
      if (last) {
        pos += (SPEED * (now - last)) / 1000
        const w = setWidth()
        if (w > 0 && pos >= w) pos -= w
        track.scrollLeft = pos
      }
      last = now
      schedule()
    }

    const schedule = () => {
      if (!raf && visible && !motion.matches) raf = requestAnimationFrame(tick)
    }

    const hold = () => {
      heldUntil = performance.now() + RESUME_MS
    }

    // A visitor scrolled the row themselves: follow them, then loop if needed.
    const onScroll = () => {
      if (Math.abs(track.scrollLeft - pos) > 2) {
        pos = track.scrollLeft
        hold()
      }
    }
    const onScrollEnd = () => {
      pos = track.scrollLeft
      wrap()
    }

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovering = true
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovering = false
    }
    const onDown = () => {
      touching = true
    }
    const onUp = () => {
      touching = false
      hold()
    }
    const onFocusIn = () => {
      focused = true
    }
    const onFocusOut = () => {
      focused = false
    }
    const onWheel = () => hold()

    controlRef.current = {
      step: (dir) => {
        hold()
        const card = track.querySelector<HTMLElement>('.rv-card')
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0
        const step = (card?.offsetWidth ?? 320) + gap
        const w = setWidth()
        pos = track.scrollLeft
        if (w > 0) {
          const before = pos
          if (dir < 0 && pos < step) pos += w
          if (dir > 0 && pos + step + track.clientWidth > track.scrollWidth) pos -= w
          if (pos !== before) track.scrollLeft = pos
        }
        track.scrollBy({ left: dir * step, behavior: motion.matches ? 'auto' : 'smooth' })
      },
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting)
        if (visible) schedule()
      },
      { threshold: 0.1 },
    )
    observer.observe(track)

    const setMode = () => {
      track.classList.toggle('is-auto', !motion.matches)
      schedule()
    }
    setMode()

    track.addEventListener('scroll', onScroll, { passive: true })
    track.addEventListener('scrollend', onScrollEnd)
    track.addEventListener('pointerenter', onEnter)
    track.addEventListener('pointerleave', onLeave)
    track.addEventListener('pointerdown', onDown)
    track.addEventListener('touchstart', onDown, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('touchend', onUp)
    track.addEventListener('focusin', onFocusIn)
    track.addEventListener('focusout', onFocusOut)
    track.addEventListener('wheel', onWheel, { passive: true })
    motion.addEventListener('change', setMode)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      observer.disconnect()
      controlRef.current = null
      track.removeEventListener('scroll', onScroll)
      track.removeEventListener('scrollend', onScrollEnd)
      track.removeEventListener('pointerenter', onEnter)
      track.removeEventListener('pointerleave', onLeave)
      track.removeEventListener('pointerdown', onDown)
      track.removeEventListener('touchstart', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('touchend', onUp)
      track.removeEventListener('focusin', onFocusIn)
      track.removeEventListener('focusout', onFocusOut)
      track.removeEventListener('wheel', onWheel)
      motion.removeEventListener('change', setMode)
    }
  }, [])

  return (
    <section id="reviews" className="site-section rv-section" aria-labelledby="reviews-title">
      <div className="site-column">
        <div className="rv-head">
          <SplitTitle as="h2" id="reviews-title" lead="Teams ship more ads." rest="In their own words." />
          <div className="rv-nav">
            <button type="button" className="rv-nav-btn" aria-label="Previous review" onClick={() => controlRef.current?.step(-1)}>
              <CaretLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="rv-nav-btn" aria-label="Next review" onClick={() => controlRef.current?.step(1)}>
              <CaretRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <div className="site-column rv-viewport">
        <div className="rv-track" ref={trackRef}>
          {REVIEWS.map((review, index) => (
            <div key={review.domain} className="rv-slot" data-set={index === 0 ? '0' : undefined}>
              <ReviewCard review={review} />
            </div>
          ))}
          {REVIEWS.map((review, index) => (
            <div key={`copy-${review.domain}`} className="rv-slot rv-copy" data-set={index === 0 ? '1' : undefined}>
              <ReviewCard review={review} hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

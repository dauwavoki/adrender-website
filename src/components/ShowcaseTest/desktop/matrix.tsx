import { useEffect, useRef, useState } from 'react'
import { cx } from '../../site/cx'

/**
 * The app's "matrix" text (MOTION.md 2.5): when the skill or the mode changes, the skill name on the
 * Skills button and the grey hint in the prompt box resolve from random characters, roughly left to right.
 * Each character lands at a random moment inside its slice of the timeline (70% order, 30% random).
 * Total 520ms plus 2ms per character, at most 900ms. Glyphs swap about 30 times a second.
 * Characters still scrambling are a lighter grey; a character that just landed glows in the main text
 * colour for 140ms, so a shine runs through the line. The final text is laid out underneath (hidden),
 * so the box never changes size while it scrambles. A fresh mount does not scramble; only a change does.
 */

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=<>/\\|'
const SWAP_MS = 33
const GLOW_MS = 140

type Cell = { c: string; s: 'scr' | 'hot' | 'done' }

function seeded(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

function useReduced() {
  const [reduce] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return reduce
}

export function MatrixText({ text, trigger, block = false, className }: { text: string; trigger: string; block?: boolean; className?: string }) {
  const [cells, setCells] = useState<Cell[] | null>(null)
  const last = useRef(trigger)
  const reduce = useReduced()

  useEffect(() => {
    if (last.current === trigger) return
    last.current = trigger
    if (reduce || !text) return
    const chars = Array.from(text)
    const n = chars.length
    const total = Math.min(900, 520 + 2 * n)
    const rand = seeded(`${trigger}|${text}`)
    const land = chars.map((_, i) => total * (0.7 * (i / Math.max(1, n)) + 0.3 * rand()))
    const glyph = () => GLYPHS[Math.floor(rand() * GLYPHS.length)]
    let swap = -1
    let shown = chars.map(glyph)
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = now - start
      const step = Math.floor(t / SWAP_MS)
      if (step !== swap) {
        swap = step
        shown = chars.map((c, i) => (t >= land[i] || /\s/.test(c) ? c : glyph()))
      }
      setCells(
        chars.map((c, i) => {
          if (/\s/.test(c)) return { c, s: 'done' }
          if (t < land[i]) return { c: shown[i], s: 'scr' }
          return { c, s: t < land[i] + GLOW_MS ? 'hot' : 'done' }
        }),
      )
      if (t < total + GLOW_MS) frame = requestAnimationFrame(tick)
      else setCells(null)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      setCells(null)
    }
  }, [trigger, text, reduce])

  return (
    <span className={cx('scv2-mx', block && 'is-block', className)}>
      <span className={cx('scv2-mx-final', cells && 'is-hidden')}>{text}</span>
      {cells ? (
        <span className="scv2-mx-run" aria-hidden>
          {cells.map((cell, i) => (
            <span key={i} className={cell.s === 'done' ? undefined : `is-${cell.s}`}>
              {cell.c}
            </span>
          ))}
        </span>
      ) : null}
    </span>
  )
}

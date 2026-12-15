import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'
import { callFreeToolAi } from '../lib/freeToolsAi'
import { useSignedIn } from '../lib/sitePass'
import { COPY_PLACEMENTS, countCharacters } from './adSpecs'
import { CopyButton } from './CopyButton'

const SRC = 'tool-ai-headline-ideas'

/** Placements that have a headline field, with the length to write to. */
function headlineTargets() {
  return COPY_PLACEMENTS.flatMap((p) => {
    const field = p.fields.find((f) => f.field === 'Headline')
    const target = field ? (field.suggested ?? field.max) : undefined
    return field && target ? [{ id: p.id, label: `${p.platform}: ${p.placement}`, placement: p.placement, target, doubleWidth: p.doubleWidth }] : []
  })
}

/**
 * AI headline ideas: AdRender's AI writes short ad headlines from a product description,
 * each within the chosen placement's length. Same free tries as "Fit it for me".
 */
export function HeadlineIdeas() {
  const id = useId()
  const signedIn = useSignedIn()
  const targets = useMemo(headlineTargets, [])
  const [about, setAbout] = useState('')
  const [targetId, setTargetId] = useState(targets[0]?.id ?? '')
  const [ideas, setIdeas] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const [limitHit, setLimitHit] = useState(false)
  const target = targets.find((t) => t.id === targetId) ?? targets[0]

  async function run() {
    if (!target || !about.trim()) return
    setBusy(true)
    setNote(null)
    setLimitHit(false)
    const result = await callFreeToolAi({
      action: 'fit',
      text: about,
      field: 'short ad headline, written from this product description',
      placement: target.placement,
      limit: target.target,
    })
    setBusy(false)
    if (result.ok) {
      const fresh = (result.versions ?? []).filter((v) => v.trim() !== about.trim())
      setIdeas((prev) => Array.from(new Set([...fresh, ...prev])))
      if (fresh.length === 0) setNote('No idea came back this time. Try again, or add a detail about the product.')
      else if (!result.signedIn) {
        setNote(
          result.remaining === 1
            ? '1 free try left today. With a free AdRender account you can keep using it.'
            : `${result.remaining} free tries left today. With a free AdRender account you can keep using it.`,
        )
      }
      return
    }
    if (result.limit) {
      setLimitHit(true)
      setNote(
        result.signedIn
          ? 'You have used today’s AI ideas. They reset tomorrow.'
          : 'You have used today’s free tries. Sign up and it stays free to use, with no card needed.',
      )
      return
    }
    setNote(result.message)
  }

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-in`}>
        <h2 id={`${id}-in`} className="site-h3">
          What you sell
        </h2>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-about`}>
            Product and offer
          </label>
          <textarea
            id={`${id}-about`}
            className="site-textarea tool-textarea"
            rows={3}
            value={about}
            placeholder="Describe the product, who it is for and any offer, such as a discount or free shipping"
            onChange={(e) => setAbout(e.target.value)}
          />
          <p className="tool-hint">The AI keeps to what you write here and adds no prices, discounts or claims of its own.</p>
        </div>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-target`}>
            Where the headline runs
          </label>
          <select id={`${id}-target`} className="site-input tool-select" value={targetId} onChange={(e) => setTargetId(e.target.value)}>
            {targets.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label} ({t.target} characters)
              </option>
            ))}
          </select>
        </div>
        <div className="tool-fit-row">
          <button type="button" className="site-btn site-btn-primary site-btn-sm" onClick={run} disabled={busy || !about.trim()}>
            {busy ? 'Writing…' : ideas.length ? 'More ideas' : 'Get headline ideas'}
          </button>
          <span className="tool-hint">
            AdRender’s AI writes 3 headlines at a time.{' '}
            {signedIn ? 'Free with your account.' : 'A few free tries a day, free to use when you sign up.'}
          </span>
        </div>
        {note ? (
          <p className="tool-hint" aria-live="polite">
            {note}
            {limitHit && !signedIn ? (
              <>
                {' '}
                <a href={withSrc(getSignupUrl(), SRC)}>Sign up free</a>
              </>
            ) : null}
          </p>
        ) : null}
        {ideas.length > 0 ? (
          <ul className="tool-fit-list" aria-live="polite">
            {ideas.map((idea) => (
              <li key={idea} className="tool-fit-item">
                <span className="tool-fit-text">{idea}</span>
                <span className="tool-fit-actions">
                  <span className="num tool-limit">{countCharacters(idea, target?.doubleWidth)} characters</span>
                  <CopyButton text={idea} label={`Copy: ${idea}`} />
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <div className="tool-notes">
        <h2 className="site-h3">Pick, then test</h2>
        <p>
          Run two or three headlines against each other rather than choosing one by feel. Check each against every
          placement you run in the <Link to="/tools/ad-copy-character-limits">character counter</Link>.
        </p>
        <p>
          In AdRender, every product gets hooks, headlines and calls to action written for it, each with a performance
          score and a safety check, and they go straight into the rendered ads.{' '}
          <a href={withSrc(getSignupUrl(), SRC)}>Try it free</a>
        </p>
      </div>
    </div>
  )
}

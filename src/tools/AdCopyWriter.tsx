import { useId, useState, type FormEvent } from 'react'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'
import { writeAdCopy } from '../lib/freeToolTry'
import { useSignedIn } from '../lib/sitePass'
import { CopyButton } from './CopyButton'

const SRC = 'tool-ad-copy-writer'
const PLATFORMS = ['Facebook and Instagram', 'TikTok', 'Google', 'Pinterest', 'LinkedIn']

type Copy = { headlines: string[]; primaryTexts: string[]; descriptions: string[] }

function CopyList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <>
      <h3 className="tool-h4">{title}</h3>
      <ul className="tool-fit-list">
        {items.map((text) => (
          <li key={text} className="tool-fit-item">
            <span className="tool-fit-text">{text}</span>
            <span className="tool-fit-actions">
              <span className="num tool-limit">{[...text].length} characters</span>
              <CopyButton text={text} label={`Copy: ${text}`} />
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

/** Ad copy writer: headlines, primary text and descriptions from AdRender's AI. */
export function AdCopyWriter() {
  const id = useId()
  const signedIn = useSignedIn()
  const [product, setProduct] = useState('')
  const [details, setDetails] = useState('')
  const [audience, setAudience] = useState('')
  const [platform, setPlatform] = useState(PLATFORMS[0])
  const [busy, setBusy] = useState(false)
  const [copy, setCopy] = useState<Copy | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [limitHit, setLimitHit] = useState(false)
  const signupHref = withSrc(getSignupUrl(), SRC)

  async function onWrite(event: FormEvent) {
    event.preventDefault()
    if (!product.trim()) return
    setBusy(true)
    setNote(null)
    setLimitHit(false)
    const result = await writeAdCopy({ product, details, audience, platform })
    setBusy(false)
    if (result.ok) {
      setCopy(result)
      if (!result.signedIn) {
        setNote(
          `${result.remaining} free ${result.remaining === 1 ? 'try' : 'tries'} left today. With a free AdRender account you can keep using it.`,
        )
      }
      return
    }
    if (result.limit) {
      setLimitHit(true)
      setNote(
        result.signedIn
          ? 'You have used today’s ad copy. It resets tomorrow.'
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
          What are you selling?
        </h2>
        <form className="tool" onSubmit={onWrite}>
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-product`}>
              Product
            </label>
            <input
              id={`${id}-product`}
              className="site-input"
              type="text"
              maxLength={120}
              placeholder="Linen throw pillow"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
          </div>
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-details`}>
              What makes it worth buying (optional)
            </label>
            <textarea
              id={`${id}-details`}
              className="site-input tool-textarea"
              rows={3}
              maxLength={600}
              placeholder="Washed linen, five colors, made in Portugal, free returns"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-audience`}>
              Who it is for (optional)
            </label>
            <input
              id={`${id}-audience`}
              className="site-input"
              type="text"
              maxLength={160}
              placeholder="People decorating a first apartment"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
            />
          </div>
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-platform`}>
              Platform
            </label>
            <select
              id={`${id}-platform`}
              className="site-input tool-select"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              {PLATFORMS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="tool-fit-row">
            <button type="submit" className="site-btn site-btn-primary" disabled={busy || !product.trim()}>
              {busy ? 'Writing…' : 'Write ad copy'}
            </button>
            <span className="tool-hint">
              {signedIn ? 'Free with your account.' : '3 free tries a day, free to use when you sign up.'}
            </span>
          </div>
        </form>
        {note ? (
          <p className="tool-hint" aria-live="polite">
            {note}
            {limitHit && !signedIn ? (
              <>
                {' '}
                <a href={signupHref}>Sign up free</a>
              </>
            ) : null}
          </p>
        ) : null}
      </section>

      {copy ? (
        <section className="tool-panel" aria-label="Your ad copy">
          <CopyList title="Headlines" items={copy.headlines} />
          <CopyList title="Primary text" items={copy.primaryTexts} />
          <CopyList title="Descriptions" items={copy.descriptions} />
          <p className="tool-hint">
            In the AdRender app, copy like this comes from your own brand scan and goes straight onto your ads.{' '}
            <a href={signupHref}>Sign up free</a>
          </p>
        </section>
      ) : null}
    </div>
  )
}

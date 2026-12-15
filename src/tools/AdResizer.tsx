import { useEffect, useId, useState, type ChangeEvent } from 'react'
import { withSrc } from '../data/guides'
import { FREE_RENDERS_OPEN } from '../data/showcaseTemplates'
import { getSignupUrl } from '../lib/appUrl'

const SRC = 'tool-ad-resizer'
const MAX_BYTES = 10 * 1024 * 1024

const FREE_SIZES = [
  { id: '1x1', label: 'Square', shape: '1:1', px: '1080 × 1080', use: 'Feed posts' },
  { id: '4x5', label: 'Portrait', shape: '4:5', px: '1080 × 1350', use: 'Facebook and Instagram feed' },
  { id: '9x16', label: 'Vertical', shape: '9:16', px: '1080 × 1920', use: 'Stories, Reels and TikTok' },
] as const

const APP_SIZES = ['16:9 landscape', '1.91:1 link ads', '2:3 Pinterest', 'display banners', 'odd sizes']

/**
 * Ad resizer: upload one ad and AdRender re-renders it at a new size, rebuilding the layout
 * for that shape instead of cropping. Three sizes free on the website; the app has the rest.
 */
export function AdResizer() {
  const id = useId()
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null)
  const [sizes, setSizes] = useState<string[]>(['9x16'])
  const [note, setNote] = useState<string | null>(null)
  const [renderNote, setRenderNote] = useState<string | null>(null)

  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    const img = new Image()
    img.onload = () => setDims({ w: img.naturalWidth, h: img.naturalHeight })
    img.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0] ?? null
    setNote(null)
    setRenderNote(null)
    setDims(null)
    if (!next) return
    if (!/^image\/(png|jpeg|webp)$/.test(next.type)) {
      setNote('Upload a PNG, JPG or WebP image.')
      return
    }
    if (next.size > MAX_BYTES) {
      setNote('That file is over 10 MB. Upload a smaller copy of the ad.')
      return
    }
    setFile(next)
  }

  function toggle(sizeId: string) {
    setSizes((current) => (current.includes(sizeId) ? current.filter((s) => s !== sizeId) : [...current, sizeId]))
  }

  function onRender() {
    setRenderNote(
      'Free resizes on this page open soon. Sign up free and you can resize this ad in the app now, with your free tokens.',
    )
  }

  const signupHref = withSrc(getSignupUrl(), SRC)

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-upload`}>
        <h2 id={`${id}-upload`} className="site-h3">
          1. Upload your ad
        </h2>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-file`}>
            Ad image (PNG, JPG or WebP, up to 10 MB)
          </label>
          <input id={`${id}-file`} type="file" accept="image/png,image/jpeg,image/webp" onChange={onFile} />
        </div>
        {note ? (
          <p className="tool-hint" aria-live="polite">
            {note}
          </p>
        ) : null}
        {preview && file ? (
          <div className="tool-resize-preview">
            <img src={preview} alt="Your uploaded ad" />
            {dims ? (
              <span className="tool-sub num">
                {dims.w} × {dims.h} px
              </span>
            ) : null}
          </div>
        ) : null}
      </section>

      <section className="tool-panel" aria-labelledby={`${id}-sizes`}>
        <h2 id={`${id}-sizes`} className="site-h3">
          2. Pick the new sizes
        </h2>
        <fieldset className="tool-filter">
          <legend>Free sizes</legend>
          <ul className="tool-products tool-sizes" aria-label="Free sizes">
            {FREE_SIZES.map((size) => (
              <li key={size.id}>
                <button
                  type="button"
                  className={`tool-product${sizes.includes(size.id) ? ' is-picked' : ''}`}
                  aria-pressed={sizes.includes(size.id)}
                  onClick={() => toggle(size.id)}
                >
                  <span className="tool-product-name">
                    {size.label} {size.shape}
                  </span>
                  <span className="tool-sub num">{size.px}</span>
                  <span className="tool-sub">{size.use}</span>
                </button>
              </li>
            ))}
          </ul>
        </fieldset>
        <p className="tool-hint">
          In the app, also: {APP_SIZES.join(', ')}. Free with an account. <a href={signupHref}>Sign up free</a>
        </p>
        <div className="tool-fit-row">
          <button
            type="button"
            className="site-btn site-btn-primary"
            onClick={onRender}
            disabled={!file || sizes.length === 0}
          >
            Resize ad
          </button>
          <span className="tool-hint">
            {FREE_RENDERS_OPEN ? 'Free to try: 2 renders without an account.' : 'Free resizes on this page open soon.'}
          </span>
        </div>
        {renderNote ? (
          <p className="tool-hint" aria-live="polite">
            {renderNote} <a href={signupHref}>Sign up free</a>
          </p>
        ) : null}
        <p className="tool-hint">
          AdRender re-renders your ad for each shape, moving the text, product and logo to fit, instead of cropping
          the edges off.
        </p>
      </section>
    </div>
  )
}

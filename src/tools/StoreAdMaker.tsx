import { useId, useState, type FormEvent } from 'react'
import { withSrc } from '../data/guides'
import { FREE_RENDERS_OPEN, SHOWCASE_TEMPLATES } from '../data/showcaseTemplates'
import { getSignupUrl } from '../lib/appUrl'
import { scanStore, type ScannedProduct } from '../lib/freeToolTry'
import { useSignedIn } from '../lib/sitePass'

const SRC = 'tool-store-ad-maker'

/**
 * Store scanner and free ad maker: the app's own product scan (up to 10 products),
 * then a simple cockpit (product + showcase template + Render). Sign-up carries the
 * scanned address, so the app creates the brand and scans the whole store.
 */
export function StoreAdMaker() {
  const id = useId()
  const signedIn = useSignedIn()
  const [url, setUrl] = useState('')
  const [scannedUrl, setScannedUrl] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [products, setProducts] = useState<ScannedProduct[]>([])
  const [more, setMore] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const [limitHit, setLimitHit] = useState(false)
  const [productIndex, setProductIndex] = useState<number | null>(null)
  const [templateId, setTemplateId] = useState<string | null>(null)
  const [renderNote, setRenderNote] = useState<string | null>(null)

  const signupHref = withSrc(getSignupUrl(scannedUrl ?? url), SRC)

  async function onScan(event: FormEvent) {
    event.preventDefault()
    if (!url.trim()) return
    setBusy(true)
    setNote(null)
    setLimitHit(false)
    setRenderNote(null)
    const result = await scanStore(url.trim())
    setBusy(false)
    if (result.ok) {
      setScannedUrl(result.url)
      setProducts(result.products)
      setMore(result.more)
      setProductIndex(result.products.length > 0 ? 0 : null)
      setNote(result.message)
      return
    }
    setProducts([])
    setProductIndex(null)
    if (result.limit) {
      setLimitHit(true)
      setNote(
        result.signedIn
          ? 'You have used today’s free scans. They reset tomorrow.'
          : 'You have used today’s free scans. Sign up and AdRender scans your whole store, free.',
      )
      return
    }
    setNote(result.message)
  }

  function onRender() {
    setRenderNote(
      'Free renders on this page open soon. Sign up free and you can render this ad in the app now, with your free tokens.',
    )
  }

  const product = productIndex != null ? products[productIndex] : null
  const template = SHOWCASE_TEMPLATES.find((t) => t.id === templateId) ?? null

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-scan`}>
        <h2 id={`${id}-scan`} className="site-h3">
          1. Scan your store
        </h2>
        <form className="tool-scan-form" onSubmit={onScan}>
          <div className="site-field tool-scan-field">
            <label className="site-label" htmlFor={`${id}-url`}>
              Store web address
            </label>
            <input
              id={`${id}-url`}
              className="site-input"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="yourstore.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <button type="submit" className="site-btn site-btn-primary" disabled={busy || !url.trim()}>
            {busy ? 'Scanning…' : 'Scan my store'}
          </button>
        </form>
        <p className="tool-hint">
          The same scan AdRender runs when you add a brand. The free version shows up to 10 products.
        </p>
        {busy ? (
          <p className="tool-empty" aria-live="polite">
            Reading your store. This takes up to 15 seconds.
          </p>
        ) : null}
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
        {products.length > 0 ? (
          <>
            <h3 className="tool-h4">
              Found {products.length} product{products.length === 1 ? '' : 's'}
              {more ? ', and there are more' : ''}
            </h3>
            <ul className="tool-products" aria-label="Products found">
              {products.map((p, i) => (
                <li key={`${p.name}-${i}`}>
                  <button
                    type="button"
                    className={`tool-product${i === productIndex ? ' is-picked' : ''}`}
                    aria-pressed={i === productIndex}
                    onClick={() => setProductIndex(i)}
                  >
                    <span className="tool-product-img">
                      {p.image ? (
                        <img src={p.image} alt="" loading="lazy" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="tool-sub">No photo</span>
                      )}
                    </span>
                    <span className="tool-product-name">{p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="tool-hint">
              {more ? 'This free scan stops at 10 products. ' : ''}
              With a free account, AdRender scans your whole store and adds your logo, colors and ad copy to your
              brand, so every ad starts on brand. No card needed. <a href={signupHref}>Sign up free with this store</a>
            </p>
          </>
        ) : null}
      </section>

      {products.length > 0 ? (
        <section className="tool-panel" aria-labelledby={`${id}-make`}>
          <h2 id={`${id}-make`} className="site-h3">
            2. Make an ad
          </h2>
          <p className="tool-hint">
            Pick a template and AdRender rebuilds it for your product, keeping its layout and style. In the app this
            is the Clone skill, with 100M+ real ads to copy from.
          </p>
          <div className="tool-cockpit-row">
            <span className="tool-cockpit-label">Product</span>
            <span className="tool-cockpit-value">{product ? product.name : 'Pick a product above'}</span>
          </div>
          <h3 className="tool-h4">Template to copy</h3>
          {SHOWCASE_TEMPLATES.length === 0 ? (
            <p className="tool-empty">Showcase templates are on the way.</p>
          ) : (
            <ul className="tool-products tool-templates" aria-label="Showcase templates">
              {SHOWCASE_TEMPLATES.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`tool-product${t.id === templateId ? ' is-picked' : ''}`}
                    aria-pressed={t.id === templateId}
                    onClick={() => setTemplateId(t.id)}
                  >
                    <span className="tool-product-img">
                      <img src={t.image} alt="" loading="lazy" />
                    </span>
                    <span className="tool-product-name">
                      {t.name} <span className="tool-sub">{t.size}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="tool-fit-row">
            <button
              type="button"
              className="site-btn site-btn-primary"
              onClick={onRender}
              disabled={!product || (SHOWCASE_TEMPLATES.length > 0 && !template)}
            >
              Render ad
            </button>
            <span className="tool-hint">
              {FREE_RENDERS_OPEN
                ? 'Free to try: 2 renders without an account.'
                : 'Free renders on this page open soon.'}
            </span>
          </div>
          {renderNote ? (
            <p className="tool-hint" aria-live="polite">
              {renderNote} <a href={signupHref}>Sign up free</a>
            </p>
          ) : null}
          <p className="tool-hint">
            The free version renders one image size from a short list of templates. The app adds every ad size,
            video, your own templates and batches of ads at once.
          </p>
        </section>
      ) : null}
    </div>
  )
}

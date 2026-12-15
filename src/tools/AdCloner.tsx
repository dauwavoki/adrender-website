import { useId, useState } from 'react'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'
import { ImagePick, RenderBar } from './tryParts'

const SRC = 'tool-ad-cloner'

/** Ad cloner: an ad you like plus your product, remade as your ad. The app's Clone skill. */
export function AdCloner() {
  const id = useId()
  const [ad, setAd] = useState<File | null>(null)
  const [photo, setPhoto] = useState<File | null>(null)
  const [name, setName] = useState('')

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-ad`}>
        <h2 id={`${id}-ad`} className="site-h3">
          1. The ad you want to copy
        </h2>
        <ImagePick id={`${id}-adfile`} label="Ad image (PNG, JPG or WebP, up to 10 MB)" onChange={setAd} />
        <p className="tool-hint">
          A screenshot of an ad you saw is fine. AdRender keeps its layout, style and structure, and changes the
          product, brand and words to yours.
        </p>
      </section>

      <section className="tool-panel" aria-labelledby={`${id}-product`}>
        <h2 id={`${id}-product`} className="site-h3">
          2. Your product
        </h2>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-name`}>
            Product name
          </label>
          <input
            id={`${id}-name`}
            className="site-input"
            type="text"
            placeholder="Linen throw pillow"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <ImagePick id={`${id}-photo`} label="Product photo" onChange={setPhoto} />
        <RenderBar label="Clone this ad" disabled={!ad || !photo || !name.trim()} src={SRC} thing="this ad" />
        <p className="tool-hint">
          This is the Clone skill from the AdRender app. In the app you also get your logo, colors and ad copy on
          every clone, 100M+ real ads to copy from, every size and video.{' '}
          <a href={withSrc(getSignupUrl(), SRC)}>Sign up free</a>
        </p>
      </section>
    </div>
  )
}

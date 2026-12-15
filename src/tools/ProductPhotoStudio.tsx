import { useId, useState } from 'react'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'
import { ImagePick, RenderBar } from './tryParts'

const SRC = 'tool-product-photo-studio'

const SCENES = [
  { id: 'white', label: 'Clean white', sub: 'Marketplace and catalog shots' },
  { id: 'studio', label: 'Soft studio', sub: 'Gray backdrop with a soft shadow' },
  { id: 'color', label: 'Brand color', sub: 'A flat color backdrop' },
  { id: 'home', label: 'At home', sub: 'A table, shelf or counter' },
  { id: 'outdoor', label: 'Outdoors', sub: 'Natural light, outside' },
  { id: 'lifestyle', label: 'In use', sub: 'Your product in a real setting' },
] as const

/** Product photo studio: a product photo placed on a clean ad-ready background. */
export function ProductPhotoStudio() {
  const id = useId()
  const [photo, setPhoto] = useState<File | null>(null)
  const [scene, setScene] = useState<string>('studio')

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-photo`}>
        <h2 id={`${id}-photo`} className="site-h3">
          1. Your product photo
        </h2>
        <ImagePick id={`${id}-file`} label="Product photo (PNG, JPG or WebP, up to 10 MB)" onChange={setPhoto} />
        <p className="tool-hint">A phone photo works. Keep the whole product in the frame.</p>
      </section>

      <section className="tool-panel" aria-labelledby={`${id}-scene`}>
        <h2 id={`${id}-scene`} className="site-h3">
          2. Pick a background
        </h2>
        <ul className="tool-products tool-sizes" aria-label="Backgrounds">
          {SCENES.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className={`tool-product${s.id === scene ? ' is-picked' : ''}`}
                aria-pressed={s.id === scene}
                onClick={() => setScene(s.id)}
              >
                <span className="tool-product-name">{s.label}</span>
                <span className="tool-sub">{s.sub}</span>
              </button>
            </li>
          ))}
        </ul>
        <RenderBar label="Render photo" disabled={!photo} src={SRC} thing="this photo" />
        <p className="tool-hint">
          In the AdRender app, the same photo goes straight into ads with your logo, colors and copy, in every size.{' '}
          <a href={withSrc(getSignupUrl(), SRC)}>Sign up free</a>
        </p>
      </section>
    </div>
  )
}

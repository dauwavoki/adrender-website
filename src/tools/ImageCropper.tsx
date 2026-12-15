import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'

const SRC = 'tool-image-crop-for-ad-sizes'
const MAX_BYTES = 20 * 1024 * 1024

const SIZES = [
  { id: 'square', label: 'Square', w: 1080, h: 1080, use: 'Feed posts' },
  { id: 'portrait', label: 'Portrait', w: 1080, h: 1350, use: 'Facebook and Instagram feed' },
  { id: 'story', label: 'Vertical', w: 1080, h: 1920, use: 'Stories, Reels and TikTok' },
  { id: 'link', label: 'Landscape link', w: 1200, h: 628, use: 'Facebook link ads, Google display' },
  { id: 'wide', label: 'Widescreen', w: 1920, h: 1080, use: 'YouTube and landscape video' },
  { id: 'pin', label: 'Pin', w: 1000, h: 1500, use: 'Pinterest' },
] as const

type SizeId = (typeof SIZES)[number]['id']
type Mode = 'crop' | 'fit'
type Format = 'png' | 'jpg'

function draw(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  w: number,
  h: number,
  mode: Mode,
  focusX: number,
  focusY: number,
  fill: string,
) {
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.imageSmoothingQuality = 'high'
  const iw = img.naturalWidth
  const ih = img.naturalHeight
  if (mode === 'crop') {
    const scale = Math.max(w / iw, h / ih)
    const sw = w / scale
    const sh = h / scale
    const sx = (iw - sw) * (focusX / 100)
    const sy = (ih - sh) * (focusY / 100)
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
    return
  }
  ctx.fillStyle = fill
  ctx.fillRect(0, 0, w, h)
  const scale = Math.min(w / iw, h / ih)
  const dw = iw * scale
  const dh = ih * scale
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
}

/**
 * Image cropper for ad sizes: crops or pads one image to common ad sizes, all in the browser.
 * It only crops (Mark, Dec 15 2026): for ads laid out for each size, AdRender renders them.
 */
export function ImageCropper() {
  const id = useId()
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [name, setName] = useState('image')
  const [note, setNote] = useState<string | null>(null)
  const [chosen, setChosen] = useState<SizeId[]>(['square', 'portrait', 'story'])
  const [mode, setMode] = useState<Mode>('crop')
  const [focusX, setFocusX] = useState(50)
  const [focusY, setFocusY] = useState(50)
  const [fill, setFill] = useState('#ffffff')
  const [format, setFormat] = useState<Format>('jpg')
  const canvases = useRef<Record<string, HTMLCanvasElement | null>>({})

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    setNote(null)
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setNote('Choose an image file: JPG, PNG or WebP.')
      return
    }
    if (file.size > MAX_BYTES) {
      setNote('That image is over 20 MB. Try a smaller one.')
      return
    }
    const url = URL.createObjectURL(file)
    const next = new Image()
    next.onload = () => {
      setImg(next)
      setName(file.name.replace(/\.[^.]+$/, '') || 'image')
    }
    next.onerror = () => setNote('That image could not be opened. Try a JPG or PNG.')
    next.src = url
  }

  useEffect(() => {
    if (!img) return
    for (const size of SIZES) {
      const canvas = canvases.current[size.id]
      if (canvas && chosen.includes(size.id)) draw(canvas, img, size.w, size.h, mode, focusX, focusY, fill)
    }
  }, [img, chosen, mode, focusX, focusY, fill])

  function toggle(sizeId: SizeId) {
    setChosen((prev) => (prev.includes(sizeId) ? prev.filter((s) => s !== sizeId) : [...prev, sizeId]))
  }

  function download(sizeId: SizeId) {
    const canvas = canvases.current[sizeId]
    const size = SIZES.find((s) => s.id === sizeId)
    if (!canvas || !size) return
    const type = format === 'png' ? 'image/png' : 'image/jpeg'
    canvas.toBlob(
      (blob) => {
        if (!blob) return
        const a = document.createElement('a')
        a.href = URL.createObjectURL(blob)
        a.download = `${name}-${size.w}x${size.h}.${format}`
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 2000)
      },
      type,
      0.92,
    )
  }

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-in`}>
        <h2 id={`${id}-in`} className="site-h3">
          Your image
        </h2>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-file`}>
            Choose an image
          </label>
          <input id={`${id}-file`} className="site-input" type="file" accept="image/*" onChange={onFile} />
          <p className="tool-hint">Your image stays in your browser. Nothing is uploaded.</p>
          {note ? (
            <p className="tool-hint" aria-live="polite">
              {note}
            </p>
          ) : null}
        </div>

        <fieldset className="tool-choices">
          <legend className="site-label">Sizes</legend>
          {SIZES.map((size) => (
            <label key={size.id} className="tool-check">
              <input type="checkbox" checked={chosen.includes(size.id)} onChange={() => toggle(size.id)} />
              <span>
                {size.label} <span className="num">{`${size.w} × ${size.h}`}</span>
                <span className="tool-sub">{size.use}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <div className="tool-controls">
          <div className="site-field">
            <span className="site-label">How to fit</span>
            <div className="tool-segment" role="group" aria-label="How to fit">
              <button type="button" aria-pressed={mode === 'crop'} onClick={() => setMode('crop')}>
                Crop to fill
              </button>
              <button type="button" aria-pressed={mode === 'fit'} onClick={() => setMode('fit')}>
                Fit with a border
              </button>
            </div>
          </div>
          {mode === 'crop' ? (
            <>
              <div className="site-field">
                <label className="site-label" htmlFor={`${id}-fx`}>
                  Keep from left to right
                </label>
                <input id={`${id}-fx`} type="range" min={0} max={100} value={focusX} onChange={(e) => setFocusX(Number(e.target.value))} />
              </div>
              <div className="site-field">
                <label className="site-label" htmlFor={`${id}-fy`}>
                  Keep from top to bottom
                </label>
                <input id={`${id}-fy`} type="range" min={0} max={100} value={focusY} onChange={(e) => setFocusY(Number(e.target.value))} />
              </div>
            </>
          ) : (
            <div className="site-field">
              <label className="site-label" htmlFor={`${id}-fill`}>
                Border color
              </label>
              <input id={`${id}-fill`} type="color" value={fill} onChange={(e) => setFill(e.target.value)} />
            </div>
          )}
          <div className="site-field">
            <span className="site-label">Download as</span>
            <div className="tool-segment" role="group" aria-label="Download as">
              <button type="button" aria-pressed={format === 'jpg'} onClick={() => setFormat('jpg')}>
                JPG
              </button>
              <button type="button" aria-pressed={format === 'png'} onClick={() => setFormat('png')}>
                PNG
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="tool-panel" aria-labelledby={`${id}-out`}>
        <h2 id={`${id}-out`} className="site-h3">
          Your sizes
        </h2>
        {!img ? (
          <p className="tool-empty">Choose an image to see it cropped to each size.</p>
        ) : chosen.length === 0 ? (
          <p className="tool-empty">Tick at least one size.</p>
        ) : (
          <div className="tool-crop-grid">
            {SIZES.filter((size) => chosen.includes(size.id)).map((size) => (
              <figure key={size.id} className="tool-crop-item">
                <canvas
                  ref={(el) => {
                    canvases.current[size.id] = el
                    if (el && img) draw(el, img, size.w, size.h, mode, focusX, focusY, fill)
                  }}
                  className="tool-crop-canvas"
                  aria-label={`${size.label} preview, ${size.w} by ${size.h}`}
                />
                <figcaption>
                  <span>
                    {size.label} <span className="num">{`${size.w} × ${size.h}`}</span>
                  </span>
                  <button type="button" className="tool-copy" onClick={() => download(size.id)}>
                    Download
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <p className="tool-notes">
          These are crops of one image, so text or a product near the edge can be cut off. For ads laid out for each
          size, with the headline, product and button placed to fit, render them in AdRender.{' '}
          <a href={withSrc(getSignupUrl(), SRC)}>Try it free</a>
        </p>
      </section>
    </div>
  )
}

import { useEffect, useId, useState, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'

const SRC = 'tool-safe-zone-checker'
const W = 1080
const H = 1920

type Zone = {
  id: string
  label: string
  /** Margins in pixels on a 1080 × 1920 frame. */
  top: number
  bottom: number
  side: number
  /** Extra column on the right for the like, comment and share buttons, if any. */
  rightColumn?: { width: number; height: number }
  source: string
  covers: { top: string; bottom: string; right?: string }
}

const ZONES: Zone[] = [
  {
    id: 'meta-stories',
    label: 'Instagram and Facebook Stories',
    top: Math.round(H * 0.14),
    bottom: Math.round(H * 0.14),
    side: Math.round(W * 0.06),
    source: 'Meta’s Stories guidance: keep about 14% at the top and bottom free of text and logos.',
    covers: { top: 'Profile name and progress bar', bottom: 'Reply box and call to action' },
  },
  {
    id: 'meta-reels',
    label: 'Instagram and Facebook Reels',
    top: Math.round(H * 0.14),
    bottom: Math.round(H * 0.35),
    side: Math.round(W * 0.06),
    source: 'Meta’s Reels guidance: keep the top 14%, the bottom 35% and 6% on each side clear.',
    covers: { top: 'Reels label and camera icon', bottom: 'Caption, account name and call to action', right: 'Like, comment and share' },
  },
  {
    id: 'tiktok',
    label: 'TikTok In-Feed',
    top: 240,
    bottom: 660,
    side: 120,
    rightColumn: { width: 180, height: 1080 },
    source:
      'TikTok publishes template files rather than numbers. These margins were measured from its In-Feed template; captions and anchors can cover more.',
    covers: { top: 'Following and For You tabs', bottom: 'Account name, caption and ad button', right: 'Like, comment, save and share' },
  },
]

const pct = (px: number, of: number) => `${(px / of) * 100}%`

/** Safe zone checker: lay an ad over the parts of the screen Stories, Reels and TikTok cover. */
export function SafeZoneChecker() {
  const id = useId()
  const [zoneId, setZoneId] = useState(ZONES[1].id)
  const [url, setUrl] = useState<string | null>(null)
  const [isVideo, setIsVideo] = useState(false)
  const [show, setShow] = useState(true)
  const [note, setNote] = useState<string | null>(null)
  const zone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0]

  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url])

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    setNote(null)
    if (!file) return
    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      setNote('Choose an image or a video.')
      return
    }
    setIsVideo(file.type.startsWith('video/'))
    setUrl(URL.createObjectURL(file))
  }

  const safeW = W - zone.side * 2
  const safeH = H - zone.top - zone.bottom

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-in`}>
        <h2 id={`${id}-in`} className="site-h3">
          Check your ad
        </h2>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-zone`}>
            Placement
          </label>
          <select id={`${id}-zone`} className="site-input tool-select" value={zoneId} onChange={(e) => setZoneId(e.target.value)}>
            {ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>
        </div>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-file`}>
            Your vertical ad (image or video)
          </label>
          <input id={`${id}-file`} className="site-input" type="file" accept="image/*,video/*" onChange={onFile} />
          <p className="tool-hint">Works best at 9:16, such as 1080 × 1920. Your file stays in your browser.</p>
          {note ? <p className="tool-hint">{note}</p> : null}
        </div>
        <label className="tool-check">
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
          <span>Show the covered areas</span>
        </label>

        <div className="tool-safe-wrap">
          <div className="tool-safe-phone" aria-label={`${zone.label} safe zone preview`}>
            {url ? (
              isVideo ? (
                <video src={url} className="tool-safe-media" muted loop autoPlay playsInline />
              ) : (
                <img src={url} alt="" className="tool-safe-media" />
              )
            ) : (
              <div className="tool-safe-empty">Your ad shows here</div>
            )}
            {show ? (
              <>
                <div className="tool-safe-cover is-top" style={{ height: pct(zone.top, H) }}>
                  <span>{zone.covers.top}</span>
                </div>
                <div className="tool-safe-cover is-bottom" style={{ height: pct(zone.bottom, H) }}>
                  <span>{zone.covers.bottom}</span>
                </div>
                <div
                  className="tool-safe-cover is-left"
                  style={{ top: pct(zone.top, H), bottom: pct(zone.bottom, H), width: pct(zone.side, W) }}
                />
                <div
                  className="tool-safe-cover is-right"
                  style={{ top: pct(zone.top, H), bottom: pct(zone.bottom, H), width: pct(zone.side, W) }}
                />
                {zone.rightColumn ? (
                  <div
                    className="tool-safe-cover is-column"
                    style={{
                      width: pct(zone.rightColumn.width, W),
                      bottom: pct(zone.bottom, H),
                      height: pct(zone.rightColumn.height - zone.bottom, H),
                    }}
                  >
                    <span>{zone.covers.right}</span>
                  </div>
                ) : null}
                <div
                  className="tool-safe-box"
                  style={{ top: pct(zone.top, H), bottom: pct(zone.bottom, H), left: pct(zone.side, W), right: pct(zone.side, W) }}
                />
              </>
            ) : null}
          </div>
          <dl className="tool-stats tool-safe-stats">
            <div>
              <dt>Keep clear at the top</dt>
              <dd className="num">{zone.top}px</dd>
            </div>
            <div>
              <dt>Keep clear at the bottom</dt>
              <dd className="num">{zone.bottom}px</dd>
            </div>
            <div>
              <dt>Keep clear on each side</dt>
              <dd className="num">{zone.side}px</dd>
            </div>
            <div>
              <dt>Safe area</dt>
              <dd className="num">{`${safeW} × ${safeH}`}</dd>
            </div>
          </dl>
        </div>
        <p className="tool-hint">Pixels are for a 1080 × 1920 ad. {zone.source}</p>
        {zone.covers.right && !zone.rightColumn ? (
          <p className="tool-hint">The buttons on the right sit over the bottom part of the side margin, so keep it clear too.</p>
        ) : null}
      </section>

      <div className="tool-notes">
        <h2 className="site-h3">Keep the message inside the box</h2>
        <p>
          Put the headline, the price and the logo inside the dashed box. A background, a texture or a product photo
          can run to the edges, since a little of it being covered does no harm. Sizes for every placement are in
          the <Link to="/tools/ad-size-finder">ad size finder</Link>.
        </p>
        <p>
          AdRender renders the same ad in 11 image sizes, vertical included, with no resizing or cropping by hand.{' '}
          <a href={withSrc(getSignupUrl(), SRC)}>Try it free</a>
        </p>
      </div>
    </div>
  )
}

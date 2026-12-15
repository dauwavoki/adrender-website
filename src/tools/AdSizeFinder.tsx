import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AD_SIZES,
  PLATFORMS,
  SPECS_CHECKED,
  formatSize,
  matchingAdRenderSize,
  shapeLabel,
  type Platform,
  type SizeKind,
} from './adSpecs'
import { CopyButton } from './CopyButton'

const KINDS: SizeKind[] = ['Image', 'Video', 'Banner']

/** Pick a platform and a kind of ad, see every recommended size, copy the one you need. */
export function AdSizeFinder() {
  const [platform, setPlatform] = useState<Platform | 'All'>('All')
  const [kind, setKind] = useState<SizeKind | 'All'>('All')

  const rows = useMemo(
    () =>
      AD_SIZES.filter(
        (size) => (platform === 'All' || size.platform === platform) && (kind === 'All' || size.kind === kind),
      ),
    [platform, kind],
  )

  return (
    <div className="tool">
      <div className="tool-panel">
        <fieldset className="tool-filter">
          <legend className="site-label">Platform</legend>
          <div className="site-pills">
            {(['All', ...PLATFORMS] as const).map((option) => (
              <button
                key={option}
                type="button"
                className={`site-pill${platform === option ? ' is-selected' : ''}`}
                aria-pressed={platform === option}
                onClick={() => setPlatform(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="tool-filter">
          <legend className="site-label">Kind of ad</legend>
          <div className="site-pills">
            {(['All', ...KINDS] as const).map((option) => (
              <button
                key={option}
                type="button"
                className={`site-pill${kind === option ? ' is-selected' : ''}`}
                aria-pressed={kind === option}
                onClick={() => setKind(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="tool-count" aria-live="polite">
          {rows.length === 1 ? '1 size' : `${rows.length} sizes`}
        </p>
      </div>

      {rows.length === 0 ? (
        <p className="tool-empty">No sizes match. Try another kind of ad.</p>
      ) : (
        <div className="site-table-wrap">
          <table className="site-table site-table-stack tool-table">
            <thead>
              <tr>
                <th scope="col">Placement</th>
                <th scope="col">Shape</th>
                <th scope="col">Size in pixels</th>
                <th scope="col">Notes</th>
                <th scope="col">In AdRender</th>
                <th scope="col">
                  <span className="tool-sr">Copy</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((size) => {
                const match = matchingAdRenderSize(size.width, size.height)
                const text = formatSize(size.width, size.height)
                return (
                  <tr key={`${size.platform}-${size.placement}`}>
                    <td data-label="Placement">
                      <Link to={size.guide} className="tool-link">
                        {size.placement}
                      </Link>
                      {platform === 'All' ? <span className="tool-sub">{size.platform}</span> : null}
                    </td>
                    <td data-label="Shape" className="num">
                      {shapeLabel(size.width, size.height)}
                    </td>
                    <td data-label="Size in pixels" className="num">
                      {text}
                    </td>
                    <td data-label="Notes">{size.note}</td>
                    <td data-label="In AdRender">{match ? `${match.name} (${formatSize(match.width, match.height)})` : 'No'}</td>
                    <td data-label="Copy">
                      <CopyButton text={text} label={`Copy ${text}`} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="tool-source">
        Sizes are each platform's own recommendations from its ads help or developer docs, checked {SPECS_CHECKED}.
        Where a platform gives only a minimum, the minimum is shown. Platforms change their specs, so check Ads
        Manager before you upload.
      </p>

      <div className="tool-notes">
        <h2 className="site-h3">Three shapes cover most placements</h2>
        <p>
          4:5 for Facebook and Instagram feeds, 9:16 for Stories, Reels, TikTok and YouTube Shorts, and 1:1 for
          carousels. Add 2:3 if you run on Pinterest, 1.91:1 for Google and LinkedIn, and the fixed banner sizes for
          Google display. The <Link to="/guides/ad-sizes-cheat-sheet">ad sizes cheat sheet</Link> explains each
          platform in more detail, and the{' '}
          <Link to="/tools/aspect-ratio-and-size-calculator">aspect ratio calculator</Link> tells you which
          placements a size you already have will fit.
        </p>
        <h2 className="site-h3">What the In AdRender column means</h2>
        <p>
          AdRender renders eleven sizes, each laid out for its own shape rather than cropped from another. When a
          platform's size has the same shape as one of them, the column names it. A 1080 x 1350 Portrait ad, for
          example, fills a 1440 x 1800 feed slot without cropping. Images come at 1K, 2K or 4K and download as PNG or
          JPG, and videos as MP4.
        </p>
      </div>
    </div>
  )
}

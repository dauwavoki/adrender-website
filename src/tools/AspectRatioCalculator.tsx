import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AD_SIZES,
  SPECS_CHECKED,
  STANDARD_RATIOS,
  formatSize,
  matchingAdRenderSize,
  nearestStandardRatio,
  reducedRatio,
  shapeLabel,
} from './adSpecs'

function parseSize(value: string): number | undefined {
  const n = Number(value.trim())
  return Number.isFinite(n) && n > 0 && n <= 20000 ? Math.round(n) : undefined
}

/** Percent difference between two shapes, as width/height. */
function shapeGap(a: number, b: number): number {
  return Math.abs(a / b - 1) * 100
}

function gapText(gap: number): string {
  if (gap < 0.05) return 'Same shape'
  return `${gap < 1 ? gap.toFixed(1) : Math.round(gap)}% off`
}

/** Enter a width and height: get the ratio, the nearest standard shape and the ad placements it fits. */
export function AspectRatioCalculator() {
  const id = useId()
  const [widthText, setWidthText] = useState('')
  const [heightText, setHeightText] = useState('')
  const [targetText, setTargetText] = useState('')
  const [ratioLabel, setRatioLabel] = useState('9:16')

  const width = parseSize(widthText)
  const height = parseSize(heightText)
  const target = parseSize(targetText)
  const valid = width !== undefined && height !== undefined

  const result = useMemo(() => {
    if (width === undefined || height === undefined) return undefined
    const value = width / height
    const nearest = nearestStandardRatio(width, height)
    const placements = AD_SIZES.map((size) => ({ size, gap: shapeGap(value, size.width / size.height) }))
      .sort((a, b) => a.gap - b.gap)
      .filter((row, index) => row.gap <= 3 || index < 3)
      .slice(0, 12)
    return {
      reduced: reducedRatio(width, height),
      decimal: value,
      label: shapeLabel(width, height),
      nearest,
      adrender: matchingAdRenderSize(width, height),
      placements,
    }
  }, [width, height])

  const chosen = STANDARD_RATIOS.find((r) => r.label === ratioLabel) ?? STANDARD_RATIOS[0]

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-calc`}>
        <h2 id={`${id}-calc`} className="site-h3">
          Your size
        </h2>
        <div className="tool-size-inputs">
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-w`}>
              Width in pixels
            </label>
            <input
              id={`${id}-w`}
              className="site-input"
              inputMode="numeric"
              placeholder="1080"
              value={widthText}
              onChange={(event) => setWidthText(event.target.value)}
            />
          </div>
          <span className="tool-times" aria-hidden>
            x
          </span>
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-h`}>
              Height in pixels
            </label>
            <input
              id={`${id}-h`}
              className="site-input"
              inputMode="numeric"
              placeholder="1350"
              value={heightText}
              onChange={(event) => setHeightText(event.target.value)}
            />
          </div>
        </div>

        {widthText.trim() === '' || heightText.trim() === '' ? (
          <p className="tool-empty">Type a width and a height to see the ratio and the placements it fits.</p>
        ) : !valid || !result ? (
          <p className="tool-empty">Enter a width and a height in whole pixels, up to 20,000.</p>
        ) : (
          <>
            <dl className="tool-stats" aria-live="polite">
              <div>
                <dt>Aspect ratio</dt>
                <dd className="num">{result.label}</dd>
              </div>
              <div>
                <dt>Exact ratio</dt>
                <dd className="num">{result.reduced}</dd>
              </div>
              <div>
                <dt>Width ÷ height</dt>
                <dd className="num">{result.decimal.toFixed(3)}</dd>
              </div>
              <div>
                <dt>Nearest standard</dt>
                <dd className="num">
                  {result.nearest.ratio.label}
                  <span className="tool-sub">{gapText(result.nearest.offPercent)}</span>
                </dd>
              </div>
            </dl>
            <p className="tool-hint">
              {result.adrender
                ? `Same shape as AdRender's ${result.adrender.name} size (${formatSize(result.adrender.width, result.adrender.height)}).`
                : 'None of AdRender’s eleven sizes has this exact shape.'}{' '}
              The nearest standard ratio is used for {result.nearest.ratio.use}.
            </p>

            <h3 className="tool-h4">Ad placements with this shape or close to it</h3>
            <div className="site-table-wrap">
              <table className="site-table site-table-stack tool-table">
                <thead>
                  <tr>
                    <th scope="col">Placement</th>
                    <th scope="col">Platform size</th>
                    <th scope="col">Shape</th>
                    <th scope="col">Difference</th>
                  </tr>
                </thead>
                <tbody>
                  {result.placements.map(({ size, gap }) => (
                    <tr key={`${size.platform}-${size.placement}`}>
                      <td data-label="Placement">
                        <Link to={size.guide} className="tool-link">
                          {size.placement}
                        </Link>
                        <span className="tool-sub">{size.platform}</span>
                      </td>
                      <td data-label="Platform size" className="num">
                        {formatSize(size.width, size.height)}
                      </td>
                      <td data-label="Shape" className="num">
                        {shapeLabel(size.width, size.height)}
                      </td>
                      <td data-label="Difference">
                        <span className={`tool-status is-${gap < 0.05 ? 'ok' : gap <= 3 ? 'warn' : 'over'}`}>
                          {gapText(gap)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="tool-hint">
              A shape that is a few percent off is usually cropped or padded to fit. Meta, for example, allows 3% off
              the ratio for Facebook Feed images and 1% for Stories.
            </p>
          </>
        )}
      </section>

      <section className="tool-panel" aria-labelledby={`${id}-resize`}>
        <h2 id={`${id}-resize`} className="site-h3">
          Work out a new size
        </h2>
        <div className="tool-size-inputs">
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-ratio`}>
              Aspect ratio
            </label>
            <select
              id={`${id}-ratio`}
              className="site-input tool-select"
              value={ratioLabel}
              onChange={(event) => setRatioLabel(event.target.value)}
            >
              {STANDARD_RATIOS.map((r) => (
                <option key={r.label} value={r.label}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <div className="site-field">
            <label className="site-label" htmlFor={`${id}-target`}>
              Width in pixels
            </label>
            <input
              id={`${id}-target`}
              className="site-input"
              inputMode="numeric"
              placeholder="1440"
              value={targetText}
              onChange={(event) => setTargetText(event.target.value)}
            />
          </div>
        </div>
        {targetText.trim() === '' ? (
          <p className="tool-empty">Type a width to see the height for this ratio.</p>
        ) : target === undefined ? (
          <p className="tool-empty">Enter a width in whole pixels, up to 20,000.</p>
        ) : (
          <p className="tool-answer">
            {chosen.label} at {target} wide is{' '}
            <strong className="num">{formatSize(target, Math.round((target * chosen.h) / chosen.w))}</strong>
          </p>
        )}
        <p className="tool-hint">Used for {chosen.use}.</p>
      </section>

      <div className="tool-notes">
        <h2 className="site-h3">Common ad aspect ratios</h2>
        <div className="site-table-wrap">
          <table className="site-table site-table-stack tool-table">
            <thead>
              <tr>
                <th scope="col">Ratio</th>
                <th scope="col">Width ÷ height</th>
                <th scope="col">Used for</th>
              </tr>
            </thead>
            <tbody>
              {STANDARD_RATIOS.map((r) => (
                <tr key={r.label}>
                  <td data-label="Ratio" className="num">
                    {r.label}
                  </td>
                  <td data-label="Width ÷ height" className="num">
                    {(r.w / r.h).toFixed(3)}
                  </td>
                  <td data-label="Used for">{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="tool-source">
          Platform sizes come from each platform's ads help or developer docs, checked {SPECS_CHECKED}. The{' '}
          <Link to="/guides/ad-aspect-ratios-explained">aspect ratios guide</Link> explains how to read a ratio, and
          the <Link to="/tools/ad-size-finder">ad size finder</Link> lists every size by platform.
        </p>
        <h2 className="site-h3">Why cropping one image rarely works</h2>
        <p>
          Cutting a square into a story loses the top and bottom or leaves empty space, and shrinking a feed ad into a
          728 x 90 banner makes the text unreadable. Each shape needs its own layout of the same parts: the product,
          the headline and the call to action. AdRender lays out each of its eleven sizes for its own shape, from 8:1
          leaderboards to 9:16 stories.
        </p>
      </div>
    </div>
  )
}
